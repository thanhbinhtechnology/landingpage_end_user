'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2 } from 'lucide-react';
import PageShell from '@/components/layout/page-shell';
import PageHero from '@/components/ui/page-hero';
import SoftButton from '@/components/ui/SoftButton';
import { CONTACT_CHANNELS, CONTACT_TOPICS, OFFICE_HOURS } from '@/lib/contact';
import { fadeUp, viewportOnce } from '@/lib/motion';

type FormState = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  topic: CONTACT_TOPICS[0],
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageShell>
      <main className="pt-28 pb-20">
        <PageHero
          badge="Liên hệ"
          breadcrumbLabel="Liên hệ"
          title={
            <>
              Chúng tôi luôn{' '}
              <span className="font-serif italic text-brand-primary font-medium">sẵn sàng</span> hỗ trợ
            </>
          }
          description="Gửi câu hỏi, yêu cầu tư vấn gói dịch vụ hoặc hỗ trợ kỹ thuật — WeddingLove phản hồi nhanh chóng và tận tâm."
        />

        {/* Contact channels */}
        <section className="px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CHANNELS.map((ch, idx) => (
              <motion.a
                key={ch.id}
                href={ch.href}
                target={ch.id === 'zalo' ? '_blank' : undefined}
                rel={ch.id === 'zalo' ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: idx * 0.08, duration: 0.65 }}
                whileHover={{ y: -6 }}
                className="group rounded-[1.5rem] bg-white/90 backdrop-blur-md border border-white/80 shadow-soft-md hover:shadow-card-hover p-6 transition-all duration-400"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-secondary flex items-center justify-center text-brand-primary mb-4 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-400">
                  <ch.icon size={22} />
                </div>
                <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                  {ch.label}
                </p>
                <p className="font-sans font-bold text-obsidian mb-1">{ch.value}</p>
                <p className="font-sans text-xs text-on-surface-variant opacity-70">{ch.description}</p>
              </motion.a>
            ))}
          </div>
        </section>

        <div className="px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.section
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="rounded-[2rem] bg-white/90 backdrop-blur-md border border-white/80 shadow-soft-xl p-8 md:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 size={56} className="text-brand-primary mx-auto mb-6" />
                  <h2 className="font-sans text-2xl font-bold text-obsidian mb-3">
                    Đã gửi thành công!
                  </h2>
                  <p className="font-sans text-on-surface-variant opacity-80 mb-8 max-w-sm mx-auto">
                    Cảm ơn bạn đã liên hệ. Đội ngũ WeddingLove sẽ phản hồi trong thời gian sớm nhất.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(initialForm);
                    }}
                    className="text-brand-primary font-semibold text-sm hover:underline"
                  >
                    Gửi tin nhắn khác
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-sans text-xl font-bold text-obsidian mb-6">
                    Gửi tin nhắn cho chúng tôi
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="font-sans text-sm font-semibold text-obsidian mb-2 block">
                        Họ và tên *
                      </span>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Nguyễn Văn A"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white font-sans text-sm focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                      />
                    </label>
                    <label className="block">
                      <span className="font-sans text-sm font-semibold text-obsidian mb-2 block">
                        Số điện thoại
                      </span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="09xx xxx xxx"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white font-sans text-sm focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="font-sans text-sm font-semibold text-obsidian mb-2 block">
                      Email *
                    </span>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ban@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white font-sans text-sm focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                    />
                  </label>

                  <label className="block">
                    <span className="font-sans text-sm font-semibold text-obsidian mb-2 block">
                      Chủ đề
                    </span>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white font-sans text-sm focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                    >
                      {CONTACT_TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="font-sans text-sm font-semibold text-obsidian mb-2 block">
                      Nội dung *
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Mô tả yêu cầu của bạn..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200/80 bg-white font-sans text-sm resize-none focus:outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/10 transition-all"
                    />
                  </label>

                  <SoftButton type="submit" variant="primary" className="w-full !mt-2">
                    <span className="flex items-center justify-center gap-2">
                      Gửi liên hệ
                      <Send size={18} />
                    </span>
                  </SoftButton>
                </form>
              )}
            </div>
          </motion.section>

          {/* Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="rounded-[1.5rem] bg-brand-primary/5 border border-brand-primary/10 p-8 shadow-soft-sm">
              <h3 className="font-sans font-bold text-obsidian mb-4">Giờ làm việc</h3>
              <ul className="space-y-3">
                {OFFICE_HOURS.map((row) => (
                  <li key={row.day} className="flex justify-between text-sm">
                    <span className="text-on-surface-variant">{row.day}</span>
                    <span className="font-semibold text-obsidian">{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] bg-white/80 backdrop-blur-sm border border-white/60 shadow-soft-md p-8">
              <h3 className="font-sans font-bold text-obsidian mb-3">Cần gấp?</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed opacity-80 mb-5">
                Gọi hotline hoặc nhắn Zalo để được hỗ trợ ngay trong ngày cưới của bạn.
              </p>
              <SoftButton variant="primary" href="tel:19001234" className="w-full !py-3.5 !text-sm">
                Gọi 1900 1234
              </SoftButton>
            </div>

            <div className="rounded-[1.5rem] overflow-hidden shadow-soft-lg aspect-[4/3] bg-gradient-to-br from-brand-secondary via-white to-pink-50 flex items-center justify-center">
              <div className="text-center p-6">
                <p className="font-serif text-3xl text-brand-primary italic mb-2">WeddingLove</p>
                <p className="font-sans text-xs text-on-surface-variant">
                  TP. Hồ Chí Minh, Việt Nam
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>
    </PageShell>
  );
}
