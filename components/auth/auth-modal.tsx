'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import AuthForm from '@/components/auth/auth-form';
import { useAuthModal } from '@/components/auth/auth-modal-context';

export default function AuthModal() {
  const { isOpen, tab, oauthError, closeAuth } = useAuthModal();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuth();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeAuth]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.button
            type="button"
            aria-label="Đóng"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-obsidian/50 backdrop-blur-sm"
            onClick={closeAuth}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeAuth}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 shadow-soft-md flex items-center justify-center text-on-surface-variant hover:text-brand-primary transition-colors"
            >
              <X size={20} />
            </button>
            <div className="pt-2 pb-1 px-1 text-center">
              <h2
                id="auth-modal-title"
                className="font-sans text-xl font-bold text-obsidian mb-1"
              >
                Chào mừng đến WeddingLove
              </h2>
              <p className="font-sans text-sm text-on-surface-variant/80 mb-4">
                Đăng nhập để tạo và quản lý thiệp cưới online
              </p>
            </div>
            <AuthForm initialTab={tab} oauthError={oauthError} onSuccess={closeAuth} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
