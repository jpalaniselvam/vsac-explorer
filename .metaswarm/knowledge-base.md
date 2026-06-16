# VSAC Explorer — Knowledge Base

## Project Overview

VSAC Explorer is a Next.js 16 App Router application that provides a UI for exploring VSAC (Value Set Authority Center) data. It wraps the `@cql-labs/vsac-api` SDK, which exposes two main clients: `SVSClient` and `UtilityClient`.

## Key Technology Constraints

### Next.js 16 — Read before coding
Next.js 16 is a bleeding-edge version with breaking changes from older versions. Before writing any Next.js-specific code (layouts, server components, route handlers, middleware, etc.), read the relevant guide in `node_modules/next/dist/docs/`. Do not rely on training data for Next.js APIs.

### React 19
This project uses React 19. Hooks, Suspense boundaries, and concurrent features may differ from earlier versions.

### Tailwind CSS v4
Tailwind v4 uses a completely different config model — there is no `tailwind.config.js`. All configuration is done in CSS via `@theme` directives. Utility names and tokens may differ from v3.

## Domain API — @cql-labs/vsac-api

The SDK has two clients:
- **SVSClient** — for value set retrieval (VSAC SVS APIs)
- **UtilityClient** — for utility/metadata operations

Import paths and client constructors should be verified against the installed package:
```
node_modules/@cql-labs/vsac-api/
```

## Testing (Vitest)

- Test runner: **Vitest**
- Config: `vitest.config.ts`
- Coverage: v8 provider, 80% threshold
- Run all tests: `npx vitest run`
- Watch mode: `npx vitest`
- Coverage report: `npx vitest run --coverage`

## Adversarial Review

External tool available: **Gemini CLI** (`gemini`). Use for cross-model adversarial code review when the `/code-review` skill is used with the `--adversarial` flag or when `/metaswarm:external-tools` is invoked.

## Commands Quick Reference

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Production build | `npm run build` |
| Lint | `npm run lint` |
| Type check | `npx tsc --noEmit` |
| Test (once) | `npx vitest run` |
| Test (watch) | `npx vitest` |
| Coverage | `npx vitest run --coverage` |

## File Structure

```
app/              — Next.js App Router pages and layouts
public/           — Static assets
.metaswarm/       — Metaswarm config (project-profile.json, knowledge-base.md)
.claude/          — Claude Code project settings
```

## Quality Gates (enforced by metaswarm)

Before any PR is considered ready:
1. `npx tsc --noEmit` — zero TypeScript errors
2. `npm run lint` — zero ESLint errors
3. `npx vitest run --coverage` — all tests pass, coverage ≥ 80%
