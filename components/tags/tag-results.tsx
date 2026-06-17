import Link from 'next/link';
import type { ValueSetWithMetadata } from '@cql-labs/vsac-api';
import { Badge } from '@/components/ui/badge';

interface TagResultsProps {
  results: ValueSetWithMetadata[];
  tagName: string;
  tagValue: string;
}

export function TagResults({ results, tagName, tagValue }: TagResultsProps): React.ReactNode {
  if (results.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-10 text-center">
        <p className="text-sm text-zinc-500">
          No value sets found for tag <span className="font-medium">{tagName}</span>:{' '}
          <span className="font-medium">{tagValue}</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-sm text-zinc-500 mb-4">
        {results.length} value set{results.length === 1 ? '' : 's'} tagged with{' '}
        <span className="font-medium text-zinc-700">{tagName}</span>:{' '}
        <span className="font-medium text-zinc-700">{tagValue}</span>
      </p>
      <ul className="space-y-2">
        {results.map((vs) => {
          const statusVariant =
            vs.status?.toLowerCase() === 'active'
              ? 'active'
              : vs.status?.toLowerCase() === 'inactive'
                ? 'inactive'
                : 'draft';
          return (
            <li key={`${vs.id}-${vs.version}`}>
              <Link
                href={`/?oid=${vs.id}`}
                className="block rounded-lg border border-zinc-200 bg-white p-4 hover:border-blue-200 hover:bg-blue-50 transition-colors dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-medium text-sm text-zinc-900 dark:text-zinc-100">{vs.displayName}</span>
                    <div className="mt-0.5 flex items-center gap-3">
                      <span className="font-mono text-xs text-zinc-500">{vs.id}</span>
                      {vs.version && (
                        <span className="text-xs text-zinc-400">v{vs.version}</span>
                      )}
                    </div>
                  </div>
                  {vs.status && <Badge label={vs.status} variant={statusVariant} />}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
