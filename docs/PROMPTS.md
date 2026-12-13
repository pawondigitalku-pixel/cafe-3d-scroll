# Prompt per section

Ditulis sebagai brief kalimat biasa, satu section per langkah.

| Section | Prompt |
|---|---|
| Pembuka | Layar krem dengan nama BotolKopiku dan angka 000→100, lalu naik membuka halaman. Lewati kalau reduced-motion. |
| Menu | Menu layar penuh coklat dengan link besar bernomor dan daftar semua varian (botol kecil + harga 250 ml). Klik varian = pilih varian itu dan lompat ke detail. Esc menutup. |
| Hero | Judul kiri atas, lingkaran bergerigi seperti tutup botol di bawah dengan teks melingkar yang berputar saat scroll. Botol 3D di tengah, botol varian sebelum/sesudah mengambang, panah untuk ganti varian. |
| Varian pilihan | Nama varian besar dua warna, tagline, deskripsi, spesifikasi, pilihan ukuran yang mengubah harga, tombol pesan WA (pesan otomatis berisi varian + ukuran) dan DM IG. Botol menempel di kanan dengan dua foto asli bergaya polaroid. |
| Racikan | Section menempel; tiap bagian scroll menyorot satu bahan (dasar, paduan, sentuhan). Lingkaran teks nama bahan berputar, botol di tengah. |
| Koleksi | Dinding melengkung 3D (dilihat dari dalam silinder) berisi semua varian; scroll memutar dinding; klik kartu = pilih varian. |
| Harga | Tabel 150/250/1000 ml per kategori, catatan PO. |
| Dari dapur kami | Section coklat; panel video dan foto asli bergeser ke samping saat scroll, caption besar dengan paralaks. |
| Pesan | Judul besar dua warna, tombol bulat "Chat kami" berputar, kontak WA/IG/Susu Kurma, chip topik pesan cepat, template pesanan yang bisa disalin, footer dengan wordmark besar. |

# Prompt perbaikan yang berguna

- "Konsepnya seperti video referensi, tapi jangan copas — sesuaikan dengan produk." → alur ikut referensi, isi semuanya BotolKopiku.
- "Jangan mengubah gambar asset." → render botol buatan dihapus, botol kecil digambar dengan SVG.
- "Slot botol muncul di tempat yang salah." → kelas `relative` dan `absolute` bentrok di BottleSlot.
- "Header tidak terlihat di section gelap." → header diberi latar krem blur.
- "Botol di hero/Racikan terlalu besar di HP." → tinggi slot dibatasi per breakpoint.
- "Halaman melompat saat section berhenti (CLS 4,8)." → pin GSAP diganti `position: sticky` + ScrollTrigger tanpa pin → CLS ≈ 0.
- "Teks kecil kurang kontras." → opasitas teks minimal 75 % (gelap di terang) / 70 % (terang di gelap).
