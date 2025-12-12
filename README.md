# Football Player Portfolio

Modern, animation-heavy, multi-theme portfolio for a professional football player.

- React 18 + Vite
- JavaScript (no TypeScript)
- Tailwind CSS (JIT) with CSS-variable themes
- Framer Motion animations (hero, stats, route + modal transitions)
- React Router v6 (lazy routes + Suspense)
- react-helmet-async (SEO)
- react-player (video highlights)

## Install & run

```bash
npm install
npm run dev
```

Build & preview:

```bash
npm run build
npm run preview
```

Lint & format:

```bash
npm run lint
npm run format
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Create new Vercel project, import repo.
3. Framework: `Vite`; build command: `npm run build`; output: `dist`.
4. Set optional `VITE_API_BASE_URL` if you later add a backend.

## Design notes

- **Themes**
  - **Dark:** `#020617` bg, `#22c55e` accent, `#3b82f6` accent-alt.
  - **Light:** `#f8fafc` bg, `#0f172a` text, same accents.
  - **Club colors:** deep navy `#040a20` bg, emerald `#16a34a` accent.
- **Animation patterns**
  - Page transitions: fade/slide via Framer Motion `AnimatePresence`.
  - Hero headline: staggered text.
  - Stats: radial SVG progress rings + count-up when in view.
  - Highlights: hover tilt/parallax cards and modal video.
  - Gallery: masonry-like layout, lightbox with ← / → keyboard nav.
  - Theme switch: subtle color transition via CSS variables.
- **Accessibility checklist**
  - Semantic landmarks (`header`, `main`, `footer`, headings).
  - Skip link to `#main-content`.
  - Focus-visible styles on interactive elements.
  - Escape closes modals; forms with proper labels + errors.
  - Respects `prefers-reduced-motion` for heavy animations.
- **Royalty-free asset keywords**
  - `"royalty-free football action shot stadium dusk unsplash"`
  - `"soccer stadium aerial night lights free photo"`
  - `"professional football player portrait sideline"`
  - Sample sources: [unsplash.com](https://unsplash.com), [pexels.com](https://pexels.com).

## Lighthouse targets

- **Performance:** 90+
  - Use production build (`npm run build`).
  - Keep images compressed (<=1600px), use `loading="lazy"`.
  - Avoid unused 3rd-party scripts.
- **Accessibility:** 95+
  - Keep headings in order.
  - Provide alt text for all images.
  - Ensure contrast for custom colors.
- **Best Practices / SEO:** 95+
  - Unique `<title>` / meta descriptions per route.
  - Add real domain to `Sitemap` / Open Graph URLs.

## Example commit messages

- `feat: build hero section with video background and stats strip`
- `feat: add highlights grid, gallery lightbox, and career timeline`
- `chore: configure eslint, prettier, and ci workflow`
- `feat: implement contact page with validation and cv download`

## Example CHANGELOG

```md
## 1.0.0 – Initial release
- Hero with cinematic background, stats strip, and CTAs.
- Highlights grid with modal video player.
- Gallery with lightbox and keyboard navigation.
- Career timeline and sponsors carousel.
- Contact page with validation and honeypot.
- Multi-theme switcher (dark, light, club colors).
```

## Simulated terminal session

```text
$ npm install
[+] Installing dependencies...
added 400 packages in 28s

$ npm run dev
> football-portfolio@1.0.0 dev
> vite

  VITE v5.x  ready in 800 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```
