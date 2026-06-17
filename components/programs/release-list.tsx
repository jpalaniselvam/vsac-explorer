'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Release } from '@cql-labs/vsac-api';
import { Button } from '@/components/ui/button';

interface ReleaseListProps {
  releases: Release[];
  programName: string;
}

function formatReleaseDate(releaseDate: number): string {
  const raw = String(releaseDate ?? '');
  if (raw.length === 8) {
    return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`;
  }
  if (raw.length > 8) {
    return new Date(releaseDate).toLocaleDateString();
  }
  return '';
}

export function ReleaseList({ releases, programName }: ReleaseListProps): React.ReactNode {
  const router = useRouter();
  const sorted = [...releases].sort((a, b) => b.releaseDate - a.releaseDate);
  const [selectedRelease, setSelectedRelease] = useState(sorted[0]?.name ?? '');
  const [oid, setOid] = useState('');

  const handleLookup = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = oid.trim();
    if (!trimmed || !selectedRelease) return;
    router.push(`/?${new URLSearchParams({ oid: trimmed, release: selectedRelease }).toString()}`);
  };

  if (releases.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-8 text-center">
        <p className="text-sm text-zinc-500">No releases available for this program.</p>
      </div>
    );
  }

  const selected = sorted.find((r) => r.name === selectedRelease);

  return (
    <div className="flex flex-col items-center gap-8 py-4">
      {/* Release dropdown row */}
      <div className="w-full max-w-xl">
        <label htmlFor="release-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Release
        </label>
        <select
          id="release-select"
          value={selectedRelease}
          onChange={(e) => setSelectedRelease(e.target.value)}
          className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
        >
          {sorted.map((release) => {
            const dateStr = formatReleaseDate(release.releaseDate);
            const isPublished = release.isPublished === 1 || release.isPublished === undefined;
            return (
              <option key={release.name} value={release.name}>
                {release.name}{!isPublished ? ' (Draft)' : ''}
              </option>
            );
          })}
        </select>
        {selected && (
          <p className="mt-1.5 text-xs text-zinc-400">
            {selected.isPublished === 0 ? 'Draft' : 'Published'}
            {formatReleaseDate(selected.releaseDate) ? ` · ${formatReleaseDate(selected.releaseDate)}` : ''}
          </p>
        )}
      </div>

      {/* OID lookup */}
      <div className="w-full max-w-xl">
        <label htmlFor="oid-input" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Value Set OID
        </label>
        <form onSubmit={handleLookup} className="flex gap-2">
          <input
            id="oid-input"
            type="text"
            value={oid}
            onChange={(e) => setOid(e.target.value)}
            placeholder="e.g. 2.16.840.1.114222.4.11.837"
            className="flex-1 rounded-lg border border-zinc-200 bg-white px-4 py-2.5 font-mono text-sm text-zinc-900 placeholder-zinc-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
          />
          <Button type="submit" disabled={!oid.trim() || !selectedRelease}>
            Look up
          </Button>
        </form>
        <p className="mt-1.5 text-xs text-zinc-400">
          Looks up this value set as it exists under{' '}
          <span className="font-medium text-zinc-500">{selectedRelease}</span>
        </p>
      </div>
    </div>
  );
}
