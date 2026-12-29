import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface FdeJob {
  id: string;
  title: string;
  company: string;
  company_domain: string;
  location: string;
  country: string;
  work_mode: 'Remote' | 'Hybrid' | 'On-site' | 'Unspecified';
  employment_type: string;
  salary_display: string;
  salary_min: number | null;
  salary_max: number | null;
  posted_at: string;
  ats: string;
  direct_ats: boolean;
  apply_url: string;
  skills: string[];
  sector: string;
  source: string;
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
      jobs: [],
    };
  }
  return JSON.parse(readFileSync(path, 'utf8')) as JobsFeed;
}
