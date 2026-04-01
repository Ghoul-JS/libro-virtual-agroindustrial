import { Router } from 'express';
import { PrismaClient, Module, Lesson, Exercise, ExerciseOption, Progress } from '@prisma/client';
import { authenticate } from '../middleware/auth';
import { AuthRequest } from '../types/express.d';

const router = Router();
const prisma = new PrismaClient();

type ModuleWithRelations = Module & {
  lessons: (Lesson & {
    exercises: (Exercise & {
      options: ExerciseOption[];
    })[];
  })[];
  progress: Progress[];
};

// Get all modules (with progress for current user)
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.userId;
    
    const modules = await prisma.module.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          select: { id: true, title: true, order: true },
        },
        progress: {
          where: { userId },
        },
        _count: {
          select: { lessons: true, progress: true },
        },
      },
    });
    
    const modulesWithProgress = modules.map((m) => {
      const userProgress = m.progress[0];
      const lessonsCount = m.lessons.length;
      
      return {
        id: m.id,
        title: m.title,
        description: m.description,
        order: m.order,
        minGrade: m.minGrade,
        lessonsCount,
        progress: userProgress
          ? {
              status: userProgress.status,
              grade: userProgress.completedAt ? 70 : null,
              unlockedAt: userProgress.unlockedAt,
              completedAt: userProgress.completedAt,
            }
          : null,
      };
    });
    
    res.json({ modules: modulesWithProgress });
  } catch (error) {
    console.error('Get modules error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get single module with lessons
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params as { id: string };
    const userId = req.user!.userId;
    
    const moduleData = await prisma.module.findUnique({
      where: { id },
      include: {
        lessons: {
          orderBy: { order: 'asc' },
          include: {
            exercises: {
              orderBy: { order: 'asc' },
              include: {
                options: {
                  orderBy: { order: 'asc' },
                  select: { id: true, text: true, order: true },
                },
              },
            },
          },
        },
        progress: {
          where: { userId },
        },
      },
    });
    
    if (!moduleData) {
      return res.status(404).json({ message: 'Module not found' });
    }
    
    const module = moduleData as ModuleWithRelations;
    const userProgress = module.progress[0];
    
    // Check if user can access this module
    if (module.order > 1) {
      const previousModule = await prisma.module.findFirst({
        where: { order: module.order - 1 },
        include: {
          progress: {
            where: { userId },
          },
        },
      });
      
      if (!previousModule?.progress[0]?.completedAt) {
        return res.status(403).json({ 
          message: 'Complete the previous module first',
          locked: true,
        });
      }
    }
    
    res.json({
      module: {
        id: module.id,
        title: module.title,
        description: module.description,
        order: module.order,
        minGrade: module.minGrade,
        lessons: module.lessons.map((l: Lesson & { exercises: (Exercise & { options: ExerciseOption[] })[] }) => ({
          id: l.id,
          title: l.title,
          content: l.content,
          order: l.order,
          exercises: l.exercises.map((e: Exercise & { options: ExerciseOption[] }) => ({
            id: e.id,
            type: e.type,
            question: e.question,
            points: e.points,
            order: e.order,
            options: e.options.map((o: ExerciseOption) => ({
              id: o.id,
              text: o.text,
              order: o.order,
            })),
          })),
        })),
        progress: userProgress
          ? {
              status: userProgress.status,
              completedAt: userProgress.completedAt,
            }
          : null,
      },
    });
  } catch (error) {
    console.error('Get module error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;