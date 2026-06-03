'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart } from 'lucide-react';
import { NAV_ITEMS } from '@/lib/data';
import { useAuthModal } from '@/components/auth/auth-modal-context';
import { useAppSelector } from '@/stores/hooks';

function isNavActive(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  if (href.startsWith('/')) return pathname === href || pathname.startsWith(`${href}/`);
  return false;
}

export default function Header() {
  const { openAuth } = useAuthModal();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navY = useTransform(scrollY, [0, 80], [0, -4]);
  const navScale = useTransform(scrollY, [0, 80], [1, 0.98]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 w-full z-50 pt-5 px-4 md:px-10"
    >
      <motion.nav
        style={{ y: navY, scale: navScale }}
        className={`max-w-7xl mx-auto flex justify-between items-center rounded-[2rem] transition-all duration-500 py-3 px-6 md:px-8 ${isScrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-soft-xl border border-white/60'
            : 'bg-white/75 backdrop-blur-md shadow-soft-md border border-white/40'
          }`}
      >
        <div className="flex items-center gap-8 lg:gap-12">
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-primary to-blue-700 flex items-center justify-center text-white shadow-soft-md group-hover:shadow-glow-primary transition-shadow duration-500"
            >
              <Heart size={22} fill="currentColor" />
            </motion.div>
            <span className="font-sans text-2xl font-extrabold text-obsidian tracking-tighter">
              WeddingLove
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item, idx) => {
              const active = isNavActive(pathname, item.href);
              const className = `nav-link ${active ? 'active text-brand-primary' : 'text-on-surface-variant hover:text-brand-primary'}`;

              if (item.href.startsWith('/') || item.href.startsWith('/#')) {
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + idx * 0.06, duration: 0.5 }}
                  >
                    <Link href={item.href} className={className}>
                      {item.label}
                    </Link>
                  </motion.div>
                );
              }

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06, duration: 0.5 }}
                  className={className}
                >
                  {item.label}
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* <div className="flex items-center gap-4 md:gap-6">
          {isAuthenticated ? (
            <motion.div whileHover={{ y: -2 }}>
              <Link
                href="/dashboard"
                className="inline-block bg-brand-primary text-white px-6 md:px-8 py-2.5 rounded-full font-sans text-sm font-bold shadow-soft-md hover:bg-blue-600 transition-colors duration-300"
              >
                Tài khoản
              </Link>
            </motion.div>
          ) : (
            <>
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => openAuth('login')}
                className="hidden sm:block font-sans text-sm font-semibold text-on-surface-variant hover:text-brand-primary transition-colors duration-300"
              >
                Đăng nhập
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -3, boxShadow: '0 16px 40px -8px rgba(35,93,230,0.45)' }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => openAuth('register')}
                className="bg-brand-primary text-white px-6 md:px-8 py-2.5 rounded-full font-sans text-sm font-bold shadow-soft-md hover:bg-blue-600 transition-colors duration-300"
              >
                Đăng ký
              </motion.button>
            </>
          )}
        </div> */}
      </motion.nav>
    </motion.header>
  );
}
