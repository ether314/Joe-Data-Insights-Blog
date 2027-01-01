import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const script = fileURLToPath(new URL("./compress-built-images.mjs", import.meta.url));
const run = (dir) => spawnSync(process.execPath, [script, "."], { cwd: dir, encoding: "utf8" });
const tempDir = (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "compress-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
};

test("shrinks a large image in place, keeping its name and format", async (t) => {
  const dir = tempDir(t);
  const [width, height] = [1600, 900];
  const pixels = Buffer.alloc(width * height * 3);
  for (let i = 0; i < pixels.length; i++) {
    const x = Math.floor(i / 3) % width;
    pixels[i] = ((x / width) * 240 + (crypto.randomInt(8))) | 0;
  }
  const file = path.join(dir, "hero.png");
  await sharp(pixels, { raw: { width, height, channels: 3 } }).png().toFile(file);
  const before = fs.statSync(file).size;

  const result = run(dir);

  assert.equal(result.status, 0, result.stderr);
  const after = await sharp(fs.readFileSync(file)).metadata();
  assert.equal(after.format, "png");
  assert.equal(after.width, 1536);
  assert.ok(fs.statSync(file).size < before / 2, `${before} -> ${fs.statSync(file).size}`);
});

test("fails the build when an image stays over the limit", async (t) => {
  const dir = tempDir(t);
  // Tall random noise: too big at every step.
  const [width, height] = [1200, 3000];
  await sharp(crypto.randomBytes(width * height * 3), { raw: { width, height, channels: 3 } })
    .jpeg({ quality: 95 })
    .toFile(path.join(dir, "noise.jpg"));

  const result = run(dir);

  assert.equal(result.status, 1);
  assert.match(result.stderr, /noise\.jpg/);
});
