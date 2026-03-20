/**
 * Kinetic Kids 前端 API 服务层
 * 统一封装所有后端 API 调用
 */

const API_BASE = '/api';

/**
 * 通用请求方法
 */
async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const token = localStorage.getItem('token');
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

  // 处理未授权/登录过期
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
    throw new Error('认证已过期，请重新登录');
  }

  if (!response.ok) {
    throw new Error(`请求失败: ${response.status}`);
  }

  const result = await response.json();

  // 后端统一返回格式: { code, message, data }
  if (result.code !== 200) {
    throw new Error(result.message || '请求失败');
  }

  return result.data;
}

// ==================== 认证 API ====================

export interface LoginRequest {
  username: string;
  password: string;
  role?: string;
}

export interface LoginResponse {
  userId: number;
  username: string;
  name: string;
  role: string;
  avatar: string;
  token: string;
  coachId?: number;
}

export const authApi = {
  /** 用户登录 */
  login: (data: LoginRequest) =>
    request<LoginResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ==================== 仪表盘 API ====================

export interface DashboardSummary {
  checkInRate: number;
  checkedIn: number;
  absent: number;
  lateCount: number;
  total: number;
  renewalAlertCount: number;
  todayClasses: ScheduleItem[];
}

export interface ScheduleItem {
  id: number;
  schedule_date: string;
  start_time: string;
  end_time: string;
  enrolled_count: number;
  status: string;
  title: string;
  capacity: number;
  location: string;
  color: string;
  course_type: string;
  category: string;
  coach_name: string;
  coach_avatar: string;
}

export const dashboardApi = {
  /** 获取仪表盘摘要 */
  getSummary: (coachId?: number) => {
    const qs = coachId ? `?coachId=${coachId}` : '';
    return request<DashboardSummary>(`/dashboard/summary${qs}`);
  },

  /** 获取指定日期课程 */
  getTodayClasses: (date?: string, coachId?: number) => {
    const params = new URLSearchParams();
    if (date) params.set('date', date);
    if (coachId) params.set('coachId', coachId.toString());
    const qs = params.toString();
    return request<ScheduleItem[]>(`/dashboard/today-classes${qs ? '?' + qs : ''}`);
  },
};

// ==================== 学生 API ====================

export interface Student {
  id: number;
  name: string;
  age: number;
  gender: string;
  level: string;
  status: string;
  parentUserId: number;
  avatar: string;
  totalHours: number;
  remainingHours: number;
  totalPurchased: number;
  joinDate: string;
  motto: string;
  phone: string;
}

export const studentApi = {
  /** 查询学生列表 */
  list: (keyword?: string, status?: string) => {
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (status) params.set('status', status);
    const qs = params.toString();
    return request<Student[]>(`/students${qs ? '?' + qs : ''}`);
  },

  /** 获取学生详情 */
  getById: (id: number) => request<Student>(`/students/${id}`),

  /** 新增学生 */
  add: (data: Partial<Student>) =>
    request<Student>('/students', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /** 查询即将到期学生 */
  listExpiring: () => request<Student[]>('/students/expiring'),
};

// ==================== 教练 API ====================

export interface Coach {
  id: number;
  userId: number;
  name: string;
  title: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  rankLevel: string;
  specialties: string;
  phone: string;
  isLead: number;
}

export const coachApi = {
  /** 查询教练列表 */
  list: (keyword?: string, rankLevel?: string) => {
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (rankLevel) params.set('rankLevel', rankLevel);
    const qs = params.toString();
    return request<Coach[]>(`/coaches${qs ? '?' + qs : ''}`);
  },

  /** 获取教练详情 */
  getById: (id: number) => request<Coach>(`/coaches/${id}`),

  /** 新增教练 */
  add: (data: Partial<Coach>) =>
    request<Coach>('/coaches', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// ==================== 课程/排课 API ====================

export const courseApi = {
  /** 按日期查询课程安排 */
  getScheduleByDate: (date: string, coachId?: number) => {
    const qs = coachId ? `&coachId=${coachId}` : '';
    return request<ScheduleItem[]>(`/courses/schedule?date=${date}${qs}`);
  },

  /** 查询指定月份有课程的日期 */
  getDatesWithCourses: (yearMonth: string, coachId?: number) => {
    const qs = coachId ? `&coachId=${coachId}` : '';
    return request<string[]>(`/courses/dates?yearMonth=${yearMonth}${qs}`);
  },
};

// ==================== 签到/消课 API ====================

export interface AttendanceItem {
  id: number;
  schedule_id: number;
  student_id: number;
  status: string;
  check_in_time: string;
  late_minutes: number;
  deducted: number;
  student_name: string;
  remaining_hours: number;
  student_avatar: string;
}

export const attendanceApi = {
  /** 获取签到名单 */
  getList: (scheduleId: number) =>
    request<AttendanceItem[]>(`/attendance/${scheduleId}`),

  /** 学员签到 */
  checkIn: (attendanceId: number, status: string) =>
    request<void>(`/attendance/check-in?attendanceId=${attendanceId}&status=${status}`, {
      method: 'POST',
    }),

  /** 批量消课 */
  deduct: (scheduleId: number) =>
    request<{ deductedCount: number }>(`/attendance/deduct?scheduleId=${scheduleId}`, {
      method: 'POST',
    }),
};

// ==================== 报告/成长档案 API ====================

export interface FitnessAssessment {
  id: number;
  studentId: number;
  assessmentDate: string;
  flexibility: number;
  strength: number;
  endurance: number;
  cardio: number;
  agility: number;
  balance: number;
  explosivePower: number;
  overallScore: number;
}

export interface Badge {
  id: number;
  studentId: number;
  name: string;
  description: string;
  iconType: string;
  colorFrom: string;
  colorTo: string;
  earnedAt: string;
  isUnlocked: number;
}

export const reportApi = {
  /** 获取学员报告 */
  getStudentReport: (id: number) =>
    request<{ student: Student; latestAssessment: FitnessAssessment; badges: Badge[] }>(
      `/reports/student/${id}`
    ),

  /** 获取最新体能评估 */
  getLatestFitness: (id: number) =>
    request<FitnessAssessment>(`/reports/student/${id}/fitness`),

  /** 获取成长轨迹 */
  getTrajectory: (id: number) =>
    request<FitnessAssessment[]>(`/reports/student/${id}/trajectory`),

  /** 获取勋章 */
  getBadges: (id: number) => request<Badge[]>(`/reports/student/${id}/badges`),
};

// ==================== 家长端 API ====================

export const parentApi = {
  /** 获取子女列表 */
  getChildren: (parentUserId: number) =>
    request<Student[]>(`/parent/children?parentUserId=${parentUserId}`),

  /** 获取本周课表 */
  getWeeklySchedule: (parentUserId: number) =>
    request<ScheduleItem[]>(`/parent/weekly-schedule?parentUserId=${parentUserId}`),

  /** 获取历史课程记录 */
  getClassHistory: (timeframe?: string, category?: string) => {
    const params = new URLSearchParams();
    if (timeframe) params.set('timeframe', timeframe);
    if (category) params.set('category', category);
    const qs = params.toString();
    return request<ScheduleItem[]>(`/parent/class-history${qs ? '?' + qs : ''}`);
  },

  /** 获取成长档案 */
  getGrowth: (studentId: number) =>
    request<{ student: Student; latestAssessment: FitnessAssessment; badges: Badge[] }>(
      `/parent/growth/${studentId}`
    ),

  /** 获取通知列表 */
  getNotifications: (userId: number) =>
    request<any[]>(`/parent/notifications?userId=${userId}`),

  /** 获取未读通知数 */
  getUnreadCount: (userId: number) =>
    request<number>(`/parent/notifications/unread-count?userId=${userId}`),
};
