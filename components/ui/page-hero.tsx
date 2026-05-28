'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  badge: string;
  title: ReactNode;
  description: string;
  breadcrumbLabel: string;
}

export default function PageHero({ badge, title, description, breadcrumbLabel }: PageHeroProps) {
  return (
    <section className="px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto mb-14">
      <motion.nav
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 text-sm text-on-surface-variant mb-8"
      >
        <Link href="/" className="hover:text-brand-primary transition-colors">
          Trang chủ
        </Link>
        <ChevronRight size={14} className="opacity-40" />
        <span className="text-brand-primary font-semibold">{breadcrumbLabel}</span>
      </motion.nav>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <span className="badge-soft text-brand-primary mb-6">{badge}</span>
        <h1 className="font-sans text-4xl md:text-5xl lg:text-6xl font-bold text-obsidian leading-[1.08] tracking-tight mb-6">
          {title}
        </h1>
        <p className="font-sans text-lg text-on-surface-variant leading-relaxed opacity-80">
          {description}
        </p>
      </motion.div>
    </section>
  );
}
