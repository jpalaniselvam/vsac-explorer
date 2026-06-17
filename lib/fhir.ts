const VSAC_FHIR_BASE = 'https://cts.nlm.nih.gov/fhir';

export interface FhirValueSetEntry {
  oid: string;
  name: string;
  title?: string;
  status?: string;
  publisher?: string;
}

export interface FhirSearchResult {
  results: FhirValueSetEntry[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

interface FhirBundleEntry {
  resource?: {
    id?: string;
    url?: string;
    name?: string;
    title?: string;
    status?: string;
    publisher?: string;
  };
}

interface FhirBundle {
  total?: number;
  entry?: FhirBundleEntry[];
}

export async function searchValueSets(
  apiKey: string,
  term: string,
  page: number,
  pageSize: number
): Promise<FhirSearchResult> {
  const offset = (page - 1) * pageSize;
  // URLSearchParams encodes colons as %3A, breaking FHIR modifier syntax (title:contains).
  // Build the query string manually so the colon stays literal.
  const qs = `title:contains=${encodeURIComponent(term)}&_count=${pageSize}&_offset=${offset}`;

  const authHeader = `Basic ${Buffer.from(`apikey:${apiKey}`).toString('base64')}`;

  const response = await fetch(`${VSAC_FHIR_BASE}/ValueSet?${qs}`, {
    headers: {
      Authorization: authHeader,
      Accept: 'application/fhir+json',
    },
  });

  if (!response.ok) {
    throw new Error(`VSAC FHIR request failed: ${response.status} ${response.statusText}`);
  }

  const bundle: FhirBundle = await response.json();
  const total = bundle.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const results: FhirValueSetEntry[] = (bundle.entry ?? [])
    .filter((e) => e.resource?.url != null)
    .map((e) => {
      // resource.id includes a version suffix (e.g. "2.16.840.1.x-20190206").
      // resource.url is the canonical URL without version: ".../ValueSet/2.16.840.1.x"
      const oid = e.resource!.url!.split('/').pop()!;
      return {
        oid,
        name: e.resource!.name ?? oid,
        title: e.resource!.title,
        status: e.resource!.status,
        publisher: e.resource!.publisher,
      };
    });

  return { results, total, page, pageSize, totalPages };
}
