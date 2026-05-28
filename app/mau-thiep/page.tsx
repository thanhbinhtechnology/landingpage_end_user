import type { Metadata } from 'next';
import TemplatesCatalog from '@/components/templates/templates-catalog';
import { createMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-static';

export const metadata: Metadata = createMetadata({
  title: 'Mẫu thiệp cưới online đẹp nhất',
  description:
    'Khám phá hơn 12+ mẫu thiệp cưới online tinh tế — tối giản, cổ điển, hiện đại và Premium. Chọn mẫu, tùy chỉnh miễn phí trên WeddingLove.',
  alternates: {
    canonical: `${siteConfig.url}/mau-thiep`,
  },
  openGraph: {
    title: `Mẫu thiệp cưới online | ${siteConfig.name}`,
    description:
      'Kho mẫu thiệp cưới đa dạng, cập nhật liên tục. Tạo và gửi lời mời chuyên nghiệp chỉ trong vài phút.',
    url: `${siteConfig.url}/mau-thiep`,
  },
});

export default function MauThiepPage() {
  return <TemplatesCatalog />;
}
