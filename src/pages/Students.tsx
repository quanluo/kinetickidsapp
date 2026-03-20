import { useState, useEffect } from 'react';
import { Search, UserPlus } from 'lucide-react';
import { AddStudentModal } from '../components/AddStudentModal';
import { studentApi, type Student as StudentType } from '../api';

export function Students({ onOpenReport }: { onOpenReport: () => void }) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [students, setStudents] = useState<StudentType[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    loadStudents();
  }, [searchKeyword, activeFilter]);

  const loadStudents = async () => {
    try {
      const statusMap: Record<string, string> = {
        'all': '',
        'active': 'ACTIVE',
        'trial': 'TRIAL',
        'expiring': '',
      };
      let data: StudentType[];
      if (activeFilter === 'expiring') {
        data = await studentApi.listExpiring();
      } else {
        data = await studentApi.list(searchKeyword || undefined, statusMap[activeFilter] || undefined);
      }
      setStudents(data);
    } catch (err) {
      console.warn('后端未连接，保持默认数据');
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Search and Filter Section */}
      <div className="space-y-6 mb-8">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="搜索学员姓名或电话..." 
            className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest rounded-xl border-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-on-surface-variant/50 transition-all duration-300 shadow-sm outline-none" 
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60" size={20} />
        </div>
        
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          <button onClick={() => setActiveFilter('all')} className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap active:scale-95 transition-transform duration-200 ${activeFilter === 'all' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface font-medium'}`}>全部学员</button>
          <button onClick={() => setActiveFilter('active')} className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap active:scale-95 transition-transform duration-200 ${activeFilter === 'active' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface font-medium'}`}>正式学员</button>
          <button onClick={() => setActiveFilter('trial')} className={`px-6 py-2.5 rounded-full font-bold whitespace-nowrap active:scale-95 transition-transform duration-200 ${activeFilter === 'trial' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface font-medium'}`}>体验课学员</button>
          <button onClick={() => setActiveFilter('expiring')} className={`px-6 py-2.5 rounded-full whitespace-nowrap active:scale-95 transition-transform duration-200 border border-error/10 ${activeFilter === 'expiring' ? 'bg-error text-on-error font-bold' : 'bg-error-container/20 text-error font-medium'}`}>即将到期</button>
        </div>
      </div>

      {/* Student Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.length > 0 ? (
          students.map(student => {
            // 根据状态决定徽标颜色和文字
            let badgeClass = 'bg-primary-container text-on-primary-container';
            let badgeText = '正式学员';
            if (student.status === 'TRIAL') {
              badgeClass = 'bg-tertiary-container text-on-tertiary-container';
              badgeText = '体验中';
            } else if (activeFilter === 'expiring' || student.remainingHours <= 3) {
              badgeClass = 'bg-error text-on-error';
              badgeText = `剩余 ${student.remainingHours} 课时`;
            }

            const progress = (student.totalHours / Math.max(student.totalPurchased || 1, 1)) * 100;
            const progressColor = student.status === 'TRIAL' ? 'bg-tertiary' : 'bg-primary';

            return (
              <div key={student.id} className="bg-surface-container-lowest rounded-xl p-6 relative overflow-hidden group transition-all duration-300 hover:translate-y-[-4px] shadow-sm">
                <div className="absolute top-0 right-0 p-3">
                  <span className={`${badgeClass} text-[10px] px-2 py-0.5 rounded-full font-bold`}>{badgeText}</span>
                </div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full bg-surface-container border-2 border-primary-container overflow-hidden">
                    <img src={student.avatar || `https://picsum.photos/seed/${student.id}/100/100`} alt={student.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">{student.name}</h3>
                    <p className="text-sm text-on-surface-variant">{student.age}岁 · {student.level}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-on-surface-variant">{student.status === 'TRIAL' ? '体验进度' : '课程进度'}</span>
                    <span className="text-primary font-bold">{student.totalHours}/{student.totalPurchased} 课时</span>
                  </div>
                  <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div className={`h-full ${progressColor} rounded-full transition-all`} style={{ width: `${Math.min(progress, 100)}%` }}></div>
                  </div>
                </div>
                <div className="mt-6 flex gap-2">
                  <button onClick={onOpenReport} className="flex-1 py-2 rounded-lg bg-surface-container-high text-on-surface text-sm font-bold active:scale-95 transition-all">成长档案</button>
                  {student.status === 'TRIAL' ? (
                    <button className="flex-1 py-2 rounded-lg bg-primary text-on-primary text-sm font-bold active:scale-95 transition-all">转化成交</button>
                  ) : (
                    <button className="flex-1 py-2 rounded-lg bg-secondary text-on-secondary text-sm font-bold active:scale-95 transition-all">预约消课</button>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-on-surface-variant font-medium">没有找到符合条件的学员</p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center active:scale-90 transition-transform duration-300 z-40"
      >
        <UserPlus size={28} />
      </button>

      <AddStudentModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
