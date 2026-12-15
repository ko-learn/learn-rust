# Learn Rust

A website for learning the fundamentals of the Rust programming language in Indonesian. Each chapter provides a concise explanation, runnable code examples, and a summary.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

## Running locally

```bash
npm install
npm run dev         # http://localhost:4321/learn-rust/
npm run build       # output in dist/
npm run preview
npm run check:rust  # compiles and runs every Rust example in the lessons
```

## Content structure

The lessons are located in `src/content/docs/`, with one folder per section:

| Folder | Topics |
|---|---|
| `getting-started/` | Introduction, installation, Hello World |
| `basics/` | Variables, data types, operators, conditionals, loops, collections, functions |
| `data-structures/` | Structs, enums, pattern matching, Option and Result |
| `memory/` | Stack and heap, ownership, borrowing, lifetimes, String vs &str |
| `abstractions/` | Traits, generics, closures, iterators |
| `code-organization/` | Module system, attributes |
| `practical/` | Error handling, date and time, files and directories |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-rust`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<username>.github.io/learn-rust/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
