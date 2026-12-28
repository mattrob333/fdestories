import type { MarkdownHeading } from 'astro';
import type { Story } from './stories';
import { firstSentence, stripMarkdown } from './text';

export interface BodySection { heading: string; text: string }

/** Splits a raw Markdown body on level-2 headings. Text before the first one is dropped. */
export function splitSections(body: string): BodySection[] {
  const parts = body.replace(/\r\n/g, '\n').split(/^## +/m).slice(1);
  return parts.map((part) => {
    const nl = part.indexOf('\n');
    return nl === -1
      ? { heading: part.trim(), text: '' }
      : { heading: part.slice(0, nl).trim(), text: part.slice(nl + 1).trim() };
  });
}

const RE = {
  context: /^(overview|context)/i,
  contrast: /^what they expected/i,
  problems: /^(problems|obstacles|what went wrong)/i,
  fixes: /^(solutions|fixes|how they|how to respond)/i,
};

/** Lines the distiller writes when the source says nothing. A section holding only one of these is dropped. */
const PLACEHOLDERS = [
  /^no quantified before\/after metrics stated/i,
  /^no separate obstacle list stated/i,
  /^no explicit fix reported/i,
];

export const isPlaceholder = (plainText: string): boolean => {
  const lines = plainText.split(/\n+/).map((l) => l.replace(/^[\s\-*+\d.]+/, '').trim()).filter(Boolean);
  return lines.length === 1 && PLACEHOLDERS.some((re) => re.test(lines[0]!));
};

export type Contrast =
  | { kind: 'pair'; expected: string; happened: string }
  | { kind: 'statement'; text: string }
  | null;

/** Only what the content states. Nothing here is inferred. */
export function getContrast(story: Story): Contrast {
  const avr = story.data.assumption_vs_reality;
  if (avr && typeof avr === 'object') {
    const expected = avr.expected.trim();
    const happened = avr.happened.trim();
    if (expected && happened) return { kind: 'pair', expected, happened };
    const one = expected || happened;
    if (one) return { kind: 'statement', text: one };
  } else if (typeof avr === 'string' && avr.trim()) {
    return { kind: 'statement', text: avr.trim() };
  }
  const section = splitSections(story.body).find((s) => RE.contrast.test(s.heading));
  const text = section ? stripMarkdown(section.text) : '';
  return text ? { kind: 'statement', text } : null;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

/** On a brief story, the lede is skipped when it would repeat the opening of Context. */
export function ledeRepeatsContext(story: Story): boolean {
  const context = splitSections(story.body).find((s) => RE.context.test(s.heading));
  if (!context) return false;
  const a = norm(firstSentence(story.data.summary));
  const b = norm(firstSentence(stripMarkdown(context.text)));
  return a !== '' && a === b;
}

/** Takeaways plus the problems and fixes text, as plain text, for full-text search. */
export function searchText(story: Story, cap: number): string {
  const parts = [...story.data.key_takeaways];
  for (const s of splitSections(story.body)) {
    if (RE.problems.test(s.heading) || RE.fixes.test(s.heading)) {
      const text = stripMarkdown(s.text);
      if (!isPlaceholder(text)) parts.push(text);
    }
  }
  const text = parts.join(' ').replace(/\s+/g, ' ').trim();
  if (text.length <= cap) return text;
  const slice = text.slice(0, cap);
  const at = slice.lastIndexOf(' ');
  return at > 0 ? slice.slice(0, at) : slice;
}

const htmlToText = (html: string) =>
  html
    .replace(/<\/(p|li|h[1-6]|tr|div)>/g, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .trim();

/**
 * Drops problems, fixes, and outcomes sections that hold only a distiller placeholder.
 * Sections come from rehypeSections and are never nested; raw HTML in a story is escaped
 * before this runs, so a literal closing tag cannot appear inside one.
 */
export function processStoryHtml(html: string, headings: MarkdownHeading[]) {
  const dropped = new Set<string>();
  const out = html.replace(
    /<section data-kind="(problems|fixes|outcomes)">([\s\S]*?)<\/section>/g,
    (whole, _kind: string, inner: string) => {
      const withoutHeading = inner.replace(/<h2[^>]*>[\s\S]*?<\/h2>/, '');
      if (!isPlaceholder(htmlToText(withoutHeading))) return whole;
      for (const m of inner.matchAll(/<h[2-6] id="([^"]+)"/g)) dropped.add(m[1]!);
      return '';
    },
  );
  return { html: out, headings: headings.filter((h) => !dropped.has(h.slug)) };
}

/** Rewrites site links in raw Markdown to absolute .md URLs, for the raw Markdown endpoints. */
export function absolutizeLinks(md: string, site: string): string {
  return md.replace(/\]\(\s*<?([^)\s>]+)>?/g, (whole, url: string) => {
    const m =
      /^(?:https?:\/\/(?:www\.)?fdestories\.com)?(?:\.\.?\/)*\/?(entries|stories|playbooks)\/([^/#?]+?)(?:\.md)?(#.*)?$/.exec(url);
    if (!m) return whole;
    const base = m[1] === 'playbooks' ? 'playbooks' : 'stories';
    return `](${site}/${base}/${m[2]}.md${m[3] ?? ''}`;
  });
}

/** Removes a leading H1 from a raw body, because the endpoint writes its own. */
export const dropBodyH1 = (body: string) => body.replace(/\r\n/g, '\n').replace(/^\s*# [^\n]*\n+/, '').trim();
