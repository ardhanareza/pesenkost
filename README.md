# PesenKost

Web app statis untuk memesan kamar kost: tab **Katalog Kamar** dan tab **Pemesanan**.
Pesanan dikirim ke WhatsApp pemilik kost (tanpa backend).

## Pakai
Buka `index.html` di browser, atau aktifkan GitHub Pages (Settings → Pages → branch ini, folder root).

## Ubah data
Semua di `app.js`:
- `NOMOR_WA` — nomor WhatsApp pemilik (mis. `6281234567890`).
- `KAMAR` — daftar kamar. Isi `foto` dengan path gambar (mis. `images/a1.jpg`), set `tersedia: false` kalau penuh.
