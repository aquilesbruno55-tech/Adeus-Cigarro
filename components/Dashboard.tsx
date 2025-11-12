import React, { useState, useEffect } from 'react';
import { UserData } from '../types';
import { motion } from 'framer-motion';
import { BarChart2, CheckSquare, Wind, Shield, HeartPulse } from 'lucide-react';

interface DashboardProps {
  userData: UserData;
  setView: (view: any) => void;
}

const StatCard: React.FC<{ label: string; value: string; color: string }> = ({ label, value, color }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`p-4 rounded-xl shadow-md flex-1 text-center ${color} text-white`}
  >
    <p className="text-sm opacity-90">{label}</p>
    <p className="text-2xl font-bold">{value}</p>
  </motion.div>
);

const ActionButton: React.FC<{ label: string; icon: React.ReactNode; onClick: () => void; }> = ({ label, icon, onClick }) => (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center justify-center p-4 bg-light-card dark:bg-dark-card rounded-xl shadow-md text-center text-light-text dark:text-dark-text"
    >
      {icon}
      <span className="mt-2 text-sm font-semibold">{label}</span>
    </motion.button>
);


export default function Dashboard({ userData, setView }: DashboardProps) {
  const [stats, setStats] = useState({ days: 0, cigarettesAvoided: 0, moneySaved: 0 });

  useEffect(() => {
    const calculateStats = () => {
      const quitDate = new Date(userData.quitDate);
      const now = new Date();
      const diffTime = Math.max(0, now.getTime() - quitDate.getTime());
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      
      const cigarettesAvoided = Math.floor(diffDays * userData.cigarettesPerDay);
      const moneySaved = (cigarettesAvoided / userData.packSize) * userData.pricePerPack;

      setStats({
        days: Math.floor(diffDays),
        cigarettesAvoided,
        moneySaved,
      });
    };

    calculateStats();
    const interval = setInterval(calculateStats, 60000); // Recalculate every minute
    return () => clearInterval(interval);
  }, [userData]);

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 bg-brand-blue-dark dark:bg-dark-card rounded-xl shadow-lg text-white text-center">
        <h2 className="text-lg">Você está sem fumar há</h2>
        <p className="text-5xl font-bold my-2">{stats.days} <span className="text-3xl">dias</span></p>
        <p className="opacity-80">Continue assim! Você é mais forte que o vício.</p>
      </motion.div>

      <div className="flex gap-4">
        <StatCard label="Cigarros evitados" value={stats.cigarettesAvoided.toLocaleString('pt-BR')} color="bg-brand-green" />
        <StatCard label="Dinheiro salvo" value={`R$ ${stats.moneySaved.toFixed(2).replace('.', ',')}`} color="bg-brand-blue" />
      </div>
      
      <div className="grid grid-cols-2 gap-4 pt-4">
        <ActionButton label="Tarefas de Hoje" icon={<CheckSquare className="text-brand-green" size={32}/>} onClick={() => setView('TASKS')} />
        <ActionButton label="Respirar Agora" icon={<Wind className="text-brand-blue" size={32}/>} onClick={() => setView('BREATHING')} />
        <ActionButton label="Controlar Desejo" icon={<Shield className="text-orange-500" size={32}/>} onClick={() => setView('CRAVING')} />
        <ActionButton label="Ver Progresso" icon={<BarChart2 className="text-purple-500" size={32}/>} onClick={() => setView('STATS')} />
        <ActionButton label="Benefícios Saúde" icon={<HeartPulse className="text-red-500" size={32}/>} onClick={() => setView('EDUCATE')} />
      </div>
    </div>
  );
}