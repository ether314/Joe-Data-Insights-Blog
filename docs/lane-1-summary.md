# What merging `claude/zealous-rubin-538sq1` changes

Written 2026-12-24 by lane 1 (site code, speed, SEO). Update the same day: this was merged into
`master` (commit `d95d378`, after pull request #6). Nothing has been deployed; the live site was
last updated 2026-12-10. One later change, readable chart legend names, is still on the branch.

## Before you deploy anything from git

The live article `humanoid-robot-platforms-compared-2026` has no source in the repository, so a
deploy from git removes it. That is true of `master` today too. This branch keeps a backup in
`recovered/` (not published, not fact-checked). Restore the article, or decide to drop it, first.

## For visitors

- **Faster:** smaller card images (on a phone the home page's images go from 416 to 259 KB),
  less JavaScript on listing pages, fonts served from the site itself.
- **Accessibility:** "Skip to content" link, darker small labels, wide tables scroll with the
  keyboard, fixed heading order and dropdown labels.
- **New:** an RSS feed at `/feed.xml`.
- **Search and sharing:** each page names its own address, the sitemap has change dates, long
  article titles drop the site name, and shared links get a smaller preview image.
- **Fixes:** broken source links and tables in some articles, three damaged hero images, a
  related-article card that pointed to a withdrawn post.
- **Removed:** the public fact-check audit page.

## For the build and deploy

- Run `npm ci` after merging (Next.js 16.2.10 to 16.2.12, other security updates).
- Every build first makes small image copies. The first one remakes about 2,200 files (about 90
  seconds here).
- `npm run deploy` now also stops on broken internal links, bad redirects or missing preview images.
- New hosting headers: cache times for fonts, images and scripts, plus three security headers.
- 38 test scripts for posts or charts that no longer exist are deleted, with their
  `qa:gdp` and `qa:ai-data-centers` shortcuts. Git history has them.
- Also on the branch: the multi-agent workflow files (`lanes/`, `.claude/workflows/`) and social
  post drafts (`lanes/social/`, nothing has been posted).

## Risks

- Nothing has been tried on Firebase itself. The security headers were checked in its local
  emulator; redirects and cache times were not checked there.
- Fonts are cached for a year under fixed names. If you ever change a font file, rename it.
- Images are cached for a day, so visitors may see old copies that long.
- Cards now always show the hero image (all published posts have a PNG or JPG). The old
  chart-drawing fallback is gone.
- `npm audit` still lists 7 issues that need bigger upgrades (below).

## Check by eye after deploying

1. Home, the article list and one article, on a phone and a computer: fonts look right, card
   images are sharp.
2. The article `ai-voice-video-music-price-vs-quality-2026` (built by hand): charts and tables work.
3. Paste an article link into a social app: the preview image appears.
4. Ads and Google Analytics still work.
5. An old address that should redirect, such as one of a merged post, still does.

## Not done, your call

- Upgrade Next.js to 16.3 or newer (the remaining fixes there). Until then, do not let other
  machines connect to a Next.js server running on yours.
- Remove the unused `firebase` package (clears 4 of the 7 audit issues), upgrade `sharp`.
- The public repository holds `tmp-firebase-home/` (a tool cache) and about 1,300 agent logs that
  show a Windows user folder name. A pattern scan of current files found no logins; history was
  not scanned.
- `/ops/social-outreach` is visible to anyone with the address.

## How it was tested

The last full run used this branch with `master` at `30e3526` and pull request #6 at `6ae594d`:
build, link and redirect checks, homepage checks, all 196 chart pages, and a phone-width pass
over 205 pages. All passed.
