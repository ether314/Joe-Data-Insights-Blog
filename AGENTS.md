<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Deploy policy

**Interactive main-repo edits:** publish with `npm run deploy:firebase` (local build + smoke + Firebase Hosting + live re-smoke). Live site: https://ether-data-insights-blog.web.app

**Parallel Docker-isolated conveyor (orchestrator + workers):** each worker edits its own git clone in `blog-worker-N` (never the main checkout, never `master`/`main`). Workers run local `npm run deploy` only — never Firebase / `deploy:hosting` / `deploy:firebase`. When a job is `ready`, the **orchestrator blesses** it: other workers pause, the job branch is merged into main, remaining clones sync (fetch/rebase), then workers resume. Hosting publish stays operator-gated unless re-enabled.

**Always smoke-test.** `npm run deploy` is local build + Playwright smoke. A passing `npm run build` alone is not enough; client-side viz bundles can fail at runtime (e.g. TDZ / init order bugs) while the build still succeeds.

## Blog post hero / thumbnail images

Every new or updated post gets a hero/thumbnail image built from the post's subject and one of its real figures. **Prefer a stock photo**; generate art only when no photo fits.

1. Find photos with `scripts/thumbs/stock.py` (WordPress Photo Directory, then Wikimedia Commons), look at the sheet, and record the one you use. Then put the hook and figure on it with `scripts/thumbs/compose.py`. See `scripts/thumbs/README.md`.
2. Pick a subject, not an event: no identifiable person, brand logo, or photo that could be read as showing the story's own event. Never hand-code an SVG placeholder or skip the image.
3. Save the finished 16:9 image to `public/images/thumbs/{slug}.jpg`.
4. Wire it in (`imageUrl`, or an override in `src/data/clickbait/`) and write an `imageAlt` that starts "Photo:" and describes the picture and its figure ("Illustration:" for generated art).
5. Record in `artifacts/backend-manifest.json`: `heroImage` and `heroImageUrl`.

Every post needs a PNG or JPG hero. Listing cards and articles serve small WebP copies of it, made by `scripts/make-image-variants.mjs` before each build (git-ignored, do not commit them).

## Content diversity (conveyor + interactive)

New articles must **not** be sequels of the live archive. Orchestrator claim (`scripts/claim-next-topics.mjs`) prefers unused novel topics (freshwater, subsea cables, trial geography, etc.) and will not mint `{theme}-update` / `concentration` / `geography` variants. Workers must treat each brief as standalone: do not read other posts' `content:` for ideas; 0–1 internal links; do not spawn subagents with the existing article base in context. Rule: `.cursor/rules/content-diversity.mdc`.

## Keep hosting costs down (compression)

Firebase Hosting bills for downloads and for stored releases, so every update ships compressed.

- `npm run build` ends with `scripts/compress-built-images.mjs`, which shrinks the images in `out/` and fails if any is over 600 KB. Do not skip or remove it, and do not upload an `out/` that did not come from a full build.
- Show images through the WebP variants (`PostImage`), never a full-size original. Logos and icons: export them at the size they are shown.
- If the size check fails, shrink the source image; do not raise the limit.
