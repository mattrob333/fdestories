import type { APIRoute } from 'astro';
import { vocabulary, withAnalysis } from '../../lib/explorer-graph';
import { encodeExplorer } from '../../lib/explorer-payload';
import { getStories, toExplorerStory } from '../../lib/stories';

export const GET: APIRoute = async () => {
  const stories = (await getStories()).map(s => withAnalysis(toExplorerStory(s)));
  return new Response(JSON.stringify(encodeExplorer(stories, vocabulary)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
