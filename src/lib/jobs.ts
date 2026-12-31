import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface MatchedStoryRef {
  id: string;
  title: string;
  tier: number;
  reason: string;
}

export interface FdeJob {
  id: string;
  title: string;
  company: string;
  company_domain: string;
  location: string;
  country: string;
  work_mode: 'Remote' | 'Hybrid' | 'On-site' | 'Unspecified';
  employment_type: string;
  seniority?: 'Junior' | 'Mid' | 'Senior' | 'Staff/Principal' | 'Lead/Manager' | 'Unspecified';
  salary_display: string;
  salary_min: number | null;
  salary_max: number | null;
  posted_at: string;
  last_seen_at?: string;
  verified_ats_at?: string;
  ats: string;
  direct_ats: boolean;
  source_kind?: 'direct_ats' | 'employer_site' | 'aggregator';
  apply_url: string;
  skills: string[];
  platforms?: string[];
  sector: string;
  summary?: string;
  ghost_score?: number | null;
  ghost_score_provider?: string;
  matched_stories?: MatchedStoryRef[];
  matched_problems?: string[];
  source: string;
}

export interface FeaturedFdeJob {
  id: string;
  title: string;
  company: string;
  location?: string;
  work_mode?: 'Remote' | 'Hybrid' | 'On-site' | 'Unspecified';
  salary_display?: string;
  ats?: string;
  apply_url: string;
  summary?: string;
  sponsor: string;
  starts_at?: string;
  ends_at?: string;
  verified_ats_at?: string;
}

export interface JobsFeed {
  updated_at: string;
  window_days: number;
  sources: string[];
  total_count: number;
  company_count: number;
  remote_count: number;
  salary_count: number;
  direct_ats_count: number;
  skills_count?: number;
  seniority_count?: number;
  sector_count?: number;
  verified_ats_count?: number;
  jobs: FdeJob[];
}

export function getJobsFeed(): JobsFeed {
  const path = join(process.cwd(), 'content', 'jobs.json');
  if (!existsSync(path)) {
    return {
      updated_at: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
      window_days: 30,
      sources: [],
      total_count: 0,
      company_count: 0,
      remote_count: 0,
      salary_count: 0,
      direct_ats_count: 0,
      skills_count: 0,
      seniority_count: 0,
      sector_count: 0,
      verified_ats_count: 0,
      jobs: [],
    };
  }
  return JSON.parse(readFileSync(path, 'utf8')) as JobsFeed;
}

export function getFeaturedJobs(): FeaturedFdeJob[] {
  const path = join(process.cwd(), 'content', 'featured_jobs.json');
  if (!existsSync(path)) return [];
  try {
    const raw = JSON.parse(readFileSync(path, 'utf8')) as { featured?: FeaturedFdeJob[] };
    const list = Array.isArray(raw.featured) ? raw.featured : [];
    const today = new Date().toISOString().slice(0, 10);
    return list.filter((item) => {
      if (!item || !item.id || !item.title || !item.company || !item.apply_url || !item.sponsor) return false;
      if (item.ends_at && item.ends_at < today) return false;
      return true;
    }).slice(0, 2);
  } catch {
    return [];
  }
}
