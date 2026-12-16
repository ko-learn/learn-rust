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
| `getting-started/` | Introduction to Rust, Installation and Editor, Hello World, Cargo, and Comments |
| `basics/` | Variables, Constants, and Shadowing, Basic Data Types, Operators, if, else, and Block Expressions, Loops, Arrays, Slices, Tuples, and Vectors, Functions, Slices |
| `data-structures/` | Structs, Associated Functions, and Methods, Enums and Pattern Matching, Option, Result, and the ? Operator |
| `memory/` | Stack, Heap, Pointers, and References, Ownership and Borrowing, Lifetimes, String vs &str |
| `abstractions/` | Traits, Generics, Closures and the Fn, FnMut, FnOnce Traits, Iterators, Box and Rc |
| `code-organization/` | The Module System, Attributes |
| `practical/` | Error Handling, Dates and Time, Files, Paths, and Directories |

The order of chapters in the sidebar is controlled by `sidebar.order` in each file's frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub under the name **`learn-rust`**. The name must match `base` in `astro.config.mjs`.
2. In the repository settings, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Every push to the `main` branch runs `.github/workflows/deploy.yml`, and the site is published at `https://<username>.github.io/learn-rust/`.

If the repository is renamed, update `base` in `astro.config.mjs` accordingly.
