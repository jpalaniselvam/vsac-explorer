import { createUtilityClient } from '@/lib/vsac';
import { TagSelector } from '@/components/tags/tag-selector';

export default async function TagsPage(): Promise<React.ReactNode> {
  const utility = createUtilityClient();

  let tagNames: string[] = [];
  let error: string | null = null;

  try {
    const result = await utility.getTagNames();
    tagNames = result.tagNames?.name ?? [];
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load tag names.';
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Tag Search</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Discover value sets by tag — select a tag name and value to find all associated value sets.
        </p>
      </div>

      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <div className="rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 p-6">
          <TagSelector tagNames={tagNames} />
        </div>
      )}
    </div>
  );
}
