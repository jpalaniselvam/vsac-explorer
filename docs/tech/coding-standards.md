# Coding Standards

## TypeScript

### Strict Mode
TypeScript is configured with `strict: true`. All strictness checks are active — `noImplicitAny`, `strictNullChecks`, `strictFunctionTypes`, etc. No `@ts-ignore` or `@ts-expect-error` without an explanation comment.

### Prefer `interface` over `type` for object shapes
Use `interface` for component props and data structures. Use `type` for unions, intersections, and aliases.

```ts
// Good
interface ConceptTableProps {
  concepts: Concept[];
  caption?: string;
}

// Good — union
type SortDirection = "asc" | "desc";

// Avoid — interface for everything
type ConceptTableProps = { concepts: Concept[]; };
```

### Explicit return types on exported functions
Public functions and React components should have explicit return types.

```ts
// Good
export function formatDate(dateStr: string): string { ... }

// Also good — Next.js page components use JSX.Element or React.ReactNode
export default function Page(): React.ReactNode { ... }
```

### No `any`
Never use `any`. If a type is genuinely unknown, use `unknown` and narrow it explicitly.

### Non-null assertion (`!`) only with certainty
Use `!` only when you can guarantee the value is non-null and the TypeScript compiler cannot infer it. Add a comment explaining why.

---

## File and Module Organization

### One component per file
Each component file exports exactly one React component. The filename matches the component name in `kebab-case`.

```
concept-table.tsx → export function ConceptTable(...)
```

### No barrel files
Do not create `index.ts` files in `components/` or `lib/` that re-export everything. Import directly from the source file.

```ts
// Good
import { ConceptTable } from "@/components/value-set/concept-table";

// Avoid
import { ConceptTable } from "@/components/value-set";
```

### No default exports in components
Pages (`app/*/page.tsx`) and layouts (`app/*/layout.tsx`) must use default exports as required by Next.js. Everything else uses named exports.

```ts
// app/page.tsx — required by Next.js
export default function Page() { ... }

// components/ui/button.tsx
export function Button(...) { ... }   // named export
```

### Path aliases
Use the `@/` alias for all imports from the project root. Never use relative imports that traverse up more than one directory.

```ts
// Good
import { Button } from "@/components/ui/button";

// Avoid
import { Button } from "../../../../components/ui/button";
```

---

## React Components

### Server Components by default
Do not add `"use client"` unless the component requires browser APIs or React hooks. See [components.md](./components.md) for the full policy.

### Keep components small
If a component's JSX exceeds ~50 lines, look for a natural split. Prefer several small, named components over one large one.

### Props spread is forbidden
Never spread unknown props onto HTML elements (`<div {...props}>`). Type props explicitly.

### Children should be typed
When a component accepts children, type them as `React.ReactNode`.

```ts
interface CardProps {
  children: React.ReactNode;
  className?: string;
}
```

---

## Async and Data Fetching

### Async/await over `.then()`
Use `async/await` for all async operations. `.then()` chains are not used.

### No client-side data fetching
Data fetched from VSAC goes through Server Components only. There are no `useEffect` data fetching patterns (`fetch` inside `useEffect`, SWR, React Query). See [data-flow.md](./data-flow.md).

### Errors are caught explicitly
Do not let fetch errors bubble silently. Every server-side fetch wraps errors in a try/catch and returns a structured result to the UI.

```ts
// Good
try {
  const valueSet = await svs.retrieveValueSet(oid);
  return { data: valueSet, error: null };
} catch (err) {
  return { data: null, error: "Value set not found" };
}
```

---

## Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Files | `kebab-case` | `concept-table.tsx` |
| Directories | `kebab-case` | `value-set/` |
| React components | `PascalCase` | `ConceptTable` |
| Hooks | `camelCase`, prefixed `use` | `useConceptFilter` |
| Regular functions | `camelCase` | `buildQueryString` |
| Constants | `SCREAMING_SNAKE_CASE` | `VSAC_BASE_URL` |
| Types and interfaces | `PascalCase` | `ConceptTableProps` |
| Boolean variables | `is` or `has` prefix | `isLoading`, `hasError` |

---

## Comments

Write no comments on obvious code. A comment is only warranted when the **why** is non-obvious: a hidden constraint, a workaround for a specific API behavior, or a subtle invariant.

```ts
// Avoid — explains what, not why
// Iterate over concepts and map to display format
const rows = concepts.map(toTableRow);

// Good — explains a non-obvious constraint
// VSAC returns a single object instead of an array when there is exactly one concept.
// Normalize to array before mapping.
const raw = Array.isArray(response) ? response : [response];
```

Do not write multi-line comment blocks. One short line is the maximum.

---

## Formatting

Formatting is not manually enforced — Prettier is not yet configured. Until it is, follow these rules manually:

- 2-space indentation
- Single quotes for strings in TypeScript
- Double quotes for JSX attribute values (standard HTML convention)
- Trailing commas in multi-line arrays and objects
- Semicolons at the end of statements

---

## Environment Variables

Environment variables are accessed via `process.env` in server-side code only. They must be typed and their absence must be handled explicitly at startup.

```ts
const apiKey = process.env.UMLS_API_KEY;
if (!apiKey) throw new Error("UMLS_API_KEY is not configured");
```

Client-accessible environment variables (prefixed `NEXT_PUBLIC_`) must not contain secrets. The UMLS API key is never a `NEXT_PUBLIC_` variable.
