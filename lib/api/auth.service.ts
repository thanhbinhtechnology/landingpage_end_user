import { axiosInstance } from '@/lib/api/axios';
import { unwrapData } from '@/lib/api/unwrap';
import type {
  ApiSuccess,
  LoginCredentials,
  LoginData,
  RefreshTokenData,
  RegisterCustomerPayload,
} from '@/lib/auth/types';

export async function loginApi(credentials: LoginCredentials): Promise<LoginData> {
  const res = await axiosInstance.post<ApiSuccess<LoginData>>('/auth/login', credentials);
  return unwrapData<LoginData>(res.data);
}

export async function registerCustomerApi(
  payload: RegisterCustomerPayload,
): Promise<LoginData | { message?: string }> {
  const res = await axiosInstance.post<ApiSuccess<LoginData | { message?: string }>>(
    '/auth/register/customer',
    payload,
  );
  return unwrapData(res.data);
}

export async function refreshTokenApi(refreshToken: string): Promise<RefreshTokenData> {
  const res = await axiosInstance.post<ApiSuccess<RefreshTokenData>>('/auth/refresh', {
    refreshToken,
  });
  return unwrapData<RefreshTokenData>(res.data);
}
