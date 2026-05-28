'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface SoftButtonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-primary text-white shadow-soft-lg hover:shadow-glow-primary',
  secondary:
    'bg-white text-on-surface border border-slate-200/80 shadow-soft-md hover:border-brand-primary/40 hover:text-brand-primary',
  ghost:
    'bg-white/80 text-on-surface-variant backdrop-blur-sm border border-white/60 shadow-soft-sm hover:bg-white',
};

export default function SoftButton({
  children,
  variant = 'primary',
  className = '',
  icon,
}: SoftButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`btn-soft group flex items-center justify-center gap-3 ${variants[variant]} ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
      {variant === 'primary' && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-t from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </motion.button>
  );
}
