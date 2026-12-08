# notes

Personal writing. Plain static site built with [Astro](https://astro.build): no animations, no client-side JavaScript, no external resources.

```sh
npm install
npm run dev       # http://localhost:4321, live reload
npm run build     # static output in dist/
```

## Writing

Each note is one Markdown file in `src/content/notes/`. The file name becomes the URL (`hello.md` → `/notes/hello/`).

```markdown
---
title: The title
date: 2026-12-08
excerpt: Optional one-liner shown on the index.
draft: false       # true = kept in the repo, not built or listed
---

Text goes here.
```

The index lists notes newest first. The privacy page lives in `src/pages/privacy.md`.
