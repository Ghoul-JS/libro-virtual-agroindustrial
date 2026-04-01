import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth';
import { AuthRequest } from '../types/express.d';
import { z } from 'zod';

const router = Router();
const prisma = new PrismaClient();

const submitAnswerSchema = z.object({
  exerciseId: z.string(),
  answer: z.string(),
});

// Submit answer
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const data = submitAnswerSchema.parse(req.body);
    const userId = req.user!.userId;
    
    const exercise = await prisma.exercise.findUnique({
      where: { id: data.exerciseId },
      include: {
        lesson: {
          include: {
            module: true,
          },
        },
        options: true,
      },
    });
    
    if (!exercise) {
      return res.status(404).json({ message: 'Exercise not found' });
    }
    
    // Find correct option
    const correctOption = exercise.options.find((o) => o.isCorrect);
    const isCorrect = correctOption?.id === data.answer;
    
    // Calculate score
    const score = isCorrect ? exercise.points : 0;
    const maxScore = exercise.points;
    const percentage = (score / maxScore) * 100;
    const passingGrade = exercise.lesson.module.minGrade;
    const isPassing = percentage >= passingGrade;
    
    // Check attempts
    const existingGrade = await prisma.grade.findFirst({
      where: {
        userId,
        exerciseId: data.exerciseId,
      },
      orderBy: { submittedAt: 'desc' },
    });
    
    const attempts = (existingGrade?.attempts || 0) + 1;
    
    // Save grade
    const grade = await prisma.grade.create({
      data: {
        userId,
        exerciseId: data.exerciseId,
        score,
        maxScore,
        attempts,
      },
    });
    
    // Update progress if passed
    let moduleCompleted = false;
    let nextModuleUnlocked = null;
    
    if (isPassing) {
      // Check if all exercises in module are passed
      const moduleExercises = await prisma.exercise.findMany({
        where: {
          lesson: {
            moduleId: exercise.lesson.moduleId,
          },
        },
      });
      
      const moduleGrades = await prisma.grade.findMany({
        where: {
          userId,
          exerciseId: {
            in: moduleExercises.map((e) => e.id),
          },
        },
      });
      
      // Simplified: If this is a passing grade and it's the last exercise
      const lessonExercises = await prisma.exercise.count({
        where: { lessonId: exercise.lessonId },
      });
      
      const lessonGrades = await prisma.grade.count({
        where: {
          userId,
          exercise: {
            lessonId: exercise.lessonId,
          },
        },
      });
      
      if (lessonGrades >= lessonExercises) {
        // Complete the module
        await prisma.progress.update({
          where: {
            userId_moduleId: {
              userId,
              moduleId: exercise.lesson.moduleId,
            },
          },
          data: {
            status: 'COMPLETED',
            completedAt: new Date(),
          },
        });
        
        moduleCompleted = true;
        
        // Unlock next module
        const currentModule = exercise.lesson.module;
        const nextModule = await prisma.module.findFirst({
          where: { order: currentModule.order + 1 },
        });
        
        if (nextModule) {
          await prisma.progress.upsert({
            where: {
              userId_moduleId: { userId, moduleId: nextModule.id },
            },
            update: { status: 'UNLOCKED', unlockedAt: new Date() },
            create: {
              userId,
              moduleId: nextModule.id,
              status: 'UNLOCKED',
              unlockedAt: new Date(),
            },
          });
          
          nextModuleUnlocked = nextModule.id;
        }
      }
    }
    
    res.json({
      grade: {
        id: grade.id,
        score,
        maxScore,
        percentage,
        isPassing,
        attempts,
      },
      moduleCompleted,
      nextModuleUnlocked,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.issues });
    }
    console.error('Submit answer error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get grade history
router.get('/history', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.userId;
    
    const grades = await prisma.grade.findMany({
      where: { userId },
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
    });
    
    res.json({
      grades: grades.map((g) => ({
        id: g.id,
        score: g.score,
        maxScore: g.maxScore,
        attempts: g.attempts,
        submittedAt: g.submittedAt,
        exercise: {
          id: g.exercise.id,
          type: g.exercise.type,
          question: g.exercise.question,
          points: g.exercise.points,
          module: g.exercise.lesson.module,
          lesson: {
            id: g.exercise.lesson.id,
            title: g.exercise.lesson.title,
          },
        },
      })),
    });
  } catch (error) {
    console.error('Get grade history error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;