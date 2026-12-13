# BotolKopiku

Website satu halaman BotolKopiku (partner Ngurmaa). Next.js App Router, Tailwind, three.js, GSAP + Lenis.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Mengubah isi

Semua teks, harga, dan warna varian ada di `data/content.ts`.

## Pengaturan kontak (WhatsApp & Instagram)

1. Salin `.env.example` menjadi `.env.local`, isi `ADMIN_PASSWORD` (minimal 8 karakter).
2. Jalankan ulang `npm run dev`.
3. Buka http://localhost:3000/pengaturan, masuk, ubah nomor WhatsApp, pesan otomatis, dan akun Instagram, lalu **Simpan**.

Kolom yang dikosongkan tidak ditampilkan di website. Data tersimpan di `.data/settings.json` (tidak ikut git).

Catatan hosting: penyimpanan berupa file ini butuh server Node biasa (`npm run build && npm start`, VPS, dsb).
Di hosting serverless seperti Vercel file tidak tersimpan permanen; ganti fungsi di `src/lib/settings.ts`
dengan database (mis. Supabase atau Vercel KV).
