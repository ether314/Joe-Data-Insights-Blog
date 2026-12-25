import type { ReactNode } from "react";
import { cellAlign, headingId, isPullNumber, plainText } from "./article";
import { splitSourceEntry } from "./source-link.mjs";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/;
const CITATION_LINE_RE = /^\[([^\]]+)\]:\s*(.+)$/;
const SOURCES_HEADER_RE = /^sources:?$/i;
const BARE_URL_RE = /https?:\/\/[^\s]+/g;

type SourceEntry = { tag: string; text: string };

/**
 * Detects a citation-footnote run: optional standalone `Sources:` /
 * `Sources` line followed by lines like `[Tag]: publisher — detail https://…`.
 * Returns null unless every non-empty line (after the header) is a citation.
 */
function splitSourcesRun(block: string): {
  entries: SourceEntry[];
  hasInlineHeader: boolean;
} | null {
  const lines = block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (lines.length === 0) return null;

  let start = 0;
  let hasInlineHeader = false;
  if (SOURCES_HEADER_RE.test(lines[0])) {
    hasInlineHeader = true;
    start = 1;
  }

  const entries: SourceEntry[] = [];
  for (let i = start; i < lines.length; i++) {
    const match = lines[i].match(CITATION_LINE_RE);
    if (!match) return null;
    entries.push({ tag: match[1], text: match[2] });
  }
  if (entries.length === 0) return null;
  return { entries, hasInlineHeader };
}

/** Auto-links bare URLs; other text goes through the inline renderer. */
function renderSourceEntryText(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    BARE_URL_RE.lastIndex = 0;
    const match = BARE_URL_RE.exec(remaining);
    if (!match) {
      nodes.push(renderInlineMarkdown(remaining));
      break;
    }

    let url = match[0];
    while (/[.,;:]$/.test(url)) url = url.slice(0, -1);

    if (match.index > 0) {
      nodes.push(renderInlineMarkdown(remaining.slice(0, match.index)));
    }
    nodes.push(
      <a key={key++} href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>,
    );
    remaining = remaining.slice(match.index + url.length);
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

function renderSourcesBlock(
  entries: SourceEntry[],
  key: number,
  headingAnchor: string | undefined,
): ReactNode {
  return (
    <section key={key} className="sources-block">
      {headingAnchor ? <h2 id={headingAnchor}>Sources</h2> : null}
      <ol>
        {entries.map((entry, j) => {
          const parts = splitSourceEntry(entry.text);
          return (
            <li
              key={j}
              className="mb-2 rounded-lg border border-current/15 px-3 py-2.5 leading-relaxed"
            >
              <span className="source-tag mr-2 inline-block rounded-full border border-current/30 px-2 py-0.5 text-xs font-semibold tracking-wide">
                {entry.tag}
              </span>
              {parts.description ? (
                <span className="block break-words">
                  {renderSourceEntryText(parts.description)}
                </span>
              ) : null}
              {parts.url ? (
                <a
                  href={parts.url}
                  title={parts.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block max-w-full break-all text-xs font-semibold text-cyan-700 underline decoration-cyan-700/40 underline-offset-2 hover:text-cyan-900"
                >
                  {parts.label}
                </a>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

type DelimMatch = { start: number; end: number; inner: string };

/**
 * Find paired single-character emphasis delimiters (`*` or `_`),
 * skipping `**` bold markers and rejecting empty / whitespace-padded spans.
 */
function findSingleDelim(text: string, delim: "*" | "_"): DelimMatch | null {
  let i = 0;
  while (i < text.length) {
    if (delim === "*" && text.startsWith("**", i)) {
      i += 2;
      continue;
    }
    if (text[i] !== delim) {
      i += 1;
      continue;
    }
    if (delim === "*" && text[i + 1] === "*") {
      i += 2;
      continue;
    }

    let j = i + 1;
    while (j < text.length) {
      if (delim === "*" && text.startsWith("**", j)) {
        j += 2;
        continue;
      }
      if (text[j] === delim && !(delim === "*" && text[j + 1] === "*")) {
        const inner = text.slice(i + 1, j);
        if (inner.length > 0 && !inner.includes("\n") && !/^\s|\s$/.test(inner)) {
          if (delim === "_") {
            const before = i > 0 ? text[i - 1]! : "";
            const after = j + 1 < text.length ? text[j + 1]! : "";
            if (/[A-Za-z0-9]/.test(before) || /[A-Za-z0-9]/.test(after)) {
              j += 1;
              continue;
            }
          }
          return { start: i, end: j, inner };
        }
        break;
      }
      j += 1;
    }
    i += 1;
  }
  return null;
}

const CODE_SPAN_RE = /`[^`\n]+`/;

/** Same-length copy with code spans blanked out, so their delimiters cannot open or close other spans. */
function maskCodeSpans(text: string): string {
  return text.replace(/`[^`\n]+`/g, (span) => "\u0000".repeat(span.length));
}

/**
 * Same-length copy with the target of each real `[label](target)` link blanked out (the label stays), so `*`, `_`
 * or `**` in a URL cannot pair up. A `](` with no matching label, as in prose, is left alone.
 */
function maskLinkTargets(text: string): string {
  return text.replace(
    /(\[[^\]]+\]\()([^)]+)(\))/g,
    (_match, open: string, target: string, close: string) => `${open}${"\u0000".repeat(target.length)}${close}`,
  );
}

/**
 * Same-length copy with each whole `[label](target)` link blanked, label included, so a `*`, `_` or `**` inside a
 * link cannot pair with a delimiter outside it. The label is rendered on its own recursively, so its emphasis still
 * renders. A `](` with no matching label, as in prose, is left alone.
 */
function maskLinks(text: string): string {
  return text.replace(/\[[^\]]+\]\([^)]+\)/g, (link) => "\u0000".repeat(link.length));
}

/** The text with code spans and link targets blanked: the copy that emphasis and bold delimiters are searched in. */
function maskProtectedSpans(text: string): string {
  return maskLinkTargets(maskCodeSpans(text));
}

/**
 * Renders `**bold**`, `*italic*` / `_italic_`, `[label](url)` and `` `code` `` inline markdown.
 * Code spans render as <code> with their text left literal: no markdown runs inside them.
 */
export function renderInlineMarkdown(text: string): ReactNode {
  const nodes: ReactNode[] = [];
  let remaining = text;
  let key = 0;

  // Delimiters are searched in a masked copy; every slice still comes from `remaining`.
  // Masking keeps offsets and lengths identical. Links are found in the copy that keeps
  // their labels and targets, since the masked copy blanks the very text the link pattern needs.
  while (remaining.length > 0) {
    const codeMasked = maskCodeSpans(remaining);
    const masked = maskLinks(codeMasked);
    const codeMatch = remaining.match(CODE_SPAN_RE);
    const boldStart = masked.indexOf("**");
    const linkMatch = codeMasked.match(LINK_PATTERN);
    const linkStart = linkMatch?.index ?? -1;
    const italicStar = findSingleDelim(masked, "*");
    const italicUnder = findSingleDelim(masked, "_");

    const nextCode = codeMatch?.index ?? Number.POSITIVE_INFINITY;
    const nextBold = boldStart === -1 ? Number.POSITIVE_INFINITY : boldStart;
    const nextLink = linkStart === -1 ? Number.POSITIVE_INFINITY : linkStart;
    const nextItalicStar = italicStar?.start ?? Number.POSITIVE_INFINITY;
    const nextItalicUnder = italicUnder?.start ?? Number.POSITIVE_INFINITY;
    const next = Math.min(nextCode, nextBold, nextLink, nextItalicStar, nextItalicUnder);

    if (!Number.isFinite(next)) {
      nodes.push(remaining);
      break;
    }

    if (next > 0) {
      nodes.push(remaining.slice(0, next));
    }

    if (next === nextCode && codeMatch) {
      const span = codeMatch[0];
      nodes.push(<code key={key++}>{span.slice(1, -1)}</code>);
      remaining = remaining.slice(next + span.length);
      continue;
    }

    if (next === nextBold) {
      const end = masked.indexOf("**", boldStart + 2);
      if (end === -1) {
        // No closing ** : the opener is literal text, and the rest still renders (code spans, emphasis).
        nodes.push("**");
        remaining = remaining.slice(boldStart + 2);
        continue;
      }

      const inner = remaining.slice(boldStart + 2, end);
      nodes.push(
        <strong key={key++} className={isPullNumber(inner) ? "pull-number" : undefined}>
          {renderInlineMarkdown(inner)}
        </strong>,
      );
      remaining = remaining.slice(end + 2);
      continue;
    }

    if (next === nextLink && linkMatch) {
      const labelLength = linkMatch[1].length;
      const hrefLength = linkMatch[2].length;
      const label = remaining.slice(linkStart + 1, linkStart + 1 + labelLength);
      const href = remaining.slice(linkStart + labelLength + 3, linkStart + labelLength + 3 + hrefLength);
      nodes.push(
        <a
          key={key++}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-cyan-700 underline decoration-cyan-700/40 underline-offset-2 hover:text-cyan-900"
        >
          {renderInlineMarkdown(label)}
        </a>,
      );
      remaining = remaining.slice(linkStart + linkMatch[0].length);
      continue;
    }

    if (next === nextItalicStar && italicStar) {
      nodes.push(
        <em key={key++}>{renderInlineMarkdown(remaining.slice(italicStar.start + 1, italicStar.end))}</em>,
      );
      remaining = remaining.slice(italicStar.end + 1);
      continue;
    }

    if (next === nextItalicUnder && italicUnder) {
      nodes.push(
        <em key={key++}>{renderInlineMarkdown(remaining.slice(italicUnder.start + 1, italicUnder.end))}</em>,
      );
      remaining = remaining.slice(italicUnder.end + 1);
      continue;
    }

    nodes.push(remaining);
    break;
  }

  return nodes.length === 1 ? nodes[0] : nodes;
}

/** Splits "title — detail" list items into a stacked title + muted detail. */
export function renderListItemContent(text: string): ReactNode {
  // Search a masked copy so a dash, bracket or star inside a code span or link target cannot drive the split.
  // Masking keeps offsets identical, so the slices below still come from `text`.
  const masked = maskProtectedSpans(text);
  let dashIndex = masked.indexOf(" — ");
  // A dash inside a link's text belongs to the link; splitting there breaks it.
  while (dashIndex !== -1) {
    const lead = masked.slice(0, dashIndex);
    if (lead.lastIndexOf("[") <= lead.lastIndexOf("]")) break;
    dashIndex = masked.indexOf(" — ", dashIndex + 1);
  }
  if (dashIndex === -1) {
    return renderInlineMarkdown(text);
  }

  // Do not split when the dash sits inside unclosed **bold** or *italic*
  // (e.g. **Title — 45%**). Splitting would leave literal markers in the DOM.
  const before = masked.slice(0, dashIndex);
  const boldMarkersBefore = before.match(/\*\*/g)?.length ?? 0;
  if (boldMarkersBefore % 2 === 1) {
    return renderInlineMarkdown(text);
  }
  let singleStars = 0;
  for (let i = 0; i < before.length; i++) {
    if (before.startsWith("**", i)) {
      i += 1;
      continue;
    }
    if (before[i] === "*") singleStars += 1;
  }
  if (singleStars % 2 === 1) {
    return renderInlineMarkdown(text);
  }

  const title = text.slice(0, dashIndex);
  const detail = text.slice(dashIndex + 3);

  return (
    <>
      <span className="block text-slate-900">{renderInlineMarkdown(title)}</span>
      <span className="mt-0.5 block text-[0.95em] leading-relaxed text-slate-500">
        {renderInlineMarkdown(detail)}
      </span>
    </>
  );
}

function isTableRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith("|") && trimmed.endsWith("|");
}

function isTableSeparatorLine(line: string): boolean {
  if (!isTableRow(line)) return false;
  const cells = line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
  // Markdown allows a single dash, and posts use short ones such as "--:".
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

function parseTableRow(line: string): string[] {
  return line
    .trim()
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

function isTableBlock(block: string): boolean {
  const lines = block.split("\n").filter((line) => line.trim().length > 0);
  if (lines.length < 2) return false;
  if (!lines.every(isTableRow)) return false;
  return isTableSeparatorLine(lines[1]);
}

function renderTable(block: string, key: number): ReactNode {
  const lines = block.split("\n").filter((line) => line.trim().length > 0);
  const headerCells = parseTableRow(lines[0]);
  const aligns = parseTableRow(lines[1]).map(cellAlign);
  const alignClass = (column: number) => (aligns[column] ? `align-${aligns[column]}` : undefined);
  const bodyRows = lines.slice(2);

  // Focusable so that keyboard users can scroll a table wider than the screen.
  return (
    <div className="table-scroll" key={key} tabIndex={0} role="group" aria-label="Table">
    <table>
      <thead>
        <tr>
          {headerCells.map((cell, j) => (
            <th key={j} className={alignClass(j)}>
              {renderInlineMarkdown(cell)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {bodyRows.map((row, j) => {
          const cells = parseTableRow(row);
          return (
            <tr key={j}>
              {cells.map((cell, k) => (
                <td key={k} className={alignClass(k)}>
                  {renderInlineMarkdown(cell)}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
    </div>
  );
}

/** Windows line endings and stray leading/trailing whitespace must not change how blocks split. */
function normalizePostBody(content: string): string {
  return content.replace(/\r\n?/g, "\n").trim();
}

/**
 * Some posts separate table rows with blank lines. Rows that arrive as consecutive one-line
 * blocks are joined back into a single table block (a block that starts a new table is not joined).
 */
function isTableRowBlock(block: string): boolean {
  const lines = block.split("\n").filter((line) => line.trim().length > 0);
  return lines.length > 0 && lines.every(isTableRow);
}

function mergeAdjacentTableRows(blocks: string[]): string[] {
  const merged: string[] = [];
  for (const block of blocks) {
    const prev = merged[merged.length - 1];
    if (prev !== undefined && isTableRowBlock(prev) && isTableRowBlock(block) && !isTableBlock(block)) {
      merged[merged.length - 1] = `${prev}\n${block}`;
    } else {
      merged.push(block);
    }
  }
  return merged;
}

function splitBlocks(content: string): string[] {
  return mergeAdjacentTableRows(
    normalizePostBody(content)
      .split("\n\n")
      .filter((block) => block.trim().length > 0),
  );
}

/** A Sources run draws its own heading unless the post already wrote one. */
function sourcesNeedHeading(blocks: string[], i: number): boolean {
  const sources = splitSourcesRun(blocks[i]);
  if (!sources || sources.hasInlineHeader) return false;
  const prevBlock = blocks[i - 1];
  return !(
    typeof prevBlock === "string" && SOURCES_HEADER_RE.test(prevBlock.trim().replace(/^#+\s*/, ""))
  );
}

export type PostHeading = { id: string; text: string };

/** The h2 headings of a body by block index, so the page and its contents list agree on ids. */
function planHeadings(blocks: string[]): Map<number, PostHeading> {
  const taken = new Set<string>();
  const headings = new Map<number, PostHeading>();
  blocks.forEach((block, i) => {
    let title: string | undefined;
    if (block.startsWith("## ")) title = block.slice(3).split("\n")[0];
    else if (!/^(### |- |\d+\.\s)/.test(block) && !isTableBlock(block) && sourcesNeedHeading(blocks, i)) {
      title = "Sources";
    }
    if (title !== undefined) {
      headings.set(i, { id: headingId(title, taken), text: plainText(title) });
    }
  });
  return headings;
}

export function getPostHeadings(content: string): PostHeading[] {
  return [...planHeadings(splitBlocks(content)).values()];
}

/**
 * The block that opens the story with a drop cap: the first paragraph before any heading,
 * skipping bold-led correction notes, and only if it starts with a letter.
 */
function findDropCapBlock(blocks: string[]): number {
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.startsWith("**")) continue;
    return /^\p{L}/u.test(block) && !splitSourcesRun(block) ? i : -1;
  }
  return -1;
}

export function renderPostContent(content: string): ReactNode[] {
  const blocks = splitBlocks(content);
  const headings = planHeadings(blocks);
  const dropCap = findDropCapBlock(blocks);
  return blocks.map((block, i) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} id={headings.get(i)?.id}>
          {renderInlineMarkdown(block.replace("## ", ""))}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={i}>{renderInlineMarkdown(block.replace("### ", ""))}</h3>
      );
    }
    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((line) => line.startsWith("- "));
      return (
        <ul key={i}>
          {items.map((item, j) => (
            <li key={j}>{renderListItemContent(item.replace("- ", ""))}</li>
          ))}
        </ul>
      );
    }
    if (/^\d+\.\s/.test(block.split("\n")[0] ?? "")) {
      const items = block.split("\n").filter((line) => /^\d+\.\s/.test(line));
      return (
        <ol key={i}>
          {items.map((item, j) => (
            <li key={j}>{renderListItemContent(item.replace(/^\d+\.\s*/, ""))}</li>
          ))}
        </ol>
      );
    }
    if (isTableBlock(block)) {
      return renderTable(block, i);
    }

    const sources = splitSourcesRun(block);
    if (sources) {
      return renderSourcesBlock(sources.entries, i, headings.get(i)?.id);
    }

    return (
      <p key={i} className={i === dropCap ? "drop-cap" : undefined}>
        {renderInlineMarkdown(block)}
      </p>
    );
  });
}

/**
 * Number of entries across all `Sources:` citation runs in a post body.
 * Reconstructed 2026-11-16: the original (uncommitted) implementation was lost with the
 * working-tree copy of this file; validated against live "Primary sources (N)" values.
 */
export function countCitedSources(content: string): number {
  let count = 0;
  for (const block of normalizePostBody(content).split("\n\n")) {
    const run = splitSourcesRun(block);
    if (run) count += run.entries.length;
  }
  return count;
}
