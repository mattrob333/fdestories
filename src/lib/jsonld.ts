import { SITE } from '../data/maintainer';
import type { Playbook } from './playbooks';
import type { Story } from './stories';
import type { Template } from './templates';
import { storyTags } from './tags';
import { cut, isFullDate } from './text';

const OG_IMAGE = `${SITE.url}/og-default.png`;
const CONTENT_LICENSE = 'https://creativecommons.org/licenses/by/4.0/';

/** Safe inside a script element: a closing tag in the data cannot end it. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export const publisher = () => ({
  '@type': 'Organization',
  name: 'Tier4 Intelligence',
  url: SITE.tier4,
});

export const abs = (path: string) => (path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`);

export function websiteJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE.name,
      url: `${SITE.url}/`,
      description: SITE.description,
      publisher: publisher(),
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    },
    { '@context': 'https://schema.org', ...publisher() },
  ];
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/**
 * The page is ours, so author and publisher are the publishing organization.
 * The person who wrote the source is credited on the source, under isBasedOn.
 */
export function storyJsonLd(story: Story, description: string) {
  const d = story.data;
  const tags = storyTags(story);
  const sameAsOrg = d.author.trim().toLowerCase() === d.organization.trim().toLowerCase();
  const source: Record<string, unknown> = {
    '@type': 'CreativeWork',
    url: d.url,
    author: { '@type': sameAsOrg ? 'Organization' : 'Person', name: d.author },
  };
  if (isFullDate(d.date)) source.datePublished = d.date;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cut(d.title, 110),
    description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(story.href) },
    image: OG_IMAGE,
    about: [...tags.problems, ...tags.platforms, ...tags.softwareTypes, ...tags.industries].map((t) => t.label),
    license: CONTENT_LICENSE,
    author: publisher(),
    publisher: publisher(),
    isBasedOn: source,
  };
}

export function playbookJsonLd(playbook: Playbook, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cut(playbook.title, 110),
    description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(playbook.href) },
    image: OG_IMAGE,
    license: CONTENT_LICENSE,
    author: publisher(),
    publisher: publisher(),
  };
}

export function templateJsonLd(template: Template, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cut(template.title, 110),
    description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(template.href) },
    image: OG_IMAGE,
    license: CONTENT_LICENSE,
    author: publisher(),
    publisher: publisher(),
  };
}

export function collectionJsonLd(opts: { name: string; description: string; path: string; itemPaths: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    isPartOf: { '@type': 'WebSite', name: SITE.name, url: `${SITE.url}/` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: opts.itemPaths.length,
      itemListElement: opts.itemPaths.slice(0, 100).map((path, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: abs(path),
      })),
    },
  };
}
