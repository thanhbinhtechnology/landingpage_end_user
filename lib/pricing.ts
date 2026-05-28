export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  highlight?: boolean;
  badge?: string;
  cta: string;
  features: PricingFeature[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Miễn phí',
    description: 'Bắt đầu tạo thiệp ngay — phù hợp thử nghiệm và đám cưới nhỏ.',
    price: '0đ',
    period: 'trọn đời',
    cta: 'Bắt đầu miễn phí',
    features: [
      { text: 'Kho mẫu thiệp cơ bản', included: true },
      { text: 'Tùy chỉnh ảnh & nội dung', included: true },
      { text: 'Gửi link qua Zalo, Messenger', included: true },
      { text: 'Nhận lời chúc từ khách mời', included: true },
      { text: 'Mẫu Premium độc quyền', included: false },
      { text: 'Tên miền riêng (yourname.vn)', included: false },
      { text: 'Quản lý RSVP nâng cao', included: false },
      { text: 'Hỗ trợ ưu tiên 24/7', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    description: 'Gói được chọn nhiều nhất — đầy đủ tính năng cho ngày trọng đại.',
    price: '499.000đ',
    period: '/ thiệp',
    highlight: true,
    badge: 'Phổ biến nhất',
    cta: 'Chọn gói Premium',
    features: [
      { text: 'Toàn bộ mẫu thiệp (kể Premium)', included: true },
      { text: 'Tùy chỉnh không giới hạn', included: true },
      { text: 'Gửi link + QR code in sẵn', included: true },
      { text: 'Nhận lời chúc & quà online', included: true },
      { text: 'Quản lý RSVP thời gian thực', included: true },
      { text: 'Thống kê khách mời', included: true },
      { text: 'Tên miền riêng (yourname.vn)', included: false },
      { text: 'Hỗ trợ ưu tiên 24/7', included: true },
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    description: 'Trải nghiệm cao cấp nhất — tên miền riêng và hỗ trợ tận tâm.',
    price: '999.000đ',
    period: '/ thiệp',
    cta: 'Liên hệ tư vấn VIP',
    features: [
      { text: 'Mọi tính năng Premium', included: true },
      { text: 'Mẫu thiết kế riêng theo yêu cầu', included: true },
      { text: 'Tên miền riêng 1 năm', included: true },
      { text: 'Gỡ logo WeddingLove', included: true },
      { text: 'Tích hợp QR mừng cưới', included: true },
      { text: 'Xuất file in ấn chất lượng cao', included: true },
      { text: 'Hỗ trợ ưu tiên 24/7', included: true },
      { text: 'Tư vấn 1-1 trước ngày cưới', included: true },
    ],
  },
];

export const PRICING_FAQ = [
  {
    q: 'Tôi có thể dùng thử trước khi thanh toán không?',
    a: 'Có. Gói Miễn phí cho phép bạn tạo và xem trước thiệp. Chỉ thanh toán khi muốn mở khóa mẫu Premium hoặc tính năng nâng cao.',
  },
  {
    q: 'Thanh toán một lần hay theo tháng?',
    a: 'Thanh toán một lần cho mỗi thiệp. Thiệp của bạn được lưu trữ và chia sẻ trong thời gian dài, không phí ẩn hàng tháng.',
  },
  {
    q: 'Có hoàn tiền nếu không hài lòng không?',
    a: 'Chúng tôi hỗ trợ đổi mẫu hoặc hoàn tiền trong 7 ngày nếu thiệp chưa được chia sẻ công khai.',
  },
];
