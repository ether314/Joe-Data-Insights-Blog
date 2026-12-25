#!/usr/bin/env node
/**
 * Write small WebP copies of the PNG/JPG heroes to public/images/variants/ (git-ignored).
 * Listing cards and article pages load these. Each image also gets a 1200 px JPEG for
 * link previews, because some apps skip preview images over about 600 KB.
 * Runs before `next build` and `next dev`; only missing or outdated copies are made.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

/** Must match the widths in src/components/PostImage.tsx. */
const WIDTHS = [480, 720, 960, 1200, 1536];
/** Must match shareImagePath in src/components/PostImage.tsx. */
const SHARE_WIDTH = 1200;
const source = path.join(process.cwd(), "public", "images");
const target = path.join(source, "variants");
fs.mkdirSync(target, { recursive: true });

// Heroes sit in public/images/, the newer thumbnails in public/images/thumbs/.
const originals = ["", "thumbs/"].flatMap((folder) => {
  const dir = path.join(source, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => /\.(png|jpe?g)$/i.test(name))
    .map((name) => folder + name);
});
fs.mkdirSync(path.join(target, "thumbs"), { recursive: true });

// Heroes have been corrupted on disk before (same size, wrong bytes), so check every one.
const damaged = originals.filter((name) => {
  const head = Buffer.alloc(4);
  const file = fs.openSync(path.join(source, name), "r");
  fs.readSync(file, head, 0, 4, 0);
  fs.closeSync(file);
  const png = head.toString("latin1") === "\x89PNG";
  return !png && !(head[0] === 0xff && head[1] === 0xd8);
});
if (damaged.length) {
  console.error("make-image-variants: not PNG or JPEG data (restore from git history):");
  for (const name of damaged) console.error(`  public/images/${name}`);
  process.exit(1);
}
// A change to this script (widths, quality) makes every copy stale, not just new heroes.
const scriptChanged = fs.statSync(fileURLToPath(import.meta.url)).mtimeMs;
const wanted = new Set();
const jobs = [];
for (const name of originals) {
  const from = path.join(source, name);
  const changed = Math.max(fs.statSync(from).mtimeMs, scriptChanged);
  const base = name.replace(/\.[^.]+$/, "");
  const copies = WIDTHS.map((width) => ({ file: `${base}-${width}.webp`, width }));
  copies.push({ file: `${base}-share.jpg`, width: SHARE_WIDTH });
  for (const { file, width } of copies) {
    wanted.add(file);
    const to = path.join(target, file);
    if (!fs.existsSync(to) || fs.statSync(to).mtimeMs < changed) jobs.push({ from, to, width });
  }
}
// Copies of heroes that no longer exist must not ship.
for (const entry of fs.readdirSync(target, { recursive: true })) {
  const file = entry.split(path.sep).join("/");
  if (!wanted.has(file) && fs.statSync(path.join(target, file)).isFile()) {
    fs.rmSync(path.join(target, file));
  }
}

let next = 0;
async function worker() {
  while (next < jobs.length) {
    const { from, to, width } = jobs[next++];
    const partial = `${to}.partial`;
    try {
      const image = sharp(from).resize({ width, withoutEnlargement: true });
      // JPEG has no transparency, so see-through areas get the site's dark navy.
      const encoded = to.endsWith(".jpg")
        ? image.flatten({ background: "#0f172a" }).jpeg({ quality: 82, mozjpeg: true })
        : image.webp({ quality: 75, effort: 6 });
      await encoded.toFile(partial);
    } catch (error) {
      throw new Error(`cannot read ${path.relative(process.cwd(), from)}: ${error.message}`);
    }
    fs.renameSync(partial, to);
  }
}
await Promise.all(Array.from({ length: os.availableParallelism() }, worker));
console.log(`make-image-variants: ${jobs.length} written, ${wanted.size - jobs.length} up to date`);
