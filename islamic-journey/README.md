# Islamic Journey

PWA Islami (Next.js 16 + Supabase) sesuai PRD v1.0. Data pribadi disimpan di perangkat; akun, lisensi, dan cadangan cloud lewat Supabase.

## Menjalankan

```bash
cp .env.example .env.local   # isi kunci Supabase, LYNK_WEBHOOK_SECRET, kontak bantuan
npm install
npm run dev                  # http://localhost:3000
npm test && npm run lint && npm run build
```

Tanpa variabel Supabase, aplikasi tetap jalan: fitur gratis aktif, fitur berlisensi terkunci.

## Backend

1. Jalankan `supabase/migrations/0001_islamic_journey.sql` di SQL editor Supabase.
2. Atur Auth → URL Configuration: Site URL = `NEXT_PUBLIC_SITE_URL`, tambahkan `/reset-sandi` ke Redirect URLs.
3. Webhook Lynk.id → `https://<domain>/api/webhooks/lynk?token=<LYNK_WEBHOOK_SECRET>` (atau header `x-webhook-secret`).
   Pembeli yang mendaftar dengan email pembelian otomatis berlisensi setelah emailnya dikonfirmasi.
4. Pengingat push (opsional, untuk pengguna berlisensi):
   - Jalankan juga `supabase/migrations/0002_push_subscriptions.sql`.
   - Buat kunci `npx web-push generate-vapid-keys`, isi `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, dan `CRON_SECRET`.
   - `vercel.json` memanggil `/api/cron/push` tiap 5 menit. Periksa batas cron paket Vercel Anda (paket Hobby hanya mengizinkan cron harian); bila tidak cukup, panggil URL itu dari penjadwal lain dengan header `Authorization: Bearer <CRON_SECRET>`.
5. Kode lisensi manual: `node --env-file=.env.local scripts/generate-licenses.mjs 50 > kode.txt`.

Status bayar hanya dipercaya dari webhook terverifikasi. Tafsir dan sinkronisasi diperiksa lisensinya di server.

## Status PRD

| Modul | Status |
|---|---|
| Dashboard, Al-Qur'an (terjemahan, tafsir, audio, bookmark, khatam), Jadwal, Kiblat, Doa, Dzikir & tasbih | Selesai |
| Ibadah tracker (checklist, target, statistik 7/30 hari, grafik konsistensi) | Selesai |
| Ramadan Center (kalender, imsakiyah, countdown, checklist, target, rekap) | Selesai |
| Pengaturan (profil, lokasi, metode, tema, font, notifikasi, qari, sinkron, cadangan/pulihkan) | Selesai |
| Akun: daftar, masuk, lupa/reset sandi, aktivasi lisensi, status pembelian | Selesai |
| Bantuan, ketentuan, privasi, halaman luring, ikon PWA | Selesai (ketentuan & privasi berstatus draf) |
| Jurnal pribadi | Versi awal (Phase 2) |
| Sinkronisasi otomatis antarperangkat (saat dibuka, kembali daring, 15 detik setelah perubahan) | Selesai (Phase 2) |
| Unduh semua surah untuk dibaca luring | Selesai (Phase 2) |
| Notifikasi terjadwal via Web Push (saat aplikasi tertutup) | Selesai (Phase 2), belum diuji dengan server push sungguhan |
| Belajar Islam | Placeholder, menunggu materi yang ditinjau (Phase 2) |

## Wajib sebelum rilis

- [ ] Cocokkan nama kolom `src/lib/server/lynk.ts` dengan contoh webhook resmi Lynk.id.
- [ ] Peninjau memverifikasi teks doa/dzikir, lalu ubah `CONTENT_REVIEW` di `src/content/types.ts`.
- [ ] Konfirmasi izin pemakaian API/audio EQuran.id untuk produk komersial.
- [ ] Penasihat hukum meninjau `/ketentuan` dan `/privasi`; isi `NEXT_PUBLIC_SUPPORT_EMAIL` dan `NEXT_PUBLIC_STORE_URL`.
- [ ] Naikkan `VERSION` di `public/sw.js` setiap rilis.
