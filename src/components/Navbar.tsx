import React from 'react';

interface NavbarProps {
  onComoClick: () => void;
  onPorQueClick: () => void;
  currentStep: number;
}

export const Navbar = ({ onComoClick, onPorQueClick, currentStep }: NavbarProps) => (
  <nav className="fixed top-0 left-0 w-full z-50 py-10 px-8 md:px-16 pointer-events-none">
    <div className="max-w-[1440px] mx-auto flex justify-between items-start">
      <div className="flex flex-col gap-4 pointer-events-auto">
        <div className="flex items-center gap-4">
          <div className="w-12 h-0.5 bg-sjc-accent shadow-[0_0_20px_rgba(55,65,81,0.6)]"></div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onPorQueClick}
              className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all group cursor-pointer ${
                currentStep === 0 
                  ? 'border-sjc-accent bg-sjc-accent/10 shadow-[0_0_15px_rgba(55,65,81,0.3)]' 
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
              }`}
            >
              <span className={`text-[9px] font-mono font-bold uppercase tracking-[0.2em] transition-colors ${
                currentStep === 0 ? 'text-sjc-accent' : 'text-white/60 group-hover:text-white'
              }`}>Por quê?</span>
            </button>
            <button 
              onClick={onComoClick}
              className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all group cursor-pointer ${
                currentStep === 5
                  ? 'border-sjc-accent bg-sjc-accent/20 shadow-[0_0_20px_rgba(55,65,81,0.4)]'
                  : 'border-sjc-accent/30 bg-sjc-accent/5 hover:bg-sjc-accent/10'
              }`}
            >
              <span className="text-[9px] font-mono text-sjc-accent font-bold uppercase tracking-[0.2em]">Como?</span>
              <div className={`w-1 h-1 bg-sjc-accent rounded-full group-hover:scale-150 transition-transform ${currentStep === 5 ? 'scale-125' : 'animate-pulse'}`}></div>
            </button>
          </div>
        </div>
        <h1 className="text-xl md:text-2xl font-black tracking-tighter uppercase leading-none">
          SÃO JOSÉ DOS CAMPOS<br />
          <span className="accent-gradient-text text-bloom-accent">CIDADE INTELIGENTE</span>
        </h1>
      </div>
      <div className="hidden md:flex flex-col items-end gap-3 pointer-events-auto">
        <div className="flex gap-10 text-[10px] font-bold uppercase tracking-[0.4em] text-gray-500">
        </div>
        <span className="text-[9px] font-mono text-gray-700 tracking-[0.4em] uppercase"></span>
      </div>
    </div>
  </nav>
);
