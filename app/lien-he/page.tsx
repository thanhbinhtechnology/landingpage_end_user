import type { Metadata } from 'next';
import ContactPage from '@/components/contact/contact-page';
import { createMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata: Metadata = createMetadata({
  title: 'Liên hệ WeddingLove',
  description:
    'Liên hệ WeddingLove qua email, hotline hoặc Zalo. Tư vấn gói dịch vụ, hỗ trợ tạo thiệp cưới online — phản hồi nhanh chóng.',
  alternates: {
    canonical: `${siteConfig.url}/lien-he`,
  },
  openGraph: {
    title: `Liên hệ | ${siteConfig.name}`,
    description: 'Gửi câu hỏi hoặc yêu cầu tư vấn — đội ngũ WeddingLove luôn sẵn sàng hỗ trợ bạn.',
    url: `${siteConfig.url}/lien-he`,
  },
});

export default function LienHePage() {
  return <ContactPage />;
}
