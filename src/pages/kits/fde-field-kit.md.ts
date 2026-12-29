import type { APIRoute } from 'astro';
import { SITE } from '../../data/maintainer';
import { getTemplates } from '../../lib/templates';
import { absolutizeLinks, dropBodyH1 } from '../../lib/story-body';

export const GET: APIRoute = async () => {
  const templates = await getTemplates();
  const toc = templates.map((t) => `${t.order}. [${t.title}](#template-${t.order}-${t.slug}) — ${t.phaseLabel}`);
  const sections = templates.map((t) => {
    const body = absolutizeLinks(dropBodyH1(t.body), SITE.url);
    const notice = t.legalNotice
      ? '\n> **Notice:** Operational starter template — not legal or security advice. Have qualified counsel review before signing.\n'
      : '';
    return [
      `## Template ${t.order}: ${t.title} {#template-${t.order}-${t.slug}}`,
      '',
      `- **Phase:** ${t.phaseLabel}`,
      `- **Audience:** ${t.audience}`,
      `- **When to use:** ${t.whenToUse}`,
      `- **Prevents:** ${t.prevents}`,
      `- **Standalone URL:** ${SITE.url}${t.href}`,
      `- **Markdown URL:** ${SITE.url}${t.mdHref}`,
      notice,
      body,
      '',
      '---',
      '',
    ].join('\n');
  });

  const text = [
    '# FDE Field Kit — All 10 Engagement Templates',
    '',
    `> Source: ${SITE.url}/templates · Maintained by Tier4 Intelligence & DutyGraph · License: CC BY 4.0`,
    '',
    '> **Disclaimer:** Operational starter templates for enterprise AI engagements. Templates covering legal, commercial, security, or governance clauses are not legal advice—have qualified counsel review before signing.',
    '',
    '## Contents',
    '',
    ...toc,
    '',
    '---',
    '',
    ...sections,
    `Golden Eval Starter Pack (CSV): ${SITE.url}/kits/golden-eval-starter.csv`,
    `Golden Eval Starter Pack (JSON): ${SITE.url}/kits/golden-eval-starter.json`,
    `Claude Code Skill / CLAUDE.md: ${SITE.url}/kits/fde-stories-claude-skill.md`,
    `Cursor Rules (.cursorrules): ${SITE.url}/kits/fde-stories.cursorrules`,
    '',
  ].join('\n');

  return new Response(text, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
