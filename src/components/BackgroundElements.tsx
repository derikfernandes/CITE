import React from 'react';
import { motion } from 'motion/react';

export const BackgroundElements = () => (
  <>
    <div className="glow-overlay" />
    <div className="technical-grid" />
    <motion.div 
      animate={{ y: ["-10%", "110%"] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="scanning-line opacity-10"
    />
  </>
);
