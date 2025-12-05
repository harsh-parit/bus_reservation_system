import React, { useState, useEffect } from 'react';
import { BusFront, User as UserIcon, Menu, Moon, Sun, LogOut } from 'lucide-react';
import { User } from '../types';

export const Layout: React.FC<{ 
  children: React.ReactNode; 
  reset: () => void; 
  user: User | null; 
  onLogout: () => void;
  onSignIn: () => void;
}> = ({ children, reset, user, onLogout, onSignIn }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Initialize theme based on localStorage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center cursor-pointer" onClick={reset}>
              <div className="bg-indigo-600 p-2 rounded-lg mr-3 shadow-lg shadow-indigo-500/20">
                <BusFront className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
                JusTrip
              </span>
            </div>
            
            <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600 dark:text-slate-300">
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">My Bookings</a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Manage Ticket</a>
              <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Help</a>
            </nav>

            <div className="flex items-center space-x-2 md:space-x-4">
              {/* Theme Toggle */}
              <button 
                onClick={toggleTheme}
                className="p-2 text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                aria-label="Toggle Dark Mode"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              {user ? (
                <div className="hidden md:flex items-center pl-4 border-l border-slate-200 dark:border-slate-700">
                   <div className="text-right mr-3">
                     <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Hello,</p>
                     <p className="text-sm font-bold text-slate-800 dark:text-white leading-none">{user.name}</p>
                   </div>
                   <button onClick={onLogout} className="p-2 text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400 transition-colors" title="Logout">
                     <LogOut className="h-5 w-5" />
                   </button>
                </div>
              ) : (
                <button 
                  onClick={onSignIn}
                  className="hidden md:flex items-center text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                >
                  Sign In
                </button>
              )}

              <button className="md:hidden p-2 text-slate-400 hover:text-slate-600 dark:text-slate-400 dark:hover:text-slate-200">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-slate-900 text-slate-400 py-8 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© {new Date().getFullYear()} JusTrip Bus Reservation. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};