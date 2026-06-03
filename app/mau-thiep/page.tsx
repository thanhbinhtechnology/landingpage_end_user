import type { Metadata } from 'next';
import TemplatesCatalog from '@/components/templates/templates-catalog';
import { fetchPublicCardTemplates } from '@/lib/api/card-templates';
import { createMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = createMetadata({
  title: 'Mẫu thiệp cưới online đẹp nhất',
  description:
    'Khám phá mẫu thiệp cưới online tinh tế — tối giản, cổ điển, hiện đại. Chọn mẫu, tùy chỉnh miễn phí trên WeddingLove.',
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

export default async function MauThiepPage() {
  let initialTemplates: Awaited<ReturnType<typeof fetchPublicCardTemplates>>['templates'] = [];
  let totalRecords = 0;
  let totalPages = 1;
  let page = 1;

  try {
    const result = await fetchPublicCardTemplates({ page: 1, limit: 12 });
    initialTemplates = result.templates;
    totalRecords = result.totalRecords;
    totalPages = result.totalPages;
    page = result.page;
  } catch {
    /* catalog shows empty state */
  }

  return (
    <TemplatesCatalog
      initialTemplates={initialTemplates}
      initialPage={page}
      totalRecords={totalRecords}
      totalPages={totalPages}
    />
  );
}
