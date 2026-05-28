'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { TEMPLATES } from '@/lib/templates';
import SoftButton from '@/components/ui/SoftButton';
import { fadeUp, viewportOnce } from '@/lib/motion';

export default function TemplateGallery() {
  const [activeIndex, setActiveIndex] = useState(2);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TEMPLATES.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + TEMPLATES.length) % TEMPLATES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="templates" className="py-28 bg-white/50 backdrop-blur-sm overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-secondary/20 to-transparent pointer-events-none" />

      <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center mb-16 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
        >
          <h2 className="section-title mb-4 italic">
            Mẫu thiệp cưới online{' '}
            <span className="text-brand-primary not-italic underline decoration-brand-primary/30 underline-offset-[12px] decoration-4">
              đẹp nhất
            </span>
          </h2>
          <p className="font-sans text-on-surface-variant opacity-70 text-lg">
            Khám phá những mẫu thiệp cưới được thiết kế tinh tế và hiện đại
          </p>
        </motion.div>
      </div>

      <div className="relative w-full max-w-[1600px] mx-auto h-[600px] flex items-center justify-center perspective-1000">
        <motion.button
          whileHover={{ scale: 1.12, x: -4 }}
          whileTap={{ scale: 0.95 }}
          onClick={prev}
          className="absolute left-4 md:left-10 z-30 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md shadow-soft-xl flex items-center justify-center text-on-surface hover:bg-brand-primary hover:text-white transition-colors duration-400 border border-white/60"
        >
          <ChevronLeft size={26} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.12, x: 4 }}
          whileTap={{ scale: 0.95 }}
          onClick={next}
          className="absolute right-4 md:right-10 z-30 w-14 h-14 rounded-2xl bg-white/90 backdrop-blur-md shadow-soft-xl flex items-center justify-center text-on-surface hover:bg-brand-primary hover:text-white transition-colors duration-400 border border-white/60"
        >
          <ChevronRight size={26} />
        </motion.button>

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            {TEMPLATES.map((template, idx) => {
              let position = idx - activeIndex;
              if (position < -2) position += TEMPLATES.length;
              if (position > 2) position -= TEMPLATES.length;

              const isActive = position === 0;
              const isVisible = Math.abs(position) <= 2;
              if (!isVisible) return null;

              return (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, scale: 0.75, rotateY: position * -30 }}
                  animate={{
                    opacity: isActive ? 1 : 0.55 - Math.abs(position) * 0.12,
                    scale: isActive ? 1 : 0.82 - Math.abs(position) * 0.04,
                    x: position * 320,
                    z: -Math.abs(position) * 180,
                    rotateY: position * -18,
                    zIndex: 20 - Math.abs(position),
                    filter: isActive ? 'blur(0px) brightness(1)' : 'blur(3px) brightness(0.92)',
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 55,
                    damping: 18,
                    mass: 0.9,
                  }}
                  whileHover={isActive ? { y: -12, transition: { duration: 0.35 } } : {}}
                  className="absolute w-[300px] md:w-[380px] h-[540px]"
                >
                  <div className="w-full h-full rounded-[2rem] md:rounded-[2.5rem] shadow-soft-xl overflow-hidden bg-white border border-white/40 ring-1 ring-slate-100/50">
                    <img
                      src={template.image}
                      alt={template.title}
                      className="w-full h-full object-cover select-none transition-transform duration-700 hover:scale-105"
                    />
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                        >
                          <h3 className="text-white font-serif text-2xl mb-1">{template.title}</h3>
                          <p className="text-white/75 text-sm font-sans line-clamp-1">{template.description}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-14 flex flex-col items-center gap-12 relative z-10">
        <div className="flex gap-3 items-center">
          {TEMPLATES.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                width: activeIndex === idx ? 40 : 10,
                backgroundColor: activeIndex === idx ? '#235DE6' : '#E9EFFF',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="h-2.5 rounded-full"
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          className="text-center"
        >
          <SoftButton variant="primary" href="/mau-thiep" icon={<ChevronRight size={20} />}>
            Xem tất cả mẫu thiệp
          </SoftButton>
          <p className="mt-6 font-sans text-on-surface-variant opacity-60 text-sm">
            Những mẫu thiệp độc đáo đang chờ bạn
          </p>
        </motion.div>
      </div>
    </section>
  );
}
