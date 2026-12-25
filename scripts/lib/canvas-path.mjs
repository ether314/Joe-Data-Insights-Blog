import os from "node:os";
import path from "node:path";

/** Where a Cursor canvas that a data extractor reads lives. Set CURSOR_CANVAS_DIR if yours are elsewhere. */
export function canvasPath(name) {
  const dir =
    process.env.CURSOR_CANVAS_DIR ||
    path.join(os.homedir(), ".cursor", "projects", "empty-window", "canvases");
  return path.join(dir, name);
}
