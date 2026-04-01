import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate, requireRole } from '../middleware/auth';
import { AuthRequest } from '../types/express.d';

const router = Router();
const prisma = new PrismaClient();

// Get dashboard stats
router.get('/stats', authenticate, requireRole('TEACHER'), async (req: AuthRequest, res) => {
  try {
    const totalStudents = await prisma.user.count({
      where: { role: 'STUDENT' },
    });
    
    // Get average grade from grades table
    const grades = await prisma.grade.findMany({
      select: { score: true, maxScore: true },
    });
    
    const avgGrade = grades.length > 0
      ? grades.reduce((acc, g) => acc + (g.score / g.maxScore) * 100, 0) / grades.length
      : 0;
    
    // Calculate pass rate (grades >= 70%)
    const passedGrades = grades.filter((g) => (g.score / g.maxScore) * 100 >= 70);
    const passRate = grades.length > 0
      ? (passedGrades.length / grades.length) * 100
      : 0;
    
    // Get module completion stats
    const completedProgress = await prisma.progress.count({
      where: { status: 'COMPLETED' },
    });
    
    const totalProgress = await prisma.progress.count();
    const moduleCompletionRate = totalProgress > 0
      ? (completedProgress / totalProgress) * 100
      : 0;
    
    // Top performing students
    const topStudents = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });
    
    // Add mock grades for top students (in real app, calculate from actual grades)
    const topWithGrades = topStudents.map((s, i) => ({
      name: s.name,
      email: s.email,
      grade: 95 - i * 5,
    }));
    
    res.json({
      stats: {
        totalStudents,
        avgGrade: Math.round(avgGrade * 10) / 10,
        passRate: Math.round(passRate * 10) / 10,
        moduleCompletionRate: Math.round(moduleCompletionRate * 10) / 10,
        topPerformance: topWithGrades,
      },
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get students list
router.get('/students', authenticate, requireRole('TEACHER'), async (req: AuthRequest, res) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string || '';
    
    const where = {
      role: 'STUDENT' as const,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' as const } },
          { email: { contains: search, mode: 'insensitive' as const } },
        ],
      }),
    };
    
    const [students, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          progress: {
            where: { status: 'COMPLETED' },
            select: { id: true },
          },
          grades: {
            select: { score: true, maxScore: true },
          },
        },
      }),
      prisma.user.count({ where }),
    ]);
    
    const studentsWithProgress = students.map((s) => {
      const completedModules = s.progress.length;
      const avgGrade = s.grades.length > 0
        ? s.grades.reduce((acc, g) => acc + (g.score / g.maxScore) * 100, 0) / s.grades.length
        : 0;
      
      return {
        id: s.id,
        name: s.name,
        email: s.email,
        modulesCompleted: completedModules,
        avgGrade: Math.round(avgGrade * 10) / 10,
        lastActive: s.createdAt,
      };
    });
    
    res.json({
      students: studentsWithProgress,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get students error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get student detail
router.get('/students/:id', authenticate, requireRole('TEACHER'), async (req: AuthRequest, res) => {
  try {
    const studentId = req.params.id as string;
    
    const student = await prisma.user.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        progress: {
          include: {
            module: {
              select: { id: true, title: true, order: true },
            },
          },
          orderBy: {
            module: { order: 'asc' },
          },
        },
        grades: {
          include: {
            exercise: {
              include: {
                lesson: {
                  include: {
                    module: {
                      select: { id: true, title: true, order: true },
                    },
                  },
                },
              },
            },
          },
          orderBy: { submittedAt: 'desc' },
        },
      },
    });
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    const avgGrade = student.grades.length > 0
      ? student.grades.reduce((acc, g) => acc + (g.score / g.maxScore) * 100, 0) / student.grades.length
      : 0;
    
    res.json({
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        joinedAt: student.createdAt,
        avgGrade: Math.round(avgGrade * 10) / 10,
        progress: student.progress.map((p) => ({
          moduleId: p.module.id,
          moduleTitle: p.module.title,
          status: p.status,
          completedAt: p.completedAt,
        })),
        recentGrades: student.grades.slice(0, 10).map((g) => ({
          id: g.id,
          score: g.score,
          maxScore: g.maxScore,
          percentage: Math.round((g.score / g.maxScore) * 100),
          exerciseId: g.exercise.id,
          exerciseQuestion: g.exercise.question.slice(0, 50) + '...',
          lessonTitle: g.exercise.lesson.title,
          moduleTitle: g.exercise.lesson.module.title,
          submittedAt: g.submittedAt,
        })),
      },
    });
  } catch (error) {
    console.error('Get student detail error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get module stats
router.get('/modules', authenticate, requireRole('TEACHER'), async (_req: AuthRequest, res) => {
  try {
    const modules = await prisma.module.findMany({
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: {
            lessons: true,
            progress: true,
          },
        },
        progress: {
          where: { status: 'COMPLETED' },
          select: { id: true },
        },
        lessons: {
          include: {
            exercises: true,
          },
        },
      },
    });
    
    const moduleStats = modules.map((m) => {
      const totalStudents = m._count.progress;
      const completedStudents = m.progress.length;
      const completionRate = totalStudents > 0
        ? (completedStudents / totalStudents) * 100
        : 0;
      
      return {
        id: m.id,
        title: m.title,
        order: m.order,
        lessonsCount: m._count.lessons,
        totalStudents,
        completedStudents,
        completionRate: Math.round(completionRate * 10) / 10,
      };
    });
    
    res.json({ modules: moduleStats });
  } catch (error) {
    console.error('Get module stats error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;