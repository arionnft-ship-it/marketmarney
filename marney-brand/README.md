# MarketMarney — Blue-Indigo Identity (11 Desember 2026)

Pemilik situs memilih logo **M putih di dalam kotak gradasi biru ke ungu, bersama tulisan marketmarney** dari gambar asli yang diberikan di percakapan.

## Implementasi

- Sumber gambar resmi: `owner-logo-20261211.webp` (versi web 800 × 200 dari gambar unggahan 2048 × 512). Hasil biner diverifikasi SHA-256 ketika build.
- `build-assets.py` memisahkan ikon dan tulisan dari gambar yang sama; huruf tidak digambar ulang dengan jenis font pengganti.
- `/assets/brand-wordmark.webp` digunakan sebagai lockup utama di header; `/assets/brand-wordmark-dark.webp` menggunakan bentuk identik dengan tulisan terang agar dapat dibaca pada latar gelap.
- `/assets/brand-logo.png` dan `/assets/brand-logo.webp` adalah M gradasi biru–ungu tanpa latar putih di luar sudut ikon.
- `/assets/brand-logo-dark.*`, `/assets/brand-about-transparent.webp` tetap menggunakan ikon yang sama dengan sumber asli.
- `/favicon.png`, `/favicon.ico`, `/apple-touch-icon.png`, dan `/icons/icon-*.png` dibangkitkan ulang dengan simbol M yang sama.
- `/manifest.webmanifest` dan `/sw.js` dilayani dengan versi cache baru untuk menghindari ikon lama tersimpan oleh browser/PWA.
- Tautan gambar pengguna, media berita, autentikasi, dan data tidak dimodifikasi.

Versi brand: `marketmarney-blue-indigo-20261211-v1`.

## Pengujian dan peluncuran

Jalankan `python marney-brand/build-assets.py` (dengan Pillow 11.3.0), lalu jalankan image test dalam environment Docker: `docker build -f warxau-fbs/Dockerfile.ihsg .`.

Verifikasi hasil setelah peluncuran: `/assets/brand-wordmark.webp`, `/assets/brand-logo.webp`, `/favicon.ico`, `/apple-touch-icon.png`, `/icons/icon-192.png`, `/icons/icon-512.png`, halaman utama, halaman Tentang, dan `/terminal`.

Rollback: kembalikan deploy image sebelumnya, tidak perlu migrasi database.
