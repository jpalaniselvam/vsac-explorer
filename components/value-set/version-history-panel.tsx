'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface VersionHistoryPanelProps {
  versions: string[];
  currentVersion: string | undefined;
  oid: string;
}

export function VersionHistoryPanel({
  versions,
  currentVersion,
  oid,
}: VersionHistoryPanelProps): React.ReactNode {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectVersion = (v: string): void => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('version', v);
    params.delete('date');
    router.push(`/?${params.toString()}`);
  };

  const currentIndex = versions.findIndex((v) => v === currentVersion);

  const handlePrev = (): void => {
    if (currentIndex < versions.length - 1) selectVersion(versions[currentIndex + 1]);
  };
  const handleNext = (): void => {
    if (currentIndex > 0) selectVersion(versions[currentIndex - 1]);
  };

  if (versions.length === 0) {
    return (
      <div className="py-4 text-center text-sm text-zinc-500">
        No version history available.
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between pb-2">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">Versions</span>
        <div className="flex gap-1">
          <button
            onClick={handleNext}
            disabled={currentIndex <= 0}
            className="rounded px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Newer version"
          >
            ↑
          </button>
          <button
            onClick={handlePrev}
            disabled={currentIndex >= versions.length - 1}
            className="rounded px-2 py-1 text-xs text-zinc-500 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Older version"
          >
            ↓
          </button>
        </div>
      </div>
      <ul className="max-h-60 overflow-y-auto space-y-0.5">
        {versions.map((v) => (
          <li key={v}>
            <button
              onClick={() => selectVersion(v)}
              className={`w-full rounded px-3 py-1.5 text-left font-mono text-xs transition-colors ${
                v === currentVersion
                  ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950 dark:text-blue-300'
                  : 'text-zinc-600 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800'
              }`}
            >
              {v}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
