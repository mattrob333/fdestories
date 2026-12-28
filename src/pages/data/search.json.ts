import type { APIRoute } from 'astro';
import { getStories } from '../../lib/stories';
import { searchText } from '../../lib/story-body';

/** Body text by story ID. The per-story cap shrinks as the corpus grows, so the file stays bounded. */
export const GET: APIRoute = async () => {
  const stories = await getStories();
  const cap = Math.min(1200, Math.floor(2_400_000 / Math.max(1, stories.length)));
  const out: Record<string, string> = {};
  for (const story of stories) out[story.id] = searchText(story, cap);
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
