
import React from 'react';
import { motion } from 'framer-motion';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DAILY_TASKS_SETS } from '../constants';
import { Task } from '../types';

function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

export default function TaskList() {
  const dayIndex = getDayOfYear() % DAILY_TASKS_SETS.length;
  const todaysTasks = DAILY_TASKS_SETS[dayIndex];
  
  const [completedTasks, setCompletedTasks] = useLocalStorage<Record<string, boolean>>(`completedTasks_${new Date().toISOString().split('T')[0]}`, {});

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const completedCount = Object.values(completedTasks).filter(Boolean).length;
  const progress = (completedCount / todaysTasks.length) * 100;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-brand-blue-dark dark:text-brand-gray">Tarefas de Hoje</h2>
      <p className="text-center text-gray-600 dark:text-gray-400">Complete estas pequenas ações para fortalecer seu compromisso.</p>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
        <motion.div
          className="bg-brand-green h-4 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />
      </div>
      <p className="text-center font-semibold">{completedCount} de {todaysTasks.length} tarefas concluídas</p>
      
      <div className="space-y-3">
        {todaysTasks.map((task: Task, index) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => toggleTask(task.id)}
            className="flex items-center p-4 bg-light-card dark:bg-dark-card rounded-xl shadow-md cursor-pointer"
          >
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${completedTasks[task.id] ? 'bg-brand-green border-brand-green' : 'border-gray-300 dark:border-gray-500'}`}>
              {completedTasks[task.id] && <motion.div initial={{scale:0}} animate={{scale:1}} className="w-3 h-3 bg-white rounded-full"/>}
            </div>
            <span className={`ml-4 flex-1 ${completedTasks[task.id] ? 'line-through text-gray-500 dark:text-gray-400' : 'text-light-text dark:text-dark-text'}`}>
              {task.text}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
