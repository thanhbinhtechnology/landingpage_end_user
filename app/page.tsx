import HomePage from '@/components/home-page';

/** Trang chủ — Static Site Generation (SSG) tại build time */
export const dynamic = 'force-static';

export default function Page() {
  return <HomePage />;
}
