'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY } from '@/lib/data';
import SoftButton from '@/components/ui/SoftButton';
import { fadeUp, viewportOnce } from '@/lib/motion';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 40, damping: 20 });
  const rounded = useTransform(spring, (v) => Math.round(v));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          motionVal.set(value);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [motionVal, value]);

  useEffect(() => {
    const unsub = rounded.on('change', (v) => {
      if (ref.current) ref.current.textContent = `${v}+`;
    });
    return unsub;
  }, [rounded]);

  return <span ref={ref}>0+</span>;
}

export default function Stats() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.75;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  }, []);

  return (
    <section id="stories" className="py-24 md:py-28 bg-white overflow-hidden relative scroll-mt-28">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[min(600px,90vw)] h-[280px] bg-brand-secondary/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-6 mb-6"
          >
            <span className="font-serif text-[72px] sm:text-[96px] md:text-[120px] font-bold text-brand-primary leading-none italic select-none tabular-nums">
              <AnimatedNumber value={999} />
            </span>
            <div className="text-center md:text-left">
              <h2 className="font-sans text-xl sm:text-2xl md:text-[1.75rem] font-extrabold text-obsidian uppercase tracking-tight leading-tight">
                Chiếc thiệp online
              </h2>
              <h2 className="font-sans text-xl sm:text-2xl md:text-[1.75rem] font-extrabold text-obsidian uppercase tracking-tight leading-tight">
                đã chia sẻ thành công
              </h2>
            </div>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-sans text-on-surface-variant max-w-xl mx-auto text-base md:text-lg leading-relaxed opacity-70"
          >
            Lời mời tham dự sự kiện bằng thiệp online phù hợp với mọi mạng xã hội và nền tảng trò chuyện trực tuyến
          </motion.p>
        </div>

        {/* Gallery */}
        <div className="relative mb-14">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-20 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Nav buttons */}
          <div className="hidden md:flex absolute inset-y-0 left-0 right-0 items-center justify-between z-20 pointer-events-none px-1">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('left')}
              aria-label="Xem trước"
              className="pointer-events-auto w-11 h-11 rounded-full bg-white shadow-soft-lg border border-slate-100/80 flex items-center justify-center text-obsidian hover:bg-brand-primary hover:text-white hover:border-transparent transition-colors duration-300"
            >
              <ChevronLeft size={22} strokeWidth={2} />
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll('right')}
              aria-label="Xem tiếp"
              className="pointer-events-auto w-11 h-11 rounded-full bg-white shadow-soft-lg border border-slate-100/80 flex items-center justify-center text-obsidian hover:bg-brand-primary hover:text-white hover:border-transparent transition-colors duration-300"
            >
              <ChevronRight size={22} strokeWidth={2} />
            </motion.button>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-5 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar scroll-smooth justify-start md:justify-center px-1"
          >
            {GALLERY.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: idx * 0.07, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="flex-shrink-0 w-[220px] sm:w-[240px] md:w-[260px] snap-center group"
              >
                <div className="relative aspect-[3/4] rounded-[1.25rem] md:rounded-[1.5rem] overflow-hidden shadow-soft-lg ring-1 ring-slate-100/80 bg-slate-100 transition-shadow duration-500 group-hover:shadow-card-hover">
                  <img
                    src={item.image}
                    alt={item.couple}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent opacity-80" />
                  <p className="absolute bottom-0 inset-x-0 px-4 py-4 font-sans text-sm font-semibold text-white text-center tracking-wide">
                    {item.couple}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col items-center gap-4"
        >
          <SoftButton variant="primary" className="min-w-[260px]">
            Tạo thiệp của bạn ngay
          </SoftButton>
          <p className="font-sans text-sm text-on-surface-variant/60">
            Miễn phí · Không cần thẻ tín dụng
          </p>
        </motion.div>
      </div>
    </section>
  );
}
