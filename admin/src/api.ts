/**
 * Kinetic Kids Admin - 前端 API 服务层
 */

const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('admin_token');
  const customHeaders = (options?.headers as Record<string, string>) || {};
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...customHeaders,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`; // 统一附带 Token
  }

  const response = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  if (response.status === 401 || response.status === 403) {
    console.error(`[API Interceptor] Error 401/403 hit. URL=${url}, Status=${response.status}`);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    window.location.hash = '#/login';
    throw new Error(`认证已过期(${url})，请重新登录`);
  }

  if (!response.ok) {
    throw new Error(`请求失败: ${response.status}`);
  }

  const result = await response.json();

  if (result.code === 401) {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    window.location.hash = '#/login';
    throw new Error(result.message || '认证已过期或密码错误，请重新登录');
  }

  if (result.code !== 200) {
    throw new Error(result.message || '请求失败');
  }

  return result.data;
}

export const adminApi = {
  // 通用功能
  login: (data: any) =>
    request<any>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getDashboardSummary: () => request<any>('/dashboard/summary'),

  // 学生相关
  getStudents: (keyword?: string) => request<any[]>(`/students${keyword ? '?keyword='+keyword : ''}`),
  addStudent: (data: any) => request<any>('/students', { method: 'POST', body: JSON.stringify(data) }),
  deleteStudent: (id: number) => request<void>(`/students/${id}`, { method: 'DELETE' }),

  // 教练相关
  getCoaches: (keyword?: string) => request<any[]>(`/coaches${keyword ? '?keyword='+keyword : ''}`),
  addCoach: (data: any) => request<any>('/coaches', { method: 'POST', body: JSON.stringify(data) }),
  deleteCoach: (id: number) => request<void>(`/coaches/${id}`, { method: 'DELETE' }),

  // 课程与排课相关
  // --- Course ---
  getCourses: () => request<any[]>('/courses'), // Assuming there is a general get courses endpoint
  addCourse: (data: any) => request<any>('/courses', { method: 'POST', body: JSON.stringify(data) }),
  deleteCourse: (id: number) => request<void>(`/courses/${id}`, { method: 'DELETE' }),
  
  // --- Schedule ---
  getScheduleByDate: (date: string) => request<any[]>(`/courses/schedule?date=${date}`),
  getDatesWithCourses: (yearMonth: string) => request<string[]>(`/courses/dates?yearMonth=${yearMonth}`),
  addSchedule: (data: any) => request<any>('/schedules', { method: 'POST', body: JSON.stringify(data) }),
  deleteSchedule: (id: number) => request<void>(`/schedules/${id}`, { method: 'DELETE' }),
  enrollStudent: (scheduleId: number, studentId: number) => request<void>(`/schedules/${scheduleId}/students/${studentId}`, { method: 'POST' }),
  unenrollStudent: (scheduleId: number, studentId: number) => request<void>(`/schedules/${scheduleId}/students/${studentId}`, { method: 'DELETE' }),
};
