# Technical Design Document
## Libro Virtual Interactivo — Balance y Energía en Procesos Agroindustriales

**Versión:** 1.0  
**Fecha:** 26 de marzo de 2026  
**Proyecto:** libro-virtual-agroindustrial

---

# Índice

1. [Arquitectura General](#1-arquitectura-general)
2. [Arquitectura de Componentes Frontend](#2-arquitectura-de-componentes-frontend)
3. [Diseño de Simuladores](#3-diseño-de-simuladores)
4. [Estado Global con Zustand](#4-estado-global-con-zustand)
5. [Flujo de Datos y Comunicación](#5-flujo-de-datos-y-comunicación)
6. [Seguridad y Autenticación](#6-seguridad-y-autenticación)
7. [Schema de Base de Datos](#7-schema-de-base-de-datos)
8. [Diseño de API](#8-diseño-de-api)
9. [Estructura de Proyecto](#9-estructura-de-proyecto)

---

# 1. Arquitectura General

## 1.1 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (React SPA)                         │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                     ZUSTAND (Estado Global)                          │  │
│  │  ├── authStore (user, token, role)                                   │  │
│  │  ├── progressStore (modules, currentModule, grades)                  │  │
│  │  ├── simulatorStore (inputs, outputs, calculation)                  │  │
│  │  └── uiStore (theme, sidebar, notifications)                         │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                    │                                       │
│         ┌─────────────────────────┼─────────────────────────┐             │
│         │                         │                         │             │
│         ▼                         ▼                         ▼             │
│  ┌─────────────┐          ┌─────────────┐          ┌─────────────┐        │
│  │   PAGES     │          │ COMPONENTS │          │  HOOKS      │        │
│  │             │          │             │          │             │        │
│  │ - Login     │          │ - ModuleCard│          │ - useAuth   │        │
│  │ - Dashboard │          │ - Simulator│          │ - useModule │        │
│  │ - ModuleView│          │ - Quiz     │          │ - useCalc   │        │
│  │ - Simulator │          │ - Charts   │          │             │        │
│  └─────────────┘          └─────────────┘          └─────────────┘        │
│                                                                             │
└────────────────────────────────────────────┬────────────────────────────────┘
                                             │ HTTPS/REST API
                                             ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                             BACKEND (Node.js + Express)                    │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                       MIDDLEWARE CHAIN                                │  │
│  │  [CORS] → [Auth] → [Role Check] → [Validation] → [Controller]        │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                    │                                       │
│         ┌─────────────────────────┼─────────────────────────┐             │
│         ▼                         ▼                         ▼             │
│  ┌─────────────┐          ┌─────────────┐          ┌─────────────┐        │
│  │ CONTROLLERS │          │  SERVICES   │          │   UTILS    │        │
│  │             │          │             │          │             │        │
│  │ - auth     │          │ - auth      │          │ - jwt      │        │
│  │ - modules  │          │ - modules   │          │ - errors   │        │
│  │ - progress │          │ - progress  │          │ - validate │        │
│  │ - grades   │          │ - grades    │          │             │        │
│  │ - dashboard│          │ - dashboard│          │             │        │
│  └─────────────┘          └─────────────┘          └─────────────┘        │
│                                    │                                       │
└────────────────────────────────────┴───────────────────────────────────────┘
                                             │
                                             ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DATABASE (PostgreSQL via Prisma)                 │
│                                                                             │
│  ┌─────────┐  ┌─────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐      │
│  │  USER   │  │ MODULE  │  │ LESSON   │  │ EXERCISE  │  │PROGRESS │      │
│  └─────────┘  └─────────┘  └──────────┘  └──────────┘  └─────────┘      │
│                                                                             │
│  ┌─────────┐  ┌─────────┐  ┌─────────────────────────────────────────┐    │
│  │  GRADE  │  │ OPTION  │  │ (Relations: One-to-Many, Many-to-Many)   │    │
│  └─────────┘  └─────────┘  └─────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 1.2 Stack Tecnológico Detallado

| Capa | Tecnología | Versión |
|------|-------------|---------|
| **Frontend Framework** | React | 18.x |
| **Lenguaje** | TypeScript | 5.x |
| **Estilos** | Tailwind CSS | 3.x |
| **Estado Global** | Zustand | 4.x |
| **Routing** | React Router | 6.x |
| **Formularios** | React Hook Form + Zod | 7.x / 3.x |
| **Matemáticas** | KaTeX | 0.16.x |
| **Gráficos** | Recharts | 2.x |
| **Backend Runtime** | Node.js | 20.x |
| **Backend Framework** | Express | 4.x |
| **ORM** | Prisma | 5.x |
| **Base de Datos** | PostgreSQL | 15.x |
| **Host DB** | Supabase | — |
| **Auth** | JWT (jsonwebtoken) | 9.x |
| **Hash** | bcrypt | 5.x |
| **Validación** | Zod | 3.x |

---

# 2. Arquitectura de Componentes Frontend

## 2.1 Estructura de Componentes

```
src/
├── components/
│   ├── common/                    # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Loading.tsx
│   │   └── ErrorBoundary.tsx
│   │
│   ├── layout/                   # Layout de la app
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Footer.tsx
│   │   ├── Layout.tsx
│   │   └── DashboardLayout.tsx
│   │
│   ├── modules/                  # Componentes de módulos
│   │   ├── ModuleCard.tsx
│   │   ├── ModuleList.tsx
│   │   ├── LessonContent.tsx
│   │   ├── LessonNav.tsx
│   │   └── ModuleProgress.tsx
│   │
│   ├── simulator/                # Componentes de simuladores
│   │   ├── SimulatorBase.tsx
│   │   ├── MixerSimulator.tsx
│   │   ├── EvaporatorSimulator.tsx
│   │   ├── FlowDiagram.tsx
│   │   ├── StreamInput.tsx
│   │   └── StreamOutput.tsx
│   │
│   ├── quiz/                     # Componentes de quizzes
│   │   ├── QuizContainer.tsx
│   │   ├── QuestionCard.tsx
│   │   ├── AnswerOption.tsx
│   │   ├── QuizResults.tsx
│   │   └── QuizProgress.tsx
│   │
│   └── dashboard/                # Componentes del dashboard
│       ├── StatsCard.tsx
│       ├── StudentTable.tsx
│       ├── ModuleChart.tsx
│       ├── ExerciseFailChart.tsx
│       └── ExportButton.tsx
│
├── pages/
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── student/
│   │   ├── StudentDashboard.tsx
│   │   ├── ModulePage.tsx
│   │   ├── LessonPage.tsx
│   │   └── SimulatorsPage.tsx
│   ├── teacher/
│   │   ├── TeacherDashboard.tsx
│   │   ├── StudentDetailPage.tsx
│   │   └── ModuleConfigPage.tsx
│   └── error/
│       ├── NotFoundPage.tsx
│       └── UnauthorizedPage.tsx
│
├── hooks/                        # Custom hooks
│   ├── useAuth.ts
│   ├── useModule.ts
│   ├── useProgress.ts
│   ├── useSimulator.ts
│   ├── useQuiz.ts
│   └── useDebounce.ts
│
├── stores/                       # Zustand stores
│   ├── authStore.ts
│   ├── progressStore.ts
│   ├── simulatorStore.ts
│   └── uiStore.ts
│
├── services/                     # API calls
│   ├── api.ts
│   ├── authService.ts
│   ├── moduleService.ts
│   ├── progressService.ts
│   └── dashboardService.ts
│
├── utils/                        # Utilidades
│   ├── calculations/
│   │   ├── massBalance.ts
│   │   ├── energyBalance.ts
│   │   └── combinedBalance.ts
│   ├── validators/
│   │   └── formValidation.ts
│   └── formatters/
│       └── numberFormatter.ts
│
├── types/                        # TypeScript types
│   ├── user.ts
│   ├── module.ts
│   ├── exercise.ts
│   ├── simulator.ts
│   └── api.ts
│
└── config/                       # Configuración
    ├── constants.ts
    ├── routes.ts
    └── theme.ts
```

## 2.2 Componente Base de Simulador

```tsx
// components/simulator/SimulatorBase.tsx

interface SimulatorProps {
  onCalculate: (inputs: SimulatorInputs) => SimulatorOutputs;
  initialValues?: Partial<SimulatorInputs>;
  maxAttempts?: number;
}

export function SimulatorBase<TInputs, TOutputs>({
  onCalculate,
  initialValues,
  maxAttempts = Infinity,
}: SimulatorProps) {
  const [inputs, setInputs] = useState<TInputs>(initialValues as TInputs);
  const [outputs, setOutputs] = useState<TOutputs | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  
  const handleInputChange = (field: keyof TInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };
  
  const handleCalculate = useCallback(() => {
    setIsCalculating(true);
    // Simular procesamiento para UX
    setTimeout(() => {
      const result = onCalculate(inputs);
      setOutputs(result);
      setIsCalculating(false);
    }, 300);
  }, [inputs, onCalculate]);
  
  return (
    <div className="simulator-container">
      <div className="inputs-panel">
        {/* Renderiza inputs dinámicamente */}
      </div>
      <div className="diagram-panel">
        {/* SVG del diagrama de proceso */}
      </div>
      <div className="outputs-panel">
        {/* Muestra resultados */}
      </div>
      <div className="actions-panel">
        <Button onClick={handleCalculate} disabled={isCalculating}>
          {isCalculating ? 'Calculando...' : 'Calcular'}
        </Button>
      </div>
    </div>
  );
}
```

---

# 3. Diseño de Simuladores

## 3.1 Arquitectura del Motor de Cálculo

```
┌─────────────────────────────────────────────────────────────────┐
│                    SIMULATOR ENGINE                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────┐    ┌──────────────────┐                 │
│  │   INPUT LAYER    │    │  VALIDATION      │                 │
│  │                  │    │  LAYER            │                 │
│  │ - Stream inputs  │───▶│                  │                 │
│  │ - Parameters     │    │ - Range checks   │                 │
│  │ - Initial vals  │    │ - Type validation│                 │
│  └──────────────────┘    └────────┬─────────┘                 │
│                                   │                             │
│                                   ▼                             │
│  ┌──────────────────┐    ┌──────────────────┐                 │
│  │  CALCULATION     │    │   OUTPUT         │                 │
│  │  LAYER            │    │   LAYER           │                 │
│  │                  │───▶│                  │                 │
│  │ - Mass balance   │    │ - Results        │                 │
│  │ - Energy balance │    │ - Visualizations │                 │
│  │ - Combined       │    │ - Formatted nums │                 │
│  └──────────────────┘    └──────────────────┘                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 3.2 Simulador: Mezclador (Mixer)

### Descripción
Combina dos corrientes de entrada para producir una corriente de salida. Cada corriente tiene flujo másico (ṁ) y composición (x).

### Física del Modelo

```
┌──────────────┐         ┌──────────────┐
│  Stream A    │         │  Stream B    │
│  ṁ₁ [kg/s]   │         │  ṁ₂ [kg/s]   │
│  x₁ [frac]   │         │  x₂ [frac]   │
└──────┬───────┘         └──────┬───────┘
       │                        │
       └────────┬───────────────┘
                ▼
        ┌──────────────┐
        │   MIXER     │
        └──────┬───────┘
               ▼
        ┌──────────────┐
        │  Stream C   │
        │  ṁ₃ [kg/s]  │ = ṁ₁ + ṁ₂
        │  x₃ [frac]  │ = (ṁ₁x₁ + ṁ₂x₂) / ṁ₃
        └──────────────┘
```

### Ecuaciones

```typescript
// utils/calculations/massBalance.ts

interface MixerInputs {
  massFlowA: number;    // kg/s
  compositionA: number; // fracción (0-1)
  massFlowB: number;    // kg/s
  compositionB: number; // fracción (0-1)
}

interface MixerOutputs {
  massFlowC: number;    // kg/s
  compositionC: number; // fracción
  massBalance: number;   // debe ser 0
}

export function calculateMixer(inputs: MixerInputs): MixerOutputs {
  const { massFlowA, compositionA, massFlowB, compositionB } = inputs;
  
  // Balance de masa total
  const massFlowC = massFlowA + massFlowB;
  
  // Balance de masa por componente
  const compositionC = 
    (massFlowA * compositionA + massFlowB * compositionB) / massFlowC;
  
  // Verificación (debería ser 0)
  const massBalance = massFlowC - (massFlowA + massFlowB);
  
  return {
    massFlowC: roundTo(massFlowC, 4),
    compositionC: roundTo(compositionC, 4),
    massBalance: roundTo(massBalance, 10),
  };
}

function roundTo(value: number, decimals: number): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}
```

### Componente React

```tsx
// components/simulator/MixerSimulator.tsx

import { useState, useCallback } from 'react';
import { MixerInputs, MixerOutputs, calculateMixer } from '@/utils/calculations/massBalance';
import { FlowDiagram } from './FlowDiagram';
import { StreamInput } from './StreamInput';
import { StreamOutput } from './StreamOutput';

export function MixerSimulator() {
  const [inputs, setInputs] = useState<MixerInputs>({
    massFlowA: 5,
    compositionA: 0.2,
    massFlowB: 3,
    compositionB: 0.8,
  });
  
  const [outputs, setOutputs] = useState<MixerOutputs | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  
  const handleCalculate = useCallback(() => {
    const result = calculateMixer(inputs);
    setOutputs(result);
    setShowSolution(true);
  }, [inputs]);
  
  const handleReset = useCallback(() => {
    setInputs({
      massFlowA: 5,
      compositionA: 0.2,
      massFlowB: 3,
      compositionB: 0.8,
    });
    setOutputs(null);
    setShowSolution(false);
  }, []);
  
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Simulador: Mezclador de Corrientes</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Panel de Entrada */}
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-3">Parámetros de Entrada</h3>
          
          <div className="space-y-4">
            <StreamInput
              label="Corriente A"
              massFlow={inputs.massFlowA}
              composition={inputs.compositionA}
              onMassFlowChange={(v) => setInputs(prev => ({ ...prev, massFlowA: v }))}
              onCompositionChange={(v) => setInputs(prev => ({ ...prev, compositionA: v }))}
            />
            
            <StreamInput
              label="Corriente B"
              massFlow={inputs.massFlowB}
              composition={inputs.compositionB}
              onMassFlowChange={(v) => setInputs(prev => ({ ...prev, massFlowB: v }))}
              onCompositionChange={(v) => setInputs(prev => ({ ...prev, compositionB: v }))}
            />
          </div>
          
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleCalculate}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Calcular
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              Reset
            </button>
          </div>
        </div>
        
        {/* Panel de Diagrama */}
        <div className="bg-white p-4 rounded-lg shadow">
          <FlowDiagram type="mixer" inputs={inputs} outputs={outputs} />
        </div>
      </div>
      
      {/* Panel de Resultados */}
      {outputs && (
        <div className="mt-6 bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="font-semibold mb-2">Resultados</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <span className="text-sm text-gray-600">ṁ₃ (Flujo másico):</span>
              <p className="text-xl font-bold">{outputs.massFlowC} kg/s</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">x₃ (Composición):</span>
              <p className="text-xl font-bold">{outputs.compositionC}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Balance de masa:</span>
              <p className="text-xl font-bold">{outputs.massBalance}</p>
            </div>
          </div>
          
          {showSolution && (
            <div className="mt-4 p-3 bg-white rounded border">
              <h4 className="font-medium mb-2">Desarrollo:</h4>
              <pre className="text-sm font-mono">
{`ṁ₃ = ṁ₁ + ṁ₂ = ${inputs.massFlowA} + ${inputs.massFlowB} = ${outputs.massFlowC} kg/s
x₃ = (ṁ₁x₁ + ṁ₂x₂) / ṁ₃
    = (${inputs.massFlowA} × ${inputs.compositionA} + ${inputs.massFlowB} × ${inputs.compositionB}) / ${outputs.massFlowC}
    = ${(inputs.massFlowA * inputs.compositionA + inputs.massFlowB * inputs.compositionB).toFixed(2)} / ${outputs.massFlowC}
    = ${outputs.compositionC}`}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

## 3.3 Simulador: Evaporador

### Descripción
Evaporador de efecto simple para concentrar jugos. Entrada de alimento, salida de producto concentrado y vapor de agua.

### Física del Modelo

```
         ┌─────────────────────────────────────────┐
         │           EVAPORADOR                    │
         │                                         │
    ────▶│  Feed                         Vapor    │───▶
   ṁF    │  (ṁF, xF, TF)              (ṁV, yV)   │
   xF    │                                         │
   TF    │         Q (calor requerido)             │
         └─────────────────────────────────────────┘
                          │
                          ▼
                    Producto
                    Concentrado
                    (ṁP, xP)
```

### Ecuaciones

```typescript
// utils/calculations/combinedBalance.ts

interface EvaporatorInputs {
  feedFlow: number;        // kg/s - flujo de alimentación
  feedComposition: number; // fracción másica de sólido
  feedTemp: number;        // °C - temperatura de alimentación
  steamTemp: number;       // °C - temperatura del vapor
  steamFlow: number;       // kg/s - flujo de vapor
}

interface EvaporatorOutputs {
  productFlow: number;       // kg/s
  productComposition: number;// fracción
  vaporFlow: number;         // kg/s
  vaporComposition: number;  // fracción (agua = 1)
  heatRequired: number;      // kW
  energyEfficiency: number;   // %
}

export function calculateEvaporator(inputs: EvaporatorInputs): EvaporatorOutputs {
  const { feedFlow, feedComposition, steamFlow } = inputs;
  
  // Balance de masa total
  const vaporFlow = feedFlow * 0.7; // Simplificado: 70% agua evaporada
  const productFlow = feedFlow - vaporFlow;
  
  // Balance de masa de sólidos (no se evaporan)
  const productComposition = (feedFlow * feedComposition) / productFlow;
  
  // Balance de energía simplificado
  // Q = ṁV × λ (calor latente de vaporización)
  const latentHeat = 2257; // kJ/kg a 100°C
  const heatRequired = steamFlow * latentHeat / 1000; // kW
  
  // Eficiencia (simplificada)
  const energyEfficiency = (heatRequired / (steamFlow * 2500)) * 100;
  
  return {
    productFlow: roundTo(productFlow, 4),
    productComposition: roundTo(Math.min(productComposition, 1), 4),
    vaporFlow: roundTo(vaporFlow, 4),
    vaporComposition: 1.0,
    heatRequired: roundTo(heatRequired, 2),
    energyEfficiency: roundTo(energyEfficiency, 1),
  };
}
```

## 3.4 Diagrama de Flujo SVG

```tsx
// components/simulator/FlowDiagram.tsx

interface FlowDiagramProps {
  type: 'mixer' | 'evaporator' | 'tank' | 'heatExchanger';
  inputs: Record<string, number>;
  outputs: MixerOutputs | EvaporatorOutputs | null;
}

export function FlowDiagram({ type, inputs, outputs }: FlowDiagramProps) {
  if (type === 'mixer') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full">
        {/* Stream A */}
        <line x1="50" y1="100" x2="150" y2="100" stroke="#3B82F6" strokeWidth="3" />
        <text x="60" y="90" className="text-xs fill-gray-600">
          A: {inputs.massFlowA} kg/s
        </text>
        
        {/* Stream B */}
        <line x1="50" y1="200" x2="150" y2="200" stroke="#3B82F6" strokeWidth="3" />
        <text x="60" y="220" className="text-xs fill-gray-600">
          B: {inputs.massFlowB} kg/s
        </text>
        
        {/* Mixer vessel */}
        <circle cx="200" cy="150" r="40" fill="#E5E7EB" stroke="#6B7280" strokeWidth="2" />
        <text x="185" y="155" className="text-xs font-bold fill-gray-700">MEZCLADOR</text>
        
        {/* Stream C output */}
        <line x1="240" y1="150" x2="350" y2="150" stroke="#10B981" strokeWidth="3" />
        <text x="260" y="140" className="text-xs fill-gray-600">
          C: {outputs?.massFlowC ?? '?'} kg/s
        </text>
      </svg>
    );
  }
  
  // ... otros diagramas
  return null;
}
```

---

# 4. Estado Global con Zustand

## 4.1 Auth Store

```typescript
// stores/authStore.ts

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'student' | 'teacher';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string, role: 'student' | 'teacher') => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      
      login: async (email, password) => {
        set({ isLoading: true });
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });
          
          if (!response.ok) throw new Error('Login failed');
          
          const data = await response.json();
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      register: async (email, password, name, role) => {
        set({ isLoading: true });
        try {
          const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name, role }),
          });
          
          if (!response.ok) throw new Error('Registration failed');
          
          const data = await response.json();
          set({
            user: data.user,
            token: data.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },
      
      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
      
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ token: state.token, user: state.user }),
    }
  )
);
```

## 4.2 Progress Store

```typescript
// stores/progressStore.ts

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ModuleProgress {
  id: string;
  status: 'locked' | 'unlocked' | 'in_progress' | 'completed';
  grade?: number;
  attempts?: number;
  unlockedAt?: string;
  completedAt?: string;
}

interface ProgressState {
  modules: ModuleProgress[];
  currentModuleId: string | null;
  currentLessonId: string | null;
  
  // Actions
  setModules: (modules: ModuleProgress[]) => void;
  unlockModule: (moduleId: string) => void;
  completeModule: (moduleId: string, grade: number) => void;
  setCurrentModule: (moduleId: string) => void;
  setCurrentLesson: (lessonId: string) => void;
  canAccessModule: (moduleId: string) => boolean;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      modules: [],
      currentModuleId: null,
      currentLessonId: null,
      
      setModules: (modules) => set({ modules }),
      
      unlockModule: (moduleId) =>
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? { ...m, status: 'unlocked' as const, unlockedAt: new Date().toISOString() }
              : m
          ),
        })),
      
      completeModule: (moduleId, grade) =>
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  status: 'completed' as const,
                  grade,
                  completedAt: new Date().toISOString(),
                }
              : m
          ),
        })),
      
      setCurrentModule: (moduleId) => set({ currentModuleId: moduleId }),
      
      setCurrentLesson: (lessonId) => set({ currentLessonId: lessonId }),
      
      canAccessModule: (moduleId) => {
        const { modules } = get();
        const targetIndex = modules.findIndex((m) => m.id === moduleId);
        
        if (targetIndex === 0) return true; // Primer módulo siempre accesible
        
        const previousModule = modules[targetIndex - 1];
        return previousModule?.status === 'completed' || previousModule?.status === 'unlocked';
      },
    }),
    {
      name: 'progress-storage',
    }
  )
);
```

## 4.3 Simulator Store

```typescript
// stores/simulatorStore.ts

import { create } from 'zustand';

interface SimulatorState {
  // Mixer
  mixerInputs: {
    massFlowA: number;
    compositionA: number;
    massFlowB: number;
    compositionB: number;
  };
  
  // Evaporator
  evaporatInputs: {
    feedFlow: number;
    feedComposition: number;
    feedTemp: number;
    steamTemp: number;
    steamFlow: number;
  };
  
  // Actions
  setMixerInputs: (inputs: Partial<SimulatorState['mixerInputs']>) => void;
  setEvaporatorInputs: (inputs: Partial<SimulatorState['evaporatInputs']>) => void;
  resetMixer: () => void;
  resetEvaporator: () => void;
}

const initialMixerInputs = {
  massFlowA: 5,
  compositionA: 0.2,
  massFlowB: 3,
  compositionB: 0.8,
};

const initialEvaporatorInputs = {
  feedFlow: 10,
  feedComposition: 0.15,
  feedTemp: 25,
  steamTemp: 120,
  steamFlow: 2,
};

export const useSimulatorStore = create<SimulatorState>((set) => ({
  mixerInputs: initialMixerInputs,
  evaporatInputs: initialEvaporatorInputs,
  
  setMixerInputs: (inputs) =>
    set((state) => ({
      mixerInputs: { ...state.mixerInputs, ...inputs },
    })),
  
  setEvaporatorInputs: (inputs) =>
    set((state) => ({
      evaporatInputs: { ...state.evaporatInputs, ...inputs },
    })),
  
  resetMixer: () => set({ mixerInputs: initialMixerInputs }),
  resetEvaporator: () => set({ evaporatInputs: initialEvaporatorInputs }),
}));
```

---

# 5. Flujo de Datos y Comunicación

## 5.1 Patrón de Comunicación

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CLIENTE (React)                                     │
│                                                                             │
│  User Action                                                                │
│       │                                                                    │
│       ▼                                                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  Component Handler                                                   │   │
│  │  - Validación local                                                 │   │
│  │  - Optimistic update (si aplica)                                    │   │
│  └────────────────────────────────┬────────────────────────────────────┘   │
│                                   │                                         │
└───────────────────────────────────┼─────────────────────────────────────────┘
                                    │ fetch()
                                    ▼
┌───────────────────────────────────┐
│  API Client (axios o fetch)       │
│  - Attach JWT token               │
│  - Handle errors                 │
└───────────────┬───────────────────┘
                │
                ▼
┌───────────────────────────────────┐
│  Backend (Express)                │
│                                   │
│  ┌─────────────────────────────┐ │
│  │ Middleware Chain             │ │
│  │ 1. CORS                      │ │
│  │ 2. Auth (verify JWT)         │ │
│  │ 3. Role Check                │ │
│  │ 4. Validation (Zod)          │ │
│  └─────────────────────────────┘ │
│                │                  │
│                ▼                  │
│  ┌─────────────────────────────┐ │
│  │ Controller                   │ │
│  │ - Route matching             │ │
│  │ - Call service              │ │
│  │ - Format response           │ │
│  └─────────────────────────────┘ │
│                │                  │
│                ▼                  │
│  ┌─────────────────────────────┐ │
│  │ Service                     │ │
│  │ - Business logic           │ │
│  │ - Call Prisma              │ │
│  └─────────────────────────────┘ │
│                │                  │
│                ▼                  │
│  ┌─────────────────────────────┐ │
│  │ Prisma (Database)            │ │
│  │ - Queries                   │ │
│  │ - Transactions             │ │
│  └─────────────────────────────┘ │
└───────────────────────────────────┘
                                    │
                                    │ HTTP Response
                                    ▼
┌───────────────────────────────────┐
│  Cliente response handling        │
│  - Update Zustand store          │
│  - Show feedback (toast/success)│
└───────────────────────────────────┘
```

## 5.2 API Client

```typescript
// services/api.ts

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private baseUrl: string;
  private token: string | null = null;
  
  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }
  
  setToken(token: string | null) {
    this.token = token;
  }
  
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    
    if (this.token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${this.token}`;
    }
    
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new ApiError(response.status, error.message || 'Request failed');
    }
    
    return response.json();
  }
  
  get<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'GET' });
  }
  
  post<T>(endpoint: string, data: unknown) {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
  
  put<T>(endpoint: string, data: unknown) {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
  
  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export const api = new ApiClient(API_BASE_URL);

// Setup interceptor for auth
export function setupApiClient(getToken: () => string | null) {
  api.setToken(getToken());
}
```

---

# 6. Seguridad y Autenticación

## 6.1 Flujo de JWT

```
┌─────────────────────────────────────────────────────────────────┐
│                    LOGIN FLOW                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. User sends credentials (email + password)                  │
│                        │                                        │
│                        ▼                                        │
│  2. Server validates credentials                               │
│     - Find user by email                                       │
│     - Compare bcrypt hash                                      │
│                        │                                        │
│                        ▼                                        │
│  3. Server generates JWT                                       │
│     - Payload: { userId, email, role, iat, exp }              │
│     - Secret: process.env.JWT_SECRET                          │
│     - Expiry: 24 hours                                        │
│                        │                                        │
│                        ▼                                        │
│  4. Server returns { user, token }                             │
│                        │                                        │
│                        ▼                                        │
│  5. Client stores token in localStorage + Zustand              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 6.2 Middleware de Autenticación

```typescript
// backend/middleware/auth.ts

import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: 'student' | 'teacher';
  };
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  const token = authHeader.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as {
      userId: string;
      email: string;
      role: 'student' | 'teacher';
    };
    
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

export function requireRole(...roles: ('student' | 'teacher')[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Not authenticated' });
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Insufficient permissions' });
    }
    
    next();
  };
}
```

## 6.3 Seguridad en el Frontend

```typescript
// hooks/useAuth.ts

import { useAuthStore } from '@/stores/authStore';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  
  const isTeacher = user?.role === 'teacher';
  const isStudent = user?.role === 'student';
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return {
    user,
    isAuthenticated,
    isTeacher,
    isStudent,
    logout: handleLogout,
  };
}

// Protected route component
export function ProtectedRoute({ children, requiredRole }: { 
  children: React.ReactNode; 
  requiredRole?: 'student' | 'teacher';
}) {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }
  
  return <>{children}</>;
}
```

---

# 7. Schema de Base de Datos

## 7.1 Schema Prisma Completo

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ==================== USUARIOS ====================

model User {
  id           String    @id @default(cuid())
  email        String    @unique
  passwordHash String    @map("password_hash")
  name         String
  role         UserRole
  createdAt    DateTime  @default(now()) @map("created_at")
  updatedAt    DateTime  @updatedAt @map("updated_at")
  
  // Relations
  progress     Progress[]
  grades       Grade[]
  
  @@map("users")
}

enum UserRole {
  STUDENT
  TEACHER
}

// ==================== MÓDULOS ====================

model Module {
  id          String   @id @default(cuid())
  title       String
  description String?
  order       Int
  minGrade    Float    @default(70) @map("min_grade")
  isActive    Boolean  @default(true) @map("is_active")
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")
  
  // Relations
  lessons     Lesson[]
  progress    Progress[]
  
  @@index([order])
  @@map("modules")
}

model Lesson {
  id        String   @id @default(cuid())
  moduleId  String   @map("module_id")
  title     String
  content   String   @db.Text // Markdown content
  order     Int
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  
  // Relations
  module    Module   @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  exercises Exercise[]
  
  @@index([moduleId, order])
  @@map("lessons")
}

// ==================== EJERCICIOS ====================

model Exercise {
  id         String        @id @default(cuid())
  lessonId   String        @map("lesson_id")
  type       ExerciseType
  question   String        @db.Text
  points     Int           @default(10)
  order      Int
  createdAt  DateTime      @default(now()) @map("created_at")
  
  // Relations
  lesson     Lesson        @relation(fields: [lessonId], references: [id], onDelete: Cascade)
  options    ExerciseOption[]
  grades     Grade[]
  
  @@index([lessonId])
  @@map("exercises")
}

enum ExerciseType {
  QUIZ
  SIMULATOR
}

model ExerciseOption {
  id         String  @id @default(cuid())
  exerciseId String  @map("exercise_id")
  text       String
  isCorrect  Boolean @default(false) @map("is_correct")
  order      Int
  
  exercise   Exercise @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  
  @@index([exerciseId])
  @@map("exercise_options")
}

// ==================== PROGRESO ====================

model Progress {
  id           String         @id @default(cuid())
  userId       String         @map("user_id")
  moduleId     String         @map("module_id")
  status       ProgressStatus
  unlockedAt   DateTime?      @map("unlocked_at")
  completedAt  DateTime?      @map("completed_at")
  createdAt    DateTime       @default(now()) @map("created_at")
  updatedAt    DateTime       @updatedAt @map("updated_at")
  
  // Relations
  user         User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  module       Module         @relation(fields: [moduleId], references: [id], onDelete: Cascade)
  
  @@unique([userId, moduleId])
  @@index([userId])
  @@index([moduleId])
  @@map("progress")
}

enum ProgressStatus {
  LOCKED
  UNLOCKED
  IN_PROGRESS
  COMPLETED
}

// ==================== CALIFICACIONES ====================

model Grade {
  id          String   @id @default(cuid())
  userId      String   @map("user_id")
  exerciseId  String   @map("exercise_id")
  score       Float
  maxScore    Float    @default(100) @map("max_score")
  attempts    Int      @default(1)
  submittedAt DateTime @default(now()) @map("submitted_at")
  
  // Relations
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  exercise    Exercise @relation(fields: [exerciseId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@index([exerciseId])
  @@map("grades")
}
```

## 7.2 Migración Inicial

```bash
# Crear la primera migración
npx prisma migrate dev --name init

# Seed de datos iniciales
npx prisma db seed
```

```typescript
// prisma/seed.ts

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Crear módulos iniciales
  const modules = [
    {
      title: 'Módulo 1: Fundamentos de Balances',
      description: 'Introducción a los conceptos básicos de balances de materia y energía',
      order: 1,
      minGrade: 0, // Primer módulo no requiere aprobación previa
    },
    {
      title: 'Módulo 2: Balance de Materia Estacionario',
      description: 'Balances de materia en régimen permanente',
      order: 2,
      minGrade: 70,
    },
    {
      title: 'Módulo 3: Balance de Materia Transitorio',
      description: 'Balances de materia en régimen transitorio',
      order: 3,
      minGrade: 70,
    },
    {
      title: 'Módulo 4: Balance de Energía Estacionario',
      description: 'Balances de energía en régimen permanente',
      order: 4,
      minGrade: 70,
    },
    {
      title: 'Módulo 5: Balance de Energía Transitorio',
      description: 'Balances de energía en régimen transitorio',
      order: 5,
      minGrade: 70,
    },
    {
      title: 'Módulo 6: Balances Combinados',
      description: 'Balances simultáneos de materia y energía',
      order: 6,
      minGrade: 70,
    },
    {
      title: 'Módulo 7: Operaciones Unitarias',
      description: 'Aplicación de balances en operaciones agroindustriales',
      order: 7,
      minGrade: 70,
    },
  ];
  
  for (const module of modules) {
    await prisma.module.create({
      data: module,
    });
  }
  
  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

---

# 8. Diseño de API

## 8.1 Endpoints de Autenticación

### POST /api/auth/register
```typescript
// Request
{
  "email": "estudiante@university.edu",
  "password": "securePassword123",
  "name": "Juan Pérez",
  "role": "STUDENT" // o "TEACHER"
}

// Response (201)
{
  "user": {
    "id": "user_123",
    "email": "estudiante@university.edu",
    "name": "Juan Pérez",
    "role": "STUDENT"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### POST /api/auth/login
```typescript
// Request
{
  "email": "estudiante@university.edu",
  "password": "securePassword123"
}

// Response (200)
{
  "user": {
    "id": "user_123",
    "email": "estudiante@university.edu",
    "name": "Juan Pérez",
    "role": "STUDENT"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## 8.2 Endpoints de Módulos

### GET /api/modules
```typescript
// Response (200)
{
  "modules": [
    {
      "id": "mod_1",
      "title": "Módulo 1: Fundamentos de Balances",
      "description": "Introducción...",
      "order": 1,
      "minGrade": 0,
      "isActive": true,
      "progress": {
        "status": "COMPLETED",
        "grade": 85,
        "completedAt": "2026-03-20T10:30:00Z"
      },
      "lessonsCount": 5,
      "exercisesCount": 10
    }
  ]
}
```

### GET /api/modules/:id
```typescript
// Response (200)
{
  "module": {
    "id": "mod_2",
    "title": "Módulo 2: Balance de Materia Estacionario",
    "description": "...",
    "order": 2,
    "lessons": [
      {
        "id": "les_1",
        "title": "2.1 Ecuaciones Generales",
        "content": "# Ecuaciones...\n\n$$\\sum_{entrada} = \\sum_{salida}$$",
        "order": 1,
        "exercises": [
          {
            "id": "ex_1",
            "type": "QUIZ",
            "question": "¿Cuál es la ecuación de balance de masa total?",
            "options": [
              { "id": "opt_1", "text": "Entrada = Salida" },
              { "id": "opt_2", "text": "Entrada + Salida = Acumulación" },
              { "id": "opt_3", "text": "Entrada - Salida = Acumulación" }
            ],
            "points": 10
          }
        ]
      }
    ]
  }
}
```

## 8.3 Endpoints de Progreso

### POST /api/progress/:moduleId/unlock
```typescript
// Request (empty body)

// Response (200)
{
  "progress": {
    "id": "prog_123",
    "moduleId": "mod_2",
    "status": "UNLOCKED",
    "unlockedAt": "2026-03-26T14:00:00Z"
  }
}
```

### POST /api/grades
```typescript
// Request
{
  "exerciseId": "ex_1",
  "answer": "opt_1"
}

// Response (200)
{
  "grade": {
    "id": "grade_123",
    "score": 10,
    "maxScore": 10,
    "isPassing": true,
    "attempts": 1
  },
  "moduleCompleted": true,
  "nextModuleUnlocked": "mod_3"
}
```

## 8.4 Endpoints de Dashboard (Profesor)

### GET /api/dashboard/stats
```typescript
// Response (200)
{
  "stats": {
    "totalStudents": 25,
    "avgGrade": 68.5,
    "passRate": 72,
    "avgTimeOnModule": 45, // minutos
    "topPerformance": [
      { "name": "Maria García", "grade": 95 },
      { "name": "Carlos López", "grade": 92 }
    ]
  }
}
```

### GET /api/dashboard/students
```typescript
// Query params: ?page=1&limit=10&search=Juan

// Response (200)
{
  "students": [
    {
      "id": "user_123",
      "name": "Juan Pérez",
      "email": "juan@university.edu",
      "modulesCompleted": 4,
      "currentModule": "mod_5",
      "avgGrade": 75,
      "lastActive": "2026-03-26T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

# 9. Estructura de Proyecto

## 9.1 Estructura Completa

```
libro-virtual-agroindustrial/
├── frontend/                      # React SPA
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   ├── modules/
│   │   │   ├── simulator/
│   │   │   ├── quiz/
│   │   │   └── dashboard/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── student/
│   │   │   ├── teacher/
│   │   │   └── error/
│   │   ├── hooks/
│   │   ├── stores/
│   │   ├── services/
│   │   ├── utils/
│   │   │   ├── calculations/
│   │   │   ├── validators/
│   │   │   └── formatters/
│   │   ├── types/
│   │   ├── config/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── .env.example
│
├── backend/                       # Node.js API
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── moduleController.ts
│   │   │   ├── progressController.ts
│   │   │   ├── gradeController.ts
│   │   │   └── dashboardController.ts
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   ├── moduleService.ts
│   │   │   ├── progressService.ts
│   │   │   ├── gradeService.ts
│   │   │   └── dashboardService.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── error.ts
│   │   │   └── validation.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── modules.ts
│   │   │   ├── progress.ts
│   │   │   ├── grades.ts
│   │   │   └── dashboard.ts
│   │   ├── utils/
│   │   │   ├── jwt.ts
│   │   │   └── helpers.ts
│   │   ├── types/
│   │   │   └── express.d.ts
│   │   ├── app.ts
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── docs/                          # Documentación
│   ├── PRD.md
│   ├── TechnicalDesign.md
│   └── API.md
│
├── .gitignore
├── README.md
└── package.json                   # Root package.json para turbo/monorepo
```

## 9.2 Scripts de Desarrollo

```json
{
  "scripts": {
    "dev": "concurrently \"npm run dev:frontend\" \"npm run dev:backend\"",
    "dev:frontend": "cd frontend && npm run dev",
    "dev:backend": "cd backend && npm run dev",
    "build": "npm run build:frontend && npm run build:backend",
    "build:frontend": "cd frontend && npm run build",
    "build:backend": "cd backend && npm run build",
    "db:generate": "cd prisma && npx prisma generate",
    "db:migrate": "cd prisma && npx prisma migrate dev",
    "db:seed": "cd prisma && npx ts-node seed.ts",
    "lint": "eslint .",
    "test": "jest"
  }
}
```

---

# Anexo: Variables de Entorno

## Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=Libro Virtual Agroindustrial
```

## Backend (.env)
```env
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://...
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:5173
```

---

*Documento generado el 26 de marzo de 2026*
*Universidad Surcolombiana — Neiva, Colombia*