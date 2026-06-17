'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function OidSearchForm(): React.ReactNode {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [oid, setOid] = useState(searchParams.get('oid') ?? '');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const trimmed = oid.trim();
    if (!trimmed) return;
    const params = new URLSearchParams({ oid: trimmed });
    router.push(`/?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={oid}
        onChange={(e) => setOid(e.target.value)}
        placeholder="Enter an OID (e.g. 2.16.840.1.114222.4.11.837)"
        className="flex-1 rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm font-mono text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
      />
      <Button type="submit" size="md">
        Look up
      </Button>
    </form>
  );
}
