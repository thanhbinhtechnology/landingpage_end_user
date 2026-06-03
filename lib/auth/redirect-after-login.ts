import type { AuthUser } from '@/lib/auth/types';

/** Sau đăng nhập — tùy role; có thể redirect sang Studio nếu cấu hình env */
export function getPostLoginPath(role?: string): string {
  const studioUrl = process.env.NEXT_PUBLIC_STUDIO_URL?.replace(/\/$/, '');

  switch (role?.toLowerCase()) {
    case 'admin':
    case 'business':
    case 'employee':
      return studioUrl ?? '/dashboard';
    case 'customer':
      return '/dashboard';
    default:
      return '/dashboard';
  }
}

export function getPostLoginPathForUser(user: AuthUser | null): string {
  return getPostLoginPath(user?.role);
}
