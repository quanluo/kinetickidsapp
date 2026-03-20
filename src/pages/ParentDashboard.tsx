import React, { useEffect, useState } from 'react';
import { Bell, Calendar, Clock, User, MapPin, ChevronRight, History, Home, BookOpen, TrendingUp } from 'lucide-react';
import { parentApi, type Student, type ScheduleItem } from '../api';

export function ParentDashboard({ 
  onNavigateToClasses, 
  onNavigateToNotifications,
  onNavigateToGrowth
}: { 
  onNavigateToClasses?: () => void, 
  onNavigateToNotifications?: () => void,
  onNavigateToGrowth?: () => void
}) {
  const [student, setStudent] = useState<Student | null>(null);
  const [weeklyClasses, setWeeklyClasses] = useState<ScheduleItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const parentUserId = user?.userId;
  const parentAvatar = user?.avatar || 'https://picsum.photos/seed/avatar/100/100';

  useEffect(() => {
    if (parentUserId) {
      parentApi.getChildren(parentUserId).then(res => {
        if (res.length > 0) setStudent(res[0]);
      }).catch(console.error);

      parentApi.getWeeklySchedule(parentUserId).then(setWeeklyClasses).catch(console.error);
      parentApi.getUnreadCount(parentUserId).then(setUnreadCount).catch(console.error);
    }
  }, [parentUserId]);

  const weekStart = new Date();
  const day = weekStart.getDay();
  const diff = weekStart.getDate() - day + (day === 0 ? -6 : 1);
  weekStart.setDate(diff);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  const weekRangeStr = `${weekStart.getMonth()+1}月${weekStart.getDate()}日 - ${weekEnd.getMonth()+1}月${weekEnd.getDate()}日`;

  return (
    <div className="min-h-screen bg-[#ddffe2] dark:bg-emerald-950 text-on-surface antialiased pb-32">
      <header className="bg-[#ddffe2] dark:bg-emerald-950 flex justify-between items-center w-full px-6 py-4 fixed top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
            <img 
              alt="User Profile" 
              className="w-full h-full object-cover" 
              src={parentAvatar}
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xl font-black text-emerald-900 dark:text-emerald-50 tracking-tight">Kinetic Kids</span>
        </div>
        <button 
          onClick={onNavigateToNotifications}
          className="text-[#006b1b] dark:text-emerald-400 hover:opacity-80 transition-opacity active:scale-95 duration-200 relative"
        >
          <Bell size={24} />
          {unreadCount > 0 && (
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#ddffe2] dark:border-emerald-950"></span>
          )}
        </button>
      </header>

      <main className="pt-24 px-4 max-w-2xl mx-auto space-y-8">
        <section className="bg-surface-container-lowest rounded-[2rem] p-6 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-primary-container overflow-hidden">
              <img 
                alt="Student" 
                className="w-full h-full object-cover" 
                src={student?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuC4NLV9SD-Hqubn76zdh9LSsoDIb17vQsTMsNSfH8WiWpORGOeFBVwJJZoE0_xF9DppOR2OcVMvLWZfC2XIAHsH1ctAt2XRGqnz6X6n14eV6dA2xXXiHhAKCWaHG2oBQioy4jmJqsTREAwYg15f4O-eXcttQCZzerKjsCLIEkx9ICsUBBwoWwmOCjbq3ylXDtEje5Rfw7mcbrnpWiQVa6Epqe62up8GdcgYRLbwI8qlWw85j1qdDnwovoxU9KUUWt7d3UdR-g_dyxA"}
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-on-surface">{student?.name || '学员'}</h1>
              <p className="text-on-surface-variant text-sm mt-1">{student?.level || '初级体能班学员'}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[0.75rem] font-medium text-tertiary mb-1">剩余课时</p>
            <p className="text-4xl font-black text-primary leading-none">{student?.remainingHours || 0}</p>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-end px-2">
            <h2 className="text-xl font-bold">本周课表</h2>
            <div className="flex items-center gap-1 text-primary font-bold text-sm">
              <span>{weekRangeStr}</span>
              <Calendar size={16} />
            </div>
          </div>
          
          <div className="space-y-4">
            {weeklyClasses.length === 0 ? (
               <div className="text-center py-8 text-on-surface-variant font-medium">本周暂无课程安排</div>
            ) : weeklyClasses.map((cls, idx) => {
              const d = new Date(cls.schedule_date || '');
              const dayStr = isNaN(d.getTime()) ? '未知' : ['周日','周一','周二','周三','周四','周五','周六'][d.getDay()];
              const dateNum = isNaN(d.getTime()) ? '--' : d.getDate();
              return (
                <div key={cls.id || idx} className="bg-surface-container-low rounded-[2rem] p-5 flex gap-4 items-start transition-all hover:bg-surface-container shadow-sm">
                  <div className="flex flex-col items-center min-w-[3.5rem] py-3 bg-primary-container rounded-2xl">
                    <span className="text-[0.75rem] font-bold text-on-primary-container">{dayStr}</span>
                    <span className="text-xl font-black text-on-primary-container mt-1">{dateNum}</span>
                  </div>
                  <div className="flex-grow pt-1">
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold">{cls.title}</h3>
                      <span className="bg-primary text-on-primary px-3 py-1 rounded-full text-[10px] font-bold">
                        {cls.status === 'COMPLETED' ? '已结束' : '进行中'}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2 text-on-surface-variant text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{cls.start_time} - {cls.end_time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <User size={16} />
                        <span>教练：{cls.coach_name || '待定'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{cls.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </main>
    </div>
  );
}
