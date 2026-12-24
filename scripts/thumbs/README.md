# Thumbnails and headlines

Posts get a new headline and thumbnail without changing their slug or their entry in
`src/data/`. The overrides are in `src/data/clickbait/batch-*.json`:

```json
{ "<slug>": { "title": "...", "imageUrl": "/images/thumbs/<slug>.jpg", "imageAlt": "Illustration: ..." } }
```

`src/lib/posts.ts` lays them over the posts. `overrides.mjs` checks them (run by
`node scripts/check-built-site.mjs`) and rewrites hand-built articles in `public/blog/`.

## The two tools

`art.py` (text-free art from a small local model) and `compose.py` (hook, number and subline
on the art) are copies, kept for the record. They run from the machine that holds the model
and fonts (`/home/user/blog-art`), offline; this repo does not install or contain either.

```sh
/home/user/blog-art/venv/bin/python -I /home/user/blog-art/bin/art.py art-jobs.json OUT
/home/user/blog-art/venv/bin/python -I /home/user/blog-art/bin/compose.py thumbs.json OUT --sheet sheet.png
```

Their docstrings describe the input files. Look at every art sheet and every finished
thumbnail. Every hook, headline and number must already be true in the post.
