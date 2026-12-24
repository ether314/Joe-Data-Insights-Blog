import fs from "node:fs";

/** Cloud containers preinstall Chromium here; it can be newer than the pinned Playwright expects. */
const SYSTEM_CHROMIUM = "/opt/pw-browsers/chromium";

/** PW_EXECUTABLE_PATH if set, else the container's Chromium, else Playwright's own (undefined). */
export const browserPath =
  process.env.PW_EXECUTABLE_PATH || (fs.existsSync(SYSTEM_CHROMIUM) ? SYSTEM_CHROMIUM : undefined);
