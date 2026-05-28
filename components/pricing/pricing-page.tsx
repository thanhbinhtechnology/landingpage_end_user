'use client';

import { motion } from 'motion/react';
import { Check, X, Sparkles } from 'lucide-react';
import PageShell from '@/components/layout/page-shell';
import PageHero from '@/components/ui/page-hero';
import SoftButton from '@/components/ui/SoftButton';
import { PRICING_PLANS, PRICING_FAQ } from '@/lib/pricing';
import { fadeUp, viewportOnce } from '@/lib/motion';

export default function PricingPage() {
  return (
    <PageShell>
      <main className="pt-28 pb-20">
        <PageHero
          badge="Bảng giá"
          breadcrumbLabel="Gói dịch vụ"
          title={
            <>
              Gói dịch vụ{' '}
              <span className="font-serif italic text-brand-primary font-medium">linh hoạt</span>
            </>
          }
          description="Chọn gói phù hợp ngân sách đám cưới — bắt đầu miễn phí, nâng cấp khi cần. Không phí ẩn, thanh toán một lần."
        />

        {/* Pricing cards */}
        <section className="px-6 md:px-12 lg:px-20 max-w-[1200px] mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: idx * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: plan.highlight ? -10 : -6 }}
                className={`relative flex flex-col rounded-[2rem] p-8 md:p-10 transition-shadow duration-500 ${
                  plan.highlight
                    ? 'bg-brand-primary text-white shadow-glow-primary ring-4 ring-brand-primary/20 scale-[1.02] md:scale-105 z-10'
                    : 'bg-white/90 backdrop-blur-md border border-white/80 shadow-soft-lg hover:shadow-card-hover'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-brand-primary text-[10px] font-bold uppercase tracking-widest shadow-soft-md">
                    {plan.badge}
                  </span>
                )}

                <div className="mb-6">
                  <h2
                    className={`font-sans text-2xl font-bold mb-2 ${
                      plan.highlight ? 'text-white' : 'text-obsidian'
                    }`}
                  >
                    {plan.name}
                  </h2>
                  <p
                    className={`text-sm leading-relaxed ${
                      plan.highlight ? 'text-white/80' : 'text-on-surface-variant opacity-80'
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`font-sans text-4xl md:text-5xl font-bold tracking-tight ${
                        plan.highlight ? 'text-white' : 'text-brand-primary'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span
                      className={`text-sm font-medium ${
                        plan.highlight ? 'text-white/70' : 'text-on-surface-variant'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-10 flex-1">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-3 text-sm">
                      {f.included ? (
                        <Check
                          size={18}
                          className={`flex-shrink-0 mt-0.5 ${
                            plan.highlight ? 'text-white' : 'text-brand-primary'
                          }`}
                          strokeWidth={2.5}
                        />
                      ) : (
                        <X
                          size={18}
                          className={`flex-shrink-0 mt-0.5 opacity-40 ${
                            plan.highlight ? 'text-white/50' : 'text-on-surface-variant'
                          }`}
                        />
                      )}
                      <span
                        className={
                          f.included
                            ? plan.highlight
                              ? 'text-white/95'
                              : 'text-on-surface'
                            : plan.highlight
                              ? 'text-white/40 line-through'
                              : 'text-on-surface-variant/50 line-through'
                        }
                      >
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <SoftButton
                  variant={plan.highlight ? 'secondary' : 'primary'}
                  href={plan.id === 'vip' ? '/lien-he' : '/mau-thiep'}
                  className={`w-full !py-4 ${plan.highlight ? '!bg-white !text-brand-primary hover:!bg-white/95' : ''}`}
                >
                  {plan.cta}
                </SoftButton>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Trust strip */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 md:px-12 lg:px-20 max-w-[900px] mx-auto mb-24"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { n: '999+', l: 'Thiệp đã tạo' },
              { n: '12+', l: 'Mẫu thiệp' },
              { n: '0đ', l: 'Bắt đầu miễn phí' },
              { n: '24/7', l: 'Hỗ trợ online' },
            ].map((item) => (
              <div
                key={item.l}
                className="rounded-2xl bg-white/70 backdrop-blur-sm border border-white/60 shadow-soft-sm py-6 px-4"
              >
                <p className="font-serif text-3xl font-bold text-brand-primary italic">{item.n}</p>
                <p className="font-sans text-xs text-on-surface-variant mt-1 font-medium">{item.l}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* FAQ */}
        <section className="px-6 md:px-12 lg:px-20 max-w-[800px] mx-auto mb-20">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="section-title text-center mb-10"
          >
            Câu hỏi về giá
          </motion.h2>
          <div className="space-y-4">
            {PRICING_FAQ.map((item, idx) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl bg-white/80 backdrop-blur-sm border border-white/60 shadow-soft-sm p-6 md:p-8"
              >
                <h3 className="font-sans font-bold text-obsidian mb-2">{item.q}</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed opacity-80">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="px-6 md:px-12 lg:px-20 max-w-[700px] mx-auto text-center"
        >
          <div className="rounded-[2.5rem] bg-gradient-to-br from-brand-primary to-blue-700 p-10 md:p-14 text-white shadow-glow-primary">
            <Sparkles className="mx-auto mb-4 opacity-80" size={28} />
            <h2 className="font-sans text-2xl md:text-3xl font-bold mb-4">
              Chưa chắc chọn gói nào?
            </h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto">
              Đội ngũ WeddingLove tư vấn miễn phí — giúp bạn chọn gói phù hợp nhất.
            </p>
            <SoftButton variant="secondary" href="/lien-he" className="mx-auto !bg-white !text-brand-primary">
              Liên hệ tư vấn
            </SoftButton>
          </div>
        </motion.section>
      </main>
    </PageShell>
  );
}
