# 📋 Task List — Implementación
## Libro Virtual Interactivo — Balance y Energía en Procesos Agroindustriales

**Proyecto:** libro-virtual-agroindustrial  
**Versión:** 1.0  
**Fecha:** 1 de abril de 2026

---

## Fase 1: Setup del Proyecto (Días 1-2)

### Tarea 1.1: Inicializar Frontend
- [x] **1.1.1** Crear proyecto Vite + React + TypeScript
- [x] **1.1.2** Configurar Tailwind CSS
- [x] **1.1.3** Instalar dependencias: zustand, react-router-dom, kaTeX, recharts, react-hook-form
- [x] **1.1.4** Configurar estructura de carpetas base
- [x] **1.1.5** Crear archivo de configuración de rutas

**Prioridad:** HIGH  
**Esfuerzo:** SMALL  
**Dependencias:** ninguna

---

### Tarea 1.2: Inicializar Backend
- [x] **1.2.1** Crear proyecto Node.js + Express + TypeScript
- [x] **1.2.2** Configurar Prisma ORM
- [x] **1.2.3** Instalar dependencias: bcrypt, jsonwebtoken, zod, cors
- [x] **1.2.4** Crear estructura de carpetas (controllers, services, routes, middleware)
- [x] **1.2.5** Configurar variables de entorno

**Prioridad:** HIGH  
**Esfuerzo:** SMALL  
**Dependencias:** 1.1

---

### Tarea 1.3: Configurar Base de Datos
- [x] **1.3.1** Crear proyecto en Supabase
- [x] **1.3.2** Generar schema Prisma con el modelo de datos
- [ ] **1.3.3** Ejecutar migración inicial (requiere Supabase configurado)
- [ ] **1.3.4** Ejecutar seed de datos iniciales (7 módulos)

**Prioridad:** HIGH  
**Esfuerzo:** SMALL  
**Dependencias:** 1.2

---

## Fase 2: Autenticación (Días 3-4)

### Tarea 2.1: Registro de Usuarios
- [x] **2.1.1** Crear modelo de usuario en Prisma (completado en schema)
- [x] **2.1.2** Implementar endpoint POST /api/auth/register
- [x] **2.1.3** Crear página de registro (RegisterPage.tsx)
- [x] **2.1.4** Implementar validación con Zod
- [x] **2.1.5** Hashear contraseña con bcrypt

### Tarea 2.2: Login y JWT
- [x] **2.2.1** Implementar endpoint POST /api/auth/login
- [x] **2.2.2** Generar JWT token con payload {userId, email, role}
- [x] **2.2.3** Crear página de login (LoginPage.tsx)
- [x] **2.2.4** Implementar auth middleware (verificar JWT)
- [x] **2.2.5** Configurar protected routes en React

### Tarea 2.3: Stores de Autenticación
- [x] **2.3.1** Crear Zustand authStore
- [x] **2.3.2** Persistir token en localStorage
- [x] **2.3.3** Implementar hook useAuth()
- [x] **2.3.4** Crear componente ProtectedRoute

**Prioridad:** HIGH  
**Esfuerzo:** SMALL  
**Dependencias:** 2.2

---

## Fase 3: Sistema de Módulos (Días 5-7)

### Tarea 3.1: Listar Módulos
- [x] **3.1.1** Crear endpoint GET /api/modules
- [x] **3.1.2** Incluir progreso del usuario en la respuesta
- [x] **3.1.3** Crear Component ModuleCard (integrado en StudentDashboard)
- [x] **3.1.4** Crear Component ModuleList (integrado en StudentDashboard)
- [x] **3.1.5** Crear página StudentDashboard

### Tarea 3.2: Ver Contenido de Lección
- [x] **3.2.1** Crear endpoint GET /api/modules/:id
- [x] **3.2.2** Incluir lecciones y ejercicios anidados
- [x] **3.2.3** Crear componente LessonContent (con ReactMarkdown)
- [x] **3.2.4** Crear página ModulePage
- [x] **3.2.5** Implementar navegación entre lecciones

### Tarea 3.3: Desbloqueo de Módulos
- [x] **3.3.1** Implementar lógica de unlock en backend
- [x] **3.3.2** Crear endpoint POST /api/progress/:moduleId/unlock
- [x] **3.3.3** Validar que módulo anterior esté completado
- [x] **3.3.4** Actualizar Zustand progressStore (integrado en auth)
- [x] **3.3.5** Mostrar estado visual (lock/unlock icon)

**Prioridad:** HIGH  
**Esfuerzo:** MEDIUM  
**Dependencias:** 3.2

---

## Fase 4: Sistema de Quizzes (Días 8-10)

### Tarea 4.1: Preguntas de Opción Múltiple
- [x] **4.1.1** Crear endpoint GET /api/exercises/:lessonId (integrado en module/:id)
- [x] **4.1.2** Crear componente QuestionCard (integrado en ModulePage)
- [x] **4.1.3** Crear componente AnswerOption (integrado en ModulePage)
- [x] **4.1.4** Implementar selección de respuesta
- [x] **4.1.5** Crear QuizContainer (integrado en ModulePage)

### Tarea 4.2: Evaluación y Calificación
- [x] **4.2.1** Crear endpoint POST /api/grades
- [x] **4.2.2** Validar respuesta correcta
- [x] **4.2.3** Calcular puntuación (score/points)
- [x] **4.2.4** Determinar si pasa (≥ 70%)
- [x] **4.2.5** Actualizar progreso si aprueba

### Tarea 4.3: Resultados del Quiz
- [x] **4.3.1** Crear componente QuizResults (integrado en ModulePage)
- [x] **4.3.2** Mostrar score, tiempo, preguntas correctas
- [x] **4.3.3** Indicar si aprueba o reprueba
- [x] **4.3.4** Mostrar intentos restantes
- [ ] **4.3.5** Implementar botón de reintento (max 3)

**Prioridad:** MEDIUM  
**Esfuerzo:** SMALL  
**Dependencias:** 4.2

---

## Fase 5: Simuladores Interactivos (Días 11-15)

### Tarea 5.1: Motor de Cálculo
- [ ] **5.1.1** Crear utils/calculations/massBalance.ts
- [ ] **5.1.2** Implementar función calculateMixer()
- [ ] **5.1.3** Crear utils/calculations/combinedBalance.ts
- [ ] **5.1.4** Implementar función calculateEvaporator()
- [ ] **5.1.5** Agregar validación de inputs

**Prioridad:** HIGH  
**Esfuerzo:** MEDIUM  
**Dependencias:** 3.2

---

### Tarea 5.2: Componentes del Simulador
- [ ] **5.2.1** Crear componente SimulatorBase
- [ ] **5.2.2** Crear componente StreamInput (slider + input)
- [ ] **5.2.3** Crear componente ResultCard
- [ ] **5.2.4** Crear componente CalculationSteps (muestra desarrollo)
- [ ] **5.2.5** Crear Zustand simulatorStore

**Prioridad:** HIGH  
**Esfuerzo:** MEDIUM  
**Dependencias:** 5.1

---

### Tarea 5.3: Simulador Mezclador
- [ ] **5.3.1** Crear componente MixerDiagram (SVG)
- [ ] **5.3.2** Crear página MixerSimulatorPage
- [ ] **5.3.3** Integrar inputs → cálculo → outputs
- [ ] **5.3.4** Agregar animación de flujo (CSS)
- [ ] **5.3.5** Implementar desarrollo paso a paso

**Prioridad:** HIGH  
**Esfuerzo:** LARGE  
**Dependencias:** 5.2

---

### Tarea 5.4: Simulador Evaporador
- [ ] **5.4.1** Crear componente EvaporatorDiagram (SVG)
- [ ] **5.4.2** Crear página EvaporatorSimulatorPage
- [ ] **5.4.3** Implementar cálculos combinados (masa + energía)
- [ ] **5.4.4** Mostrar balance de energía (Q requerido)
- [ ] **5.4.5** Integrar con sistema de progreso

**Prioridad:** HIGH  
**Esfuerzo:** LARGE  
**Dependencias:** 5.3

---

## Fase 6: Dashboard del Profesor (Días 16-19)

### Tarea 6.1: Estadísticas Generales
- [ ] **6.1.1** Crear endpoint GET /api/dashboard/stats
- [ ] **6.1.2** Calcular: total estudiantes, promedio notas, tasa aprobación
- [ ] **6.1.3** Crear componente StatsCard
- [ ] **6.1.4** Crear página TeacherDashboard
- [ ] **6.1.5** Mostrar gráfico de barras con Recharts

**Prioridad:** MEDIUM  
**Esfuerzo:** MEDIUM  
**Dependencias:** 5.4

---

### Tarea 6.2: Lista de Estudiantes
- [ ] **6.2.1** Crear endpoint GET /api/dashboard/students
- [ ] **6.2.2** Implementar paginación (page, limit)
- [ ] **6.2.3** Crear componente StudentTable
- [ ] **6.2.4** Agregar búsqueda por nombre/email
- [ ] **6.2.5** Implementar ordenamiento por columna

**Prioridad:** MEDIUM  
**Esfuerzo:** MEDIUM  
**Dependencias:** 6.1

---

### Tarea 6.3: Detalle de Estudiante
- [ ] **6.3.1** Crear endpoint GET /api/dashboard/students/:id
- [ ] **6.3.2** Mostrar: módulos completados, notas, tiempo activo
- [ ] **6.3.3** Crear página StudentDetailPage
- [ ] **6.3.4** Mostrar historial de calificaciones
- [ ] **6.3.5** Implementar drill-down a ejercicios específicos

**Prioridad:** MEDIUM  
**Esfuerzo:** MEDIUM  
**Dependencias:** 6.2

---

### Tarea 6.4: Métricas por Módulo
- [ ] **6.4.1** Crear endpoint GET /api/dashboard/modules
- [ ] **6.4.2** Calcular: % aprobación por módulo, avg grade
- [ ] **6.4.3** Identificar ejercicios con más fallos
- [ ] **6.4.4** Crear componente ExerciseFailChart
- [ ] **6.4.5** Mostrar recomendaciones de contenido a revisar

**Prioridad:** LOW  
**Esfuerzo:** MEDIUM  
**Dependencias:** 6.3

---

## Fase 7: Polish y Deploy (Días 20-22)

### Tarea 7.1: Responsive Design
- [ ] **7.1.1** Verificar en tablet (768px)
- [ ] **7.1.2** Verificar en desktop (1024px+)
- [ ] **7.1.3** Ajustar Grid layouts
- [ ] **7.1.4** Testear navegación touch

**Prioridad:** MEDIUM  
**Esfuerzo:** SMALL  
**Dependencias:** 6.4

---

### Tarea 7.2: Estados y Error Handling
- [ ] **7.2.1** Crear componente Loading (spinner)
- [ ] **7.2.2** Crear componente ErrorBoundary
- [ ] **7.2.3** Mostrar errores Toast (no alerts)
- [ ] **7.2.4** Manejar errores de red (offline)
- [ ] **7.2.5** Páginas de error 404, 403, 500

**Prioridad:** MEDIUM  
**Esfuerzo:** SMALL  
**Dependencias:** 7.1

---

### Tarea 7.3: Deploy
- [ ] **7.3.1** Deploy frontend a Vercel
- [ ] **7.3.2** Deploy backend a Railway
- [ ] **7.3.3** Configurar variables de producción
- [ ] **7.3.4** Verificar HTTPS
- [ ] **7.3.5** Testing end-to-end (happy path)

**Prioridad:** HIGH  
**Esfuerzo:** MEDIUM  
**Dependencias:** 7.2

---

## Resumen de Fases

| Fase | Descripción | Días | Tasks |
|------|-------------|------|-------|
| 1 | Setup | 2 | 3 |
| 2 | Autenticación | 2 | 3 |
| 3 | Módulos | 3 | 3 |
| 4 | Quizzes | 3 | 3 |
| 5 | Simuladores | 5 | 4 |
| 6 | Dashboard | 4 | 4 |
| 7 | Polish + Deploy | 3 | 3 |
| **TOTAL** | | **22** | **23** |

---

## Notas

- Las tareas de "Configurar Base de Datos" (1.3) requiere cuenta de Supabase
- Las tareas de "Deploy" (7.3) requieren cuenta de Vercel y Railway
- Este roadmap asume desarrollo en paralelo (frontend y backend)
- Las fechas son estimadas, ajustar según disponibilidad

---

*Documento creado el 1 de abril de 2026*
*Universidad Surcolombiana — Neiva, Colombia*