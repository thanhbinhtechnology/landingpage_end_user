'use client';

import { motion } from 'motion/react';
import { Send, Sparkles } from 'lucide-react';
import SoftButton from '@/components/ui/SoftButton';
import { fadeUp, viewportOnce } from '@/lib/motion';

export default function PromoCTA() {
  return (
    <section className="py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -4 }}
        className="max-w-[1200px] mx-auto rounded-[3rem] bg-gradient-to-br from-white via-blue-50/30 to-pink-50/20 border border-white/80 shadow-soft-xl p-12 md:p-20 text-center relative overflow-hidden"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-0 right-0 w-72 h-72 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.45, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 left-0 w-72 h-72 bg-pink-100/50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"
        />

        {/* Floating sparkles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-brand-primary/20"
            style={{ top: `${20 + i * 15}%`, left: `${10 + i * 18}%` }}
            animate={{ y: [0, -15, 0], opacity: [0.2, 0.6, 0.2], rotate: [0, 180, 360] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
          >
            <Sparkles size={16 + i * 2} />
          </motion.div>
        ))}

        <div className="relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0}
            className="badge-soft text-brand-primary mb-8 mx-auto"
          >
            ✨ Tạo thiệp cưới chỉ trong vài phút
          </motion.div>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.1}
            className="font-sans text-4xl md:text-6xl font-bold text-obsidian mb-8 tracking-tight"
          >
            Tạo thiệp cưới online <br className="hidden md:block" /> dễ dàng hơn
          </motion.h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.2}
            className="font-sans text-lg text-on-surface-variant max-w-2xl mx-auto mb-12 leading-relaxed opacity-70"
          >
            Chọn mẫu thiệp đẹp, chỉnh sửa thông tin, gửi lời mời bằng link và lưu giữ lời chúc từ khách mời.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0.3}
          >
            <SoftButton variant="primary" icon={<Send size={20} />} className="mx-auto">
              Bắt đầu tạo thiệp cưới
            </SoftButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
