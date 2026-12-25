import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// The source image is a one-off file outside the repo: name it on the command line.
const input = process.argv[2] || process.env.THETA_LOGO_SOURCE;
if (!input) {
  console.error("Usage: node scripts/crop-theta-logo.mjs <source.png> (or set THETA_LOGO_SOURCE)");
  process.exit(1);
}
const output = path.resolve(__dirname, "../public/images/theta-scribe-logo.png");

const meta = await sharp(input).metadata();
const { width, height } = meta;
console.log("Source:", width, "x", height);

// Crop tightly to the central theta + quill only.
const left = Math.round(width * 0.335);
const top = Math.round(height * 0.19);
const cropWidth = Math.round(width * 0.33);
const cropHeight = Math.round(height * 0.31);

await sharp(input)
  .extract({ left, top, width: cropWidth, height: cropHeight })
  .resize(512, 512, { fit: "contain", background: { r: 10, g: 18, b: 32, alpha: 1 } })
  .png()
  .toFile(output);

console.log("Wrote:", output);
