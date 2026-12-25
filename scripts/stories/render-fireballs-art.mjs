/**
 * Draws the text-free art for the fireball story's thumbnail from the committed data: a
 * globe with every located fireball that faces the viewer. The words go on with the
 * thumbnail compositor, using fireballs-thumb.json.
 *
 *   node --experimental-strip-types scripts/stories/render-fireballs-art.mjs OUT_DIR
 *   cp scripts/stories/fireballs-thumb.json OUT_DIR/
 *   compose.py OUT_DIR/fireballs-thumb.json public/images/thumbs
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { FIREBALLS } from "../../src/data/stories/fireballs.data.ts";
import { isLocated, largest, pointRadius } from "../../src/data/stories/fireballs.stats.ts";
import { LAND_PATH, MAP } from "../../src/data/stories/world-land.data.ts";

const out = process.argv[2];
if (!out) throw new Error("usage: render-fireballs-art.mjs OUT_DIR");

const WIDTH = 1600;
const HEIGHT = 900;
/** Globe: center and radius in pixels, and the place on Earth that faces the viewer. */
const CX = 1150;
const CY = 440;
const R = 405;
const LAT0 = 28;
const LON0 = 28;
const rad = Math.PI / 180;

// Land as a flat mask (10 pixels per degree), then looked up for every pixel of the globe.
const DEG = 10;
const mask = await sharp(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${360 * DEG}" height="${180 * DEG}"><rect width="100%" height="100%" fill="#000"/><path d="${LAND_PATH}" transform="scale(${DEG}) translate(0 ${90 - MAP.north})" fill="#fff"/></svg>`,
  ),
  { limitInputPixels: false },
)
  .extractChannel(0)
  .raw()
  .toBuffer();

const isLand = (lat, lon) => {
  const x = Math.min(360 * DEG - 1, Math.floor(((((lon - MAP.west) % 360) + 360) % 360) * DEG));
  const y = Math.min(180 * DEG - 1, Math.max(0, Math.floor((90 - lat) * DEG)));
  return mask[y * 360 * DEG + x] > 127;
};

const sin0 = Math.sin(LAT0 * rad);
const cos0 = Math.cos(LAT0 * rad);
const pixels = Buffer.alloc(WIDTH * HEIGHT * 3);
let seed = 7;
const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

for (let py = 0; py < HEIGHT; py++) {
  for (let px = 0; px < WIDTH; px++) {
    const x = (px - CX) / R;
    const y = (CY - py) / R;
    const d = Math.hypot(x, y);
    let color = [6, 5, 14];
    if (d <= 1) {
      // Inverse orthographic projection: screen point back to latitude and longitude.
      const z = Math.sqrt(1 - d * d);
      const lat = Math.asin(Math.max(-1, Math.min(1, z * sin0 + y * cos0))) / rad;
      const lon = LON0 + Math.atan2(x, z * cos0 - y * sin0) / rad;
      const base = isLand(lat, lon) ? [66, 58, 112] : [18, 22, 56];
      const light = 0.45 + 0.75 * Math.max(0, -0.35 * x + 0.4 * y + 0.85 * z);
      const rim = d ** 8;
      color = [base[0] * light + 120 * rim, base[1] * light + 55 * rim, base[2] * light + 40 * rim];
    } else {
      const halo = Math.exp(-(d - 1) * 16);
      color = [6 + 150 * halo, 5 + 62 * halo, 14 + 45 * halo];
    }
    pixels.set(color.map((c) => Math.min(255, Math.round(c))), (py * WIDTH + px) * 3);
  }
}

function project(lat, lon) {
  const dl = (lon - LON0) * rad;
  const la = lat * rad;
  if (sin0 * Math.sin(la) + cos0 * Math.cos(la) * Math.cos(dl) <= 0.05) return null;
  return {
    x: CX + R * Math.cos(la) * Math.sin(dl),
    y: CY - R * (cos0 * Math.sin(la) - sin0 * Math.cos(la) * Math.cos(dl)),
  };
}

const [biggest] = largest(FIREBALLS, 1);
const stars = Array.from({ length: 320 }, () => {
  const x = random() * WIDTH;
  const y = random() * HEIGHT;
  const r = 0.6 + random() * 1.4;
  return Math.hypot(x - CX, y - CY) < R + 20 ? "" : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" fill-opacity="${(0.25 + random() * 0.6).toFixed(2)}"/>`;
}).join("");

const points = largest(FIREBALLS.filter(isLocated), FIREBALLS.length)
  .filter((f) => f !== biggest)
  .map((f) => {
    const at = project(f[1], f[2]);
    if (!at) return "";
    const r = pointRadius(f[3]) * 2.2;
    return `<circle cx="${at.x.toFixed(1)}" cy="${at.y.toFixed(1)}" r="${(r * 2.6).toFixed(1)}" fill="url(#glow)"/>` +
      `<circle cx="${at.x.toFixed(1)}" cy="${at.y.toFixed(1)}" r="${r.toFixed(1)}" fill="#ffc53d"/>`;
  })
  .join("");

const flare = project(biggest[1], biggest[2]);
if (!flare) throw new Error("the biggest fireball is on the far side of the globe");
const ray = (angle, length, width) => {
  const [c, s] = [Math.cos(angle * rad), Math.sin(angle * rad)];
  return `<path d="M${flare.x - s * width} ${flare.y + c * width}L${flare.x + c * length} ${flare.y + s * length}L${flare.x + s * width} ${flare.y - c * width}Z" fill="#fff1c2" fill-opacity="0.9"/>`;
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
<defs>
<radialGradient id="glow"><stop offset="0" stop-color="#ff9a1f" stop-opacity="0.55"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
<radialGradient id="flare"><stop offset="0" stop-color="#ffffff"/><stop offset="0.18" stop-color="#ffe08a"/><stop offset="0.45" stop-color="#ff5a2a" stop-opacity="0.75"/><stop offset="1" stop-color="#ff1f4b" stop-opacity="0"/></radialGradient>
</defs>
${stars}
${points}
<circle cx="${flare.x}" cy="${flare.y}" r="190" fill="url(#flare)"/>
${[0, 90, 180, 270].map((a) => ray(a - 18, 300, 9)).join("")}
${[45, 135, 225, 315].map((a) => ray(a - 18, 140, 6)).join("")}
<circle cx="${flare.x}" cy="${flare.y}" r="34" fill="#ffffff"/>
</svg>`;

fs.mkdirSync(out, { recursive: true });
const file = path.join(out, "fireballs-art.png");
await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 3 } })
  .composite([{ input: Buffer.from(svg) }])
  .png()
  .toFile(file);
console.log(`wrote ${file}`);
