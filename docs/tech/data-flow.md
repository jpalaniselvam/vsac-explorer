# Data Flow

## Overview

All data in VSAC Explorer originates from external VSAC/UMLS APIs. Data flows strictly from the external API → server → browser. The browser never calls VSAC directly.

```
User browser
    │  (HTML, no API key in JS)
    ▼
Next.js Server (page render / Server Action)
    │  (UMLS API key from HTTP-only cookie)
    ▼
@cql-labs/vsac-api SDK
    │  (HTTPS with Basic Auth)
    ▼
VSAC / UMLS APIs (nlm.nih.gov)
```

---

## The Two SDK Clients

### UtilityClient — No Authentication

`UtilityClient` is instantiated with just a base URL and does not require an API key. It is used for:
- Programs list and program details
- Profiles list and latest profile per program
- Tag names and tag values

These calls can be made from any Server Component without checking for a user-supplied API key.

### SVSClient — Requires UMLS API Key

`SVSClient` is instantiated with a base URL and the user's UMLS API key. It is used for:
- Retrieving value sets by OID
- Retrieving value sets with full metadata (versions, profiles, effective dates, tags)

`SVSClient` must only be instantiated after confirming that a valid API key is available.

---

## API Key Lifecycle

The user's UMLS API key is personal and must be kept secret. It never appears in the browser's JavaScript.

```
1. User enters API key in the Settings form
         │
         ▼
2. Form submits to a Server Action ("use server")
         │
         ▼
3. Server Action writes key to an HTTP-only, Secure,
   SameSite=Strict cookie
         │
         ▼
4. On subsequent page renders, Server Components read
   the key from the cookie via a server-only utility
         │
         ▼
5. SVSClient is instantiated with the key — only on server
```

The cookie is:
- **HTTP-only** — JavaScript in the browser cannot read it
- **Secure** — only sent over HTTPS
- **SameSite=Strict** — not sent with cross-site requests
- Encrypted if the framework supports it (Next.js encrypts session cookies by default when using `cookies()` from `next/headers`)

---

## Reading Data in Server Components

Server Components are async functions. They call the SDK directly and pass results as props to child components.

```
page.tsx (Server Component, async)
    │
    ├── reads OID from URL search params
    ├── reads API key from cookie
    ├── calls svs.retrieveMultipleValueSets(...)
    │
    ├── renders <ValueSetMetadata data={valueSet} />   ← Server Component
    └── renders <ConceptTable concepts={valueSet.concepts} />  ← Server Component
              └── renders <ConceptSearch />  ← Client Component (handles filter input state)
```

The browser receives fully rendered HTML. No VSAC data is re-fetched on the client side.

---

## URL as State

Page-level state — which OID is loaded, which version is selected, what effective date is applied, which profile is active — is stored in the URL as search parameters, not in React state.

This means:
- Pages are bookmarkable and shareable
- Browser back/forward navigation works as expected
- Server Components can read the current state from the URL to fetch exactly the right data

Example URL: `/search?oid=2.16.840.1.114222.4.11.837&version=20200507`

When a user changes a filter (e.g., selects a different version), the Client Component updates the URL using the Next.js router. This triggers a server re-render with the new parameters.

---

## Caching Strategy

### UtilityClient calls (programs, profiles, tag names)
These are slow-changing data — they update infrequently and are the same for all users. Next.js's built-in fetch-level caching is applied where possible with a long revalidation window (e.g., 1 hour). This reduces redundant round-trips to VSAC on repeated page views.

### SVSClient calls (value set expansions)
These are user-driven and parameter-sensitive (OID + version + profile + date all affect the result). No caching is applied. Every user action that changes parameters triggers a fresh fetch.

---

## Error States

Errors from the SDK are caught at the Server Component level and returned as a structured error object. The page renders an error state UI rather than throwing and triggering the error boundary (which is reserved for unexpected failures).

```
try {
  const result = await svs.retrieveMultipleValueSets(params);
  // render success UI
} catch (err) {
  // render error state UI — show message, offer retry
}
```

The `error.tsx` boundary in each route segment catches unexpected rendering errors (e.g., a bug in the component, not a known API failure).

---

## Data Shapes at Each Layer

| Layer | Shape |
|---|---|
| VSAC API response | XML (converted by SDK to typed JSON) |
| SDK output | Typed TypeScript interfaces (`ValueSetWithMetadata`, `ProgramsResponse`, etc.) |
| Server Component props | Same SDK types, passed directly as props |
| Client Component props | Same types, or a subset if only some fields are needed |
| URL state | String search params (OID, version, date as strings) |

No data transformation layer (DTOs, view models) is introduced unless there is a specific need to reshape data for display.
