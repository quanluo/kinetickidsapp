import React from 'react';

interface ParentProfileProps {
  onLogout: () => void;
  onBack?: () => void;
}

export function ParentProfile({ onLogout, onBack }: ParentProfileProps) {
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const parentName = user?.name || '家长';
  const parentAvatar = user?.avatar || 'https://picsum.photos/seed/avatar/100/100';
  const parentPhone = user?.phone || '138****8888';

  return (
    <div className="min-h-screen bg-background text-on-background antialiased pb-32">
      {/* TopAppBar */}
      <header className="bg-background dark:bg-emerald-950 flex items-center justify-between px-6 h-16 w-full sticky top-0 z-50">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="hover:bg-surface-container-high/50 transition-colors active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>arrow_back</span>
            </button>
          )}
          <h1 className="font-bold text-2xl text-primary">个人设置</h1>
        </div>
        <div className="w-10"></div>
      </header>

      <main className="px-6 py-8 max-w-2xl mx-auto space-y-8">
        {/* User Profile Hero Section */}
        <section className="bg-surface-container-lowest rounded-xl p-8 flex flex-col items-center text-center space-y-4 shadow-[0_4px_20px_0_rgba(0,107,27,0.04)]">
          <div className="relative">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary-container">
              <img 
                alt="Parent Profile" 
                className="w-full h-full object-cover" 
                src={parentAvatar}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-on-primary p-1.5 rounded-full border-4 border-surface-container-lowest flex items-center justify-center">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>edit</span>
            </div>
          </div>
          <div>
            <h2 className="text-on-surface font-bold text-2xl">{parentName}</h2>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="bg-secondary-container text-on-secondary-container text-xs px-3 py-1 rounded-full font-medium">Kinetic 家长</span>
              <span className="text-on-surface-variant text-sm opacity-70">{parentPhone}</span>
            </div>
          </div>
        </section>

        {/* Function List - Bento Style Grouping */}
        <div className="grid grid-cols-1 gap-4">
          {/* Family Management */}
          <div className="bg-surface-container rounded-xl overflow-hidden">
            <div className="px-6 py-4 text-xs font-bold text-primary opacity-60 tracking-wider">家庭管理</div>
            <div className="divide-y divide-primary/5">
              <MenuItem icon="family_restroom" title="切换孩子" value="当前：小萌" />
              <MenuItem icon="group_add" title="添加家庭成员" />
            </div>
          </div>

          {/* Notifications & Privacy */}
          <div className="bg-surface-container rounded-xl overflow-hidden">
            <div className="px-6 py-4 text-xs font-bold text-primary opacity-60 tracking-wider">系统与安全</div>
            <div className="divide-y divide-primary/5">
              <MenuItem icon="notifications" title="消息通知" badge="2" />
              <MenuItem icon="lock_person" title="隐私设置" />
            </div>
          </div>

          {/* Support & About */}
          <div className="bg-surface-container rounded-xl overflow-hidden">
            <div className="px-6 py-4 text-xs font-bold text-primary opacity-60 tracking-wider">支持</div>
            <div className="divide-y divide-primary/5">
              <MenuItem icon="contact_support" title="帮助与反馈" />
              <MenuItem icon="info" title="关于 Kinetic Kids" value="v2.4.0" />
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full bg-surface-container-low text-error font-bold py-5 rounded-xl hover:bg-error-container/10 transition-colors active:scale-95 duration-200 flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>logout</span>
          退出登录
        </button>
      </main>
    </div>
  );
}

function MenuItem({ icon, title, value, badge }: { icon: string, title: string, value?: string, badge?: string }) {
  return (
    <button className="w-full px-6 py-5 flex items-center justify-between hover:bg-surface-container-high transition-colors active:scale-[0.98] duration-200">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>{icon}</span>
        <span className="font-medium text-on-surface">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-sm text-on-surface-variant">{value}</span>}
        {badge && <span className="bg-error text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{badge}</span>}
        <span className="material-symbols-outlined text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>chevron_right</span>
      </div>
    </button>
  );
}
