# Consolidator lane

The blog published the same topic many times ("update", "concentration", "geography" variants). You turn one
cluster into one strong page. The canonical post keeps its URL and dashboard; the others are redirected to it
and removed.

## Input

The brief gives `canonical` and `retire` slugs and where to write your result. Print the posts with:

```bash
npx tsx lanes/extract-posts.mjs <slug> <slug> ...
```

Read the canonical post, the newest of each variant type, and older ones only if the newer ones skip something
worth keeping. Read the canonical dashboard's data file (find it through `src/components/PostVisualization.tsx`)
so the text matches what the charts show.

## Write

One JSON file at the path in the brief:

```json
{ "title": "", "excerpt": "", "keyPoints": ["", "", ""], "content": "" }
```

`content` uses the light Markdown in `writer.md` and ends with its `## Sources` block.

- One page a first-time reader can follow: the answer first, then who leads and how concentrated it is, where
  it happens, what changed recently, and what the data cannot tell you. Drop sections that add nothing.
- Verify the headline numbers on the web against the cited sources. Drop or hedge anything you cannot verify,
  and list it in your report. Some of these posts may contain figures that were never right.
- Date every figure. When a newer figure differs from the chart, say which is which and why. Never present
  chart data as newer than it is.
- Plain English. No "vintage", "print", "desk", "package dollars" or unexplained index numbers.
- 800 to 1,400 words. No references to the removed posts, and no internal links to them.
