# Components

## Philosophy

Components in VSAC Explorer are plain HTML elements composed with Tailwind utility classes. There is no third-party UI component library (no shadcn/ui, no Material UI, no Radix UI, no Headless UI). Every component is written from scratch and is as small and focused as possible.

This keeps the component surface area minimal, makes styling transparent and predictable, and avoids importing large libraries for a handful of UI patterns.

---

## Server vs. Client Components

**Default to Server Components.** A component file that has no `"use client"` directive at the top is a Server Component. Server Components can be async, fetch data, and read server-side resources (cookies, environment variables). They produce zero client-side JavaScript.

**Add `"use client"` only when necessary.** A component needs `"use client"` when it uses:
- Browser APIs (`window`, `document`, `localStorage`)
- React hooks (`useState`, `useEffect`, `useRef`, `useContext`)
- Event handlers that respond to user input in real-time (e.g., `onChange` for a controlled input, `onClick` that mutates local state)

**Push interactivity down.** When a mostly-static page needs one interactive element, extract only that element into a Client Component. The surrounding page remains a Server Component. Avoid making an entire page a Client Component just because it contains one button.

```
// page.tsx (Server Component — no directive needed)
import { ConceptTable } from "@/components/value-set/concept-table";
import { ConceptSearch } from "@/components/value-set/concept-search"; // "use client"

export default async function Page() {
  const valueSet = await fetchValueSet(oid);
  return (
    <main>
      <ConceptSearch />          {/* Client Component — handles input state */}
      <ConceptTable concepts={valueSet.concepts} />  {/* Server Component */}
    </main>
  );
}
```

---

## Component Structure

Each component file exports a single named component. No default exports in `components/`.

```tsx
// components/ui/badge.tsx

interface BadgeProps {
  label: string;
  variant: "active" | "inactive" | "draft";
}

export function Badge({ label, variant }: BadgeProps) {
  const styles = {
    active: "bg-green-100 text-green-800",
    inactive: "bg-zinc-100 text-zinc-600",
    draft: "bg-amber-100 text-amber-800",
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${styles[variant]}`}>
      {label}
    </span>
  );
}
```

---

## Primitive Components (`components/ui/`)

Primitives are the building blocks used across all features. They wrap a single HTML element and expose a typed API. They do not fetch data and carry no business logic.

Planned primitives:

| Component | HTML element | Purpose |
|---|---|---|
| `Button` | `<button>` | All clickable actions |
| `Input` | `<input>` | Text, search, and password fields |
| `Label` | `<label>` | Form field labels |
| `Table` | `<table>` | Data tables (thead, tbody, tr, td, th) |
| `Badge` | `<span>` | Status labels (Active, Inactive, Draft) |
| `Spinner` | `<div>` | Loading indicator |
| `EmptyState` | `<div>` | Placeholder when no data is available |
| `ErrorMessage` | `<div>` | Inline error display |
| `Select` | `<select>` | Dropdown selectors |

Each primitive accepts a `className` prop so that spacing and layout can be overridden at the usage site without modifying the primitive.

---

## Feature Components (`components/[feature]/`)

Feature components compose primitives and layout elements into meaningful UI sections. They are named after the domain concept they represent, not what they look like.

Examples:
- `ValueSetMetadata` — renders the metadata panel for a loaded value set
- `ConceptTable` — renders the concept list with sorting and filtering
- `ProgramList` — renders the list of programs in the browser
- `ReleaseList` — renders the releases for a selected program
- `TagSelector` — the cascading tag name → tag value dropdowns

Feature components may be Server or Client Components depending on whether they need interactivity.

---

## Props Conventions

- All props are typed with an interface, named `[ComponentName]Props`
- Optional props use `?` — no `undefined` defaults unless the absence is meaningful
- Avoid prop drilling more than two levels deep; restructure the component tree instead
- Do not pass entire objects when only one or two fields are needed — destructure at the call site

---

## Composition over Configuration

Prefer composing small components over adding conditional logic to large ones.

```tsx
// Prefer this — two focused components
<EmptyState message="No concepts found" />
<ConceptTable concepts={concepts} />

// Over this — one component with branching logic
<ConceptSection concepts={concepts} isEmpty={concepts.length === 0} />
```

---

## No Inline Styles

All styling is done through Tailwind utility classes. `style={{}}` is never used except for dynamic values that cannot be expressed as Tailwind utilities (e.g., a CSS custom property set from a runtime value). Even then, the preference is to express the value as a CSS variable and reference it from a class.
