import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuthStore, authFetch } from '@/stores/authStore';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, Lock, XCircle, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

interface LessonExercise {
  id: string;
  type: string;
  question: string;
  points: number;
  options: { id: string; text: string; order: number }[];
}

interface Lesson {
  id: string;
  title: string;
  content: string;
  order: number;
  exercises: LessonExercise[];
}

interface ModuleData {
  id: string;
  title: string;
  description: string;
  order: number;
  minGrade: number;
  lessons: Lesson[];
  progress: {
    status: string;
    completedAt: string | null;
  } | null;
}

export default function ModulePage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [module, setModule] = useState<ModuleData | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState<{ correct: boolean; isPassing: boolean; percentage: number; message: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Reset all quiz state when module or lesson changes
  useEffect(() => {
    setSelectedAnswer(null);
    setShowResult(false);
    setResult(null);
    setQuizError(null);
  }, [moduleId, currentLessonIndex]);

  useEffect(() => {
    loadModule();
  }, [moduleId]);

  const loadModule = async () => {
    if (!moduleId) {
      setError('No hay ID de módulo');
      setLoading(false);
      return;
    }
    try {
      const data = await authFetch<{ module: ModuleData }>(`/modules/${moduleId}`);
      setModule(data.module);
      setCurrentLessonIndex(0);
    } catch (err) {
      console.error('Error loading module:', err);
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer || !module) return;
    
    const currentLesson = module.lessons[currentLessonIndex];
    const exercise = currentLesson.exercises[0];
    
    if (!exercise) {
      setQuizError('No hay ejercicio en esta lección');
      return;
    }

    setSubmitting(true);
    setQuizError(null);
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}/grades`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${useAuthStore.getState().token}`
        },
        body: JSON.stringify({
          exerciseId: exercise.id,
          answer: selectedAnswer,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar respuesta');
      }

      const data = await response.json();
      console.log('Response data:', data);

      const percentage = data.grade.percentage;
      const isPassing = data.grade.isPassing;
      
      setShowResult(true);
      setResult({
        correct: percentage === 100,
        isPassing: isPassing,
        percentage: percentage,
        message: isPassing 
          ? `¡Correcto! Calificación: ${percentage.toFixed(0)}%`
          : `Incorrecto. Necesitas ${module.minGrade}% para aprobar. Tu calificación: ${percentage.toFixed(0)}%`,
      });
    } catch (error) {
      console.error('Error submitting answer:', error);
      setQuizError('Error al enviar respuesta. Intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNextLesson = () => {
    if (!module) return;
    
    if (currentLessonIndex < module.lessons.length - 1) {
      setCurrentLessonIndex(prev => prev + 1);
    }
  };

  const handlePrevLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(prev => prev - 1);
    }
  };

  const handleRetry = () => {
    setSelectedAnswer(null);
    setShowResult(false);
    setResult(null);
    setQuizError(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-medium">Error: {error}</p>
          <Link to="/student/dashboard" className="text-blue-600 hover:underline mt-4 inline-block">
            Volver al dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!module || !module.lessons || module.lessons.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No hay lecciones disponibles</p>
      </div>
    );
  }

  const currentLesson = module.lessons[currentLessonIndex];
  const hasExercises = currentLesson.exercises && currentLesson.exercises.length > 0 && currentLesson.exercises[0].options.length > 0;
  const isLastLesson = currentLessonIndex === module.lessons.length - 1;

  // Debug info
  console.log('Current lesson:', currentLessonIndex);
  console.log('Has exercises:', hasExercises);
  console.log('Show result:', showResult);
  console.log('Result:', result);
  console.log('Selected answer:', selectedAnswer);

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
              <h1 className="text-xl font-bold text-gray-900">{module.title}</h1>
              <p className="text-sm text-gray-500">
                Lección {currentLessonIndex + 1} de {module.lessons.length}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Lesson Content */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {currentLesson.title}
              </h2>
              <div className="prose max-w-none">
                <ReactMarkdown 
                  remarkPlugins={[remarkMath]}
                  rehypePlugins={[rehypeKatex]}
                >
                  {currentLesson.content}
                </ReactMarkdown>
              </div>
            </div>

            {/* Exercise Section */}
            {hasExercises ? (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  📝 Evaluación de la Lección
                </h3>
                
                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Nota:</strong> Selecciona tu respuesta y haz clic en "Enviar". 
                    Necesitas {module.minGrade}% para aprobar. Tienes 3 intentos.
                  </p>
                </div>
                
                <div className="mb-4">
                  <p className="text-gray-700 font-medium text-lg">
                    {currentLesson.exercises[0].question}
                  </p>
                </div>
                
                <div className="space-y-3">
                  {currentLesson.exercises[0].options.map((option, idx) => (
                    <label
                      key={option.id}
                      className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedAnswer === option.id
                          ? 'border-blue-500 bg-blue-50'
                          : showResult
                            ? option.isCorrect 
                              ? 'border-green-500 bg-green-50'
                              : 'border-gray-200 opacity-50'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={option.id}
                        checked={selectedAnswer === option.id}
                        onChange={(e) => {
                          console.log('Selected:', e.target.value);
                          setSelectedAnswer(e.target.value);
                        }}
                        disabled={showResult}
                        className="mr-3 w-5 h-5"
                      />
                      <span className="text-gray-700">{option.text}</span>
                    </label>
                  ))}
                </div>

                {/* Quiz Error */}
                {quizError && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center gap-2">
                    <XCircle className="w-5 h-5" />
                    {quizError}
                  </div>
                )}

                {/* Result - Mostrar siempre después de enviar */}
                {showResult && result && (
                  <div className={`mt-6 p-4 rounded-lg border-2 ${
                    result.isPassing 
                      ? 'bg-green-50 border-green-300' 
                      : 'bg-red-50 border-red-300'
                  }`}>
                    <div className="flex items-center gap-3 mb-2">
                      {result.isPassing ? (
                        <CheckCircle className="w-6 h-6 text-green-600" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600" />
                      )}
                      <span className={`text-lg font-bold ${
                        result.isPassing ? 'text-green-800' : 'text-red-800'
                      }`}>
                        {result.message}
                      </span>
                    </div>
                    
                    {!result.isPassing && (
                      <p className="text-sm text-red-600 mt-2">
                        Puedes intentarlo de nuevo. Selecciona otra respuesta y envía.
                      </p>
                    )}
                  </div>
                )}

                {/* Actions */}
                <div className="mt-6 flex gap-3">
                  {!showResult ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={!selectedAnswer || submitting}
                      className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {submitting ? 'Enviando...' : 'Enviar Respuesta'}
                    </button>
                  ) : !result.isPassing ? (
                    <button
                      onClick={handleRetry}
                      className="px-6 py-3 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reintentar
                    </button>
                  ) : null}
                </div>

                {/* Success - Show next button only if passed */}
                {showResult && result.isPassing && (
                  <div className="mt-6">
                    {isLastLesson ? (
                      <Link
                        to="/student/dashboard"
                        className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700"
                      >
                        <CheckCircle className="w-5 h-5 mr-2" />
                        ¡Felicidades! Completaste el módulo. Volver al Dashboard
                      </Link>
                    ) : (
                      <button
                        onClick={handleNextLesson}
                        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
                      >
                        Siguiente Lección
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow p-6">
                <p className="text-gray-500">Esta lección no tiene evaluación todavía.</p>
              </div>
            )}
          </div>

          {/* Sidebar - Lesson navigation */}
          <div className="bg-white rounded-lg shadow p-4 h-fit sticky top-4">
            <h3 className="font-semibold text-gray-900 mb-4">Lecciones del Módulo</h3>
            <div className="space-y-2">
              {module.lessons.map((lesson, index) => (
                <button
                  key={lesson.id}
                  onClick={() => setCurrentLessonIndex(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    index === currentLessonIndex
                      ? 'bg-blue-50 border-2 border-blue-200'
                      : 'hover:bg-gray-50 border-2 border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${
                      index === currentLessonIndex ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {index + 1}.
                    </span>
                    <span className={`text-sm ${
                      index === currentLessonIndex ? 'text-gray-900 font-medium' : 'text-gray-600'
                    }`}>
                      {lesson.title.length > 30 ? lesson.title.substring(0, 30) + '...' : lesson.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between">
                <button
                  onClick={handlePrevLesson}
                  disabled={currentLessonIndex === 0}
                  className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-gray-900 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Anterior
                </button>
                
                <span className="text-sm text-gray-500 self-center">
                  {currentLessonIndex + 1} / {module.lessons.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}