# Pink Sugar Coffee — website

Next.js 15 (App Router) + TypeScript. Static, ready for Vercel.

```bash
npm install
npm run dev      # http://localhost:3000 (demo mode on)
npm run build    # production build
```

## Pages
- `/` — home: hero, drink photos, reels, monthly themes, story, visit and catering
- `/menu` — searchable menu, category filters, size guide and a separate **Past Specials (archive)** view (`/menu#past-specials`)

## Editing
- **Menu items:** `src/data/menu.ts`. Each item has a name and a description. Leave the description `""` to hide it.
- **Address, Instagram, catering phone, sizes and prices:** `src/site.config.ts`
- **Photos and videos:** `public/images`, `public/video`

## Demo mode vs. production
Prices from the photographed size guide, plus Monday Blues Matcha, Baby Bitch and Pink Dream, are still **unconfirmed**.
They only show when demo mode is on:

- on in `npm run dev`
- on in any deploy with the env var `NEXT_PUBLIC_DEMO_MODE=true`
- off in a normal production build

When the owners confirm them:
- set `pricing.confirmed = true` in `site.config.ts`
- remove `needsConfirmation: true` from those three items in `menu.ts`
