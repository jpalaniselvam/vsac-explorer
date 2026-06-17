---
status: in-progress
created: 2026-06-17
title: FHIR search-by-name API layer with pagination and Search navigation
branch: feat/vsac-explorer-spec-driven-development
review-iteration: 2
---

# Plan: FHIR Search-by-Name API Layer

## Overview

Add a FHIR R4 value set search layer to VSAC Explorer, enabling users to search by name/title instead of requiring a known OID. Includes a new `/search` page with text input, paginated results (title, OID, status, publisher), link-through to `/?oid=`, and a new "Search" nav item.

## VSAC FHIR API Contract

- Base: `https://vsac.nlm.nih.gov/vsac/fhir`
- Endpoint: `GET /ValueSet?title:contains=<term>&_count=<pageSize>&_getpagesoffset=<offset>`
  - Use `title:contains=` (not `name=`) — `title` is the human-readable label users expect to match; `name` is a machine identifier (e.g. "RaceCategory") that produces confusing empty results for plain-language queries
- Auth: `Authorization: Basic <Buffer.from("apikey:<umls-key>").toString("base64")>` — Node.js idiom (avoids `btoa` edge cases)
- Response: FHIR R4 Bundle JSON with `total` and `entry[]` array
- Each entry resource: `id` (OID), `name`, `title?`, `status?`, `publisher?`

## Data Flow (CRITICAL)

```
app/search/page.tsx  (server component)
  └─► lib/fhir.ts :: searchValueSets()   ← direct import, no HTTP
        └─► VSAC FHIR API (external)

app/api/search/route.ts  (API route)
  └─► lib/fhir.ts :: searchValueSets()   ← for future client-side / autocomplete use
```

**The server page MUST call `lib/fhir.ts` directly — NOT via `fetch('/api/search')`.**
Next.js App Router server components cannot call their own route handlers: relative URLs lack a base during `next build` static analysis, and the call would throw. The `/api/search` route is still created for future client-side use, but is not the server page's data source.

## Work Units

### WU1 — lib/fhir.ts (new)

**Files:** `lib/fhir.ts`

**DoD:**
- [ ] Exports `FhirValueSetEntry` type:
  ```ts
  { oid: string; name: string; title?: string; status?: string; publisher?: string }
  ```
- [ ] Exports `FhirSearchResult` type:
  ```ts
  { results: FhirValueSetEntry[]; total: number; page: number; pageSize: number; totalPages: number }
  ```
- [ ] Exports `searchValueSets(apiKey: string, term: string, page: number, pageSize: number): Promise<FhirSearchResult>`
- [ ] Calls `https://vsac.nlm.nih.gov/vsac/fhir/ValueSet?title:contains=<term>&_count=<pageSize>&_getpagesoffset=<(page-1)*pageSize>`
- [ ] Auth header: `Buffer.from('apikey:' + apiKey).toString('base64')` → `Authorization: Basic <value>`
- [ ] Computes `totalPages = Math.ceil(total / pageSize)` — `Math.max(1, ...)` to avoid 0 when total is 0
- [ ] Maps `entry[].resource` to `FhirValueSetEntry` — skips entries missing `id`; `title` and `publisher` are optional and may be absent
- [ ] Throws an `Error` with message including HTTP status on non-2xx responses

**Dependencies:** none

---

### WU2 — app/api/search/route.ts (new)

**Files:** `app/api/search/route.ts`

**DoD:**
- [ ] `GET /api/search?q=<term>&page=<n>&pageSize=<n>` handler
- [ ] Returns 400 `{ error: 'q is required' }` if `q` is missing or empty after trim
- [ ] Reads API key via `getApiKey()` from `lib/cookies.ts`
- [ ] Returns 401 `{ error: 'API key required' }` if no key
- [ ] Calls `searchValueSets(apiKey, q, page, pageSize)` from `lib/fhir.ts`
- [ ] Returns 200 `{ results, total, page, pageSize, totalPages }`
- [ ] Returns 500 `{ error: message }` on thrown errors
- [ ] Defaults: `page=1`, `pageSize=10`

**Dependencies:** WU1 must be complete

---

### WU3 — /search page + components (new)

**Files:**
- `app/search/page.tsx`
- `components/search/search-form.tsx`
- `components/search/search-results.tsx`
- `components/search/search-pagination.tsx`

**Component prop interfaces:**

```ts
// search-form.tsx
interface SearchFormProps { defaultValue?: string }

// search-results.tsx
interface SearchResultsProps {
  results: FhirValueSetEntry[];
  query: string;
  noApiKey?: boolean;
}

// search-pagination.tsx
interface SearchPaginationProps {
  query: string;
  page: number;
  totalPages: number;
}
```

**DoD:**

`app/search/page.tsx` (server component):
- [ ] Reads `?q` and `?page` from URL params (Promise-based `searchParams` per Next.js App Router pattern)
- [ ] When no `?q`: renders hero with `<SearchForm>` and no results section
- [ ] When `?q` present and no API key: renders `<SearchForm defaultValue={q}>` + `<SearchResults noApiKey results={[]} query={q}>`
- [ ] When `?q` present with API key: calls `searchValueSets(apiKey, q, page, 10)` directly from `lib/fhir.ts`, then renders `<SearchForm>` + `<SearchResults>` + `<SearchPagination>` (only if `totalPages > 1`)
- [ ] On FHIR error: renders `<ErrorMessage>` (reuses existing `components/ui/error-message.tsx`)

`components/search/search-form.tsx` (client component `'use client'`):
- [ ] Text input + "Search" submit button
- [ ] Pre-fills input from `defaultValue` prop
- [ ] On submit: navigates to `/search?q=<trimmed>&page=1`
- [ ] Placeholder: "Search value sets by name (e.g. Diabetes, Ethnicity)"

`components/search/search-results.tsx` (server component):
- [ ] When `noApiKey`: renders amber warning box "API key required" with link to `/settings`
- [ ] When `results.length === 0`: renders `<EmptyState>` (reuses existing component)
- [ ] Otherwise: renders a list of result cards, each showing:
  - Title: `title ?? name` (bold)
  - OID: monospace, as `<Link href={"/?oid=" + oid}>` — clicking navigates to lookup page
  - Status badge: reuses `<Badge>` component; green for "active", zinc for others
  - Publisher: `publisher ?? '—'` in muted text

`components/search/search-pagination.tsx` (server component):
- [ ] Does NOT render when `totalPages <= 1`
- [ ] Shows Prev link (disabled styling / no href when `page === 1`)
- [ ] Shows Next link (disabled styling / no href when `page === totalPages`)
- [ ] Shows up to 5 page number links centered on current page
- [ ] All links: `/search?q=<query>&page=<n>`

**Dependencies:** WU1 must be complete (WU2 not required by page — route is independent)

---

### WU4 — Navigation (modify existing)

**Files:** `components/layout/header.tsx`

**DoD:**
- [ ] `<NavLink href="/search">Search</NavLink>` added as the **first item** in the `<nav>` (before "Browse")
- [ ] Nav order becomes: Search | Browse | Tag Search | API Key
- [ ] Existing nav links, classes, and `hasApiKey` prop unchanged

**Dependencies:** none (can be staged after WU3 for clean commit ordering)

---

## Execution Order

```
WU1 (lib/fhir.ts)
  ├─► WU2 (api/search route)     ← independent of WU3
  └─► WU3 (search page + components)
WU4 (header nav) — staged last
```

## Quality Gates (per work unit)

- After each WU: `npx tsc --noEmit` must pass
- After WU3+WU4: `next build` must pass
- Coverage gate: not applicable (scaffold approach — no tests per project memory)

## Out of Scope

- FHIR-based value set detail retrieval (stays SVS/OID)
- Authentication changes
- Mobile-specific layout
- Test coverage (existing project decision)
