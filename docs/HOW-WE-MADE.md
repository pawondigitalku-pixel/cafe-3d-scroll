# Cara situs ini dibuat

1. **Brief** — gaya, palet, font, urutan section ditetapkan dulu (`BRIEF.md`).
2. **Referensi** — video situs parfum (alur: preloader → hero lingkaran → detail produk → "notes" → galeri melengkung → atelier → penutup). Yang diambil hanya *ide interaksinya*; isi, warna, teks, dan foto semuanya milik BotolKopiku.
3. **Stack** — Next.js (App Router) + Tailwind v4, Lenis + GSAP ScrollTrigger, three.js lewat @react-three/fiber.
4. **Visual utama** — botol 3D dibuat dari kode (bentuk lathe, tutup putih bergerigi, label CanvasTexture per varian). Tidak ada file GLB, jadi tidak ada unduhan model.
5. **Build tiga ronde per section**
   - Struktur: layout, grid, tipografi, mobile.
   - Gerak: satu kanvas WebGL untuk seluruh halaman; botol "terbang" antar slot DOM; section Racikan/Koleksi/Dapur menempel (sticky) sambil di-scrub GSAP.
   - Polish: kontras WCAG AA, cincin fokus keyboard, reduced-motion, hover.
6. **Ronde perbaikan** — lihat `PROMPTS.md`.
7. **Cek** — lint, typecheck, build, audit Playwright + axe (konsol, LCP, CLS, kontras, fokus) di desktop, ponsel, dan reduced-motion.

## Hasil audit terakhir

| Cek | Desktop | Ponsel | Reduced motion |
|---|---|---|---|
| Error konsol | 0 | 0 | 0 |
| LCP (dev server) | ~0,3 dtk | ~0,2 dtk | ~0,2 dtk |
| CLS | 0,001 | 0,003 | 0 |
| Kontras (axe, WCAG AA) | lolos* | lolos* | lolos* |

\* kecuali kata bahan besar yang sengaja dipudarkan di Racikan (dekoratif, `aria-hidden`; kata yang sama tampil jelas di tab bawahnya).
