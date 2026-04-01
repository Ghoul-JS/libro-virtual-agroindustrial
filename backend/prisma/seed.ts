import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create modules
  const modules = [
    {
      title: 'Módulo 1: Fundamentos de Balances',
      description: 'Introducción a los conceptos básicos de balances de materia y energía. Aprenderás los fundamentos teóricos que sustentan todos los procesos agroindustriales.',
      order: 1,
      minGrade: 0,
    },
    {
      title: 'Módulo 2: Balance de Materia Estacionario',
      description: 'Balances de materia en régimen permanente. Estudia sistemas donde la acumulación es cero y las corrientes de entrada igualan las de salida.',
      order: 2,
      minGrade: 70,
    },
    {
      title: 'Módulo 3: Balance de Materia Transitorio',
      description: 'Balances de materia en régimen transitorio. Analiza sistemas donde la cantidad de materia cambia con el tiempo.',
      order: 3,
      minGrade: 70,
    },
    {
      title: 'Módulo 4: Balance de Energía Estacionario',
      description: 'Balances de energía en régimen permanente. Estudio de la conservación de energía en sistemas sin acumulación.',
      order: 4,
      minGrade: 70,
    },
    {
      title: 'Módulo 5: Balance de Energía Transitorio',
      description: 'Balances de energía en régimen transitorio. Análisis de sistemas donde la energía se acumula o depleta con el tiempo.',
      order: 5,
      minGrade: 70,
    },
    {
      title: 'Módulo 6: Balances Combinados',
      description: 'Balances simultáneos de materia y energía. Estudio de procesos donde ambos balances deben resolverse conjuntamente.',
      order: 6,
      minGrade: 70,
    },
    {
      title: 'Módulo 7: Operaciones Unitarias',
      description: 'Aplicación de balances en operaciones agroindustriales: evaporación, secado, destilación, cristalización y más.',
      order: 7,
      minGrade: 70,
    },
  ];

  for (const moduleData of modules) {
    await prisma.module.create({ data: moduleData });
    console.log(`Created module: ${moduleData.title}`);
  }

  // Create lessons for Module 1
  const module1 = await prisma.module.findFirst({ where: { order: 1 } });
  if (module1) {
    const lessons = [
      {
        title: '1.1 Introducción a los Balances de Materia',
        content: `# Introducción a los Balances de Materia

## ¿Qué es un balance de materia?

Un balance de materia es una expresión matemática de la **conservación de la masa** en un sistema. 

La ecuación general es:

$$\\text{Entrada} + \\text{Generación} = \\text{Salida} + \\text{Acumulación}$$

Para sistemas en estado estacionario (estacionario), la acumulación es **cero**:

$$\\sum \\text{Entrada} = \\sum \\text{Salida}$$

## Aplicaciones en Agroindustria

Los balances de materia son fundamentales para:
- Diseño de procesos de mezclado
- Cálculo de rendimientos en separación
- Dimensionamiento de equipos
- Optimización de producción`,
        order: 1,
      },
      {
        title: '1.2 Variables y Corrientes en Sistemas',
        content: `# Variables y Corrientes en Sistemas

## Variables de Corriente

Las principales variables que describen una corriente son:

### Flujo másico (ṁ)
- **Definición**: Masa que atraviesa una sección por unidad de tiempo
- **Unidades**: kg/s, g/s, ton/h

### Flujo volumétrico (Q)
- **Definición**: Volumen que atraviesa una sección por unidad de tiempo
- **Unidades**: m³/s, L/min

### Composición (xᵢ)
- **Definición**: Fracción másica o molar del componente i
- **Rango**: 0 ≤ xᵢ ≤ 1
- **Suma**: ∑xᵢ = 1

## Diagrama de Flujo

Los diagramas de flujo representan visualmente el proceso:
- Rectángulos = Equipos
- Líneas = Corrientes
- Flechas = Dirección del flujo`,
        order: 2,
      },
    ];

    for (const lesson of lessons) {
      await prisma.lesson.create({
        data: {
          ...lesson,
          moduleId: module1.id,
        },
      });
      console.log(`Created lesson: ${lesson.title}`);
    }
  }

  // Create lessons for Module 2 (with exercises)
  const module2 = await prisma.module.findFirst({ where: { order: 2 } });
  if (module2) {
    const lesson2_1 = await prisma.lesson.create({
      data: {
        title: '2.1 Ecuaciones Generales de Balance',
        content: `# Ecuaciones Generales de Balance

## Balance Total de Masa

Para un sistema sin reacción química:

$$\\dot{m}_{entrada} = \\dot{m}_{salida}$$

donde:
- $\\dot{m}$ = flujo másico (kg/s)

## Balance por Componente

Para un componente $A$:

$$\\dot{m}_{entrada, A} = \\dot{m}_{salida, A}$$

Expresado en términos de flujo y composición:

$$\\dot{m}_{ent} \\cdot x_{ent, A} = \\dot{m}_{sal} \\cdot x_{sal, A}$$

## Ejemplo: Mezclador

Si tenemos dos corrientes de entrada que se mezclan:

$$\\dot{m}_1 + \\dot{m}_2 = \\dot{m}_3$$

Para el componente $A$:
$$\\dot{m}_1 x_1 + \\dot{m}_2 x_2 = \\dot{m}_3 x_3$$`,
        order: 1,
        moduleId: module2.id,
      },
    });

    // Create exercise for lesson 2.1
    await prisma.exercise.create({
      data: {
        lessonId: lesson2_1.id,
        type: 'QUIZ',
        question: 'En un mezclador ingresan dos corrientes: Corriente A con 5 kg/s y composición 0.2, Corriente B con 3 kg/s y composición 0.8. ¿Cuál es el flujo másico total de salida?',
        points: 10,
        order: 1,
        options: {
          create: [
            { text: '8 kg/s', isCorrect: true, order: 1 },
            { text: '6 kg/s', isCorrect: false, order: 2 },
            { text: '10 kg/s', isCorrect: false, order: 3 },
            { text: '5 kg/s', isCorrect: false, order: 4 },
          ],
        },
      },
    });

    console.log('Created exercises for Module 2');
  }

  // Create more lessons for Module 2 (continue if module2 was found above)
  if (module2) {
    const lesson2_2 = await prisma.lesson.create({
    data: {
      title: '2.2 Operaciones de Mezcla',
      content: `# Operaciones de Mezcla

## Principio de Operación

La mezcla es una operación unitaria cuyo objetivo es combinar dos o más corrientes para obtener una mezcla homogenénea.

## Balance de Masa en Mezclador

### Balance total:
$$\\dot{m}_1 + \\dot{m}_2 = \\dot{m}_3$$

### Balance por componente:
$$\\dot{m}_1 x_1 + \\dot{m}_2 x_2 = \\dot{m}_3 x_3$$

## Ejemplo Aplicado

**Problema**: Se mezcla leche (3% grasa) con crema (30% grasa) para obtener una mezcla con 10% de grasa.

**Solución**:
1. Sean $m_1$ = leche, $m_2$ = crema
2. Balance total: $m_1 + m_2 = m_3$
3. Balance de grasa: $0.03m_1 + 0.30m_2 = 0.10(m_1 + m_2)$`,
      order: 2,
      moduleId: module2.id,
    },
  });

  await prisma.exercise.create({
    data: {
      lessonId: lesson2_2.id,
      type: 'QUIZ',
      question: 'Se mezclan dos corrientes: 10 kg de solución al 20% con 5 kg de solución al 50%. ¿Cuál es la concentración final de la mezcla?',
      points: 10,
      order: 1,
      options: {
        create: [
          { text: '30%', isCorrect: false, order: 1 },
          { text: '35%', isCorrect: false, order: 2 },
          { text: '33.3%', isCorrect: true, order: 3 },
          { text: '40%', isCorrect: false, order: 4 },
        ],
      },
    },
  });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });