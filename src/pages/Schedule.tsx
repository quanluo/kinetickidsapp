import { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Clock, MapPin, Filter } from 'lucide-react';
import { courseApi, type ScheduleItem } from '../api';

export function Schedule({ onOpenClass }: { onOpenClass?: (data: any) => void }) {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  }); 
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerYear, setPickerYear] = useState(currentMonth.getFullYear());
  const [todaysCourses, setTodaysCourses] = useState<ScheduleItem[]>([]);
  const [courseDates, setCourseDates] = useState<string[]>([]);

  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const coachId = user?.role === 'COACH' ? user?.coachId : undefined;

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const formatDateKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    let firstDay = new Date(year, month, 1).getDay();
    firstDay = firstDay === 0 ? 6 : firstDay - 1; // 0 is Monday, 6 is Sunday

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  }, [currentMonth]);

  const selectedDateKey = formatDateKey(selectedDate);
  
  useEffect(() => {
    const yearMonth = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}`;
    courseApi.getDatesWithCourses(yearMonth, coachId)
      .then(setCourseDates)
      .catch(() => setCourseDates([]));
  }, [currentMonth, coachId]);

  useEffect(() => {
    courseApi.getScheduleByDate(selectedDateKey, coachId)
      .then(setTodaysCourses)
      .catch(() => setTodaysCourses([]));
  }, [selectedDateKey, coachId]);

  return (
    <div className="bg-[#e8fce8] min-h-screen -mx-6 -mt-24 pt-24 px-6 pb-32">
      {/* Calendar Card */}
      <div className="bg-white rounded-[2.5rem] p-6 mb-8 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => {
                setPickerYear(currentMonth.getFullYear());
                setShowDatePicker(!showDatePicker);
              }}
            >
              <h2 className="text-2xl font-bold text-[#0a5c15]">
                {currentMonth.getFullYear()}年 {currentMonth.getMonth() + 1}月
              </h2>
              <ChevronDown size={20} className={`text-[#0a5c15] transition-transform duration-300 ${showDatePicker ? 'rotate-180' : ''}`} />
            </div>

            {showDatePicker && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowDatePicker(false)}></div>
                <div className="absolute top-full left-0 mt-4 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 z-50 w-64">
                  <div className="flex justify-between items-center mb-4">
                    <button onClick={() => setPickerYear(y => y - 1)} className="p-1 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft size={20} /></button>
                    <span className="font-bold text-lg text-gray-800">{pickerYear}年</span>
                    <button onClick={() => setPickerYear(y => y + 1)} className="p-1 hover:bg-gray-100 rounded-full transition-colors"><ChevronRight size={20} /></button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {Array.from({ length: 12 }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setCurrentMonth(new Date(pickerYear, i, 1));
                          setShowDatePicker(false);
                        }}
                        className={`py-2 rounded-xl text-sm font-medium transition-colors ${
                          currentMonth.getFullYear() === pickerYear && currentMonth.getMonth() === i
                            ? 'bg-[#0a5c15] text-white shadow-md'
                            : 'hover:bg-[#e8fce8] text-gray-700'
                        }`}
                      >
                        {i + 1}月
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex gap-4">
            <button onClick={prevMonth} className="text-gray-800 hover:bg-gray-100 p-1 rounded-full transition-colors">
              <ChevronLeft size={24} />
            </button>
            <button onClick={nextMonth} className="text-gray-800 hover:bg-gray-100 p-1 rounded-full transition-colors">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-4 gap-x-1">
          {['一', '二', '三', '四', '五', '六', '日'].map(day => (
            <div key={day} className="text-center text-xs text-gray-400 mb-2">{day}</div>
          ))}
          {calendarDays.map((date, index) => {
            if (!date) return <div key={`empty-${index}`} className="h-12" />;
            
            const dateKey = formatDateKey(date);
            const isSelected = selectedDate.getTime() === date.getTime();
            const hasCourse = courseDates.includes(dateKey);

            return (
              <div key={dateKey} className="flex justify-center relative h-12">
                <div 
                  onClick={() => setSelectedDate(date)}
                  className={`flex flex-col items-center justify-center w-10 h-10 rounded-full cursor-pointer transition-all duration-300 ${
                    isSelected ? 'bg-[#0a5c15] text-white shadow-lg scale-110' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span className={`text-lg font-bold ${isSelected ? 'text-white' : ''}`}>{date.getDate()}</span>
                </div>
                {hasCourse && (
                  <div className={`absolute bottom-0 w-1 h-1 rounded-full ${isSelected ? 'bg-[#0a5c15]' : 'bg-[#0a5c15]/60'}`}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-bold text-[#0a5c15]">今日课程</h3>
          <span className="bg-[#9df3a8] text-[#0a5c15] text-sm font-bold px-3 py-1 rounded-full">{todaysCourses.length} 节</span>
        </div>
        <button className="flex items-center gap-1 text-[#0a5c15] font-medium hover:bg-[#0a5c15]/10 px-3 py-1.5 rounded-full transition-colors">
          筛选 <Filter size={18} />
        </button>
      </div>

      {/* Course Cards */}
      <div className="space-y-4">
        {todaysCourses.length > 0 ? (
          todaysCourses.map(course => (
            <div 
              key={course.id} 
              onClick={() => onOpenClass?.({ ...course, date: selectedDateKey })}
              className="bg-white rounded-[2rem] p-6 relative overflow-hidden shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="absolute left-0 top-0 bottom-0 w-2.5" style={{ backgroundColor: course.color }}></div>
              
              <div className="flex justify-between items-start pl-2">
                <div>
                  <div className="flex items-center gap-1.5 font-bold mb-2" style={{ color: course.color }}>
                    <Clock size={18} />
                    <span className="text-lg">{course.start_time.substring(0, 5)} - {course.end_time.substring(0, 5)}</span>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900">{course.title}</h4>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 mb-1">报名人数</p>
                  <p className="text-xl font-bold" style={{ color: course.color }}>
                    {String(course.enrolled_count).padStart(2, '0')}/{course.capacity}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-end pl-2 mt-2">
                <div className="flex items-center gap-3">
                  <img src={course.coach_avatar || `https://picsum.photos/seed/coach${course.id}/100/100`} alt="Coach" className="w-12 h-12 rounded-full object-cover bg-gray-100 border border-gray-200" referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">主教练</p>
                    <p className="text-base font-bold text-gray-900">{course.coach_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-[#c8f7cc] text-[#0a5c15] px-4 py-2 rounded-full text-sm font-medium">
                  <MapPin size={16} />
                  <span>{course.location}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-white/50 rounded-[2rem] border border-white">
            <p className="text-gray-500 font-medium">今日暂无课程安排</p>
          </div>
        )}
      </div>
    </div>
  );
}
