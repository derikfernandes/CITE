import React from 'react';
import { motion } from 'motion/react';

export const PreventionAnimation = () => {
  return (
    <div className="w-full h-full bg-black/40 rounded-xl overflow-hidden flex border border-white/5 relative">
      {/* Container holding both axes */}
      <div className="flex w-full h-full">
        {/* Eixo de Prevenção (Left) */}
        <motion.div
          initial={{ width: '50%' }}
          animate={{ width: '90%' }}
          transition={{
            duration: 8,
            ease: "easeInOut"
          }}
          style={{ willChange: 'width' }}
          className="h-full bg-sjc-accent/20 border-r border-sjc-accent/40 flex items-center justify-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-sjc-accent/10 to-transparent" />
          <div className="relative z-10 text-center px-4">
            <span className="block text-[8px] font-mono text-sjc-accent uppercase tracking-[0.2em] mb-2">Eixo de Atuação</span>
            <h4 className="text-sm md:text-lg font-black text-white uppercase tracking-tighter leading-none">Prevenção</h4>
            <div className="mt-4 flex justify-center gap-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  style={{ willChange: 'opacity, transform' }}
                  className="w-1 h-1 bg-sjc-accent rounded-full"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Eixo de Correção (Right) */}
        <motion.div
          initial={{ width: '50%' }}
          animate={{ width: '10%' }}
          transition={{
            duration: 8,
            ease: "easeInOut"
          }}
          style={{ willChange: 'width' }}
          className="h-full bg-red-500/10 flex items-center justify-center relative overflow-hidden"
        >
          <div className="relative z-10 text-center px-2">
            <h4 className="text-[10px] md:text-sm font-black text-red-400 uppercase tracking-tighter leading-none">Correção</h4>
            <span className="block text-[6px] font-mono text-red-400/40 uppercase tracking-widest mt-1">Reativo</span>
          </div>
        </motion.div>
      </div>

      {/* Floating Info */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-sjc-accent animate-ping" />
            <span className="text-[7px] font-mono text-gray-400 uppercase tracking-widest">Monitoramento Ativo</span>
          </div>
        </div>
      </div>
    </div>
  );
};
