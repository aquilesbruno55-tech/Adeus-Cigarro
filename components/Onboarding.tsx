import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserData } from '../types';

interface OnboardingProps {
  onComplete: (data: UserData) => void;
}

const InputField: React.FC<{ label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder: string; }> = ({ label, value, onChange, type = "number", placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-800 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full p-3 bg-brand-gray border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-blue focus:outline-none text-black placeholder:text-gray-500"
      min="0"
    />
  </div>
);

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [quitDate, setQuitDate] = useState(new Date().toISOString().split('T')[0]);
  const [cigarettesPerDay, setCigarettesPerDay] = useState('');
  const [pricePerPack, setPricePerPack] = useState('');
  const [packSize, setPackSize] = useState('20');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cigarettesPerDay && pricePerPack && packSize && quitDate) {
      onComplete({
        quitDate,
        cigarettesPerDay: parseInt(cigarettesPerDay, 10),
        pricePerPack: parseFloat(pricePerPack),
        packSize: parseInt(packSize, 10),
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-light-bg p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 bg-light-card rounded-xl shadow-lg"
      >
        <h1 className="text-2xl font-bold text-center text-black mb-2">Bem-vindo(a)!</h1>
        <p className="text-center text-gray-800 mb-6">Vamos começar sua jornada para uma vida livre do fumo. Conte-nos um pouco sobre seus hábitos.</p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-800 mb-1">Quando você parou (ou vai parar) de fumar?</label>
            <input
              type="date"
              value={quitDate}
              onChange={(e) => setQuitDate(e.target.value)}
              className="w-full p-3 bg-brand-gray border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-blue focus:outline-none text-black"
            />
          </div>
          <InputField label="Quantos cigarros você fumava por dia?" value={cigarettesPerDay} onChange={e => setCigarettesPerDay(e.target.value)} placeholder="Ex: 15" />
          <InputField label="Qual o preço do maço (R$)?" value={pricePerPack} onChange={e => setPricePerPack(e.target.value)} placeholder="Ex: 8.50" />
          <InputField label="Quantos cigarros vêm no maço?" value={packSize} onChange={e => setPackSize(e.target.value)} placeholder="Ex: 20" />
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!cigarettesPerDay || !pricePerPack || !packSize || !quitDate}
            className="w-full bg-brand-green text-white font-bold py-3 px-4 rounded-xl mt-4 transition-opacity duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Começar Minha Jornada
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}