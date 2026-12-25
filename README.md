# Landing Page Pupuk — Source Code

Landing page statis berbahasa Indonesia untuk menjual pupuk, dengan CTA WhatsApp ke 08155292003 (wa.me/628155292003).

## Struktur file

```
landing-page-pupuk/
├── index.html              # Struktur & konten halaman
├── README.md               # Dokumen ini
├── assets/
│   ├── css/
│   │   └── style.css       # Seluruh styling halaman
│   └── js/
│       └── main.js         # Logika CTA WhatsApp & penyusun pesan
└── img/
    ├── lahan-sayur.jpg     # Gambar hero & segmen sayur
    ├── petani-sawah.jpg    # Gambar segmen padi
    └── bibit-tanaman.jpg   # Gambar segmen pekarangan/bibit
```

HTML, CSS, JavaScript, dan gambar terpisah — tidak disatukan dalam satu file.

## Cara build / run

Tidak ada proses build. Ini situs statis murni (tanpa framework, tanpa dependensi).

- Lokal: jalankan server statis dari folder ini, misalnya `python3 -m http.server 8000`, lalu buka http://localhost:8000
- Production: upload `index.html`, folder `assets/`, dan folder `img/` ke hosting statis mana pun (Nginx/Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, shared hosting). Pertahankan struktur folder karena file dirujuk dengan path relatif (`assets/css/style.css`, `assets/js/main.js`, `img/...`).

## Environment

Tidak ada environment variable yang dibutuhkan. Tidak ada API key, token, atau rahasia apa pun di source ini.

Catatan konfigurasi yang mungkin perlu diubah:
- Nomor WhatsApp CTA: cari `628155292003` di `assets/js/main.js` dan `08155292003` di `index.html`.
- Font memakai font sistem (tanpa Google Fonts), jadi halaman tetap tampil baik secara offline.
- Meta Open Graph sudah ada di `index.html`; bila sudah ada domain production, tambahkan `og:url` dan `og:image` dengan URL absolut.

## Catatan perubahan

- v3 (2026-12-25): source dirapikan terstruktur untuk production — CSS dipisah ke `assets/css/style.css`, JavaScript ke `assets/js/main.js`, gambar ke folder `img/`. Tampilan dan fungsi sama dengan v2.
- v2 (2026-12-25): gambar dikompres, Google Fonts eksternal diganti font sistem, meta description + Open Graph + Twitter Card ditambahkan, pilihan pesan cepat WhatsApp per segmen (padi/sayur/cabai) ditambahkan di hero.
- v1 (2026-12-25): versi awal landing page pupuk dengan CTA WhatsApp, manfaat, segmen pengguna, cara pesan, penyusun pesan, dan FAQ.

## Yang masih menunggu data

Nama brand, jenis pupuk, kemasan, harga, foto produk, testimoni, area pengantaran, jam layanan, dan cara bayar belum dimasukkan karena datanya belum tersedia.
