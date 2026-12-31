import type { APIRoute } from 'astro';
import { buildEvalData } from '../../lib/eval-data';
import { requireGraphData } from '../../lib/graph';
import { getStories } from '../../lib/stories';

export const GET: APIRoute = async () =>
  Response.json(buildEvalData(requireGraphData(), await getStories()));
