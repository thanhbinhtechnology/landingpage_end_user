import { NextRequest, NextResponse } from 'next/server';
import { fetchPublicCardTemplates } from '@/lib/api/card-templates';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const page = Number(searchParams.get('page') ?? '1');
  const limit = Number(searchParams.get('limit') ?? '12');

  try {
    const data = await fetchPublicCardTemplates({
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 12,
    });
    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load templates';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
