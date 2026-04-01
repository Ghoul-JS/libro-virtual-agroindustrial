import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import StudentDashboard from './pages/student/StudentDashboard';
import ModulePage from './pages/student/ModulePage';
import MixerSimulator from './pages/student/simulator/MixerSimulator';
import EvaporatorSimulator from './pages/student/simulator/EvaporatorSimulator';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import NotFoundPage from './pages/error/NotFoundPage';

function ProtectedRoute({ children, requiredRole }: { 
  children: React.ReactNode; 
  requiredRole?: 'STUDENT' | 'TEACHER';
}) {
  const { isAuthenticated, user, isHydrated } = useAuthStore();
  
  if (!isHydrated) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  const { isAuthenticated, user, isHydrated } = useAuthStore();

  if (!isHydrated) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          isAuthenticated ? <Navigate to={user?.role === 'TEACHER' ? '/teacher/dashboard' : '/student/dashboard'} replace /> : <LoginPage />
        } />
        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/" replace /> : <RegisterPage />
        } />
        
        {/* Student routes */}
        <Route path="/student/dashboard" element={
          <ProtectedRoute requiredRole="STUDENT">
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/student/modules" element={
          <ProtectedRoute requiredRole="STUDENT">
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/student/modules/:moduleId" element={
          <ProtectedRoute requiredRole="STUDENT">
            <ModulePage />
          </ProtectedRoute>
        } />
        
        {/* Simulator routes */}
        <Route path="/student/simulators/mixer" element={
          <ProtectedRoute requiredRole="STUDENT">
            <MixerSimulator />
          </ProtectedRoute>
        } />
        <Route path="/student/simulators/evaporator" element={
          <ProtectedRoute requiredRole="STUDENT">
            <EvaporatorSimulator />
          </ProtectedRoute>
        } />
        
        {/* Teacher routes */}
        <Route path="/teacher/dashboard" element={
          <ProtectedRoute requiredRole="TEACHER">
            <TeacherDashboard />
          </ProtectedRoute>
        } />
        
        {/* Default redirect */}
        <Route path="/" element={
          isAuthenticated 
            ? <Navigate to={user?.role === 'TEACHER' ? '/teacher/dashboard' : '/student/dashboard'} replace />
            : <Navigate to="/login" replace />
        } />
        
        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;