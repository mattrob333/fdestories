import type { APIRoute } from 'astro';
import type { RightsFile } from '../../lib/explorer-export';
import { getStories } from '../../lib/stories';

export const GET: APIRoute = async () => {
  const rows: RightsFile['rows'] = Object.create(null);
  const stories = [...await getStories()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
  for (const { id, data } of stories) {
    rows[id] = [data.url, data.usage_rights_status, data.training_eligible];
  }
  return new Response(JSON.stringify({ v: 1, rows } satisfies RightsFile), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
