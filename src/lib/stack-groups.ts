import mapping from '../../content/taxonomy_groups.json';
import type { FacetOption } from './filter';

export interface StackGroup { id: string; label: string; options: FacetOption[] }

export function stackGroups(platforms: FacetOption[], types: FacetOption[]): StackGroup[] {
  const assignment = new Map(mapping.groups.flatMap(g => g.platforms.map(slug => [slug, g.id] as const)));
  const groups = mapping.groups.map(({ id, label }) => ({
    id, label, options: platforms.filter(p => assignment.get(p.slug) === id),
  }));
  const missing = platforms.filter(p => !assignment.has(p.slug));
  if (missing.length) groups.push({ id: 'ungrouped', label: 'Not yet grouped', options: missing });
  if (types.length) groups.push({ id: 'types', label: 'Solution types', options: types });
  return groups.filter(group => group.options.length);
}
