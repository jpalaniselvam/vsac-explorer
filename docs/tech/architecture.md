# Architecture

## Overview

VSAC Explorer is a Next.js application using the App Router. It is server-centric: VSAC data is fetched exclusively on the server, and the browser receives only rendered HTML and minimal client-side JavaScript for interactions.

```
Browser
  └── Next.js App Router (server)
        ├── Server Components (data fetching + rendering)
        ├── Server Actions (mutations, form submissions)
        └── Client Components (interactivity only)
              └── @cql-labs/vsac-api SDK
                    └── VSAC / UMLS APIs (external)
```

## Rendering Model

The App Router uses **React Server Components (RSC)** by default. Every file in `app/` is a Server Component unless it declares `"use client"` at the top.

**Server Components:**
- Fetch data directly using the `@cql-labs/vsac-api` SDK
- Have access to the user's UMLS API key (stored in an HTTP-only cookie)
- Render to HTML on the server; zero JavaScript is sent to the browser for them
- Cannot use browser APIs, event handlers, or React hooks like `useState`

**Client Components (`"use client"`):**
- Handle user interactions: search input, dropdowns, sorting, date picker
- Receive data as props from their Server Component parent
- May use `useState`, `useEffect`, and browser APIs
- Are used sparingly — only when server rendering is insufficient

## Route Structure

Routes map to directories under `app/`. Each route segment is a folder containing a `page.tsx` (the page) and optionally a `layout.tsx` (shared wrapper).

```
app/
├── page.tsx               # Home — value set lookup
├── layout.tsx             # Root layout (fonts, global styles, header)
├── programs/
│   └── page.tsx           # Program browser
├── tags/
│   └── page.tsx           # Tag search
└── settings/
    └── page.tsx           # API key configuration
```

Nested layouts can be added within route segments to share UI (e.g., a sidebar shared between programs and tags pages).

## Data Fetching

Data is fetched inside Server Components using the SDK clients directly. There are no API routes acting as intermediaries for reads.

```
// In a Server Component (page.tsx or a nested async component)
const utility = new UtilityClient(VSAC_BASE_URL);
const programs = await utility.getPrograms();
```

This pattern means:
- No client-side fetch calls to internal API routes for data
- No loading spinners triggered by client-side data fetching (initial data is server-rendered)
- Client Components receive already-fetched data via props

## Server Actions

Form submissions and mutations (saving the API key, triggering a new search) use **Server Actions** — async functions that run on the server in response to a user action, without a round-trip through a manually written API endpoint.

```
// In a Server Component or a "use server" file
async function saveApiKey(formData: FormData) {
  "use server";
  // write key to an HTTP-only cookie
}
```

## API Key Handling

The user's UMLS API key is sensitive and must never be exposed to the browser.

Flow:
1. User submits their key via a form handled by a Server Action
2. The Server Action stores the key in an **HTTP-only, Secure, SameSite=Strict cookie**
3. All subsequent requests read the key from the cookie on the server side only
4. The `SVSClient` is instantiated with the key inside Server Components; it is never imported into client files

## Caching

VSAC data falls into two categories with different freshness requirements:

**Slow-changing data** (programs, profiles, tag names): These rarely change and can be cached aggressively. Next.js's built-in fetch caching is used where possible for these calls.

**Version-sensitive data** (value set expansions): These must always reflect the exact parameters the user requested. No caching is applied to `SVSClient` calls.

## Error Handling

Each page defines an `error.tsx` boundary that catches unhandled errors during rendering and shows a user-friendly error UI. Within pages, fetch errors are caught explicitly and result in a structured error state passed to the UI (not a thrown exception that bubbles to the boundary).

## No Client-Side State Management

There is no Redux, Zustand, or global React Context for server data. Server Components fetch what they need and render it. URL search params serve as the source of truth for page-level state (current OID, selected version, effective date) so that pages are bookmarkable and shareable.
