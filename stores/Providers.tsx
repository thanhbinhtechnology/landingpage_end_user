'use client';

import { Suspense, useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { configureAxiosAuth } from '@/lib/api/axios';
import { AuthBootstrapProvider } from '@/components/auth/auth-bootstrap';
import { AuthModalProvider } from '@/components/auth/auth-modal-context';
import AuthModal from '@/components/auth/auth-modal';
import GlobalAuthRouteEffects from '@/components/auth/global-auth-route-effects';
import { store, persistor } from '@/stores/store';
import { updateTokens, logout } from '@/stores/authSlice';

function AxiosAuthBridge() {
  useEffect(() => {
    configureAxiosAuth(
      () => ({
        accessToken: store.getState().auth.accessToken,
        refreshToken: store.getState().auth.refreshToken,
      }),
      (tokens) => store.dispatch(updateTokens(tokens)),
      () => store.dispatch(logout()),
    );
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AxiosAuthBridge />
        <AuthModalProvider>
          <AuthBootstrapProvider>
            <Suspense fallback={null}>
              <GlobalAuthRouteEffects />
            </Suspense>
            <AuthModal />
            {children}
          </AuthBootstrapProvider>
        </AuthModalProvider>
      </PersistGate>
    </Provider>
  );
}
