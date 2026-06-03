'use client';

import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import GoogleSignInButton from '@/components/auth/google-sign-in-button';
import FacebookSignInButton from '@/components/auth/facebook-sign-in-button';
import SoftButton from '@/components/ui/SoftButton';

type Tab = 'login' | 'register';

interface AuthFormProps {
  initialTab?: Tab;
  oauthError?: string | null;
  /** Đóng popup sau đăng nhập thành công (không chuyển trang) */
  onSuccess?: () => void;
}

export default function AuthForm({
  initialTab = 'login',
  oauthError = null,
  onSuccess,
}: AuthFormProps) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const {
    isLoading,
    error,
    registerMessage,
    login,
    registerCustomer,
    clearAuthError,
    clearRegisterMessage,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const stayOnPage = Boolean(onSuccess);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    clearAuthError();
    clearRegisterMessage();
  }, [tab, clearAuthError, clearRegisterMessage]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    const result = await login({ email, password }, { redirect: !stayOnPage });
    if (result.ok) onSuccess?.();
  }

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    const result = await registerCustomer(
      { email, password, fullName, phone: phone || undefined },
      { redirect: !stayOnPage },
    );
    if (result.ok) {
      if (result.needsLogin) {
        setTab('login');
      } else {
        onSuccess?.();
      }
    }
  }

  const displayOauthError =
    oauthError && !oauthError.includes('%') ? oauthError : oauthError ? decodeURIComponent(oauthError) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="rounded-[2rem] bg-white/95 backdrop-blur-md border border-white/70 shadow-soft-xl p-6 sm:p-8">
        <div className="flex rounded-2xl bg-brand-secondary/60 p-1 mb-6">
          {(['login', 'register'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                tab === t
                  ? 'bg-white text-brand-primary shadow-soft-sm'
                  : 'text-on-surface-variant hover:text-brand-primary'
              }`}
            >
              {t === 'login' ? 'Đăng nhập' : 'Đăng ký'}
            </button>
          ))}
        </div>

        {(displayOauthError || error) && (
          <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700">
            {displayOauthError || error}
          </div>
        )}

        {registerMessage && tab === 'login' && (
          <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-sm text-emerald-800">
            {registerMessage}
          </div>
        )}

        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">Mật khẩu</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <SoftButton
              type="submit"
              variant="primary"
              className="w-full !py-3.5"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Đang xử lý...
                </span>
              ) : (
                'Đăng nhập'
              )}
            </SoftButton>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">Họ và tên</span>
              <input
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">
                Số điện thoại (tuỳ chọn)
              </span>
              <input
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-obsidian mb-1.5 block">Mật khẩu</span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 text-sm focus:outline-none focus:border-brand-primary/40 focus:ring-2 focus:ring-brand-primary/10"
              />
            </label>
            <SoftButton
              type="submit"
              variant="primary"
              className="w-full !py-3.5"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={18} className="animate-spin" />
                  Đang xử lý...
                </span>
              ) : (
                'Tạo tài khoản'
              )}
            </SoftButton>
          </form>
        )}

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-xs text-on-surface-variant/70 font-sans">hoặc</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        <div className="space-y-3">
          <GoogleSignInButton disabled={isLoading} mode={tab} />
          <FacebookSignInButton disabled={isLoading} mode={tab} />
        </div>
      </div>
    </motion.div>
  );
}
