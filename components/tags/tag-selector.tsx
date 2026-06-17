'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Spinner } from '@/components/ui/spinner';
import { Button } from '@/components/ui/button';

interface TagSelectorProps {
  tagNames: string[];
}

export function TagSelector({ tagNames }: TagSelectorProps): React.ReactNode {
  const router = useRouter();
  const [selectedName, setSelectedName] = useState('');
  const [tagValues, setTagValues] = useState<string[]>([]);
  const [selectedValue, setSelectedValue] = useState('');
  const [loadingValues, setLoadingValues] = useState(false);
  const [valuesError, setValuesError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedName) {
      setTagValues([]);
      setSelectedValue('');
      return;
    }

    setLoadingValues(true);
    setValuesError(null);
    setSelectedValue('');

    fetch(`/api/tag-values?name=${encodeURIComponent(selectedName)}`)
      .then((res) => res.json())
      .then((data: { values?: string[]; error?: string }) => {
        if (data.error) throw new Error(data.error);
        setTagValues(data.values ?? []);
      })
      .catch((err: unknown) => {
        setValuesError(err instanceof Error ? err.message : 'Failed to load tag values.');
        setTagValues([]);
      })
      .finally(() => setLoadingValues(false));
  }, [selectedName]);

  const handleSearch = (): void => {
    if (!selectedName || !selectedValue) return;
    const params = new URLSearchParams({ tagName: selectedName, tagValue: selectedValue });
    router.push(`/tags/results?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="tag-name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
          Tag name
        </label>
        <select
          id="tag-name"
          value={selectedName}
          onChange={(e) => setSelectedName(e.target.value)}
          className="block w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
        >
          <option value="">Select a tag name...</option>
          {tagNames.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tag-value" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
          Tag value
        </label>
        <div className="relative">
          <select
            id="tag-value"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            disabled={!selectedName || loadingValues}
            className="block w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
          >
            <option value="">
              {loadingValues ? 'Loading...' : !selectedName ? 'Select a tag name first' : 'Select a tag value...'}
            </option>
            {tagValues.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
          {loadingValues && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Spinner className="h-4 w-4" />
            </div>
          )}
        </div>
        {valuesError && (
          <p className="mt-1 text-xs text-red-600">{valuesError}</p>
        )}
      </div>

      <Button
        onClick={handleSearch}
        disabled={!selectedName || !selectedValue}
      >
        Search
      </Button>
    </div>
  );
}
