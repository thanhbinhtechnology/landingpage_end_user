import type { Template, TemplateCategory } from '@/lib/types';

const API_BASE =
  process.env.CARD_TEMPLATES_API_URL ??
  'https://api.thiepthanhbinh.com/api/v1/card-templates/public';

export interface CardTemplatesQuery {
  page?: number;
  limit?: number;
  status?: string;
  visibility?: string;
  createdByRole?: string;
}

export interface CardTemplatesResult {
  templates: Template[];
  page: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
}

interface ApiComponent {
  key?: string;
  props?: Record<string, unknown>;
}

interface ApiCardTemplateItem {
  id: string;
  name: string;
  description?: string | null;
  category?: string | null;
  thumbnailUrl?: string | null;
  imageFull?: string | null;
  status?: string;
  createdAt?: string;
  dataJson?: {
    components?: ApiComponent[];
    welcome?: { components?: ApiComponent[] };
  };
}

interface ApiCardTemplatesResponse {
  code: number;
  data?: {
    page_index: number;
    page_size: number;
    total_records: number;
    items: ApiCardTemplateItem[];
  };
  message?: string;
}

const IMAGE_PROP_KEYS = [
  'imageUrl',
  'couplePhotoUrl',
  'brideImageUrl',
  'groomImageUrl',
  'canvasBackgroundImageUrl',
] as const;

function pickImageFromProps(props?: Record<string, unknown>): string | null {
  if (!props) return null;
  for (const key of IMAGE_PROP_KEYS) {
    const value = props[key];
    if (typeof value === 'string' && value.trim()) return value;
  }
  if (Array.isArray(props.images) && typeof props.images[0] === 'string') {
    return props.images[0];
  }
  return null;
}

export function extractTemplateImage(item: ApiCardTemplateItem): string {
  if (item.imageFull?.trim()) return item.imageFull;
  if (item.thumbnailUrl?.trim()) return item.thumbnailUrl;

  const pools: ApiComponent[] = [
    ...(item.dataJson?.welcome?.components ?? []),
    ...(item.dataJson?.components ?? []),
  ];

  for (const component of pools) {
    const url = pickImageFromProps(component.props);
    if (url) return url;
  }

  return '/placeholder-template.svg';
}

function extractCoupleNames(item: ApiCardTemplateItem): {
  brideName?: string;
  groomName?: string;
} {
  const pools: ApiComponent[] = [
    ...(item.dataJson?.welcome?.components ?? []),
    ...(item.dataJson?.components ?? []),
  ];

  for (const component of pools) {
    const bride = component.props?.brideName;
    const groom = component.props?.groomName;
    if (typeof bride === 'string' && bride.trim()) {
      return {
        brideName: bride.trim(),
        groomName: typeof groom === 'string' && groom.trim() ? groom.trim() : undefined,
      };
    }
    if (typeof groom === 'string' && groom.trim()) {
      return { groomName: groom.trim() };
    }
  }

  return {};
}

function mapCategory(raw: string | null | undefined): TemplateCategory {
  const value = (raw ?? '').toLowerCase();
  if (value.includes('minimal') || value.includes('tối giản')) return 'minimal';
  if (value.includes('classic') || value.includes('cổ điển')) return 'classic';
  if (value.includes('premium')) return 'premium';
  if (value.includes('modern') || value.includes('hiện đại')) return 'modern';
  return 'modern';
}

export function mapApiItemToTemplate(item: ApiCardTemplateItem): Template {
  const couple = extractCoupleNames(item);
  const imageFull = item.imageFull?.trim() || undefined;
  const thumbnailUrl = item.thumbnailUrl?.trim() || undefined;

  return {
    id: item.id,
    title: item.name || 'Mẫu thiệp',
    description:
      item.description?.trim() ||
      'Mẫu thiệp cưới online — tùy chỉnh và gửi lời mời dễ dàng.',
    image: imageFull ?? thumbnailUrl ?? extractTemplateImage(item),
    imageFull,
    thumbnailUrl,
    category: mapCategory(item.category),
    isPremium: Boolean(item.category?.toLowerCase().includes('premium')),
    status: item.status,
    createdAt: item.createdAt,
    ...couple,
  };
}

export async function fetchPublicCardTemplates(
  query: CardTemplatesQuery = {},
): Promise<CardTemplatesResult> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 12;

  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    status: query.status ?? 'published',
    visibility: query.visibility ?? 'public',
    createdByRole: query.createdByRole ?? 'admin',
  });

  const headers: HeadersInit = {
    Accept: 'application/json',
  };

  const token = process.env.CARD_TEMPLATES_API_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}?${params.toString()}`, {
    headers,
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Card templates API error: ${res.status}`);
  }

  const json = (await res.json()) as ApiCardTemplatesResponse;

  if (json.code !== 200 || !json.data) {
    throw new Error(json.message ?? 'Invalid card templates response');
  }

  const { items, page_index, page_size, total_records } = json.data;
  const templates = items.map(mapApiItemToTemplate);

  return {
    templates,
    page: page_index,
    limit: page_size,
    totalRecords: total_records,
    totalPages: Math.max(1, Math.ceil(total_records / page_size)),
  };
}
