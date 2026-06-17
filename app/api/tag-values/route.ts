import { NextRequest } from 'next/server';
import { createUtilityClient } from '@/lib/vsac';

export async function GET(request: NextRequest): Promise<Response> {
  const name = request.nextUrl.searchParams.get('name');
  if (!name) {
    return Response.json({ error: 'Missing tag name' }, { status: 400 });
  }

  try {
    const utility = createUtilityClient();
    const result = await utility.getTagValues(name);
    const values = result.tagValues?.value ?? [];
    return Response.json({ values });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to fetch tag values';
    return Response.json({ error: message }, { status: 500 });
  }
}
