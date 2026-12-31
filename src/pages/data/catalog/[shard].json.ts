import type { APIRoute } from 'astro';
import { buildCatalog } from '../../../lib/catalog';
import { requireGraphData } from '../../../lib/graph';
import { getStories } from '../../../lib/stories';

export async function getStaticPaths() {
  const { shards } = buildCatalog(await getStories(), requireGraphData());
  return [...shards].map(([shard, data]) => ({ params: { shard }, props: { data } }));
}

export const GET: APIRoute = ({ props }) => Response.json(props.data);
