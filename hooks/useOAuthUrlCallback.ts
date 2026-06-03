'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { setSessionFromRedirectTokens } from '@/stores/authSlice';
import { useAppDispatch } from '@/stores/hooks';
import { userFromAccessToken } from '@/lib/auth/jwt';
import { getPostLoginPathForUser } from '@/lib/auth/redirect-after-login';

const TOKEN_PARAMS = ['accessToken', 'refreshToken', 'expires_in', 'token_type'] as const;

function stripOAuthQueryParams() {
  const url = new URL(window.location.href);
  let changed = false;
  for (const key of [...TOKEN_PARAMS, 'error']) {
    if (url.searchParams.has(key)) {
      url.searchParams.delete(key);
      changed = true;
    }
  }
  if (changed) {
    const next = url.pathname + (url.search ? url.search : '') + url.hash;
    window.history.replaceState({}, '', next);
  }
}

/**
 * Đọc token OAuth từ query (backend redirect).
 * Gọi trong layout vùng protected — phải chạy TRƯỚC auth guard.
 */
export function useOAuthUrlCallback(): boolean {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const accessToken = params.get('accessToken');
    const refreshToken = params.get('refreshToken');
    const error = params.get('error');

    if (error) {
      stripOAuthQueryParams();
      router.replace(`/auth?error=${encodeURIComponent(error)}`);
      setReady(true);
      return;
    }

    if (accessToken && refreshToken) {
      dispatch(setSessionFromRedirectTokens({ accessToken, refreshToken }));
      const user = userFromAccessToken(accessToken);
      const target = getPostLoginPathForUser(user);
      stripOAuthQueryParams();
      router.replace(target);
      setReady(true);
      return;
    }

    setReady(true);
  }, [dispatch, router]);

  return ready;
}
