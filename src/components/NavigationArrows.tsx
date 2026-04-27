import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationArrowsProps {
  step: number;
  prevStep: (e?: React.MouseEvent) => void;
  nextStep: (e?: React.MouseEvent) => void;
}

export const NavigationArrows = ({ step, prevStep, nextStep }: NavigationArrowsProps) => (
  <>
    <AnimatePresence>
      {step > 0 && (
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(30, 224, 191, 0.05)' }}
          whileTap={{ scale: 0.95 }}
          onClick={prevStep}
          className="fixed left-2 md:left-6 top-1/2 -translate-y-1/2 z-[100] p-2 md:p-3 rounded-full border border-white/5 bg-black/10 backdrop-blur-sm text-white/20 hover:text-sjc-accent hover:border-sjc-accent/30 hover:bg-black/40 transition-all cursor-pointer group"
        >
          <ChevronLeft size={20} className="md:w-6 md:h-6" />
          <span className="absolute left-full ml-4 text-[7px] font-mono text-sjc-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Voltar</span>
        </motion.button>
      )}
    </AnimatePresence>

    <AnimatePresence>
      {step < 3 && (
        <motion.button
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(30, 224, 191, 0.05)' }}
          whileTap={{ scale: 0.95 }}
          onClick={nextStep}
          className="fixed right-2 md:right-6 top-1/2 -translate-y-1/2 z-[100] p-2 md:p-3 rounded-full border border-white/5 bg-black/10 backdrop-blur-sm text-white/20 hover:text-sjc-accent hover:border-sjc-accent/30 hover:bg-black/40 transition-all cursor-pointer group flex items-center justify-center"
        >
          <ChevronRight size={20} className="md:w-6 md:h-6" />
          <span className="absolute right-full mr-4 text-[7px] font-mono text-sjc-accent uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Avançar</span>
        </motion.button>
      )}
    </AnimatePresence>
  </>
);
