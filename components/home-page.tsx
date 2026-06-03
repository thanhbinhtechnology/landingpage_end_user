'use client';

import PageShell from '@/components/layout/page-shell';
import Hero from '@/components/Hero';
import TemplateGallery from '@/components/TemplateGallery';
import Stats from '@/components/Stats';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import FAQ from '@/components/FAQ';
import PromoCTA from '@/components/PromoCTA';
import type { Template } from '@/lib/types';

interface HomePageProps {
  templates: Template[];
}

export default function HomePage({ templates }: HomePageProps) {
  return (
    <PageShell>
      <main>
        <Hero />
        <TemplateGallery templates={templates} />
        <Stats />
        <HowItWorks />
        <Features />
        <FAQ />
        <PromoCTA />
      </main>
    </PageShell>
  );
}
