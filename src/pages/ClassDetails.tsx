import { useState, useEffect } from 'react';
import { Dumbbell, User, MapPin, Check, X, Clock, CheckCircle2, Users } from 'lucide-react';
import { attendanceApi, type AttendanceItem } from '../api';

export function ClassDetails({ data }: { data?: any }) {
  // Format the date from YYYY-MM-DD to MM月DD日
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const [, month, day] = dateStr.split('-');
    return `${parseInt(month)}月${parseInt(day)}日`;
  };

  const displayDate = data?.date ? formatDate(data.date) : '今日';

  const [students, setStudents] = useState<AttendanceItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data?.id) {
      loadStudents();
    }
  }, [data]);

  const loadStudents = async () => {
    try {
      const list = await attendanceApi.getList(data.id);
      setStudents(list);
    } catch(err) {
      console.error(err);
    }
  };

  const handleCheckIn = async (attendanceId: number, status: string) => {
    try {
      await attendanceApi.checkIn(attendanceId, status);
      await loadStudents(); // refresh
    } catch(err: any) {
      alert(err.message || '操作失败');
    }
  };

  const handleDeduct = async () => {
    if (!confirm('确认要扣除本节课所有已签到学员的预购课时吗？（仅处理未扣费的学员）')) return;
    setLoading(true);
    try {
      const res = await attendanceApi.deduct(data.id);
      alert(`消课成功！共扣除 ${res.deductedCount} 名学员的课时。`);
      await loadStudents();
    } catch(err: any) {
      alert(err.message || '操作失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section 
        className="relative overflow-hidden rounded-xl p-8 text-white shadow-lg"
        style={{ backgroundColor: data?.color || '#0a5c15' }}
      >
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Dumbbell size={120} />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {displayDate}
            </span>
            <span className="text-white/90 text-sm font-medium">{data ? `${data.start_time?.substring(0,5)} - ${data.end_time?.substring(0,5)}` : '10:00 - 11:30'}</span>
          </div>
          <h2 className="text-4xl font-black tracking-tight leading-tight">
            {data?.title || '晨间灵敏度专项训练'}
          </h2>
          <div className="flex items-center gap-6 pt-2">
            <div className="flex items-center gap-2">
              <User size={20} />
              <span className="text-lg font-medium">教练：{data?.coach_name?.split(' ')[0] || '张大伟'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span className="text-lg font-medium">{data?.location || 'A区 训练室'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Tracking */}
      <section className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="text-sm font-bold text-on-surface-variant mb-1">报名人数</h3>
            <p className="text-3xl font-black" style={{ color: data?.color || '#0a5c15' }}>
              {data?.enrolled_count || students.length} <span className="text-lg font-medium text-on-surface-variant">/ {data?.capacity || 16} 名学员</span>
            </p>
          </div>
        </div>
        <div className="w-full bg-surface-container h-4 rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500" 
            style={{ 
              width: `${(data?.enrolled_count || students.length) / (data?.capacity || 1) * 100}%`,
              backgroundColor: data?.color || '#0a5c15'
            }}
          ></div>
        </div>
      </section>

      {/* Enrollment Roster */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-on-surface flex items-center gap-2">
            <Users className="text-primary" size={24} />
            学员名单
          </h3>
          <button className="text-primary font-medium flex items-center gap-1 hover:underline">
            排序
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {students.map(item => (
            <div key={item.id} className={`bg-surface-container-lowest p-5 rounded-xl flex items-center justify-between group transition-all hover:shadow-md ${item.status === 'ABSENT' || item.status === 'LEAVE' ? 'opacity-60' : ''}`}>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-full bg-surface-container flex items-center justify-center relative ${item.status === 'ABSENT' || item.status === 'LEAVE' ? 'grayscale' : ''}`}>
                  <img src={item.student_avatar || `https://picsum.photos/seed/${item.student_id}/100/100`} alt="Student" className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
                  {item.status === 'CHECKED_IN' && (
                    <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full scale-75">
                      <Check size={16} strokeWidth={3} />
                    </div>
                  )}
                  {item.status === 'LATE' && (
                    <div className="absolute -bottom-1 -right-1 bg-tertiary text-white p-1 rounded-full scale-75">
                      <Clock size={16} strokeWidth={3} />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-on-surface text-lg">{item.student_name}</h4>
                  <p className={`text-xs ${item.status === 'LATE' ? 'text-tertiary' : 'text-on-surface-variant'}`}>
                    {item.status === 'LATE' ? `迟到 ${item.late_minutes || 0} 分钟` : `剩余 ${item.remaining_hours} 课时`}
                    {item.deducted === 1 && <span className="text-primary font-bold ml-1">(已扣课)</span>}
                  </p>
                </div>
              </div>

              {/* Status Actions */}
              {item.deducted === 1 ? (
                <span className="px-4 py-2 rounded-full text-sm font-bold bg-secondary-container text-on-secondary-container">已消课</span>
              ) : (
                <div className="flex flex-col items-end gap-2">
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleCheckIn(item.id, 'CHECKED_IN')} 
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${item.status === 'CHECKED_IN' ? 'bg-primary text-on-primary' : 'bg-surface-container hover:bg-primary-container text-on-surface'}`} 
                      title="签到"
                    >
                      <Check size={20} />
                    </button>
                    <button 
                      onClick={() => handleCheckIn(item.id, 'LATE')} 
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${item.status === 'LATE' ? 'bg-tertiary text-on-tertiary' : 'bg-surface-container hover:bg-tertiary-container text-on-surface'}`} 
                      title="迟到记过"
                    >
                      <Clock size={20} />
                    </button>
                    <button 
                      onClick={() => handleCheckIn(item.id, 'ABSENT')} 
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${item.status === 'ABSENT' ? 'bg-error text-on-error' : 'bg-surface-container hover:bg-error-container text-on-surface'}`} 
                      title="标记旷课"
                    >
                      <X size={20} />
                    </button>
                  </div>
                  {item.status !== 'ENROLLED' && (
                    <span className="text-[10px] text-on-surface-variant font-medium pr-1">点击图标修改状态</span>
                  )}
                </div>
              )}
            </div>
          ))}
          
          {students.length === 0 && (
            <div className="col-span-full py-8 text-center text-on-surface-variant">
              该课程暂无学员报名记录
            </div>
          )}
        </div>
      </section>

      {/* Final Action Area */}
      <section className="py-8">
        <button onClick={handleDeduct} disabled={loading} className="w-full bg-primary py-6 rounded-xl text-on-primary font-black text-xl shadow-lg hover:bg-primary-dim transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50">
          <CheckCircle2 size={28} />
          {loading ? '处理中...' : '确认并消课 (Deduct)'}
        </button>
        <p className="text-center text-sm text-on-surface-variant mt-4">确认后将自动扣除参与学员的相应课时</p>
      </section>
    </div>
  );
}
