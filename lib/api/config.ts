export const API_PREFIX = '/api/v1';

export function getApiBaseUrl(): string {
  // const base = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.thiepthanhbinh.com';
  const base = 'http://localhost:3000';
  return base.replace(/\/$/, '');
}

export function getApiV1Url(): string {
  return `${getApiBaseUrl()}${API_PREFIX}`;
}
