/**
 * Cálculos de Balance de Masa para Simuladores
 * Universidad Surcolombiana - Neiva
 */

// ============== MEZCLADOR (Mixer) ==============

export interface MixerInputs {
  massFlowA: number;    // kg/s - Flujo másico entrada A
  compositionA: number;  // Fracción másica (0-1)
  massFlowB: number;    // kg/s - Flujo másico entrada B
  compositionB: number; // Fracción másica (0-1)
}

export interface MixerOutputs {
  massFlowC: number;     // kg/s - Flujo másico salida
  compositionC: number; // Fracción másica salida
  massBalance: number;   // Verificación (debe ser 0)
  componentBalance: number; // Verificación de balance por componente
}

export function calculateMixer(inputs: MixerInputs): MixerOutputs {
  const { massFlowA, compositionA, massFlowB, compositionB } = inputs;
  
  // Validación de entradas
  if (massFlowA < 0 || massFlowB < 0) {
    throw new Error("Los flujos másicos deben ser positivos");
  }
  if (compositionA < 0 || compositionA > 1 || compositionB < 0 || compositionB > 1) {
    throw new Error("Las composiciones deben estar entre 0 y 1");
  }
  
  // Balance de masa total: ṁ1 + ṁ2 = ṁ3
  const massFlowC = massFlowA + massFlowB;
  
  // Balance por componente: ṁ1*x1 + ṁ2*x2 = ṁ3*x3
  const totalComponent = (massFlowA * compositionA) + (massFlowB * compositionB);
  const compositionC = massFlowC > 0 ? totalComponent / massFlowC : 0;
  
  // Verificación de balance (debe ser 0)
  const massBalance = massFlowC - (massFlowA + massFlowB);
  const componentBalance = (massFlowC * compositionC) - totalComponent;
  
  return {
    massFlowC: roundResult(massFlowC),
    compositionC: roundResult(compositionC),
    massBalance: roundResult(massBalance),
    componentBalance: roundResult(componentBalance),
  };
}

// ============== EVAPORADOR (Evaporator) ==============

export interface EvaporatorInputs {
  feedFlow: number;        // kg/h - Flujo de alimentación
  feedComposition: number; // Fracción másica de sólidos (0-1)
  feedTemperature: number; // °C - Temperatura de entrada
  steamTemperature: number; // °C - Temperatura del vapor de calentamiento
}

export interface EvaporatorOutputs {
  productFlow: number;       // kg/h - Flujo de producto concentrado
  productComposition: number; // Fracción másica de sólidos en producto
  vaporFlow: number;        // kg/h - Flujo de vapor de agua
  heatRequired: number;     // kJ/h - Calor requerido
  evaporationRate: number; // kg agua evaporada por kg alimento
}

export function calculateEvaporator(inputs: EvaporatorInputs): EvaporatorOutputs {
  const { feedFlow, feedComposition, feedTemperature, steamTemperature } = inputs;
  
  // Validación
  if (feedFlow <= 0) {
    throw new Error("El flujo de alimentación debe ser mayor a 0");
  }
  if (feedComposition < 0 || feedComposition > 1) {
    throw new Error("La composición debe estar entre 0 y 1");
  }
  
  // Suposición: Se evapora el 70% del agua inicialmente presente
  const initialWater = feedFlow * (1 - feedComposition);
  const evaporatedWater = initialWater * 0.7;
  const vaporFlow = evaporatedWater;
  
  // Producto concentrado
  const productFlow = feedFlow - vaporFlow;
  const productComposition = feedComposition / (1 - (vaporFlow / feedFlow));
  
  // Balance de energía
  // Calor latente del agua a presión atmosférica: ~2260 kJ/kg
  const latentHeat = 2260; // kJ/kg
  
  // Temperatura de ebullición aproximada (suponiendo 100°C)
  const boilingTemp = 100;
  const tempDiff = steamTemperature - boilingTemp;
  
  // Calor sensible del calentamiento (Cp del agua ~4.18 kJ/kg·K)
  const sensibleHeat = feedFlow * 4.18 * (boilingTemp - feedTemperature);
  
  // Calor latente de evaporación
  const latentHeatEnergy = vaporFlow * latentHeat;
  
  // Calor total requerido
  const heatRequired = sensibleHeat + latentHeatEnergy;
  
  // Tasa de evaporación (kg agua / kg alimento)
  const evaporationRate = vaporFlow / feedFlow;
  
  return {
    productFlow: roundResult(productFlow),
    productComposition: roundResult(Math.min(productComposition, 1)),
    vaporFlow: roundResult(vaporFlow),
    heatRequired: roundResult(heatRequired),
    evaporationRate: roundResult(evaporationRate),
  };
}

// ============== TANQUE (Tank - Estado Transitorio) ==============

export interface TankInputs {
  initialLevel: number;    // m - Nivel inicial
  inletFlow: number;       // m³/h - Flujo de entrada
  outletFlow: number;      // m³/h - Flujo de salida
  crossSection: number;    // m² - Área transversal del tanque
  timeStep: number;        // h - Intervalo de tiempo
}

export interface TankOutputs {
  finalLevel: number;       // m - Nivel final después del tiempo
  accumulation: number;     // m³ - Cambio en volumen
  isOverflow: boolean;     // Indica si el tanque rebosa
}

export function calculateTank(inputs: TankInputs): TankOutputs {
  const { initialLevel, inletFlow, outletFlow, crossSection, timeStep } = inputs;
  
  // Volumen que entra y sale
  const volumeIn = inletFlow * timeStep;
  const volumeOut = outletFlow * timeStep;
  
  // Acumulación (cambio de volumen)
  const accumulation = volumeIn - volumeOut;
  
  // Nuevo nivel
  const levelChange = accumulation / crossSection;
  const finalLevel = initialLevel + levelChange;
  
  // Verificar si rebosa (suponer altura máxima de 2m)
  const maxLevel = 2.0;
  const isOverflow = finalLevel > maxLevel;
  
  return {
    finalLevel: roundResult(Math.max(0, finalLevel)),
    accumulation: roundResult(accumulation),
    isOverflow,
  };
}

// ============== INTERCAMBIADOR DE CALOR (Heat Exchanger) ==============

export interface HeatExchangerInputs {
  hotFlow: number;          // kg/h - Flujo fluido caliente
  hotInletTemp: number;    // °C - Temp entrada caliente
  hotOutletTemp: number;   // °C - Temp salida caliente (objetivo)
  coldInletTemp: number;   // °C - Temp entrada frío
  cpHot: number;           // kJ/kg·K - Capacidad calorífica fluido caliente
  cpCold: number;          // kJ/kg·K - Capacidad calorífica fluido frío
}

export interface HeatExchangerOutputs {
  heatTransferred: number; // kJ/h - Calor transferido
  coldOutletTemp: number;  // °C - Temp salida fluido frío
  effectiveness: number;   // % - Efectividad del intercambiador
}

export function calculateHeatExchanger(inputs: HeatExchangerInputs): HeatExchangerOutputs {
  const { hotFlow, hotInletTemp, hotOutletTemp, coldInletTemp, cpHot, cpCold } = inputs;
  
  // Calor perdido por el fluido caliente
  const heatTransferred = hotFlow * cpHot * (hotInletTemp - hotOutletTemp);
  
  // Temperatura de salida del fluido frío
  const tempIncrease = heatTransferred / (hotFlow * cpCold);
  const coldOutletTemp = coldInletTemp + tempIncrease;
  
  // Efectividad (comparando con máximo posible)
  const maxTempIncrease = hotInletTemp - coldInletTemp;
  const effectiveness = maxTempIncrease > 0 ? (tempIncrease / maxTempIncrease) * 100 : 0;
  
  return {
    heatTransferred: roundResult(heatTransferred),
    coldOutletTemp: roundResult(coldOutletTemp),
    effectiveness: roundResult(Math.min(effectiveness, 100)),
  };
}

// ============== UTILIDADES ==============

function roundResult(value: number): number {
  return Math.round(value * 1000) / 1000;
}

// Validar que los inputs estén en rangos válidos
export function validateMixerInputs(inputs: MixerInputs): string[] {
  const errors: string[] = [];
  
  if (inputs.massFlowA <= 0 || inputs.massFlowA > 1000) {
    errors.push("El flujo de la corriente A debe estar entre 0 y 1000 kg/s");
  }
  if (inputs.massFlowB <= 0 || inputs.massFlowB > 1000) {
    errors.push("El flujo de la corriente B debe estar entre 0 y 1000 kg/s");
  }
  if (inputs.compositionA < 0 || inputs.compositionA > 1) {
    errors.push("La composición de A debe estar entre 0 y 1");
  }
  if (inputs.compositionB < 0 || inputs.compositionB > 1) {
    errors.push("La composición de B debe estar entre 0 y 1");
  }
  
  return errors;
}

export function validateEvaporatorInputs(inputs: EvaporatorInputs): string[] {
  const errors: string[] = [];
  
  if (inputs.feedFlow <= 0 || inputs.feedFlow > 10000) {
    errors.push("El flujo de alimentación debe estar entre 0 y 10000 kg/h");
  }
  if (inputs.feedComposition < 0 || inputs.feedComposition >= 1) {
    errors.push("La composición debe ser mayor a 0 y menor a 1");
  }
  if (inputs.feedTemperature < 0 || inputs.feedTemperature > 200) {
    errors.push("La temperatura debe estar entre 0 y 200 °C");
  }
  if (inputs.steamTemperature < 100 || inputs.steamTemperature > 300) {
    errors.push("La temperatura de vapor debe estar entre 100 y 300 °C");
  }
  
  return errors;
}