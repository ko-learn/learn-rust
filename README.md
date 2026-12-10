# Learn Rust

Website belajar dasar pemrograman Rust dalam bahasa Indonesia: penjelasan singkat, contoh kode yang bisa langsung dijalankan, dan ringkasan di tiap bab.

Dibangun dengan [Astro](https://astro.build) + [Starlight](https://starlight.astro.build).

## Jalankan lokal

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di dist/
npm run preview
npm run check:rust  # compile & jalankan semua contoh kode Rust di materi
```

## Struktur konten

Materi ada di `src/content/docs/`, satu folder per bagian:

| Folder | Isi |
|---|---|
| `mulai/` | pengenalan, instalasi, hello world |
| `dasar/` | variabel, tipe data, operator, kondisi, perulangan, koleksi, function |
| `struktur-data/` | struct, enum, pattern matching, Option/Result |
| `memori/` | stack/heap, ownership, borrowing, lifetime, String vs &str |
| `abstraksi/` | trait, generics, closure, iterator |
| `organisasi-kode/` | module system, attributes |
| `praktis/` | error handling, tanggal & waktu, file & direktori |

Urutan bab di sidebar diatur lewat `sidebar.order` di frontmatter tiap file.

## Deploy ke GitHub Pages

1. Push repo ini ke GitHub dengan nama **`learn-rust`** (harus sama dengan `base` di `astro.config.mjs`).
2. Di repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Setiap push ke branch `main` akan menjalankan `.github/workflows/deploy.yml` dan situs tayang di `https://<username>.github.io/learn-rust/`.

Kalau nama repo diganti, ubah juga `base` di `astro.config.mjs`.
