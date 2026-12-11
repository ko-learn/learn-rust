# learn-rust

An Indonesian-language website for learning the fundamentals of Rust, built with Astro and Starlight as a portfolio project and deployed to GitHub Pages.

@AGENTS.md

## Language policy

- Repository documentation (README.md, CLAUDE.md, AGENTS.md) and commit messages are written in formal English.
- The lesson content in `src/content/docs/**/*.mdx` is written in Indonesian. Do not translate it.

## Content: original writing

- The topics follow a standard introductory Rust curriculum, but every explanation, scenario, and code example must be original. Other websites may be consulted only to determine topic coverage; all prose and code must be written from scratch.
- The site does not cite sources, give credit, or link to other Rust tutorials. This is a decision by the project owner. If a lesson could only be written by adapting existing material, consult the project owner first.
- The tone is casual and addresses the reader as "kamu". Technical terms remain in English. Lessons are concise: approximately 300–600 words per chapter, excluding code.
- The casual register is moderate, comparable to a friendly technical blog. Light colloquial words are acceptable (nggak, udah, aja, cuma, pakai, bikin, kayak, biar, buat). Verbs keep their standard forms (meminjam, menyalin, dibebaskan) rather than colloquial ng-/ny- prefixes or the -in suffix (minjem, nyalin, dibebasin). Avoid the particles sih, deh, dong, tuh, and lho.

## Chapters

- Each chapter is a single `.mdx` file in `src/content/docs/<section>/`. Each section folder automatically becomes a sidebar group (see `astro.config.mjs`). The order of chapters within a group is set by `sidebar.order` in the frontmatter.
- Chapter structure: an opening of one or two sentences, followed by one `##` heading per concept containing a short explanation, a ```rust block, and a ```text block with the exact program output. Common pitfalls go in an `<Aside>`. Each chapter ends with `## Ringkasan`, a summary of three to five points.
- Code block conventions, which `npm run check:rust` also relies on:
  - ```rust without a title: a complete program with `fn main`. It must compile, and its output must match the ```text block immediately below it.
  - ```rust title="error": an example that intentionally fails to compile. An excerpt of the compiler error goes in the ```text block that follows.
  - ```rust title="src/main.rs" (or another file name): multi-file examples, examples that use crates such as `chrono`, or examples with non-deterministic output. The script skips these, so verify them in a temporary `cargo` project.
- After adding or modifying a code example, run `npm run check:rust` until it reports `fail=0`. The single `deprecated` warning in `attributes.mdx` is intentional.

## Appearance

- The site uses the default Starlight theme. Do not add custom CSS, custom fonts, or Expressive Code theme overrides unless the project owner requests them.

## Links and deployment

- The site is served under `base: '/learn-rust'`. Internal links in the content must be relative to the current page URL so that they work with the base path: from `index.mdx`, use `mulai/pengenalan/`; from a chapter page, use `../../memori/lifetime/`. Absolute links such as `/mulai/...` return 404 on GitHub Pages.
- The GitHub repository must be named `learn-rust` to match `base`. If the repository is renamed, `base` must be updated accordingly.
- Every push to `main` triggers an automatic deployment through `.github/workflows/deploy.yml`.
