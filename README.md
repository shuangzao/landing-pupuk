# Landing Page Pupuk — Source Code

Landing page statis berbahasa Indonesia untuk menjual pupuk, dengan CTA WhatsApp ke 08155292003 (wa.me/628155292003).

## Struktur file

```
landing-page-pupuk/
├── index.html              # Struktur & konten halaman
├── README.md               # Dokumen ini
├── assets/
│   ├── css/
│   │   └── style.css       # Seluruh styling + animasi
│   └── js/
│       └── main.js         # CTA WhatsApp, animasi masuk, parallax, penyusun pesan
└── img/
    ├── lahan-sayur.jpg     # Gambar hero
    ├── petani-sawah.jpg    # Foto strip sawah
    ├── bibit-tanaman.jpg   # Foto strip bibit
    └── icons/              # Ikon SVG berwarna (bukan emoji)
        ├── sprout.svg, wheat.svg, leafy-green.svg, chili.svg
        └── pot.svg, leaf.svg, chat.svg, chat-white.svg
```

HTML, CSS, JavaScript, dan gambar terpisah — tidak disatukan dalam satu file.

## Cara build / run

Tidak ada proses build. Ini situs statis murni (tanpa framework, tanpa dependensi, tanpa font eksternal).

- Lokal: jalankan server statis dari folder ini, misalnya `python3 -m http.server 8000`, lalu buka http://localhost:8000
- Production: upload `index.html`, folder `assets/`, dan folder `img/` ke hosting statis mana pun (Nginx/Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, shared hosting). Pertahankan struktur folder karena file dirujuk dengan path relatif.

## Environment

Tidak ada environment variable yang dibutuhkan. Tidak ada API key, token, atau rahasia apa pun di source ini.

Catatan konfigurasi yang mungkin perlu diubah:
- Nomor WhatsApp CTA: cari `628155292003` di `assets/js/main.js` dan `index.html`, serta `08155292003` di `index.html`.
- Meta Open Graph sudah ada di `index.html`; bila sudah ada domain production, tambahkan `og:url` dan `og:image` dengan URL absolut.
- Animasi menghormati `prefers-reduced-motion` (dimatikan untuk pengguna yang memintanya).

## Catatan perubahan

- v6 (2026-12-25): spacing dirapikan sesuai arahan — wrapper luar (header/section/footer) tanpa padding/margin global, semua padding diatur di inner per section (`.topbar-inner`, `.hero-inner`, `.inner-kenapa`, `.inner-tanaman`, `.inner-cara-pesan`, `.inner-tanya-jawab`, `.final-inner`, `.footer-inner`). Sekalian poles visual: bayangan lebih lembut, garis lebih tipis, foto tidak lagi miring, marquee lebih landai.
- v5 (2026-12-25): perbaikan horizontal scroll di mobile — marquee dibungkus wrapper overflow-hidden, elemen absolute hero (badge/kartu) tidak lagi keluar viewport, `overflow-x: clip` di html+body, judul boleh wrap, dan semua emoji diganti ikon SVG berwarna di `img/icons/`.
- v4 (2026-12-25): desain ulang total agar tidak terkesan generik/AI slop — gaya editorial pertanian (krem, hijau tua, aksen oranye/lime, tipografi besar, garis tebal, bayangan keras), animasi masuk saat scroll, parallax gambar, marquee tanaman, badge berputar, kartu melayang, hover interaktif, dan daftar tanaman per segmen yang langsung membuka WhatsApp. Konten tetap jujur tanpa klaim berlebihan.
- v3 (2026-12-25): source dirapikan terstruktur — CSS ke `assets/css/style.css`, JavaScript ke `assets/js/main.js`, gambar ke `img/`.
- v2 (2026-12-25): gambar dikompres, font sistem, meta Open Graph, pilihan pesan cepat padi/sayur/cabai.
- v1 (2026-12-25): versi awal.

## Yang masih menunggu data

Nama brand, jenis pupuk, kemasan, harga, foto produk, testimoni, area pengantaran, jam layanan, dan cara bayar belum dimasukkan karena datanya belum tersedia. Begitu ada, halaman bisa dibuat jauh lebih spesifik dan meyakinkan.
