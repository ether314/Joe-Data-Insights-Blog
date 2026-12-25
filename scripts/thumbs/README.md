# Thumbnails and headlines

Posts get a new headline and thumbnail without changing their slug or their entry in
`src/data/`. The overrides are in `src/data/clickbait/batch-*.json`:

```json
{ "<slug>": { "title": "...", "imageUrl": "/images/thumbs/<slug>.jpg", "imageAlt": "Illustration: ..." } }
```

`src/lib/posts.ts` lays them over the posts. `overrides.mjs` checks them (run by
`node scripts/check-built-site.mjs`) and rewrites hand-built articles in `public/blog/`.

## Making an image: stock photo first

```sh
# jobs.json: [{"name": "<slug>", "queries": ["gold coins", "coin stack"]}]
python3 -I scripts/thumbs/stock.py find jobs.json OUT       # look at OUT/<slug>.sheet.jpg
python3 -I scripts/thumbs/stock.py use OUT/<slug>/2.jpg <slug>   # records the source
python3 -I scripts/thumbs/compose.py thumbs.json OUT --sheet sheet.png   # "art": the photo
```

Both need Python with Pillow. `stock.py` searches Pexels first (free API key in
`PEXELS_API_KEY`, or added by the machine's proxy), then Wikimedia Commons for CC0 and public
domain photos. Without a Pexels key, shared cloud machines are often rate limited. Sources of
the photos in use are in `credits.json`. The fonts in `fonts/` are under the SIL Open Font
License (`fonts/LICENSES.txt`).

Look at every sheet and every finished thumbnail. Alt text starts "Photo:". Every hook,
headline and number must already be true in the post.

## Fallback: generated art

Only when no photo fits after trying other words. `art.py` makes text-free art from a small
local model. The copy here is for the record: the model is not in this repo, so it runs only
on a machine that has it.

```sh
"$BLOG_ART"/venv/bin/python -I "$BLOG_ART"/bin/art.py art-jobs.json OUT
```
