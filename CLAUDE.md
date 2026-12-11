# learn-rust

Situs belajar dasar Rust berbahasa Indonesia (Astro + Starlight), untuk portofolio, di-deploy ke GitHub Pages.

@AGENTS.md

## Konten: tulisan orisinal

- Cakupan topik mengikuti kurikulum Rust dasar yang umum, tetapi setiap penjelasan, skenario, dan contoh kode ditulis sendiri. Situs lain boleh dipakai sebagai referensi cakupan saja. Kalimat dan kode tetap harus buatan sendiri.
- Situs ini tidak mencantumkan sumber, kredit, atau link ke tutorial Rust lain. Ini keputusan pemilik proyek. Kalau sebuah materi hanya bisa ditulis dengan menyadur, tanyakan dulu ke pemilik proyek.
- Gaya bahasanya santai dan memakai sapaan "kamu". Istilah teknis tetap dalam bahasa Inggris. Isinya ringkas: satu bab sekitar 300–600 kata, belum termasuk kode.
- Santainya di tingkat tengah, seperti blog teknis yang ramah. Kata ringan boleh dipakai (nggak, udah, aja, cuma, pakai, bikin, kayak, biar, buat). Kata kerja tetap bentuk baku (meminjam, menyalin, dibebaskan), bukan bentuk ng-/ny- atau akhiran -in (minjem, nyalin, dibebasin). Hindari partikel sih/deh/dong/tuh/lho.

## Bab

- Satu bab = satu `.mdx` di `src/content/docs/<bagian>/`. Folder bagian otomatis menjadi grup sidebar (lihat `astro.config.mjs`). Urutan bab dalam grup diatur lewat `sidebar.order` di frontmatter.
- Pola bab: pembuka 1–2 kalimat, lalu `##` per konsep berisi penjelasan singkat, blok ```rust, dan blok ```text yang memuat output program persis. Jebakan umum ditulis dalam `<Aside>`. Bab ditutup dengan `## Ringkasan` berisi 3–5 poin.
- Konvensi blok kode, yang juga dipakai oleh `npm run check:rust`:
  - ```rust tanpa title: program utuh dengan `fn main`. Programnya harus compile, dan outputnya harus sama dengan blok ```text tepat di bawahnya.
  - ```rust title="error": contoh yang sengaja gagal compile. Potongan pesan error compiler ditaruh di blok ```text sesudahnya.
  - ```rust title="src/main.rs" (atau judul file lain): contoh multi-file, contoh yang memakai crate seperti `chrono`, atau contoh yang outputnya tidak deterministik. Skrip melewatinya, jadi verifikasi lewat proyek `cargo` sementara.
- Setelah menambah atau mengubah contoh kode, jalankan `npm run check:rust` sampai hasilnya `fail=0`. Satu warning `deprecated` di `attributes.mdx` memang disengaja.

## Link dan deploy

- Situs berjalan di bawah `base: '/learn-rust'`. Link internal di konten ditulis relatif terhadap URL halaman itu supaya tetap jalan dengan base path: dari `index.mdx` pakai `mulai/pengenalan/`, dari halaman bab pakai `../../memori/lifetime/`. Link absolut `/mulai/...` akan 404 di GitHub Pages.
- Nama repo GitHub harus `learn-rust`, sama dengan `base`. Kalau nama repo diganti, `base` juga harus diganti.
- Deploy otomatis lewat `.github/workflows/deploy.yml` setiap ada push ke `main`.
