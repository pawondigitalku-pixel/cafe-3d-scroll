# Promosi Belajar Ceria (dibuat dengan Blender)

Gambar dan video promosi untuk aplikasi Belajar Ceria. Semuanya dirender di Blender 4.0 dari satu skrip Python
(`blender/scene.py`), dengan gaya yang sama seperti di aplikasi: langit biru pucat, bukit hijau tosca, garis biru tua.

## Isi folder

| File | Ukuran | Untuk apa |
| --- | --- | --- |
| `promo-persegi.png` | 1080 × 1080 | Postingan Instagram/Facebook, WhatsApp |
| `feature-graphic-play-store.png` | 1024 × 500 | Gambar fitur (feature graphic) wajib di Google Play |
| `promo-story.png` | 1080 × 1920 | Instagram/WhatsApp Story, TikTok |
| `promo-video.mp4` | 720 × 720, 8 detik | Video promosi singkat, layar HP berganti 4 menu |
| `blender/belajar-ceria-promo.blend` | — | File Blender yang bisa dibuka dan diedit sendiri |
| `blender/scene.py` | — | Skrip yang membangun seluruh adegan |

## Mengedit sendiri di Blender

1. Pasang Blender 4.0 atau lebih baru (gratis di blender.org).
2. Buka `blender/belajar-ceria-promo.blend`. Gambar layar HP dan font sudah tersimpan di dalam file.
3. Semua benda punya nama yang jelas di panel Outliner: `robot`, `phone`, `walls`, `roof`, `blkA` sampai `blk3`,
   `title`, `sub`, `sunrig`, `cloud0` sampai `cloud2`, `island`.
4. Untuk mengganti tulisan judul: pilih `title`, tekan Tab, lalu ketik ulang.
5. Untuk mengganti warna: pilih benda, buka tab Material, ubah Base Color.
6. Animasi sudah tersimpan (frame 1–192, 24 fps). Render video: menu Render → Render Animation.
   Render gambar: pindah ke frame yang diinginkan lalu F12.

Garis tepi biru tua berasal dari fitur Freestyle (Properties → Render → Freestyle).
Render memakai Cycles; kalau komputer lambat, turunkan Samples di Properties → Render → Sampling.

## Membuat ulang dari skrip

Skrip butuh dua font dari Google Fonts (lisensi OFL) di folder `blender/fonts/`:
`PatrickHandSC.ttf` (Patrick Hand SC) dan `Fredoka.ttf` (Fredoka), serta screenshot aplikasi
`scr_hub.png`, `scr_code.png`, `scr_story.png`, `scr_body.png` di folder `blender/`.

```
blender -b -P scene.py -- still promo-persegi.png 1080 1080 48
blender -b -P scene.py -- wide feature-graphic.png 1024 500 48
blender -b -P scene.py -- tall tall.png 1080 1920 48      # lalu: python3 compose.py (tambah teks story)
blender -b -P scene.py -- video frames/f_ 720 720 16     # lalu gabungkan frame dengan ffmpeg
blender -b -P scene.py -- blend belajar-ceria-promo.blend
```
