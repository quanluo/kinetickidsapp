import React from 'react';

interface ParentBottomNavProps {
  activeTab: string;
  onChange: (tab: string) => void;
}

export function ParentBottomNav({ activeTab, onChange }: ParentBottomNavProps) {
  const tabs = [
    { id: 'home', icon: 'home', label: '首页' },
    { id: 'classes', icon: 'import_contacts', label: '课程' },
    { id: 'growth', icon: 'trending_up', label: '成长' },
    { id: 'profile', icon: 'person', label: '我的' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 dark:bg-emerald-900/80 backdrop-blur-md shadow-[0_-4px_20px_0_rgba(0,107,27,0.06)] rounded-t-[3rem]">
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${
              isActive 
                ? 'bg-[#91f78e] dark:bg-[#006b1b] text-[#006b1b] dark:text-[#91f78e] rounded-full px-6 py-2' 
                : 'text-[#0b361d] dark:text-emerald-100 opacity-60 hover:opacity-100'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' ${isActive ? 1 : 0}, 'wght' 400, 'GRAD' 0, 'opsz' 24` }}>
              {tab.icon}
            </span>
            <span className="text-[0.75rem] font-medium mt-1">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
