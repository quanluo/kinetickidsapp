import { useState, useRef, useEffect } from 'react';
import { Menu, ChevronLeft, User, Bell, Settings, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function TopBar({ onBack, onLogout }: { onBack?: () => void, onLogout?: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // 获取当前登录用户
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const avatarUrl = user?.avatar || 'https://picsum.photos/seed/avatar/100/100';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#ddffe2]/90 backdrop-blur-md">
      <div className="flex items-center gap-4 relative" ref={menuRef}>
        {onBack ? (
          <button onClick={onBack} className="text-primary p-2 hover:bg-surface-container-high rounded-full transition-colors active:scale-95">
            <ChevronLeft size={24} />
          </button>
        ) : (
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-primary p-2 hover:bg-surface-container-high rounded-full transition-colors active:scale-95"
          >
            <Menu size={24} />
          </button>
        )}

        <AnimatePresence>
          {isMenuOpen && !onBack && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              transition={{ duration: 0.15 }}
              className="absolute top-12 left-0 w-48 bg-surface-container-lowest rounded-2xl shadow-lg border border-primary/10 overflow-hidden z-50"
            >
              <div className="py-2">
                <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-surface-container-low transition-colors text-on-surface text-sm font-medium">
                  <User size={18} className="text-primary" />
                  个人中心
                </button>
                <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-surface-container-low transition-colors text-on-surface text-sm font-medium">
                  <Bell size={18} className="text-primary" />
                  消息通知
                </button>
                <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-surface-container-low transition-colors text-on-surface text-sm font-medium">
                  <Settings size={18} className="text-primary" />
                  系统设置
                </button>
                <div className="h-px bg-surface-container my-1"></div>
                <button 
                  onClick={() => {
                    if (onLogout) onLogout();
                  }}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-error-container/50 transition-colors text-error text-sm font-medium"
                >
                  <LogOut size={18} />
                  退出登录
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <h1 className="font-bold text-2xl tracking-tight text-primary">少儿体适能管理</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center border-2 border-primary overflow-hidden">
          <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-b from-surface-container-high to-transparent h-px"></div>
    </header>
  );
}
