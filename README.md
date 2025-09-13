# Spectrum Skills

Accessible, sensory-friendly mini games to help autistic learners build skills through play.

## Getting started

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Add a new game
1. Add a game entry in `src/data/games.ts` (id, slug, title, description, category, difficulty, icon).
2. Create the interactive component in `src/games/<GameName>.tsx` and export a default client component.
3. Update `src/app/games/[slug]/page.tsx` to lazy-load your new component based on `slug`.

## Project structure
- `src/app/` — Next.js App Router pages and API routes
- `src/components/` — UI and layout components
- `src/data/games.ts` — Games catalog data
- `src/games/` — Interactive game components

## Scripts
- `npm run dev` — start dev server
- `npm run build` — build for production
- `npm run start` — run production server
- `npm run lint` — lint code
- `npm run typecheck` — type-only check
- `npm run format` — format files with Prettier

## Accessibility notes
- Large touch targets and generous spacing
- Calm colors and clear focus states
- Polite live regions for feedback
- Client filters avoid sudden page reloads

## API
- `GET /api/games` — list available games

## Deployment
- Ready for Vercel. Add project and deploy.
