# Folder Structure

## Project Root

```
vsac-explorer/
├── app/                    # Next.js App Router — all routes live here
├── components/             # Shared UI components
├── lib/                    # Non-UI server-side utilities and SDK clients
├── docs/
│   ├── spec/               # Feature specifications
│   └── tech/               # Technical documentation (this folder)
├── public/                 # Static assets served as-is
├── next.config.ts          # Next.js configuration
├── tsconfig.json           # TypeScript configuration
├── postcss.config.mjs      # PostCSS configuration (Tailwind v4 plugin)
├── eslint.config.mjs       # ESLint flat config
└── package.json
```

---

## `app/` — Routes

The `app/` directory is the Next.js App Router root. Every folder inside it that contains a `page.tsx` becomes a route.

```
app/
├── layout.tsx              # Root layout: fonts, global styles, header, footer
├── page.tsx                # / — Home: value set lookup by OID
├── globals.css             # Tailwind import, CSS variables, base styles
│
├── programs/
│   └── page.tsx            # /programs — Program browser
│
├── tags/
│   └── page.tsx            # /tags — Tag search
│
└── settings/
    └── page.tsx            # /settings — API key configuration
```

**Conventions:**
- `page.tsx` is always a Server Component (no `"use client"`)
- `layout.tsx` at any level wraps all child routes at that level
- `error.tsx` can be added to any segment to define a scoped error boundary
- `loading.tsx` can be added to any segment to show a skeleton while the page streams

---

## `components/` — Shared UI

```
components/
├── ui/                     # Primitive, reusable UI building blocks
│   ├── button.tsx
│   ├── input.tsx
│   ├── table.tsx
│   ├── badge.tsx
│   └── ...
│
├── value-set/              # Components specific to value set display
│   ├── value-set-metadata.tsx
│   ├── concept-table.tsx
│   └── ...
│
├── programs/               # Components specific to the program browser
│   └── ...
│
├── tags/                   # Components specific to tag search
│   └── ...
│
└── layout/                 # Structural layout components
    ├── header.tsx
    ├── nav.tsx
    └── ...
```

**Conventions:**
- `components/ui/` holds primitives that are feature-agnostic (button, input, table, badge, spinner, etc.)
- Feature-specific components live in a subfolder named after their feature
- Component files are named in `kebab-case.tsx`
- Each file exports one component, named in `PascalCase`
- Client Components (`"use client"`) are co-located with their feature folder

---

## `lib/` — Server Utilities

```
lib/
├── vsac.ts                 # SDK client factory — instantiates SVSClient and UtilityClient
└── cookies.ts              # Reading/writing the UMLS API key from HTTP-only cookies
```

**Conventions:**
- Everything in `lib/` runs on the server only
- Never import `lib/vsac.ts` or `lib/cookies.ts` into a client component
- Add a `"server-only"` guard (from the `server-only` package) if needed to enforce this at build time

---

## `public/` — Static Assets

Static files served at the root URL. Favicons, og-image, and any other assets that don't need processing go here.

---

## Naming Conventions Summary

| Thing | Convention | Example |
|---|---|---|
| Files | `kebab-case` | `concept-table.tsx` |
| Folders | `kebab-case` | `value-set/` |
| React components | `PascalCase` | `ConceptTable` |
| Functions and variables | `camelCase` | `fetchValueSet` |
| TypeScript types and interfaces | `PascalCase` | `ConceptTableProps` |
| Constants | `SCREAMING_SNAKE_CASE` | `VSAC_BASE_URL` |
| Environment variables | `SCREAMING_SNAKE_CASE` | `UMLS_API_KEY` |
