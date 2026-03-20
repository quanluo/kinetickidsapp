import React, { useState, useEffect } from 'react';
import { adminApi } from '../api';
import { Calendar, Users, Trash2, Plus, Clock, MapPin } from 'lucide-react';

export function Schedules() {
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [schedules, setSchedules] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  
  // Modals state
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [showEnrollment, setShowEnrollment] = useState<{ id: number; title: string } | null>(null);

  const [newSchedule, setNewSchedule] = useState({
    courseId: 1, coachId: 1, scheduleDate: selectedDate,
    startTime: '10:00:00', endTime: '11:30:00', enrolledCount: 0
  });

  const [enrollStudentId, setEnrollStudentId] = useState('');
  const [enrollStudents, setEnrollStudents] = useState<any[]>([]); // mock cache for available students

  const loadSchedules = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getScheduleByDate(selectedDate);
      setSchedules(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSchedules();
  }, [selectedDate]);

  useEffect(() => {
    // load simple student list for select dropdown
    adminApi.getStudents().then(setEnrollStudents).catch(console.error);
  }, []);

  const handleAddSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.addSchedule(newSchedule);
      setShowAddSchedule(false);
      loadSchedules();
    } catch (e: any) {
      alert(e.message || '新增排课失败');
    }
  };

  const handleDeleteSchedule = async (id: number) => {
    if (!window.confirm('删除排课将清空该节课所有点名记录，确认继续吗？')) return;
    try {
      await adminApi.deleteSchedule(id);
      loadSchedules();
    } catch (e: any) {
      alert(e.message || '删除出错了');
    }
  };

  const handleEnrollStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showEnrollment || !enrollStudentId) return;
    try {
      await adminApi.enrollStudent(showEnrollment.id, Number(enrollStudentId));
      alert('报名成功');
      loadSchedules(); // fetch updated enrolled count
      setShowEnrollment(null);
    } catch (e: any) {
      alert(e.message || '报名操作失败');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-on-background">排课与资源调度</h1>
        </div>
        <div className="flex gap-3">
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setNewSchedule(prev => ({...prev, scheduleDate: e.target.value}));
            }}
            className="bg-surface-container-low border border-outline-variant rounded-xl px-4 py-2 font-bold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button 
            onClick={() => setShowAddSchedule(true)}
            className="bg-primary text-on-primary px-5 py-2.5 flex items-center gap-2 rounded-xl font-bold shadow-sm hover:bg-primary-hover active:scale-95 transition-all"
          >
            <Plus size={20} /> 新建排班
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {loading ? (
          <div className="col-span-full p-12 text-center text-on-surface-variant font-medium bg-surface-container-lowest rounded-2xl border border-outline-variant">努力加载排表信息中...</div>
        ) : schedules.length === 0 ? (
          <div className="col-span-full p-12 text-center text-on-surface-variant font-medium bg-surface-container-lowest rounded-2xl border border-outline-variant flex flex-col items-center justify-center gap-3">
            <Calendar size={48} className="opacity-20" />
            <p>这一天没有任何带教任务被安排。</p>
          </div>
        ) : (
          schedules.map(schedule => (
            <div key={schedule.id} className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
              <div className="absolute left-0 top-0 bottom-0 w-2" style={{ backgroundColor: schedule.color || '#0a5c15' }}></div>
              <div className="pl-2 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-black text-on-background">{schedule.title}</h3>
                    <p className="text-sm font-bold mt-1" style={{ color: schedule.color }}>{schedule.course_type || '常规'} - {schedule.category || '综合'}</p>
                  </div>
                  <button 
                    onClick={() => handleDeleteSchedule(schedule.id)}
                    className="text-on-surface-variant hover:text-error p-1 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm font-medium text-on-surface-variant">
                  <div className="flex items-center gap-1.5"><Clock size={16}/> {schedule.start_time.substring(0,5)} - {schedule.end_time.substring(0,5)}</div>
                  <div className="flex items-center gap-1.5"><MapPin size={16}/> {schedule.location}</div>
                  <div className="flex items-center gap-1.5"><Users size={16}/> 主带: {schedule.coach_name}</div>
                  <div className="flex items-center gap-1.5">
                    <span className="bg-surface-container-high px-2 py-0.5 rounded text-on-surface">报名: {schedule.enrolled_count}/{schedule.capacity}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-2">
                  <button 
                    onClick={() => setShowEnrollment({ id: schedule.id, title: schedule.title })}
                    className="bg-secondary-container text-on-secondary-container px-4 py-2 font-bold text-sm rounded-lg hover:bg-secondary hover:text-on-secondary transition-colors"
                  >
                    调配名单 (增加学员报名)
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Schedule Modal */}
      {showAddSchedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl shadow-2xl border border-outline-variant overflow-hidden">
            <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">新增排课</h2>
              <button onClick={() => setShowAddSchedule(false)} className="text-on-surface-variant hover:text-error font-bold p-1">&times;</button>
            </div>
            <form onSubmit={handleAddSchedule} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-on-surface-variant">目标日期</label>
                <input type="date" required value={newSchedule.scheduleDate} onChange={e => setNewSchedule({...newSchedule, scheduleDate:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">起始时间</label>
                  <input type="time" required value={newSchedule.startTime} onChange={e => setNewSchedule({...newSchedule, startTime:e.target.value+':00'})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">结束时间</label>
                  <input type="time" required value={newSchedule.endTime} onChange={e => setNewSchedule({...newSchedule, endTime:e.target.value+':00'})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-on-surface-variant">分配课程模板 ID (Course ID)</label>
                <input type="number" required min="1" value={newSchedule.courseId} onChange={e => setNewSchedule({...newSchedule, courseId:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold text-on-surface-variant">主教练 ID (Coach ID)</label>
                <input type="number" required min="1" value={newSchedule.coachId} onChange={e => setNewSchedule({...newSchedule, coachId:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddSchedule(false)} className="flex-1 px-4 py-2 rounded-xl font-bold bg-surface-container-high text-on-surface">取消</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-xl font-bold bg-primary text-on-primary">确认排期</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Enrollment Modal */}
      {showEnrollment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl shadow-2xl border border-outline-variant overflow-hidden">
            <div className="bg-primary border-b border-primary-hover px-6 py-4 flex justify-between items-center text-on-primary">
              <h2 className="text-xl font-bold">往 {showEnrollment.title} 拉入学员</h2>
              <button onClick={() => setShowEnrollment(null)} className="opacity-80 hover:opacity-100 font-bold p-1">&times;</button>
            </div>
            <form onSubmit={handleEnrollStudent} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold text-on-surface-variant">选择要添加的学员</label>
                <select 
                  required 
                  value={enrollStudentId} 
                  onChange={e => setEnrollStudentId(e.target.value)} 
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 font-medium focus:ring-2 focus:ring-primary focus:outline-none"
                >
                  <option value="" disabled>--- 点击选择学员 ---</option>
                  {enrollStudents.map(st => (
                    <option key={st.id} value={st.id}>{st.name} (等级: {st.level}, 剩余: {st.remaining_hours})</option>
                  ))}
                </select>
                <p className="text-xs text-on-surface-variant mt-2 font-medium">如果学员已扣课或在该点名本中存在记录，强行拉入可能会导致业务警告。</p>
              </div>
              
              <div className="pt-6 flex gap-3">
                <button type="button" onClick={() => setShowEnrollment(null)} className="flex-1 px-4 py-3 rounded-xl font-bold bg-surface-container-high text-on-surface">暂不处理</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl font-bold bg-primary text-on-primary">立即锁定名额</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
