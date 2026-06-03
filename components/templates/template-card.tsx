'use client';

import { motion } from 'motion/react';
import { Crown, Sparkles } from 'lucide-react';
import type { Template } from '@/lib/types';
import { formatCoupleLine, getTemplatePreviewSrc } from '@/lib/template-display';
import SoftButton from '@/components/ui/SoftButton';
import TemplatePreviewImage from '@/components/templates/template-preview-image';

interface TemplateCardProps {
  template: Template;
  index: number;
}

export default function TemplateCard({ template, index }: TemplateCardProps) {
  const coupleLine = formatCoupleLine(template);
  const previewSrc = getTemplatePreviewSrc(template);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[3/4] rounded-[1.5rem] overflow-hidden shadow-soft-lg ring-1 ring-slate-100/80 bg-brand-secondary mb-5 transition-shadow duration-500 group-hover:shadow-card-hover isolate">
        <TemplatePreviewImage
          src={previewSrc}
          alt={template.title}
          className="absolute inset-0"
          scrollDuration={8}
        />

        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {template.isPremium && (
          <div className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-brand-primary shadow-soft-sm">
            <Crown size={12} />
            Premium
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 p-5 z-10 pointer-events-none">
          <h3 className="font-serif text-xl text-white mb-1">{template.title}</h3>
          {coupleLine && (
            <p className="font-sans text-sm text-white/90 mb-1">{coupleLine}</p>
          )}
          <p className="font-sans text-xs text-white/70 line-clamp-2">{template.description}</p>
        </div>
      </div>

      <SoftButton variant="secondary" className="w-full !py-3.5 !text-sm" href="#">
        <span className="flex items-center justify-center gap-2">
          <Sparkles size={16} className="text-brand-primary" />
          Dùng mẫu này
        </span>
      </SoftButton>
    </motion.article>
  );
}
