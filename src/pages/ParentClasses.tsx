import React, { useEffect, useState } from 'react';
import { Calendar, Clock, ChevronRight, User, Dumbbell, Timer, ChevronDown } from 'lucide-react';
import { parentApi, type ScheduleItem } from '../api';

export function ParentClasses({ onBack }: { onBack?: () => void }) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [classes, setClasses] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    let tf = selectedTimeframe === 'all' ? undefined : selectedTimeframe;
    let cat = selectedCategory === 'all' ? undefined : selectedCategory;
    parentApi.getClassHistory(tf, cat).then(setClasses).catch(console.error);
  }, [selectedTimeframe, selectedCategory]);

  const totalCount = classes.length;
  const totalHours = classes.reduce((acc, cls) => {
    if (!cls.start_time || !cls.end_time) return acc;
    const startParts = cls.start_time.split(':');
    const endParts = cls.end_time.split(':');
    if (startParts.length < 2 || endParts.length < 2) return acc;
    const startMins = parseInt(startParts[0]) * 60 + parseInt(startParts[1]);
    const endMins = parseInt(endParts[0]) * 60 + parseInt(endParts[1]);
    return acc + (endMins - startMins) / 60;
  }, 0);

  return (
    <div className="min-h-screen bg-[#ddffe2] dark:bg-emerald-950 text-on-surface antialiased pb-32">
      {/* TopAppBar */}
      <header className="bg-[#ddffe2]/90 dark:bg-emerald-950/90 backdrop-blur-md flex items-center justify-between px-6 h-20 w-full fixed top-0 z-40 transition-all duration-300 shadow-[0_20px_40px_-15px_rgba(0,107,27,0.08)]">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="transition-all duration-300 active:scale-95 text-[#006b1b] dark:text-[#91f78e] hover:bg-[#b5f0c2]/50 dark:hover:bg-emerald-800/50 p-2 rounded-full flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>arrow_back</span>
            </button>
          )}
          <h1 className="font-bold text-2xl tracking-tight text-[#006b1b] dark:text-[#91f78e]">历史课程记录</h1>
        </div>
        <button className="transition-all duration-300 active:scale-95 text-[#0b361d] dark:text-emerald-100/70 hover:bg-[#b5f0c2]/50 p-2 rounded-full">
          <Calendar size={24} />
        </button>
      </header>

      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-8">
        {/* Stats Hero Section: Bento Style */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-primary text-on-primary p-6 rounded-[2rem] flex flex-col justify-between aspect-square md:aspect-video relative overflow-hidden group shadow-sm">
            <div className="z-10">
              <span className="text-on-primary/80 text-sm font-bold">累计课程次数</span>
              <div className="text-5xl font-black mt-2 tracking-tighter">{totalCount}<span className="text-lg ml-1 font-bold">次</span></div>
            </div>
            <div className="absolute -right-4 -bottom-4 text-white/10 group-hover:scale-110 transition-transform duration-500">
              <Dumbbell size={120} />
            </div>
          </div>
          <div className="bg-surface-container-highest text-on-surface p-6 rounded-[2rem] flex flex-col justify-between aspect-square md:aspect-video relative overflow-hidden group shadow-sm">
            <div className="z-10">
              <span className="text-on-surface-variant text-sm font-bold">运动总时长</span>
              <div className="text-5xl font-black mt-2 tracking-tighter text-primary">{totalHours.toFixed(1)}<span className="text-lg ml-1 font-bold">小时</span></div>
            </div>
            <div className="absolute -right-4 -bottom-4 text-primary/5 group-hover:scale-110 transition-transform duration-500">
              <Timer size={120} />
            </div>
          </div>
        </section>

        {/* Filter & Header Section */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-on-surface">历史课程记录</h2>
            <div className="relative">
              <select 
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="appearance-none bg-surface-container-low pl-5 pr-10 py-2.5 rounded-full text-on-surface-variant font-bold text-sm border-none outline-none cursor-pointer focus:ring-2 focus:ring-primary/20 hover:bg-surface-container-high transition-colors"
              >
                <option value="all">全部时间</option>
                <option value="year-2024">2024年</option>
                <option value="month-2024-10">2024年10月</option>
                <option value="month-2024-09">2024年09月</option>
                <option value="week-current">本周</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={18} />
            </div>
          </div>
          
          {/* Horizontal Tags */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1 -mx-6 px-6">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${selectedCategory === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
            >全部课程</button>
            <button 
              onClick={() => setSelectedCategory('football')}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${selectedCategory === 'football' ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
            >足球</button>
            <button 
              onClick={() => setSelectedCategory('fitness')}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${selectedCategory === 'fitness' ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
            >体能</button>
            <button 
              onClick={() => setSelectedCategory('swimming')}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap shadow-sm transition-colors ${selectedCategory === 'swimming' ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'}`}
            >游泳</button>
          </div>
        </section>

        {/* Class Records List */}
        <section className="space-y-4">
          {classes.length === 0 ? (
            <div className="text-center py-12 text-on-surface-variant">
              <Dumbbell className="mx-auto mb-4 opacity-20" size={48} />
              <p className="font-medium">该时间段暂无课程记录</p>
            </div>
          ) : (
            classes.map((cls, idx) => {
              const isLeave = cls.status === 'LEAVE';
              return (
              <div 
                key={cls.id || idx}
                className={`${isLeave ? 'bg-surface-container-low/60 opacity-80 border border-outline-variant/20' : 'bg-surface-container-lowest'} p-5 rounded-[2rem] transition-all duration-300 hover:translate-y-[-4px] active:scale-[0.98] shadow-sm`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{backgroundColor: cls.color || '#0a5c15'}}></span>
                      <span className={`text-[10px] font-bold ${isLeave ? 'text-outline' : 'text-primary'} tracking-widest uppercase`}>{cls.course_type || '常规'}</span>
                    </div>
                    <h3 className={`text-lg font-bold ${isLeave ? 'text-on-surface/80' : ''}`}>{cls.title}</h3>
                    <p className="text-on-surface-variant text-sm flex items-center gap-1 font-medium">
                      <Clock size={16} />
                      {(cls.schedule_date || '').replace('-', '年').replace('-', '月') + '日'} {cls.start_time} - {cls.end_time}
                    </p>
                  </div>
                  <span className={`${isLeave ? 'bg-surface-container-highest text-on-surface-variant' : 'bg-secondary-container text-on-secondary-container'} px-3 py-1 rounded-full text-xs font-bold`}>
                    {cls.status === 'COMPLETED' ? '已完成' : cls.status === 'LEAVE' ? '请假' : '已结束'}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-surface-variant/20">
                  <div className="flex items-center gap-3">
                    {cls.coach_avatar ? (
                      <img 
                        className="w-10 h-10 rounded-full object-cover border-2 border-surface-container-high" 
                        alt={cls.coach_name} 
                        src={cls.coach_avatar}
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center border-2 border-surface-container">
                        <User className="text-on-surface-variant" size={20} />
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-[10px] text-on-surface-variant font-bold">指导教练</span>
                      <span className={`text-sm font-bold ${isLeave ? 'text-on-surface/80' : ''}`}>{cls.coach_name}</span>
                    </div>
                  </div>
                  {isLeave ? (
                    <div className="text-xs text-on-surface-variant italic font-medium">不计入总次数</div>
                  ) : (
                    <button className="text-primary hover:bg-primary-container/30 p-2 rounded-full transition-colors">
                      <ChevronRight size={20} />
                    </button>
                  )}
                </div>
              </div>
            )})
          )}
        </section>
      </main>
    </div>
  );
}
