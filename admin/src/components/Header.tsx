import React from 'react';
import { Bell, Search, UserCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Header() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/login');
  };

  return (
    <header className="bg-surface-container-lowest h-16 border-b border-outline-variant flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex-1 flex justify-start">
        <div className="relative w-96 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
          <input 
            type="text" 
            placeholder="搜索学员、教练、课程..."
            className="w-full bg-surface-container-low border border-outline-variant rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-on-surface"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
        </button>
        <div className="h-6 border-l border-outline-variant mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface">系统管理员</p>
            <p className="text-xs text-on-surface-variant">Admin</p>
          </div>
          <button className="w-9 h-9 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center font-bold">
            <UserCircle size={24} />
          </button>
        </div>
        <button 
          onClick={handleLogout}
          className="p-2 text-on-surface-variant hover:bg-error-container hover:text-on-error-container rounded-full transition-colors ml-2"
          title="退出登录"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
