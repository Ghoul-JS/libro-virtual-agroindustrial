import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticate } from '../middleware/auth';
import { AuthRequest } from '../types/express.d';

const router = Router();
const prisma = new PrismaClient();

// Get user progress
router.get('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!.userId;
    
    const progress = await prisma.progress.findMany({
      where: { userId },
      include: {
        module: {
          select: {
            id: true,
            title: true,
            order: true,
          },
        },
      },
      orderBy: {
        module: {
          order: 'asc',
        },
      },
    });
    
    res.json({ progress });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Unlock module
router.post('/:moduleId/unlock', authenticate, async (req: AuthRequest, res) => {
  try {
    const moduleId = req.params.moduleId as string;
    const userId = req.user!.userId;
    
    // Get module order
    const module = await prisma.module.findUnique({
      where: { id: moduleId },
    });
    
    if (!module) {
      return res.status(404).json({ message: 'Module not found' });
    }
    
    // First module is always unlocked
    if (module.order === 1) {
      const progress = await prisma.progress.upsert({
        where: {
          userId_moduleId: { userId, moduleId },
        },
        update: { status: 'UNLOCKED', unlockedAt: new Date() },
        create: {
          userId,
          moduleId,
          status: 'UNLOCKED',
          unlockedAt: new Date(),
        },
      });
      
      return res.json({ progress });
    }
    
    // Check previous module is completed
    const previousModule = await prisma.module.findFirst({
      where: { order: module.order - 1 },
    });
    
    if (!previousModule) {
      return res.status(400).json({ message: 'No previous module found' });
    }
    
    const previousProgress = await prisma.progress.findUnique({
      where: {
        userId_moduleId: { userId, moduleId: previousModule.id },
      },
    });
    
    if (!previousProgress?.completedAt) {
      return res.status(403).json({ 
        message: 'Complete the previous module first',
      });
    }
    
    const progress = await prisma.progress.upsert({
      where: {
        userId_moduleId: { userId, moduleId },
      },
      update: { status: 'UNLOCKED', unlockedAt: new Date() },
      create: {
        userId,
        moduleId,
        status: 'UNLOCKED',
        unlockedAt: new Date(),
      },
    });
    
    res.json({ progress });
  } catch (error) {
    console.error('Unlock module error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Complete module (after passing quiz)
router.post('/:moduleId/complete', authenticate, async (req: AuthRequest, res) => {
  try {
    const moduleId = req.params.moduleId as string;
    const userId = req.user!.userId;
    const { grade } = req.body;
    
    const progress = await prisma.progress.update({
      where: {
        userId_moduleId: { userId, moduleId },
      },
      data: {
        status: 'COMPLETED',
        completedAt: new Date(),
      },
    });
    
    // Unlock next module
    const currentModule = await prisma.module.findUnique({
      where: { id: moduleId },
    });
    
    if (currentModule) {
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
      }
    }
    
    res.json({ progress });
  } catch (error) {
    console.error('Complete module error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;