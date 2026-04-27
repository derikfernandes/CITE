import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FutureVisionOverlayProps {
  step: number;
  setStep: (step: number) => void;
  resetPresentation: (e: React.MouseEvent) => void;
}

export const FutureVisionOverlay = ({ step, setStep, resetPresentation }: FutureVisionOverlayProps) => (
  <AnimatePresence>
    {step === 3 && (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 flex items-center justify-center p-4 z-50 pointer-events-auto bg-black/40 backdrop-blur-sm cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          setStep(4);
        }}
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-black/80 backdrop-blur-2xl border border-sjc-accent/40 p-8 md:p-12 rounded-3xl shadow-[0_0_100px_rgba(30,224,191,0.15)] max-w-2xl text-center flex flex-col items-center gap-8 pointer-events-auto cursor-default"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 bg-sjc-accent rounded-full animate-pulse" />
              <span className="text-sjc-accent font-mono text-[10px] uppercase tracking-[0.5em]">Fator Fundamental: TEMPO</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter uppercase">Visão de Futuro</h3>
          </div>
          
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          
          <p className="text-sm md:text-lg text-gray-300 font-medium leading-relaxed max-w-md">
            Cidade inteligente é aquela que <span className="text-white">prevê</span> e resolve o problema <span className="text-sjc-accent">antes que ele aconteça.</span>
          </p>

          <div className="flex flex-col items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetPresentation}
              className="mt-4 text-[10px] font-black uppercase tracking-[0.4em] text-sjc-accent/60 hover:text-sjc-accent transition-colors"
            >
              Recomeçar
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
