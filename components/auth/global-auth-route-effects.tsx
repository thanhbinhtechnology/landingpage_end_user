'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useAuthModal } from '@/components/auth/auth-modal-context';
import { useAuthBootstrap } from '@/components/auth/auth-bootstrap';
import { useAppSelector } from '@/stores/hooks';

/** /auth → mở popup trên trang chủ (giữ link OAuth error cũ) */
export default function GlobalAuthRouteEffects() {
  const { ready } = useAuthBootstrap();
  const { openAuth } = useAuthModal();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  useEffect(() => {
    if (!ready || pathname !== '/auth') return;

    const tab = searchParams.get('tab') === 'register' ? 'register' : 'login';
    const error = searchParams.get('error');

    if (isAuthenticated) {
      router.replace('/dashboard');
      return;
    }

    openAuth(tab, error ? decodeURIComponent(error) : null);
    router.replace('/');
  }, [ready, pathname, searchParams, isAuthenticated, openAuth, router]);

  return null;
}
