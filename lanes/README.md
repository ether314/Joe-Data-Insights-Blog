# Lanes

Three Claude sessions work on the blog at once. The owner chose this split on 2026-12-23.

| Lane | Job | Ships by |
| --- | --- | --- |
| 1 | Site code, speed, SEO | pushes `claude/zealous-rubin-538sq1`; the owner merges |
| 2 | New posts (see `docs/lanes/lane-2.md` on its branch) | pull requests into `master` |
| 3 | Fact-check and clean up old posts, including merging duplicates | merges to `master` |

All three share one usage limit, so each runs light: one step at a time, few or no extra agents.

## Rules for every lane

- Before editing a file another lane owns, tell that lane. Keep edits to shared files small.
- A number is published only if a script fetched it from a primary source or a checker verified it.
- `src/data/posts.ts` mixes CRLF and LF line endings: edit it byte-preserving.
- Every post needs a PNG or JPG hero. The build makes the small WebP copies; do not commit them.
- Nothing deploys from a cloud session.

## Publishing (owner)

The live site has had changes this repository does not. **Merge branches into your up-to-date `master` and
push that first; do not deploy a branch by itself**, or those changes disappear from the live site.

```bash
git fetch origin claude/zealous-rubin-538sq1
```

```bash
git merge origin/claude/zealous-rubin-538sq1
```

```bash
npm install
```

```bash
npm run deploy:firebase
```

## Tools in this folder

Built before the split; any lane may use them.

| File | What it does |
| --- | --- |
| `retire-posts.mjs` | Merges sequel posts into one page, removes their files and adds 301 redirects. `--dry-run` first |
| `register-post.mjs` | Adds a one-file post from `src/content/posts/` (needs `lanes/manifests/<slug>.json`) |
| `render-hero.mjs` | Renders an HTML file to a 1600×900 hero PNG |
| `shoot.mjs` | Desktop and phone screenshots of a page, with overflow and console errors |
| `extract-posts.mjs` | Prints posts as JSON (`npx tsx lanes/extract-posts.mjs <slug>...`) |
| `prompts/`, `.claude/workflows/lane-cycle.js` | Writer, checker, merger and social-draft agents |

In the cloud container, browser scripts need `PW_EXECUTABLE_PATH=/opt/pw-browsers/chromium`.
