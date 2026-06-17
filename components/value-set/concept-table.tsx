'use client';

import { useState, useMemo } from 'react';
import type { Concept } from '@cql-labs/vsac-api';

type SortKey = keyof Concept;
type SortDir = 'asc' | 'desc';

interface ConceptTableProps {
  concepts: Concept[];
}

function SortIcon({ active, dir }: { active: boolean; dir: SortDir }): React.ReactNode {
  return (
    <span className={`ml-1 text-xs ${active ? 'text-blue-600' : 'text-zinc-400'}`}>
      {active ? (dir === 'asc' ? '↑' : '↓') : '↕'}
    </span>
  );
}

export function ConceptTable({ concepts }: ConceptTableProps): React.ReactNode {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('code');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  const handleSort = (key: SortKey): void => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return concepts.filter(
      (c) =>
        String(c.code ?? '').toLowerCase().includes(q) ||
        String(c.displayName ?? '').toLowerCase().includes(q) ||
        String(c.codeSystemName ?? '').toLowerCase().includes(q)
    );
  }, [concepts, search]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      const av = String(a[sortKey] ?? '');
      const bv = String(b[sortKey] ?? '');
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [filtered, sortKey, sortDir]);

  const columns: { key: SortKey; label: string; mono?: boolean }[] = [
    { key: 'code', label: 'Code', mono: true },
    { key: 'codeSystem', label: 'Code System', mono: true },
    { key: 'codeSystemName', label: 'Code System Name' },
    { key: 'codeSystemVersion', label: 'Version', mono: true },
    { key: 'displayName', label: 'Display Name' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-zinc-500">
          {filtered.length === concepts.length
            ? `${concepts.length} concept${concepts.length === 1 ? '' : 's'}`
            : `${filtered.length} of ${concepts.length} concepts`}
        </span>
        <input
          type="search"
          placeholder="Search concepts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
        />
      </div>

      {concepts.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 px-6 py-10 text-center">
          <p className="text-sm text-zinc-500">No concepts are included in this value set.</p>
        </div>
      ) : sorted.length === 0 ? (
        <div className="rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 px-6 py-10 text-center">
          <p className="text-sm text-zinc-500">No concepts match your search.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="min-w-full divide-y divide-zinc-100 dark:divide-zinc-800">
            <thead className="bg-zinc-50 dark:bg-zinc-900">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className="cursor-pointer select-none px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wide hover:text-zinc-700 dark:text-zinc-400"
                    onClick={() => handleSort(col.key)}
                  >
                    {col.label}
                    <SortIcon active={sortKey === col.key} dir={sortDir} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
              {sorted.map((concept, i) => (
                <tr key={`${concept.code}-${concept.codeSystem}-${i}`} className="hover:bg-zinc-50 dark:hover:bg-zinc-900">
                  <td className="px-4 py-2.5 font-mono text-xs text-zinc-700 dark:text-zinc-300">{concept.code}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">{concept.codeSystem}</td>
                  <td className="px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-300">{concept.codeSystemName}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">{concept.codeSystemVersion}</td>
                  <td className="px-4 py-2.5 text-sm text-zinc-700 dark:text-zinc-300">{concept.displayName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
