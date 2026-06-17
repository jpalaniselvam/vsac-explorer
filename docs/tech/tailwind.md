# Tailwind CSS

## Version

This project uses **Tailwind CSS v4**. Version 4 is a ground-up rewrite with a different configuration model than v3. Do not follow v3 documentation or tutorials.

Key differences from v3:
- No `tailwind.config.js` file — configuration is done in CSS
- Tailwind is imported with `@import "tailwindcss"` in CSS instead of `@tailwind base/components/utilities` directives
- Theme customization uses `@theme` blocks in CSS instead of a JS config object
- The PostCSS plugin is `@tailwindcss/postcss` (not `tailwindcss` directly in PostCSS config)

---

## Setup

Tailwind v4 is initialized in `app/globals.css`:

```css
@import "tailwindcss";

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

The `@theme inline` block maps CSS custom properties to Tailwind's theme system, making them available as utilities like `bg-background`, `text-foreground`, `font-sans`, and `font-mono`.

---

## CSS Variables and Dark Mode

Color primitives are defined as CSS variables on `:root` and overridden for dark mode using the `prefers-color-scheme` media query:

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

Dark mode is automatic — there is no class-based dark mode toggle. Adding new semantic color tokens follows this same pattern.

---

## Typography

Two font variables are set by Next.js's font loader and consumed in `@theme`:

- `--font-geist-sans` → `font-sans` utility → used for all UI text
- `--font-geist-mono` → `font-mono` utility → used for codes, OIDs, version strings

---

## Utility-First Approach

All styling is expressed as Tailwind utility classes directly in JSX `className` attributes. There are no custom CSS classes beyond the base variables in `globals.css`. This keeps the styling co-located with the component and makes it easy to understand a component's appearance by reading its markup.

```tsx
// Good — utilities applied directly
<div className="flex items-center gap-3 px-4 py-2 rounded-lg border border-zinc-200 bg-white">
  <span className="text-sm text-zinc-600">{label}</span>
</div>

// Avoid — unnecessary abstraction
<div className="card-container">
  <span className="card-label">{label}</span>
</div>
```

---

## Spacing and Layout

Spacing follows Tailwind's default scale (multiples of 4px). Consistent values to prefer:

| Purpose | Class |
|---|---|
| Inner padding (tight) | `p-2`, `px-3 py-1.5` |
| Inner padding (comfortable) | `p-4`, `px-4 py-3` |
| Inner padding (spacious) | `p-6`, `px-6 py-4` |
| Gap between siblings | `gap-2`, `gap-3`, `gap-4` |
| Section vertical spacing | `space-y-4`, `space-y-6` |
| Page max width | `max-w-7xl mx-auto` |
| Page horizontal padding | `px-4 sm:px-6 lg:px-8` |

---

## Color Palette

Use Tailwind's built-in `zinc` scale for neutral UI chrome (borders, backgrounds, text hierarchy) and `blue` for interactive/primary actions. Reserve other colors for semantic status only.

| Role | Classes |
|---|---|
| Page background | `bg-white dark:bg-zinc-950` |
| Surface (cards, panels) | `bg-zinc-50 dark:bg-zinc-900` |
| Border | `border-zinc-200 dark:border-zinc-800` |
| Body text | `text-zinc-900 dark:text-zinc-100` |
| Secondary text | `text-zinc-500 dark:text-zinc-400` |
| Primary action | `bg-blue-600 hover:bg-blue-700 text-white` |
| Active status | `bg-green-100 text-green-800` |
| Inactive status | `bg-zinc-100 text-zinc-600` |
| Draft status | `bg-amber-100 text-amber-800` |
| Error | `bg-red-50 text-red-700 border-red-200` |

---

## Responsive Design

The application is mobile-first. Base styles apply to all screen sizes; `sm:`, `md:`, and `lg:` prefixes override for larger viewports.

Standard breakpoints (Tailwind defaults):
- `sm` — 640px
- `md` — 768px
- `lg` — 1024px
- `xl` — 1280px

Most layout changes happen at `sm` (stack → row) and `lg` (single column → sidebar + content).

---

## Focus and Accessibility

All interactive elements must have visible focus styles. Tailwind's `ring` utilities are used:

```tsx
<button className="... focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
```

Never remove focus styles with `outline-none` alone without replacing them.

---

## Avoiding Conflicts and Duplication

- Do not use `@apply` — it hides the utility composition and makes components harder to trace
- Do not write custom CSS classes for patterns that can be expressed with utilities
- When a class combination is repeated many times in the same component, extract it into a dedicated React component rather than a CSS class
- Conditionally apply classes by composing strings or using a utility like `clsx` if it is ever added to the project
