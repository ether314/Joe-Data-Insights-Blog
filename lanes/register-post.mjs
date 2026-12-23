#!/usr/bin/env node
/**
 * Register a lane post in the shared registries. Safe to run twice.
 *
 * Usage: node lanes/register-post.mjs <slug>
 * Reads lanes/manifests/<slug>.json: { slug, component, marker, hero }
 *   component  exported name in src/components/visualizations/<component>.tsx
 *   marker     text the smoke test must find on the rendered page
 *   hero       public path of the hero image, e.g. /images/economics-<slug>-hero.png
 */
import fs from "node:fs";

function die(message) {
  console.error(`register-post: ${message}`);
  process.exit(1);
}

const slug = process.argv[2];
if (!slug || !/^[a-z0-9-]+$/.test(slug)) die("usage: node lanes/register-post.mjs <slug>");

const manifestFile = `lanes/manifests/${slug}.json`;
if (!fs.existsSync(manifestFile)) die(`missing ${manifestFile}`);
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
for (const key of ["slug", "component", "marker", "hero"]) {
  if (!manifest[key]) die(`${manifestFile} is missing "${key}"`);
}
if (manifest.slug !== slug) die(`${manifestFile} is for "${manifest.slug}"`);
if (!/^[A-Za-z0-9]+$/.test(manifest.component)) die("component must be a plain identifier");

const postFile = `src/content/posts/${slug}.ts`;
const componentFile = `src/components/visualizations/${manifest.component}.tsx`;
const heroFile = `public${manifest.hero}`;
for (const file of [postFile, componentFile, heroFile]) {
  if (!fs.existsSync(file)) die(`missing ${file}`);
}
const postSource = fs.readFileSync(postFile, "utf8");
if (!postSource.includes(`slug: "${slug}"`)) die(`${postFile} must declare slug: "${slug}"`);
if (!postSource.includes(`visualization: "lane-${slug}"`)) {
  die(`${postFile} must declare visualization: "lane-${slug}"`);
}
const componentSource = fs.readFileSync(componentFile, "utf8");
if (!new RegExp(`export (function|const) ${manifest.component}\\b`).test(componentSource)) {
  die(`${componentFile} must export ${manifest.component}`);
}

/** Insert `block` after the line that is exactly `marker`, unless `probe` is already there. */
function insertAfter(file, marker, probe, block) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  if (lines.some((line) => line.includes(probe))) return;
  const at = lines.findIndex((line) => line.trim() === marker);
  if (at === -1) die(`${file} lost its "${marker}" marker`);
  lines.splice(at + 1, 0, block);
  fs.writeFileSync(file, lines.join("\n"));
}

const ident = `p_${slug.replace(/-/g, "_")}`;
insertAfter(
  "src/content/posts/index.ts",
  "// lane-imports",
  `from "./${slug}";`,
  `import { post as ${ident} } from "./${slug}";`,
);
insertAfter("src/content/posts/index.ts", "// lane-entries", `  ${ident},`, `  ${ident},`);
insertAfter(
  "src/content/visualizations.tsx",
  "// lane-map",
  `"lane-${slug}":`,
  [
    `  "lane-${slug}": dynamic(`,
    `    () => import("@/components/visualizations/${manifest.component}").then((m) => m.${manifest.component}),`,
    "    { ssr: false, loading: Loading },",
    "  ),",
  ].join("\n"),
);

const markersFile = "src/content/smoke-markers.json";
const markers = JSON.parse(fs.readFileSync(markersFile, "utf8")).filter((m) => m.slug !== slug);
markers.push({ slug, marker: manifest.marker });
fs.writeFileSync(markersFile, `${JSON.stringify(markers, null, 2)}\n`);

// AGENTS.md: record the hero of the article being shipped.
if (fs.existsSync("artifacts/backend-manifest.json")) {
  fs.writeFileSync(
    "artifacts/backend-manifest.json",
    `${JSON.stringify(
      {
        slug,
        visualizationKey: `lane-${slug}`,
        heroImage: heroFile,
        heroImageUrl: manifest.hero,
        postsEntry: { file: postFile, id: slug },
      },
      null,
      2,
    )}\n`,
  );
}

console.log(`register-post: ${slug} registered`);
