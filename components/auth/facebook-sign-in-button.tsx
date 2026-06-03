'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { fetchFacebookOAuthStatus, getFacebookOAuthRedirectUrl } from '@/lib/auth/oauth';

interface FacebookSignInButtonProps {
  disabled?: boolean;
  mode?: 'login' | 'register';
}

export default function FacebookSignInButton({
  disabled,
  mode = 'login',
}: FacebookSignInButtonProps) {
  const [redirectUrl, setRedirectUrl] = useState(() => getFacebookOAuthRedirectUrl());
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchFacebookOAuthStatus()
      .then((s) => {
        if (cancelled) return;
        if (s.enabled && s.loginUrl) {
          setRedirectUrl(s.loginUrl);
        } else if (s.enabled) {
          setRedirectUrl(getFacebookOAuthRedirectUrl());
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setChecking(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const label =
    mode === 'register' ? 'Đăng ký bằng Facebook' : 'Đăng nhập bằng Facebook';

  return (
    <button
      type="button"
      disabled={disabled || checking}
      onClick={() => {
        window.location.href = redirectUrl;
      }}
      className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-[#1877F2] text-white font-sans text-sm font-semibold shadow-soft-sm hover:bg-[#166fe5] transition-colors disabled:opacity-60"
    >
      {checking ? (
        <Loader2 size={20} className="animate-spin" />
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )}
      {label}
    </button>
  );
}
