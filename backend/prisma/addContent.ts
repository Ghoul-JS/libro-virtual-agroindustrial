import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Agregando contenido a todos los módulos...\n');

  // Module 3: Balance de Materia Transitorio
  const module3 = await prisma.module.findFirst({ where: { order: 3 } });
  if (module3) {
    // Lesson 3.1
    const lesson3_1 = await prisma.lesson.create({
      data: {
        title: '3.1 Estado No Estacionario',
        content: `# Estado No Estacionario (Transitorio)

## Definición

En un sistema en estado transitorio, la cantidad de materia dentro del sistema **cambia con el tiempo**. Esto significa que hay acumulación.

## Ecuación General

$$Acumulación = Entrada - Salida$$

O en forma de balance:

$$\\frac{dm}{dt} = \\dot{m}_{entrada} - \\dot{m}_{salida}$$

donde:
- $\\frac{dm}{dt}$ = tasa de cambio de masa (acumulación)
- $\\dot{m}_{entrada}$ = flujo másico de entrada
- $\\dot{m}_{salida}$ = flujo másico de salida

## Ejemplo: Tanque de Lleno

Un tanque se llena con agua a razón de 5 L/min y tiene un orificio de salida por donde sale a 2 L/min.

- Entrada: 5 L/min
- Salida: 2 L/min
- Acumulación: 5 - 2 = 3 L/min

El nivel de agua sube a 3 L/min.`,
        order: 1,
        moduleId: module3.id,
      }
    });

    await prisma.exercise.create({
      data: {
        lessonId: lesson3_1.id,
        type: 'QUIZ',
        question: '¿Qué significa que un sistema esté en estado transitorio?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: 'La masa se mantiene constante en el tiempo', isCorrect: false, order: 1 },
            { text: 'La masa dentro del sistema cambia con el tiempo', isCorrect: true, order: 2 },
            { text: 'No hay flujo de entrada ni salida', isCorrect: false, order: 3 },
            { text: 'El sistema está en equilibrio térmico', isCorrect: false, order: 4 }
          ]
        }
      }
    });
    console.log('✓ Módulo 3 creado');
  }

  // Module 4: Balance de Energía Estacionario
  const module4 = await prisma.module.findFirst({ where: { order: 4 } });
  if (module4) {
    const lesson4_1 = await prisma.lesson.create({
      data: {
        title: '4.1 Balance de Calor',
        content: `# Balance de Calor

## Ecuación de Energía

Para un sistema en estado estacionario:

$$Q = \\dot{m} \\cdot C_p \\cdot (T_2 - T_1)$$

donde:
- $Q$ = calor transferido (W o J/s)
- $\\dot{m}$ = flujo másico (kg/s)
- $C_p$ = capacidad calorífica específica (kJ/kg·K)
- $T_2$ = temperatura final (K o °C)
- $T_1$ = temperatura inicial (K o °C)

## Principio de Conservación de Energía

$$\\sum E_{entrada} = \\sum E_{salida}$$

En un intercambiador de calor:
- El fluido caliente cede calor
- El fluido frío absorbe calor

$$Q_{cedido} = Q_{absorbido}$$`,
        order: 1,
        moduleId: module4.id,
      }
    });

    await prisma.exercise.create({
      data: {
        lessonId: lesson4_1.id,
        type: 'QUIZ',
        question: '¿Cuál es la fórmula para calcular el calor transferido en un proceso?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: 'Q = m × g × h', isCorrect: false, order: 1 },
            { text: 'Q = ṁ × Cp × (T2 - T1)', isCorrect: true, order: 2 },
            { text: 'Q = V × P', isCorrect: false, order: 3 },
            { text: 'Q = I × V × t', isCorrect: false, order: 4 }
          ]
        }
      }
    });
    console.log('✓ Módulo 4 creado');
  }

  // Module 5: Balance de Energía Transitorio
  const module5 = await prisma.module.findFirst({ where: { order: 5 } });
  if (module5) {
    const lesson5_1 = await prisma.lesson.create({
      data: {
        title: '5.1 Acumulación de Energía',
        content: `# Acumulación de Energía

## Balance de Energía en Estado Transitorio

$$E_{acumulada} = E_{entrada} - E_{salida}$$

Para un tanque que se calienta:

$$\\frac{dE}{dt} = Q_{entrada} - Q_{perdidas}$$

## Energía Acumulada en un Fluido

$$E = m \\cdot C_p \\cdot T$$

donde:
- $E$ = energía (J)
- $m$ = masa (kg)
- $C_p$ = capacidad calorífica (J/kg·K)
- $T$ = temperatura (K)`,
        order: 1,
        moduleId: module5.id,
      }
    });

    await prisma.exercise.create({
      data: {
        lessonId: lesson5_1.id,
        type: 'QUIZ',
        question: '¿Qué representa la acumulación de energía en un sistema?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: 'La energía que entra menos la que sale del sistema', isCorrect: true, order: 1 },
            { text: 'La energía total del sistema en estado estacionario', isCorrect: false, order: 2 },
            { text: 'El calor perdido al ambiente', isCorrect: false, order: 3 },
            { text: 'La temperatura máxima alcanzada', isCorrect: false, order: 4 }
          ]
        }
      }
    });
    console.log('✓ Módulo 5 creado');
  }

  // Module 6: Balances Combinados
  const module6 = await prisma.module.findFirst({ where: { order: 6 } });
  if (module6) {
    const lesson6_1 = await prisma.lesson.create({
      data: {
        title: '6.1 Balances Simultáneos de Masa y Energía',
        content: `# Balances Combinados

## Definición

Los procesos agroindustriales frecuentemente requieren resolver **simultáneamente** balances de materia y energía.

## Evaporador

En un evaporador:
1. **Balance de masa**: El agua se evapora, el sólido se concentra
2. **Balance de energía**: El calor proporcionado vaporiza el agua

### Balance de Masa
$$F = P + V$$
- $F$ = alimentación
- $P$ = producto concentrado
- $V$ = vapor

### Balance de Sólidos
$$F \\cdot x_F = P \\cdot x_P$$

### Balance de Energía
$$Q = V \\cdot \\lambda$$

donde $\\lambda$ es el calor latente de vaporización.`,
        order: 1,
        moduleId: module6.id,
      }
    });

    await prisma.exercise.create({
      data: {
        lessonId: lesson6_1.id,
        type: 'QUIZ',
        question: 'En un evaporador, ¿qué representa la ecuación F = P + V?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: 'Balance de energía', isCorrect: false, order: 1 },
            { text: 'Balance de masa total', isCorrect: true, order: 2 },
            { text: 'Balance de calor', isCorrect: false, order: 3 },
            { text: 'Balance de sólidos', isCorrect: false, order: 4 }
          ]
        }
      }
    });
    console.log('✓ Módulo 6 creado');
  }

  // Module 7: Operaciones Unitarias
  const module7 = await prisma.module.findFirst({ where: { order: 7 } });
  if (module7) {
    const lesson7_1 = await prisma.lesson.create({
      data: {
        title: '7.1 Operaciones Unitarias en Agroindustria',
        content: `# Operaciones Unitarias

## Definición

Las operaciones unitarias son procesos físicos fundamentales que se utilizan en la industria para transformar materias primas en productos.

## Principales Operaciones

### 1. Evaporación
- Elimina agua aumentando la concentración
- Aplicable a jugos, leche, extractos

### 2. Secado
- Elimina humedad por evaporación
- Productos: cereales, frutas, hierbas

### 3. Destilación
- Separa componentes por volatilidad
- Producción de aguardientes, extractos

### 4. Cristalización
- Formación de cristales sólidos
- Producción de azúcar, sales

### 5. Liofilización
- Secado por congelación
- Conserva propiedades del producto

## Balance de Materia en Operaciones

Para cualquier operación unitaria:
$$\\sum Entrada = \\sum Salida + \\text{Acumulación}$$`,
        order: 1,
        moduleId: module7.id,
      }
    });

    await prisma.exercise.create({
      data: {
        lessonId: lesson7_1.id,
        type: 'QUIZ',
        question: '¿Cuál de las siguientes es una operación unitaria en la industria alimentaria?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: 'Cocción', isCorrect: false, order: 1 },
            { text: 'Evaporación', isCorrect: true, order: 2 },
            { text: 'Mezclado de especias', isCorrect: false, order: 3 },
            { text: 'Empacado', isCorrect: false, order: 4 }
          ]
        }
      }
    });
    console.log('✓ Módulo 7 creado');
  }

  console.log('\n🎉 Todo el contenido creado exitosamente!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());