import React from 'react';

export const Footer = () => (
  <footer className="relative z-10 py-32 px-8 border-t border-white/5 flex flex-col items-center justify-center text-center space-y-12">
    <div className="w-px h-24 bg-gradient-to-b from-transparent via-sjc-accent/20 to-transparent"></div>
    <div className="space-y-4">
      <div className="text-3xl font-black tracking-tighter uppercase">SJC_DIGITAL_TWIN</div>
      <div className="text-[10px] text-gray-700 font-mono tracking-[0.8em] uppercase">Capital da Tecnologia</div>
    </div>
    <div className="flex gap-12 text-[9px] font-mono text-gray-600 uppercase tracking-widest">
      <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
      <span className="hover:text-white transition-colors cursor-pointer">Protocol</span>
      <span className="hover:text-white transition-colors cursor-pointer">System_Log</span>
    </div>
    <div className="flex flex-col items-center gap-2">
      <div className="text-[9px] text-sjc-accent/60 font-mono">v4.0.26_STABLE_GUNMETAL_THEME</div>
    </div>
    <p className="text-[9px] text-gray-800 uppercase tracking-widest pt-10">BUILD_v2026.04.26 • OPTIMIZED_FOR_SJC_INFRA</p>
  </footer>
);
