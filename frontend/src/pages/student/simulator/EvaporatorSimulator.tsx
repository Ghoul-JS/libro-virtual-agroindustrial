import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, RotateCcw, CheckCircle } from 'lucide-react';
import { calculateEvaporator, validateEvaporatorInputs } from '@/utils/calculations/processCalculations';
import type { EvaporatorInputs, EvaporatorOutputs } from '@/utils/calculations/processCalculations';

export default function EvaporatorSimulator() {
  const [inputs, setInputs] = useState<EvaporatorInputs>({
    feedFlow: 100,
    feedComposition: 0.15,
    feedTemperature: 25,
    steamTemperature: 150,
  });
  
  const [outputs, setOutputs] = useState<EvaporatorOutputs | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showSolution, setShowSolution] = useState(false);

  const handleCalculate = () => {
    const validationErrors = validateEvaporatorInputs(inputs);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setOutputs(null);
      return;
    }
    
    setErrors([]);
    const result = calculateEvaporator(inputs);
    setOutputs(result);
    setShowSolution(true);
  };

  const handleReset = () => {
    setInputs({
      feedFlow: 100,
      feedComposition: 0.15,
      feedTemperature: 25,
      steamTemperature: 150,
    });
    setOutputs(null);
    setErrors([]);
    setShowSolution(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              to="/student/dashboard"
              className="text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                🔬 Simulador: Evaporador
              </h1>
              <p className="text-sm text-gray-500">
                Balance Combinado de Masa y Energía
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Instructions */}
        <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6 rounded-r-lg">
          <div className="flex items-start gap-3">
            <Calculator className="w-5 h-5 text-purple-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-purple-900">Objetivo del Simulador</h3>
              <p className="text-purple-800 text-sm mt-1">
                Simula el proceso de evaporación en la industria alimentaria. 
                Calcula la concentración del producto, el vapor generado y el calor requerido.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Panel - Inputs */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Parámetros de Entrada
            </h2>
            
            <div className="space-y-6">
              {/* Feed */}
              <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <h3 className="font-semibold text-blue-900">Corriente de Alimentación</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Flujo de alimentación (F)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="10"
                        max="500"
                        step="10"
                        value={inputs.feedFlow}
                        onChange={(e) => setInputs({ ...inputs, feedFlow: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="10"
                        max="500"
                        value={inputs.feedFlow}
                        onChange={(e) => setInputs({ ...inputs, feedFlow: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">kg/h</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fracción másica de sólidos (xF)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0.01"
                        max="0.5"
                        step="0.01"
                        value={inputs.feedComposition}
                        onChange={(e) => setInputs({ ...inputs, feedComposition: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0.01"
                        max="0.5"
                        step="0.01"
                        value={inputs.feedComposition}
                        onChange={(e) => setInputs({ ...inputs, feedComposition: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">frac</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Temperatura de entrada (TF)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="10"
                        max="80"
                        step="5"
                        value={inputs.feedTemperature}
                        onChange={(e) => setInputs({ ...inputs, feedTemperature: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="10"
                        max="80"
                        value={inputs.feedTemperature}
                        onChange={(e) => setInputs({ ...inputs, feedTemperature: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">°C</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Steam */}
              <div className="border-2 border-red-200 rounded-lg p-4 bg-red-50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <h3 className="font-semibold text-red-900">Vapor de Calentamiento</h3>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Temperatura del vapor (TS)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="100"
                      max="200"
                      step="5"
                      value={inputs.steamTemperature}
                      onChange={(e) => setInputs({ ...inputs, steamTemperature: parseFloat(e.target.value) })}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <input
                      type="number"
                      min="100"
                      max="200"
                      value={inputs.steamTemperature}
                      onChange={(e) => setInputs({ ...inputs, steamTemperature: parseFloat(e.target.value) })}
                      className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                    />
                    <span className="text-gray-500 text-sm">°C</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Errors */}
            {errors.length > 0 && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                {errors.map((error, i) => (
                  <p key={i} className="text-red-700 text-sm">⚠️ {error}</p>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleCalculate}
                className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg font-medium 
                         hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                Calcular
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium 
                         hover:bg-gray-200 transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>

          {/* Right Panel - Diagram and Results */}
          <div className="space-y-6">
            {/* Diagram */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Diagrama del Proceso</h3>
              
              <svg viewBox="0 0 400 280" className="w-full h-auto">
                {/* Feed */}
                <line x1="50" y1="80" x2="150" y2="100" stroke="#3B82F6" strokeWidth="4" />
                <circle cx="50" cy="80" r="6" fill="#3B82F6" />
                <text x="55" y="65" className="text-xs fill-blue-600 font-medium">
                  F = {inputs.feedFlow} kg/h
                </text>
                <text x="55" y="130" className="text-xs fill-blue-600">
                  xF = {(inputs.feedComposition * 100).toFixed(0)}%
                </text>

                {/* Evaporator Body */}
                <ellipse cx="220" cy="140" rx="70" ry="50" fill="#E5E7EB" stroke="#6B7280" strokeWidth="2" />
                <text x="220" y="145" className="text-sm fill-gray-700 font-bold" textAnchor="middle">
                  EVAPORADOR
                </text>
                
                {/* Steam In */}
                <line x1="180" y1="50" x2="180" y2="90" stroke="#EF4444" strokeWidth="3" strokeDasharray="5,3" />
                <text x="160" y="40" className="text-xs fill-red-600 font-medium">
                  Vapor: {inputs.steamTemperature}°C
                </text>

                {/* Product Out */}
                <line x1="280" y1="140" x2="350" y2="140" stroke="#22C55E" strokeWidth="4" />
                <circle cx="350" cy="140" r="6" fill="#22C55E" />
                {outputs && (
                  <>
                    <text x="290" y="125" className="text-xs fill-green-600 font-medium">
                      P = {outputs.productFlow.toFixed(1)} kg/h
                    </text>
                    <text x="290" y="155" className="text-xs fill-green-600">
                      xP = {(outputs.productComposition * 100).toFixed(1)}%
                    </text>
                  </>
                )}

                {/* Vapor Out */}
                <line x1="200" y1="190" x2="200" y2="230" stroke="#06B6D4" strokeWidth="4" strokeDasharray="5,3" />
                {outputs && (
                  <text x="170" y="220" className="text-xs fill-cyan-600 font-medium">
                    V = {outputs.vaporFlow.toFixed(1)} kg/h
                  </text>
                )}

                {/* Arrows */}
                <polygon points="145,95 155,100 145,105" fill="#3B82F6" />
                <polygon points="275,135 285,140 275,145" fill="#22C55E" />
              </svg>
            </div>

            {/* Results */}
            {outputs && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Resultados</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Producto Concentrado</p>
                    <p className="text-lg font-bold text-green-600">{outputs.productFlow.toFixed(1)} kg/h</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Sólidos en Producto</p>
                    <p className="text-lg font-bold text-green-600">{(outputs.productComposition * 100).toFixed(1)}%</p>
                  </div>
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Vapor Generado</p>
                    <p className="text-lg font-bold text-cyan-600">{outputs.vaporFlow.toFixed(1)} kg/h</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Calor Requerido</p>
                    <p className="text-lg font-bold text-orange-600">{(outputs.heatRequired / 1000).toFixed(1)} MJ/h</p>
                  </div>
                </div>

                {/* Solution Steps */}
                {showSolution && (
                  <div className="bg-gray-50 p-4 rounded-lg text-sm">
                    <h4 className="font-semibold text-gray-800 mb-2">Ecuaciones Aplicadas</h4>
                    <div className="space-y-1 text-gray-600 font-mono">
                      <p><strong>1. Balance de masa:</strong></p>
                      <p className="pl-4">F = P + V → V = F - P</p>
                      <p className="pl-4">Agua evaporada ≈ 70% del agua inicial</p>
                      <p className="mt-2"><strong>2. Balance de energía:</strong></p>
                      <p className="pl-4">Q = m·Cp·ΔT + m·λ</p>
                      <p className="pl-4">Q = {inputs.feedFlow} × 4.18 × (100-{inputs.feedTemperature}) + {outputs.vaporFlow.toFixed(1)} × 2260</p>
                      <p className="pl-4">Q = {(outputs.heatRequired/1000).toFixed(1)} MJ/h</p>
                    </div>
                  </div>
                )}

                {outputs && (
                  <div className="mt-4 flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Cálculo completado</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gray-100 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2">📚 Aplicación Industrial</h4>
          <div className="text-sm text-gray-600">
            <p>El evaporador es común en la industria alimentaria para concentrar:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Jugos de frutas</li>
              <li>Leche y derivados</li>
              <li>Extractos de café y té</li>
              <li>Jarabes y melazas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}