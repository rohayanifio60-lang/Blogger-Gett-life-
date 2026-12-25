# Svara Wellness — Body to Body Massage

Panduan editorial interaktif mengenai **Body to Body Massage** yang dioptimalkan untuk SEO dan dapat diakses dalam **10 bahasa internasional** (Indonesia, Inggris, Mandarin, Jepang, Korea, Arab dengan tata letak kanan-ke-kiri / RTL, Spanyol, Prancis, Jerman, dan Rusia).

Situs ini dibangun sebagai aplikasi statis menggunakan **React**, **Vite**, **TypeScript**, dan **Tailwind CSS**, serta sudah dikonfigurasi untuk tayang otomatis di GitHub Pages pada subdomain **`blooger.gettlife.my.id`**.

## Fitur Utama

- **Artikel Editorial SEO Lengkap** — Pembahasan teknik, manfaat relaksasi sistem saraf, panduan minyak alami interaktif, tabel perbandingan modalitas yang dapat difilter, panduan persiapan & pasca-sesi, etika profesional, serta FAQ akordeon.
- **10 Bahasa Internasional** — Pemilih bahasa tersimpan otomatis di `localStorage`, lengkap dengan dukungan RTL untuk bahasa Arab dan penyesuaian otomatis `<html lang>`, `<html dir>`, `<title>`, serta deskripsi meta.
- **Navigasi Gaya Aplikasi Android** — Bilah bawah tetap berisi tombol **Beranda**, **Baca Artikel**, **Menu** bab, dan **Bahasa**, ditambah panel geser bawah (*bottom sheet*).
- **Tombol Kursor Panah** — Tombol panah melayang (**↑ Beranda** / **↓ Baca Artikel**), tombol **Baca Artikel ↓** di bawah judul, dan tombol **Beranda ↑** di bagian penutup.
- **Kartu Iklan Pop-Up Profesional** — Muncul secara halus dan dapat ditutup dengan tombol tutup (`×`), tombol **Nanti Saja**, atau tombol `Escape`, tanpa menutupi bilah navigasi bawah.
- **Penautan Otomatis Kata Kunci** — Setiap frasa target di seluruh bahasa otomatis tertaut ke tautan tujuan yang ditentukan.

## Struktur Penting untuk Deploy

- `public/CNAME` — Mengikat custom domain `blooger.gettlife.my.id` secara otomatis ke GitHub Pages.
- `public/.nojekyll` — Mencegah GitHub Pages memproses folder aset dengan Jekyll.
- `.github/workflows/deploy.yml` — Workflow GitHub Actions yang menjalankan pemeriksaan tipe, `npm run build`, menyalin fallback `404.html`, memverifikasi `CNAME` serta gambar, lalu mempublikasikan folder `dist/` ke GitHub Pages.
- `vite.config.ts` — Menggunakan `base: './'` agar aset bekerja baik di custom domain maupun subpath GitHub Pages, serta menyalin `src/assets` ke `dist/src/assets`.

## Menjalankan di Komputer Lokal

Pastikan **Node.js 20+** (disarankan Node 22) sudah terpasang:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di peramban.

Perintah lainnya:

```bash
npm run lint     # Pemeriksaan TypeScript
npm run build    # Build produksi ke folder dist/
npm run preview  # Pratinjau hasil build produksi
```

## Cara Deploy ke GitHub Pages (`blooger.gettlife.my.id`)

1. **Push kode ke GitHub** (branch `main` atau `master`).
2. **Aktifkan GitHub Pages** di repositori:
   - Buka **Settings → Pages**.
   - Pada bagian **Build and deployment → Source**, **WAJIB pilih `GitHub Actions`** (jangan pilih *Deploy from a branch*, karena itu akan menampilkan layar putih kosong).
3. **Atur DNS di penyedia domain `gettlife.my.id`** (misalnya Cloudflare atau panel registrar Anda):
   - Tambahkan record **CNAME**:
     - **Name / Host**: `blooger`
     - **Target / Value**: `<username-github-anda>.github.io`
     - **Proxy status** (jika memakai Cloudflare): set ke **DNS only** saat verifikasi SSL pertama kali, lalu aktifkan kembali bila sertifikat HTTPS sudah terbit.
4. **Jalankan Workflow Deploy**:
   - Workflow `.github/workflows/deploy.yml` berjalan otomatis setiap ada *push* ke `main`/`master`, atau dapat dijalankan manual dari tab **Actions → Deploy to GitHub Pages → Run workflow**.
5. **Verifikasi Custom Domain & HTTPS**:
   - Kembali ke **Settings → Pages**.
   - Pastikan **Custom domain** tertulis tepat `blooger.gettlife.my.id` (tanpa `www.`, otomatis terbaca dari `public/CNAME`).
   - Setelah DNS aktif, centang **Enforce HTTPS**.
   - Situs akan langsung dapat diakses di `https://blooger.gettlife.my.id`.

## Mengatasi Layar Blank Putih

- **Paling sering terjadi**: Di **Settings → Pages**, opsi **Source** masih terset ke **Deploy from a branch**. Ubah menjadi **GitHub Actions**, lalu buka tab **Actions** dan pastikan workflow **Deploy to GitHub Pages** berstatus hijau (centang).
- **Ejaan custom domain**: Jangan campur `www.blooger.gettlife.my.id` dengan `blooger.gettlife.my.id` — gunakan satu nama saja yang sama persis dengan record DNS CNAME dan `public/CNAME`.
- **Cache browser**: Setelah deploy hijau, lakukan *hard refresh* (`Ctrl+Shift+R` / `Cmd+Shift+R`).
