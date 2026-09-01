import React, { useState, useEffect, useCallback } from 'react';
import { Hero } from '../components/shared/Hero';
import { Section } from '../components/shared/Section';
import { GALLERY_IMAGES } from '../data';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const Gallery = () => {
  const categories = ['All', ...new Set(GALLERY_IMAGES.map(img => img.category))];
  const [activeCategory, setActiveCategory] = useState('All');
  
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  }, [filteredImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  }, [filteredImages.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') setLightboxOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, nextImage, prevImage]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <Hero
        image={[
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2000&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=2074&auto=format&fit=crop"
        ]}
        title="Gallery"
        subtitle="A visual journey through JW Marriott Auckland."
        height="60vh"
      />

      <Section background="cream" className="py-20 lg:py-32">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16 border-b border-black/10 pb-6">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-[11px] uppercase tracking-[0.2em] font-medium pb-2 relative transition-colors ${
                  activeCategory === category 
                    ? 'text-[#121212]' 
                    : 'text-black/40 hover:text-black/70'
                }`}
              >
                {category}
                {activeCategory === category && (
                  <span className="absolute bottom-[-25px] left-0 w-full h-[1px] bg-[#121212]" />
                )}
              </button>
            ))}
          </div>

          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {filteredImages.map((image, index) => (
              <motion.div 
                key={image.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.02 }}
                className="break-inside-avoid cursor-pointer overflow-hidden group relative bg-black/5"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={image.url} 
                  alt={image.category} 
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  onError={(e) => {
                    const parent = e.currentTarget.closest('.break-inside-avoid') as HTMLElement;
                    if (parent) parent.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex flex-col items-center justify-center p-6 text-center">
                  <span className="text-[#FAF9F6] opacity-0 group-hover:opacity-100 uppercase tracking-[0.2em] text-[10px] font-bold transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    View Image
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#121212]/95 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setLightboxOpen(false)}
          >
            <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
               <div className="text-[#FAF9F6]/50 text-[11px] tracking-[0.2em] font-medium">
                {String(currentImageIndex + 1).padStart(2, '0')} / {String(filteredImages.length).padStart(2, '0')}
              </div>
              <button 
                onClick={() => setLightboxOpen(false)}
                className="text-[#FAF9F6]/70 hover:text-[#FAF9F6] transition-colors p-2"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div 
              className="absolute inset-y-0 left-0 w-1/4 flex items-center justify-start pl-6 lg:pl-12 group cursor-pointer z-10"
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
            >
              <button className="text-[#FAF9F6]/50 group-hover:text-[#FAF9F6] transition-colors p-4 bg-black/20 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100">
                <ChevronLeft className="w-8 h-8" />
              </button>
            </div>

            <div 
              className="absolute inset-y-0 right-0 w-1/4 flex items-center justify-end pr-6 lg:pr-12 group cursor-pointer z-10"
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
            >
              <button className="text-[#FAF9F6]/50 group-hover:text-[#FAF9F6] transition-colors p-4 bg-black/20 rounded-full backdrop-blur-md opacity-0 group-hover:opacity-100">
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

              <div className="relative max-w-[90vw] max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                <motion.img 
                  key={currentImageIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  src={filteredImages[currentImageIndex].url} 
                  alt="Gallery preview"
                  className="max-w-full max-h-[85vh] object-contain shadow-2xl"
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1542314831-c6a420325142?q=80&w=800&auto=format&fit=crop'; }}
                />
              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
