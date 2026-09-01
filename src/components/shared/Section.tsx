import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

interface SectionProps {
  className?: string;
  children: React.ReactNode;
  id?: string;
  background?: 'white' | 'cream' | 'stone' | 'charcoal' | 'transparent';
}

export const Section = ({ className, children, id, background = 'cream' }: SectionProps) => {
  const bgClasses = {
    'white': 'bg-white',
    'cream': 'bg-[var(--color-cream)]',
    'stone': 'bg-[var(--color-stone)]',
    'charcoal': 'bg-charcoal text-white',
    'transparent': 'bg-transparent',
  };

  return (
    <section id={id} className={cn("py-20 lg:py-32", bgClasses[background], className)}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {children}
      </div>
    </section>
  );
};

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader = ({ title, subtitle, description, align = 'center', className }: SectionHeaderProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={cn(
        "mb-16",
        align === 'center' ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      {subtitle && <p className="uppercase text-[10px] tracking-[0.3em] font-bold mb-4 text-black/50">{subtitle}</p>}
      <h2 className="text-4xl md:text-[60px] font-serif leading-[0.9] tracking-tight mb-8">{title}</h2>
      {description && <div className="text-lg text-black/70 font-serif italic leading-relaxed">{description}</div>}
    </motion.div>
  );
};
