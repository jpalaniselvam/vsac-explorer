import { NextRequest } from 'next/server';
import { getApiKey } from '@/lib/cookies';
import { searchValueSets } from '@/lib/fhir';

export async function GET(request: NextRequest): Promise<Response> {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get('q')?.trim();

  if (!q) {
    return Response.json({ error: 'q is required' }, { status: 400 });
  }

  const apiKey = await getApiKey();
  if (!apiKey) {
    return Response.json({ error: 'API key required' }, { status: 401 });
  }

  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10) || 1);
  const pageSize = Math.max(1, Math.min(50, parseInt(searchParams.get('pageSize') ?? '10', 10) || 10));

  try {
    const result = await searchValueSets(apiKey, q, page, pageSize);
    return Response.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Search failed';
    return Response.json({ error: message }, { status: 500 });
  }
}
