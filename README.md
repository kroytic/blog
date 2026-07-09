# Personal site

Next.js (App Router) + TypeScript. Renders in one of two visual styles —
**terminal** or **editorial** — switchable at any time via the toggle in the
header. The choice is stored in a cookie, so it's picked up server-side on
the next request/reload instead of flashing the wrong style.

## Structure

- `src/content/` — the actual content: `site.ts` (name/bio/socials),
  `posts.ts` (writing), `projects.ts`. Edit these to make the site yours;
  everything in them is placeholder text for now.
- `src/lib/site-style.ts` — the `SiteStyle` type and cookie name/default,
  safe to import from server or client code.
- `src/lib/theme.tsx` — the client-side context/provider for the style
  toggle.
- `src/components/` — presentational components. Most branch internally on
  the current style (e.g. `home-view.tsx` renders either `TerminalHome` or
  `EditorialHome`), sharing the same content data.
- `src/app/` — routes: `/` (home/about), `/writing`, `/writing/[slug]`,
  `/projects`.

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
npm run start
```
