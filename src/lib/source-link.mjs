// Splits one Sources entry ("publisher — detail https://…") into the parts of a
// source card: the description without its URL, the full URL, and a short link
// label built from the host name ("oecd.org · PDF"). Pure, so node --test can load it.
const BARE_URL_RE = /https?:\/\/[^\s]+/;

/**
 * @param {string} text the entry text after the `[Tag]:` prefix
 * @returns {{ description: string, url: string | null, label: string | null, isPdf: boolean }}
 */
export function splitSourceEntry(text) {
  const source = String(text ?? "").trim();
  const match = BARE_URL_RE.exec(source);
  if (!match) {
    return { description: source, url: null, label: null, isPdf: false };
  }

  let url = match[0];
  while (/[.,;:)]$/.test(url)) url = url.slice(0, -1);

  const before = source.slice(0, match.index);
  const after = source.slice(match.index + url.length);
  const description = `${before} ${after}`
    .replace(/\s+/g, " ")
    .replace(/\s*[—–-]\s*$/, "")
    .replace(/^\s*[—–-]\s*/, "")
    .replace(/[\s:,;]+$/, "")
    .trim();

  let host = url;
  let pathname = "";
  try {
    const parsed = new URL(url);
    host = parsed.hostname.replace(/^www\./i, "");
    pathname = parsed.pathname;
  } catch {
    // Keep the raw URL as the label when it does not parse.
  }

  const isPdf = /\.pdf$/i.test(pathname);
  const label = isPdf ? `${host} · PDF` : host;
  return { description, url, label, isPdf };
}
