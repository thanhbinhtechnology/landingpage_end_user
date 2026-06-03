'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';

export type AuthModalTab = 'login' | 'register';

interface AuthModalContextValue {
  isOpen: boolean;
  tab: AuthModalTab;
  oauthError: string | null;
  openAuth: (tab?: AuthModalTab, error?: string | null) => void;
  closeAuth: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<AuthModalTab>('login');
  const [oauthError, setOauthError] = useState<string | null>(null);

  const openAuth = useCallback((nextTab: AuthModalTab = 'login', error: string | null = null) => {
    setTab(nextTab);
    setOauthError(error);
    setIsOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setIsOpen(false);
    setOauthError(null);
  }, []);

  return (
    <AuthModalContext.Provider
      value={{ isOpen, tab, oauthError, openAuth, closeAuth }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error('useAuthModal must be used within AuthModalProvider');
  }
  return ctx;
}
