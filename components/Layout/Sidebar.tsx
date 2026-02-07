
import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAVIGATION } from '../../constants';
import { User } from '../../types';
import { LogOut, Building2 } from 'lucide-react';

interface SidebarProps {
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  return (
    <aside className="hidden md:flex w-64 flex-col bg-slate-900 text-slate-300">
      <div className="flex h-16 items-center px-6 gap-3">
        <Building2 className="h-8 w-8 text-sky-400" />
        <span className="text-xl font-bold text-white tracking-tight">ProprietàCRM</span>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAVIGATION.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive 
                ? 'bg-slate-800 text-white border-l-4 border-sky-400' 
                : 'hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3 px-2 py-3">
          <img 
            src={user.avatar_url || 'https://picsum.photos/40/40'} 
            className="h-9 w-9 rounded-full border border-slate-700" 
            alt="avatar" 
          />
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-white">{user.full_name}</p>
            <p className="truncate text-xs text-slate-500 capitalize">{user.role.replace('_', ' ')}</p>
          </div>
          <button className="text-slate-500 hover:text-white">
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
