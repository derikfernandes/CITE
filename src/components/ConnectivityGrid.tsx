import React from 'react';
import { motion } from 'motion/react';

export const ConnectivityGrid = () => (
  <div className="relative h-48 md:h-64 w-full flex items-center justify-center -mt-8">
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.05, 0.15, 0.05],
            y: [0, -15, 0],
          }}
          transition={{ 
            delay: i * 0.2, 
            duration: 8 + Math.random() * 5, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute rounded-full bg-sjc-accent"
          style={{
            width: '1px',
            height: '1px',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            boxShadow: '0 0 8px rgba(55, 65, 81, 0.8)'
          }}
        />
      ))}
    </div>
    
    <svg className="absolute inset-0 w-full h-full opacity-[0.08]">
      <motion.path 
        d="M 10% 50% Q 25% 45% 40% 55% T 70% 50% T 90% 45%"
        fill="transparent"
        stroke="#374151"
        strokeWidth="0.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.path 
        d="M 15% 30% Q 40% 35% 60% 25% T 85% 30%"
        fill="transparent"
        stroke="#374151"
        strokeWidth="0.2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear", delay: 2 }}
      />
    </svg>

    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 2 }}
      className="relative z-10 flex flex-col items-center gap-6"
    >
      <motion.div 
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="h-px w-32 bg-gradient-to-r from-transparent via-sjc-accent/30 to-transparent" 
      />
    </motion.div>
  </div>
);
