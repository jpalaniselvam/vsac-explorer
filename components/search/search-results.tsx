import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';

type BadgeVariant = 'active' | 'inactive' | 'draft';
import type { FhirValueSetEntry } from '@/lib/fhir';

interface SearchResultsProps {
  results: FhirValueSetEntry[];
  query: string;
  noApiKey?: boolean;
}

export function SearchResults({ results, query, noApiKey }: SearchResultsProps): React.ReactNode {
  if (noApiKey) {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
        <p className="text-sm font-medium text-amber-800">API key required</p>
        <p className="mt-1 text-sm text-amber-700">
          A UMLS API key is needed to search value sets.{' '}
          <Link href="/settings" className="font-medium underline">
            Configure your API key
          </Link>{' '}
          to continue.
        </p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState
        message="No results found"
        description={`No value sets matched "${query}". Try a different search term.`}
      />
    );
  }

  return (
    <ul className="divide-y divide-zinc-100 dark:divide-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
      {results.map((entry) => (
        <li key={entry.oid} className="px-5 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <Link
                href={`/?oid=${encodeURIComponent(entry.oid)}`}
                className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:text-blue-700 dark:hover:text-blue-400"
              >
                {entry.title ?? entry.name}
              </Link>
              <p className="mt-0.5 font-mono text-xs text-zinc-400">{entry.oid}</p>
              {entry.publisher && (
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{entry.publisher}</p>
              )}
            </div>
            {entry.status && (
              <Badge
                label={entry.status}
                variant={
                  ((['active', 'inactive', 'draft'] as BadgeVariant[]).includes(entry.status as BadgeVariant)
                    ? entry.status
                    : 'inactive') as BadgeVariant
                }
              />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
