import Link from 'next/link';
import { OidSearchForm } from '@/components/value-set/oid-search-form';
import { ValueSetMetadata } from '@/components/value-set/value-set-metadata';
import { ConceptTable } from '@/components/value-set/concept-table';
import { ValueSetFilters } from '@/components/value-set/value-set-filters';
import { VersionHistoryPanel } from '@/components/value-set/version-history-panel';
import { ExportButton } from '@/components/value-set/export-button';
import { Spinner } from '@/components/ui/spinner';
import { getApiKey } from '@/lib/cookies';
import { createSVSClient, createUtilityClient } from '@/lib/vsac';
import type { ValueSetWithMetadata } from '@cql-labs/vsac-api';

interface PageProps {
  searchParams: Promise<{
    oid?: string;
    version?: string;
    profile?: string;
    date?: string;
    release?: string;
  }>;
}

type ValueSetResult =
  | { type: 'no-oid' }
  | { type: 'no-key' }
  | { type: 'not-found' }
  | { type: 'auth-error' }
  | { type: 'error'; message: string }
  | { type: 'success'; data: ValueSetWithMetadata; versions: string[]; profiles: string[] };

async function fetchValueSetData(
  oid: string,
  apiKey: string,
  version?: string,
  profile?: string,
  date?: string,
  release?: string
): Promise<ValueSetResult> {
  const svs = createSVSClient(apiKey);
  const utility = createUtilityClient();

  try {
    const [vsResult, versionsResult, profilesResult] = await Promise.allSettled([
      svs.retrieveMultipleValueSets({
        ids: [oid],
        ...(version ? { version } : {}),
        ...(profile ? { profile } : {}),
        ...(date ? { effectiveDate: date } : {}),
        ...(release ? { release } : {}),
      }),
      utility.getOidVersions(oid),
      utility.getProfiles(),
    ]);

    if (vsResult.status === 'rejected') {
      const msg = vsResult.reason instanceof Error ? vsResult.reason.message : String(vsResult.reason);
      if (msg.includes('401') || msg.includes('403') || msg.toLowerCase().includes('auth')) {
        return { type: 'auth-error' };
      }
      if (msg.includes('404') || msg.toLowerCase().includes('not found')) {
        return { type: 'not-found' };
      }
      return { type: 'error', message: msg };
    }

    const vsList = vsResult.value;
    if (!vsList || vsList.length === 0) return { type: 'not-found' };

    const versions =
      versionsResult.status === 'fulfilled'
        ? (versionsResult.value.VersionList?.version ?? [])
        : [];

    const profiles =
      profilesResult.status === 'fulfilled'
        ? (profilesResult.value.ProfileList?.profile ?? [])
        : [];

    return { type: 'success', data: vsList[0], versions, profiles };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return { type: 'error', message: msg };
  }
}

export default async function HomePage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  const { oid, version, profile, date, release } = params;

  if (!oid) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-24 sm:px-6">
        <div className="w-full max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-4">
            Public Value Set Search
          </p>
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
            Search value sets by OID
          </h1>
          <p className="mt-4 text-base text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
            Find curated lists of medical codes and their terms — retrieve any published value set by its unique identifier.
          </p>
          <div className="mt-8">
            <OidSearchForm />
          </div>
          <p className="mt-5 text-xs text-zinc-400">
            Try:{' '}
            {[
              { label: 'Ethnicity', oid: '2.16.840.1.114222.4.11.837' },
              { label: 'Diabetes', oid: '2.16.840.1.113883.3.464.1003.103.12.1001' },
            ].map((ex) => (
              <Link key={ex.oid} href={`/?oid=${ex.oid}`} className="text-blue-600 hover:underline mr-3">
                {ex.label}
              </Link>
            ))}
          </p>
        </div>
      </div>
    );
  }

  const apiKey = await getApiKey();

  if (!apiKey) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <OidSearchForm />
        <div className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-6">
          <p className="text-sm font-medium text-amber-800">API key required</p>
          <p className="mt-1 text-sm text-amber-700">
            A UMLS API key is needed to retrieve value set content.{' '}
            <Link href="/settings" className="font-medium underline">
              Configure your API key
            </Link>{' '}
            to continue.
          </p>
        </div>
      </div>
    );
  }

  const result = await fetchValueSetData(oid, apiKey, version, profile, date, release);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <OidSearchForm />
      </div>

      {result.type === 'auth-error' && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6">
          <p className="text-sm font-medium text-red-700">Authentication failed</p>
          <p className="mt-1 text-sm text-red-600">
            Your API key was rejected by VSAC. Please{' '}
            <Link href="/settings" className="underline">update your API key</Link>.
          </p>
        </div>
      )}

      {result.type === 'not-found' && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-6 text-center">
          <p className="text-sm font-medium text-zinc-700">Value set not found</p>
          <p className="mt-1 text-sm text-zinc-500">No value set was found for OID <span className="font-mono">{oid}</span>.</p>
        </div>
      )}

      {result.type === 'error' && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-6">
          <p className="text-sm text-red-700">{result.message}</p>
          <Link href={`/?oid=${oid}${version ? `&version=${version}` : ''}${profile ? `&profile=${encodeURIComponent(profile)}` : ''}`} className="mt-2 inline-block text-sm text-red-700 underline">
            Retry
          </Link>
        </div>
      )}

      {result.type === 'success' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
          {/* Sidebar: version history */}
          <aside className="lg:order-first">
            <div className="sticky top-4 rounded-lg border border-zinc-200 bg-white dark:bg-zinc-900 dark:border-zinc-800 p-4">
              <VersionHistoryPanel
                versions={result.versions}
                currentVersion={version ?? result.data.version}
                oid={oid}
              />
            </div>
          </aside>

          {/* Main content */}
          <div className="space-y-6">
            <ValueSetMetadata valueSet={result.data} />

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <ValueSetFilters
                  versions={result.versions}
                  profiles={result.profiles}
                  currentVersion={version}
                  currentProfile={profile}
                  currentDate={date}
                  oid={oid}
                />
                <ExportButton
                  concepts={result.data.concepts}
                  oid={oid}
                  version={result.data.version}
                  disabled={false}
                />
              </div>
              <ConceptTable concepts={result.data.concepts} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
