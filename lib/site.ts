export const siteConfig = {
  name: 'WeddingLove',
  title: 'WeddingLove — Thiệp cưới online đẹp, miễn phí',
  description:
    'Tạo thiệp cưới online chuyên nghiệp chỉ trong vài phút. Hàng trăm mẫu thiệp đẹp, gửi lời mời qua link, quản lý khách mời và RSVP dễ dàng trên WeddingLove.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://weddinglove.vn',
  locale: 'vi_VN',
  keywords: [
    'thiệp cưới online',
    'thiệp mời đám cưới',
    'wedding invitation',
    'e-invitation',
    'WeddingLove',
    'tạo thiệp cưới',
    'thiệp cưới miễn phí',
  ],
  ogImage: '/og-image.jpg',
  twitterHandle: '@weddinglove',
} as const;
