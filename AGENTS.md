<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project conventions

Personal portfolio SPA: Next.js App Router + TypeScript + Tailwind CSS 4 + shadcn/ui, bilingual (EN/PT) through a custom dictionary context in `components/language-context.tsx`.

### Commands
- `npm run dev` — dev server
- `npm run lint` — ESLint
- `npm run build` — type-check + production build (run before committing)

There is no test infrastructure; verification is lint + build + rendering the page locally.

### Adding or editing a project card
1. Entry in the `projects` array in `lib/data.ts` (order is by relevance, most relevant first; English copy is the fallback).
2. Translations in `lib/dictionaries/en.ts` and `lib/dictionaries/pt.ts` under `projects.items.<id>`.
3. Cover image in `public/`, referenced as `/name.png`.
4. Use only real links provided by the owner; never link private repos or invent URLs.

### Style
- `ProjectCard` stays generic: project-specific content belongs in data/dictionaries, not the component.
- Indentation: 4 spaces in `lib/` data/dictionary files, 2 spaces in components.
- Commits follow Conventional Commits (`feat(projects): ...`, `fix: ...`, `docs: ...`).
- Branch flow: work on `dev`, PR to `main`.
