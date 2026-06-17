import { SearchForm } from '@/components/search/search-form';
import { SearchResults } from '@/components/search/search-results';
import { SearchPagination } from '@/components/search/search-pagination';
import { ErrorMessage } from '@/components/ui/error-message';
import { getApiKey } from '@/lib/cookies';
import { searchValueSets } from '@/lib/fhir';
import type { FhirValueSetEntry } from '@/lib/fhir';

interface PageProps {
  searchParams: Promise<{ q?: string; page?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const page = Math.max(1, parseInt(params.page ?? '1', 10) || 1);

  if (!query) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-24 sm:px-6">
        <div className="w-full max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">
            Value Set Search
          </p>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
            Search by name
          </h1>
          <p className="mt-4 text-base text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Find value sets by title — no OID required. Results link directly to the full value set lookup.
          </p>
          <div className="mt-8">
            <SearchForm />
          </div>
        </div>
      </div>
    );
  }

  const apiKey = await getApiKey();

  if (!apiKey) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SearchForm defaultValue={query} />
        <div className="mt-6">
          <SearchResults results={[]} query={query} noApiKey />
        </div>
      </div>
    );
  }

  let results: FhirValueSetEntry[] = [];
  let total = 0;
  let totalPages = 1;
  let errorMessage: string | null = null;

  try {
    const data = await searchValueSets(apiKey, query, page, 10);
    results = data.results;
    total = data.total;
    totalPages = data.totalPages;
  } catch (err) {
    errorMessage = err instanceof Error ? err.message : 'Search failed';
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <SearchForm defaultValue={query} />
      </div>

      {errorMessage ? (
        <ErrorMessage message={errorMessage} />
      ) : (
        <>
          {total > 0 && (
            <p className="mb-3 text-sm text-zinc-500">
              {total} result{total !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
            </p>
          )}
          <SearchResults results={results} query={query} />
          <SearchPagination query={query} page={page} totalPages={totalPages} />
        </>
      )}
    </div>
  );
}
