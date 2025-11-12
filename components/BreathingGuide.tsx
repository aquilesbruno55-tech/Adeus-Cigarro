
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const breathingCycle = [
  { text: "Inspire pelo nariz", duration: 4000 },
  { text: "Segure", duration: 4000 },
  { text: "Expire pela boca", duration: 8000 },
];

export default function BreathingGuide() {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    // Fix: Use ReturnType<typeof setTimeout> for browser compatibility instead of NodeJS.Timeout
    let timer: ReturnType<typeof setTimeout>;
    if (isActive) {
      timer = setTimeout(() => {
        setPhase((prevPhase) => (prevPhase + 1) % breathingCycle.length);
      }, breathingCycle[phase].duration);
    }
    return () => clearTimeout(timer);
  }, [isActive, phase]);

  const handleToggle = () => {
    if (!isActive) {
      setPhase(0);
    }
    setIsActive(!isActive);
  };
  
  const currentPhase = breathingCycle[phase];
  const isExhaling = currentPhase.text.includes("Expire");

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 h-[calc(100vh-200px)]">
      <h2 className="text-2xl font-bold mb-4 text-brand-blue-dark dark:text-brand-gray">Respiração 4-4-8</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Use esta técnica para acalmar a mente e reduzir a vontade de fumar.</p>
      
      <div className="relative w-64 h-64 flex items-center justify-center">
        <motion.div
          className="absolute w-full h-full bg-brand-blue/20 dark:bg-dark-primary/20 rounded-full"
          animate={{
            scale: isActive ? (isExhaling ? 1 : 1.2) : 1,
            opacity: isActive ? 1 : 0.5
          }}
          transition={{ duration: currentPhase.duration / 1000, ease: "easeInOut" }}
        />
        <div className="relative w-48 h-48 bg-light-card dark:bg-dark-card rounded-full shadow-lg flex items-center justify-center">
          <span className="text-xl font-semibold text-brand-blue-dark dark:text-dark-text">{isActive ? currentPhase.text : "Toque para Iniciar"}</span>
        </div>
      </div>
      
      <motion.button
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`mt-12 px-8 py-3 rounded-xl font-bold text-white transition-colors duration-300 ${isActive ? 'bg-red-500' : 'bg-brand-green'}`}
      >
        {isActive ? 'Parar' : 'Iniciar'}
      </motion.button>
    </div>
  );
}