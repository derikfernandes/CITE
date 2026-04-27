import React from 'react';
import { motion } from 'motion/react';

export const HUDOverlay = () => (
  <div className="fixed inset-0 pointer-events-none z-20 font-mono text-[9px] text-sjc-accent/40 uppercase tracking-widest p-8 md:p-12">
    <div className="absolute bottom-12 left-16 flex flex-col gap-1">
      <div className="w-24 h-px bg-white/5 relative overflow-hidden mb-2">
        <motion.div 
          animate={{ x: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-1/2 h-full bg-white/20 shadow-[0_0_5px_rgba(255,255,255,0.4)]"
        />
      </div>
      <div className="opacity-30">SYST_INTEGRITY: OPTIMAL</div>
    </div>

    <div className="absolute right-8 top-1/2 -translate-y-1/2 vertical-text opacity-20">
      SJC_SMART_INFRASTRUCTURE_PROT_v4.0
    </div>
  </div>
);
