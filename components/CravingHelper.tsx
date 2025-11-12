
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CRAVING_EXERCISES } from '../constants';
import { Check, Zap } from 'lucide-react';

interface CravingHelperProps {
  setView: (view: any) => void;
}

export default function CravingHelper({ setView }: CravingHelperProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleResisted = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 text-center">
      <h2 className="text-2xl font-bold text-brand-blue-dark dark:text-brand-gray">Lidando com a Vontade</h2>
      <p className="text-gray-600 dark:text-gray-400">A vontade de fumar é forte, mas dura apenas alguns minutos. Você consegue vencer!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.button
          onClick={handleResisted}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 w-full bg-brand-green text-white font-bold py-4 px-4 rounded-xl shadow-lg"
        >
          <Check size={24}/> Eu resisti!
        </motion.button>
        <motion.button
          onClick={() => setView('BREATHING')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-2 w-full bg-brand-blue text-white font-bold py-4 px-4 rounded-xl shadow-lg"
        >
          <Zap size={24}/> Preciso de ajuda agora!
        </motion.button>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-green-100 dark:bg-green-900 border border-green-300 dark:border-green-700 text-green-800 dark:text-green-200 rounded-xl"
          >
            Parabéns! Cada vitória te deixa mais forte.
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h3 className="text-xl font-bold my-4 text-brand-blue-dark dark:text-brand-gray">Técnicas Rápidas</h3>
        <div className="space-y-3 text-left">
          {CRAVING_EXERCISES.map((exercise, index) => (
            <motion.div
              key={exercise.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-light-card dark:bg-dark-card rounded-xl shadow-md"
            >
              <h4 className="font-semibold text-light-text dark:text-dark-text">{exercise.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{exercise.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
