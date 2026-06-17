'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import type { Program } from '@cql-labs/vsac-api';

interface ProgramsSidebarProps {
  programs: Program[];
}

export function ProgramsSidebar({ programs }: ProgramsSidebarProps): React.ReactNode {
  const params = useParams();
  const currentName = params.programName
    ? decodeURIComponent(params.programName as string)
    : null;

  return (
    <nav aria-label="Programs">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
        Programs
      </p>
      <ul className="space-y-0.5">
        {programs.map((program) => {
          const isActive = program.name === currentName;
          return (
            <li key={program.name}>
              <Link
                href={`/programs/${encodeURIComponent(program.name)}`}
                className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-medium dark:bg-blue-950 dark:text-blue-300'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
                }`}
              >
                {program.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
