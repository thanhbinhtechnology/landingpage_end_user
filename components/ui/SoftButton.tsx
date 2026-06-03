'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface SoftButtonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-primary text-white shadow-soft-lg hover:shadow-glow-primary',
  secondary:
    'bg-white text-on-surface border border-slate-200/80 shadow-soft-md hover:border-brand-primary/40 hover:text-brand-primary',
  ghost:
    'bg-white/80 text-on-surface-variant backdrop-blur-sm border border-white/60 shadow-soft-sm hover:bg-white',
};

function ButtonContent({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );
}

export default function SoftButton({
  children,
  variant = 'primary',
  className = '',
  icon,
  href,
  type = 'button',
  onClick,
  disabled,
}: SoftButtonProps) {
  const classes = `btn-soft group flex items-center justify-center gap-3 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        className="inline-flex"
      >
        <Link href={href} className={classes}>
          <ButtonContent icon={icon}>{children}</ButtonContent>
          {variant === 'primary' && (
            <span className="absolute inset-0 rounded-full bg-gradient-to-t from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          )}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -4, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${classes} disabled:opacity-60 disabled:pointer-events-none`}
    >
      <ButtonContent icon={icon}>{children}</ButtonContent>
      {variant === 'primary' && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-t from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      )}
    </motion.button>
  );
}
