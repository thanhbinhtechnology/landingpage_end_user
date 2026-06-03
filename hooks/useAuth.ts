'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  loginAsync,
  registerCustomerAsync,
  logout,
  clearAuthError,
  clearRegisterMessage,
} from '@/stores/authSlice';
import { useAppDispatch, useAppSelector } from '@/stores/hooks';
import { getPostLoginPathForUser } from '@/lib/auth/redirect-after-login';
import type { LoginCredentials, RegisterCustomerPayload } from '@/lib/auth/types';

interface AuthActionOptions {
  /** Mặc định true — popup đặt false để ở lại trang hiện tại */
  redirect?: boolean;
}

export function useAuth() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const auth = useAppSelector((state) => state.auth);

  const login = useCallback(
    async (credentials: LoginCredentials, options?: AuthActionOptions) => {
      const result = await dispatch(loginAsync(credentials));
      if (loginAsync.fulfilled.match(result)) {
        if (options?.redirect !== false) {
          router.push(getPostLoginPathForUser(result.payload.user));
        }
        return { ok: true as const };
      }
      return { ok: false as const, error: (result.payload as string) ?? 'Đăng nhập thất bại' };
    },
    [dispatch, router],
  );

  const registerCustomer = useCallback(
    async (payload: RegisterCustomerPayload, options?: AuthActionOptions) => {
      const result = await dispatch(registerCustomerAsync(payload));
      if (registerCustomerAsync.fulfilled.match(result)) {
        if (result.payload.type === 'session') {
          if (options?.redirect !== false) {
            router.push(getPostLoginPathForUser(result.payload.data.user));
          }
          return { ok: true as const, needsLogin: false };
        }
        return { ok: true as const, needsLogin: true, message: result.payload.message };
      }
      return {
        ok: false as const,
        error: (result.payload as string) ?? 'Đăng ký thất bại',
      };
    },
    [dispatch, router],
  );

  const signOut = useCallback(() => {
    dispatch(logout());
    router.push('/');
  }, [dispatch, router]);

  return {
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    error: auth.error,
    registerMessage: auth.registerMessage,
    login,
    registerCustomer,
    signOut,
    clearAuthError: () => dispatch(clearAuthError()),
    clearRegisterMessage: () => dispatch(clearRegisterMessage()),
  };
}
