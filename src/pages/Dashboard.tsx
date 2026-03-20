import { useState, useEffect } from 'react';
import { UserCheck, UserX, AlertTriangle, MapPin, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { dashboardApi, type DashboardSummary, type ScheduleItem } from '../api';

export function Dashboard({ onOpenClass }: { onOpenClass: (data?: any) => void }) {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const coachName = user?.name || '教练';
  const coachId = user?.role === 'COACH' ? user?.coachId : undefined;

  useEffect(() => {
    loadDashboard();
  }, [coachId]);

  const loadDashboard = async () => {
    try {
      const data = await dashboardApi.getSummary(coachId);
      setSummary(data);
    } catch (err) {
      console.warn('后端未连接，使用默认数据');
      // 回退到默认数据
      setSummary({
        checkInRate: 85,
        checkedIn: 42,
        absent: 7,
        lateCount: 1,
        total: 50,
        renewalAlertCount: 3,
        todayClasses: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const checkInRate = summary?.checkInRate || 0;
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (checkInRate / 100) * circumference;

  // 将后端返回的排课数据转换为课程卡片数据
  const todayClasses = summary?.todayClasses || [];

  return (
    <div className="space-y-10">
      {/* 欢迎区域 & 统计摘要 */}
      <section className="space-y-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-3xl font-black tracking-tight text-on-background">您好，{coachName} 👋</h2>
          <p className="text-on-surface-variant font-medium">今天是 {new Date().toLocaleDateString('zh-CN')}，训练营充满活力。</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 签到率卡片 */}
          <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-between min-h-[220px] transition-transform hover:scale-[1.01] shadow-sm">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <span className="text-sm font-bold text-primary uppercase tracking-widest">今日签到率</span>
                <div className="text-6xl font-black text-on-background">{checkInRate}<span className="text-2xl">%</span></div>
              </div>
              <div className="w-24 h-24 relative flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r={radius} fill="transparent" stroke="currentColor" strokeWidth="12" className="text-surface-container" />
                  <motion.circle cx="50" cy="50" r={radius} fill="transparent" stroke="currentColor" strokeWidth="12" strokeLinecap="round" className="text-primary"
                    initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
              </div>
            </div>
            <div className="flex gap-4 text-sm font-medium mt-6">
              <div className="flex items-center gap-2 px-3 py-1 bg-primary-container text-on-primary-container rounded-full">
                <UserCheck size={18} />
                <span>已到 {summary?.checkedIn || 0}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full">
                <UserX size={18} />
                <span>缺勤 {summary?.absent || 0}</span>
              </div>
            </div>
          </div>
          
          {/* 紧急提醒 */}
          <div className="flex flex-col gap-4">
            <div className="bg-error-container text-on-error-container p-6 rounded-xl flex-1 flex flex-col justify-between shadow-sm">
              <div className="flex justify-between items-center">
                <AlertTriangle size={24} className="fill-current" />
                <span className="text-xs font-bold px-2 py-0.5 bg-white/20 rounded-full">紧急</span>
              </div>
              <div className="mt-4">
                <p className="text-lg font-bold leading-tight">{summary?.renewalAlertCount || 0} 位学员会籍待续费</p>
                <p className="text-sm opacity-80 mt-1">请于今日联系家长确认</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 今日课表 */}
      <section className="space-y-6">
        <div className="flex items-end justify-between px-2">
          <h3 className="text-2xl font-bold text-on-background">今日课表</h3>
        </div>
        
        <div className="space-y-4">
          {todayClasses.length > 0 ? (
            todayClasses.map((cls: any, index: number) => (
              <div 
                key={cls.id || index}
                onClick={() => onOpenClass({
                  ...cls,
                  date: cls.schedule_date || new Date().toISOString().split('T')[0]
                })} 
                className="group bg-surface-container-low p-6 rounded-xl flex items-center justify-between hover:bg-surface-container-high transition-all duration-300 cursor-pointer shadow-sm"
              >
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center justify-center bg-white rounded-2xl w-20 h-20 shadow-sm">
                    <span className="text-xs font-bold text-on-surface-variant">{cls.start_time}</span>
                    <span className="text-lg font-black text-primary">开始</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-on-background">{cls.title}</h4>
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant font-medium">
                      <span className="flex items-center gap-1"><MapPin size={16} /> {cls.location}</span>
                      <span className="flex items-center gap-1"><Users size={16} /> {cls.enrolled_count} 名学员</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={(e) => { 
                    e.stopPropagation(); 
                    onOpenClass({
                      ...cls,
                      date: cls.schedule_date || new Date().toISOString().split('T')[0]
                    }); 
                  }} 
                  className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold text-sm active:scale-95 transition-transform"
                >
                  点名签到
                </button>
              </div>
            ))
          ) : (
            <>
              {/* 回退静态数据 - 当后端无数据时显示示例课程 */}
              <div 
                onClick={() => onOpenClass({
                  id: 0,
                  title: 'U10 足球基础强化', 
                  start_time: '14:30',
                  end_time: '16:00',
                  location: 'A1训练区',
                  capacity: 12, 
                  enrolled_count: 12, 
                  coach_name: '张教练', 
                  color: '#0a5c15',
                  date: new Date().toISOString().split('T')[0]
                })} 
                className="group bg-surface-container-low p-6 rounded-xl flex items-center justify-between hover:bg-surface-container-high transition-all duration-300 cursor-pointer shadow-sm"
              >
                <div className="flex items-center gap-6">
                  <div className="flex flex-col items-center justify-center bg-white rounded-2xl w-20 h-20 shadow-sm">
                    <span className="text-xs font-bold text-on-surface-variant">14:30</span>
                    <span className="text-lg font-black text-primary">开始</span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xl font-bold text-on-background">U10 足球基础强化</h4>
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant font-medium">
                      <span className="flex items-center gap-1"><MapPin size={16} /> A1训练区</span>
                      <span className="flex items-center gap-1"><Users size={16} /> 12 名学员</span>
                    </div>
                  </div>
                </div>
                <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-bold text-sm active:scale-95 transition-transform">
                  点名签到
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
