# VESPÈRE — Maison d'Extraits

A concept site for a fictional perfume house "at dusk": ivory, garnet and brass,
an editorial Bodoni italic next to heavy condensed caps, and **real-time 3D
bottles modelled entirely in code** (no GLB, no HDR, no photos), driven by scroll.

- `/` — Vespère (this concept)
- `/navis` — the previous NAVIS concept, kept intact

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Stack

Next.js (App Router) · Tailwind v4 · GSAP + ScrollTrigger · Lenis ·
three.js via @react-three/fiber + drei (`View`, `Environment` + `Lightformer`).

## Page

| # | Section | What moves |
|---|---------|-----------|
| 0 | Preloader | counter 0 → 100, curtain lifts, Lenis starts |
| 1 | Hero (pinned 400vh) | 4 extraits swap with a spin; floating bottles; sunburst badge turns with scroll |
| – | Menu | full-screen garnet overlay, links + collection list with stock dots |
| 2 | Miel Noir story | giant letters rise, bottle slides aside, story lights up word by word, specs, size toggle, add to bag |
| 3 | The ten extraits | concave 3D gallery of niches turned by scroll, curved ribbon text |
| 4 | Into the scent | notes fly past the bottle in depth, 000 → 100 counter, "Bottled dusk." |
| 5 | Composition | rotating ring of notes, top / heart / base highlighted in turn |
| 6 | Worn & wanted | filterable lookbook bent round a curved wall |
| 7 | Atelier | horizontal material panels (walnut, amber, plinth with live bottle, limestone) |
| 8 | Contact | rotating "write to us" seal, topic chips, form |
| 9 | Footer | giant brass wordmark |

## Editing content

Everything editable lives in **`src/data/maison.ts`**: fragrances (name, family,
bottle shape, cap, juice colour, prices, stock), story copy, notes, lookbook,
atelier captions, addresses. A new fragrance only needs a new entry; its bottle
is built from `shape` + `cap` + `liquid`.

Lookbook and portrait cards are painted with CSS gradients. To use photos,
add `image: "/your-photo.jpg"` to a lookbook entry (put the file in `public/`).

## Code map

```
src/components/maison/
  Maison.tsx       page order
  Scene.tsx        the one WebGL canvas + shared studio lighting
  Bottle.tsx       procedural bottle (glass, juice, collar, cap, label)
  SmoothScroll.tsx Lenis + GSAP ticker, scroll lock, header theme
  Preloader / Header (+ Menu) / Hero / Featured / Collection
  Scent.tsx        Into the scent + Composition
  Gallery.tsx      Lookbook + Atelier (horizontal tracks)
  Contact.tsx      Contact + Footer
  ui.tsx           glyph, circular text, sunburst, painted art
src/lib/store.ts   scroll progress per section + tiny UI store
```

See `PSEUDOCODE.md` for the boot / scroll logic.
