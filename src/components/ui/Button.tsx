import React from 'react';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={cn(
          "inline-flex items-center justify-center font-sans tracking-[0.2em] uppercase text-[11px] font-bold transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none",
          {
            'border border-charcoal bg-transparent text-charcoal hover:bg-charcoal hover:text-white': variant === 'primary',
            'bg-stone text-charcoal hover:bg-gray-300': variant === 'secondary',
            'border border-charcoal text-charcoal hover:bg-charcoal hover:text-white': variant === 'outline',
            'hover:bg-black/5 text-charcoal': variant === 'ghost',
            'text-charcoal underline-offset-4 hover:underline': variant === 'link',
            'h-9 px-4 py-2': size === 'sm',
            'h-12 px-8': size === 'md',
            'h-14 px-10 text-xs': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
