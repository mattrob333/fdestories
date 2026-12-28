import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stem = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');
const isoDate = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v == null ? 'unknown' : String(v)),
  z.string().regex(/^(\d{4}(-\d{2}(-\d{2})?)?|unknown)$/),
);
const slugs = z.array(z.string()).default([]);

const stories = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/stories', generateId: stem }),
  schema: z.object({
    id: z.string(), title: z.string(), author: z.string(), organization: z.string(),
    date: isoDate, url: z.string().url().regex(/^https?:\/\//), source_type: z.string(),
    industries: slugs, problem_types: slugs, software_types: slugs,
    platforms_used: slugs, engagement_phases: slugs,
    summary: z.string(), key_takeaways: z.array(z.string()).default([]),
    evidence_tier: z.string().regex(/^T[1-5](-[a-z0-9-]+)?$/).optional(),
    evidence_note: z.string().optional(),
    usage_rights_status: z.string().default('unknown'),
    training_eligible: z.boolean().default(false),
    assumption_vs_reality: z.union([
      z.string(), z.object({ expected: z.string(), happened: z.string() }),
    ]).optional(),
  }),
});

const playbooks = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/playbooks', generateId: stem }),
  schema: z.object({
    title: z.string().optional(), summary: z.string().optional(),
    date: isoDate.optional(), order: z.number().optional(),
    problem_types: slugs, software_types: slugs,
  }).passthrough(),
});

export const collections = { stories, playbooks };
