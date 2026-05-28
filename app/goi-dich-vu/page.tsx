import type { Metadata } from 'next';
import PricingPage from '@/components/pricing/pricing-page';
import { createMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata: Metadata = createMetadata({
  title: 'Gói dịch vụ & bảng giá thiệp cưới online',
  description:
    'Bảng giá WeddingLove: Miễn phí, Premium và VIP. Tạo thiệp cưới online linh hoạt, không phí ẩn, thanh toán một lần.',
  alternates: {
    canonical: `${siteConfig.url}/goi-dich-vu`,
  },
  openGraph: {
    title: `Gói dịch vụ | ${siteConfig.name}`,
    description: 'Chọn gói phù hợp ngân sách đám cưới — bắt đầu miễn phí, nâng cấp khi cần.',
    url: `${siteConfig.url}/goi-dich-vu`,
  },
});

export default function GoiDichVuPage() {
  return <PricingPage />;
}
