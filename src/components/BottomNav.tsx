import { LayoutDashboard, Users, Calendar, Award } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const tabs = [
    { id: 'dashboard', label: '工作台', icon: LayoutDashboard },
    { id: 'students', label: '学员', icon: Users },
    { id: 'schedule', label: '课表', icon: Calendar },
    { id: 'coaches', label: '教练', icon: Award },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 backdrop-blur-md rounded-t-[3rem] shadow-[0_-4px_20px_rgba(0,107,27,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex flex-col items-center justify-center px-5 py-2 transition-all duration-300 ${
              isActive 
                ? 'bg-primary-container text-primary rounded-full scale-110 shadow-sm' 
                : 'text-on-surface-variant/50 hover:text-primary active:scale-90'
            }`}
          >
            <Icon size={24} className="mb-1" strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
