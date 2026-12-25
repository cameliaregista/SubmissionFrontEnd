# Noto — Your Personal Notes

Noto adalah aplikasi pencatatan berbasis Vanilla JavaScript dan Web Components. Aplikasi ini menggunakan Dicoding Notes API V2 sebagai sumber data.

## Fitur
- Menampilkan daftar catatan aktif dan arsip dari RESTful API.
- Menambahkan catatan dengan validasi formulir.
- Mengarsipkan dan memulihkan catatan.
- Menghapus catatan dengan konfirmasi.
- Pencarian catatan berdasarkan judul dan isi.
- Indikator loading dan notifikasi keberhasilan/kegagalan.
- Tampilan responsif, animasi ringan, serta dukungan reduced motion.

## Teknologi
- HTML5 dan CSS3 (CSS Grid, responsive layout, animation).
- Vanilla JavaScript ES Modules dan Web Components.
- Fetch API untuk komunikasi RESTful.
- Webpack 5, html-webpack-plugin, dan webpack-dev-server.
- Prettier sebagai code formatter.

## Persyaratan
Node.js versi LTS dan npm.

## Menjalankan proyek
1. Ekstrak ZIP dan buka folder proyek di terminal.
2. Jalankan `npm install` untuk memasang dependencies.
3. Jalankan `npm run start-dev` untuk mode development.
4. Jalankan `npm run build` untuk membuat bundle production di folder `dist`.

## API
Base URL: `https://notes-api.dicoding.dev/v2`

Semua data catatan diambil dan dikelola melalui API. Aplikasi tidak menggunakan data dummy maupun Local Storage sebagai sumber data.

## Custom Elements
- `<app-header>` — header aplikasi dengan atribut nama dan tagline.
- `<note-form>` — form pembuatan catatan dan validasi.
- `<note-item>` — kartu catatan beserta aksi.
- `<loading-indicator>` — indikator proses request.
