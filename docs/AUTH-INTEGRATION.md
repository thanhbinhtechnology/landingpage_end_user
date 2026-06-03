# Auth & OAuth — WeddingLove Landing

Tích hợp theo contract `ecard-fe` / NestJS `/api/v1`.

## Routes

| Route | Mô tả |
|-------|--------|
| `/auth` | Đăng nhập / đăng ký + OAuth redirect |
| `/dashboard` | Vùng sau login; **OAuth success path** nên trỏ về đây |

## Env frontend (`.env.local`)

```env
NEXT_PUBLIC_API_URL=https://api.thiepthanhbinh.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> Next dev mặc định port **3000**. Nếu API local cũng :3000, chạy Next bằng `next dev --port 3001`.

## Env backend (team API)

```env
OAUTH_FRONTEND_URL=https://weddinglove.vn
GOOGLE_OAUTH_SUCCESS_PATH=/dashboard
GOOGLE_OAUTH_ERROR_PATH=/auth
FACEBOOK_OAUTH_SUCCESS_PATH=/dashboard
FACEBOOK_OAUTH_ERROR_PATH=/auth
```

## Cấu trúc code

- `lib/api/axios.ts` — Bearer + refresh 401
- `stores/authSlice.ts` — Redux persist
- `hooks/useOAuthUrlCallback.ts` — đọc `?accessToken&refreshToken`
- `components/auth/auth-guard.tsx` — rehydrate → OAuth → guard

## OAuth (không SDK)

```ts
window.location.href = `${API}/api/v1/auth/google`;
```

Callback → `/dashboard?accessToken=...` → tự lưu session.
