# Third-Party Libraries

This document covers every dependency in `package.json`, what it does, and where and how it is used.

---

## Production Dependencies

### `next` — 16.2.9

The full-stack React framework. Provides the App Router, server-side rendering, Server Components, Server Actions, API routes, image optimization, font optimization, and the development server.

**Used:** Everywhere. It is the application runtime.

**Notes:** Version 16 has breaking changes from v14/v15. Do not rely on documentation or training data for older versions. Read `node_modules/next/dist/docs/` for accurate reference.

---

### `react` and `react-dom` — 19.2.4

The UI rendering library. React 19 is the first stable release with full Server Components support and concurrent rendering improvements.

**Used:** All component files (`*.tsx`). `react-dom` is used internally by Next.js for server and client rendering.

**Notes:** React 19 changes how refs, context, and transitions work compared to React 18. Avoid patterns that assume React 18 behavior.

---

### `@cql-labs/vsac-api` — ^0.1.0

The VSAC SDK. Provides typed clients for the VSAC SVS and utility APIs. This is the only package that communicates with the external VSAC/UMLS services.

Exports:
- `SVSClient` — retrieves value sets; requires a UMLS API key
- `UtilityClient` — retrieves programs, releases, versions, profiles, and tags; no authentication needed
- `InMemoryCache` — optional in-memory caching layer for SDK responses
- All TypeScript types for request params and response shapes

**Used:** Server Components, Server Actions, and `lib/vsac.ts` (the shared SDK initialization module). **Never imported in client components.**

---

## Development Dependencies

### `tailwindcss` — ^4 and `@tailwindcss/postcss` — ^4

Tailwind CSS v4 and its PostCSS plugin. Together they process the `@import "tailwindcss"` directive in `globals.css` and generate the final CSS output.

**Used:** Utility classes in every component file. The `@tailwindcss/postcss` plugin is registered in `postcss.config.mjs`.

**Notes:** Tailwind v4 has no `tailwind.config.js`. All configuration is done in CSS via `@theme`. Do not follow v3 documentation.

---

### `typescript` — ^5

The TypeScript compiler. Runs in `noEmit` mode — it is used for type checking only; Next.js (via SWC) handles the actual transpilation.

**Used:** `npm run lint` and IDE type checking. The `tsconfig.json` configures strict mode and the `@/*` path alias.

---

### `eslint` — ^9 and `eslint-config-next` — 16.2.9

ESLint v9 with Next.js-specific rules. The flat config format (`eslint.config.mjs`) is used — there is no `.eslintrc` file.

**Used:** `npm run lint`. Catches React, Next.js, accessibility, and TypeScript issues beyond what the compiler checks.

---

### `@types/node`, `@types/react`, `@types/react-dom`

TypeScript type definitions for Node.js, React, and ReactDOM.

**Used:** Implicitly by the TypeScript compiler for type resolution in server-side code and JSX.

---

## Intentionally Absent

The following categories of libraries are deliberately not included:

| Category | Decision |
|---|---|
| UI component library (shadcn, MUI, Radix, Headless UI) | Not used. Components are plain HTML + Tailwind. |
| State management (Redux, Zustand, Jotai) | Not used. Server Components own data; URL params own page state. |
| Data fetching library (SWR, React Query, axios) | Not used. Data fetching is done in Server Components using the SDK directly. |
| Form library (react-hook-form, Formik) | Not used. Forms use native `FormData` via Server Actions. |
| Date library (date-fns, dayjs) | Not used. Date formatting uses `Intl.DateTimeFormat`. |
| Testing library | Not yet added. To be decided when tests are introduced. |
