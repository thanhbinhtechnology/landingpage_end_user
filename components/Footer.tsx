'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Globe, Film, Share2, Heart } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/lib/motion';

type FooterLink = { label: string; href: string };

const footerLinks: Record<string, FooterLink[]> = {
  'Sản phẩm': [
    { label: 'Mẫu thiệp cưới', href: '/mau-thiep' },
    { label: 'Thiệp đính hôn', href: '/mau-thiep' },
    { label: 'Save the Date', href: '/mau-thiep' },
    { label: 'Báo giá Premium', href: '/goi-dich-vu' },
  ],
  'Công ty': [
    { label: 'Về WeddingLove', href: '/#footer' },
    { label: 'Blog cưới', href: '/#footer' },
    { label: 'Liên hệ', href: '/lien-he' },
    { label: 'Sự nghiệp', href: '/#footer' },
  ],
  'Hỗ trợ': [
    { label: 'Trung tâm trợ giúp', href: '/#faq' },
    { label: 'Hướng dẫn tạo thiệp', href: '/#how-it-works' },
    { label: 'Chính sách bảo mật', href: '/#footer' },
  ],
};

export default function Footer() {
  return (
    <footer id="footer" className="bg-obsidian text-starlight-white py-28 relative overflow-hidden">
      <motion.div
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-0 right-0 pointer-events-none select-none"
      >
        <h2 className="text-[250px] font-serif leading-none -mb-16 -mr-16 italic">Love</h2>
      </motion.div>

      <div className="px-6 md:px-20 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          custom={0}
          className="lg:col-span-12 mb-16"
        >
          <motion.div
            className="flex items-center gap-3 mb-8"
            whileHover={{ x: 4 }}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-primary/20 flex items-center justify-center">
              <Heart size={20} className="text-brand-primary" fill="currentColor" />
            </div>
            <h2 className="font-sans text-4xl text-brand-primary font-bold italic tracking-tighter">
              WeddingLove
            </h2>
          </motion.div>
          <p className="font-sans text-sm text-balance text-gray-400 max-w-sm leading-relaxed">
            Nâng tầm câu chuyện tình yêu của bạn qua những thiết kế thiệp cưới online hiện đại, tinh tế và đầy cảm xúc.
          </p>
        </motion.div>

        <div className="lg:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-12">
          {Object.entries(footerLinks).map(([title, links], colIdx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ delay: colIdx * 0.1 }}
            >
              <h4 className="font-sans text-xs font-bold text-brand-primary uppercase tracking-widest mb-8">
                {title}
              </h4>
              <ul className="space-y-4 font-sans text-sm text-gray-400">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                      <Link
                        href={link.href}
                        className="inline-block hover:text-brand-primary transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ delay: 0.3 }}
            className="col-span-2 md:col-span-1"
          >
            <h4 className="font-sans text-xs font-bold text-brand-primary uppercase tracking-widest mb-8">
              Kết nối
            </h4>
            <div className="flex gap-3">
              {[Globe, Film, Share2].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-brand-primary hover:border-brand-primary shadow-soft-sm transition-colors duration-400"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        custom={0.2}
        className="px-6 md:px-20 max-w-[1440px] mx-auto mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10"
      >
        <p className="font-sans text-xs text-gray-500">© 2025 WeddingLove. Designed for your forever story.</p>
        <div className="flex gap-10">
          {['Instagram', 'Facebook', 'TikTok'].map((social) => (
            <motion.a
              key={social}
              href="#"
              whileHover={{ y: -2, color: '#235DE6' }}
              className="font-sans text-xs text-gray-500 hover:text-brand-primary uppercase tracking-widest font-semibold transition-colors duration-300"
            >
              {social}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
