# Mouna Boussif · Copywriter & Scriptwriter

A premium editorial portfolio for Mouna Boussif. It is designed to feel like a high-end creative studio and a luxury literary publication, with a Scripts Library at its centre: every script has a cover, a category, a description, and its own reading page.

## Current state

Phase 1 is complete: the brand identity, design system, homepage, and reusable components. The Scripts Library, About page, and Contact form come in later phases. See [PLAN.md](PLAN.md).

## Technologies

- **TanStack Start** (React 19, TanStack Router) for the app and file-based routing
- **TypeScript** in strict mode
- **Tailwind CSS 4** with brand tokens in `src/styles.css`
- **shadcn/ui** primitives on **Radix UI**, restyled to the brand
- **Cormorant Garamond** (display serif) and **Manrope** (body sans)
- **Netlify** for hosting, with the Netlify Image CDN for images

## Running locally

Requires Node 22.13 or newer (Node 24 also works).

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # Production build
npm run preview    # Preview the production build
npm run typecheck  # Type-check
npm run lint       # Lint
npm test           # Tests
```

## Project layout

- `src/routes/` pages and the root shell (header, footer, metadata)
- `src/components/site/` brand components
- `src/components/ui/` shadcn/ui primitives
- `src/data/scripts.ts` scripts data (placeholders until the Scripts Library phase)
- `public/img/` images served through the Image CDN

For architecture, design tokens, and conventions, see [AGENTS.md](AGENTS.md).

## Roadmap

1. Scripts Library: data model, library page with search and filters, reading pages, related scripts
2. About page
3. Contact enquiry form
4. Polish, accessibility, performance, and launch

Details are in [PLAN.md](PLAN.md).
