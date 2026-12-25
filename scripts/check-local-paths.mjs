#!/usr/bin/env node
/**
 * Fails when a tracked file holds a path into someone's home folder. This repository is public,
 * and such a path names the account of whoever ran a script or an agent.
 *
 *   npm run check:paths        (CI runs it on every pull request)
 *
 * It prints the file and line, never the path itself: CI logs are public too.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Stand-ins for "whoever you are", and the accounts that stock container and CI images use.
const NOT_PEOPLE = new Set(["username", "yourname", "you", "public", "default", "node", "pwuser", "runner"]);

// Either slash, doubled as in JSON, or URL-encoded.
const SEP = String.raw`(?:[\\/]|%5[Cc]|%2[Ff])+`;
const NAME = String.raw`([A-Za-z0-9_][A-Za-z0-9._-]*)`;

const PATTERNS = [
  // C:\Users\<name>
  new RegExp(String.raw`(?<![A-Za-z0-9])[A-Za-z](?::|%3[Aa])${SEP}[Uu]sers${SEP}${NAME}`, "g"),
  // The same folder flattened into a workspace or file name: c__Users_<name>_, C--Users-<name>-, C-Users-<name>-
  /(?<![A-Za-z0-9])[A-Za-z](?:__|--?)Users[_-]([A-Za-z0-9]+)/g,
  // /Users/<name>, /home/<name>, /c/Users/<name>, but not the same words inside a web address
  new RegExp(String.raw`(?<![A-Za-z0-9._~%/-])(?:file://)?(?:(?:/mnt)?/[a-z])?/(?:Users|home)/${NAME}`, "g"),
];

// A sentence's closing period is not part of the name.
const accountName = (match) => match.replace(/\.+$/, "").toLowerCase();

/** The 1-based numbers of the lines of `text` that hold a personal path. */
export function personalPathLines(text) {
  if (!/users|home/i.test(text)) return [];
  const isPersonal = (line) =>
    PATTERNS.some((re) => [...line.matchAll(re)].some((m) => !NOT_PEOPLE.has(accountName(m[1]))));
  return text.split("\n").flatMap((line, i) => (isPersonal(line) ? [i + 1] : []));
}

function readText(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false });
  if (!stat) return ""; // deleted in the working tree, not yet staged
  if (stat.isSymbolicLink()) return fs.readlinkSync(file);
  if (!stat.isFile()) return ""; // a submodule
  const bytes = fs.readFileSync(file);
  // Windows PowerShell writes UTF-16 by default, which a plain text search takes for binary.
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return bytes.toString("utf16le");
  return bytes.subarray(0, 8000).includes(0) ? "" : bytes.toString("utf8");
}

/** `file:line` for each personal path in the files git tracks under `root` (and in their names). */
export function findPersonalPaths(root) {
  const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
    .split("\0")
    .filter(Boolean);
  return files.flatMap((file) => [
    ...(personalPathLines(file).length ? [file] : []),
    ...personalPathLines(readText(path.join(root, file))).map((line) => `${file}:${line}`),
  ]);
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && fs.realpathSync(process.argv[1]) === self) {
  const hits = findPersonalPaths(process.argv[2] || path.join(path.dirname(self), ".."));
  if (hits.length) {
    console.error(`check-local-paths: ${hits.length} tracked line(s) hold a path into a personal folder:`);
    for (const hit of hits.slice(0, 50)) console.error(`  ${hit}`);
    if (hits.length > 50) console.error(`  ...and ${hits.length - 50} more`);
    console.error("Use a path relative to the repo, os.homedir() or an environment variable instead.");
    process.exit(1);
  }
  console.log("check-local-paths: no personal paths in tracked files.");
}
