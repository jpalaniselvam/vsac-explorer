import Link from 'next/link';
import { createSVSClient } from '@/lib/vsac';
import { getApiKey } from '@/lib/cookies';
import { TagResults } from '@/components/tags/tag-results';
import type { ValueSetWithMetadata } from '@cql-labs/vsac-api';

interface PageProps {
  searchParams: Promise<{ tagName?: string; tagValue?: string }>;
}

export default async function TagResultsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const { tagName, tagValue } = await searchParams;

  if (!tagName || !tagValue) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
          <Link href="/tags" className="hover:text-zinc-700">Tag Search</Link>
          <span>/</span>
          <span className="text-zinc-700">Results</span>
        </nav>
        <div className="rounded-md border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-500">
          Select a tag name and value to search.{' '}
          <Link href="/tags" className="text-blue-600 hover:underline">Go back</Link>
        </div>
      </div>
    );
  }

  const apiKey = await getApiKey();
  let results: ValueSetWithMetadata[] = [];
  let error: string | null = null;

  if (!apiKey) {
    error = 'API key required. Configure your key in Settings to search by tag.';
  } else {
    try {
      const svs = createSVSClient(apiKey);
      const vsList = await svs.retrieveMultipleValueSets({ tagName, tagValue });
      results = vsList ?? [];
    } catch (err) {
      error = err instanceof Error ? err.message : 'Failed to search by tag.';
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
        <Link href="/tags" className="hover:text-zinc-700">Tag Search</Link>
        <span>/</span>
        <span className="text-zinc-700 dark:text-zinc-300">{tagName}: {tagValue}</span>
      </nav>

      <div className="mb-6">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {tagName}: {tagValue}
        </h1>
      </div>

      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4">
          <p className="text-sm text-red-700">{error}</p>
          {!apiKey && (
            <Link href="/settings" className="mt-2 inline-block text-sm text-red-700 underline">
              Configure API key
            </Link>
          )}
        </div>
      ) : (
        <TagResults results={results} tagName={tagName} tagValue={tagValue} />
      )}
    </div>
  );
}
