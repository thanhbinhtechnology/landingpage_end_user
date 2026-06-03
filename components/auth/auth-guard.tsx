'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuthBootstrap } from '@/components/auth/auth-bootstrap';
import { useAuthModal } from '@/components/auth/auth-modal-context';
import { useAppSelector } from '@/stores/hooks';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { ready } = useAuthBootstrap();
  const { openAuth } = useAuthModal();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    if (!isAuthenticated) {
      openAuth('login');
      router.replace('/');
    }
  }, [ready, isAuthenticated, openAuth, router]);

  if (!ready) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-primary" size={32} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return children;
}
