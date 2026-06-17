'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface SearchFormProps {
  defaultValue?: string;
}

export function SearchForm({ defaultValue = '' }: SearchFormProps): React.ReactNode {
  const router = useRouter();
  const [term, setTerm] = useState(defaultValue);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = term.trim();
    if (!trimmed) return;
    router.push(`/search?q=${encodeURIComponent(trimmed)}&page=1`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search value sets by name (e.g. Diabetes, Ethnicity)"
        className="flex-1 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
      />
      <Button type="submit" size="md">
        Search
      </Button>
    </form>
  );
}
