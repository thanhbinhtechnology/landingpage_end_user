import HomePage from '@/components/home-page';
import { fetchPublicCardTemplates } from '@/lib/api/card-templates';

export const revalidate = 60;

export default async function Page() {
  let templates: Awaited<ReturnType<typeof fetchPublicCardTemplates>>['templates'] = [];

  try {
    const result = await fetchPublicCardTemplates({ page: 1, limit: 12 });
    templates = result.templates;
  } catch {
    templates = [];
  }

  return <HomePage templates={templates} />;
}
