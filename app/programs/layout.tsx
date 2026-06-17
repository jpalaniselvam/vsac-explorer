import { createUtilityClient } from '@/lib/vsac';
import { ProgramsSidebar } from '@/components/programs/programs-sidebar';

export default async function ProgramsLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.ReactNode> {
  let programs: { name: string; description: string }[] = [];

  try {
    const utility = createUtilityClient();
    const result = await utility.getPrograms();
    programs = result.Program ?? [];
  } catch {
    // sidebar renders empty on error; pages handle their own errors
  }

  return (
    <div className="mx-auto flex max-w-7xl gap-0 px-4 sm:px-6 lg:px-8 py-8">
      {/* Left sidebar */}
      <aside className="w-64 shrink-0 pr-6">
        <div className="sticky top-8 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 p-3">
          <ProgramsSidebar programs={programs} />
        </div>
      </aside>

      {/* Center content */}
      <div className="min-w-0 flex-1">
        {children}
      </div>
    </div>
  );
}
