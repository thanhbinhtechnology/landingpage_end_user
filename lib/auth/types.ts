export interface ApiSuccess<T> {
  version: string;
  response_time: string;
  code: number;
  data: T;
  message?: string;
}

export interface ApiErrorBody {
  success?: boolean;
  statusCode?: number;
  message?: string | string[];
}

export type AuthUserRole = 'admin' | 'business' | 'employee' | 'customer';

export interface AuthUser {
  id: string;
  email: string;
  role: AuthUserRole;
  slug?: string;
  businessId?: string;
  companyName?: string;
  fullName?: string;
}

export interface LoginData {
  accessToken: string;
  refreshToken: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: 'Bearer';
  user: AuthUser;
}

export interface RefreshTokenData {
  accessToken: string;
  refreshToken: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: 'Bearer';
}

export interface OAuthStatusData {
  enabled: boolean;
  loginUrl: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCustomerPayload {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
}
