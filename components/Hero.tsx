'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import SoftButton from '@/components/ui/SoftButton';

const easeSoft = [0.22, 1, 0.36, 1] as const;

const HERO_GRID_IMAGES = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDNfN9ePDWtFMF8Ev922a6_QHxiXe7QHd8Fyi2B61Zd4GOAj-ukcL2pNOeBuXkJ72s_P6XceICcBhv6phe7eOlarjjNLDOTyw9966fd5rfybWySGtzHxg5_M8iSRe-Muh2LrhKbQd2tvVhdwQIj740HSeWWLyiSK8BwlxHBqiudzz0Ovcv51wKcp2tciVHnFh29HBYyn4Ocd2NEmESbGMo9cyusZTNqQr9a46xHAg2e5H1sc8sbpGvrqhTJ7LcB10mX1rBQ6im9KKUe",
  "https://lh3.googleusercontent.com/aida/ADBb0uhxFIXqNOjDxfPAz5Cwb646O7rkRzUKWTlm6bTgH9ddbWr_9sd3az7tAJFLUdnsaexrU4rOKYirg4mgdNHE6D343VZ_1vKBQu3sCfQC2q4S26HiAQA3WLY0tOyN6bkzTQSoDjAsBtul_O5liDSe7vCe0a0dp4-fAwe4dKsBlugQZyGha6E3R9EtNDy-yQqDxHKsgfAGoJjEKYlxokZveh38IPkBSA2RJHUCXYdFbrbJBkHXT5jouxQ2hV_F",
  "https://lh3.googleusercontent.com/aida/ADBb0ujVEqv2Ww9_kwr2-xC10cOAqDjNpdbvJTBu3RXlycdk6kAJ0guAPBLTMf6hQRO88F1U_F-_IXBa9BRsB81RTXXMwJPE3l5y47dUEW9LfruSNNHdjDIwxwVsXpkl0aSwawgxyXXG5_OuxzxmlKHDzkJeV5tSvUjlH3Ji8guWQzYrQC9D3PVnsJJMZxjALfGuSFwsnJZuQhsCVDk7jkvUhAIwcaW96C9-cDaZ5iDBYYEPyj45RZijhnudXwyi",
  "https://lh3.googleusercontent.com/aida/ADBb0ujtgX-Vpn1WZT4xTos_UGRTS9vYYk48jDm7GTwaKIVF-9zdPqnKXmC2PmBaRYOqo5oCjbwSorMyE3X48kaii93rKzbeZejzI2aCEu0-LongmhUG9MyMm1YRM7Ow6T03FX3xg8T2g-zHz4KpkgYKCKsJmYN-Z-ARNVP_B-rzpAb__dtzWqGkAsieN840ZTnL3gUppylN3MdsgFnQd_gk8l471dOVAAVc8lW08sSD8HJ2MlD9o9IlGWOwjqAQ",
  "https://lh3.googleusercontent.com/aida/ADBb0uiA-GRj9WzM-83FQZexKn-motAlyaT-loMk-9hg4dxk3-PHi9gERzmAWAn6MPW0V0cS6ECIYSoU-H3N2xP8qsnknFcsCEhQKqwAqIo-C0y0UqL2kWf69P3_LwfnqPEGAyjMxNV_iDbBOflQfQCghp6VFxfT6Or66UH8B8sX3M29_DY9RoAXA4UiiELyTAHPGsevFbXpIHpjqf42KdbbHvkoqUZv9SVTl11BGAB6-_sZj-h9d-5LEvbIGlPJ",
  "https://lh3.googleusercontent.com/aida/ADBb0ui9F22Y8NXDa-iYlHmp0Sqb5Y_eaKA3bJAfMGvR9hcFf95sLclQprPpZZ_N_MJX3rRFA8TR3ahFqqy7AZjkHmJMcUryKUybpLMXGTb4ksJhzxju8I3dJzp0mosnmH8TvKeq8carB97hvB099bF3m6OOJN-tHLeqEig46wVjj8VI65MuyxoxPTzKNuC58qFNFmyGMjnIjv0UzPYEVLJbY71dA07hj_huEZSEZr8V4YmftUFWP40nEJ7JB9AQ",
];

const collageCards = [
  { img: 0, className: 'col-span-6 row-span-8', rounded: 'rounded-[2rem]', delay: 0.4, float: 'animate-float' },
  { img: 1, className: 'col-span-6 row-span-5', rounded: 'rounded-[1.5rem]', delay: 0.55, float: 'animate-float-delayed' },
  { img: 2, className: 'col-span-5 row-span-4 col-start-8 row-start-6', rounded: 'rounded-[1.5rem]', delay: 0.7, float: 'animate-float-slow' },
  { img: 3, className: 'col-span-4 row-span-4 col-start-2 row-start-9', rounded: 'rounded-[1.5rem]', delay: 0.85, float: 'animate-float' },
  { img: 4, className: 'col-span-3 row-span-3 col-start-6 row-start-9', rounded: 'rounded-2xl border-4 border-white', delay: 1, float: 'animate-float-delayed' },
];

const fadeUpItem = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: easeSoft },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none animate-pulse-soft" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[35%] h-[35%] bg-pink-50/50 rounded-full blur-[120px] pointer-events-none animate-pulse-soft" style={{ animationDelay: '2s' }} />

      <div className="px-6 md:px-20 max-w-[1440px] mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: text & buttons — always visible, explicit motion props */}
        <div className="relative z-20">
          <motion.div
            {...fadeUpItem(0)}
            className="badge-soft text-brand-primary mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary" />
            </span>
            Thế hệ thiệp cưới mới
          </motion.div>

          <motion.h1
            {...fadeUpItem(0.1)}
            className="font-sans text-5xl md:text-6xl lg:text-[72px] font-bold text-obsidian leading-[1.05] mb-8 tracking-[-0.04em]"
          >
            Đổi mới cách gửi <br />
            lời mời{' '}
            <motion.span
              className="font-serif italic text-brand-primary font-medium tracking-normal inline-block"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              đám cưới
            </motion.span>{' '}
            <br />
            với <span className="text-brand-primary">WeddingLove.</span>
          </motion.h1>

          <motion.p
            {...fadeUpItem(0.2)}
            className="font-sans text-lg text-on-surface-variant mb-4 max-w-lg leading-relaxed opacity-80"
          >
            Giải pháp tạo thiệp online đột phá giúp bạn gửi lời mời chuyên nghiệp chỉ qua một đường link, tiết kiệm tối đa chi phí in ấn và thời gian chuẩn bị.
          </motion.p>

          <motion.div
            {...fadeUpItem(0.3)}
            className="flex flex-wrap items-center gap-4 text-sm text-on-surface-variant font-medium opacity-70 mb-12"
          >
            {['Tạo miễn phí', 'Mẫu đa dạng', 'Đẹp mới thanh toán'].map((text, i) => (
              <span
                key={text}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/60 shadow-soft-sm"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                {text}
              </span>
            ))}
          </motion.div>

          <motion.div
            {...fadeUpItem(0.4)}
            className="flex flex-col sm:flex-row gap-5"
          >
            <SoftButton variant="primary">Tạo thiệp ngay</SoftButton>
            <SoftButton variant="secondary" icon={<ArrowRight size={20} />}>
              Xem hướng dẫn
            </SoftButton>
          </motion.div>
        </div>

        {/* Right: collage */}
        <div className="relative h-[650px] lg:h-[750px] w-full hidden lg:block z-10">
          <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 gap-4">
            {collageCards.map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.88, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: card.delay, duration: 1, ease: easeSoft }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.4 } }}
                className={`${card.className} relative image-card ${card.rounded} ${card.float}`}
              >
                <img
                  src={HERO_GRID_IMAGES[card.img]}
                  alt={`Mẫu thiệp ${i + 1}`}
                  className="w-full h-full object-cover"
                />
                {i === 0 && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent rounded-[inherit]" />
                )}
              </motion.div>
            ))}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-24 h-24 grid grid-cols-4 gap-3 opacity-25 pointer-events-none"
            >
              {[...Array(16)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                  className="w-1.5 h-1.5 rounded-full bg-brand-primary"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
