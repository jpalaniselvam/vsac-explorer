# VSAC Explorer — Technical Documentation

This folder describes how the application is built, structured, and maintained. Start here to understand the overall approach, then follow links to deeper topics.

## Contents

| Document | What it covers |
|---|---|
| [Architecture](./architecture.md) | System design, rendering model, server/client split, data flow |
| [Tech Stack](./stack.md) | Languages, frameworks, and tools with versions |
| [Third-Party Libraries](./third-party-libraries.md) | Every dependency and what role it plays |
| [Folder Structure](./folder-structure.md) | Project layout conventions and where things live |
| [Components](./components.md) | Component philosophy, patterns, and conventions |
| [Tailwind CSS](./tailwind.md) | Tailwind v4 setup, theme tokens, and utility conventions |
| [Coding Standards](./coding-standards.md) | TypeScript, naming, file organization, and patterns |
| [Data Flow](./data-flow.md) | How data moves from the VSAC API to the UI |

## Guiding Decisions

**Server-first rendering.** VSAC data fetching happens on the server. The UMLS API key never reaches the browser.

**No UI component library.** Components are plain HTML elements composed with Tailwind utilities. No shadcn, no MUI, no Radix.

**No global client state.** Server Components own data; Client Components own interaction. React Context and state management libraries are not used for server data.

**TypeScript strict mode throughout.** Every file is typed; implicit `any` is an error.

**Minimal dependencies.** The dependency list is intentionally short. A new package requires a clear justification.
