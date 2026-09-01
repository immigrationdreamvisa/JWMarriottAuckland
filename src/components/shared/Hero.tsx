import React, { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HeroProps {
  image: string | string[];
  status?: string;
  title: string;
  subtitle?: string;
  buttons?: React.ReactNode;
  height?: 'full' | 'large' | 'medium' | '60vh' | '70vh';
}

export const Hero = ({ image, status, title, subtitle, buttons, height = 'large' }: HeroProps) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);

  const images = useMemo(() => (Array.isArray(image) ? image : [image]), [JSON.stringify(image)]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  const heightMap: Record<string, string> = {
    full:   'h-screen min-h-[600px]',
    large:  'h-[75vh] min-h-[500px]',
    medium: 'h-[60vh] min-h-[400px]',
    '60vh': 'h-[60vh] min-h-[400px]',
    '70vh': 'h-[70vh] min-h-[500px]',
  };
  const heightClass = heightMap[height] ?? heightMap.large;

  return (
    <div className={`relative w-full overflow-hidden flex items-center justify-center ${heightClass}`}>

      {/* ── IMAGE SLIDESHOW ── */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        {images.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              opacity: idx === currentIndex ? 1 : 0,
              transition: 'opacity 1200ms ease-in-out',
              willChange: 'opacity',
            }}
            onError={(e) => {
              // Hide broken image silently
              e.currentTarget.style.display = 'none';
            }}
          />
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />
      </motion.div>

      {/* ── DOT INDICATORS ── */}
      {images.length > 1 && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`rounded-full transition-all duration-500 ${
                idx === currentIndex ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      )}

      {/* ── TEXT CONTENT ── */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {status && (
            <span className="inline-block px-4 py-1 border border-white/50 text-white text-[10px] uppercase tracking-[0.3em] mb-8 backdrop-blur-sm">
              {status}
            </span>
          )}

          <h1 className="text-5xl md:text-6xl lg:text-[90px] font-serif text-white mb-8 leading-[0.85] tracking-tighter">
            {title}
          </h1>

          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 font-serif italic max-w-2xl mx-auto mb-10">
              {subtitle}
            </p>
          )}

          {buttons && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {buttons}
            </div>
          )}
        </motion.div>
      </div>

      {/* ── SCROLL LINE ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-[1px] h-16 bg-white/30 relative overflow-hidden">
          <motion.div
            className="w-full h-1/2 bg-white absolute top-0"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </div>
  );
};
