'use client';

import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface PageShellProps {
  children: ReactNode;
}

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen page-ambient font-sans selection:bg-brand-primary/10 selection:text-brand-primary overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden>
        <div className="orb w-[500px] h-[500px] bg-blue-200/30 -top-32 -right-32" />
        <div className="orb w-[400px] h-[400px] bg-pink-100/40 bottom-20 -left-20" style={{ animationDelay: '3s' }} />
        <div className="orb w-[300px] h-[300px] bg-brand-secondary/50 top-1/2 right-1/4" style={{ animationDelay: '6s' }} />
      </div>

      <div className="relative z-10">
        <Header />
        {children}
        <Footer />
      </div>
    </div>
  );
}
