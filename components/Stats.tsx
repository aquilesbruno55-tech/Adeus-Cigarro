import React, { useState, useEffect } from 'react';
import { UserData, Achievement } from '../types';
import { ACHIEVEMENTS } from '../constants';
import { motion } from 'framer-motion';

interface StatsProps {
  userData: UserData;
}

const StatDisplay: React.FC<{ label: string; value: string | number; unit?: string }> = ({ label, value, unit }) => (
    <div className="bg-light-card dark:bg-dark-card p-4 rounded-xl shadow-md text-center">
        <p className="text-lg font-bold text-brand-blue dark:text-dark-primary">{value} <span className="text-sm font-normal text-light-text dark:text-dark-text">{unit}</span></p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
    </div>
);

const AchievementBadge: React.FC<{ achievement: Achievement, unlocked: boolean }> = ({ achievement, unlocked }) => {
    const Icon = achievement.icon;
    return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`flex items-center p-4 rounded-xl shadow-md transition-all duration-300 ${unlocked ? 'bg-light-card dark:bg-dark-card' : 'bg-gray-100 dark:bg-gray-700 opacity-60'}`}
        >
            <div className={`p-3 rounded-full ${unlocked ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-200 dark:bg-gray-600'}`}>
                <Icon size={24} className={unlocked ? 'text-brand-green' : 'text-gray-500'}/>
            </div>
            <div className="ml-4">
                <h3 className={`font-bold ${unlocked ? 'text-light-text dark:text-dark-text' : 'text-gray-600 dark:text-gray-400'}`}>{achievement.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{achievement.description}</p>
            </div>
        </motion.div>
    );
};

export default function Stats({ userData }: StatsProps) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  const [preciseDays, setPreciseDays] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const quitDate = new Date(userData.quitDate);
      const now = new Date();
      let diff = Math.max(0, now.getTime() - quitDate.getTime());

      const preciseDaysValue = diff / (1000 * 60 * 60 * 24);
      setPreciseDays(preciseDaysValue);

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= d * (1000 * 60 * 60 * 24);
      const h = Math.floor(diff / (1000 * 60 * 60));
      diff -= h * (1000 * 60 * 60);
      const m = Math.floor(diff / (1000 * 60));
      diff -= m * (1000 * 60);
      const s = Math.floor(diff / 1000);

      setTime({ d, h, m, s });
    }, 1000);

    return () => clearInterval(interval);
  }, [userData.quitDate]);

  const daysSinceQuit = Math.floor(preciseDays);
  const cigarettesAvoided = Math.floor(preciseDays * userData.cigarettesPerDay);
  const moneySaved = (cigarettesAvoided / userData.packSize) * userData.pricePerPack;
  const lifeRegained = Math.floor(daysSinceQuit * 0.1);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-brand-blue-dark dark:text-brand-gray">Seu Progresso</h2>
      
      <div className="bg-light-card dark:bg-dark-card p-6 rounded-xl shadow-lg text-center">
        <p className="text-gray-600 dark:text-gray-400">Tempo sem fumar</p>
        <div className="text-3xl font-bold text-brand-blue-dark dark:text-white">
          <span>{String(time.d).padStart(2, '0')}d </span>
          <span>{String(time.h).padStart(2, '0')}h </span>
          <span>{String(time.m).padStart(2, '0')}m </span>
          <span>{String(time.s).padStart(2, '0')}s</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatDisplay label="Vida recuperada" value={lifeRegained} unit="dias" />
        <StatDisplay label="Cigarros não fumados" value={cigarettesAvoided.toLocaleString('pt-BR')} />
        <StatDisplay label="Dinheiro economizado" value={`R$ ${moneySaved.toFixed(2).replace('.', ',')}`} />
      </div>

      <div>
        <h3 className="text-xl font-bold mb-4 text-brand-blue-dark dark:text-brand-gray">Conquistas</h3>
        <div className="space-y-3">
          {ACHIEVEMENTS.map(ach => (
            <AchievementBadge key={ach.id} achievement={ach} unlocked={daysSinceQuit >= ach.threshold} />
          ))}
        </div>
      </div>
    </div>
  );
}