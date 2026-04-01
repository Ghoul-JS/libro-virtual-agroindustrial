import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Agregando ejercicios a las lecciones...');
  
  // Get lesson 1.1 (order 1 of module 1)
  const lesson1_1 = await prisma.lesson.findFirst({
    where: { module: { order: 1 }, order: 1 }
  });
  
  if (lesson1_1) {
    // Check if exercise already exists
    const existingExercise = await prisma.exercise.findFirst({
      where: { lessonId: lesson1_1.id }
    });
    
    if (!existingExercise) {
      await prisma.exercise.create({
        data: {
          lessonId: lesson1_1.id,
          type: 'QUIZ',
          question: '¿Cuál es la ecuación general de balance de masa en estado estacionario?',
          points: 10,
          order: 1,
          options: {
            create: [
              { text: 'Entrada + Salida = Acumulación', isCorrect: false, order: 1 },
              { text: 'Entrada = Salida', isCorrect: true, order: 2 },
              { text: 'Entrada - Salida = Generación', isCorrect: false, order: 3 },
              { text: 'Entrada + Generación = Salida', isCorrect: false, order: 4 }
            ]
          }
        }
      });
      console.log('✓ Ejercicio creado para Lección 1.1');
    } else {
      console.log('✓ Ejercicio ya existe en Lección 1.1');
    }
  }
  
  // Get lesson 1.2 (order 2 of module 1)
  const lesson1_2 = await prisma.lesson.findFirst({
    where: { module: { order: 1 }, order: 2 }
  });
  
  if (lesson1_2) {
    const existingExercise2 = await prisma.exercise.findFirst({
      where: { lessonId: lesson1_2.id }
    });
    
    if (!existingExercise2) {
      await prisma.exercise.create({
        data: {
          lessonId: lesson1_2.id,
          type: 'QUIZ',
          question: '¿Qué representa el flujo másico (ṁ) en un sistema de procesos?',
          points: 10,
          order: 1,
          options: {
            create: [
              { text: 'La velocidad de transferencia de calor', isCorrect: false, order: 1 },
              { text: 'La masa que atraviesa una sección por unidad de tiempo', isCorrect: true, order: 2 },
              { text: 'El volumen total del sistema', isCorrect: false, order: 3 },
              { text: 'La concentración de componentes', isCorrect: false, order: 4 }
            ]
          }
        }
      });
      console.log('✓ Ejercicio creado para Lección 1.2');
    }
  }

  // Get lesson 2.1 (module 2)
  const lesson2_1 = await prisma.lesson.findFirst({
    where: { module: { order: 2 }, order: 1 }
  });
  
  if (lesson2_1) {
    console.log('✓ Lección 2.1 ya tiene ejercicios del seed');
  }
  
  console.log('\n🎉 Ejercicios actualizados correctamente!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());