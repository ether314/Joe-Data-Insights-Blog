/**
 * Withdraw posts whose claims cannot be supported.
 *
 *   node scripts/lane3/withdraw.mjs <plan.json> [--keep-files]
 *   plan: { "date": "YYYY-MM-DD", "posts": [ { "slug", "title", "reason" } ] }
 *
 * The posts.ts entry becomes a withdrawal notice (the URL stays up). The dashboard,
 * data file, QA script, smoke target and hero image are removed when nothing else
 * uses them. theme-registry is left alone so the slug is not claimed again.
 * Line endings are preserved: posts.ts mixes CRLF and LF.
 */
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const plan = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const POSTS = "src/data/posts.ts";
const DISPATCH = "src/components/PostVisualization.tsx";
const TYPES = "src/types/post.ts";
const SMOKE = "scripts/smoke-test-viz-posts.mjs";

const read = (f) => fs.readFileSync(f, "utf8");
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Remove whole AST nodes, including the rest of their last line and one blank line. */
function removeNodes(file, pick, kind) {
  const text = read(file);
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, kind);
  const nodes = [];
  const visit = (node) => {
    if (pick(node)) nodes.push(node);
    else node.forEachChild(visit);
  };
  visit(source);
  let out = text;
  for (const node of nodes.sort((a, b) => b.pos - a.pos)) {
    let start = node.getStart(source);
    while (start > 0 && (out[start - 1] === " " || out[start - 1] === "\t")) start--;
    let end = node.end;
    if (out[end] === ",") end++;
    end += out.slice(end).match(/^[ \t]*(\r?\n){0,2}/)[0].length;
    out = out.slice(0, start) + out.slice(end);
  }
  fs.writeFileSync(file, out);
  return nodes.length;
}

function walkFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walkFiles(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );
}
const usedElsewhere = (needle, ignore) =>
  [...walkFiles("src"), ...walkFiles("scripts")].some(
    (f) => /\.(tsx?|mjs|json)$/.test(f) && !ignore.includes(f) && read(f).includes(needle),
  );

for (const { slug, title, reason } of plan.posts) {
  // 1. posts.ts entry
  let text = read(POSTS);
  const at = text.indexOf(`slug: "${slug}"`);
  if (at < 0) throw new Error(`no post ${slug}`);
  const opens = [...text.slice(0, at).matchAll(/\n {2}\{\r?\n/g)];
  const start = opens.at(-1).index + 1;
  const close = /\n {2}\},\r?\n/g;
  close.lastIndex = at;
  close.exec(text);
  const end = close.lastIndex;
  const old = text.slice(start, end);
  if (old.match(/^\s*slug: /gm).length !== 1) throw new Error(`bad bounds for ${slug}`);
  if (/^\s*withdrawn:/m.test(old)) { console.log("already withdrawn", slug); continue; }
  const field = (name) => old.match(new RegExp(`\\b${name}:\\s*"([^"]*)"`))?.[1];
  const viz = field("visualization");
  const hero = field("imageUrl");
  const eol = old.split("\r\n").length > old.split("\n").length / 2 ? "\r\n" : "\n";
  const stub = [
    "  {",
    `    id: ${JSON.stringify(field("id") ?? slug)},`,
    `    slug: ${JSON.stringify(slug)},`,
    `    title: ${JSON.stringify(title)},`,
    `    excerpt: "This article has been withdrawn. Its claims could not be supported.",`,
    `    content: "",`,
    `    category: ${JSON.stringify(field("category"))},`,
    `    imageUrl: "",`,
    `    imageAlt: "",`,
    `    publishedAt: ${JSON.stringify(field("publishedAt"))},`,
    `    withdrawn: {`,
    `      date: ${JSON.stringify(plan.date)},`,
    `      reason:`,
    `        ${JSON.stringify(reason)},`,
    `    },`,
    "  },",
    "",
  ].join(eol);
  fs.writeFileSync(POSTS, text.slice(0, start) + stub + text.slice(end));

  // 2. registration, type member, smoke target
  const components = [];
  // a chart shared with another post stays registered
  if (viz && !new RegExp(`visualization:\\s*"${escape(viz)}"`).test(read(POSTS))) {
    const dispatch = read(DISPATCH);
    const name = dispatch.match(new RegExp(`type === "${escape(viz)}"\\)\\s*\\{?\\s*return <(\\w+)`))?.[1];
    if (!name) throw new Error(`no dispatch for ${viz}`);
    const source = dispatch.match(new RegExp(`const ${name} = dynamic\\(\\s*\\(\\) =>\\s*import\\(\\s*"@/([^"]+)"`))?.[1];
    if (!source) throw new Error(`no import for ${name}`);
    components.push(`src/${source}.tsx`);
    const removed = removeNodes(
      DISPATCH,
      (n) =>
        (ts.isVariableStatement(n) && n.declarationList.declarations[0].name.getText() === name) ||
        (ts.isIfStatement(n) && n.expression.getText() === `type === "${viz}"`),
      ts.ScriptKind.TSX,
    );
    if (removed !== 2) throw new Error(`expected 2 nodes for ${viz}, removed ${removed}`);
    fs.writeFileSync(TYPES, read(TYPES).replace(new RegExp(`\\r?\\n[ \\t]*\\| "${escape(viz)}"(?=[\\r\\n;])`), ""));
  }
  removeNodes(
    SMOKE,
    (n) =>
      ts.isObjectLiteralExpression(n) &&
      n.properties.some((p) => p.name?.getText() === "slug" && p.initializer?.text === slug),
    ts.ScriptKind.JS,
  );

  // 3. files nothing else needs
  const qa = `scripts/qa-${slug}.mjs`;
  const data = `src/data/${slug}-data.ts`;
  const gone = [];
  for (const c of components) {
    const moduleName = path.basename(c, ".tsx");
    if (fs.existsSync(c) && !usedElsewhere(`/${moduleName}"`, [c])) gone.push(c);
  }
  if (fs.existsSync(data) && !usedElsewhere(`${slug}-data`, [...components, data, qa])) gone.push(data);
  if (fs.existsSync(qa)) gone.push(qa);
  if (hero?.startsWith("/images/") && fs.existsSync(`public${hero}`) && !usedElsewhere(hero, [qa])) gone.push(`public${hero}`);
  if (process.argv.includes("--keep-files")) {
    console.log("withdrew", slug, `(kept ${gone.length} now-unused files: ${gone.join(" ")})`);
  } else {
    for (const f of gone) fs.rmSync(f);
    console.log("withdrew", slug, `(removed ${gone.length} files)`);
  }
}
