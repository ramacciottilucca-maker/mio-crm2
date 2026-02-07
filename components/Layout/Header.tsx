
import React from 'react';
import { Search, Bell, Plus, Menu } from 'lucide-react';
import { User } from '../../types';

interface HeaderProps {
  user: User;
  onNewLeadClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onNewLeadClick }) => {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
      <div className="flex items-center gap-4 md:gap-0">
        <button className="md:hidden text-slate-500">
          <Menu className="h-6 w-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cerca contatti, proprietà, task..."
            className="h-10 w-80 rounded-full border-slate-200 bg-slate-100 pl-10 pr-4 text-sm focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-1 focus:ring-sky-400 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={onNewLeadClick}
          className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-all shadow-md active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Nuovo Lead
        </button>
        
        <div className="relative">
          <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-500 border-2 border-white"></span>
          </button>
        </div>

        <div className="md:hidden flex items-center gap-2">
           <img 
            src={user.avatar_url || 'https://picsum.photos/40/40'} 
            className="h-8 w-8 rounded-full border" 
            alt="avatar" 
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
