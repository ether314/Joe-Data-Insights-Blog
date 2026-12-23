/**
 * Preload for cloud containers where the installed Chromium is newer than the
 * repo's pinned Playwright. Does nothing when that binary is absent (e.g. on
 * Windows), so it is safe to leave in the command line anywhere.
 *
 *   node --import ./scripts/lane2/use-system-chromium.mjs scripts/smoke-test-viz-posts.mjs
 */
import fs from "node:fs";
import { createRequire } from "node:module";

const SYSTEM_CHROMIUM = process.env.CHROMIUM_PATH || "/opt/pw-browsers/chromium";

if (fs.existsSync(SYSTEM_CHROMIUM)) {
  const require = createRequire(new URL("../../package.json", import.meta.url));
  const { chromium } = require("playwright");
  const launch = chromium.launch.bind(chromium);
  chromium.launch = (options = {}) => launch({ executablePath: SYSTEM_CHROMIUM, ...options });
}
