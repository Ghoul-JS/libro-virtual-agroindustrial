# 📖 Plan de Tutorial de Uso - Libro Virtual Interactivo

## Visión General

El tutorial debe ser una experiencia guiada que explique a los estudiantes cómo usar la plataforma paso a paso, sin necesidad de intervención del profesor.

---

## Estructura del Tutorial

### 1.tour Inicial (Primer Login)

Al crear una cuenta y hacer el primer login, el estudiante verá un **tour de bienvenida** que explica:

```
┌─────────────────────────────────────────────────────────────────┐
│                    🎯 BIENVENIDO AL LIBRO VIRTUAL               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ¡Hola! Vamos a mostrarte cómo funciona esta plataforma.       │
│                                                                 │
│  ▸ Este es tu panel de progreso                                │
│  ▸ Los módulos se desbloquean al aprobar                       │
│  ▸ Cada módulo tiene lecciones + evaluación                     │
│                                                                 │
│  [Siguiente →]                                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Pasos del tour:**

| Paso | Pantalla | Descripción |
|------|----------|--------------|
| 1 | Dashboard | "Aquí verás tu progreso. Cada módulo tiene un color:" |
| 2 | Módulos | "🔵 Azul = Desbloqueado, 🟢 Verde = Completado, ⚪ Gris = Bloqueado" |
| 3 | Contenido | "Cada lección tiene teoría + ejercicios de evaluación" |
| 4 | Quiz | "Para avanzar debes obtener al menos 70% en cada evaluación" |
| 5 | Completado | "¡Listo! Ya sabes cómo funciona. ¡Éxito en tu aprendizaje!" |

---

### 2. Indicadores Visuales en la Interfaz

Agregar **tooltips** y **badges** informativos:

```
┌────────────────────────────────────────────────────────────┐
│  MÓDULO 1 ✓ COMPLETADO      🔓 [?] tooltip: "Aprobado"   │
├────────────────────────────────────────────────────────────┤
│  MÓDULO 2 🔵 EN PROGRESO    [?] tooltip: "69% para pasar"│
├────────────────────────────────────────────────────────────┤
│  MÓDULO 3 ⚪ BLOQUEADO      [?] tooltip: "Requiere Módulo 2│
│                                                  completado"│
└────────────────────────────────────────────────────────────┘
```

---

### 3. Componente de Guía (Onboarding)

Crear un componente `TutorialGuide` que:

- Se muestra solo una vez por usuario
- Tiene botón "Saltar tour"
- Guarda en localStorage que ya se mostró
- Tiene animaciones suaves entre pasos

```tsx
// Componente propuesto
interface TutorialStep {
  title: string;
  description: string;
  target?: string; // CSS selector del elemento
  position: 'top' | 'bottom' | 'left' | 'right';
}

// Pasos del tutorial
const tutorialSteps: TutorialStep[] = [
  {
    title: "Tu Progreso",
    description: "Esta barra muestra qué porcentaje del curso has completado.",
    target: ".progress-bar",
    position: "bottom"
  },
  {
    title: "Módulos del Curso",
    description: "Cada tarjeta es un módulo. Haz clic en 'Continuar' para comenzar.",
    target: ".module-card",
    position: "top"
  },
  {
    title: "Sistema de Desbloqueo",
    description: "Para desbloquear el siguiente módulo necesitas 70% en el actual.",
    target: ".unlock-info",
    position: "left"
  }
];
```

---

### 4. Tutoriales Específicos por Sección

#### 4.1 Tutorial de Lección
```
┌─────────────────────────────────────────────────────────────────┐
│  📚 CÓMO ESTUDIAR UNA LECCIÓN                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. Lee el contenido teórico                                   │
│     └─ Las fórmulas están en azul, pasa el mouse para ver     │
│                                                                 │
│  2. Al final encontrarás una evaluación                        │
│     └─ Selecciona tu respuesta y presiona "Enviar"             │
│                                                                 │
│  3. Si obtienes 70% o más, avanzas al siguiente módulo      │
│     └─ Si no, puedes reintentar (tienes 3 intentos)           │
│                                                                 │
│  [Entendido, comenzar!]                                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.2 Tutorial de Simulador (futuro)
```
┌─────────────────────────────────────────────────────────────────┐
│  🔬 CÓMO USAR EL SIMULADOR                                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. Ajusta los valores de entrada                              │
│     └─ Usa los deslizadores o escribe directamente            │
│                                                                 │
│  2. Observa el diagrama                                        │
│     └─ Las corrientes se actualizan en tiempo real            │
│                                                                 │
│  3. Presiona "Calcular"                                         │
│     └─ Verás los resultados y el desarrollo paso a paso        │
│                                                                 │
│  4. Si tu respuesta es correcta, avanzas al siguiente        │
│                                                                 │
│  [Entendido, comenzar!]                                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### 5. Elementos de Interfaz Sugeridos

#### 5.1 Badge de Estado de Módulo
```tsx
<Badge variant="completed">✓ Completado</Badge>
<Badge variant="unlocked">🔓 Desbloqueado</Badge>
<Badge variant="locked">⚪ Bloqueado</Badge>
<Badge variant="current">📍 En curso</Badge>
```

#### 5.2 Tooltip de Información
```tsx
<Tooltip content="Necesitas 70% para desbloquear el siguiente módulo">
  <InfoIcon className="text-blue-500" />
</Tooltip>
```

#### 5.3 Barra de Progreso con Etiqueta
```
Progress: ████████░░░░░░░ 40% (2 de 7 módulos)
```

---

### 6. Flujo de Usuario Recomendado

```
LOGIN → TOUR DE BIENVENIDA → DASHBOARD
                                    ↓
                          ┌─────────┴─────────┐
                          ↓                   ↓
                    MÓDULO 1             MÓDULO 2+
                      ↓                     ↓
                LEER LECCIONES         [BLOQUEADO HASTA
                      ↓                   APROBAR MÓDULO 1]
                      ↓
                HACER QUIZ (70%)
                      ↓
            ┌────────┴────────┐
            ↓                 ↓
       APRUEBA ✓           REPRUEBA ✗
            ↓                 ↓
    DESBLOQUEA          REINTENTAR (3)
    MÓDULO 2                 intentos)
```

---

### 7. Plan de Implementación

| Prioridad | Componente | Descripción |
|-----------|------------|-------------|
| **ALTA** | Tour de bienvenida | Modal con 5 pasos al primer login |
| **ALTA** | Tooltips informativos | En cada módulo, muestra requisitos |
| **MEDIA** | Tutorial de lección | Guía dentro de cada página de lección |
| **MEDIA** | Indicadores visuales | Badges de estado (completado/bloqueado) |
| **BAJA** | Tutorial de simulador | Guía específica cuando se implemente |
| **BAJA** | Video tutorial | (opcional) Video explicativo |

---

### 8. Mockup del Tour de Bienvenida

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║                    🎉 ¡BIENVENIDO!                            ║
║                                                               ║
║    Este libro virtual te ayudará a aprender Balance de      ║
║    Materia y Energía en Procesos Agroindustriales.          ║
║                                                               ║
║    ┌─────────────────────────────────────────────────────┐   ║
║    │  📊 Tu Progreso                                     │   ║
║    │  Muestra qué tanto has avanzado en el curso       │   ║
║    │  ████████░░░░░░░░░░░░ 40%                           │   ║
║    └─────────────────────────────────────────────────────┘   ║
║                                                               ║
║    ┌─────────────────────────────────────────────────────┐   ║
║    │  📚 Módulos                                          │   ║
║    │  • Completa cada módulo para desbloquear el siguiente│   ║
║    │  • Necesitas 70% en la evaluación para aprobar       │   ║
║    └─────────────────────────────────────────────────────┘   ║
║                                                               ║
║    ┌─────────────────────────────────────────────────────┐   ║
║    │  🎯 Tu Meta                                           │   ║
║    │  "Balance y Energía en Procesos Agroindustriales"  │   ║
║    └─────────────────────────────────────────────────────┘   ║
║                                                               ║
║              [Saltar]        [Siguiente →]                   ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## Notas de Implementación

1. **Guardar estado**: Usar `localStorage` para recordar si el tour ya se mostró
2. **Personalizable**: El profesor puede activar/desactivar el tour desde el dashboard
3. **Responsivo**: El tour debe funcionar en móvil (tooltips adaptados)
4. **Accesible**: Incluir opción "Saltar" y poder revisitarla desde Settings

---

*Documento creado el 1 de abril de 2026*
*Universidad Surcolombiana - Neiva, Colombia*