import { createUtilityClient } from '@/lib/vsac';
import { ReleaseList } from '@/components/programs/release-list';

interface PageProps {
  params: Promise<{ programName: string }>;
}

export default async function ProgramDetailPage({ params }: PageProps): Promise<React.ReactNode> {
  const { programName } = await params;
  const name = decodeURIComponent(programName);
  const utility = createUtilityClient();

  let releases: { name: string; releaseDate: number; isPublished?: number }[] = [];
  let description = '';
  let error: string | null = null;

  try {
    const program = await utility.getProgram(name);
    description = program.description ?? '';
    releases = program.release ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load program details.';
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">{name}</h1>
        {description && (
          <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400 max-w-prose">{description}</p>
        )}
      </div>

      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Releases
          </p>
          <ReleaseList releases={releases} programName={name} />
        </div>
      )}
    </div>
  );
}
