'use client';

import { useState } from 'react';
import type { Concept } from '@cql-labs/vsac-api';
import { Button } from '@/components/ui/button';

interface ExportButtonProps {
  concepts: Concept[];
  oid: string;
  version: string;
  disabled?: boolean;
}

function toCsv(concepts: Concept[]): string {
  const header = 'Code,Code System,Code System Name,Code System Version,Display Name';
  const rows = concepts.map((c) =>
    [c.code, c.codeSystem, c.codeSystemName, c.codeSystemVersion, c.displayName]
      .map((v) => `"${(v ?? '').replace(/"/g, '""')}"`)
      .join(',')
  );
  return [header, ...rows].join('\n');
}

function toJson(concepts: Concept[]): string {
  return JSON.stringify(
    concepts.map((c) => ({
      code: c.code,
      codeSystem: c.codeSystem,
      codeSystemName: c.codeSystemName,
      codeSystemVersion: c.codeSystemVersion,
      displayName: c.displayName,
    })),
    null,
    2
  );
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ExportButton({ concepts, oid, version, disabled }: ExportButtonProps): React.ReactNode {
  const [open, setOpen] = useState(false);

  const baseName = `${oid}_v${version.replace(/\s/g, '_')}`;

  const handleCsv = (): void => {
    downloadFile(toCsv(concepts), `${baseName}.csv`, 'text/csv');
    setOpen(false);
  };

  const handleJson = (): void => {
    downloadFile(toJson(concepts), `${baseName}.json`, 'application/json');
    setOpen(false);
  };

  return (
    <div className="relative">
      <Button
        variant="secondary"
        size="sm"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
          <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
        </svg>
        Export
      </Button>

      {open && (
        <div className="absolute right-0 top-full mt-1 z-10 w-32 rounded-md border border-zinc-200 bg-white shadow-md dark:bg-zinc-900 dark:border-zinc-700">
          <button
            className="w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800 rounded-t-md"
            onClick={handleCsv}
          >
            CSV
          </button>
          <button
            className="w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800 rounded-b-md"
            onClick={handleJson}
          >
            JSON
          </button>
        </div>
      )}
    </div>
  );
}
