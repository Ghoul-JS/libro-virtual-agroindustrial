# 📚 Libro Virtual Interactivo
## Balance y Energía en Procesos Agroindustriales

**Universidad Surcolombiana — Neiva, Colombia**

---

### Información del Documento

| Campo | Valor |
|-------|-------|
| **Versión** | 1.0 |
| **Fecha** | 26 de marzo de 2026 |
| **Estado** | Borrador — Pendiente Validación |
| **Tipo** | Product Requirements Document (PRD) |

---

# Índice

1. [Visión del Producto](#1-visión-del-producto)
2. [Stakeholders](#2-stakeholders)
3. [Módulos Propuestos (Roadmap)](#3-módulos-propuestos-roadmap)
4. [Features por Rol](#4-features-por-rol)
5. [Sistema de Progreso (Gamificación)](#5-sistema-de-progreso-gamificación)
6. [Stack Tecnológico](#6-stack-tecnológico)
7. [Modelo de Datos](#7-modelo-de-datos)
8. [Requisitos No Funcionales](#8-requisitos-no-funcionales)
9. [Alcance MVP](#9-alcance-mvp)
10. [Decisiones de Arquitectura](#10-decisiones-de-arquitectura)

---

# 1. Visión del Producto

## 1.1 ¿Qué es?

Una aplicación web tipo libro interactivo con gamificación, donde estudiantes de Ingeniería Agroindustrial de la Universidad Surcolombiana aprenden **balances de materia y energía** a través de:

- 📖 Contenido teórico con fórmulas matemáticas renderizadas
- 🔬 Simuladores visuales e interactivos
- 📝 Ejercicios y quizzes con calificación
- 🎮 Sistema de desbloqueo por progreso

## 1.2 ¿Qué problema resuelve?

Los estudiantes de ingeniería agroindustrial enfrentan dificultades para:
- **Visualizar** sistemas con múltiples corrientes de entrada/salida
- **Entender** el efecto de modificar variables (flujos másicos, temperaturas)
- **Conectar** la teoría con aplicaciones reales en la industria alimentaria

## 1.3 ¿Qué NO es?

| ❌ No es | ✅ Es |
|----------|-------|
| Un LMS completo | Un libro interactivo focalizado |
| Una app mobile | Web responsive (desktop + tablet) |
| Un sistema de gestión académica | Una herramienta de aprendizaje |
| Genérico | Específico para la materia |

---

# 2. Stakeholders

## 2.1 Roles y Responsabilidades

| Rol | Usuario | Responsabilidades |
|-----|---------|-------------------|
| **Estudiante** | Alumno de Ing. Agroindustrial | Consumir contenido, hacer ejercicios, desbloquear módulos |
| **Profesor** | 1 docente | Crear contenido, configurar desbloqueos, ver métricas |
| **Administrador** | Futuro | Gestión de usuarios, configuración global |

## 2.2 Flujo de Usuarios

```
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Profesor   │────▶│   Sistema    │◀────│   Estudiante    │
│  (crea)     │     │              │     │   (consume)     │
└─────────────┘     └──────────────┘     └─────────────────┘
       │                   ▲                      │
       │                   │                      │
       ▼                   │                      ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────────┐
│  Dashboard   │     │  Progress   │◀────│   Simulador     │
│  Métricas   │     │  Grades     │     │   Quiz          │
└─────────────┘     └──────────────┘     └─────────────────┘
```

---

# 3. Módulos Propuestos (Roadmap)

## 3.1 Estructura General

```
📚 Roadmap de Contenido — Balance y Energía en Procesos Agroindustriales

┌─────────────────────────────────────────────────────────────┐
│  MÓDULO 1: Fundamentos de Balances                          │
│  ├── 1.1 Introducción a balances de materia                  │
│  ├── 1.2 Variables y corrientes en sistemas                  │
│  └── 1.3 Sistema Internacional de unidades                   │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 2: Balance de Materia Estacionario                │
│  ├── 2.1 Ecuaciones generales de balance                    │
│  ├── 2.2 Operaciones de mezcla                             │
│  ├── 2.3 Operaciones de separación                         │
│  └── 🎮 SIMULADOR: Mezclador de corrientes                  │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 3: Balance de Materia Transitorio                │
│  ├── 3.1 Estado no estacionario                             │
│  ├── 3.2 Acumulación en tanques                             │
│  └── 🎮 SIMULADOR: Tanque de llenado/vaciado                │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 4: Balance de Energía Estacionario                │
│  ├── 4.1 Balance de calor (Q = m·Cp·ΔT)                    │
│  ├── 4.2 Intercambiadores de calor                          │
│  └── 🎮 SIMULADOR: Intercambiador de calor                  │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 5: Balance de Energía Transitorio                │
│  ├── 5.1 Acumulación de energía en sistemas                 │
│  └── 🎮 SIMULADOR: Calentamiento de tanque                  │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 6: Balances Combinados                            │
│  ├── 6.1 Materia + Energía simultáneos                      │
│  ├── 6.2 Evaporador de jugo                                 │
│  └── 🎮 SIMULADOR: Evaporador                               │
├─────────────────────────────────────────────────────────────┤
│  🔒 MÓDULO 7: Operaciones Unitarias Avanzadas               │
│  ├── 7.1 Secado y concentración                             │
│  ├── 7.2 Destilación                                       │
│  ├── 7.3 Cristalización y liofilización                     │
│  └── 🎮 SIMULADORES: Secador, cristalizador                 │
└─────────────────────────────────────────────────────────────┘

🔒 = Bloqueado por nota mínima (requiere módulo anterior aprobado)
🎮 = Incluye simulador interactivo
```

## 3.2 Contenido Académico Detallado

### Balances de Materia

**Estacionario (Régimen Permanente):**
```
∑Entrada = ∑Salida
m₁ + m₂ = m₃ + m₄
```

**Transitorio (Régimen Transitorio):**
```
Acumulación = Entrada - Salida + Generación - Consumo
d(m·x)/dt = ṁ₁x₁ - ṁ₂x₂
```

### Balances de Energía

**Estacionario:**
```
Q + W = ∑ṁₒut·ĥₒut - ∑ṁᵢn·ĥᵢn
```

**Transitorio:**
```
dE/dt = Q + W + ∑ṁᵢn·ĥᵢn - ∑ṁₒut·ĥₒut
```

### Operaciones Unitarias Cubiertas

| Operación | Descripción | Tipo de Balance |
|-----------|-------------|------------------|
| Mezcla | Combinar corrientes | Materia |
| Separación | Dividir corrientes | Materia |
| Evaporador | Remover agua | Combinado |
| Secador | Remover humedad | Combinado |
| Intercambiador | Transferencia de calor | Energía |
| Destilación | Separación por volatilidad | Combinado |
| Cristalizador | Formación de cristales | Combinado |
| Liofilizador | Secado por freeze | Combinado |

---

# 4. Features por Rol

## 4.1 Estudiante

| Feature | Descripción | Prioridad |
|---------|-------------|-----------|
| **Ver contenido** | Texto explicativo con fórmulas (KaTeX), diagramas SVG | Must |
| **Simuladores interactivos** | Manipular variables y ver resultados en tiempo real | Must |
| **Ejercicios/Quizzes** | Preguntas con nota mínima para desbloquear siguiente módulo | Must |
| **Progreso visible** | Barra de progreso, módulos desbloqueados/bloqueados | Must |
| **Historial de notas** | Ver calificaciones históricas | Should |
| **Reintentar quiz** | Hasta 3 intentos por quiz | Must |

## 4.2 Profesor

| Feature | Descripción | Prioridad |
|---------|-------------|-----------|
| **Dashboard principal** | Vista general: total estudiantes, módulos completados, notas promedio | Must |
| **Métricas por estudiante** | Tiempo en cada módulo, notas, módulos desbloqueados | Must |
| **Métricas por módulo** | % aprobación, ejercicios más fallidos | Should |
| **Configurar requisitos** | Definir nota mínima para desbloquear (ej: 70%) | Must |
| **Ver detalle estudiante** | Drill-down a estudiante individual | Should |
| **Gestión de contenido** | CRUD de módulos, lecciones, ejercicios | Deferred |

---

# 5. Sistema de Progreso (Gamificación)

## 5.1 Flujo de Desbloqueo

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│    Estudiante completa LECCIONES del MÓDULO N           │
│                         │                               │
│                         ▼                               │
│    ┌─────────────────────────────────────┐             │
│    │  Estudiante realiza QUIZ/EJERCICIO   │             │
│    └─────────────────────────────────────┘             │
│                         │                               │
│                         ▼                               │
│    ┌─────────────────────────────────────┐             │
│    │  ¿Nota ≥ Nota Mínima Configurada?  │             │
│    │         (Default: 70%)              │             │
│    └─────────────────────────────────────┘             │
│              │                    │                     │
│         SÍ   │                    │   NO                │
│              ▼                    ▼                     │
│    ┌────────────────┐    ┌────────────────────┐        │
│    │ ✅ DESBLOQUEA  │    │ 🔒 MANTIENE         │        │
│    │ MÓDULO N+1     │    │ BLOQUEADO           │        │
│    └────────────────┘    │                      │        │
│                          │ Intentos restantes:   │        │
│                          │ SÍ → Puede reintentar│        │
│                          │ NO → Debe esperar    │        │
│                          └────────────────────┘        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 5.2 Reglas de Desbloqueo

| Parámetro | Valor | Configurable |
|-----------|-------|--------------|
| Nota mínima para aprobar | 70% | ✅ Sí |
| Intentos máximos por quiz | 3 | ✅ Sí |
| Tiempo de espera entre intentos | Sin límite | — |
| Módulo 1 siempre desbloqueado | ✅ | ❌ No |

## 5.3 Estados del Módulo

```
     ┌──────────┐
     │  LOCKED  │ ◀── Módulo anterior no aprobado
     └────┬─────┘
          │ (aprueba módulo anterior)
          ▼
     ┌──────────┐
     │ UNLOCKED │ ◀── Disponible para estudiar
     └────┬─────┘
          │ (completa lecciones)
          ▼
     ┌──────────┐
     │  QUIZ    │ ◀── En evaluación
     └────┬─────┘
          │ (nota ≥ 70%)
    ┌─────┴─────┐
    ▼           ▼
┌───────┐  ┌────────┐
│ PASS  │  │  FAIL  │
└───────┘  └────────┘
```

---

# 6. Stack Tecnológico

## 6.1 Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  React 18 + TypeScript + Tailwind CSS                    │ │
│  │  ├── Zustand (estado global: progreso, auth)            │ │
│  │  ├── React Router (navegación entre módulos)            │ │
│  │  ├── KaTeX (renderizado de fórmulas matemáticas)         │ │
│  │  ├── Recharts (visualización de datos en dashboard)      │ │
│  │  └── Custom SVG (diagramas de flujo de procesos)        │ │
│  └───────────────────────────────────────────────────────────┘ │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTPS/REST API
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BACKEND                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  Node.js + Express + TypeScript                          │ │
│  │  ├── JWT (autenticación simple)                          │ │
│  │  ├── Zod (validación de schemas)                        │ │
│  │  ├── bcrypt (hash de contraseñas)                       │ │
│  │  └── CORS configurado                                     │ │
│  └───────────────────────────────────────────────────────────┘ │
└────────────────────────────┬────────────────────────────────────┘
                             │ SQL
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                       DATABASE                                   │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │  PostgreSQL (Supabase o Railway)                         │ │
│  │  └── Tablas: users, modules, lessons, exercises, progress │ │
│  └───────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

## 6.2 Frontend — Decisiones Detalladas

| Tecnología | Decisión | Razón |
|------------|----------|-------|
| **Framework** | React 18 | Ecosistema maduro, muchos devs disponibles |
| **Lenguaje** | TypeScript | Tipado fuerte reduce bugs en simuladores |
| **Estilos** | Tailwind CSS |快速 desarrollo, consistente |
| **Estado global** | Zustand | Más simple que Redux, suficiente para el scope |
| **Routing** | React Router v6 | Estándar de facto |
| **Matemáticas** | KaTeX | Renderizado rápido de LaTeX (fórmulas) |
| **Gráficos** | Recharts | Charts para dashboard docente |
| **Diagramas** | SVG custom | Control total para diagramas de flujo |

## 6.3 Backend — Decisiones Detalladas

| Tecnología | Decisión | Razón |
|------------|----------|-------|
| **Runtime** | Node.js 20 | JavaScript full-stack, fácil de deploy |
| **Framework** | Express | Minimal, flexible, ampliamente usado |
| **Lenguaje** | TypeScript | Consistencia con frontend |
| **Auth** | JWT | Simple, stateless, suficiente para 1 profesor |
| **Validación** | Zod | Type-safe schemas |
| **Hash** | bcrypt | Estándar para contraseñas |

## 6.4 Base de Datos

| Tecnología | Decisión | Razón |
|------------|----------|-------|
| **Motor** | PostgreSQL | Datos relacionales estrictos |
| **Host** | Supabase | Free tier 500MB, API ready, auth incluido |
| **ORM** | Prisma | Type-safe, migrations fáciles |

## 6.5 Deployment

| Componente | Servicio | Costo |
|------------|----------|-------|
| Frontend | Vercel | Gratis |
| Backend | Railway | Gratis tier |
| Database | Supabase | Gratis tier |

**Total costo estimado: $0/mes** (perfecto para proyecto académico)

---

# 7. Modelo de Datos

## 7.1 Diagrama Entidad-Relación Simplificado

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│      USER       │     │     MODULE      │     │     LESSON      │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id              │     │ id              │     │ id              │
│ email           │     │ title           │     │ module_id (FK)  │
│ password_hash   │     │ description     │     │ title           │
│ name            │     │ order           │     │ content (md)    │
│ role            │     │ min_grade       │     │ order           │
│ created_at      │     │ is_active       │     │ created_at      │
└────────┬────────┘     └────────┬────────┘     └────────┬────────┘
         │                         │                        │
         │    ┌────────────────────┘                        │
         │    │                                             │
         ▼    ▼                                             ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│    PROGRESS     │     │    EXERCISE     │     │     GRADE       │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│ id              │     │ id              │     │ id              │
│ user_id (FK)    │     │ lesson_id (FK)  │     │ user_id (FK)    │
│ module_id (FK)  │     │ type            │     │ exercise_id(FK) │
│ status          │     │ question        │     │ score           │
│ unlocked_at     │     │ options (JSON)  │     │ attempts        │
│ completed_at    │     │ correct_answer  │     │ submitted_at    │
└─────────────────┘     │ points          │     └─────────────────┘
                        │ order           │
                        └─────────────────┘
```

## 7.2 Detalle de Tablas

### USERS

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| email | VARCHAR(255) | Unique, login |
| password_hash | VARCHAR(255) | bcrypt hash |
| name | VARCHAR(100) | Nombre completo |
| role | ENUM | 'student' o 'teacher' |
| created_at | TIMESTAMP | Fecha de registro |

### MODULES

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| title | VARCHAR(200) | Título del módulo |
| description | TEXT | Descripción breve |
| order | INTEGER | Posición en roadmap |
| min_grade | DECIMAL(5,2) | Nota mínima (default 70) |
| is_active | BOOLEAN | Visible para estudiantes |

### LESSONS

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| module_id | UUID | Foreign key → Module |
| title | VARCHAR(200) | Título de la lección |
| content | TEXT | Contenido (Markdown) |
| order | INTEGER | Posición dentro del módulo |

### EXERCISES

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| lesson_id | UUID | Foreign key → Lesson |
| type | ENUM | 'quiz' o 'interactive' |
| question | TEXT | Pregunta/enunciado |
| options | JSON | Opciones (para quiz) |
| correct_answer | JSON | Respuesta correcta |
| points | INTEGER | Puntos máximos |

### PROGRESS

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key → User |
| module_id | UUID | Foreign key → Module |
| status | ENUM | 'locked', 'unlocked', 'completed' |
| unlocked_at | TIMESTAMP | Cuándo se desbloqueó |
| completed_at | TIMESTAMP | Cuándo completó |

### GRADES

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key → User |
| exercise_id | UUID | Foreign key → Exercise |
| score | DECIMAL(5,2) | Nota obtenida (0-100) |
| attempts | INTEGER | Número de intentos |
| submitted_at | TIMESTAMP | Fecha de envío |

---

# 8. Requisitos No Funcionales

## 8.1 Performance

| Métrica | Requisito | Prioridad |
|---------|-----------|-----------|
| Tiempo de carga inicial | < 3s en 3G | Must |
| Time to Interactive | < 5s | Should |
| Cambio de módulo | < 500ms | Must |
| Actualización de simulador | 60 FPS | Must |

## 8.2 Compatibilidad

| Item | Requisito |
|------|-----------|
| **Navegadores** | Chrome 90+, Firefox 90+, Edge 90+, Safari 14+ |
| **Responsive** | Desktop (1024px+), Tablet (768px+) |
| **Mobile** | Opcional para v2 |

## 8.3 Seguridad

| Item | Implementación |
|------|----------------|
| **Transporte** | HTTPS obligatorio |
| **Auth** | JWT con expiry 24h |
| **Contraseñas** | bcrypt con salt rounds 12 |
| **CORS** | Whitelist de origins |
| **Input** | Validación server-side con Zod |

## 8.4 Accesibilidad

| Estándar | Nivel |
|----------|-------|
| WCAG 2.1 | AA |
| Semantic HTML | Requerido |
| Keyboard navigation | Requerido |
| Color contrast | 4.5:1 mínimo |

## 8.5 Disponibilidad

| Métrica | Valor |
|---------|-------|
| Uptime objetivo | 99% |
| Mantenimiento | Ventanas fuera de horario lectivo |
| Backup DB | Daily automático (Supabase) |

---

# 9. Alcance MVP

## 9.1 v1.0 — MVP (4-6 semanas estimado)

### Incluido ✅

| Feature | Descripción |
|---------|-------------|
| Auth simple | Login/registro con email y contraseña |
| 5-7 módulos | Contenido básico con fórmulas KaTeX |
| 2 simuladores | Mezclador + Evaporador |
| Sistema de quizzes | Preguntas de opción múltiple |
| Desbloqueo por nota | Nota mínima configurable |
| Dashboard profesor | Vista básica de métricas |
| Responsive | Desktop + Tablet |

### Excluido ❌

| Feature | Versión |
|---------|---------|
| Editor de contenido para profesor | v2 |
| Más simuladores (tanque, intercambiador) | v2 |
| Estadísticas avanzadas | v2 |
| Exportar reportes a PDF/Excel | v2 |
| Gamificación adicional (badges, logros) | v2 |
| Autenticación con Google/universidad | v2 |
| App mobile | v3 |

## 9.2 Roadmap de Versiones

```
v1.0 MVP                    v2.0 Full                v3.0 Plus
├── Auth simple             ├── Editor contenido      ├── App mobile
├── 5 módulos               ├── Más simuladores       ├── OAuth institucional
├── 2 simuladores           ├── Dashboard avanzado    ├── Offline support
├── Quizzes                 ├── Reportes export       ├── Gamificación completa
└── Dashboard básico        └── Estadísticas          └── Multi-idioma
```

---

# 10. Decisiones de Arquitectura

## 10.1 ¿Por qué React y no Next.js?

| Factor | Decisión |
|--------|----------|
| **Interactividad** | Los simuladores necesitan control granular del estado |
| **Complejidad** | SPA es más simple para apps con mucho estado client-side |
| **SSR** | No necesitamos SEO ni Server-Side Rendering |
| **Migración** | Fácil migrar a Next.js después si se necesita SSR |

## 10.2 ¿Por qué Zustand y no Redux?

| Factor | Decisión |
|--------|----------|
| **Complejidad** | Zustand es 10x más simple |
| ** Boilerplate** | Casi none |
| **Performance** | Suficiente para el scope |
| **TypeScript** | Excelente inferencia |

## 10.3 ¿Por qué PostgreSQL y no MongoDB?

| Factor | Decisión |
|--------|----------|
| **Relaciones** | Los datos son altamente relacionales |
| **Transacciones** | Necesitamos integridad referencial |
| **Supabase** | Ofrece auth, real-time, y hosting DB en uno |

## 10.4 ¿Por qué JWT y no OAuth?

| Factor | Decisión |
|--------|----------|
| **Scope** | Solo 1 profesor + estudiantes |
| **Complejidad** | OAuth es overkill |
| **Custom UI** | We need custom login anyway |

---

# Anexo A: Wireframe de Simuladores

## A.1 Simulador de Mezclador

```
┌─────────────────────────────────────────────────────────────────┐
│  MÓDULO 2: Balance de Materia Estacionario                     │
│  SIMULADOR: Mezclador de Corrientes                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│    ┌─────────┐         ┌─────────┐                              │
│    │Corrida A│         │Corrida B│                              │
│    │ṁ = 5 kg/s        │ṁ = 3 kg/s                              │
│    │x = 0.2           │x = 0.8                               │
│    │        └─────────┴────┬────┘                                │
│    └──────────────────────┼──┘                                 │
│                           ▼                                      │
│                    ┌──────────────┐                              │
│                    │   MEZCLADOR  │                              │
│                    │      ⚙️       │                              │
│                    └──────┬───────┘                              │
│                           │                                      │
│                           ▼                                      │
│                    ┌──────────────┐                              │
│                    │  Corrida C   │                              │
│                    │  ṁ = ? kg/s  │                              │
│                    │  x = ?       │                              │
│                    └──────────────┘                              │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │  Ecuación: m₁ + m₂ = m₃  →  5 + 3 = 8 kg/s                 ││
│  │  Fracción: m₁x₁ + m₂x₂ = m₃x₃                               ││
│  │           5(0.2) + 3(0.8) = 8(x₃)                          ││
│  │           1 + 2.4 = 8x₃  →  x₃ = 0.425                      ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                 │
│  [▶ CALCULAR]  [🔄 RESET]                                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## A.2 Dashboard del Profesor

```
┌─────────────────────────────────────────────────────────────────┐
│  📊 DASHBOARD DEL PROFESOR                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐│
│  │ 25         │  │ 68%        │  │ 72%        │  │ 4.2/5      ││
│  │ Estudiantes│  │ Promedio   │  │ Tasa Aprob.│  │ Rating     ││
│  └────────────┘  └────────────┘  └────────────┘  └────────────┘│
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Avance por Módulo (%)                    [Bar Chart]    │  │
│  │  ████████████████████████░░░░░ Mod 1: 95%                │  │
│  │  ████████████████░░░░░░░░░░░░ Mod 2: 70%                 │  │
│  │  ██████████░░░░░░░░░░░░░░░░░░ Mod 3: 45%                 │  │
│  │  ███░░░░░░░░░░░░░░░░░░░░░░░░░ Mod 4: 20%                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Ejercicios con Mayor Índice de Fallos                   │  │
│  │  1. Ejercicio 3.2 (Tanque transitorio) — 65% fallidos   │  │
│  │  2. Ejercicio 5.1 (Balance combinado) — 55% fallidos     │  │
│  │  3. Ejercicio 2.4 (Separador) — 40% fallidos             │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

# Anexo B: API Endpoints

## B.1 Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | /api/auth/register | Registrar usuario |
| POST | /api/auth/login | Iniciar sesión |
| GET | /api/auth/me | Obtener usuario actual |

## B.2 Módulos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/modules | Listar módulos (con estado para estudiante) |
| GET | /api/modules/:id | Detalle de módulo |
| POST | /api/modules | Crear módulo (profesor) |
| PUT | /api/modules/:id | Actualizar módulo (profesor) |

## B.3 Progreso

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/progress | Obtener progreso del estudiante |
| PUT | /api/progress/:moduleId/unlock | Desbloquear módulo |
| PUT | /api/progress/:moduleId/complete | Marcar como completado |

## B.4 Ejercicios y Calificaciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/exercises/:lessonId | Obtener ejercicios de lección |
| POST | /api/grades | Enviar respuesta |
| GET | /api/grades/history | Historial de calificaciones |

## B.5 Dashboard (Profesor)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /api/dashboard/stats | Estadísticas generales |
| GET | /api/dashboard/students | Lista de estudiantes |
| GET | /api/dashboard/students/:id | Detalle de estudiante |
| GET | /api/dashboard/modules | Stats por módulo |

---

*Documento generado el 26 de marzo de 2026*
*Universidad Surcolombiana — Neiva, Colombia*
