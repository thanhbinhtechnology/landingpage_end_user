import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { getApiV1Url } from '@/lib/api/config';
import { unwrapData } from '@/lib/api/unwrap';
import type { ApiSuccess, RefreshTokenData } from '@/lib/auth/types';

const refreshClient = axios.create({
  baseURL: getApiV1Url(),
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

async function refreshAccessToken(refreshToken: string): Promise<RefreshTokenData> {
  const res = await refreshClient.post<ApiSuccess<RefreshTokenData>>('/auth/refresh', {
    refreshToken,
  });
  return unwrapData<RefreshTokenData>(res.data);
}

export const axiosInstance = axios.create({
  baseURL: getApiV1Url(),
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

const AUTH_PUBLIC_PATHS = [
  '/auth/login',
  '/auth/register',
  '/auth/refresh',
  '/auth/google',
  '/auth/facebook',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/verify-email',
];

function isAuthPublicPath(url?: string): boolean {
  if (!url) return false;
  return AUTH_PUBLIC_PATHS.some((p) => url.includes(p));
}

type TokenGetter = () => {
  accessToken: string | null;
  refreshToken: string | null;
};

type TokenUpdater = (tokens: {
  accessToken: string;
  refreshToken: string;
}) => void;

type LogoutHandler = () => void;

let getTokens: TokenGetter = () => ({ accessToken: null, refreshToken: null });
let updateTokens: TokenUpdater = () => {};
let handleLogout: LogoutHandler = () => {};

let refreshPromise: Promise<string | null> | null = null;

export function configureAxiosAuth(
  getState: TokenGetter,
  onTokensUpdated: TokenUpdater,
  onLogout: LogoutHandler,
) {
  getTokens = getState;
  updateTokens = onTokensUpdated;
  handleLogout = onLogout;
}

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const { accessToken } = getTokens();
  if (accessToken && config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    if (!original || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    if (original._retry || isAuthPublicPath(original.url)) {
      return Promise.reject(error);
    }

    const { refreshToken } = getTokens();
    if (!refreshToken) {
      handleLogout();
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken(refreshToken)
          .then((data) => {
            updateTokens({
              accessToken: data.accessToken,
              refreshToken: data.refreshToken,
            });
            return data.accessToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newAccess = await refreshPromise;
      if (!newAccess) {
        handleLogout();
        return Promise.reject(error);
      }

      if (original.headers) {
        original.headers.Authorization = `Bearer ${newAccess}`;
      }
      return axiosInstance(original);
    } catch {
      handleLogout();
      return Promise.reject(error);
    }
  },
);
