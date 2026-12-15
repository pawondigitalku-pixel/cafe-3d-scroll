# Belajar Ceria: draf listing toko aplikasi

Draf per 2026-12-14. Belum ada catatan positioning (audiens, kata yang dipakai pelanggan, daftar bukti),
jadi pilihan kata kunci di bawah ini adalah dugaan awal. Belum dicek dengan alat volume kata kunci.
Ganti dengan kata yang benar-benar diucapkan orang tua/guru PAUD begitu ada wawancara atau data konsol.

Aplikasi saat ini berupa web app (`index.html`). Untuk masuk toko perlu dibungkus dulu
(mis. Capacitor untuk iOS dan Android, atau Trusted Web Activity untuk Android).

## Yang sudah ada di aplikasi (batas klaim listing)

- Layar pembuka bergambar (muncul sekali tiap sesi), dengan tombol Mulai main dan jalan pintas untuk orang tua.
- Menu Permainan, untuk anak:
  - Coding, 4 mode: Jalan Robot (10 level, susun panah supaya robot sampai ke bintang), Warna Angka (8 gambar piksel,
    warnai sesuai kode angka), Kode Rahasia (26 kata, pecahkan kode angka jadi huruf), Salin Pola (pola makin besar tiap level).
  - Buku Cerita: 5 cerita bergambar asli bergaya gambar tangan, masing-masing dengan sampul (termasuk Hemat Energi di Rumah, 6 halaman). Bisa dibacakan dengan sorotan kata (memakai suara bawaan perangkat).
  - Tubuhku: 11 bagian tubuh luar dan 7 organ dalam yang bentuknya mengikuti bentuk asli (otak, paru-paru, jantung, hati,
    lambung, usus halus, usus besar), tiap bagian punya penjelasan singkat dan suara. Ada mode tebak.
  - Mewarnai: 9 gambar dalam format lembar Ayo Mewarnai (kolom nama dan kelas), ketuk untuk menuang warna, 14 warna, batal, simpan sebagai PNG.
  - Kartu belajar: huruf, angka, warna, bentuk, benda dan hewan, plus permainan tebak gambar.
- Menu Buat Worksheet, untuk orang tua (dikunci soal perkalian): 15 jenis latihan (menebalkan huruf, angka, garis;
  berhitung; penjumlahan; cocokkan bayangan; mewarnai; labirin; lanjutkan pola; cari yang berbeda; coding warna;
  warnai sesuai angka; salin pola; coding arah panah; kode rahasia), 3 tingkat usia,
  6 tema, bahasa Indonesia atau Inggris, 6 warna dan 5 motif halaman, pilihan huruf dan rentang angka yang dilatih.
- Buku PDF lengkap: cover, halaman nama, daftar isi, latihan, kunci jawaban. Judul, nama toko, dan gambar cover bisa diganti.
- Asisten worksheet: tulis permintaan dengan kalimat biasa, asisten mengatur buku. Dengan AI saat dibuka di Claude;
  di tempat lain memakai pembaca kata kunci di perangkat (tanpa AI). Jangan tulis "AI" di listing toko kalau versi toko memakai mode offline.
- Ekspor satu lembar: PNG/SVG, salin untuk Figma, salin gambar untuk Canva.
- Bisa dipasang (PWA) dan jalan tanpa internet setelah dibuka sekali. Pembuat PDF perlu internet saat pertama dipakai.
- Tanpa iklan, tanpa akun, tanpa pembelian dalam aplikasi, tanpa pelacakan. Pengaturan disimpan hanya di perangkat.

Jangan klaim hal di luar daftar ini (mis. "disusun psikolog", "sesuai kurikulum Merdeka") tanpa bukti.

## Google Play

| Kolom | Teks | Panjang |
| --- | --- | --- |
| Judul (maks. 30) | Belajar Ceria: Worksheet Anak | 29 |
| Deskripsi singkat (maks. 80) | Kartu huruf, angka, warna bersuara + buat worksheet PAUD dan TK siap cetak | 74 |

Deskripsi lengkap (paragraf pembuka, dibaca mesin pencari Google dan orang tua):

> Belajar Ceria membantu anak usia 1–5 tahun mengenal huruf, angka, warna, bentuk dan hewan lewat kartu
> yang bersuara saat disentuh. Untuk orang tua dan guru PAUD/TK, ada pembuat worksheet: menebalkan garis,
> menebalkan huruf dan angka, berhitung, mencocokkan bayangan, mewarnai, dan labirin, siap dicetak atau
> diedit lagi di Canva dan Figma.
>
> Untuk anak
> • Kartu huruf A sampai Z dengan contoh kata
> • Angka 1 sampai 10 dengan gambar untuk dihitung
> • Warna, bentuk, dan suara hewan
> • Permainan tebak: "Mana warna merah?"
>
> Untuk orang tua dan guru
> • 7 jenis lembar kerja, tingkat mudah dan sedang
> • Ganti judul, huruf atau angka yang dilatih, dan acak isinya
> • Unduh PNG atau SVG, atau salin langsung ke Canva dan Figma
> • Ruang orang tua dikunci agar anak tidak masuk tanpa sengaja
>
> Tanpa iklan, tanpa akun, tanpa pembelian dalam aplikasi.

Kategori: Pendidikan. Ikut program **Designed for Families**; target usia "5 dan di bawahnya".

## Apple App Store

| Kolom | Teks | Panjang |
| --- | --- | --- |
| Nama (maks. 30) | Belajar Ceria: Huruf & Angka | 28 |
| Subjudul (maks. 30) | Lembar kerja PAUD, TK & balita | 30 |
| Kata kunci (maks. 100 byte) | worksheet,mewarnai,menebalkan,hitung,labirin,mengenal,warna,bentuk,hewan,edukasi,anak,prasekolah | 96 byte |

Kata di nama dan subjudul (belajar, ceria, huruf, angka, PAUD, TK, balita) sengaja tidak diulang di kolom kata kunci.
Deskripsi Apple tidak diindeks: pakai teks yang sama dengan Google, tiga baris pertama untuk orang tua yang sedang memutuskan.
Kategori: Pendidikan, **Kids Category, usia 5 dan di bawahnya**.

## Tangkapan layar (urutan)

1. Kartu huruf "A, Apel": *Sentuh, dengar, belajar huruf*
2. Permainan tebak: *Main tebak warna, bentuk dan hewan*
3. Worksheet menebalkan huruf: *Buat lembar kerja dalam hitungan detik*
4. Tiga worksheet (berhitung, bayangan, labirin): *7 jenis worksheet PAUD dan TK*
5. Worksheet di Canva/Figma (rekam aplikasi sungguhan): *Edit lagi di Canva atau Figma*

Pakai aplikasi asli dengan isi contoh. Jangan pakai logo Canva/Figma sebagai elemen utama gambar, dan sebut
merek itu hanya sebagai fakta kompatibilitas, bukan dukungan resmi.

## Risiko penolakan, cek sebelum kirim

- **Aplikasi anak (Apple Kids Category & Google Families):** tautan keluar (Buka Canva/Figma, unduh, salin)
  harus di balik gerbang orang tua. Sudah: semuanya ada di Ruang orang tua yang dikunci. Pastikan tidak ada
  SDK iklan atau analitik pihak ketiga yang ikut terpasang saat dibungkus.
- **Suara:** memakai suara bawaan perangkat. Di perangkat tanpa suara bahasa Indonesia, kartu bisa diam.
  Uji di beberapa perangkat, atau rekam suara sendiri sebelum rilis.
- **Kartu "Q = Quran":** sudah bisa dipakai, tapi pertimbangkan contoh netral bila menargetkan pasar luas.
- **Klaim:** tanpa kata "terbaik", "#1", "gratis" di judul/deskripsi singkat Google; tanpa emoji di judul.
- **Label privasi:** isi "Tidak mengumpulkan data" hanya jika versi yang dibungkus benar-benar tidak mengirim data.

## Ulasan

Pakai prompt ulasan bawaan (StoreKit / In-App Review), hanya di Ruang orang tua setelah orang tua berhasil
mengekspor worksheet, tidak pernah di mode anak, tanpa pertanyaan "Suka aplikasinya?" lebih dulu.

## Belum bisa dinilai

Volume pencarian kata kunci, kata yang dipakai pelanggan, data konsol, dan pesaing: belum ada akses atau data.
