import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ConnectivityGrid } from './ConnectivityGrid';
import { FutureVisionOverlay } from './FutureVisionOverlay';
import { StrategicAxes } from './StrategicAxes';

interface PresentationProps {
  step: number;
  nextStep: (e?: React.MouseEvent) => void;
  setStep: (step: number) => void;
  resetPresentation: (e: React.MouseEvent) => void;
  selectedAxisId: string | null;
  onSelectAxis: (id: string | null) => void;
}

export const Presentation = ({ step, nextStep, setStep, resetPresentation, selectedAxisId, onSelectAxis }: PresentationProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-8 md:space-y-12 lg:space-y-16 w-full"
    >
      <div className="flex flex-col items-center gap-6 md:gap-8">
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 2, ease: "circOut" }}
          className="w-16 md:w-24 h-[1px] bg-sjc-accent/30"
        />
      </div>

      <AnimatePresence mode="wait">
        {step === 0 ? (
          <motion.div
            key="step-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            onClick={nextStep}
            className="cursor-pointer group relative"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-[8rem] font-black tracking-tight leading-[0.8] text-gradient uppercase pr-4 group-hover:scale-[1.01] transition-transform duration-700">
              O QUE É <br /> 
              <span className="accent-gradient-text text-bloom-accent">UMA CIDADE <br /> INTELIGENTE?</span>
            </h1>
            <motion.p 
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-gray-600 font-mono text-[8px] md:text-[10px] uppercase tracking-[0.5em] mt-12 md:mt-20"
            >
              ( Clique para Descobrir )
            </motion.p>
          </motion.div>
        ) : step < 4 ? (
          <motion.div
            key="presentation-flow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col items-center"
            onClick={nextStep}
          >
            <div className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 relative w-full lg:max-w-7xl mx-auto px-4 transition-all duration-1000 ${step === 3 ? 'scale-90 opacity-40 blur-[2px dust]' : ''}`}>
              
              {/* Resolver Problemas */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex flex-col items-center gap-4 flex-1 min-w-0"
              >
                <span className="text-gray-500 font-mono text-[8px] uppercase tracking-[0.3em]">O Meio</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter uppercase text-white leading-tight px-2">
                  RESOLVER <br /> <span className="text-gradient">PROBLEMAS</span>
                </h2>
              </motion.div>

              {/* Central Core (TEMPO) */}
              <div className="relative h-24 md:h-32 md:w-48 flex items-center justify-center flex-shrink-0 z-30">
                <AnimatePresence>
                  {step >= 2 && (
                    <motion.div 
                      key="core"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        y: 0 
                      }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      className="relative flex items-center justify-center"
                    >
                      {/* Pulsing Aura */}
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.2, 1], 
                          opacity: [0.2, 0.4, 0.2] 
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-sjc-accent rounded-full blur-2xl"
                      />
                      
                      <div className="relative bg-black border-2 border-sjc-accent px-8 py-3 rounded-full shadow-[0_0_40px_rgba(30,224,191,0.4)] flex flex-col items-center">
                        <span className="text-[16px] md:text-[20px] font-black text-sjc-accent uppercase tracking-[0.3em] leading-none mb-1">TEMPO</span>
                        <div className="flex gap-1 items-center">
                          <div className="w-1.5 h-1.5 bg-sjc-accent rounded-full animate-ping" />
                           <span className="text-[7px] md:text-[9px] text-white/60 font-mono uppercase tracking-widest whitespace-nowrap">Fator Fundamental</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Arrow lines transition */}
                <motion.svg 
                  width="120" 
                  height="40" 
                  viewBox="0 0 120 40" 
                  className={`absolute left-1/2 -translate-x-1/2 text-sjc-accent rotate-90 md:rotate-0 transition-all duration-700 ${step >= 2 ? 'opacity-20 scale-x-150' : 'opacity-100'}`}
                >
                  <motion.path 
                    d="M 10 20 L 110 20 L 100 10 M 110 20 L 100 30"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
                  />
                </motion.svg>
              </div>

              {/* Qualidade de Vida */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="flex flex-col items-center gap-4 flex-1 min-w-0"
              >
                <span className="text-gray-500 font-mono text-[8px] uppercase tracking-[0.3em]">O Resultado</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tighter uppercase accent-gradient-text text-bloom-accent leading-tight px-2">
                  QUALIDADE <br /> DE VIDA
                </h2>
              </motion.div>
            </div>

            {/* VISÃO DE FUTURO OVERLAY */}
            <FutureVisionOverlay step={step} setStep={setStep} resetPresentation={resetPresentation} />
            
            {step < 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="mt-20 flex flex-col items-center gap-4"
              >
                <span className="text-[8px] font-mono uppercase tracking-[0.4em] text-gray-400 animate-pulse">
                  Clique para Continuar
                </span>
              </motion.div>
            )}
          </motion.div>
        ) : step === 4 ? (
          <motion.div 
            key="como-step"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            onClick={nextStep}
            className="cursor-pointer flex flex-col items-center gap-8 py-20"
          >
             <motion.h3 
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase text-white leading-none"
             >
               COMO?
             </motion.h3>
             <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              className="h-px bg-sjc-accent/50"
             />
             <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.8em] animate-pulse">
               Clique para ver a estratégia
             </span>
          </motion.div>
        ) : (
          <motion.div
            key="strategic-axis"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full"
          >
            <StrategicAxes 
              selectedAxisId={selectedAxisId}
              onSelectAxis={onSelectAxis}
              onSelect={(axis) => console.log(`Selected axis: ${axis}`)} 
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className={`scale-75 md:scale-100 transition-all duration-1000 ${step > 0 ? 'opacity-10' : 'opacity-100'}`}>
        <ConnectivityGrid />
      </div>
    </motion.div>
  );
};
