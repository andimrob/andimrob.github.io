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

## Setup

With [mise](https://mise.jdx.dev/getting-started.html) installed, run this in
the repository:

```sh
mise bootstrap
```

It trusts this repository's mise config, then installs Node.js, pnpm and every
package. Rerun it whenever something is missing. In a script or a cloud session,
use `mise bootstrap --yes`.

CI reads the same two versions: Node.js from [`.node-version`](.node-version),
and pnpm from `packageManager` in [`package.json`](package.json).

Package releases less than 24 hours old are refused, against supply chain
attacks, even when they are already in the lockfile. mise skips tool releases
that new too. After a change to the dependencies, for example when you pull,
rerun `mise bootstrap` or `pnpm install`: the other pnpm commands stop with an
error until you do.

The commands below need mise activated in your shell. Without that, put
`mise exec --` in front of them.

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
