/**
 * Lightweight, zero-dependency, XSS-safe Markdown parser & DOM renderer.
 * Supports:
 *   - Multi-line paragraphs (`\n`)
 *   - Bullet lists: `- item` or `* item`
 *   - Numbered lists: `1. item`
 *   - Task checklists: `- [ ] todo`, `[ ] todo`, `- [x] done`, `[x] done`
 *   - Inline: `code`, ***bold italic***, **bold**, *italic*, ~~strike~~, [label](https://...)
 *
 * Intentionally avoids `_` italics so snake_case identifiers render cleanly.
 */

export interface InlineSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  strike?: boolean;
  href?: string;
}

export type MarkdownLineKind = "text" | "bullet" | "todo" | "done" | "ordered";

export interface MarkdownLine {
  kind: MarkdownLineKind;
  marker?: string;
  spans: InlineSpan[];
}

const SAFE_URL_RE = /^https?:\/\/[^\s<>"]+$/i;

// Ordered token matcher: code > link > bold-italic > bold > strike > italic
const TOKEN_RE =
  /`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|~~([^~\n]+)~~|\*([^*\n]+)\*/g;

const TODO_RE = /^(?:[-*]\s+)?\[\s?\]\s+(.*)$/;
const DONE_RE = /^(?:[-*]\s+)?\[[xX]\]\s+(.*)$/;
const BULLET_RE = /^[-*]\s+(.*)$/;
const ORDERED_RE = /^(\d{1,2}\.)\s+(.*)$/;

export function parseInlineMarkdown(input: string): InlineSpan[] {
  if (!input) return [];
  const spans: InlineSpan[] = [];
  TOKEN_RE.lastIndex = 0;
  let lastIdx = 0;
  let m: RegExpExecArray | null;

  while ((m = TOKEN_RE.exec(input)) !== null) {
    if (m.index > lastIdx) {
      spans.push({ text: input.slice(lastIdx, m.index) });
    }
    if (m[1] !== undefined) {
      spans.push({ text: m[1], code: true });
    } else if (m[2] !== undefined && m[3] !== undefined) {
      const url = m[3];
      if (SAFE_URL_RE.test(url)) {
        spans.push({ text: m[2], href: url });
      } else {
        spans.push({ text: m[0] });
      }
    } else if (m[4] !== undefined) {
      spans.push({ text: m[4], bold: true, italic: true });
    } else if (m[5] !== undefined) {
      spans.push({ text: m[5], bold: true });
    } else if (m[6] !== undefined) {
      spans.push({ text: m[6], strike: true });
    } else if (m[7] !== undefined) {
      spans.push({ text: m[7], italic: true });
    }
    lastIdx = TOKEN_RE.lastIndex;
  }

  if (lastIdx < input.length) {
    spans.push({ text: input.slice(lastIdx) });
  }
  return spans;
}

/** Parse multi-line text into structured Markdown lines (bullets, checklists, numbered items, or plain text). */
export function parseMarkdownLines(input: string): MarkdownLine[] {
  if (!input) return [];
  const rawLines = input.replace(/\r\n?/g, "\n").split("\n");
  const out: MarkdownLine[] = [];
  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i];
    const trimmed = raw.trimStart();
    let m: RegExpMatchArray | null;
    if ((m = trimmed.match(TODO_RE))) {
      out.push({ kind: "todo", spans: parseInlineMarkdown(m[1]) });
    } else if ((m = trimmed.match(DONE_RE))) {
      out.push({ kind: "done", spans: parseInlineMarkdown(m[1]) });
    } else if ((m = trimmed.match(BULLET_RE))) {
      out.push({ kind: "bullet", spans: parseInlineMarkdown(m[1]) });
    } else if ((m = trimmed.match(ORDERED_RE))) {
      out.push({ kind: "ordered", marker: m[1], spans: parseInlineMarkdown(m[2]) });
    } else {
      out.push({ kind: "text", spans: parseInlineMarkdown(raw) });
    }
  }
  return out;
}

export function markdownVisibleLength(lines: MarkdownLine[] | InlineSpan[]): number {
  let len = 0;
  for (let i = 0; i < lines.length; i++) {
    const item = lines[i];
    if ("spans" in item) {
      if (i > 0) len += 1;
      for (let j = 0; j < item.spans.length; j++) len += item.spans[j].text.length;
    } else {
      len += item.text.length;
    }
  }
  return len;
}

function appendInlineSpans(parent: Node, spans: InlineSpan[], remaining: { left: number }, mutedStrike = false): void {
  for (let i = 0; i < spans.length && remaining.left > 0; i++) {
    const sp = spans[i];
    const chunk = sp.text.length <= remaining.left ? sp.text : sp.text.slice(0, remaining.left);
    remaining.left -= chunk.length;
    if (!chunk) continue;

    if (sp.code) {
      const el = document.createElement("code");
      el.className = "md-code";
      el.textContent = chunk;
      parent.appendChild(el);
    } else if (sp.href) {
      const a = document.createElement("a");
      a.className = "md-link";
      a.href = sp.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = chunk;
      parent.appendChild(a);
    } else if (sp.bold || sp.italic || sp.strike || mutedStrike) {
      let el: HTMLElement;
      if (sp.bold && sp.italic) {
        const strong = document.createElement("strong");
        const em = document.createElement("em");
        em.textContent = chunk;
        strong.appendChild(em);
        el = strong;
      } else if (sp.bold) {
        el = document.createElement("strong");
        el.textContent = chunk;
      } else if (sp.italic) {
        el = document.createElement("em");
        el.textContent = chunk;
      } else {
        el = document.createElement("del");
        el.textContent = chunk;
      }
      parent.appendChild(el);
    } else {
      parent.appendChild(document.createTextNode(chunk));
    }
  }
}

/**
 * Safely renders parsed Markdown lines (or inline spans) into a DOM container using textContent only (zero innerHTML).
 * Optional `maxChars` reveals only the first N visible characters for smooth typewriter animations.
 */
export function renderMarkdownToDom(
  container: HTMLElement,
  input: MarkdownLine[] | InlineSpan[],
  maxChars = Infinity
): void {
  container.textContent = "";
  const remaining = { left: maxChars };
  const frag = document.createDocumentFragment();

  if (input.length === 0) return;

  if (!("spans" in input[0])) {
    appendInlineSpans(frag, input as InlineSpan[], remaining);
    container.appendChild(frag);
    return;
  }

  const lines = input as MarkdownLine[];
  const hasBlockKinds = lines.length > 1 || lines.some((l) => l.kind !== "text");

  if (!hasBlockKinds) {
    appendInlineSpans(frag, lines[0].spans, remaining);
    container.appendChild(frag);
    return;
  }

  for (let i = 0; i < lines.length && remaining.left > 0; i++) {
    const line = lines[i];
    if (i > 0) {
      remaining.left -= 1;
      if (remaining.left <= 0) break;
    }
    if (line.kind === "text" && line.spans.length === 0) {
      const gap = document.createElement("div");
      gap.className = "md-gap";
      frag.appendChild(gap);
      continue;
    }
    const row = document.createElement("div");
    row.className = line.kind === "text" ? "md-line" : `md-line md-${line.kind}`;

    if (line.kind === "bullet") {
      const m = document.createElement("span");
      m.className = "md-marker";
      m.textContent = "•";
      row.appendChild(m);
    } else if (line.kind === "ordered") {
      const m = document.createElement("span");
      m.className = "md-marker";
      m.textContent = line.marker ?? "1.";
      row.appendChild(m);
    } else if (line.kind === "todo" || line.kind === "done") {
      const box = document.createElement("span");
      box.className = line.kind === "done" ? "md-check done" : "md-check";
      box.textContent = line.kind === "done" ? "✓" : "";
      row.appendChild(box);
    }

    const content = document.createElement("span");
    appendInlineSpans(content, line.spans, remaining, line.kind === "done");
    row.appendChild(content);
    frag.appendChild(row);
  }

  container.appendChild(frag);
}
