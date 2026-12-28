import type { APIRoute } from 'astro';
import type { ExplorerData } from '../../lib/filter';
import { getStories, toExplorerStory } from '../../lib/stories';

/** Every story in default order, compact. The explorer filters this in the browser. */
export const GET: APIRoute = async () => {
  const data: ExplorerData = { v: 1, stories: (await getStories()).map(toExplorerStory) };
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
