import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    value: 'hello@weddinglove.vn',
    href: 'mailto:hello@weddinglove.vn',
    icon: Mail,
    description: 'Phản hồi trong 24 giờ làm việc',
  },
  {
    id: 'phone',
    label: 'Hotline',
    value: '1900 1234',
    href: 'tel:19001234',
    icon: Phone,
    description: '8:00 – 21:00, tất cả các ngày',
  },
  {
    id: 'zalo',
    label: 'Zalo',
    value: 'WeddingLove',
    href: 'https://zalo.me',
    icon: MessageCircle,
    description: 'Chat trực tiếp với đội hỗ trợ',
  },
  {
    id: 'office',
    label: 'Văn phòng',
    value: 'Quận 1, TP. Hồ Chí Minh',
    href: '#',
    icon: MapPin,
    description: 'Làm việc theo lịch hẹn',
  },
] as const;

export const OFFICE_HOURS = [
  { day: 'Thứ 2 – Thứ 6', time: '8:30 – 18:00' },
  { day: 'Thứ 7', time: '9:00 – 12:00' },
  { day: 'Chủ nhật', time: 'Nghỉ (hỗ trợ online)' },
];

export const CONTACT_TOPICS = [
  'Tư vấn gói dịch vụ',
  'Hỗ trợ tạo thiệp',
  'Báo lỗi / kỹ thuật',
  'Hợp tác kinh doanh',
  'Khác',
];
