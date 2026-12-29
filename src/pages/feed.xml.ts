import type { APIRoute } from 'astro';
import { SITE } from '../data/maintainer';
import { getStories } from '../lib/stories';
import { isFullDate } from '../lib/text';

const xml = (s: string) =>
  s.replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const stories = (await getStories())
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) {
        if (!a.date) return 1;
        if (!b.date) return -1;
        return a.date < b.date ? 1 : -1;
      }
      return (a.tier ?? 9) - (b.tier ?? 9) || a.id.localeCompare(b.id);
    })
    .slice(0, 50);

  const items = stories
    .map((s) => {
      const link = `${SITE.url}${s.href}`;
      const tier = s.tier ? `T${s.tier}` : 'Unrated';
      const pubDate = isFullDate(s.date)
        ? `\n      <pubDate>${new Date(`${s.date}T12:00:00Z`).toUTCString()}</pubDate>`
        : '';
      const desc = `${s.data.summary} (${s.data.organization} · ${tier} · Source: ${s.data.url})`;
      return [
        '    <item>',
        `      <title>${xml(s.data.title)}</title>`,
        `      <link>${xml(link)}</link>`,
        `      <guid isPermaLink="true">${xml(link)}</guid>`,
        `      <description>${xml(desc)}</description>${pubDate}`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(SITE.name)}</title>
    <link>${xml(SITE.url)}/</link>
    <description>${xml(SITE.description)}</description>
    <language>en-us</language>
    <atom:link href="${xml(SITE.url)}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
