'use client';

import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useCallback, useMemo } from 'react';
import SoftButton from '@/components/ui/SoftButton';
import { fadeUp, viewportOnce } from '@/lib/motion';
import type { Template } from '@/lib/types';
import { formatCoupleLine, getTemplatePreviewSrc } from '@/lib/template-display';
import TemplatePreviewImage from '@/components/templates/template-preview-image';

interface TemplateGalleryProps {
  templates: Template[];
}

/** Thời gian giữ mỗi slide trước khi tự chuyển sang mẫu tiếp theo */
const AUTO_ADVANCE_MS = 9000;

const CAROUSEL_TRANSITION = {
  type: 'spring' as const,
  stiffness: 38,
  damping: 26,
  mass: 1.15,
};

export default function TemplateGallery({ templates }: TemplateGalleryProps) {
  const count = templates.length;
  const [activeIndex, setActiveIndex] = useState(() =>
    count > 0 ? Math.min(2, count - 1) : 0,
  );

  useEffect(() => {
    if (count === 0) {
      setActiveIndex(0);
      return;
    }
    setActiveIndex((prev) => Math.min(prev, count - 1));
  }, [count]);

  const next = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count < 2) return;
    const timer = setInterval(next, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [next, count]);

  const visibleTemplates = useMemo(() => templates, [templates]);

  if (count === 0) {
    return (
      <section id="templates" className="py-28 bg-white/50 backdrop-blur-sm">
        <div className="px-6 md:px-20 max-w-[1440px] mx-auto text-center">
          <h2 className="section-title mb-4 italic">
            Mẫu thiệp cưới online{' '}
            <span className="text-brand-primary not-italic">đẹp nhất</span>
          </h2>
          <p className="font-sans text-on-surface-variant opacity-70 text-lg mb-8">
            Khám phá những mẫu thiệp cưới được thiết kế tinh tế và hiện đại
          </p>
          <p className="text-on-surface-variant/60 text-sm">
            Đang cập nhật mẫu thiệp. Vui lòng thử lại sau.
          </p>
        </div>
      </section>
    );
  }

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
        {count > 1 && (
          <>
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
          </>
        )}

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleTemplates.map((template, idx) => {
              let position = idx - activeIndex;
              if (count > 1) {
                if (position < -2) position += count;
                if (position > 2) position -= count;
              } else {
                position = 0;
              }

              const isActive = position === 0;
              const isVisible = count === 1 || Math.abs(position) <= 2;
              if (!isVisible) return null;

              const coupleLine = formatCoupleLine(template);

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
                    filter: isActive ? 'none' : 'brightness(0.92)',
                  }}
                  transition={CAROUSEL_TRANSITION}
                  whileHover={isActive ? { y: -12, transition: { duration: 0.35 } } : {}}
                  className="absolute w-[300px] md:w-[380px] h-[540px]"
                >
                  <div className="group/preview w-full h-full rounded-[2rem] md:rounded-[2.5rem] shadow-soft-xl overflow-hidden bg-white border border-white/40 ring-1 ring-slate-100/50 relative isolate [transform:translateZ(0)]">
                    <TemplatePreviewImage
                      src={getTemplatePreviewSrc(template)}
                      alt={template.title}
                      className="absolute inset-0"
                      scrollDuration={9}
                    />
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none z-10"
                        >
                          <h3 className="text-white font-serif text-2xl mb-1">{template.title}</h3>
                          {coupleLine && (
                            <p className="text-white/90 text-sm font-sans mb-1">{coupleLine}</p>
                          )}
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
        {count > 1 && (
          <div className="flex gap-3 items-center">
            {visibleTemplates.map((_, idx) => (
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
        )}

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
