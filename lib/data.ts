import type { NavItem, Template, Feature, GalleryItem, FAQItem } from '@/lib/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Mẫu thiệp', href: '#templates' },
  { label: 'Thiệp đã tạo', href: '#stories' },
  { label: 'Gói dịch vụ', href: '#pricing' },
  { label: 'Liên hệ', href: '#footer' },
];

export const TEMPLATES: Template[] = [
  {
    id: '1',
    title: 'Elegant Minimalist',
    description: 'Sự giao thoa hoàn hảo giữa nét hiện đại và tối giản.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uhxFIXqNOjDxfPAz5Cwb646O7rkRzUKWTlm6bTgH9ddbWr_9sd3az7tAJFLUdnsaexrU4rOKYirg4mgdNHE6D343VZ_1vKBQu3sCfQC2q4S26HiAQA3WLY0tOyN6bkzTQSoDjAsBtul_O5liDSe7vCe0a0dp4-fAwe4dKsBlugQZyGha6E3R9EtNDy-yQqDxHKsgfAGoJjEKYlxokZveh38IPkBSA2RJHUCXYdFbrbJBkHXT5jouxQ2hV_F',
    isPremium: true
  },
  {
    id: '2',
    title: 'Vintage Romance',
    description: 'Dành cho những tâm hồn hoài cổ & lãng mạn.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujVEqv2Ww9_kwr2-xC10cOAqDjNpdbvJTBu3RXlycdk6kAJ0guAPBLTMf6hQRO88F1U_F-_IXBa9BRsB81RTXXMwJPE3l5y47dUEW9LfruSNNHdjDIwxwVsXpkl0aSwawgxyXXG5_OuxzxmlKHDzkJeV5tSvUjlH3Ji8guWQzYrQC9D3PVnsJJMZxjALfGuSFwsnJZuQhsCVDk7jkvUhAIwcaW96C9-cDaZ5iDBYYEPyj45RZijhnudXwyi'
  },
  {
    id: '3',
    title: 'Cinematic Story',
    description: 'Kể lại câu chuyện của riêng hai bạn.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ujtgX-Vpn1WZT4xTos_UGRTS9vYYk48jDm7GTwaKIVF-9zdPqnKXmC2PmBaRYOqo5oCjbwSorMyE3X48kaii93rKzbeZejzI2aCEu0-LongmhUG9MyMm1YRM7Ow6T03FX3xg8T2g-zHz4KpkgYKCKsJmYN-Z-ARNVP_B-rzpAb__dtzWqGkAsieN840ZTnL3gUppylN3MdsgFnQd_gk8l471dOVAAVc8lW08sSD8HJ2MlD9o9IlGWOwjqAQ'
  },
  {
    id: '4',
    title: 'Royal Night',
    description: 'Sự sang trọng và quý phái cho ngày trọng đại.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNfN9ePDWtFMF8Ev922a6_QHxiXe7QHd8Fyi2B61Zd4GOAj-ukcL2pNOeBuXkJ72s_P6XceICcBhv6phe7eOlarjjNLDOTyw9966fd5rfybWySGtzHxg5_M8iSRe-Muh2LrhKbQd2tvVhdwQIj740HSeWWLyiSK8BwlxHBqiudzz0Ovcv51wKcp2tciVHnFh29HBYyn4Ocd2NEmESbGMo9cyusZTNqQr9a46xHAg2e5H1sc8sbpGvrqhTJ7LcB10mX1rBQ6im9KKUe'
  },
  {
    id: '5',
    title: 'Sunny Garden',
    description: 'Tình yêu nồng cháy giữa rừng phong cỏ dại.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uiA-GRj9WzM-83FQZexKn-motAlyaT-loMk-9hg4dxk3-PHi9gERzmAWAn6MPW0V0cS6ECIYSoU-H3N2xP8qsnknFcsCEhQKqwAqIo-C0y0UqL2kWf69P3_LwfnqPEGAyjMxNV_iDbBOflQfQCghp6VFxfT6Or66UH8B8sX3M29_DY9RoAXA4UiiELyTAHPGsevFbXpIHpjqf42KdbbHvkoqUZv9SVTl11BGAB6-_sZj-h9d-5LEvbIGlPJ'
  },
  {
    id: '6',
    title: 'Evening Mist',
    description: 'Huyền bí và quyến rũ như hoàng hôn.',
    image: 'https://lh3.googleusercontent.com/aida/ADBb0ui9F22Y8NXDa-iYlHmp0Sqb5Y_eaKA3bJAfMGvR9hcFf95sLclQprPpZZ_N_MJX3rRFA8TR3ahFqqy7AZjkHmJMcUryKUybpLMXGTb4ksJhzxju8I3dJzp0mosnmH8TvKeq8carB97hvB099bF3m6OOJN-tHLeqEig46wVjj8VI65MuyxoxPTzKNuC58qFNFmyGMjnIjv0UzPYEVLJbY71dA07hj_huEZSEZr8V4YmftUFWP40nEJ7JB9AQ'
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Thiết Kế Độc Bản',
    description: 'Hơn 500+ mẫu thiệp được thiết kế tỉ mỉ bởi các art director hàng đầu.',
    icon: 'Sparkles'
  },
  {
    id: 'f2',
    title: 'Tự Do Sáng Tạo',
    description: 'Công cụ tùy chỉnh kéo thả trực quan, thay đổi mọi chi tiết theo ý thích.',
    icon: 'Palette'
  },
  {
    id: 'f3',
    title: 'Gửi Lời Trân Trọng',
    description: 'Cá nhân hóa danh xưng cho từng khách mời, thể hiện sự chu đáo tuyệt đối.',
    icon: 'Mail'
  },
  {
    id: 'f4',
    title: 'Quản Lý Hiệu Quả',
    description: 'Hệ thống báo cáo RSVP thời gian thực, quản lý lời chúc từ bạn bè dễ dàng.',
    icon: 'BarChart3'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    couple: 'Gia Lộc & Phương Nhung'
  },
  {
    id: 'g2',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop',
    couple: 'Mạnh Thắng & Hương Ly'
  },
  {
    id: 'g3',
    image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=800&auto=format&fit=crop',
    couple: 'Hoàng Duy & Ngọc Mai'
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1519225495045-39565750EC76?q=80&w=800&auto=format&fit=crop',
    couple: 'Tú & Anh Wedding'
  },
  {
    id: 'g5',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
    couple: 'Vinh & Anh'
  },
  {
    id: 'g6',
    image: 'https://images.unsplash.com/photo-1522673607200-1648832cee98?q=80&w=800&auto=format&fit=crop',
    couple: 'Đức & Trang'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'WeddingLove là gì?',
    answer: 'WeddingLove là nền tảng tạo thiệp cưới online (E-invitation) thế hệ mới, giúp các cặp đôi tạo thiệp mời kỹ thuật số tinh tế, hiện đại và chia sẻ dễ dàng đến khách mời chỉ qua một đường link.'
  },
  {
    id: 'faq2',
    question: 'Tạo Thiệp Cưới Online Trên Nền Tảng Của WeddingLove Có MIỄN PHÍ Không?',
    answer: 'Có, WeddingLove cung cấp gói miễn phí trọn đời cho các tính năng cơ bản. Bạn chỉ trả phí khi chọn các mẫu cao cấp (Premium) hoặc sử dụng các tính năng nâng cao như tên miền riêng, quản lý RSVP chuyên sâu.'
  },
  {
    id: 'faq3',
    question: 'Có Cần Tạo Và Đăng Nhập Tài Khoản Để Thiết Kế Thiệp Cưới Online Không?',
    answer: 'Chúng tôi khuyến khích bạn đăng ký tài khoản để có thể lưu trữ bản nháp, chỉnh sửa thiệp sau này và quản lý danh sách khách mời một cách tốt nhất.'
  },
  {
    id: 'faq4',
    question: 'Khách Mời Có Cần Đăng Nhập Để Xem Thiệp Cưới Không?',
    answer: 'Không. Khách mời chỉ cần nhấn vào đường link bạn gửi là có thể xem toàn bộ nội dung thiệp mời, xác nhận tham dự và gửi lời chúc mà không cần cài đặt hay đăng nhập bất kỳ ứng dụng nào.'
  },
  {
    id: 'faq5',
    question: 'Tạo Nhiều Mẫu Thiệp Cưới Trên Một Tài Khoản Có Được Không?',
    answer: 'Hoàn toàn được. Bạn có thể tạo nhiều bản thiệp khác nhau để gửi cho các nhóm khách mời khác nhau (ví dụ: thiệp cho bạn bè, thiệp cho đồng nghiệp, thiệp cho họ hàng).'
  },
  {
    id: 'faq6',
    question: 'Thông Tin Của Người Dùng Và Khách Mời Được Quản Lý Như Thế Nào?',
    answer: 'Mọi thông tin cá nhân và dữ liệu khách phù (RSVP) đều được mã hóa và bảo mật tuyệt đối trên hệ thống cloud. Chỉ chủ tài khoản mới có quyền truy cập và quản lý các dữ liệu này.'
  },
  {
    id: 'faq7',
    question: 'Khách mời có thể tặng quà trực tiếp trên thiệp không?',
    answer: 'Có, WeddingLove tích hợp tính năng đính kèm thông tin tài khoản ngân hàng hoặc mã QR thanh toán một cách tinh tế, giúp khách mời dễ dàng gửi quà mừng (mừng cưới online) một cách thuận tiện nhất.'
  }
];
