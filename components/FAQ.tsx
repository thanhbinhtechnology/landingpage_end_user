'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus, Send, ShieldCheck, Sparkles } from 'lucide-react';
import { FAQS } from '@/lib/data';
import { slideInLeft, viewportOnce } from '@/lib/motion';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section id="faq" className="py-28 bg-gradient-to-b from-blue-50/40 via-white/50 to-blue-50/30 relative overflow-hidden scroll-mt-28">
      <div className="absolute top-20 right-0 w-72 h-72 bg-brand-secondary/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="px-6 md:px-20 max-w-[1440px] mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            custom={0}
          >
            <motion.div
              className="badge-soft text-brand-primary mb-8"
              whileHover={{ y: -2 }}
            >
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-brand-primary"
              />
              FAQ · WEDDINGLOVE
            </motion.div>

            <h2 className="font-sans text-4xl md:text-5xl font-bold text-obsidian mb-8 tracking-tight">
              Các câu hỏi thường gặp
            </h2>

            <p className="font-sans text-base text-on-surface-variant max-w-lg mb-12 leading-relaxed opacity-80">
              Tất cả thắc mắc về việc tạo thiệp cưới online, gửi thiệp, nhận quà mừng và quản lý khách mời trên WeddingLove đều được giải đáp tại đây.
            </p>

            <div className="grid grid-cols-2 gap-5 mb-12">
              {[
                { icon: Sparkles, label: 'Trải nghiệm hiện đại', sub: 'Thiệp online, quà online' },
                { icon: ShieldCheck, label: 'Bảo mật & minh bạch', sub: 'Theo dõi quà tặng dễ dàng' },
              ].map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  whileHover={{ y: -6, boxShadow: '0 20px 50px -12px rgba(35,93,230,0.15)' }}
                  className="bg-white/90 backdrop-blur-sm p-6 rounded-[1.5rem] border border-white/60 shadow-soft-md transition-all duration-400"
                >
                  <div className="text-brand-primary mb-4 opacity-50">
                    <card.icon size={24} />
                  </div>
                  <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">
                    {card.label}
                  </span>
                  <span className="text-sm font-bold text-obsidian">{card.sub}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ x: 4 }}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
                Cần hỗ trợ thêm?
              </span>
              <div className="bg-white px-6 py-3 rounded-full border border-slate-100/80 shadow-soft-md flex items-center gap-3 group-hover:border-brand-primary/50 group-hover:shadow-soft-lg transition-all duration-400">
                <span className="text-sm font-bold text-obsidian">Liên hệ hỗ trợ</span>
                <Send size={16} className="text-brand-primary transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white/90 backdrop-blur-md rounded-[2.5rem] border border-white/60 shadow-soft-xl overflow-hidden"
          >
            <div className="divide-y divide-slate-100/80">
              {FAQS.map((faq, idx) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ delay: idx * 0.06 }}
                  className="group"
                >
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full flex justify-between items-center px-8 md:px-10 py-7 text-left focus:outline-none transition-colors duration-300 hover:bg-blue-50/30"
                  >
                    <span
                      className={`font-sans text-base md:text-lg font-bold transition-colors duration-300 ${
                        openId === faq.id ? 'text-brand-primary' : 'text-obsidian group-hover:text-brand-primary'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openId === faq.id ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="flex-shrink-0 ml-4 w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors duration-300"
                    >
                      {openId === faq.id ? (
                        <Minus size={18} className="text-brand-primary" />
                      ) : (
                        <Plus size={18} className="text-slate-400 group-hover:text-brand-primary" />
                      )}
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 md:px-10 pb-8 font-sans text-on-surface-variant leading-relaxed opacity-75">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
