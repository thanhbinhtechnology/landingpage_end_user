import { getApiV1Url } from '@/lib/api/config';
import { axiosInstance } from '@/lib/api/axios';
import { unwrapData } from '@/lib/api/unwrap';
import type { ApiSuccess, OAuthStatusData } from '@/lib/auth/types';

export function getGoogleOAuthRedirectUrl(): string {
  return `${getApiV1Url()}/auth/google`;
}

export function getFacebookOAuthRedirectUrl(): string {
  return `${getApiV1Url()}/auth/facebook`;
}

export async function fetchGoogleOAuthStatus(): Promise<OAuthStatusData> {
  const res = await axiosInstance.get<ApiSuccess<OAuthStatusData>>('/auth/google/status');
  return unwrapData<OAuthStatusData>(res.data);
}

export async function fetchFacebookOAuthStatus(): Promise<OAuthStatusData> {
  const res = await axiosInstance.get<ApiSuccess<OAuthStatusData>>('/auth/facebook/status');
  return unwrapData<OAuthStatusData>(res.data);
}
