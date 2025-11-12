
import React, { useState, useEffect, useMemo } from 'react';
import { Home, BarChart2, CheckSquare, Wind, Shield, HeartPulse, Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Stats from './components/Stats';
import TaskList from './components/TaskList';
import BreathingGuide from './components/BreathingGuide';
import CravingHelper from './components/CravingHelper';
import Educate from './components/Educate';
import { useLocalStorage } from './hooks/useLocalStorage';
import { UserData } from './types';

type View = 'DASHBOARD' | 'STATS' | 'TASKS' | 'BREATHING' | 'CRAVING' | 'EDUCATE';

export default function App() {
  const [userData, setUserData] = useLocalStorage<UserData | null>('userData', null);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light');
  const [view, setView] = useState<View>('DASHBOARD');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('bg-dark-bg');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('bg-dark-bg');
      document.body.classList.add('bg-light-bg');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const navItems = useMemo(() => [
    { id: 'DASHBOARD', label: 'Início', icon: Home },
    { id: 'STATS', label: 'Progresso', icon: BarChart2 },
    { id: 'TASKS', label: 'Tarefas', icon: CheckSquare },
    { id: 'BREATHING', label: 'Respirar', icon: Wind },
    { id: 'CRAVING', label: 'Desejo', icon: Shield },
    { id: 'EDUCATE', label: 'Saúde', icon: HeartPulse }
  ], []);

  if (!userData) {
    return <Onboarding onComplete={setUserData} />;
  }

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard userData={userData} setView={setView} />;
      case 'STATS':
        return <Stats userData={userData} />;
      case 'TASKS':
        return <TaskList />;
      case 'BREATHING':
        return <BreathingGuide />;
      case 'CRAVING':
        return <CravingHelper setView={setView} />;
      case 'EDUCATE':
        return <Educate />;
      default:
        return <Dashboard userData={userData} setView={setView} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans text-light-text dark:text-dark-text ${theme === 'light' ? 'bg-light-bg' : 'bg-dark-bg'}`}>
      <div className="container mx-auto max-w-lg p-4 pb-24 relative">
        <header className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-brand-blue-dark dark:text-brand-gray">Quit Smoke</h1>
          <button onClick={toggleTheme} className="p-2 rounded-full bg-light-card dark:bg-dark-card shadow-sm">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 bg-light-card dark:bg-dark-card shadow-[0_-2px_5px_rgba(0,0,0,0.1)] dark:shadow-[0_-2px_5px_rgba(0,0,0,0.3)]">
        <nav className="flex justify-around max-w-lg mx-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={`flex flex-col items-center justify-center p-2 w-full text-xs transition-colors duration-200 ${view === item.id ? 'text-light-primary dark:text-dark-primary' : 'text-gray-500 dark:text-gray-400 hover:text-light-primary dark:hover:text-dark-primary'}`}
            >
              <item.icon size={24} strokeWidth={view === item.id ? 2.5 : 2} />
              <span className="mt-1">{item.label}</span>
            </button>
          ))}
        </nav>
      </footer>
    </div>
  );
}
