import Link from 'next/link';
import type { Program } from '@cql-labs/vsac-api';

interface ProgramListProps {
  programs: Program[];
}

export function ProgramList({ programs }: ProgramListProps): React.ReactNode {
  if (programs.length === 0) {
    return (
      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-10 text-center">
        <p className="text-sm text-zinc-500">No programs available.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {programs.map((program) => (
        <li key={program.name}>
          <Link
            href={`/programs/${encodeURIComponent(program.name)}`}
            className="block rounded-lg border border-zinc-200 bg-white p-5 hover:border-blue-200 hover:bg-blue-50 transition-colors dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-800"
          >
            <div className="font-medium text-zinc-900 dark:text-zinc-100">{program.name}</div>
            {program.description && (
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">{program.description}</p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
