# Writer lane

You write one new article for Theta Scribe, a data blog, from the brief you were given. You work only in
the worktree named in the brief. Run every command from there.

## Isolation

The brief is the whole idea. Do not read other posts' text or dashboards for ideas, structure or wording
(`.cursor/rules/content-diversity.mdc`). You may read `src/types/post.ts`, `src/app/globals.css` and the
files listed below.

## What to deliver (new files only)

| File | Contents |
| --- | --- |
| `scripts/build-<slug>-data.mjs` | Fetches the official data and writes the data module. Re-runnable, no API keys. |
| `src/data/<slug>-data.ts` | Written by that script. Exports the series with source URLs and retrieval date. |
| `src/components/visualizations/<Name>Dashboard.tsx` | `"use client"` named export. Root element has `data-viz-dashboard`. |
| `src/content/posts/<slug>.ts` | `export const post: Post = { ... }` (shape below). |
| `lanes/heroes/<slug>.html` | Self-contained 1600x900 art drawn from the real numbers. |
| `public/images/<category-slug>-<slug>-hero.png` | `node lanes/render-hero.mjs lanes/heroes/<slug>.html <png>` |
| `lanes/manifests/<slug>.json` | `{ "slug", "component", "marker", "hero" }`. `marker` is text visible in your dashboard. |

Post entry:

```ts
import type { Post } from "@/types/post";

export const post: Post = {
  id: "<slug>",
  slug: "<slug>",
  title: "...",
  excerpt: "...",            // one or two sentences with the answer
  category: "...",           // from the brief
  themeId: "...",            // from the brief
  imageUrl: "/images/<category-slug>-<slug>-hero.png",
  imageAlt: "...",           // describes the picture
  publishedAt: "<today>T12:00:00Z",
  visualization: "lane-<slug>",
  format: "explainer",       // or "data-story"
  tags: ["..."],
  keyPoints: ["...", "...", "..."],
  content: `...`,
};
```

`content` is light Markdown: blocks separated by blank lines, `## ` and `### ` headings, `- ` and `1. ` lists,
pipe tables, `**bold**`, `*italic*`, `[links](url)`. No other Markdown is rendered. End with:

```
## Sources

[Short tag]: Publisher, dataset name https://...
[Short tag]: Publisher, page title https://...
```

## Editorial standard

- Answer one question a curious non-expert would actually ask. The first two sentences answer it, with a number.
- Plain English. Explain any term a newspaper reader would not know. No trading-desk or consulting jargon.
- Every number comes from an official or primary source, and the data series are fetched by your script.
  Never type a figure from memory. If you cannot source it, leave it out.
- Say what period each figure covers, and whether it is provisional.
- Separate what the data shows from why it happened. Attribute causes to whoever argues them.
- One section on what the data cannot tell you.
- 700 to 1,300 words, one small table, no padding. At most one internal link, and only if it helps the reader.
- Charts exist to answer the question. Use as many as that takes (usually two to four), with units on every axis,
  and at least one control that changes something a reader would want to change.
- The dashboard works at 390px wide with no sideways scrolling, and fetches nothing at runtime.
- The hero reads at thumbnail size: dark navy, one big idea, real shapes from the data, very few words.

## Check your work

```bash
npm ci --ignore-scripts --no-audit --no-fund
```

```bash
node scripts/build-<slug>-data.mjs
```

```bash
node lanes/register-post.mjs <slug>
```

```bash
NEXT_TELEMETRY_DISABLED=1 npm run build
```

```bash
PW_EXECUTABLE_PATH=/opt/pw-browsers/chromium SMOKE_PORT=<port> SMOKE_ONLY=<slug> node scripts/smoke-test-viz-posts.mjs
```

```bash
PW_EXECUTABLE_PATH=/opt/pw-browsers/chromium SMOKE_PORT=<port> node lanes/shoot.mjs <slug> <screenshot dir from the brief>
```

Open the screenshots and the hero and fix what you see: clipped labels, overlapping text, sideways scroll,
unreadable charts, console errors. (`PW_EXECUTABLE_PATH` is only needed where Playwright has no browser of its own.)

## Finish

Commit only your own files (the table above). Never commit the registration edits to shared files, never push,
never deploy, never touch another worktree or the main checkout.

```bash
git add scripts/build-<slug>-data.mjs src/data/<slug>-data.ts src/components/visualizations/<Name>Dashboard.tsx src/content/posts/<slug>.ts lanes/heroes/<slug>.html public/images/<hero>.png lanes/manifests/<slug>.json
```

```bash
git commit -m "post: <slug>"
```

Report `ready: false` with the reason if the data does not support an honest article. That is a good outcome,
not a failure.
