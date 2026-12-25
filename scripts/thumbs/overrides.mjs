/**
 * The headline and thumbnail overrides in src/data/clickbait/, for the scripts: the checks
 * run by scripts/check-built-site.mjs, and the rewrite of hand-built articles
 * (public/blog/<slug>.html) that src/lib/posts.ts cannot reach.
 */
import fs from "node:fs";
import path from "node:path";

const FIELDS = ["title", "imageUrl", "imageAlt"];
const MAX_TITLE = 75;

const batchDirOf = (root) => path.join(root, "src", "data", "clickbait");
const sharePath = (imageUrl) =>
  imageUrl.replace(/^\/images\/(.+)\.(?:png|jpe?g)$/i, "/images/variants/$1-share.jpg");

/** Escaped the way React writes text and attributes. */
export const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");

/** A hand-built article's related-post card for `slug`: (up to the headline)(headline)(</h3>). */
const cardPattern = (slug) =>
  new RegExp(`(<a [^>]*href="/blog/${slug}"[^>]*>(?:(?!</a>)[\\s\\S])*?<h3[^>]*>)([^<]*)(</h3>)`, "g");

/** Every override as {file, slug, value}, in batch file order. */
export function readBatches(root) {
  return fs
    .readdirSync(batchDirOf(root))
    .filter((name) => name.endsWith(".json"))
    .sort()
    .flatMap((file) => {
      const batch = JSON.parse(fs.readFileSync(path.join(batchDirOf(root), file), "utf8"));
      return Object.entries(batch).map(([slug, value]) => ({ file, slug, value }));
    });
}

/** Problems with the batch files, as messages. `slugs` are the published posts. */
export function checkOverrides(root, slugs) {
  const problems = [];
  const index = fs.readFileSync(path.join(batchDirOf(root), "index.ts"), "utf8");
  for (const file of fs.readdirSync(batchDirOf(root))) {
    if (file.endsWith(".json") && !index.includes(`"./${file}"`)) {
      problems.push(`${file} is not imported by index.ts, so it does nothing`);
    }
  }

  const known = new Set(slugs);
  const seen = new Map();
  for (const { file, slug, value } of readBatches(root)) {
    const report = (text) => problems.push(`${file}: ${slug}: ${text}`);
    if (seen.has(slug)) report(`also in ${seen.get(slug)}`);
    seen.set(slug, file);
    if (!known.has(slug)) report("no published post has this slug (remove the override of a withdrawn post)");

    const keys = Object.keys(value ?? {});
    for (const key of keys) if (!FIELDS.includes(key)) report(`"${key}" cannot be overridden`);
    const blank = FIELDS.filter((key) => typeof value?.[key] !== "string" || !value[key].trim());
    if (blank.length) {
      report(`needs ${blank.join(", ")}`);
      continue;
    }
    if (value.title.length > MAX_TITLE) report(`title is over ${MAX_TITLE} characters`);
    if (!/^(Photo|Illustration):/.test(value.imageAlt)) report('imageAlt must start with "Photo:" or "Illustration:"');
    if (value.imageUrl !== `/images/thumbs/${slug}.jpg`) {
      report(`imageUrl must be /images/thumbs/${slug}.jpg`);
    } else if (!fs.existsSync(path.join(root, "public", value.imageUrl))) {
      report(`missing image public${value.imageUrl}`);
    }
  }
  return problems;
}

/** Problems where the built site in out/ still shows a post without its override. */
export function checkBuiltOverrides(root) {
  const out = path.join(root, "out");
  const read = (file) => fs.readFileSync(path.join(out, file), "utf8");
  const index = JSON.parse(read("search-index.json"));
  const titles = new Map(index.map((post) => [post.slug, post.title]));
  const problems = checkOverrides(root, [...titles.keys()]);
  if (problems.length) return problems;

  const feed = read("feed.xml");
  for (const { slug, value } of readBatches(root)) {
    const report = (where) => problems.push(`${slug}: ${where} does not show the override`);
    if (titles.get(slug) !== value.title) report("search-index.json");

    const page = read(path.join("blog", `${slug}.html`));
    const meta = (name) => new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`).exec(page)?.[1];
    if (meta("og:title") !== escapeHtml(value.title)) report("the article's og:title");
    if (!meta("og:image")?.endsWith(sharePath(value.imageUrl))) report("the article's og:image");
    if (meta("og:image:alt") !== escapeHtml(value.imageAlt)) report("the article's og:image:alt");

    const item = feed.split("<item>").find((part) => part.includes(`/blog/${slug}</link>`));
    const feedTitle = value.title.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    if (item && !item.includes(`<title>${feedTitle}</title>`)) report("feed.xml");
  }

  const staticDir = path.join(root, "public", "blog");
  const handBuilt = fs.existsSync(staticDir) ? fs.readdirSync(staticDir).filter((name) => name.endsWith(".html")) : [];
  for (const file of handBuilt) {
    const page = read(path.join("blog", file));
    for (const { slug, value } of readBatches(root)) {
      if ([...page.matchAll(cardPattern(slug))].some((card) => card[2] !== escapeHtml(value.title))) {
        problems.push(`${slug}: the related-post card in blog/${file} does not show the override`);
      }
    }
  }
  return problems;
}

/** A hand-built article with the override's headline and link-preview image. */
export function applyToStaticArticle(html, override) {
  const meta = (name) => new RegExp(`(<meta (?:property|name)="${name}" content=")([^"]*)(")`, "g");
  const first = (name) => meta(name).exec(html)?.[2];
  const oldTitle = first("og:title");
  const oldImage = first("og:image");
  if (!oldTitle || !oldImage) throw new Error("hand-built article has no og:title or og:image");

  const oldImagePath = oldImage.replace(/^https?:\/\/[^/]+/, "");
  // Script text is not entity-decoded: JSON-LD gets a JSON string, never the HTML-escaped title.
  const jsonTitle = JSON.stringify(override.title).replace(/</g, "\\u003c");
  let result = html
    .split(/(<script\b[^>]*>[\s\S]*?<\/script>)/)
    .map((part, i) => {
      // Odd parts are the captured <script> elements.
      if (i % 2 === 0) return part.split(oldTitle).join(escapeHtml(override.title));
      if (!/^<script\b[^>]*application\/ld\+json/.test(part)) return part;
      return part.replace(/("headline"\s*:\s*)"(?:[^"\\]|\\.)*"/g, (_, key) => key + jsonTitle);
    })
    .join("")
    .split(oldImagePath)
    .join(sharePath(override.imageUrl));
  for (const name of ["og:image:alt", "twitter:image:alt"]) {
    result = result.replace(meta(name), (_, open, __, close) => open + escapeHtml(override.imageAlt) + close);
  }
  return result;
}

/** A hand-built article whose related-post cards show the other posts' override headlines. */
export function applyToStaticCards(html, overrides) {
  return overrides.reduce(
    (result, { slug, value }) =>
      result.replace(cardPattern(slug), (_, open, __, close) => open + escapeHtml(value.title) + close),
    html,
  );
}
