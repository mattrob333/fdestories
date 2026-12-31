import { SITE } from '../data/maintainer';
import { analysis, type ExplorerState, type ExplorerStory } from './filter';
import { parse, serialize } from './url-state';

type Right = [source: string, status: string, eligible: boolean];
export interface RightsFile { v: 1; rows: Record<string, Right> }
const STATUSES = new Set(['unknown', 'licensed', 'public-domain', 'permission-granted']);

export function readRights(file: unknown): RightsFile['rows'] {
  if (!file || typeof file !== 'object' || !('v' in file) || file.v !== 1
    || !('rows' in file) || !file.rows || typeof file.rows !== 'object' || Array.isArray(file.rows)) {
    throw new Error('Invalid rights file');
  }
  for (const row of Object.values(file.rows)) {
    if (!Array.isArray(row) || row.length !== 3 || typeof row[0] !== 'string'
      || !/^https?:\/\//.test(row[0]) || !new URL(row[0]).hostname || !STATUSES.has(row[1])
      || typeof row[2] !== 'boolean' || (row[2] && row[1] === 'unknown')) {
      throw new Error('Invalid rights row');
    }
  }
  return file.rows as RightsFile['rows'];
}

// This projection is the entire public export. Never spread a story or graph link here.
export const COLUMNS = [
  'id', 'title', 'organization', 'author', 'date', 'story_url', 'source_url', 'source_type',
  'evidence_tier', 'industries', 'problem_types', 'platforms', 'software_types', 'engagement_phases',
  'graph_status', 'deployment_cluster', 'severity', 'earliest_detection_phase', 'lead_root_cause',
  'root_causes', 'reported_root_causes', 'solution_patterns', 'implemented_solution_patterns',
  'eval_test_count', 'custom_glue_count', 'usage_rights_status', 'training_eligible',
] as const;
type Cell = string | number | boolean | string[] | null;

function project(s: ExplorerStory, [source, status, eligible]: Right, platforms: ReadonlySet<string>) {
  const g = analysis(s);
  return {
    id: s.id, title: s.title, organization: s.org, author: s.author, date: s.date || null,
    story_url: `${SITE.url}/stories/${s.id}`, source_url: source, source_type: s.source,
    evidence_tier: s.tier ? `T${s.tier}` : null, industries: s.industries, problem_types: s.problems,
    platforms: s.software.filter(id => platforms.has(id)),
    software_types: s.software.filter(id => !platforms.has(id)), engagement_phases: s.phases,
    graph_status: s.g?.status ?? 'unextracted', deployment_cluster: g?.cluster ?? null,
    severity: g?.severity ?? null, earliest_detection_phase: g?.detect ?? null,
    lead_root_cause: g?.causes[0]?.id ?? null, root_causes: g?.causes.map(c => c.id) ?? null,
    reported_root_causes: g?.causes.filter(c => c.reported).map(c => c.id) ?? null,
    solution_patterns: g?.fixes.map(f => f.id) ?? null,
    implemented_solution_patterns: g?.fixes.filter(f => f.implemented).map(f => f.id) ?? null,
    eval_test_count: g?.evals ?? null, custom_glue_count: g?.glue ?? null,
    usage_rights_status: status, training_eligible: eligible,
  } satisfies Record<typeof COLUMNS[number], Cell>;
}

function notice(count: number, unknown: number, eligible: number) {
  const rights = count === 1
    ? `Usage rights are ${unknown ? 'unknown' : 'recorded'} for this story.`
    : `Usage rights are unknown for ${unknown} of these ${count} stories.`;
  const training = eligible
    ? `${eligible} marked eligible. Verify clearance separately before any model training.`
    : count === 1 ? 'It is not cleared for model training.' : 'None are cleared for model training.';
  return `${rights} ${training} This is a list of links and labels, not a training set.`;
}

export function exportView(matches: ExplorerStory[], state: ExplorerState, file: unknown, platforms: ReadonlySet<string>) {
  const rights = readRights(file);
  const seen = new Set<string>();
  let unknown = 0;
  let eligible = 0;
  const stories = matches.map(s => {
    if (!Object.hasOwn(rights, s.id) || seen.has(s.id)) throw new Error('Mismatched export data');
    seen.add(s.id);
    const row = rights[s.id];
    if (row[1] === 'unknown') unknown++;
    if (row[2]) eligible++;
    return project(s, row, platforms);
  });
  const query = serialize(state);
  return {
    view_url: `${SITE.url}/${query}#explorer`, filters: parse(query), count: stories.length,
    rights_notice: notice(stories.length, unknown, eligible), stories,
  };
}

export type View = ReturnType<typeof exportView>;

function csvCell(value: Cell) {
  let cell = Array.isArray(value) ? value.join('|') : String(value ?? '');
  if (/^ *[=+\-@\t\r\n]/.test(cell)) cell = "'" + cell;
  return /[",\r\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell;
}

export function toCsv(view: View) {
  const lines = [COLUMNS.join(','), ...view.stories.map(row => COLUMNS.map(key => csvCell(row[key])).join(','))];
  return '\uFEFF' + lines.join('\r\n') + '\r\n';
}
