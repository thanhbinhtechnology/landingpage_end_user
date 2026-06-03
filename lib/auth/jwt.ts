import type { AuthUser, AuthUserRole } from '@/lib/auth/types';

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const json = atob(part.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function normalizeRole(role: unknown): AuthUserRole {
  const r = String(role ?? 'customer').toLowerCase();
  if (r === 'admin' || r === 'business' || r === 'employee' || r === 'customer') {
    return r;
  }
  return 'customer';
}

export function userFromAccessToken(accessToken: string): AuthUser | null {
  const payload = decodeJwtPayload(accessToken);
  if (!payload) return null;

  const id = String(payload.sub ?? payload.id ?? '');
  const email = String(payload.email ?? '');
  if (!id && !email) return null;

  return {
    id: id || email,
    email,
    role: normalizeRole(payload.role),
    fullName: typeof payload.fullName === 'string' ? payload.fullName : undefined,
    businessId:
      typeof payload.businessId === 'string' ? payload.businessId : undefined,
    slug: typeof payload.slug === 'string' ? payload.slug : undefined,
  };
}
