'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useOAuthUrlCallback } from '@/hooks/useOAuthUrlCallback';
import { persistor } from '@/stores/store';

interface AuthBootstrapContextValue {
  ready: boolean;
}

const AuthBootstrapContext = createContext<AuthBootstrapContextValue>({ ready: false });

export function useAuthBootstrap() {
  return useContext(AuthBootstrapContext);
}

function usePersistReady(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (persistor.getState().bootstrapped) {
      setReady(true);
      return;
    }
    const unsub = persistor.subscribe(() => {
      if (persistor.getState().bootstrapped) {
        setReady(true);
        unsub();
      }
    });
    return unsub;
  }, []);

  return ready;
}

/** Chờ rehydrate Redux + xử lý token OAuth trên URL (mọi trang) */
export function AuthBootstrapProvider({ children }: { children: ReactNode }) {
  const persistReady = usePersistReady();
  const oauthReady = useOAuthUrlCallback();
  const ready = persistReady && oauthReady;

  return (
    <AuthBootstrapContext.Provider value={{ ready }}>
      {children}
    </AuthBootstrapContext.Provider>
  );
}
