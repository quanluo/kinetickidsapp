import { useState, useEffect } from 'react';
import { Star, ChevronRight, UserPlus, ShieldCheck, Search } from 'lucide-react';
import { AddCoachModal } from '../components/AddCoachModal';
import { coachApi, type Coach as CoachType } from '../api';

export function Coaches() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('全部教练');
  const [coaches, setCoaches] = useState<CoachType[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    loadCoaches();
  }, [searchKeyword, activeFilter]);

  const loadCoaches = async () => {
    try {
      const rankMap: Record<string, string> = {
        '全部教练': '',
        '主教练 (Lead Coaches)': '主教练',
        '专项教练': '高级教练',
        '体能助教': '初级教练',
      };
      const data = await coachApi.list(
        searchKeyword || undefined,
        rankMap[activeFilter] || undefined
      );
      setCoaches(data);
    } catch (err) {
      console.warn('后端未连接，保持默认数据');
    }
  };

  const filters = ['全部教练', '主教练 (Lead Coaches)', '专项教练', '体能助教'];

  return (
    <div className="space-y-8 relative pb-20">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-black text-on-surface">教练目录</h2>
          <p className="text-on-surface-variant mt-1">共 8 名在职教练</p>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-on-surface-variant/60" size={20} />
          </div>
          <input 
            type="text" 
            placeholder="搜索教练姓名或技能..." 
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="w-full pl-11 pr-4 py-4 bg-[#acecbb]/50 border-none rounded-full text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full font-bold text-sm transition-colors ${
                activeFilter === filter 
                  ? 'bg-[#006b1b] text-white' 
                  : 'bg-[#acecbb]/50 text-[#006b1b] hover:bg-[#acecbb]/80'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {coaches.length > 0 ? (
          coaches.map(coach => (
            <div key={coach.id} className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4 relative overflow-hidden group hover:translate-y-[-4px] transition-all duration-300">
              {coach.isLead === 1 && (
                <div className="absolute top-0 right-0 bg-primary text-on-primary text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm">主教练</div>
              )}
              <div className="flex items-center gap-4">
                <img src={coach.avatar || `https://picsum.photos/seed/coach${coach.id}/100/100`} alt={coach.name} className={`w-16 h-16 rounded-full object-cover border-2 ${coach.isLead === 1 ? 'border-primary-container' : 'border-surface-container'}`} referrerPolicy="no-referrer" />
                <div>
                  <h3 className="text-xl font-bold text-on-surface flex items-center gap-1">
                    {coach.name} 
                    {coach.isLead === 1 && <ShieldCheck size={16} className="text-primary" />}
                  </h3>
                  <p className="text-sm text-on-surface-variant">{coach.title}</p>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                {coach.specialties ? (
                  coach.specialties.split(',').map((spec, index) => (
                    <span key={index} className="px-2 py-1 bg-surface-container text-xs font-medium rounded-md text-on-surface-variant whitespace-nowrap">{spec.trim()}</span>
                  ))
                ) : (
                  <span className="px-2 py-1 bg-surface-container text-xs font-medium rounded-md text-on-surface-variant">{coach.rankLevel}</span>
                )}
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-surface-container">
                <div className="flex items-center gap-1 text-sm font-bold text-primary">
                  <Star size={16} className="fill-current" /> {coach.rating.toFixed(1)} <span className="text-on-surface-variant font-normal text-xs">({coach.reviewCount}条评价)</span>
                </div>
                <button className="flex items-center gap-1 text-sm font-bold text-primary hover:underline">
                  排课详情 <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center">
            <p className="text-on-surface-variant font-medium">没有找到符合条件的教练</p>
          </div>
        )}
      </div>

      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center active:scale-90 transition-transform duration-300 z-40"
      >
        <UserPlus size={28} />
      </button>

      <AddCoachModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
    </div>
  );
}
