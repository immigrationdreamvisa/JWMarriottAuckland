import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { Button } from '../ui/Button';

interface ImageCardProps {
  image: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  linkTo?: string;
  actionText?: string;
  layout?: 'vertical' | 'horizontal';
  className?: string;
}

export const ImageCard = ({ 
  image, 
  title, 
  description, 
  meta, 
  linkTo, 
  actionText = "Explore", 
  layout = 'vertical',
  className
}: ImageCardProps) => {
  
  const CardContent = () => (
    <>
      <div className={cn("overflow-hidden relative", layout === 'horizontal' ? "w-full md:w-1/2 min-h-[300px]" : "w-full aspect-[4/3]")}>
        <motion.img
          src={image}
          alt={title}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full object-cover absolute inset-0"
          onError={(e) => { e.currentTarget.style.opacity = '0'; }}
        />
      </div>
      <div className={cn(
        "flex flex-col justify-center", 
        layout === 'horizontal' ? "w-full md:w-1/2 p-8 md:p-12 lg:p-16" : "w-full pt-8"
      )}>
        <h3 className="text-3xl md:text-4xl font-serif leading-tight mb-4">{title}</h3>
        {meta && <div className="mb-4 text-[10px] tracking-[0.2em] uppercase font-bold text-black/50 space-y-2">{meta}</div>}
        {description && <p className="text-black/70 leading-relaxed mb-8">{description}</p>}
        {linkTo && (
          <div className="mt-auto">
            {layout === 'horizontal' ? (
              <Button variant="outline" size="sm">{actionText}</Button>
            ) : (
              <span className="uppercase text-[10px] tracking-widest font-bold underline underline-offset-4 cursor-pointer hover:text-black/50 transition-colors">
                {actionText}
              </span>
            )}
          </div>
        )}
      </div>
    </>
  );

  const containerClasses = cn(
    "group flex overflow-hidden",
    layout === 'horizontal' ? "flex-col md:flex-row bg-transparent" : "flex-col",
    className
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className={containerClasses}
    >
      {linkTo ? (
        <Link to={linkTo} className="flex flex-col md:flex-row w-full h-full">
          <CardContent />
        </Link>
      ) : (
        <CardContent />
      )}
    </motion.div>
  );
};
