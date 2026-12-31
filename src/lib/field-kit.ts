import { SITE } from '../data/maintainer';
import type { StoryGraph } from './graph';
import { tagLabel } from './labels';
import { primaryFix } from './receipt';
import type { Story } from './stories';
import type { Template } from './templates';

export const KIT_TITLE = 'Take this to your project';
export const EXTRACTION_NOTE = 'Extracted by FDE Stories from the source account.';

export function fieldKit(story: Story, graph: StoryGraph, templates: readonly Template[]) {
  const fix = primaryFix(graph);
  const template = fix && templates.find((t) => t.slug === fix.related_template_slug);
  if (fix && !template) {
    throw new Error(`Story ${story.id}: unresolved template for ${fix.id} (${fix.related_template_slug ?? 'missing slug'})`);
  }
  const { platforms_used, software_types } = story.data;
  const slug = platforms_used[0] ?? software_types[0];
  const params = new URLSearchParams();
  if (slug) params.set('software', slug);
  if (story.tier !== 1 && story.tier !== 2) params.set('tier', 'all');
  const href = '/evals' + (params.size ? '?' + params : '');
  const label = slug ? 'All tests for ' + tagLabel(platforms_used.length ? 'platform' : 'software', slug) : 'See all tests';
  const tests = graph.eval_tests.filter((s) => s.trim());
  const groups = [
    { title: 'Tests to run', items: tests, tests: true },
    { title: 'Constraints in this deployment', items: graph.constraints, tests: false },
    { title: 'What the team had to build', items: graph.custom_glue_built, tests: false },
  ].filter((group) => group.items.length);
  return { groups, href, label, template };
}

export function kitMarkdown(kit: ReturnType<typeof fieldKit>): string[] {
  const lines = ['## ' + KIT_TITLE, '', EXTRACTION_NOTE, ''];
  for (const group of kit.groups) {
    lines.push('### ' + group.title, '', ...group.items.map((value) => '- ' + value), '');
    if (group.tests) lines.push(`[${kit.label}](${SITE.url}${kit.href})`, '');
  }
  const { template } = kit;
  if (template) {
    lines.push('### Template for this failure', '',
      `[${template.title}](${SITE.url}${template.href})`, '', template.prevents, '');
  }
  return lines;
}
