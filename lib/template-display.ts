import type { Template } from '@/lib/types';

export function formatCoupleLine(
  template: Pick<Template, 'brideName' | 'groomName'>,
): string | null {
  const { brideName, groomName } = template;
  if (brideName && groomName) return `${brideName} & ${groomName}`;
  if (brideName) return brideName;
  if (groomName) return groomName;
  return null;
}

/** Cloudinary: tải đủ px cho màn retina (~430×2) để không bị mờ khi scale */
function enhancePreviewUrl(url: string): string {
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url;
  }
  if (/\/image\/upload\/[^v][^/]*,/.test(url) || url.includes('/image/upload/w_')) {
    return url;
  }
  return url.replace('/image/upload/', '/image/upload/w_960,q_auto:good,f_auto/');
}

export function getTemplatePreviewSrc(template: Template): string {
  const raw = template.imageFull ?? template.image;
  return enhancePreviewUrl(raw);
}
