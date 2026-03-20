import React, { useState, useEffect } from 'react';
import { adminApi } from '../api';
import { Search, MapPin, UserMinus, Plus, Star } from 'lucide-react';

export function Coaches() {
  const [coaches, setCoaches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newCoach, setNewCoach] = useState({
    name: '', title: '助理教练', experienceYears: 2, 
    specialties: '少儿体适能', rankLevel: 'C级', rating: 5.0
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getCoaches(keyword);
      setCoaches(data);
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
    if (!window.confirm('确定要注销移除该教练吗？相关排课也可能受到影响。')) return;
    try {
      await adminApi.deleteCoach(id);
      loadData();
    } catch (e: any) {
      alert(e.message || '删除失败');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 在实际业务中可能还需要顺带创建对应的 user 账号，此处简化将直接向教练表新增记录（依赖后端逻辑）
      await adminApi.addCoach({
        ...newCoach,
        userId: 0, // Mock for admin created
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
          <h1 className="text-3xl font-black text-on-background">教练管理</h1>
          <p className="text-on-surface-variant mt-1 text-sm bg-surface-container inline-block px-3 py-1 rounded-full">编制内 {coaches.length} 名</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-primary text-on-primary px-5 py-2.5 flex items-center gap-2 rounded-xl font-bold shadow-sm hover:bg-primary-hover active:scale-95 transition-all"
        >
          <Plus size={20} /> 新增教练
        </button>
      </div>

      <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/50 overflow-hidden">
        <div className="p-4 border-b border-outline-variant flex gap-4 bg-surface-container-low/50">
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
            <input 
              type="text" 
              placeholder="按姓名搜索教练..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center text-on-surface-variant font-medium">加载中...</div>
          ) : coaches.length === 0 ? (
            <div className="p-12 text-center text-on-surface-variant font-medium">没有找到匹配的教练。</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/50 border-b border-outline-variant/50">
                  <th className="py-4 pl-6 font-semibold text-sm text-on-surface-variant w-16">#</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">教练资料</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">职级头衔</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">综合评分</th>
                  <th className="py-4 font-semibold text-sm text-on-surface-variant">特长领域</th>
                  <th className="py-4 pr-6 font-semibold text-sm text-on-surface-variant text-right w-24">操作</th>
                </tr>
              </thead>
              <tbody>
                {coaches.map((coach, idx) => (
                  <tr key={coach.id} className="border-b border-outline-variant/50 hover:bg-surface-container-low transition-colors group">
                    <td className="py-4 pl-6 text-on-surface-variant text-sm font-medium">{idx + 1}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <img src={coach.avatar || `https://api.dicebear.com/7.x/notionists/svg?seed=${coach.name}&backgroundColor=d5e8ce`} alt="" className="w-10 h-10 rounded-full border border-outline-variant object-cover" />
                        <div>
                          <p className="font-bold text-on-background">{coach.name}</p>
                          <p className="text-xs text-on-surface-variant flex items-center gap-1 mt-0.5"><MapPin size={12}/> {coach.experience_years || 0}年带教经验</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="bg-primary-container text-on-primary-container text-xs font-bold px-2 py-0.5 rounded border border-on-primary-container/10">
                          {coach.rank_level || 'C级'}
                        </span>
                        <span className="text-sm font-medium">{coach.title}</span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-1 text-sm font-bold">
                        <Star size={16} className="text-[#f59e0b] fill-current" />
                        <span>{coach.rating || '5.0'}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-on-surface-variant">{coach.specialties}</td>
                    <td className="py-4 pr-6 text-right">
                      <button 
                        onClick={() => handleDelete(coach.id)}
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

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest w-full max-w-lg rounded-3xl shadow-2xl border border-outline-variant overflow-hidden">
            <div className="bg-surface-container-low border-b border-outline-variant px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-bold">新建教练档案</h2>
              <button onClick={() => setShowAddModal(false)} className="text-on-surface-variant hover:text-error font-bold p-1">&times;</button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-bold text-on-surface-variant">姓名</label>
                  <input type="text" required value={newCoach.name} onChange={e => setNewCoach({...newCoach, name:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">内部职级</label>
                  <select value={newCoach.rankLevel} onChange={e => setNewCoach({...newCoach, rankLevel:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2">
                    <option value="A级">A级 (专家)</option>
                    <option value="B级">B级 (高级)</option>
                    <option value="C级">C级 (主教练)</option>
                    <option value="实习">实习助教</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">头衔</label>
                  <input type="text" required value={newCoach.title} onChange={e => setNewCoach({...newCoach, title:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">带教经验 (年)</label>
                  <input type="number" required min="0" value={newCoach.experienceYears} onChange={e => setNewCoach({...newCoach, experienceYears:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-bold text-on-surface-variant">初始评分</label>
                  <input type="number" step="0.1" required min="1" max="5" value={newCoach.rating} onChange={e => setNewCoach({...newCoach, rating:Number(e.target.value)})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-sm font-bold text-on-surface-variant">特长描述</label>
                  <input type="text" value={newCoach.specialties} onChange={e => setNewCoach({...newCoach, specialties:e.target.value})} className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2" />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2.5 rounded-xl font-bold bg-surface-container-high text-on-surface hover:bg-surface-variant">取消</button>
                <button type="submit" className="flex-1 px-4 py-2.5 rounded-xl font-bold bg-primary text-on-primary hover:bg-primary-hover">确认添加</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
