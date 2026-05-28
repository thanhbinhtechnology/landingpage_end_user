'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Sparkles } from 'lucide-react';
import Image from 'next/image';
import type { Template } from '@/lib/types';
import SoftButton from '@/components/ui/SoftButton';

interface TemplateCardProps {
  template: Template;
  index: number;
}

export default function TemplateCard({ template, index }: TemplateCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 4) * 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[3/4] rounded-[1.5rem] overflow-hidden shadow-soft-lg ring-1 ring-slate-100/80 bg-brand-secondary mb-5 transition-shadow duration-500 group-hover:shadow-card-hover">
        {!imgError ? (
          <Image
            src={template.image}
            alt={template.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-secondary to-blue-100">
            <span className="font-serif text-2xl text-brand-primary/40 italic">WeddingLove</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-90" />

        {template.isPremium && (
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-brand-primary shadow-soft-sm">
            <Crown size={12} />
            Premium
          </div>
        )}

        <div className="absolute bottom-0 inset-x-0 p-5">
          <h3 className="font-serif text-xl text-white mb-1">{template.title}</h3>
          <p className="font-sans text-sm text-white/75 line-clamp-2">{template.description}</p>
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
