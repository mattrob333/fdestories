/** Cuts at a word boundary and adds an ellipsis when something was removed. */
export function cut(input: string, max: number): string {
  const s = input.replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const slice = s.slice(0, max - 1);
  const at = slice.lastIndexOf(' ');
  const head = (at > max * 0.5 ? slice.slice(0, at) : slice).replace(/[\s,;:.·–—-]+$/, '');
  return `${head}…`;
}

/** Markdown to plain text: good enough for search text, descriptions, and word counts. */
export function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s{0,3}>\s?/gm, '')
    .replace(/^\s*([-*+]|\d+\.)\s+/gm, '')
    .replace(/^\s*\|?[\s:|-]{3,}\|?\s*$/gm, ' ')
    .replace(/\|/g, ' ')
    .replace(/(\*\*|__|\*|_|`|~~)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const wordCount = (md: string): number => {
  const t = stripMarkdown(md);
  return t ? t.split(' ').length : 0;
};

export const readingMinutes = (words: number): number => Math.max(1, Math.round(words / 220));

export function firstSentence(text: string): string {
  const s = text.replace(/\s+/g, ' ').trim();
  const m = /^.*?[.!?](?=\s|$)/.exec(s);
  return (m ? m[0] : s).trim();
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Accepts YYYY, YYYY-MM, YYYY-MM-DD, "unknown", or "". Never guesses a missing part. */
export function formatDate(date: string): string {
  const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(date);
  if (!m) return 'Date unknown';
  const [, y, mo, d] = m;
  const month = mo ? MONTHS[Number(mo) - 1] : undefined;
  if (month && d) return `${Number(d)} ${month} ${y}`;
  if (month) return `${month} ${y}`;
  return y!;
}

export const isFullDate = (date: string) => /^\d{4}-\d{2}-\d{2}$/.test(date);

export const plural = (n: number, one: string, many = `${one}s`) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`;

/** "A", "A and B", "A, B, and C". */
export function listPhrase(items: string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

/** The suffix is added only when the whole title still fits in 65 characters. */
export function pageTitle(title: string): string {
  const full = `${title} | FDE Stories`;
  return full.length <= 65 ? full : title;
}

/** Escapes text for use inside HTML built as a string. */
export const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
