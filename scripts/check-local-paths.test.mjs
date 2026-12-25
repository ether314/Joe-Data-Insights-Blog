/**
 * node --test scripts/check-local-paths.test.mjs
 *
 * Sample paths are assembled from pieces so that this file passes the check it tests.
 */
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { personalPathLines } from "./check-local-paths.mjs";

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const USERS = "Us" + "ers";
const HOME = "ho" + "me";

function tempDir(t) {
  const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "local-paths-")));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function write(dir, file, content) {
  fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
  fs.writeFileSync(path.join(dir, file), content);
}

test("flags the ways a personal home folder gets written", () => {
  const leaks = [
    `C:\\${USERS}\\alice\\project`,
    `c:/${USERS.toLowerCase()}/alice`,
    `{"cwd":"C:\\\\${USERS}\\\\alice\\\\project"}`,
    `file:///C%3A%5C${USERS}%5Calice%5Cnotes.txt`,
    `assets/c__${USERS}_alice_AppData_Roaming.png`,
    `projects/C--${USERS}-alice-project`,
    `cd /${USERS}/alice/project`,
    `log="/${HOME}/alice/run.log"`,
    `file:///${HOME}/alice/run.log`,
    `/c/${USERS}/alice/project`,
    `/mnt/c/${USERS}/alice/project`,
    `C-${USERS}-alice-AppData`,
    `projects/c-${USERS}-alice-Documents-blog`,
    `"cwd": "/${USERS}/alice"`,
    `HOME=/${HOME}/alice`,
    `cd /c/${USERS}/alice`,
    `/mnt/c/${USERS}/alice`,
    `The files are in /${HOME}/alice.`,
  ];
  for (const leak of leaks) assert.deepEqual(personalPathLines(`first\n${leak}`), [2], leak);
});

test("leaves placeholders, image accounts and web addresses alone", () => {
  const fine = [
    `C:\\${USERS}\\<name>\\project`,
    `C:\\${USERS}\\USERNAME\\project`,
    `C:\\${USERS}\\%USERNAME%\\project`,
    `WORKDIR /${HOME}/node/app`,
    `The image works in /${HOME}/node.`,
    `https://example.org/${HOME}/2026/report`,
    `https://api.example.org/${USERS.toLowerCase()}/alice/repos`,
    `href="/${HOME}"`,
    "path.join(os.homedir(), '.cursor')",
  ];
  for (const line of fine) assert.deepEqual(personalPathLines(line), [], line);
});

test("the command checks tracked files only and never prints the path", (t) => {
  const dir = tempDir(t);
  const run = () => spawnSync(process.execPath, [path.join(repo, "scripts/check-local-paths.mjs"), dir], { encoding: "utf8" });
  execFileSync("git", ["init", "-q"], { cwd: dir });
  write(dir, ".gitignore", "local/\n");
  write(dir, "local/untracked.log", `C:\\${USERS}\\alice\n`);
  write(dir, "clean.txt", "nothing here\n");
  execFileSync("git", ["add", "-A"], { cwd: dir });
  assert.equal(run().status, 0, run().stderr);

  write(dir, "notes.txt", `ok\nC:/${USERS}/alice/x\n`);
  // Windows PowerShell's default output encoding.
  write(dir, "powershell.log", Buffer.from(`\ufeffC:\\${USERS}\\alice\r\n`, "utf16le"));
  execFileSync("git", ["add", "-A"], { cwd: dir });
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /notes\.txt:2\b/);
  assert.match(result.stderr, /powershell\.log:1\b/);
  assert.doesNotMatch(result.stderr, /alice|untracked/);
});

const SCRIPTS = [
  "extract-ai-data-centers",
  "extract-bonuses",
  "extract-referral-programs",
  "extract-us-foreign-aid-data",
  "crop-theta-logo",
  "vectorize-theta-icon",
];

test("the one-off scripts hold no personal path", () => {
  for (const name of SCRIPTS) {
    const file = path.join(repo, "scripts", `${name}.mjs`);
    assert.deepEqual(personalPathLines(fs.readFileSync(file, "utf8")), [], name);
  }
});

const EXTRACTORS = {
  "extract-ai-data-centers": "global-ai-data-center-builds.canvas.tsx",
  "extract-bonuses": "us-brokerage-investing-bonuses.canvas.tsx",
  "extract-referral-programs": "us-investing-referral-programs.canvas.tsx",
  "extract-us-foreign-aid-data": "us-foreign-aid.canvas.tsx",
};

// Each run points at an empty folder, so it stops at its first read and writes nothing.
function failedRead(t, name, env) {
  const dir = tempDir(t);
  const result = spawnSync(process.execPath, [path.join(repo, "scripts", `${name}.mjs`)], {
    cwd: dir,
    env: { ...process.env, ...env(dir) },
    encoding: "utf8",
  });
  assert.notEqual(result.status, 0, name);
  return { dir, stderr: result.stderr };
}

test("the extractors read their canvas from the current home folder", (t) => {
  for (const [name, canvas] of Object.entries(EXTRACTORS)) {
    const { dir, stderr } = failedRead(t, name, (d) => ({ HOME: d, USERPROFILE: d, CURSOR_CANVAS_DIR: "" }));
    const expected = path.join(dir, ".cursor", "projects", "empty-window", "canvases", canvas);
    assert.ok(stderr.includes(expected), `${name}: ${stderr}`);
  }
});

test("CURSOR_CANVAS_DIR moves the canvas folder", (t) => {
  for (const [name, canvas] of Object.entries(EXTRACTORS)) {
    const { dir, stderr } = failedRead(t, name, (d) => ({ CURSOR_CANVAS_DIR: d }));
    assert.ok(stderr.includes(path.join(dir, canvas)), `${name}: ${stderr}`);
  }
});

test("crop-theta-logo takes its source image from the caller", (t) => {
  const missing = failedRead(t, "crop-theta-logo", () => ({ THETA_LOGO_SOURCE: "" }));
  assert.match(missing.stderr, /THETA_LOGO_SOURCE/);
  const named = failedRead(t, "crop-theta-logo", (d) => ({ THETA_LOGO_SOURCE: path.join(d, "no-such-logo.png") }));
  assert.match(named.stderr, /no-such-logo\.png/);
});

const LOCAL_ONLY = [
  "artifacts/agent-jobs.json",
  "artifacts/agent-jobs.backup-2026-08-25_2127.json",
  "artifacts/_qa-static-isolation/cli-remap.log",
  "artifacts/agent-failures-archive.json",
  "artifacts/agent-process-attempts.json",
  "artifacts/automation-logs",
  "artifacts/blog-orchestrator.pid",
  "artifacts/blog-production-lock.json",
  "artifacts/conveyor-sync.json",
  "artifacts/cursor-watchdog-loop.pid",
  "artifacts/last-claim.json",
  "artifacts/local-blog-server.pid",
  "artifacts/production-ship-history.json",
  "artifacts/production-stream.pid",
  "artifacts/watchdog-state.json",
  "artifacts/locks",
  "artifacts/transport-debug",
  "tmp-firebase-home",
];

test("agent logs, job state and the Firebase home are ignored", (t) => {
  const dir = tempDir(t);
  execFileSync("git", ["init", "-q"], { cwd: dir });
  fs.copyFileSync(path.join(repo, ".gitignore"), path.join(dir, ".gitignore"));
  for (const entry of LOCAL_ONLY) {
    const file = path.extname(entry) ? entry : `${entry}/new-file`;
    const ignored = spawnSync("git", ["check-ignore", "-q", file], { cwd: dir });
    assert.equal(ignored.status, 0, `${file} is not ignored`);
  }
});

test("agent logs, job state and the Firebase home are not tracked", () => {
  // An exported tree (no .git) holds tracked files only.
  if (!fs.existsSync(path.join(repo, ".git"))) {
    for (const entry of LOCAL_ONLY) assert.ok(!fs.existsSync(path.join(repo, entry)), entry);
    return;
  }
  const tracked = execFileSync("git", ["ls-files", "--", ...LOCAL_ONLY, "artifacts/agent-jobs*.json"], {
    cwd: repo,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
  assert.equal(tracked.split("\n").filter(Boolean).length, 0);
});

// artifacts/ holds automation output. These two are the files the repo itself reads.
const TRACKED_ARTIFACTS = ["artifacts/backend-manifest.json", "artifacts/topic-wishlist.json"];

test("scratch files at the repo root are ignored", (t) => {
  const dir = tempDir(t);
  execFileSync("git", ["init", "-q"], { cwd: dir });
  fs.copyFileSync(path.join(repo, ".gitignore"), path.join(dir, ".gitignore"));
  for (const file of ["tmp-export.csv", "tmp-login.sh", "tmp-home/config.json"]) {
    const ignored = spawnSync("git", ["check-ignore", "-q", file], { cwd: dir });
    assert.equal(ignored.status, 0, `${file} is not ignored`);
  }
});

test("no scratch file is tracked under artifacts/ or at the repo root", () => {
  // An exported tree (no .git) holds tracked files only.
  const tracked = fs.existsSync(path.join(repo, ".git"))
    ? execFileSync("git", ["ls-files", "-z"], { cwd: repo, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).split("\0")
    : [
        ...fs.readdirSync(repo),
        ...fs
          .readdirSync(path.join(repo, "artifacts"), { recursive: true, withFileTypes: true })
          .filter((entry) => !entry.isDirectory())
          .map((entry) => path.relative(repo, path.join(entry.parentPath, entry.name)).split(path.sep).join("/")),
      ];
  const scratch = tracked.filter(
    (file) => file.startsWith("tmp-") || (file.startsWith("artifacts/") && !TRACKED_ARTIFACTS.includes(file)),
  );
  assert.deepEqual(scratch, []);
});
