#!/usr/bin/env node
/**
 * Compress the images in the built site before it is uploaded. Firebase Hosting bills for
 * stored releases and for downloads, and it only compresses text on its own.
 * Rewrites files in out/ in place (same name and format, so no URL changes); public/ is untouched.
 * images/variants/ is skipped: make-image-variants.mjs already encodes those from the originals.
 * The build fails if any image is still over LIMIT_KB.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

// Tried in order until an image is under the limit: the widest copy make-image-variants makes,
// then the link-preview width, then fewer colors (or lower quality) for very detailed art.
const STEPS = [{ width: 1536 }, { width: 1200 }, { width: 1200, hard: true }];
const MIN_BYTES = 40 * 1024; // smaller files are not worth another pass
const LIMIT_KB = 500;
const jpeg = (image, hard) => image.jpeg({ quality: hard ? 60 : 74, mozjpeg: true });
const ENCODERS = {
  ".png": (image, hard) =>
    image.png({ palette: true, compressionLevel: 9, ...(hard ? { colours: 128, quality: 60, dither: 0.5 } : { quality: 80 }) }),
  ".jpg": jpeg,
  ".jpeg": jpeg,
  ".webp": (image, hard) => image.webp({ quality: hard ? 60 : 72, effort: 6 }),
};
const RECIPE = "3"; // bump when the settings above change, so cached results are redone

const root = path.resolve(process.argv[2] ?? "out");
const cache = path.resolve("node_modules/.cache/compress-built-images");
fs.mkdirSync(cache, { recursive: true });

const images = fs
  .readdirSync(root, { recursive: true })
  .filter((name) => path.extname(name).toLowerCase() in ENCODERS)
  .map((name) => path.join(root, name));
const totalMB = () => images.reduce((sum, file) => sum + fs.statSync(file).size, 0) / 1048576;
const isVariant = (file) => path.relative(root, file).split(path.sep).join("/").startsWith("images/variants/");

async function compress(file) {
  if (isVariant(file) || fs.statSync(file).size < MIN_BYTES) return;
  const original = fs.readFileSync(file);
  const ext = path.extname(file).toLowerCase();
  const key = crypto.createHash("sha1").update(RECIPE + ext).update(original).digest("hex");
  const done = path.join(cache, key);
  if (fs.existsSync(`${done}.keep`)) return;
  if (!fs.existsSync(done)) {
    if (((await sharp(original).metadata()).pages ?? 1) > 1) return; // animated
    let smaller;
    for (const { width, hard } of STEPS) {
      const image = sharp(original).autoOrient().resize({ width, withoutEnlargement: true });
      smaller = await ENCODERS[ext](image, hard).toBuffer();
      if (smaller.length <= LIMIT_KB * 1024) break;
    }
    // Not worth a lossy pass for a few percent.
    if (smaller.length > original.length * 0.9) return fs.writeFileSync(`${done}.keep`, "");
    const partial = `${done}.${crypto.randomUUID()}.partial`;
    fs.writeFileSync(partial, smaller);
    fs.renameSync(partial, done);
  }
  fs.copyFileSync(done, file);
}

const before = totalMB();
let next = 0;
async function worker() {
  while (next < images.length) {
    const file = images[next++];
    try {
      await compress(file);
    } catch (error) {
      throw new Error(`cannot compress ${path.relative(process.cwd(), file)}: ${error.message}`);
    }
  }
}
await Promise.all(Array.from({ length: os.availableParallelism() }, worker));
console.log(`compress-built-images: ${images.length} images, ${before.toFixed(0)} MB -> ${totalMB().toFixed(0)} MB`);

const oversize = images.filter((file) => fs.statSync(file).size > LIMIT_KB * 1024);
if (oversize.length) {
  console.error(`compress-built-images: still over ${LIMIT_KB} KB; shrink the source in public/:`);
  for (const file of oversize) console.error(`  ${path.relative(root, file)}`);
  process.exit(1);
}
