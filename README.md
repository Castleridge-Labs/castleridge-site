# CASTLERIDGE

Parent company site for Castleridge Labs.

---

## Design Rationale

### Visual Thesis

Industrial editorial meets archival precision. The visual language draws from technical drawing and print production: registration marks, ruled lines, numbered sections, and tight margins. Off-white stock (#f7f4ef) grounds the page. Near-black (#181614) carries text. A single oxide orange (#c45c1a) signals action and accent—used sparingly so it reads as a mark rather than decor.

Typography uses two faces: **Playfair Display** for headlines (editorial weight, classical authority) and **DM Mono** for labels, captions, and UI chrome (machine legibility). No Inter, no Space Grotesk, no default AI aesthetics.

### Content Plan

1. **Hero** — Full-bleed mark + primary thesis line. Immediate clarity on what Castleridge is.
2. **Thesis** — One paragraph: what we do and why. Focused products for repeated workflows.
3. **Products** — Editorial stories, not feature cards. Each product gets a numbered entry with its status and a descriptive line. Working links for live products.
4. **Method** — The loop: observe → build → operate → carry learning forward. Rendered as a visual cycle.
5. **Principles** — Four short lines. How we make decisions.
6. **Footer** — One verified link to the Castleridge Labs GitHub organization. No placeholder contact details or social clutter.

### Interaction Thesis

Motion is purposeful and minimal: a hero reveal on load (opacity + translate), a slow loop-line animation on the method section (continuous CSS motion), and product row hover reveals (translate + opacity). All three respect `prefers-reduced-motion`. No scroll-triggered JS, no intersection observers, no particle systems.

---

## Local Development

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

## Build

```bash
pnpm build
# Static export to ./out/
```

## Type Check

```bash
pnpm typecheck
```

## Lint

```bash
pnpm lint
```

## Deploy

The `out/` directory is a static export compatible with any static host (Cloudflare Pages, Vercel static, Netlify, S3+CloudFront). No server-side runtime required.

For Cloudflare Pages: set build command to `pnpm build`, output directory to `out`.

Canonical URL, sitemap, and contact details are intentionally deferred until the production domain and inbox are confirmed.
