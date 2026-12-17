# Thinking I.T. (`sandy98.github.io`)

Personal technical blog and project showcase for **Domingo Savoretti** (`@sandy98`), rebuilt with [Astro](https://astro.build/).

## Local development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Adding a new blog post

Create a Markdown file in `src/content/posts/<slug>.md` with frontmatter:

```markdown
---
title: "My Post Title"
subtitle: "Optional subtitle"
description: "Short summary shown on cards and in RSS/SEO metadata."
pubDate: 2026-12-20
category: "python"
tags: ["python", "web"]
docsUrl: "https://example.com"       # optional
docsLabel: "Read Docs"               # optional
repoUrl: "https://github.com/..."    # optional
---

Your post content in Markdown...
```

## Preserved legacy paths

The following existing static routes are preserved so external links from other repositories keep working:

- `/node-simple-router/`
- `/public/chess-board-test/`
- `/public/vue-chessboard/`
- `/public/regex/`
- `/public/code_snippets/`
- Legacy 2013 post URLs automatically redirect to `/posts/<slug>/`.

## Deployment

Pushes to `master` automatically build and deploy to GitHub Pages via `.github/workflows/deploy.yml` (set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**).
