import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, PlayCircle, Image as ImageIcon, ChevronRight, ArrowLeft, Maximize, Minimize, ChevronLeft } from 'lucide-react';
import { PreventionAnimation } from './PreventionAnimation';

interface MediaItem {
  type: 'image' | 'video' | 'custom' | 'gallery';
  url: string;
  thumbnail?: string;
  caption: string;
  details?: {
    image?: string;
    title: string;
    items: (string | { text: string; type: string; galleryImages: string[] })[];
    dashboardUrl?: string;
    galleryImages?: string[];
  };
}

interface AxisContent {
  done: {
    text: string;
    media: MediaItem[];
  };
  todo: {
    text: string;
    media: MediaItem[];
  };
}

interface AxisDetailProps {
  axisId: string;
  title: string;
  subtitle: string;
  content: AxisContent;
  onClose: () => void;
}

export const AxisDetail = ({ axisId, title, subtitle, content, onClose }: AxisDetailProps) => {
  const [view, setView] = useState<'done' | 'todo'>('done');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [activeSubMedia, setActiveSubMedia] = useState<{ type: string; images: string[] } | null>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const currentContent = view === 'done' ? content.done : content.todo;

  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleNextSlide = (imagesCount: number) => {
    setGalleryIndex((prev) => (prev + 1) % imagesCount);
  };

  const currentImages = activeSubMedia?.images || selectedItem?.details?.galleryImages || [];
  const currentType = activeSubMedia?.type || selectedItem?.type;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-xl overflow-y-auto"
    >
      <AnimatePresence>
        {selectedItem && selectedItem.details && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-12 overflow-y-auto"
            onClick={() => {
              setSelectedItem(null);
              setActiveSubMedia(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl glass-card overflow-hidden bg-black/60 border-white/10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12">
                <div className="space-y-8 flex flex-col items-center text-center">
                  <div className="space-y-2 flex flex-col items-center">
                    <span className="text-sjc-accent font-mono text-[10px] tracking-[0.4em] uppercase">Módulo_Detalhes</span>
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
                      {selectedItem.details.title}
                    </h3>
                  </div>
                  
                  <ul className="space-y-4 w-full flex flex-col items-center">
                    {selectedItem.details.items.map((bullet, i) => {
                      const isObject = typeof bullet === 'object';
                      const text = isObject ? bullet.text : bullet;
                      const hasSubMedia = isObject && bullet.type === 'gallery';
                      const isActive = isObject && activeSubMedia?.images === bullet.galleryImages;

                      return (
                        <motion.li 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          key={i} 
                          onClick={() => {
                            if (hasSubMedia) {
                              setActiveSubMedia({ type: bullet.type, images: bullet.galleryImages });
                              setGalleryIndex(0);
                            } else {
                              setActiveSubMedia(null);
                            }
                          }}
                          className={`flex flex-col items-center text-center w-full p-3 rounded-xl transition-all ${hasSubMedia ? 'cursor-pointer hover:bg-white/5' : ''} ${isActive ? 'bg-sjc-accent/10 border border-sjc-accent/20' : 'border border-transparent'}`}
                        >
                          <div className={`w-1.5 h-1.5 rounded-full mb-2 shadow-[0_0_10px_rgba(30,224,191,0.5)] ${isActive ? 'bg-sjc-accent scale-150' : 'bg-sjc-accent'}`} />
                          <span className={`text-sm md:text-base leading-relaxed max-w-md transition-colors ${isActive ? 'text-white font-bold' : 'text-gray-300'}`}>
                            {text}
                          </span>
                          {hasSubMedia && !isActive && (
                            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-sjc-accent mt-2 animate-pulse">
                              Ver Slides (Clique Aqui) →
                            </span>
                          )}
                        </motion.li>
                      );
                    })}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                    {selectedItem.details.dashboardUrl && (
                      <button 
                        onClick={() => window.open(selectedItem.details?.dashboardUrl, '_blank')}
                        className="px-6 py-2 rounded-full bg-sjc-accent text-black text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_15px_rgba(30,224,191,0.3)]"
                      >
                        Acessar Dashboard
                      </button>
                    )}
                    <button 
                      onClick={() => {
                        setSelectedItem(null);
                        setActiveSubMedia(null);
                      }}
                      className="px-6 py-2 rounded-full border border-white/10 text-white/40 text-[10px] uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all"
                    >
                      Fechar Detalhes
                    </button>
                  </div>
                </div>

                  <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/5 cursor-pointer group/image bg-black/40">
                    {/* Maximize Button */}
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFullScreen(true);
                      }}
                      className="absolute top-4 right-4 z-[140] p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/60 hover:text-sjc-accent hover:border-sjc-accent/30 transition-all opacity-0 group-hover/image:opacity-100"
                    >
                      <Maximize size={18} />
                    </button>

                    <div className="w-full h-full"
                         onClick={() => {
                           if (currentType === 'gallery' && currentImages.length > 0) {
                             handleNextSlide(currentImages.length);
                           }
                         }}>
                  {currentType === 'custom' ? (
                    <div className="w-full h-full p-4 bg-black/20">
                      <PreventionAnimation />
                    </div>
                  ) : currentType === 'gallery' && currentImages.length > 0 ? (
                    <div className="relative w-full h-full">
                      <AnimatePresence mode="wait">
                        {getYoutubeId(currentImages[galleryIndex]) ? (
                          <motion.div
                            key={`${currentImages[galleryIndex]}`}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="w-full h-full bg-black flex items-center justify-center"
                          >
                            <iframe
                              src={`https://www.youtube.com/embed/${getYoutubeId(currentImages[galleryIndex])}?autoplay=0&rel=0`}
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </motion.div>
                        ) : (
                          <motion.img 
                            key={`${currentImages[galleryIndex]}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            src={currentImages[galleryIndex]} 
                            alt={`${selectedItem.details.title} - Slide ${galleryIndex + 1}`} 
                            className="w-full h-full object-contain"
                          />
                        )}
                      </AnimatePresence>

                      {/* Navigation Arrows for Gallery */}
                      {currentImages.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setGalleryIndex((prev) => (prev - 1 + currentImages.length) % currentImages.length);
                            }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:text-sjc-accent hover:border-sjc-accent/30 transition-all z-30"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNextSlide(currentImages.length);
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:text-sjc-accent hover:border-sjc-accent/30 transition-all z-30"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </>
                      )}

                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                        {currentImages.map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-1.5 h-1.5 rounded-full transition-all ${i === galleryIndex ? 'bg-sjc-accent scale-125 w-4' : 'bg-white/20'}`} 
                          />
                        ))}
                      </div>
                      
                      {!getYoutubeId(currentImages[galleryIndex]) && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity bg-black/20 pointer-events-none">
                          <span className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold text-white uppercase tracking-widest border border-white/10 text-center mx-4">
                            Clique na imagem para avançar slides
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <img 
                      src={selectedItem.details.image || selectedItem.url} 
                      alt={selectedItem.details.title} 
                      className="w-full h-full object-contain"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                    </div>
                  </div>

                {/* Full Screen Image Overlay */}
                <AnimatePresence>
                  {isFullScreen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-[200] bg-black/98 flex items-center justify-center cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsFullScreen(false);
                      }}
                    >
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full h-full flex items-center justify-center p-6 md:p-20"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {currentType === 'gallery' && currentImages.length > 0 ? (
                          getYoutubeId(currentImages[galleryIndex]) ? (
                            <div className="w-full aspect-video max-w-5xl">
                              <iframe
                                src={`https://www.youtube.com/embed/${getYoutubeId(currentImages[galleryIndex])}?autoplay=1&rel=0`}
                                className="w-full h-full border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                              />
                            </div>
                          ) : (
                            <img 
                              src={currentImages[galleryIndex]} 
                              alt="Full Screen View" 
                              className="max-w-full max-h-full object-contain"
                            />
                          )
                        ) : (
                          <img 
                            src={selectedItem.details?.image || selectedItem.url} 
                            alt="Full Screen View" 
                            className="max-w-full max-h-full object-contain"
                          />
                        )}
                        
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsFullScreen(false);
                          }}
                          className="absolute top-4 right-4 md:top-10 md:right-10 p-3 rounded-full bg-black/50 backdrop-blur-xl border border-white/20 text-white hover:bg-sjc-accent hover:border-sjc-accent/50 transition-all z-[210] shadow-2xl"
                        >
                          <Minimize size={24} />
                        </button>

                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 text-white/60 text-xs font-mono uppercase tracking-[0.2em]">
                          Clique em qualquer lugar para sair
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation */}
      <div className="fixed top-0 left-0 w-full p-4 md:p-6 flex justify-between items-center z-[120] pointer-events-none">
        <motion.button
          whileHover={{ x: -2 }}
          onClick={onClose}
          className="flex items-center gap-2 text-white/30 hover:text-sjc-accent transition-colors group pointer-events-auto bg-black/40 backdrop-blur-lg px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={14} />
          <span className="text-[8px] font-mono uppercase tracking-[0.2em] font-bold">Voltar aos Eixos</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="p-2.5 rounded-full border border-white/10 bg-black/40 text-white/30 hover:text-white transition-all pointer-events-auto backdrop-blur-lg"
        >
          <X size={20} />
        </motion.button>
      </div>

      <div className="w-full max-w-6xl flex flex-col gap-12 pt-32 pb-20">
        {/* Header Area */}
        <div className="flex flex-col items-center text-center gap-4 px-20 md:px-40">
          <motion.div 
            layoutId={`axis-badge-${axisId}`}
            className="px-3 py-1 rounded-full border border-sjc-accent/30 bg-sjc-accent/10 text-sjc-accent font-mono text-[9px] tracking-[0.4em] uppercase font-bold"
          >
            {title}
          </motion.div>
          
          <motion.h2 
            layoutId={`axis-title-${axisId}`}
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-[1.1]"
          >
            {subtitle}
          </motion.h2>
        </div>

        {/* View Toggle */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => setView('done')}
            className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all ${view === 'done' ? 'bg-sjc-accent text-black shadow-[0_0_20px_rgba(30,224,191,0.4)]' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
          >
            O que fizemos
          </button>
          <button 
            onClick={() => setView('todo')}
            className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] transition-all ${view === 'todo' ? 'bg-sjc-accent text-black shadow-[0_0_20px_rgba(30,224,191,0.4)]' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}
          >
            O que faremos
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start"
          >
            {/* Text Content */}
            <div className="glass-card p-10 space-y-8 bg-black/40 backdrop-blur-xl md:sticky md:top-32">
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-sjc-accent/60 uppercase tracking-[0.4em]">Visão Estratégica</span>
                <p className="text-gray-300 text-lg leading-relaxed font-light italic whitespace-pre-line">
                  "{currentContent.text}"
                </p>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-[1px] bg-sjc-accent/40" />
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Eixo_{axisId}</span>
              </div>
            </div>

            {/* Media Gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 col-span-1 md:col-span-2">
              {currentContent.media.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => {
                    if (item.details) {
                      setSelectedItem(item);
                      setGalleryIndex(0);
                    } else if (item.url) {
                      window.open(item.url, '_blank');
                    }
                  }}
                  className="group relative aspect-square rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02] hover:border-sjc-accent/30 transition-all cursor-pointer"
                >
                  <div className="group-hover:scale-105 transition-transform duration-500 w-full h-full">
                    {item.type === 'custom' ? (
                      <div className="w-full h-full p-4 pointer-events-none">
                        <PreventionAnimation />
                      </div>
                    ) : item.thumbnail ? (
                      <img 
                        src={item.thumbnail} 
                        alt={item.caption} 
                        className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity" 
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-gray-600 group-hover:text-sjc-accent transition-colors">
                        {item.type === 'video' ? <PlayCircle size={32} /> : <ImageIcon size={32} />}
                        <span className="text-[8px] font-mono uppercase tracking-widest">{item.type}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Overlay always partially visible for context, fully on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <span className="text-[10px] font-bold text-white uppercase tracking-tight leading-tight mb-1">
                      {item.caption.split(':')[0]}
                    </span>
                    <span className="text-[7px] font-mono text-white/60 uppercase tracking-widest overflow-hidden text-ellipsis whitespace-nowrap">
                      {item.caption.split(':')[1] || ''}
                    </span>
                  </div>
                </motion.div>
              ))}
              {currentContent.media.length === 0 && (
                <div className="col-span-2 py-12 text-center border border-dashed border-white/10 rounded-2xl">
                  <span className="text-[10px] font-mono text-gray-700 uppercase tracking-widest">Aguardando Mídia</span>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {view === 'done' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <button 
              onClick={() => setView('todo')}
              className="flex flex-col items-center gap-3 text-gray-600 hover:text-sjc-accent transition-colors group"
            >
              <span className="text-[9px] font-mono uppercase tracking-[0.5em]">Ver Próximos Passos</span>
              <div className="p-2 rounded-full border border-white/5 group-hover:border-sjc-accent/20 animate-bounce">
                <ChevronRight size={16} className="rotate-90" />
              </div>
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};
