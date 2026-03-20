import React, { useState, useEffect } from 'react';
import { adminApi } from '../api';
import { Search, Trophy, UserMinus, Plus } from 'lucide-react';

export function Students() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New student form state
  const [newStudent, setNewStudent] = useState({ name: '', age: 8, gender: 'MALE', level: 'BEGINNER', totalHours: 10, parentUserId: 1 });

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getStudents(keyword);
      setStudents(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [keyword]);

  const handleDelete = async (id: number) => {
    if (!window.confirm('确定要删除此学员吗？此操作无法撤销。')) return;
    try {
      await adminApi.deleteStudent(id);
      loadData();
    } catch (e: any) {
      alert(e.message || '删除失败');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminApi.addStudent({
        ...newStudent,
        remainingHours: newStudent.totalHours,
        status: 'ACTIVE'
      });
      setShowAddModal(false);
      loadData();
    } catch (e: any) {
      alert(e.message || '新增失败');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-on-background">学员管理</h1>
          <p className="text-on-surface-variant mt-1 text-sm bg-surface-container inline-block px-3 py-1 rounded-full">{students.length} 名学员</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-on-primary px-5 py-2.5 flex items-center gap-2 rounded-xl font-bold shadow-sm hover:bg-primary-hover active:scale-95 transition-all"
        >
          <Plus size={20} /> 新增学员
        </button>
      </div>

      <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/50 overflow-hidden">
        <div className="p-4 border-b border-outline-variant flex gap-4 bg-surface-container-low/50">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              type="text" 
              placeholder="按姓名搜索学员..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center text-on-surface-variant font-medium">加载中...</div>
          ) : students.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant font-medium">没有找到匹配的学员。</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50 border-b border-outline-variant/50">
                  <th className="py-4 pl-6 font-semibold text-sm text-on-surface-variant w-16">#</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">学员</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">等级</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">剩余总课时</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant text-center w-40">成长档案</th>
                  <th className="py-4 pr-6 font-semibold text-sm text-on-surface-variant text-right w-24">操作</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, idx) => (
                  <tr key={student.id} className="border-b border-outline-variant/50 hover:bg-surface-container-low transition-colors group">
                    <td className="py-4 pl-6 text-on-surface-variant text-sm font-medium">{idx + 1}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img src={student.avatar || `https://api.dicebear.com/7.x/notionists/svg?seed=${student.name}&backgroundColor=d5e8ce`} alt="" className="w-10 h-10 rounded-full border border-outline-variant object-cover" />
                        <div>
                          <p className="font-bold text-on-background">{student.name}</p>
                          <p className="text-xs text-on-surface-variant mt-0.5">{student.age}岁 · {student.gender === 'MALE' ? '男' : '女'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2.5 py-1 rounded-md border border-on-secondary-container/10">
                        {student.level}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-surface-container-highest rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full ${student.remaining_hours < 5 ? 'bg-error' : 'bg-primary'}`} 
                            style={{ width: `${Math.min((student.remaining_hours / Math.max(student.total_hours, 1)) * 100, 100)}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-bold w-12">{student.remaining_hours}/{student.total_hours}</span>
                      </div>
                    </td>
                    <td className="py-4 text-center">
                      <button className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary-container px-3 py-1.5 rounded-full hover:bg-primary hover:text-on-primary transition-colors">
                        <Trophy size={14} /> 档案库
                      </button>
                    </td>
                    <td className="py-4 pr-6 text-right">
                      <button 
                        onClick={() => handleDelete(student.id)}
                        className="text-on-surface-variant hover:text-error hover:bg-error-container p-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="注销移除"
                      >
                        <UserMinus size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-3xl shadow-2xl border border-outline-variant overflow-hidden">
            <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">录入新学员</h2>
              <button onClick={() => setShowAddModal(false)} className="text-on-surface-variant hover:text-error font-bold p-1">&times;</button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">姓名</label>
                  <input type="text" required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">年龄</label>
                  <input type="number" required min="3" max="18" value={newStudent.age} onChange={e => setNewStudent({...newStudent, age:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">性别</label>
                  <select value={newStudent.gender} onChange={e => setNewStudent({...newStudent, gender:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2">
                    <option value="MALE">男</option>
                    <option value="FEMALE">女</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">初始评级</label>
                  <select value={newStudent.level} onChange={e => setNewStudent({...newStudent, level:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2">
                    <option value="BEGINNER">BEGINNER</option>
                    <option value="INTERMEDIATE">INTERMEDIATE</option>
                    <option value="ADVANCED">ADVANCED</option>
                  </select>
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-bold text-on-surface-variant">充值课时</label>
                  <input type="number" required min="1" value={newStudent.totalHours} onChange={e => setNewStudent({...newStudent, totalHours:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2.5 rounded-xl font-bold bg-surface-container-high text-on-surface hover:bg-surface-variant">取消</button>
                <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl font-bold bg-primary text-on-primary hover:bg-primary-hover">确认建档</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
