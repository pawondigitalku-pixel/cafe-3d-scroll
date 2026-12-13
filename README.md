# BotolKopiku

Website satu halaman BotolKopiku (partner Ngurmaa). Next.js App Router, Tailwind, three.js, GSAP + Lenis.

Konsep: situs produk premium yang hangat — botol 3D yang berpindah antar section dan berganti label sesuai varian, menu layar penuh, dinding koleksi melengkung, dan pemesanan langsung ke WhatsApp/Instagram.

![Desktop](docs/screenshots/desktop.jpg)
![Ponsel](docs/screenshots/ponsel.jpg)

Dokumen: [Brief](docs/BRIEF.md) · [Cara dibuat](docs/HOW-WE-MADE.md) · [Prompt](docs/PROMPTS.md) · [Pseudocode](docs/PSEUDOCODE.md)

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Mengubah isi

Semua teks, harga, dan warna varian ada di `data/content.ts`.

Foto per varian (opsional): taruh di `public/images/variants/<id-varian>.png` — otomatis dipakai menggantikan botol gambar kode di menu dan koleksi.

## Pengaturan kontak (WhatsApp & Instagram)

1. Salin `.env.example` menjadi `.env.local`, isi `ADMIN_PASSWORD` (minimal 8 karakter).
2. Jalankan ulang `npm run dev`.
3. Buka http://localhost:3000/pengaturan, masuk, ubah nomor WhatsApp, pesan otomatis, dan akun Instagram, lalu **Simpan**.

Kolom yang dikosongkan tidak ditampilkan di website. Data tersimpan di `.data/settings.json` (tidak ikut git).

### Di Vercel (Supabase)

Di Vercel file tidak tersimpan permanen, jadi pengaturan disimpan di Supabase. Isi env berikut di Vercel
(Project → Settings → Environment Variables):

| Env | Isi |
|---|---|
| `ADMIN_PASSWORD` | kata sandi halaman /pengaturan |
| `SUPABASE_URL` | URL project Supabase |
| `SUPABASE_PUBLISHABLE_KEY` | publishable key Supabase |
| `SETTINGS_WRITE_KEY` | kunci rahasia untuk menyimpan (hash SHA-256-nya ada di tabel `private.write_key`) |

Database memakai dua fungsi: `get_site_settings()` (baca, publik — kontak memang tampil di website) dan
`save_site_settings(data, key)` (hanya berhasil dengan `SETTINGS_WRITE_KEY`). Tabelnya ada di skema `private`,
tidak bisa dibaca atau ditulis langsung dari luar.

Mengganti kunci simpan: buat kunci acak baru, isi di `SETTINGS_WRITE_KEY`, lalu di SQL editor Supabase jalankan
`update private.write_key set key_hash = encode(extensions.digest('<kunci baru>', 'sha256'), 'hex');`
