export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  STUDENT_DASHBOARD: '/student/dashboard',
  STUDENT_MODULES: '/student/modules',
  STUDENT_MODULE: '/student/modules/:moduleId',
  STUDENT_LESSON: '/student/modules/:moduleId/lessons/:lessonId',
  TEACHER_DASHBOARD: '/teacher/dashboard',
  TEACHER_STUDENTS: '/teacher/students',
  TEACHER_STUDENT_DETAIL: '/teacher/students/:studentId',
} as const;

export const MIN_GRADE = 70;
export const MAX_ATTEMPTS = 3;