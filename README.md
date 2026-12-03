# Portfolio 2026

Next.js (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run lint && npm test && npm run build
```

## Structure

- `src/styles/tokens.css` — design tokens (`@theme`), extracted from Figma
- `src/content/` — typed site and project data
- `src/components/{home,project,ui,icons}` — components
- `src/app/` — routes: `/`, `/work/[slug]`, and `@modal/(.)work/[slug]`, the intercepted version that grows out of the home card (src/components/project/overlay: `contract.ts` the anchors it pairs up, `geometry.ts` the tested maths, `paint.ts` the DOM writes, `useModalBehavior.ts` scroll lock / inert / Escape / focus). `@sheet/(.)about` is the intercepted About, in a slot of its own so it can open over a case without unmounting it (src/components/about: `AboutOverlay.tsx`, and `useSheetDrag.ts`, the drag to close on phones)

CI (`.github/workflows/ci.yml`) runs typecheck, lint, tests and build on every push to `main` and on pull requests, on the Node version in `.nvmrc`.

Typeface: Braun Linear, self-hosted from `src/fonts` (see `src/app/fonts.ts`).
