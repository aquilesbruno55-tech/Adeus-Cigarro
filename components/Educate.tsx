
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ARTICLES, DISCLAIMER } from '../constants';
import { Article } from '../types';

const ArticleCard: React.FC<{ article: Article }> = ({ article }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div layout className="bg-light-card dark:bg-dark-card rounded-xl shadow-md overflow-hidden">
            <motion.div 
                layout 
                className="flex justify-between items-center p-4 cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <h3 className="font-bold text-light-text dark:text-dark-text">{article.title}</h3>
                <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
                    <ChevronDown />
                </motion.div>
            </motion.div>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-4 pb-4 text-gray-600 dark:text-gray-400"
                    >
                        <div className="border-t border-gray-200 dark:border-gray-600 pt-3" dangerouslySetInnerHTML={{ __html: article.content }} />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default function Educate() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-center text-brand-blue-dark dark:text-brand-gray">Educar & Prevenir</h2>
      <p className="text-center text-gray-600 dark:text-gray-400">Conhecimento é poder. Entenda os benefícios e fortaleça sua decisão.</p>

      <div className="space-y-3">
        {ARTICLES.map((article, index) => (
          <ArticleCard key={index} article={article} />
        ))}
      </div>

      <div className="mt-8 p-4 bg-yellow-100 dark:bg-yellow-900 border-l-4 border-yellow-500 text-yellow-800 dark:text-yellow-200 rounded-r-lg">
        <h4 className="font-bold">Aviso Importante</h4>
        <p className="text-sm">{DISCLAIMER}</p>
      </div>
    </div>
  );
}
