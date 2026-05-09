import { Menu, Search, Bell, Sun, Moon, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function TopNavbar({ onMenuClick }) {
  const { theme, toggleTheme, currentUser, toggleRole } = useApp();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="h-16 glass-panel z-10 sticky top-0 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 rounded-md text-secondary hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Menu size={20} />
        </button>
        
        <div className="hidden sm:flex items-center relative">
          <Search size={18} className="absolute left-3 text-secondary" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-slate-800 border-transparent rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 w-64 text-primary"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Toggle Theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <button 
          onClick={toggleRole}
          className="p-2 rounded-full text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
          title="Toggle Role (For Testing)"
        >
          <Shield size={20} />
          <span className="hidden md:inline text-sm font-medium">{currentUser.role}</span>
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-full text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors relative"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-gray-900"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden z-50">
              <div className="p-3 border-b border-gray-200 dark:border-slate-700">
                <h3 className="font-semibold text-sm text-primary">Notifications</h3>
              </div>
              <div className="p-3 text-sm text-secondary">
                <p>System updated successfully.</p>
                <p className="mt-1 text-xs text-purple-500">Just now</p>
              </div>
            </div>
          )}
        </div>

        <div 
          onClick={() => navigate('/settings')}
          className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-medium cursor-pointer ring-2 ring-transparent hover:ring-purple-300 transition-all" 
          title={`${currentUser.name} - Go to Settings`}
        >
          {currentUser.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}

