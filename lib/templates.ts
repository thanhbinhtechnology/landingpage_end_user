import type { Template, TemplateCategory } from '@/lib/types';

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'minimal', label: 'Tối giản' },
  { id: 'classic', label: 'Cổ điển' },
  { id: 'modern', label: 'Hiện đại' },
  { id: 'premium', label: 'Premium' },
];

export const TEMPLATES: Template[] = [
  {
    id: '1',
    title: 'Elegant Minimalist',
    description: 'Sự giao thoa hoàn hảo giữa nét hiện đại và tối giản.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0uhxFIXqNOjDxfPAz5Cwb646O7rkRzUKWTlm6bTgH9ddbWr_9sd3az7tAJFLUdnsaexrU4rOKYirg4mgdNHE6D343VZ_1vKBQu3sCfQC2q4S26HiAQA3WLY0tOyN6bkzTQSoDjAsBtul_O5liDSe7vCe0a0dp4-fAwe4dKsBlugQZyGha6E3R9EtNDy-yQqDxHKsgfAGoJjEKYlxokZveh38IPkBSA2RJHUCXYdFbrbJBkHXT5jouxQ2hV_F',
    category: 'minimal',
    isPremium: true,
  },
  {
    id: '2',
    title: 'Vintage Romance',
    description: 'Dành cho những tâm hồn hoài cổ & lãng mạn.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0ujVEqv2Ww9_kwr2-xC10cOAqDjNpdbvJTBu3RXlycdk6kAJ0guAPBLTMf6hQRO88F1U_F-_IXBa9BRsB81RTXXMwJPE3l5y47dUEW9LfruSNNHdjDIwxwVsXpkl0aSwawgxyXXG5_OuxzxmlKHDzkJeV5tSvUjlH3Ji8guWQzYrQC9D3PVnsJJMZxjALfGuSFwsnJZuQhsCVDk7jkvUhAIwcaW96C9-cDaZ5iDBYYEPyj45RZijhnudXwyi',
    category: 'classic',
  },
  {
    id: '3',
    title: 'Cinematic Story',
    description: 'Kể lại câu chuyện của riêng hai bạn.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0ujtgX-Vpn1WZT4xTos_UGRTS9vYYk48jDm7GTwaKIVF-9zdPqnKXmC2PmBaRYOqo5oCjbwSorMyE3X48kaii93rKzbeZejzI2aCEu0-LongmhUG9MyMm1YRM7Ow6T03FX3xg8T2g-zHz4KpkgYKCKsJmYN-Z-ARNVP_B-rzpAb__dtzWqGkAsieN840ZTnL3gUppylN3MdsgFnQd_gk8l471dOVAAVc8lW08sSD8HJ2MlD9o9IlGWOwjqAQ',
    category: 'modern',
  },
  {
    id: '4',
    title: 'Royal Night',
    description: 'Sự sang trọng và quý phái cho ngày trọng đại.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNfN9ePDWtFMF8Ev922a6_QHxiXe7QHd8Fyi2B61Zd4GOAj-ukcL2pNOeBuXkJ72s_P6XceICcBhv6phe7eOlarjjNLDOTyw9966fd5rfybWySGtzHxg5_M8iSRe-Muh2LrhKbQd2tvVhdwQIj740HSeWWLyiSK8BwlxHBqiudzz0Ovcv51wKcp2tciVHnFh29HBYyn4Ocd2NEmESbGMo9cyusZTNqQr9a46xHAg2e5H1sc8sbpGvrqhTJ7LcB10mX1rBQ6im9KKUe',
    category: 'premium',
    isPremium: true,
  },
  {
    id: '5',
    title: 'Sunny Garden',
    description: 'Tình yêu nồng cháy giữa rừng hoa cỏ dại.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0uiA-GRj9WzM-83FQZexKn-motAlyaT-loMk-9hg4dxk3-PHi9gERzmAWAn6MPW0V0cS6ECIYSoU-H3N2xP8qsnknFcsCEhQKqwAqIo-C0y0UqL2kWf69P3_LwfnqPEGAyjMxNV_iDbBOflQfQCghp6VFxfT6Or66UH8B8sX3M29_DY9RoAXA4UiiELyTAHPGsevFbXpIHpjqf42KdbbHvkoqUZv9SVTl11BGAB6-_sZj-h9d-5LEvbIGlPJ',
    category: 'modern',
  },
  {
    id: '6',
    title: 'Evening Mist',
    description: 'Huyền bí và quyến rũ như hoàng hôn.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0ui9F22Y8NXDa-iYlHmp0Sqb5Y_eaKA3bJAfMGvR9hcFf95sLclQprPpZZ_N_MJX3rRFA8TR3ahFqqy7AZjkHmJMcUryKUybpLMXGTb4ksJhzxju8I3dJzp0mosnmH8TvKeq8carB97hvB099bF3m6OOJN-tHLeqEig46wVjj8VI65MuyxoxPTzKNuC58qFNFmyGMjnIjv0UzPYEVLJbY71dA07hj_huEZSEZr8V4YmftUFWP40nEJ7JB9AQ',
    category: 'classic',
  },
  {
    id: '7',
    title: 'Pure White',
    description: 'Tinh khôi, thanh lịch với nền trắng và typography serif.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDj6g0K5CSF3alUTJZj6lMTTfBnQmr1YALSW-YnrGEwk7QIYRYnkpdY1onc9SVv7o3dlF814L3KKKmWCGTa7rOXO_oW9OcpNHoYzmMn_lEgA1riIGH5ms5BsZCBobdDKTPgQrdePKJlb9kL8qYjFrtHpDPtdNGWsBojG1SA2Y0RentLzvo2W64RcLfTaXQEdGhgKKHu7MzWD-qLujBxo-1BoXRPZIRNB1Y31WMf10ryR0x2Z_8ZAkAIV0aQ9ZhRKZEDTbKy9nLgAiP',
    category: 'minimal',
  },
  {
    id: '8',
    title: 'Blush Dream',
    description: 'Gam hồng pastel dịu dàng cho đám cưới lãng mạn.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBTtZvHZq5ry0lvyPY51MzjDWm9i4LRH5ncic8Ech6tOkbAV75CyLVdvp-IgOByFLh9L716Jcza_I81xTPRX7n52rn_j0DB0mZnbN57tKQTFuqC2FMM10gfHYt7svlnGYVgiL8GPrEHonvyVhKgW35z0veQneU59iBEzLPg38qV1BXuAIj30gyh1imW-h-Q0oiwPTU756n1xnt9It_fhgDOJTJr7jv5v96CPp0bJY4q3g-TbNXRzyaXbSA-55-UpULByS5QlIbVgYQH',
    category: 'modern',
    isPremium: true,
  },
  {
    id: '9',
    title: 'Golden Heritage',
    description: 'Họa tiết vàng đồng sang trọng, phong cách cổ điển Á Đông.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNfN9ePDWtFMF8Ev922a6_QHxiXe7QHd8Fyi2B61Zd4GOAj-ukcL2pNOeBuXkJ72s_P6XceICcBhv6phe7eOlarjjNLDOTyw9966fd5rfybWySGtzHxg5_M8iSRe-Muh2LrhKbQd2tvVhdwQIj740HSeWWLyiSK8BwlxHBqiudzz0Ovcv51wKcp2tciVHnFh29HBYyn4Ocd2NEmESbGMo9cyusZTNqQr9a46xHAg2e5H1sc8sbpGvrqhTJ7LcB10mX1rBQ6im9KKUe',
    category: 'classic',
    isPremium: true,
  },
  {
    id: '10',
    title: 'Coastal Breeze',
    description: 'Xanh biển nhẹ nhàng cho đám cưới ngoài trời.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0ujtgX-Vpn1WZT4xTos_UGRTS9vYYk48jDm7GTwaKIVF-9zdPqnKXmC2PmBaRYOqo5oCjbwSorMyE3X48kaii93rKzbeZejzI2aCEu0-LongmhUG9MyMm1YRM7Ow6T03FX3xg8T2g-zHz4KpkgYKCKsJmYN-Z-ARNVP_B-rzpAb__dtzWqGkAsieN840ZTnL3gUppylN3MdsgFnQd_gk8l471dOVAAVc8lW08sSD8HJ2MlD9o9IlGWOwjqAQ',
    category: 'modern',
  },
  {
    id: '11',
    title: 'Floral Grace',
    description: 'Họa tiết hoa lá tinh tế, nữ tính và ấm áp.',
    image:
      'https://lh3.googleusercontent.com/aida/ADBb0uiA-GRj9WzM-83FQZexKn-motAlyaT-loMk-9hg4dxk3-PHi9gERzmAWAn6MPW0V0cS6ECIYSoU-H3N2xP8qsnknFcsCEhQKqwAqIo-C0y0UqL2kWf69P3_LwfnqPEGAyjMxNV_iDbBOflQfQCghp6VFxfT6Or66UH8B8sX3M29_DY9RoAXA4UiiELyTAHPGsevFbXpIHpjqf42KdbbHvkoqUZv9SVTl11BGAB6-_sZj-h9d-5LEvbIGlPJ',
    category: 'classic',
  },
  {
    id: '12',
    title: 'Modern Line',
    description: 'Đường nét geometry tối giản, layout hiện đại.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDDj6g0K5CSF3alUTJZj6lMTTfBnQmr1YALSW-YnrGEwk7QIYRYnkpdY1onc9SVv7o3dlF814L3KKKmWCGTa7rOXO_oW9OcpNHoYzmMn_lEgA1riIGH5ms5BsZCBobdDKTPgQrdePKJlb9kL8qYjFrtHpDPtdNGWsBojG1SA2Y0RentLzvo2W64RcLfTaXQEdGhgKKHu7MzWD-qLujBxo-1BoXRPZIRNB1Y31WMf10ryR0x2Z_8ZAkAIV0aQ9ZhRKZEDTbKy9nLgAiP',
    category: 'minimal',
  },
];

export function filterTemplates(category: TemplateCategory): Template[] {
  return filterTemplatesList(TEMPLATES, category);
}

export function filterTemplatesList(
  templates: Template[],
  category: TemplateCategory,
): Template[] {
  if (category === 'all') return templates;
  if (category === 'premium') return templates.filter((t) => t.isPremium);
  return templates.filter((t) => t.category === category);
}
