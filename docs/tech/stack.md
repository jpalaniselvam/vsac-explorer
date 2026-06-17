# Tech Stack

## Runtime & Framework

### Next.js 16
The application framework. Version 16 uses the App Router with React Server Components as the default rendering model. This version has breaking changes from earlier Next.js releases — consult `node_modules/next/dist/docs/` for accurate API references before writing any route or config code.

Key features used:
- App Router with file-based routing
- React Server Components for server-side data fetching
- Server Actions for form submissions and mutations
- Built-in font optimization via `next/font`
- Built-in image optimization via `next/image`

### React 19
The UI library. Version 19 introduces stable concurrent features and improved handling of async Server Components. Used as the rendering layer throughout the application.

### Node.js
The server runtime. No specific version is pinned in the project, but Next.js 16 requires Node.js 18.18 or later.

---

## Language

### TypeScript 5
All application code is written in TypeScript with `strict: true`. Type safety is enforced at the compiler level — `any` is not used. The `@/*` path alias maps to the project root.

---

## Styling

### Tailwind CSS v4
The styling system. Version 4 is a ground-up rewrite of Tailwind with a different configuration model than v3 — there is no `tailwind.config.js`. Instead, Tailwind is imported directly in CSS and configured via `@theme` blocks.

All styling is done with utility classes applied directly in JSX. There are no custom CSS classes beyond the CSS variables defined in `globals.css`.

---

## Data Access

### @cql-labs/vsac-api (0.1.0)
The SDK for all VSAC API communication. Provides two clients:
- `SVSClient` — authenticated value set retrieval (requires UMLS API key)
- `UtilityClient` — unauthenticated utility endpoints (programs, profiles, tags)

Used exclusively in Server Components and Server Actions. Never imported in client-side code.

---

## Typography

### Geist (via next/font/google)
The application font. Two weights are loaded:
- `Geist` — used for all UI text (sans-serif)
- `Geist Mono` — used for codes, OIDs, and any monospace content

Fonts are loaded using Next.js font optimization, which hosts them locally to avoid external requests at runtime.

---

## Linting

### ESLint 9
Static analysis and style enforcement. The config extends `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`, which cover React, Next.js, and TypeScript-specific rules.

---

## Summary Table

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js | 16.2.9 |
| UI Library | React | 19.2.4 |
| Language | TypeScript | ^5 |
| Styling | Tailwind CSS | ^4 |
| VSAC Data Access | @cql-labs/vsac-api | ^0.1.0 |
| Font | Geist | via next/font |
| Linting | ESLint | ^9 |
