'use client';

import { motion } from 'motion/react';
import { Image, Wand2, Send, Play, ChevronRight, Heart } from 'lucide-react';
import SoftButton from '@/components/ui/SoftButton';
import { fadeUp, slideInLeft, viewportOnce } from '@/lib/motion';

const STEPS = [
  {
    id: 1,
    title: 'Chọn mẫu',
    description: 'Kho mẫu đa dạng, cập nhật liên tục với nhiều chủ đề và phong cách khác nhau.',
    icon: Image,
  },
  {
    id: 2,
    title: 'Cá nhân hóa',
    description: 'Tùy chỉnh ảnh và nội dung dễ dàng với giao diện trực quan, thân thiện với người dùng.',
    icon: Wand2,
  },
  {
    id: 3,
    title: 'Gửi thiệp',
    description: 'Chia sẻ qua Zalo, Messenger ngay lập tức mà không cần tải về, đảm bảo thiệp đến tay khách mời nhanh chóng và tiện lợi.',
    icon: Send,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-surface/80 overflow-hidden relative scroll-mt-28">
      <div className="px-6 md:px-20 max-w-[1200px] mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0}
            className="font-sans text-4xl md:text-5xl font-bold text-obsidian mb-4"
          >
            Tạo thiệp cưới online trong{' '}
            <motion.span
              className="text-brand-primary italic font-serif inline-block"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              10 phút
            </motion.span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.1}
            className="font-sans text-on-surface-variant opacity-70 text-lg"
          >
            Dễ dàng thao tác · Kho mẫu đa dạng, cập nhật liên tục
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="absolute left-7 top-10 bottom-10 w-[3px] bg-gradient-to-b from-brand-primary/20 via-brand-primary/60 to-brand-primary/20 rounded-full timeline-line" />

            <div className="space-y-16">
              {STEPS.map((step, idx) => (
                <motion.div
                  key={step.id}
                  variants={slideInLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  custom={idx * 0.15}
                  className="relative flex gap-10 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    className="relative z-10 flex-shrink-0 w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-soft-lg group-hover:shadow-glow-primary transition-shadow duration-500"
                  >
                    <step.icon size={24} />
                  </motion.div>

                  <motion.div
                    className="pt-1 card-elevated p-6 -ml-2 flex-1 !rounded-2xl !shadow-soft-md group-hover:!shadow-card-hover"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="font-sans text-xs font-extrabold text-brand-primary uppercase tracking-[0.2em] block mb-2 opacity-80">
                      Bước {step.id}
                    </span>
                    <h3 className="font-sans text-2xl font-bold text-obsidian mb-3 tracking-tight">{step.title}</h3>
                    <p className="font-sans text-on-surface-variant leading-relaxed opacity-70 max-w-sm">
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="aspect-[9/16] max-w-[400px] mx-auto rounded-[3rem] overflow-hidden shadow-soft-xl border-[10px] border-obsidian relative bg-slate-900"
            >
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"
                alt="WeddingLove Tutorial"
                className="w-full h-full object-cover opacity-60 transition-opacity duration-500 hover:opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 rounded-full bg-white/25 backdrop-blur-xl border border-white/40 flex items-center justify-center text-white cursor-pointer shadow-soft-lg"
                >
                  <Play size={40} fill="currentColor" />
                </motion.div>
              </div>

              <div className="absolute top-6 left-6 flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-white/25 backdrop-blur-md flex items-center justify-center shadow-soft-sm">
                  <Heart size={16} fill="white" className="text-white" />
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-white/25 backdrop-blur-md text-[10px] text-white font-bold shadow-soft-sm">
                  MIỄN PHÍ Tạo Thiệp Cưới
                </div>
              </div>
            </motion.div>

            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] bg-blue-100/60 rounded-full blur-3xl animate-pulse-soft" />
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
          className="mt-24 text-center"
        >
          <SoftButton variant="primary" icon={<ChevronRight size={24} />} className="mx-auto">
            Bắt đầu tạo thiệp
          </SoftButton>
          <p className="mt-4 font-sans text-on-surface-variant italic opacity-60 text-sm">
            Xem hướng dẫn chi tiết
          </p>
        </motion.div>
      </div>
    </section>
  );
}
