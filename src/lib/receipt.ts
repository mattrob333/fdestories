import { SITE } from '../data/maintainer';
import type { StoryGraph } from './graph';
import type { Story } from './stories';
import { cut } from './text';

type Citation = Pick<Story, 'href' | 'tier'> & {
  data: Pick<Story['data'], 'organization' | 'title' | 'summary' | 'url'>;
};

export function primaryFix(graph: StoryGraph) {
  return graph.solution_patterns.find((s) => s.fix_status === 'implemented')
    ?? graph.solution_patterns.find((s) => s.fix_status === 'suggested');
}

const singleLine = (s: string) => s.replace(/\s+/g, ' ').trim();
const markdown = (s: string) => singleLine(s).replace(/[\\`*_{}[\]()<>|~]/g, '\\$&');
const destination = (s: string) => s.replace(/[()<>\s]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());

export function receipt(story: Citation, graph: StoryGraph | null, format: 'pr' | 'text'): string {
  const pr = format === 'pr';
  const text = pr ? markdown : singleLine;
  const { data, tier } = story;
  const canonical = SITE.url + story.href;
  const field = (title: string, value: string) => pr ? `> **${title}:** ${value}` : `${title}: ${value}`;
  const failure = cut(graph?.failure_mode.trim() || data.summary.trim() || data.title, 240);
  const label = tier ? 'T' + tier : 'Unrated';
  const lines = [field(
    `Field precedent (${label}, ${text(data.organization)})`,
    text(failure) + (tier && tier <= 2 ? '' : ' Not independently verified.'),
  )];
  if (graph) {
    const fix = primaryFix(graph);
    if (fix?.label.trim()) {
      const title = fix.fix_status === 'implemented' ? 'Fix the team implemented' : 'Suggested fix (not reported as implemented)';
      lines.push(field(title, text(fix.label)));
    }
    if (graph.eval_tests[0]?.trim()) lines.push(field('Test to run', text(graph.eval_tests[0])));
  }
  lines.push(pr
    ? `> [FDE Stories](${destination(canonical)}) · [Original source](${destination(data.url)})`
    : `FDE Stories: ${canonical}\nOriginal source: ${data.url}`);
  return lines.join('\n');
}
