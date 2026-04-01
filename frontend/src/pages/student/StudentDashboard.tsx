import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore, authFetch } from '@/stores/authStore';
import { Lock, Unlock, CheckCircle, BookOpen, Calculator, FlaskConical } from 'lucide-react';

interface ModuleWithProgress {
  id: string;
  title: string;
  description: string;
  order: number;
  minGrade: number;
  lessonsCount: number;
  progress: {
    status: 'LOCKED' | 'UNLOCKED' | 'IN_PROGRESS' | 'COMPLETED';
    grade: number | null;
    unlockedAt: string | null;
    completedAt: string | null;
  } | null;
}

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [modules, setModules] = useState<ModuleWithProgress[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadModules();
  }, []);

  const loadModules = async () => {
    try {
      const data = await authFetch<{ modules: ModuleWithProgress[] }>('/modules');
      setModules(data.modules);
    } catch (error) {
      console.error('Error loading modules:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string | null) => {
    switch (status) {
      case 'COMPLETED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'UNLOCKED':
      case 'IN_PROGRESS':
        return <Unlock className="w-5 h-5 text-blue-500" />;
      case 'LOCKED':
      default:
        return <Lock className="w-5 h-5 text-gray-400" />;
    }
  };

  const completedCount = modules.filter(m => m.progress?.status === 'COMPLETED').length;
  const totalModules = modules.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Libro Virtual
            </h1>
            <p className="text-sm text-gray-500">
              Balance y Energía en Procesos Agroindustriales
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              Bienvenido, <span className="font-medium">{user?.name}</span>
            </span>
            <button
              onClick={logout}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      {/* Progress Summary */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-gray-900">Tu Progreso</h2>
              <p className="text-sm text-gray-500">
                Módulos completados: {completedCount} de {totalModules}
              </p>
            </div>
            <div className="text-3xl font-bold text-blue-600">
              {totalModules > 0 ? Math.round((completedCount / totalModules) * 100) : 0}%
            </div>
          </div>
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${totalModules > 0 ? (completedCount / totalModules) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Simulators Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">🔬 Simuladores Interactivos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mixer Simulator Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow border-2 border-blue-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 rounded-lg p-2">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Mezclador de Corrientes</h3>
                    <p className="text-sm text-gray-600">Balance de Masa Estacionario</p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-600">
                Combina dos corrientes de diferente composición y calcula el flujo másico resultante.
              </p>
              <Link
                to="/student/simulators/mixer"
                className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                <FlaskConical className="w-4 h-4 mr-2" />
                Abrir Simulador
              </Link>
            </div>

            {/* Evaporator Simulator Card */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow border-2 border-purple-200 p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-purple-600 rounded-lg p-2">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Evaporador</h3>
                    <p className="text-sm text-gray-600">Balance Combinado de Masa y Energía</p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-600">
                Simula el proceso de evaporación para concentrar productos líquidos.
              </p>
              <Link
                to="/student/simulators/evaporator"
                className="mt-4 inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
              >
                <FlaskConical className="w-4 h-4 mr-2" />
                Abrir Simulador
              </Link>
            </div>
          </div>
        </div>

        {/* Modules List */}
        <h2 className="text-xl font-semibold text-gray-900 mb-4">📚 Módulos del Curso</h2>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-500">Cargando módulos...</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((module) => (
              <div
                key={module.id}
                className={`bg-white rounded-lg shadow border-2 p-6 transition-all ${
                  module.progress?.status === 'LOCKED' ? 'opacity-60' : 'hover:shadow-lg'
                }`}
                style={{ borderColor: module.progress?.status === 'COMPLETED' ? '#22c55e' : module.progress?.status === 'LOCKED' ? '#e5e7eb' : '#3b82f6' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                      Módulo {module.order}
                    </span>
                    {getStatusIcon(module.progress?.status || 'LOCKED')}
                  </div>
                </div>
                
                <h3 className="mt-3 text-lg font-semibold text-gray-900">
                  {module.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {module.description}
                </p>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {module.lessonsCount} lecciones
                  </span>
                  
                  {module.progress?.status === 'LOCKED' ? (
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Bloqueado
                    </span>
                  ) : (
                    <Link
                      to={`/student/modules/${module.id}`}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                    >
                      <BookOpen className="w-4 h-4 mr-1" />
                      Continuar
                    </Link>
                  )}
                </div>
                
                {module.progress?.status === 'COMPLETED' && (
                  <div className="mt-3 text-xs text-green-600 font-medium">
                    ✓ Completado
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}