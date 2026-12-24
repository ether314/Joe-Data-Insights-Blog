# Lane 1 handoff (site code, speed, SEO)

Lane 1 closed on 2026-12-24. **Nothing has been deployed**: the live site was last updated
2026-12-10.

## Not yet on `master`

On branch `claude/zealous-rubin-538sq1`, with `master` at `ecc100b` merged in. No conflicts; the
full `npm run deploy` check passed (206 chart pages) and lint has 0 errors, 17 warnings.

- **On the site:** readable chart legend names; on the humanoid robot article, darker class
  labels, keyboard access to tables, a shorter search description and no repeated takeaways box.
- **Testing:** chart tests run in up to four tabs and work in cloud sessions; the chart and
  homepage checks no longer load the live AdSense and Analytics. The older per-post `qa-*.mjs`
  scripts still do, but nothing runs them automatically.
- **Code:** lint errors fixed, unused code removed, `artifacts/` skipped by lint.

## To publish

Merge the branch first, then on a computer signed in to Firebase:

    git fetch origin && git checkout master && git pull && git merge origin/claude/zealous-rubin-538sq1 && git push
    npm ci && npm run deploy:firebase

Check by eye afterwards:

1. Home, the article list and one article, on a phone and a computer: fonts and card images.
2. Article `ai-voice-video-music-price-vs-quality-2026` (built by hand): charts and tables.
3. Paste an article link into a social app: the preview image appears.
4. Ads and Google Analytics still work.
5. An old address that should redirect still does.

The redirects and cache times have not been tried on Firebase itself. Fonts are cached for a year
under fixed names, so rename a font file if you change it.

## Open decisions

- Keep or withdraw the posts that rest on copies or mirrors of sources: listed in
  `docs/lane3-refused-source-posts.md` on branch `claude/nice-bell-7panzp`.
- Another session has a different version of the humanoid robot article; this branch edits the
  current one.

## Not done

- Upgrade Next.js to 16.3 or newer. Until then, do not let other machines connect to a Next.js
  server running on yours.
- Remove the unused `firebase` package and upgrade `sharp` (`npm audit` findings).
- The public repository holds `tmp-firebase-home/` (a tool cache) and agent logs that show a
  Windows user folder name.
- `/ops/social-outreach` is visible to anyone with the address.
- Social post drafts are in `lanes/social/`; nothing has been posted.
