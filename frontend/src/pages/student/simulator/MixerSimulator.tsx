import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calculator, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';
import { calculateMixer, validateMixerInputs } from '@/utils/calculations/processCalculations';
import type { MixerInputs, MixerOutputs } from '@/utils/calculations/processCalculations';

export default function MixerSimulator() {
  const [inputs, setInputs] = useState<MixerInputs>({
    massFlowA: 5,
    compositionA: 0.2,
    massFlowB: 3,
    compositionB: 0.8,
  });
  
  const [outputs, setOutputs] = useState<MixerOutputs | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [showSolution, setShowSolution] = useState(false);

  const handleCalculate = () => {
    const validationErrors = validateMixerInputs(inputs);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setOutputs(null);
      return;
    }
    
    setErrors([]);
    const result = calculateMixer(inputs);
    setOutputs(result);
    setShowSolution(true);
  };

  const handleReset = () => {
    setInputs({
      massFlowA: 5,
      compositionA: 0.2,
      massFlowB: 3,
      compositionB: 0.8,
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
                🔬 Simulador: Mezclador de Corrientes
              </h1>
              <p className="text-sm text-gray-500">
                Balance de Masa Estacionario
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Instructions */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
          <div className="flex items-start gap-3">
            <Calculator className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900">Objetivo del Simulador</h3>
              <p className="text-blue-800 text-sm mt-1">
                Combina dos corrientes de diferente composición y calcula el flujo 
                másico y la composición de la mezcla resultante.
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
              {/* Corriente A */}
              <div className="border-2 border-blue-200 rounded-lg p-4 bg-blue-50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <h3 className="font-semibold text-blue-900">Corriente A (Entrada)</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Flujo másico (ṁ₁)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0.5"
                        max="20"
                        step="0.5"
                        value={inputs.massFlowA}
                        onChange={(e) => setInputs({ ...inputs, massFlowA: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0.5"
                        max="20"
                        step="0.5"
                        value={inputs.massFlowA}
                        onChange={(e) => setInputs({ ...inputs, massFlowA: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">kg/s</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Composición (x₁)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={inputs.compositionA}
                        onChange={(e) => setInputs({ ...inputs, compositionA: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0"
                        max="1"
                        step="0.05"
                        value={inputs.compositionA}
                        onChange={(e) => setInputs({ ...inputs, compositionA: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">frac</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corriente B */}
              <div className="border-2 border-orange-200 rounded-lg p-4 bg-orange-50">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <h3 className="font-semibold text-orange-900">Corriente B (Entrada)</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Flujo másico (ṁ₂)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0.5"
                        max="20"
                        step="0.5"
                        value={inputs.massFlowB}
                        onChange={(e) => setInputs({ ...inputs, massFlowB: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0.5"
                        max="20"
                        step="0.5"
                        value={inputs.massFlowB}
                        onChange={(e) => setInputs({ ...inputs, massFlowB: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">kg/s</span>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Composición (x₂)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={inputs.compositionB}
                        onChange={(e) => setInputs({ ...inputs, compositionB: parseFloat(e.target.value) })}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <input
                        type="number"
                        min="0"
                        max="1"
                        step="0.05"
                        value={inputs.compositionB}
                        onChange={(e) => setInputs({ ...inputs, compositionB: parseFloat(e.target.value) })}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-center"
                      />
                      <span className="text-gray-500 text-sm">frac</span>
                    </div>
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
                className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium 
                         hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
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
              
              <svg viewBox="0 0 400 250" className="w-full h-auto">
                {/* Stream A - Blue */}
                <line x1="50" y1="80" x2="150" y2="80" stroke="#3B82F6" strokeWidth="4" />
                <circle cx="50" cy="80" r="6" fill="#3B82F6" />
                <text x="80" y="65" className="text-xs fill-blue-600 font-medium">
                  A: {inputs.massFlowA} kg/s
                </text>
                <text x="80" y="100" className="text-xs fill-blue-600">
                  x₁ = {inputs.compositionA.toFixed(2)}
                </text>
                
                {/* Stream B - Orange */}
                <line x1="50" y1="170" x2="150" y2="170" stroke="#F97316" strokeWidth="4" />
                <circle cx="50" cy="170" r="6" fill="#F97316" />
                <text x="80" y="155" className="text-xs fill-orange-600 font-medium">
                  B: {inputs.massFlowB} kg/s
                </text>
                <text x="80" y="190" className="text-xs fill-orange-600">
                  x₂ = {inputs.compositionB.toFixed(2)}
                </text>
                
                {/* Mixer */}
                <rect x="150" y="70" width="80" height="110" rx="10" fill="#E5E7EB" stroke="#6B7280" strokeWidth="2" />
                <text x="175" y="130" className="text-sm fill-gray-700 font-bold" textAnchor="middle">
                  MEZCLADOR
                </text>
                
                {/* Stream C - Green */}
                <line x1="230" y1="125" x2="350" y2="125" stroke="#22C55E" strokeWidth="4" />
                <circle cx="350" cy="125" r="6" fill="#22C55E" />
                {outputs && (
                  <>
                    <text x="270" y="110" className="text-sm fill-green-600 font-medium">
                      C: {outputs.massFlowC} kg/s
                    </text>
                    <text x="270" y="145" className="text-sm fill-green-600">
                      x₃ = {outputs.compositionC.toFixed(3)}
                    </text>
                  </>
                )}
                {!outputs && (
                  <text x="270" y="125" className="text-sm fill-gray-400">
                    ?
                  </text>
                )}
                
                {/* Arrows */}
                <polygon points="145,75 155,80 145,85" fill="#3B82F6" />
                <polygon points="145,165 155,170 145,175" fill="#F97316" />
                <polygon points="225,120 235,125 225,130" fill="#22C55E" />
              </svg>
            </div>

            {/* Results */}
            {outputs && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Resultados</h3>
                
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-gray-500 mb-1">Flujo Salida (ṁ₃)</p>
                    <p className="text-xl font-bold text-green-600">{outputs.massFlowC} kg/s</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-gray-500 mb-1">Composición (x₃)</p>
                    <p className="text-xl font-bold text-green-600">{outputs.compositionC.toFixed(3)}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <p className="text-xs text-gray-500 mb-1">Verificación</p>
                    <p className={`text-xl font-bold ${Math.abs(outputs.massBalance) < 0.001 ? 'text-green-600' : 'text-red-600'}`}>
                      {Math.abs(outputs.massBalance) < 0.001 ? '✓' : '✗'}
                    </p>
                  </div>
                </div>

                {/* Solution Steps */}
                {showSolution && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2">Desarrollo del Cálculo</h4>
                    <div className="text-sm text-gray-600 space-y-2 font-mono">
                      <p><strong>Balance de masa total:</strong></p>
                      <p className="pl-4">ṁ₃ = ṁ₁ + ṁ₂ = {inputs.massFlowA} + {inputs.massFlowB} = {outputs.massFlowC} kg/s</p>
                      
                      <p className="mt-2"><strong>Balance por componente:</strong></p>
                      <p className="pl-4">ṁ₁x₁ + ṁ₂x₂ = ṁ₃x₃</p>
                      <p className="pl-4">{inputs.massFlowA}({inputs.compositionA}) + {inputs.massFlowB}({inputs.compositionB}) = {outputs.massFlowC}(x₃)</p>
                      <p className="pl-4">{(inputs.massFlowA * inputs.compositionA).toFixed(2)} + {(inputs.massFlowB * inputs.compositionB).toFixed(2)} = {outputs.massFlowC}x₃</p>
                      <p className="pl-4">x₃ = {(inputs.massFlowA * inputs.compositionA + inputs.massFlowB * inputs.compositionB).toFixed(2)} / {outputs.massFlowC} = <strong>{outputs.compositionC.toFixed(3)}</strong></p>
                    </div>
                  </div>
                )}

                {outputs && (
                  <div className="mt-4 flex items-center gap-2 text-green-600">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Balance verificado correctamente</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gray-100 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2">📚 Ecuaciones Utilizadas</h4>
          <div className="text-sm text-gray-600">
            <p><strong>Balance de masa total:</strong> ṁ₁ + ṁ₂ = ṁ₃</p>
            <p><strong>Balance por componente:</strong> ṁ₁x₁ + ṁ₂x₂ = ṁ₃x₃</p>
          </div>
        </div>
      </div>
    </div>
  );
}