import { getApiKey } from '@/lib/cookies';
import { ApiKeyForm } from '@/components/settings/api-key-form';

interface PageProps {
  searchParams: Promise<{ saved?: string; cleared?: string }>;
}

export default async function SettingsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  const apiKey = await getApiKey();
  const maskedKey = apiKey
    ? '••••••••••••' + apiKey.slice(-4)
    : undefined;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">API Key Configuration</h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          A UMLS API key is required to retrieve value set content from VSAC. Keys are free and issued
          by the National Library of Medicine.{' '}
          <a
            href="https://uts.nlm.nih.gov/uts/signup-login"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Register for a UMLS account
          </a>
        </p>
      </div>

      {params.saved && (
        <div className="mb-6 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          API key saved successfully.
        </div>
      )}
      {params.cleared && (
        <div className="mb-6 rounded-md border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700">
          API key cleared.
        </div>
      )}

      <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:bg-zinc-900 dark:border-zinc-800">
        <div className="mb-4 flex items-center gap-2">
          {apiKey ? (
            <>
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Connected</span>
            </>
          ) : (
            <>
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-400" />
              <span className="text-sm font-medium text-zinc-500">Not configured</span>
            </>
          )}
        </div>

        <ApiKeyForm maskedKey={maskedKey} hasKey={!!apiKey} />
      </div>
    </div>
  );
}
