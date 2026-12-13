# Brief — BotolKopiku

**Brand:** BotolKopiku, kopi & susu botolan lokal (Instagram @botolkopiku_), partner Ngurmaa (@ngurmaa.id, susu kurma premium).

**Kalimat gaya:** kedai kopi botolan yang hangat dan ceria — krem susu, coklat kopi, label putih bersih — dengan gerak scroll yang tenang seperti situs produk premium.

**Arah:** satu saja — *product showcase premium yang hangat* (bukan gelap futuristik, bukan vintage).

**Palet**
| Peran | Warna |
|---|---|
| Latar | krem `#F3EBDD` |
| Teks & section gelap | coklat kopi `#4A2C20` |
| Aksen penutup | karamel `#E9B47A` |
| Aksen per varian | warna cairan/label tiap varian (`data/content.ts`) |

**Font:** Fredoka (judul), Plus Jakarta Sans (teks) — lewat `next/font/google`.

**Section:** Pembuka → Hero (tutup botol + karusel varian) → Varian pilihan → Racikan → Koleksi → Harga → Dari dapur kami → Pesan + footer. Menu layar penuh di atas semuanya.

**Data:** tidak ada form/login pelanggan. Pemesanan lewat WhatsApp/DM Instagram. Satu halaman admin `/pengaturan` untuk nomor WA, pesan otomatis, dan akun IG (file JSON, lihat README).

**Konten:** semua teks, harga, dan varian di `data/content.ts` — tidak ditulis di komponen.

**Aset:** foto & video asli milik BotolKopiku di `public/images` — **tidak diubah**. Botol 3D dan botol kecil digambar dengan kode.
