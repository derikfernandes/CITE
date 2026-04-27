import React from 'react';
import { motion } from 'motion/react';

export const CSISection = () => {
  return (
    <section id="csi-section" className="relative z-10 py-48 px-6 md:px-12 max-w-[1440px] mx-auto w-full space-y-32">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5 }}
        className="space-y-8 max-w-3xl"
      >
        <div className="w-16 h-px bg-sjc-accent/50"></div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.85]">
          CSI: O DIGITAL TWIN <br /> <span className="accent-gradient-text text-bloom-accent">DA SEGURANÇA</span>
        </h2>
        <p className="text-gray-500 font-mono text-xs leading-relaxed uppercase tracking-[0.2em] max-w-xl">
          A convergência de inteligência artificial e vigilância em tempo real para proteger cada cidadão.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto">
        {/* Main Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="md:col-span-8 glass-card p-12 flex flex-col justify-between relative overflow-hidden group animate-float"
        >
          <div className="space-y-6 relative z-10">
            <span className="text-[10px] font-mono text-sjc-accent font-bold tracking-[0.5em] uppercase opacity-60">SJC_Surveillance_Matrix</span>
            <h3 className="text-4xl font-bold tracking-tighter uppercase leading-tight">Monitoramento <br /> de Alta Precisão</h3>
            <p className="text-gray-400 text-sm max-w-md font-light leading-relaxed">
              Integramos reconhecimento facial e leitura de placas com Big Data para uma resposta imediata a qualquer incidente urbano.
            </p>
          </div>
          <div className="flex gap-6 pt-12 relative z-10">
            <div className="flex items-center gap-2 px-5 py-2.5 bg-sjc-accent/5 border border-sjc-accent/10 rounded-full text-[9px] font-mono text-sjc-accent tracking-widest">
              <div className="w-1 h-1 rounded-full bg-sjc-accent animate-pulse" />
              CSI_ACTIVE
            </div>
            <div className="px-5 py-2.5 bg-white/[0.02] border border-white/5 rounded-full text-[9px] font-mono text-gray-500 tracking-widest">
              LAT_SYNC_STABLE
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-br from-sjc-accent/[0.03] to-transparent pointer-events-none" />
        </motion.div>

        {/* Side Panels Group */}
        <div className="md:col-span-4 grid grid-cols-1 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="glass-card p-10 space-y-6 relative group animate-float-delayed"
          >
            <div className="text-sjc-accent">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-black text-2xl tracking-tighter uppercase">Prevenção <br /> Preditiva</h4>
            <p className="text-[10px] text-gray-600 font-mono leading-relaxed tracking-wider">Algoritmos que analisam padrões urbanos para prevenir ocorrências antes que aconteçam.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="glass-card p-10 flex flex-col justify-between border-white/5"
          >
            <div className="space-y-4">
              <div className="text-5xl font-black tracking-tighter accent-gradient-text">5G</div>
              <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase opacity-40">Infra_Core_Ready</p>
            </div>
            <p className="text-xs text-gray-400 font-light pt-6">A primeira rede 5G municipal robusta do Brasil.</p>
          </motion.div>
        </div>

        {/* Large Bottom Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="md:col-span-12 glass-card p-16 flex flex-col md:flex-row items-center justify-between gap-12 bg-gradient-to-r from-white/[0.02] to-transparent"
        >
          <div className="space-y-4 text-center md:text-left">
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">Mobilidade de Fluxo</h3>
            <p className="text-gray-500 max-w-md font-light text-sm">
              Semáforos inteligentes e monitoramento de fluxo garantem que a cidade nunca pare de pulsar.
            </p>
          </div>
          <div className="flex items-center gap-16">
            <div className="text-center group">
              <div className="text-5xl font-black text-white group-hover:text-gray-400 transition-colors">25%</div>
              <div className="text-[10px] text-gray-700 uppercase font-mono tracking-[0.4em] mt-2">Traffic_Red</div>
            </div>
            <div className="w-px h-16 bg-white/5 hidden md:block"></div>
            <div className="text-center group">
              <div className="text-5xl font-black text-white">40%</div>
              <div className="text-[10px] text-gray-700 uppercase font-mono tracking-[0.4em] mt-2">Flow_Inc</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
