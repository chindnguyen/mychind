# chind.app

Source of [chind.app](https://chind.app), the personal site of Chi Nguyen Dinh (James): the Shopify apps and themes I work on at FoxEcom, and the small apps I make on the side.

One page, no CMS, no tracking, no client-side data fetching. Built with Next.js (App Router) and React, prerendered and deployed on Vercel.

## What's in it

- **Hero** with rotating words and count-up stats
- **Work**: FoxEcom's Shopify apps (Foxify, FoxKit, XFlow, XFunnel, Snapty) and themes (Hyper, Sleek, Pebble, Zest)
- **Side projects**: live mockups of [Hũ](https://humoney.app/en) (phone) and [agent/sweeper](https://sweeper.chind.app) (macOS window), drawn in plain JSX and CSS, no images
- **Effects**: glass sticky navbar, custom cursor with a magnifying lens over text, pointer-following glow, smooth wheel scrolling. Animations pause when off-screen, pointer effects only run with a fine pointer (mouse or trackpad), and everything respects `prefers-reduced-motion`.
- **Share images**: Open Graph and Twitter cards generated at build time with `next/og`, using the fonts in `assets/fonts/`

## Run it

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

No environment variables are needed. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` (set automatically) becomes `metadataBase` for absolute share-image URLs; locally it falls back to `http://localhost:3000`.

## Project layout

| Path | What it holds |
|---|---|
| `app/page.tsx` | All page content: sections, app and theme lists, links |
| `app/layout.tsx` | Fonts, metadata, Open Graph and Twitter tags |
| `app/globals.css` | All styles and animations |
| `app/components/Mockups.tsx` | Hũ phone and agent/sweeper window mockups |
| `app/components/Interactive.tsx` | Pointer glow, count-up stats, pausing off-screen animations (client) |
| `app/components/Effects.tsx` | Navbar on scroll, smooth wheel, custom cursor and lens (client) |
| `app/opengraph-image.tsx`, `app/twitter-image.tsx` | Generated share images |
| `assets/fonts/` | Fonts for the share images, with their licenses |

## License

The code is released under the [MIT License](LICENSE). The personal content (text, name, the Hũ and agent/sweeper mockups) and the product names and logos (FoxEcom, Foxify, FoxKit, XFlow, XFunnel, Snapty, Hũ) are not covered: please don't reuse them as your own. Fonts in `assets/fonts/` are under the SIL Open Font License 1.1 (see the `*-OFL.txt` files there).
