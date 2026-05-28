import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/site';

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #F8FAFF 0%, #E9EFFF 50%, #ffffff 100%)',
          padding: 48,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#235DE6',
            marginBottom: 16,
          }}
        >
          WeddingLove
        </div>
        <div
          style={{
            fontSize: 32,
            color: '#64748B',
            textAlign: 'center',
            maxWidth: 800,
          }}
        >
          Thiệp cưới online đẹp — tạo miễn phí trong vài phút
        </div>
      </div>
    ),
    { ...size },
  );
}
