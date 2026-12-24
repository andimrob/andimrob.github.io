# andimrob.github.io

[![Deploy to GitHub Pages](https://github.com/andimrob/andimrob.github.io/actions/workflows/main.yml/badge.svg)](https://github.com/andimrob/andimrob.github.io/actions/workflows/main.yml)

The source of [robertblakey.com](https://robertblakey.com): a portfolio and a
blog, built with React, TypeScript, Tailwind CSS and Vite.

## Layout

This is a pnpm workspace with three packages:

| Package                                    | Serves   | Contents                                                 |
| ------------------------------------------ | -------- | -------------------------------------------------------- |
| [`packages/portfolio`](packages/portfolio) | `/`      | The home page                                            |
| [`packages/blog`](packages/blog)           | `/blog/` | The blog                                                 |
| [`packages/shared`](packages/shared)       | —        | Design tokens, base styles and components both pages use |

`pnpm build` builds each page into its own `dist/`, then
[`scripts/assemble.mjs`](scripts/assemble.mjs) merges them into one site in
`public/`. One workflow deploys `public/` to GitHub Pages.

## Writing a post

Add a Markdown file to [`packages/blog/posts`](packages/blog/posts). The file
name is the address: `my-post.md` is served at `/blog/my-post/`.

```markdown
---
title: My post
summary: One or two sentences for the list and the search snippet.
date: 2026-12-23
---

The post, in Markdown.
```

`date` is optional (`YYYY-MM-DD`); posts without one sort last. Add
`sample: true` to mark a placeholder. The build prerenders every post to its
own HTML file, and the home page lists the three newest.

## Prerequisites

- Node.js 22+
- pnpm (the version is pinned in `package.json`; `corepack enable` picks it up)

## Commands

| Command             | Does                                                          |
| ------------------- | ------------------------------------------------------------- |
| `pnpm install`      | Installs every package                                        |
| `pnpm dev`          | Runs both pages; open http://localhost:5173 (`/blog` proxies) |
| `pnpm build`        | Builds the whole site into `public/`                          |
| `pnpm preview`      | Serves `public/` locally                                      |
| `pnpm test`         | Runs every package's tests                                    |
| `pnpm lint`         | ESLint                                                        |
| `pnpm format:check` | Prettier                                                      |
| `pnpm typecheck`    | TypeScript, per package                                       |

## Deployment

Pushes to `main` build and deploy to GitHub Pages through
[`.github/workflows/main.yml`](.github/workflows/main.yml). Pull requests run
the same checks and build without deploying.
