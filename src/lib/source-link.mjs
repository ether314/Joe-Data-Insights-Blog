// Splits one Sources entry ("publisher — detail https://…") into the parts of a
// source card: the description without its URL, the full URL, and a short link
// label built from the host name ("oecd.org · PDF"). Pure, so node --test can load it.
const BARE_URL_RE = /https?:\/\/[^\s]+/;
const MD_LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/;
// A lead-in word that only introduced the URL ("see", "via", ...), left before it.
const LEAD_IN_RE = /\b(?:see|via|at|from|source:?)\s*$/i;
// An opening parenthesis around the URL, with an optional lead-in word inside it.
const OPEN_PAREN_RE = /\(\s*(?:(?:see|via|at|from|source:?)\s+)?$/i;

/**
 * Removes a bare URL from the text around it and tidies the joined result.
 * @param {string} before text before the URL
 * @param {string} after text after the URL
 * @returns {string} the description
 */
function joinAroundUrl(before, after) {
  let head = before;
  let tail = after;
  // "(see URL)" becomes plain text: drop the parentheses and their lead-in word.
  if (OPEN_PAREN_RE.test(head) && /^\s*\)/.test(tail)) {
    head = head.replace(OPEN_PAREN_RE, "");
    tail = tail.replace(/^\s*\)/, "");
  } else {
    head = head.replace(LEAD_IN_RE, "");
  }
  // Drop the punctuation the URL left behind: the dash or comma before it and the sentence end after it.
  head = head.replace(/[\s:,;—–-]+$/, "");
  tail = tail.replace(/^[\s.,;:—–-]+/, "");
  return [head, tail].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

/**
 * @param {string} text the entry text after the `[Tag]:` prefix
 * @returns {{ description: string, url: string | null, label: string | null, isPdf: boolean }}
 */
export function splitSourceEntry(text) {
  let source = String(text ?? "").trim();
  let url = null;
  let description = source;

  const md = MD_LINK_RE.exec(source);
  if (md) {
    // "[label](url)": the label stays as text, the URL becomes the card link.
    url = md[2];
    description = `${source.slice(0, md.index)}${md[1]}${source.slice(md.index + md[0].length)}`
      .replace(/\s+/g, " ")
      .replace(/[\s:,;—–-]+$/, "")
      .replace(/^[\s—–-]+/, "")
      .trim();
  } else {
    const match = BARE_URL_RE.exec(source);
    if (match) {
      url = match[0];
      while (/[.,;:)]$/.test(url)) url = url.slice(0, -1);
      description = joinAroundUrl(
        source.slice(0, match.index),
        source.slice(match.index + url.length),
      );
    }
  }

  if (url === null) {
    return { description, url: null, label: null, isPdf: false };
  }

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
