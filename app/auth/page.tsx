import type { Metadata } from 'next';
import { createMetadata } from '@/lib/seo';

export const metadata: Metadata = createMetadata({
  title: 'Đăng nhập / Đăng ký',
  description: 'Đăng nhập WeddingLove.',
  robots: { index: false, follow: false },
});

/** Route giữ cho OAuth error redirect — tự chuyển về / và mở popup */
export default function AuthPage() {
  return null;
}
