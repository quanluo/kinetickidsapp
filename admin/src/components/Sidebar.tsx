import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, GraduationCap, CalendarDays, Settings, Dumbbell } from 'lucide-react';
import clsx from 'clsx';

export function Sidebar() {
  const navItems = [
    { name: '工作台', icon: LayoutDashboard, path: '/dashboard' },
    { name: '教练管理', icon: Users, path: '/coaches' },
    { name: '学员管理', icon: GraduationCap, path: '/students' },
    { name: '排课与课程', icon: CalendarDays, path: '/schedules' },
  ];

  return (
    <aside className="w-64 bg-surface-container-low border-r border-outline-variant h-full flex flex-col hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-outline-variant">
        <Dumbbell className="text-primary mr-2" size={24} />
        <span className="text-lg font-black tracking-tight text-on-surface">Kinetic Kids 后台</span>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors',
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              )
            }
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-outline-variant">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-on-surface-variant hover:bg-surface-container-high font-medium transition-colors">
          <Settings size={20} />
          <span>系统设置</span>
        </button>
      </div>
    </aside>
  );
}
