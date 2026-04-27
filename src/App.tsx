import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { HUDOverlay } from './components/HUDOverlay';
import { Navbar } from './components/Navbar';
import { BackgroundElements } from './components/BackgroundElements';
import { NavigationArrows } from './components/NavigationArrows';
import { Presentation } from './components/Presentation';
import { CSISection } from './components/CSISection';
import { Footer } from './components/Footer';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [step, setStep] = useState(0);
  const [selectedAxisId, setSelectedAxisId] = useState<string | null>(null);

  const nextStep = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (step < 5) setStep(step + 1);
  };

  const prevStep = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (step > 0) setStep(step - 1);
  };

  const resetPresentation = (e: React.MouseEvent) => {
    e.stopPropagation();
    setStep(0);
    setSelectedAxisId(null);
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const sjcY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const sjcOpacity = useTransform(scrollYProgress, [0, 0.5], [0.015, 0.005]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  return (
    <div 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
      style={{ 
        '--mouse-x': `${mousePos.x}px`, 
        '--mouse-y': `${mousePos.y}px` 
      } as any}
      className="min-h-screen w-screen smart-gradient overflow-x-hidden overflow-y-auto selection:bg-sjc-accent/30 selection:text-white flex flex-col font-sans scroll-smooth"
    >
      <CustomCursor />
      <BackgroundElements />
      
      <div className={`transition-opacity duration-500 ${selectedAxisId ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        <Navbar 
          currentStep={step}
          onComoClick={() => setStep(5)} 
          onPorQueClick={() => {
            setStep(0);
            setSelectedAxisId(null);
          }} 
        />
        <HUDOverlay />
        <NavigationArrows step={step} prevStep={prevStep} nextStep={nextStep} />
      </div>
      
      <motion.div 
        style={{ y: sjcY, opacity: sjcOpacity }}
        className="giant-text"
      >
        SJC
      </motion.div>

      <main className="min-h-screen flex flex-col justify-center items-center px-6 md:px-12 max-w-[1440px] mx-auto relative z-10 w-full text-center py-20">
        <Presentation 
          step={step} 
          nextStep={nextStep} 
          setStep={setStep} 
          resetPresentation={resetPresentation}
          selectedAxisId={selectedAxisId}
          onSelectAxis={setSelectedAxisId}
        />
      </main>

      <CSISection />
      <Footer />
    </div>
  );
}
