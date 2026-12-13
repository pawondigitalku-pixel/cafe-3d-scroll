# Pseudocode

## Boot
```
server: baca pengaturan kontak (.data/settings.json) + cek foto varian yang ada di public/
render: Preloader, SmoothScroll (Lenis), satu Canvas WebGL tetap (BottleStage), Navbar, section-section
preloader: hitung 000→100 → geser ke atas → hapus
Lenis: lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t*1000))
reduced-motion: tanpa Lenis, tanpa scrub; preloader dilewati
WebGL siap: <html class="has-webgl"> → gambar botol cadangan disembunyikan
```

## Botol yang mengikuti slot
```
slot = elemen DOM [data-bottle-slot data-variant data-mode]
tiap frame:
  pilih slot yang paling dekat dengan tengah layar
  target posisi/skala = kotak slot (getBoundingClientRect) diproyeksikan ke kamera
  posisi botol = lerp(posisi, target, damping)
  kalau varian berubah:
    mode spin  → putar 1 kali, label diganti saat botol membelakangi kamera
    mode still → ganti label langsung
  warna cairan = lerp ke warna varian
```

## Section menempel (Racikan, Koleksi, Dapur)
```
section.height = 100svh + jarak scroll      // hanya kalau motion diizinkan
isi = div sticky top-0 h-100svh
ScrollTrigger(trigger: section, start: top top, end: bottom bottom, scrub)
  Racikan: progress → indeks bahan aktif
  Koleksi: progress → rotateY dinding 0 → -180°
  Dapur:   progress → translateX track 0 → -(lebar track - lebar layar)
```
Tanpa `pin`, jadi tidak ada elemen yang dipindah ke `position: fixed` → tidak ada layout shift.

## Pemesanan
```
varian + ukuran dipilih → orderMessage(varian, ukuran)
whatsappUrl = wa.me/<nomor>?text=<pesan>   (nomor dari /pengaturan)
instagram  = ig.me/m/<akun>
```
