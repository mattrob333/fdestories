import type { APIRoute } from 'astro';
import { buildCatalog } from '../../../lib/catalog';
import { requireGraphData } from '../../../lib/graph';
import { getStories } from '../../../lib/stories';

export const GET: APIRoute = async () =>
  Response.json(buildCatalog(await getStories(), requireGraphData()).manifest);
