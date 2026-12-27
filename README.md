# [Hoàng’s notebook](https://hollanddm.github.io/)

Add a Markdown file in `src/posts/`. The filename becomes its URL. For
example, `src/posts/my-first-parser.md` starts with:

```markdown
---
title: My first parser
date: 2026-12-27
description: What broke when I added parentheses.
---

The first version fit on a napkin.
```

Use Node.js 24 and run `npm ci`, then `npm run dev` for a local preview.
`npm run build` generates the site and RSS feed in `dist/`.

GitHub Actions publishes every push to `main`. All Markdown in `src/posts/`
goes live immediately, regardless of date. Keep private drafts outside this
public repository.
