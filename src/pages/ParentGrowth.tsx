import React, { useEffect, useState } from 'react';
import { Share2, Clock, Flame, Award, ChevronRight, Upload, ChevronDown } from 'lucide-react';
import { parentApi, type Student, type FitnessAssessment, type Badge } from '../api';

export function ParentGrowth({ onBack }: { onBack?: () => void }) {
  const [radarTime, setRadarTime] = useState('year');
  const [curveTime, setCurveTime] = useState('year');
  const [student, setStudent] = useState<Student | null>(null);
  const [assessment, setAssessment] = useState<FitnessAssessment | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const parentUserId = user?.userId;

  useEffect(() => {
    if (parentUserId) {
      parentApi.getChildren(parentUserId).then(res => {
        if (res.length > 0) {
          const sid = res[0].id;
          parentApi.getGrowth(sid).then(data => {
            setStudent(data.student);
            setAssessment(data.latestAssessment);
            setBadges(data.badges || []);
          }).catch(console.error);
        }
      }).catch(console.error);
    }
  }, [parentUserId]);

  return (
    <div className="min-h-screen bg-[#ddffe2] dark:bg-emerald-950 text-on-background antialiased pb-32">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-[#ddffe2]/90 dark:bg-emerald-950/90 backdrop-blur-md shadow-[0_20px_40px_-15px_rgba(0,107,27,0.08)]">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-[#b5f0c2] dark:hover:bg-emerald-800 transition-colors active:scale-90 duration-200 flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[#006b1b] dark:text-[#91f78e] text-[28px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>arrow_back</span>
          </button>
          <h1 className="font-bold text-2xl tracking-tight text-[#006b1b] dark:text-emerald-400">成长档案</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-[#b5f0c2] dark:hover:bg-emerald-800 transition-colors active:scale-90 duration-200">
          <Share2 className="text-[#006b1b] dark:text-emerald-400" size={24} />
        </button>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-8">
        {/* Overview Section */}
        <section className="relative overflow-hidden bg-surface-container-lowest rounded-[2rem] p-8 flex flex-col items-center shadow-sm">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          
          <div className="relative mb-6">
            <div className="w-28 h-28 rounded-full border-4 border-primary-container p-1 bg-white">
              <img 
                alt="Avatar" 
                className="w-full h-full rounded-full object-cover" 
                src={student?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuC3QgwOupg0ikfD8ykDWdZ2TYhCBiEAMXe4V-YS1n5EKRWM6jocMc2nJUA-yNDRthaAVvEYRXvREhdFP_o7PV3We8_tvvBn45dIqSPP022ZFNxqo1gOL9c5XnvQu1MWdzvVxOjIAADeBnx6Xl0MXMQldUF9H0RcD8egnmr-bPZpBM-9ygQjiM7psb6JVQaXxcY5jlk9kpAE5Qztx4BdGOq1lCbKeMGyBRbhNEZK_R2XN3PP32JvGPsNH0AuRxyk8uhrw-16JSBxHpQ"}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] px-3 py-1 rounded-full font-bold tracking-widest uppercase whitespace-nowrap shadow-md">
              LV.{student?.level ? student.level.match(/\d+/) || 1 : 1} 生机勃勃
            </div>
          </div>
          
          <h2 className="text-3xl font-black mb-2 text-on-surface">{student?.name || '学员'}</h2>
          <p className="text-on-surface-variant font-medium mb-8 text-sm">
            加入 Kinetic Kids 已经 {student?.joinDate ? Math.floor((new Date().getTime() - new Date(student.joinDate).getTime()) / (1000 * 3600 * 24)) : 0} 天
          </p>
          
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="bg-surface-container-low rounded-2xl p-4 text-center flex flex-col items-center justify-center">
              <Clock className="text-primary mb-2" size={24} />
              <div className="text-xl font-bold text-on-surface">{student?.totalHours || 0}h</div>
              <div className="text-[10px] text-on-surface-variant opacity-80 mt-1 font-medium">总运动时长</div>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4 text-center border-x border-primary-container/20 flex flex-col items-center justify-center">
              <Flame className="text-tertiary mb-2" size={24} />
              <div className="text-xl font-bold text-on-surface">{(student?.totalHours || 0) * 0.35}k</div>
              <div className="text-[10px] text-on-surface-variant opacity-80 mt-1 font-medium">累计消耗(千卡)</div>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4 text-center flex flex-col items-center justify-center">
              <Award className="text-secondary mb-2" size={24} />
              <div className="text-xl font-bold text-on-surface">{badges.filter(b => b.isUnlocked).length}</div>
              <div className="text-[10px] text-on-surface-variant opacity-80 mt-1 font-medium">获得勋章</div>
            </div>
          </div>
        </section>

        {/* Bento Grid: 体能多维评估 & 成长曲线 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 体能多维评估 Card */}
          <section className="bg-surface-container-lowest rounded-[2rem] p-6 flex flex-col shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-6 bg-primary rounded-full"></span>
                <h3 className="font-bold text-lg">体能多维评估</h3>
              </div>
              <div className="relative">
                <select 
                  value={radarTime}
                  onChange={(e) => setRadarTime(e.target.value)}
                  className="appearance-none text-[11px] bg-surface-container pl-3 pr-6 py-1 rounded-full text-on-surface-variant font-bold border-none outline-none cursor-pointer focus:ring-2 focus:ring-primary/20"
                >
                  <option value="year">按年</option>
                  <option value="month">按月</option>
                  <option value="week">按周</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={14} />
              </div>
            </div>
            <div className="flex-grow flex items-center justify-center py-4">
              {/* SVG Spider Chart Simulation */}
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-18" viewBox="0 0 100 100">
                  {/* Background Circles */}
                  <circle cx="50" cy="50" fill="none" r="45" stroke="#acecbb" strokeDasharray="2 2" strokeWidth="0.5"></circle>
                  <circle cx="50" cy="50" fill="none" r="30" stroke="#acecbb" strokeDasharray="2 2" strokeWidth="0.5"></circle>
                  <circle cx="50" cy="50" fill="none" r="15" stroke="#acecbb" strokeDasharray="2 2" strokeWidth="0.5"></circle>
                  {/* Axis */}
                  <path d="M50 5 L50 95 M5 50 L95 50 M20 15 L80 85" stroke="#acecbb" strokeWidth="0.2"></path>
                  {/* Data Shape */}
                  <polygon fill="rgba(0, 107, 27, 0.2)" points="50,15 85,40 70,80 30,80 15,40" stroke="#006b1b" strokeLinejoin="round" strokeWidth="2"></polygon>
                  {/* Points */}
                  <circle cx="50" cy="15" fill="#006b1b" r="2"></circle>
                  <circle cx="85" cy="40" fill="#006b1b" r="2"></circle>
                  <circle cx="70" cy="80" fill="#006b1b" r="2"></circle>
                  <circle cx="30" cy="80" fill="#006b1b" r="2"></circle>
                  <circle cx="15" cy="40" fill="#006b1b" r="2"></circle>
                </svg>
                {/* Labels */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 text-[10px] font-bold text-on-surface-variant">爆发力</div>
                <div className="absolute top-1/4 -right-8 text-[10px] font-bold text-on-surface-variant">耐力</div>
                <div className="absolute bottom-4 -right-4 text-[10px] font-bold text-on-surface-variant">灵敏度</div>
                <div className="absolute bottom-4 -left-4 text-[10px] font-bold text-on-surface-variant">柔韧性</div>
                <div className="absolute top-1/4 -left-8 text-[10px] font-bold text-on-surface-variant">协调性</div>
              </div>
            </div>
          </section>

          {/* 成长曲线 Card */}
          <section className="bg-surface-container-lowest rounded-[2rem] p-6 flex flex-col shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2 h-6 bg-tertiary rounded-full"></span>
                <h3 className="font-bold text-lg">成长曲线</h3>
              </div>
              <div className="relative">
                <select 
                  value={curveTime}
                  onChange={(e) => setCurveTime(e.target.value)}
                  className="appearance-none text-[11px] bg-surface-container pl-3 pr-6 py-1 rounded-full text-on-surface-variant font-bold border-none outline-none cursor-pointer focus:ring-2 focus:ring-primary/20"
                >
                  <option value="year">近半年</option>
                  <option value="month">近一月</option>
                  <option value="week">近一周</option>
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={14} />
              </div>
            </div>
            <div className="flex-grow flex items-end justify-between gap-2 pb-2 h-40">
              {/* Simple Bar/Line Chart Simulation */}
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-surface-container-high rounded-full relative overflow-hidden h-[80%]">
                  <div className="absolute bottom-0 w-full bg-primary/40 rounded-t-full h-[40%]"></div>
                  <div className="absolute bottom-0 w-full flex justify-center pb-2 h-full items-end">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,107,27,0.5)] mb-[35%]"></div>
                  </div>
                </div>
                <span className="text-[10px] text-on-surface-variant font-medium">1月</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-surface-container-high rounded-full relative overflow-hidden h-[80%]">
                  <div className="absolute bottom-0 w-full bg-primary/45 rounded-t-full h-[55%]"></div>
                  <div className="absolute bottom-0 w-full flex justify-center pb-2 h-full items-end">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,107,27,0.5)] mb-[50%]"></div>
                  </div>
                </div>
                <span className="text-[10px] text-on-surface-variant font-medium">2月</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-surface-container-high rounded-full relative overflow-hidden h-[80%]">
                  <div className="absolute bottom-0 w-full bg-primary/50 rounded-t-full h-[45%]"></div>
                </div>
                <span className="text-[10px] text-on-surface-variant font-medium">3月</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-surface-container-high rounded-full relative overflow-hidden h-[80%]">
                  <div className="absolute bottom-0 w-full bg-primary/60 rounded-t-full h-[75%]"></div>
                </div>
                <span className="text-[10px] text-on-surface-variant font-medium">4月</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-surface-container-high rounded-full relative overflow-hidden h-[80%]">
                  <div className="absolute bottom-0 w-full bg-primary/80 rounded-t-full h-[85%]"></div>
                </div>
                <span className="text-[10px] text-on-surface-variant font-medium">5月</span>
              </div>
              <div className="flex flex-col items-center gap-2 w-full h-full justify-end">
                <div className="w-full bg-primary rounded-full relative overflow-hidden h-[80%] shadow-inner">
                  <div className="absolute bottom-0 w-full bg-white/20 rounded-t-full h-[100%]"></div>
                </div>
                <span className="text-[10px] font-bold text-primary">6月</span>
              </div>
            </div>
          </section>
        </div>

        {/* 我的勋章 Section */}
        <section className="bg-surface-container-lowest rounded-[2rem] p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-6 bg-secondary rounded-full"></span>
              <h3 className="font-bold text-lg">我的勋章</h3>
            </div>
            <button className="text-primary text-sm font-bold flex items-center gap-1 hover:opacity-80 transition-opacity">
              全部 <ChevronRight size={16} />
            </button>
          </div>
          <div className="flex justify-between items-center gap-2 px-2 overflow-x-auto pb-4 no-scrollbar">
            {badges.length === 0 ? (
               <div className="text-sm text-on-surface-variant w-full text-center py-4">暂无勋章数据</div>
            ) : badges.map((b) => {
              const Icon = b.iconType === 'fire' ? Flame : b.iconType === 'clock' ? Clock : Award;
              const isUnlocked = b.isUnlocked === 1;
              return (
              <div key={b.id} className={`flex flex-col items-center gap-3 min-w-[72px] ${isUnlocked ? '' : 'opacity-40 grayscale'}`}>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 ${isUnlocked ? 'border-transparent' : 'border-dashed border-outline-variant bg-surface-container-highest shadow-none'}` } style={isUnlocked ? { background: `linear-gradient(to bottom right, ${b.colorFrom || '#ffed4a'}, ${b.colorTo || '#ff9800'})`, boxShadow: `0 10px 20px -5px ${b.colorFrom}80`} : {}}>
                  <Icon className={isUnlocked ? "text-white" : "text-on-surface-variant"} size={isUnlocked ? 32 : 24} />
                </div>
                <span className={`text-[11px] font-bold ${isUnlocked ? 'text-on-surface' : 'text-on-surface-variant'} whitespace-nowrap`}>{isUnlocked ? b.name : '待解锁'}</span>
              </div>
            )})}
          </div>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-28 left-0 w-full px-6 z-40">
        <button className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-black text-lg flex items-center justify-center gap-3 shadow-[0_15px_30px_-10px_rgba(0,107,27,0.5)] active:scale-[0.98] transition-all">
          <Upload size={24} />
          生成并分享成长报告
        </button>
      </div>
    </div>
  );
}
