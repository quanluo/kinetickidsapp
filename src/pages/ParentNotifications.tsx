import React, { useEffect, useState } from 'react';
import { parentApi } from '../api';

export function ParentNotifications({ onBack }: { onBack?: () => void }) {
  const [settings, setSettings] = useState({
    course: true,
    health: true,
    renewal: true,
    marketing: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [notifications, setNotifications] = useState<any[]>([]);
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const userId = user?.userId;

  useEffect(() => {
    if (userId) {
      parentApi.getNotifications(userId).then(setNotifications).catch(console.error);
    }
  }, [userId]);

  return (
    <div className="min-h-screen bg-background text-on-background antialiased pb-32">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-background dark:bg-emerald-950 flex items-center justify-between px-6 h-16">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="hover:bg-surface-container-high/50 transition-colors active:scale-95 duration-200 p-2 rounded-full flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>arrow_back</span>
            </button>
          )}
          <h1 className="font-bold text-2xl tracking-tight text-primary">消息通知</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="hover:bg-surface-container-high/50 transition-colors active:scale-95 duration-200 p-2 rounded-full">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>settings_suggest</span>
          </button>
        </div>
      </header>

      <main className="px-6 pt-8 space-y-8 max-w-2xl mx-auto relative">
        {/* Hero Section / Editorial Header */}
        <section className="space-y-2 relative">
          <h2 className="text-[3.5rem] font-black leading-none text-primary opacity-10 select-none absolute -left-4 -top-4 -z-10">NOTIFICATIONS</h2>
          <p className="text-on-surface-variant text-sm font-medium tracking-widest uppercase">Preferences</p>
          <h3 className="text-2xl font-bold text-on-surface">定制您的通知体验</h3>
          <p className="text-on-surface-variant text-base">Kinetic Kids 确保您不会错过孩子成长中的每一个关键时刻。</p>
        </section>

        {/* Notification Categories Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Course Reminders */}
          <NotificationCard 
            icon="event_upcoming" 
            title="课程提醒" 
            description="上课前的温馨提示" 
            checked={settings.course}
            onChange={() => toggleSetting('course')}
            bgColor="bg-primary-container"
            iconColor="text-on-primary-container"
          />
          
          {/* Health Report Updates */}
          <NotificationCard 
            icon="monitor_heart" 
            title="健康报告更新" 
            description="身体机能与成长同步" 
            checked={settings.health}
            onChange={() => toggleSetting('health')}
            bgColor="bg-secondary-container"
            iconColor="text-on-secondary-container"
          />

          {/* Renewal Notifications */}
          <NotificationCard 
            icon="account_balance_wallet" 
            title="续费通知" 
            description="余额不足时及时提醒" 
            checked={settings.renewal}
            onChange={() => toggleSetting('renewal')}
            bgColor="bg-tertiary-container/20"
            iconColor="text-tertiary"
          />

          {/* Marketing Activities */}
          <NotificationCard 
            icon="campaign" 
            title="营销活动" 
            description="最新优惠与精选活动" 
            checked={settings.marketing}
            onChange={() => toggleSetting('marketing')}
            bgColor="bg-surface-container-lowest"
            iconColor="text-primary"
          />
        </div>

        {/* 最新通知 */}
        <section className="space-y-4">
          <h5 className="text-sm font-bold text-on-surface px-1">最新通知</h5>
          <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm flex flex-col divide-y divide-surface-container">
            {notifications.length === 0 ? <div className="p-4 text-center text-sm text-on-surface-variant">暂无新通知</div> : notifications.map(n => (
              <div key={n.id} className="p-4 flex gap-3 items-start hover:bg-surface-container-low transition-colors cursor-pointer">
                <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{backgroundColor: n.is_read ? 'transparent' : '#ff0000'}}></div>
                <div className="flex flex-col min-w-0">
                  <div className="text-sm font-bold text-on-surface break-words">{n.title}</div>
                  <div className="text-xs text-on-surface-variant mt-1 line-clamp-2">{n.content}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Advanced Settings / More Depth */}
        <section className="space-y-4">
          <h5 className="text-sm font-bold text-on-surface px-1">通知渠道设置</h5>
          <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm">
            <ChannelItem icon="notifications_active" title="Push 推送通知" />
            <ChannelItem icon="mail" title="邮件通知" />
            <ChannelItem icon="sms" title="短信提醒" subtitle="仅限课程提醒" />
          </div>
        </section>

        {/* Help Card */}
        <div className="relative bg-primary overflow-hidden rounded-xl p-8 text-on-primary shadow-lg">
          <div className="relative z-10">
            <h4 className="text-xl font-bold mb-2">遇到问题？</h4>
            <p className="text-on-primary/80 text-sm mb-4">如果您没有收到任何推送，请检查系统设置中的权限申请。</p>
            <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-bold text-sm active:scale-95 duration-200 hover:bg-on-primary-container hover:text-primary-container transition-colors">
              去设置
            </button>
          </div>
          {/* Decorative circles */}
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-on-primary/10 rounded-full"></div>
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-on-primary/10 rounded-full"></div>
        </div>
      </main>
    </div>
  );
}

function NotificationCard({ icon, title, description, checked, onChange, bgColor, iconColor }: {
  icon: string;
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
  bgColor: string;
  iconColor: string;
}) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between min-h-[160px] active:scale-[0.98] transition-transform shadow-sm">
      <div className="flex justify-between items-start">
        <div className={`p-3 ${bgColor} rounded-lg`}>
          <span className={`material-symbols-outlined ${iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input 
            type="checkbox" 
            className="sr-only peer" 
            checked={checked}
            onChange={onChange}
          />
          <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
        </label>
      </div>
      <div className="mt-4">
        <h4 className="text-lg font-bold text-on-surface">{title}</h4>
        <p className="text-xs text-on-surface-variant">{description}</p>
      </div>
    </div>
  );
}

function ChannelItem({ icon, title, subtitle }: { icon: string, title: string, subtitle?: string }) {
  return (
    <div className="flex items-center justify-between p-4 hover:bg-surface-container transition-colors border-b border-surface-container last:border-0 cursor-pointer group">
      <div className="flex items-center gap-4">
        <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors">{icon}</span>
        <span className="font-medium text-on-surface">{title}</span>
      </div>
      <div className="flex items-center gap-2">
        {subtitle && <span className="text-xs text-outline-variant font-medium">{subtitle}</span>}
        <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
      </div>
    </div>
  );
}
