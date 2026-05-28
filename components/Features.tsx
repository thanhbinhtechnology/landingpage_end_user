'use client';

import { motion } from 'motion/react';
import { Sparkles, Palette, Mail, BarChart3 } from 'lucide-react';
import { FEATURES } from '@/lib/data';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

const iconMap = {
  Sparkles: Sparkles,
  Palette: Palette,
  Mail: Mail,
  BarChart3: BarChart3,
};

export default function Features() {
  return (
    <section id="features" className="py-28 bg-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-96 h-96 bg-blue-100 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-pink-50 rounded-full blur-[120px]"
        />
      </div>

      <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center mb-24 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
        >
          <motion.span
            className="badge-soft text-brand-primary mb-4"
            whileHover={{ scale: 1.03 }}
          >
            Our Advantage
          </motion.span>
          <h2 className="section-title italic">Nâng Tầm Trải Nghiệm Khách Mời</h2>
        </motion.div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="px-6 md:px-20 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
      >
        {FEATURES.map((feature, idx) => {
          const Icon = iconMap[feature.icon as keyof typeof iconMap];
          return (
            <motion.div
              key={feature.id}
              variants={fadeUp}
              custom={idx * 0.1}
              whileHover={{
                y: -10,
                transition: { type: 'spring', stiffness: 300, damping: 20 },
              }}
              className="glass-card p-10 rounded-[2rem] group cursor-default"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="mb-10 w-16 h-16 border border-blue-100/80 rounded-2xl flex items-center justify-center text-brand-primary bg-white/50 shadow-soft-sm group-hover:bg-brand-primary group-hover:text-white group-hover:border-transparent group-hover:shadow-glow-primary transition-all duration-500"
              >
                {Icon && <Icon size={28} strokeWidth={1.5} />}
              </motion.div>
              <h3 className="font-serif text-xl mb-4 text-obsidian">{feature.title}</h3>
              <p className="font-sans text-sm leading-relaxed text-on-surface-variant opacity-80">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
