'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

interface ValueSetFiltersProps {
  versions: string[];
  profiles: string[];
  currentVersion?: string;
  currentProfile?: string;
  currentDate?: string;
  oid: string;
}

export function ValueSetFilters({
  versions,
  profiles,
  currentVersion,
  currentProfile,
  currentDate,
  oid,
}: ValueSetFiltersProps): React.ReactNode {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (key: string, value: string | null, clearKeys?: string[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      if (clearKeys) {
        clearKeys.forEach((k) => params.delete(k));
      }
      router.push(`/?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Version selector */}
      <div className="flex items-center gap-1.5">
        <label htmlFor="version-select" className="text-xs font-medium text-zinc-500">Version</label>
        <select
          id="version-select"
          value={currentVersion ?? ''}
          onChange={(e) => updateParam('version', e.target.value || null, ['date'])}
          className="rounded border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-700 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300"
        >
          <option value="">Latest</option>
          {versions.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </div>

      {/* Profile selector */}
      <div className="flex items-center gap-1.5">
        <label htmlFor="profile-select" className="text-xs font-medium text-zinc-500">Profile</label>
        <select
          id="profile-select"
          value={currentProfile ?? ''}
          onChange={(e) => updateParam('profile', e.target.value || null)}
          className="rounded border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-700 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300 max-w-[200px]"
        >
          <option value="">Default</option>
          {profiles.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      {/* Effective date picker */}
      <div className="flex items-center gap-1.5">
        <label htmlFor="date-input" className="text-xs font-medium text-zinc-500">Effective date</label>
        <input
          id="date-input"
          type="date"
          value={currentDate ? `${currentDate.slice(0, 4)}-${currentDate.slice(4, 6)}-${currentDate.slice(6, 8)}` : ''}
          max={new Date().toISOString().split('T')[0]}
          onChange={(e) => {
            const raw = e.target.value.replace(/-/g, '');
            updateParam('date', raw || null, ['version']);
          }}
          className="rounded border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-700 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300"
        />
        {currentDate && (
          <button
            onClick={() => updateParam('date', null)}
            className="text-xs text-zinc-400 hover:text-zinc-600"
            aria-label="Clear date"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
