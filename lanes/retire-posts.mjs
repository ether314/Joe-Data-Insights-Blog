#!/usr/bin/env node
/**
 * Merge sequel posts into one canonical post and redirect the old URLs.
 *
 * Usage: node lanes/retire-posts.mjs <plan.json> [--dry-run]
 *
 * plan.json:
 *   { "updatedAt": "2026-12-23T00:00:00Z",
 *     "merges": [ { "canonical": "slug", "retire": ["old-a", "old-b"],
 *                   "update": { "title": "", "excerpt": "", "content": "", "keyPoints": [] } } ] }
 * "update" is optional and rewrites those fields of the canonical entry in src/data/posts.ts.
 *
 * It removes the retired entries, their dashboard registrations, type members, smoke targets,
 * QA scripts and any component/data/hero file nothing else uses, adds 301s to firebase.json,
 * and repoints internal links. Run `npm run deploy` afterwards.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const POSTS = "src/data/posts.ts";
const DISPATCH = "src/components/PostVisualization.tsx";
const TYPES = "src/types/post.ts";
const SMOKE = "scripts/smoke-test-viz-posts.mjs";

const planFile = process.argv[2];
const dryRun = process.argv.includes("--dry-run");
if (!planFile) {
  console.error("usage: node lanes/retire-posts.mjs <plan.json> [--dry-run]");
  process.exit(1);
}
const plan = JSON.parse(fs.readFileSync(planFile, "utf8"));

const files = new Map(); // path -> new text (written at the end)
const deletions = new Set();
const read = (f) => (files.has(f) ? files.get(f) : fs.readFileSync(f, "utf8"));
const write = (f, text) => files.set(f, text);

function die(message) {
  console.error(`retire-posts: ${message}`);
  process.exit(1);
}

function parse(file, text = read(file)) {
  const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX : file.endsWith(".mjs") ? ts.ScriptKind.JS : ts.ScriptKind.TS;
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, kind);
  if (source.parseDiagnostics?.length) die(`${file} does not parse`);
  return source;
}

function walk(node, visit) {
  visit(node);
  node.forEachChild((child) => walk(child, visit));
}

/** Apply [start, end, replacement] edits, last first. */
function splice(text, edits) {
  let out = text;
  for (const [start, end, replacement] of [...edits].sort((a, b) => b[0] - a[0])) {
    out = out.slice(0, start) + replacement + out.slice(end);
  }
  return out;
}

/** Range that removes an array element together with its trailing comma. */
function elementRange(text, node) {
  let end = node.getEnd();
  const rest = /^\s*,/.exec(text.slice(end));
  if (rest) end += rest[0].length;
  return [node.getFullStart(), end, ""];
}

function arrayNamed(source, name) {
  let found;
  walk(source, (n) => {
    if (ts.isVariableDeclaration(n) && n.name.getText() === name && n.initializer) {
      if (ts.isArrayLiteralExpression(n.initializer)) found = n.initializer;
    }
  });
  return found ?? die(`${source.fileName}: array ${name} not found`);
}

const prop = (object, name) =>
  object.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === name);
const stringProp = (object, name) => {
  const p = prop(object, name);
  return p && ts.isStringLiteralLike(p.initializer) ? p.initializer.text : undefined;
};

const literal = (key, value) => {
  if (key === "content") {
    const escaped = value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
    return `\`${escaped}\``;
  }
  return JSON.stringify(value);
};

// ---- plan checks ------------------------------------------------------------
const retired = new Map(); // old slug -> canonical slug
for (const { canonical, retire } of plan.merges) {
  for (const slug of retire) {
    if (slug === canonical) die(`${slug} cannot retire into itself`);
    retired.set(slug, canonical);
  }
}
for (const { canonical } of plan.merges) if (retired.has(canonical)) die(`${canonical} is both kept and retired`);

// ---- posts.ts ----------------------------------------------------------------
const vizKeys = new Set();
const heroes = new Set();
{
  const source = parse(POSTS);
  const text = source.text;
  const entries = new Map(arrayNamed(source, "samplePosts").elements.map((e) => [stringProp(e, "slug"), e]));
  for (const slug of retired.keys()) if (!entries.has(slug)) die(`no post ${slug}`);
  const edits = [];
  for (const slug of retired.keys()) {
    const entry = entries.get(slug);
    edits.push(elementRange(text, entry));
    if (stringProp(entry, "visualization")) vizKeys.add(stringProp(entry, "visualization"));
    if (stringProp(entry, "imageUrl")) heroes.add(stringProp(entry, "imageUrl"));
  }
  for (const { canonical, update } of plan.merges) {
    const entry = entries.get(canonical) ?? die(`no canonical post ${canonical}`);
    const changes = { ...(update ?? {}), updatedAt: plan.updatedAt };
    const added = [];
    for (const [key, value] of Object.entries(changes)) {
      if (value === undefined || value === null) continue;
      if (!["title", "excerpt", "content", "keyPoints", "imageAlt", "updatedAt"].includes(key)) {
        die(`update.${key} is not supported`);
      }
      const existing = prop(entry, key);
      if (existing) {
        edits.push([existing.initializer.getStart(), existing.initializer.getEnd(), literal(key, value)]);
      } else {
        added.push(`\n    ${key}: ${literal(key, value)},`);
      }
    }
    if (added.length) {
      const after = prop(entry, "publishedAt") ?? die(`${canonical} has no publishedAt`);
      const comma = /^\s*,/.exec(text.slice(after.getEnd()));
      const at = after.getEnd() + (comma ? comma[0].length : 0);
      edits.push([at, at, (comma ? "" : ",") + added.join("")]);
    }
  }
  write(POSTS, splice(text, edits));
  parse(POSTS);
}

// ---- types/post.ts -----------------------------------------------------------
{
  const source = parse(TYPES);
  const text = source.text;
  const edits = [];
  walk(source, (n) => {
    if (ts.isLiteralTypeNode(n) && ts.isStringLiteral(n.literal) && vizKeys.has(n.literal.text)) {
      const bar = text.slice(0, n.getStart()).replace(/\s+$/, "");
      if (!bar.endsWith("|")) die(`unexpected union layout near ${n.literal.text}`);
      const start = bar.slice(0, -1).replace(/[ \t\r\n]+$/, "").length;
      edits.push([start, n.getEnd(), ""]);
    }
  });
  write(TYPES, splice(text, edits));
  parse(TYPES);
}

// ---- PostVisualization.tsx -----------------------------------------------------
const dispatched = new Map(); // component identifier -> module specifier
{
  const source = parse(DISPATCH);
  const text = source.text;
  const edits = [];
  const components = new Set();
  walk(source, (n) => {
    if (!ts.isIfStatement(n)) return;
    const test = n.expression;
    if (!ts.isBinaryExpression(test) || !ts.isStringLiteral(test.right) || !vizKeys.has(test.right.text)) return;
    if (n.elseStatement) die(`if for ${test.right.text} has an else branch`);
    walk(n.thenStatement, (c) => {
      if (ts.isJsxSelfClosingElement(c)) components.add(c.tagName.getText());
    });
    edits.push([n.getFullStart(), n.getEnd(), ""]);
  });
  let next = splice(text, edits);

  const after = parse(DISPATCH, next);
  const used = new Map();
  walk(after, (n) => {
    if (ts.isJsxSelfClosingElement(n) || ts.isJsxOpeningElement(n)) {
      used.set(n.tagName.getText(), true);
    }
  });
  const unused = [];
  for (const statement of after.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const name = statement.declarationList.declarations[0].name.getText();
    if (!components.has(name) || used.has(name)) continue;
    const specifier = /import\(\s*"([^"]+)"/.exec(statement.getText())?.[1];
    if (specifier) dispatched.set(name, specifier);
    unused.push([statement.getFullStart(), statement.getEnd(), ""]);
  }
  next = splice(next, unused);
  write(DISPATCH, next);
  parse(DISPATCH);
}

// ---- smoke targets and QA scripts ----------------------------------------------
{
  const source = parse(SMOKE);
  const edits = arrayNamed(source, "POSTS")
    .elements.filter((e) => retired.has(stringProp(e, "slug")))
    .map((e) => elementRange(source.text, e));
  write(SMOKE, splice(source.text, edits));
  parse(SMOKE);
}
for (const slug of retired.keys()) {
  const script = `scripts/qa-${slug}.mjs`;
  if (fs.existsSync(script)) deletions.add(script);
}

// ---- files nothing else uses ---------------------------------------------------
function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = `${dir}/${e.name}`;
    return e.isDirectory() ? listFiles(full) : [full];
  });
}
const codeFiles = [...listFiles("src"), ...listFiles("scripts")].filter((f) => /\.(tsx?|mjs)$/.test(f));
const resolveImport = (from, specifier) => {
  const base = specifier.startsWith("@/")
    ? `src/${specifier.slice(2)}`
    : specifier.startsWith(".")
      ? path.posix.join(path.posix.dirname(from), specifier)
      : null;
  if (!base) return null;
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`].find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) ?? null;
};
const importsOf = (file) =>
  [...read(file).matchAll(/(?:from\s+|import\(\s*)["']([^"']+)["']/g)]
    .map((m) => resolveImport(file, m[1]))
    .filter(Boolean);
const graph = new Map(codeFiles.map((f) => [f, importsOf(f)]));
const isImported = (target) =>
  [...graph].some(([file, imports]) => !deletions.has(file) && imports.includes(target));

const queue = [...dispatched.values()].map((s) => resolveImport(DISPATCH, s)).filter(Boolean);
while (queue.length) {
  const file = queue.shift();
  if (deletions.has(file) || isImported(file)) continue;
  const next = graph.get(file) ?? [];
  deletions.add(file);
  queue.push(
    ...next.filter((f) => f.startsWith("src/data/") && f.endsWith("-data.ts") || f.startsWith("src/components/visualizations/")),
  );
}

const searchable = [...listFiles("src"), ...listFiles("public/blog"), "firebase.json"].filter(
  (f) => /\.(tsx?|json|html)$/.test(f) && !deletions.has(f),
);
for (const hero of heroes) {
  const file = `public${hero}`;
  if (fs.existsSync(file) && !searchable.some((f) => read(f).includes(hero))) deletions.add(file);
}

// ---- redirects -------------------------------------------------------------------
{
  const config = JSON.parse(read("firebase.json"));
  const target = new Map([...retired].map(([from, to]) => [`/blog/${from}`, `/blog/${to}`]));
  const redirects = (config.hosting.redirects ?? [])
    .filter((r) => !target.has(r.source))
    .map((r) => ({ ...r, destination: target.get(r.destination) ?? r.destination }));
  for (const [source, destination] of target) redirects.push({ source, destination, type: 301 });
  config.hosting.redirects = redirects;
  write("firebase.json", `${JSON.stringify(config, null, 2)}\n`);
}

// ---- internal links ----------------------------------------------------------------
let relinked = 0;
for (const file of [...listFiles("src/content"), ...listFiles("public/blog"), POSTS]) {
  if (deletions.has(file) || !/\.(ts|html)$/.test(file)) continue;
  const text = read(file);
  const next = text.replace(/\/blog\/([a-z0-9-]+)/g, (match, slug) => {
    if (!retired.has(slug)) return match;
    relinked++;
    return `/blog/${retired.get(slug)}`;
  });
  if (next !== text) write(file, next);
}

const summary = {
  retired: retired.size,
  canonical: plan.merges.length,
  typeAndDispatchKeys: vizKeys.size,
  filesDeleted: deletions.size,
  linksRepointed: relinked,
  dryRun,
};
if (!dryRun) {
  for (const [file, text] of files) if (!deletions.has(file)) fs.writeFileSync(file, text);
  for (const file of deletions) fs.rmSync(file);
}
console.log(JSON.stringify(summary, null, 2));
