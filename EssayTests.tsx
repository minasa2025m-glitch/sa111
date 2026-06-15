import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from './components/HomePage';
import ObjectiveTests from './components/ObjectiveTests';
import EssayTests from './components/EssayTests';
import ComparisonSection from './components/ComparisonSection';
import QuestionGenerator from './components/QuestionGenerator';
import QuizSection from './components/QuizSection';
import TestAnalyzer from './components/TestAnalyzer';
import GameSection from './components/GameSection';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div dir="rtl" className="font-sans">
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <motion.div
            key="home"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <HomePage onNavigate={handleNavigate} />
          </motion.div>
        )}

        {currentPage === 'objective' && (
          <motion.div
            key="objective"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <ObjectiveTests onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'essay' && (
          <motion.div
            key="essay"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <EssayTests onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'comparison' && (
          <motion.div
            key="comparison"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <ComparisonSection onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'generator' && (
          <motion.div
            key="generator"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <QuestionGenerator onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'bank' && (
          <motion.div
            key="bank"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <QuestionGenerator onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'quiz' && (
          <motion.div
            key="quiz"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <QuizSection onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'analyzer' && (
          <motion.div
            key="analyzer"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <TestAnalyzer onBack={handleBack} />
          </motion.div>
        )}

        {currentPage === 'game' && (
          <motion.div
            key="game"
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.3 }}
          >
            <GameSection onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}