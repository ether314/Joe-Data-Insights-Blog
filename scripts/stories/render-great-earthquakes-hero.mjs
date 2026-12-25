/**
 * Draws the earthquake story's hero image from the committed data.
 *
 *   node scripts/stories/render-great-earthquakes-hero.mjs
 */
import path from "node:path";
import sharp from "sharp";
import { QUAKES } from "../../src/data/stories/great-earthquakes.data.ts";
import { GREAT, yearOf } from "../../src/data/stories/great-earthquakes.stats.ts";
import { LAND_PATH, MAP } from "../../src/data/stories/world-land.data.ts";
import { REPO_ROOT } from "./lib.mjs";

const WIDTH = 1600;
const HEIGHT = 900;
const SCALE = WIDTH / MAP.width;
const TOP = 215;

const points = [...QUAKES]
  .sort((a, b) => a[4] - b[4])
  .map((q) => {
    const x = (((((q[2] - MAP.west) % 360) + 360) % 360) * SCALE).toFixed(1);
    const y = ((MAP.north - q[1]) * SCALE + TOP).toFixed(1);
    const r = 2 + (q[4] - 7) ** 1.5 * 5;
    const great = q[4] >= GREAT;
    return `<circle cx="${x}" cy="${y}" r="${(r * 3).toFixed(1)}" fill="url(#${great ? "great" : "major"})"/>` +
      `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="${great ? "#a78bfa" : "#22d3ee"}" fill-opacity="0.85"/>`;
  })
  .join("");

const glow = (id, color) =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="0.32"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
<defs>${glow("major", "#22d3ee")}${glow("great", "#a78bfa")}</defs>
<rect width="${WIDTH}" height="${HEIGHT}" fill="#070d1f"/>
<path d="${LAND_PATH}" transform="translate(0 ${TOP}) scale(${SCALE})" fill="#14254a" stroke="#35588f" stroke-width="${(1 / SCALE).toFixed(3)}"/>
${points}
<g font-family="DejaVu Serif, serif" font-weight="bold" fill="#ffffff">
<text x="60" y="100" font-size="62">Every major earthquake since 1900</text>
</g>
<g font-family="DejaVu Sans, sans-serif" font-size="30">
<text x="60" y="155" fill="#cbd5e1">${QUAKES.length.toLocaleString("en-US")} quakes of magnitude 7 and up, 1900 to ${yearOf(QUAKES[QUAKES.length - 1])}</text>
<circle cx="72" cy="${HEIGHT - 45}" r="9" fill="#22d3ee"/><text x="92" y="${HEIGHT - 35}" fill="#cbd5e1">7 to 7.9</text>
<circle cx="260" cy="${HEIGHT - 45}" r="14" fill="#a78bfa"/><text x="286" y="${HEIGHT - 35}" fill="#cbd5e1">8 and up</text>
<text x="${WIDTH - 60}" y="${HEIGHT - 35}" text-anchor="end" fill="#94a3b8" font-size="24">Source: USGS earthquake catalog</text>
</g>
</svg>`;

const file = path.join(REPO_ROOT, "public/images/global-systems-major-earthquakes-since-1900-hero.png");
await sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toFile(file);
console.log(`wrote ${path.relative(REPO_ROOT, file)}`);
