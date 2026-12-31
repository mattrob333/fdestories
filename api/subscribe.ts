// Vercel Serverless Function: POST /api/subscribe
// Wires fdestories.com email gates to Resend (Audience + instant deliverable email + team alert)
// and Attio CRM (Person upsert + context note). Zero extra npm dependencies.

const SITE_URL = 'https://fdestories.com';
const MAX_BODY_BYTES = 20_000;
const REQUEST_TIMEOUT_MS = 8_000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_OFFERS = [
  'starter-kit',
  'premortem-report',
  'cs-review',
  'dutygraph-pilot',
  'risk-brief',
  'job-alerts',
  'weekly-brief',
  'employer-featured',
  'employer-assessment',
] as const;
export type SubscribeOffer = (typeof ALLOWED_OFFERS)[number];

const ALLOWED_LISTS = ['weekly-brief', 'fde-jobs', '7-day-course', 'starter-kit'] as const;
type ListId = (typeof ALLOWED_LISTS)[number];

export interface MissingCheckItem {
  short: string;
  weight?: number;
  mondayAction: string;
  templateSlug?: string;
  templateTitle?: string;
}

export interface MatchedStoryItem {
  id: string;
  title: string;
  org?: string;
  tier?: number;
}

export interface RecommendedTemplateItem {
  slug: string;
  title: string;
  reason?: string;
}

export interface SubscribePayload {
  pastedSummary?: string;
  detectedIndustry?: string;
  detectedPattern?: string;
  detectedPlatforms?: string[];
  score?: number;
  band?: string;
  missingChecks?: MissingCheckItem[];
  matchedStories?: MatchedStoryItem[];
  recommendedTemplates?: RecommendedTemplateItem[];
  jobFilterLabel?: string;
  company?: string;
  roleUrl?: string;
  inquiryNote?: string;
  unverifiedChecks?: string[];
}

interface NormalizedSubscription {
  email: string;
  offer: SubscribeOffer;
  lists: ListId[];
  source: string;
  payload: SubscribePayload;
}

export interface ApiRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

export interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(code: number): ApiResponse;
  json(data: unknown): unknown;
  end?(chunk?: string): unknown;
}

export interface ProcessResult {
  status: number;
  body: Record<string, unknown>;
}

type FetchLike = typeof fetch;

const DEFAULT_LISTS_BY_OFFER: Record<SubscribeOffer, ListId[]> = {
  'starter-kit': ['weekly-brief', 'starter-kit'],
  'premortem-report': ['weekly-brief', 'starter-kit'],
  'cs-review': ['weekly-brief', 'starter-kit'],
  'dutygraph-pilot': ['weekly-brief'],
  'risk-brief': ['weekly-brief', 'starter-kit'],
  'job-alerts': ['fde-jobs', 'starter-kit'],
  'weekly-brief': ['weekly-brief', 'starter-kit'],
  'employer-featured': ['weekly-brief'],
  'employer-assessment': ['weekly-brief'],
};

function cleanText(val: unknown, max: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
}

function cleanSlug(val: unknown, max = 120): string {
  const s = cleanText(val, max);
  return /^[a-z0-9][a-z0-9_-]*$/i.test(s) ? s : '';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizePayload(raw: unknown): SubscribePayload {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const obj = raw as Record<string, unknown>;
  const out: SubscribePayload = {};

  const pastedSummary = cleanText(obj.pastedSummary, 1200);
  if (pastedSummary) out.pastedSummary = pastedSummary;

  const detectedIndustry = cleanText(obj.detectedIndustry, 80);
  if (detectedIndustry) out.detectedIndustry = detectedIndustry;

  const detectedPattern = cleanText(obj.detectedPattern, 80);
  if (detectedPattern) out.detectedPattern = detectedPattern;

  if (Array.isArray(obj.detectedPlatforms)) {
    const plats = obj.detectedPlatforms
      .map((p) => cleanText(p, 40))
      .filter(Boolean)
      .slice(0, 8);
    if (plats.length) out.detectedPlatforms = plats;
  }

  if (typeof obj.score === 'number' && Number.isFinite(obj.score)) {
    out.score = Math.max(0, Math.min(100, Math.round(obj.score)));
  }

  const band = cleanText(obj.band, 80);
  if (band) out.band = band;

  if (Array.isArray(obj.missingChecks)) {
    const checks: MissingCheckItem[] = [];
    for (const item of obj.missingChecks.slice(0, 8)) {
      if (!item || typeof item !== 'object') continue;
      const c = item as Record<string, unknown>;
      const short = cleanText(c.short, 120);
      const mondayAction = cleanText(c.mondayAction, 300);
      if (!short || !mondayAction) continue;
      const weight = typeof c.weight === 'number' && Number.isFinite(c.weight) ? Math.max(0, Math.min(100, Math.round(c.weight))) : undefined;
      const templateSlug = cleanSlug(c.templateSlug, 100) || undefined;
      const templateTitle = cleanText(c.templateTitle, 120) || undefined;
      checks.push({ short, weight, mondayAction, templateSlug, templateTitle });
    }
    if (checks.length) out.missingChecks = checks;
  }

  if (Array.isArray(obj.matchedStories)) {
    const stories: MatchedStoryItem[] = [];
    for (const item of obj.matchedStories.slice(0, 6)) {
      if (!item || typeof item !== 'object') continue;
      const s = item as Record<string, unknown>;
      const id = cleanSlug(s.id, 140);
      const title = cleanText(s.title, 180);
      if (!id || !title) continue;
      const org = cleanText(s.org, 80) || undefined;
      const tier = typeof s.tier === 'number' && s.tier >= 1 && s.tier <= 5 ? Math.round(s.tier) : undefined;
      stories.push({ id, title, org, tier });
    }
    if (stories.length) out.matchedStories = stories;
  }

  if (Array.isArray(obj.recommendedTemplates)) {
    const tpls: RecommendedTemplateItem[] = [];
    for (const item of obj.recommendedTemplates.slice(0, 5)) {
      if (!item || typeof item !== 'object') continue;
      const t = item as Record<string, unknown>;
      const slug = cleanSlug(t.slug, 100);
      const title = cleanText(t.title, 120);
      if (!slug || !title) continue;
      const reason = cleanText(t.reason, 140) || undefined;
      tpls.push({ slug, title, reason });
    }
    if (tpls.length) out.recommendedTemplates = tpls;
  }

  const jobFilterLabel = cleanText(obj.jobFilterLabel, 120);
  if (jobFilterLabel) out.jobFilterLabel = jobFilterLabel;

  const company = cleanText(obj.company, 100);
  if (company) out.company = company;

  const rawRoleUrl = cleanText(obj.roleUrl, 300);
  if (rawRoleUrl && /^https?:\/\//i.test(rawRoleUrl)) out.roleUrl = rawRoleUrl;

  const inquiryNote = cleanText(obj.inquiryNote, 1000);
  if (inquiryNote) out.inquiryNote = inquiryNote;

  if (Array.isArray(obj.unverifiedChecks)) {
    const items = obj.unverifiedChecks
      .map((item) => cleanText(item, 120))
      .filter(Boolean)
      .slice(0, 8);
    if (items.length) out.unverifiedChecks = items;
  }

  return out;
}

function starterKitTextLines(): string[] {
  return [
    'Complete FDE Starter Kit (all free, direct links):',
    `- All 10 FDE Field Templates (.md bundle): ${SITE_URL}/kits/fde-field-kit.md`,
    `- Browse individual templates: ${SITE_URL}/templates`,
    `- Claude Code Skill / CLAUDE.md: ${SITE_URL}/kits/fde-stories-claude-skill.md`,
    `- Cursor .cursorrules: ${SITE_URL}/kits/fde-stories.cursorrules`,
    `- 30-Case Golden Eval Starter (CSV): ${SITE_URL}/kits/golden-eval-starter.csv`,
    `- 30-Case Golden Eval Starter (JSON): ${SITE_URL}/kits/golden-eval-starter.json`,
    `- Copy-paste AI prompts & llms.txt index: ${SITE_URL}/ai`,
  ];
}

function starterKitHtmlBlock(): string {
  const items: [string, string][] = [
    ['All 10 FDE Field Templates (.md bundle)', `${SITE_URL}/kits/fde-field-kit.md`],
    ['Browse individual templates', `${SITE_URL}/templates`],
    ['Claude Code Skill / CLAUDE.md', `${SITE_URL}/kits/fde-stories-claude-skill.md`],
    ['Cursor .cursorrules', `${SITE_URL}/kits/fde-stories.cursorrules`],
    ['30-Case Golden Eval Starter (CSV)', `${SITE_URL}/kits/golden-eval-starter.csv`],
    ['30-Case Golden Eval Starter (JSON)', `${SITE_URL}/kits/golden-eval-starter.json`],
    ['Copy-paste AI prompts & llms.txt index', `${SITE_URL}/ai`],
  ];
  return [
    '<h2 style="font-size:16px;margin:24px 0 8px;">Complete FDE Starter Kit</h2>',
    '<ul style="padding-left:18px;margin:0;line-height:1.6;">',
    ...items.map(([label, href]) => `<li><a href="${href}" style="color:#0a0a0a;">${escapeHtml(label)}</a></li>`),
    '</ul>',
  ].join('\n');
}

function wrapEmailHtml(heading: string, innerHtml: string): string {
  return [
    '<!doctype html><html><body style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;color:#0a0a0a;background:#ffffff;margin:0;padding:24px;">',
    '<div style="max-width:600px;margin:0 auto;line-height:1.55;font-size:15px;">',
    `<p style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#525252;margin:0 0 8px;">FDE Stories</p>`,
    `<h1 style="font-size:22px;line-height:1.25;margin:0 0 14px;">${escapeHtml(heading)}</h1>`,
    innerHtml,
    '<hr style="border:0;border-top:1px solid #e5e5e5;margin:28px 0 16px;" />',
    `<p style="font-size:12px;color:#525252;margin:0;">You requested this from <a href="${SITE_URL}" style="color:#525252;">fdestories.com</a>. Marketing snake oil filtered out—source-linked stories and practical field kits only. Reply anytime to unsubscribe or ask a question.</p>`,
    '</div></body></html>',
  ].join('\n');
}

function buildDeliverableEmail(sub: NormalizedSubscription): { subject: string; text: string; html: string } {
  const { offer, payload } = sub;

  if (offer === 'premortem-report' || offer === 'cs-review') {
    const reviewHeading = offer === 'cs-review' ? 'Customer Support AI Deployment Review' : 'Deployment Review';
    const scoreLine = typeof payload.score === 'number'
      ? `${payload.score}/100${payload.band ? ` — ${payload.band}` : ''}`
      : (payload.band || 'Needs discovery before scoring');
    const metaText = [
      payload.detectedIndustry ? `Industry: ${payload.detectedIndustry}` : '',
      payload.detectedPattern ? `Pattern: ${payload.detectedPattern}` : '',
      payload.detectedPlatforms?.length ? `Stack detected: ${payload.detectedPlatforms.join(', ')}` : '',
    ].filter(Boolean);

    const textParts: string[] = [
      `Your FDE Stories ${reviewHeading}`,
      `Coverage: ${scoreLine}`,
      ...metaText,
      '',
    ];
    let htmlParts = `<p><strong>Coverage:</strong> ${escapeHtml(scoreLine)}</p>`;
    if (metaText.length) {
      htmlParts += `<p style="color:#525252;font-size:14px;">${metaText.map(escapeHtml).join(' &middot; ')}</p>`;
    }

    if (payload.missingChecks?.length) {
      textParts.push('Gaps & discovery questions:');
      htmlParts += '<h2 style="font-size:16px;margin:20px 0 8px;">Gaps &amp; discovery questions</h2><ul style="padding-left:18px;margin:0;line-height:1.6;">';
      for (const c of payload.missingChecks) {
        const pts = typeof c.weight === 'number' ? ` (-${c.weight} pts)` : '';
        const tplUrl = c.templateSlug ? `${SITE_URL}/templates/${c.templateSlug}.md` : '';
        textParts.push(`- ${c.short}${pts}: ${c.mondayAction}${tplUrl ? ` (${tplUrl})` : ''}`);
        htmlParts += `<li><strong>${escapeHtml(c.short)}${escapeHtml(pts)}</strong> &mdash; ${escapeHtml(c.mondayAction)}`;
        if (tplUrl) {
          htmlParts += ` <a href="${tplUrl}" style="color:#0a0a0a;">[${escapeHtml(c.templateTitle || 'Template')}]</a>`;
        }
        htmlParts += '</li>';
      }
      textParts.push('');
      htmlParts += '</ul>';
    }

    if (payload.matchedStories?.length) {
      textParts.push('Matched enterprise AI war stories:');
      htmlParts += '<h2 style="font-size:16px;margin:20px 0 8px;">Matched enterprise AI war stories</h2><ul style="padding-left:18px;margin:0;line-height:1.6;">';
      for (const s of payload.matchedStories) {
        const href = `${SITE_URL}/stories/${s.id}`;
        const meta = [s.org, s.tier ? `T${s.tier}` : ''].filter(Boolean).join(' · ');
        textParts.push(`- ${s.title}${meta ? ` (${meta})` : ''}: ${href}`);
        htmlParts += `<li><a href="${href}" style="color:#0a0a0a;">${escapeHtml(s.title)}</a>${meta ? ` <span style="color:#525252;">(${escapeHtml(meta)})</span>` : ''}</li>`;
      }
      textParts.push('');
      htmlParts += '</ul>';
    }

    textParts.push(...starterKitTextLines());
    htmlParts += starterKitHtmlBlock();

    const subjScore = typeof payload.score === 'number' ? ` (${payload.score}/100)` : '';
    return {
      subject: `Your ${reviewHeading}${subjScore}`,
      text: textParts.join('\n'),
      html: wrapEmailHtml(`Your ${reviewHeading}`, htmlParts),
    };
  }

  if (offer === 'dutygraph-pilot') {
    const gapList = payload.unverifiedChecks?.length
      ? payload.unverifiedChecks.map((item) => `- ${item}`).join('\n')
      : '';
    const text = [
      'DutyGraph advisor pilot inquiry received.',
      payload.company ? `Company: ${payload.company}` : '',
      gapList ? `\nUnverified discovery items noted:\n${gapList}` : '',
      '',
      'Matt will reply by email to confirm fit and discuss timing. DutyGraph is a v0.3.0 hosted advisor pilot—no live identity, ticketing, or ERP connectors, no automated agent runtime, and opportunities are sized in hours in scope only.',
    ].filter(Boolean).join('\n');
    const html = wrapEmailHtml(
      'DutyGraph advisor pilot inquiry received',
      `<p>Thanks for reaching out${payload.company ? ` from <strong>${escapeHtml(payload.company)}</strong>` : ''}.</p>
<p>Matt will reply by email to confirm fit before any pilot starts. DutyGraph is a v0.3.0 hosted advisor pilot (no live identity, ticketing, or ERP connectors; no runtime agent execution; opportunities sized in hours in scope only).</p>
${payload.unverifiedChecks?.length ? `<h2 style="font-size:16px;margin:18px 0 8px;">Unverified discovery items noted</h2><ul style="padding-left:18px;margin:0;line-height:1.6;">${payload.unverifiedChecks.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ul>` : ''}`,
    );
    return { subject: 'Received: DutyGraph advisor pilot inquiry', text, html };
  }

  if (offer === 'risk-brief') {
    const contextBits = [
      payload.detectedIndustry,
      payload.detectedPattern,
      payload.detectedPlatforms?.join(', '),
    ].filter(Boolean);
    const subtitle = contextBits.length ? contextBits.join(' · ') : 'Matched from your pasted project notes';

    const textParts: string[] = [
      'Your Call #1 Risk Brief — FDE Stories',
      subtitle,
      '',
    ];
    let htmlParts = `<p style="color:#525252;font-size:14px;">${escapeHtml(subtitle)}</p>`;

    if (payload.matchedStories?.length) {
      textParts.push('Closest real war stories & fixes:');
      htmlParts += '<h2 style="font-size:16px;margin:20px 0 8px;">Closest real war stories &amp; fixes</h2><ul style="padding-left:18px;margin:0;line-height:1.6;">';
      for (const s of payload.matchedStories) {
        const href = `${SITE_URL}/stories/${s.id}`;
        const meta = [s.org, s.tier ? `T${s.tier}` : ''].filter(Boolean).join(' · ');
        textParts.push(`- ${s.title}${meta ? ` (${meta})` : ''}: ${href}`);
        htmlParts += `<li><a href="${href}" style="color:#0a0a0a;">${escapeHtml(s.title)}</a>${meta ? ` <span style="color:#525252;">(${escapeHtml(meta)})</span>` : ''}</li>`;
      }
      textParts.push('');
      htmlParts += '</ul>';
    }

    if (payload.recommendedTemplates?.length) {
      textParts.push('Templates to pull before Call #1:');
      htmlParts += '<h2 style="font-size:16px;margin:20px 0 8px;">Templates to pull before Call #1</h2><ul style="padding-left:18px;margin:0;line-height:1.6;">';
      for (const t of payload.recommendedTemplates) {
        const href = `${SITE_URL}/templates/${t.slug}`;
        textParts.push(`- ${t.title}${t.reason ? ` — ${t.reason}` : ''}: ${href}`);
        htmlParts += `<li><a href="${href}" style="color:#0a0a0a;">${escapeHtml(t.title)}</a>${t.reason ? ` <span style="color:#525252;">&mdash; ${escapeHtml(t.reason)}</span>` : ''}</li>`;
      }
      textParts.push('');
      htmlParts += '</ul>';
    }

    textParts.push(...starterKitTextLines());
    htmlParts += starterKitHtmlBlock();

    return {
      subject: `Your Call #1 Risk Brief${payload.detectedIndustry ? ` (${payload.detectedIndustry})` : ''}`,
      text: textParts.join('\n'),
      html: wrapEmailHtml('Your Call #1 Risk Brief', htmlParts),
    };
  }

  if (offer === 'employer-featured' || offer === 'employer-assessment') {
    const label = offer === 'employer-featured' ? 'Featured role listing inquiry' : 'Custom FDE scenario assessment inquiry';
    const text = [
      label,
      payload.company ? `Company: ${payload.company}` : '',
      payload.roleUrl ? `Role URL: ${payload.roleUrl}` : '',
      '',
      'Matt received your note and will reply by email with fit confirmation, timing, and next steps.',
      'Paid placements never affect story coverage, evidence tiers, or editorial rankings.',
    ].filter(Boolean).join('\n');
    const html = wrapEmailHtml(
      label,
      `<p>Thanks for reaching out${payload.company ? ` from <strong>${escapeHtml(payload.company)}</strong>` : ''}.</p>
<p>Matt received your note and will reply by email with fit confirmation, timing, and next steps.</p>
${payload.roleUrl ? `<p style="font-size:14px;">Role URL noted: <a href="${escapeHtml(payload.roleUrl)}" style="color:#0a0a0a;">${escapeHtml(payload.roleUrl)}</a></p>` : ''}
<p>Paid placements never affect story coverage, evidence tiers, or editorial rankings on fdestories.com.</p>`,
    );
    return { subject: `Received: ${label} (FDE Stories)`, text, html };
  }

  if (offer === 'job-alerts') {
    const filterLine = payload.jobFilterLabel
      ? `Saved alert focus: ${payload.jobFilterLabel}`
      : 'Saved alert focus: All open Forward-Deployed Engineer roles';
    const text = [
      'You are subscribed to Weekly FDE Job Alerts.',
      filterLine,
      'Pulled from employer ATS boards and direct career pages—recruiting agencies filtered out.',
      '',
      `Browse open roles now: ${SITE_URL}/jobs`,
      `Practice 10 real failure drills before interviews: ${SITE_URL}/training#drills`,
      '',
      ...starterKitTextLines(),
    ].join('\n');
    const html = wrapEmailHtml(
      'Weekly FDE Job Alerts are on',
      `<p><strong>${escapeHtml(filterLine)}</strong></p>
<p>Every week we send newly discovered Forward-Deployed Engineer roles pulled from employer ATS boards and direct career pages—recruiting agencies filtered out.</p>
<p><a href="${SITE_URL}/jobs" style="color:#0a0a0a;font-weight:600;">Browse open FDE roles &rarr;</a> &nbsp;&middot;&nbsp; <a href="${SITE_URL}/training#drills" style="color:#0a0a0a;">Try 10 failure drills</a></p>
${starterKitHtmlBlock()}`,
    );
    return { subject: 'You’re in: Weekly FDE Job Alerts (+ Starter Kit)', text, html };
  }

  // starter-kit or weekly-brief
  const isBrief = offer === 'weekly-brief';
  const heading = isBrief ? 'You’re subscribed to the FDE Postmortem Brief' : 'Your Complete FDE Starter Kit';
  const intro = isBrief
    ? 'Every week we send the five strongest newly verified enterprise AI postmortems—what broke, how teams responded, and the source link. While you wait for the next issue, here is the complete FDE Starter Kit:'
    : 'Here is every template, coding-agent guardrail kit, and golden eval starter from FDE Stories in one email—zero fluff, free to use on any client engagement.';
  const text = [heading, '', intro, '', ...starterKitTextLines(), '', `Read the latest stories: ${SITE_URL}`].join('\n');
  const html = wrapEmailHtml(
    heading,
    `<p>${escapeHtml(intro)}</p>${starterKitHtmlBlock()}<p style="margin-top:20px;"><a href="${SITE_URL}" style="color:#0a0a0a;font-weight:600;">Explore the full archive &rarr;</a></p>`,
  );
  return {
    subject: isBrief ? 'Welcome to FDE Stories (+ Starter Kit)' : 'Your Complete FDE Starter Kit (10 templates + eval CSV)',
    text,
    html,
  };
}

function buildContextSummaryLines(sub: NormalizedSubscription): string[] {
  const { payload } = sub;
  const lines = [
    `Email: ${sub.email}`,
    `Offer: ${sub.offer}`,
    `Lists: ${sub.lists.join(', ')}`,
    `Source: ${sub.source}`,
  ];
  if (typeof payload.score === 'number') lines.push(`Readiness score: ${payload.score}/100 (${payload.band ?? ''})`);
  if (payload.detectedIndustry) lines.push(`Industry: ${payload.detectedIndustry}`);
  if (payload.detectedPattern) lines.push(`Pattern: ${payload.detectedPattern}`);
  if (payload.detectedPlatforms?.length) lines.push(`Platforms: ${payload.detectedPlatforms.join(', ')}`);
  if (payload.jobFilterLabel) lines.push(`Job filter: ${payload.jobFilterLabel}`);
  if (payload.company) lines.push(`Company: ${payload.company}`);
  if (payload.roleUrl) lines.push(`Role URL: ${payload.roleUrl}`);
  if (payload.inquiryNote) lines.push('', 'Inquiry note:', payload.inquiryNote);
  if (payload.missingChecks?.length) {
    lines.push(`Missing checks: ${payload.missingChecks.map((c) => c.short).join('; ')}`);
  }
  if (payload.unverifiedChecks?.length) {
    lines.push(`Unverified checks: ${payload.unverifiedChecks.join('; ')}`);
  }
  if (payload.pastedSummary) {
    lines.push('', 'Pasted context excerpt:', payload.pastedSummary);
  }
  lines.push(`Received: ${new Date().toISOString()}`);
  return lines;
}

function successMessage(offer: SubscribeOffer, delivered: boolean): string {
  if (offer === 'premortem-report' || offer === 'cs-review') {
    return delivered
      ? 'Review copy sent! Check your inbox.'
      : 'Saved! All outputs stay available above.';
  }
  if (offer === 'dutygraph-pilot') {
    return 'Received. A founder will follow up by email to confirm fit before any pilot starts.';
  }
  if (offer === 'risk-brief') {
    return delivered
      ? 'Brief copy sent! Check your inbox.'
      : 'Saved! All matched cases stay available above.';
  }
  if (offer === 'employer-featured' || offer === 'employer-assessment') {
    return 'Received. Matt will follow up by email with fit details and next steps.';
  }
  if (offer === 'job-alerts') {
    return delivered
      ? 'Alert active! Check your inbox for confirmation and open role links.'
      : 'Alert saved! You are on the list for weekly FDE roles.';
  }
  return delivered
    ? 'Sent! Check your inbox for the FDE Starter Kit.'
    : 'You are subscribed! Watch your inbox for the next issue.';
}

export async function processSubscription(
  rawBody: unknown,
  env: Record<string, string | undefined>,
  fetchImpl: FetchLike = fetch,
): Promise<ProcessResult> {
  let body: Record<string, unknown>;
  if (typeof rawBody === 'string') {
    if (rawBody.length > MAX_BODY_BYTES) {
      return { status: 413, body: { ok: false, error: 'payload_too_large', message: 'Request was too large.' } };
    }
    try {
      const parsed = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { status: 400, body: { ok: false, error: 'invalid_json', message: 'Invalid JSON body.' } };
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return { status: 400, body: { ok: false, error: 'invalid_json', message: 'Invalid JSON body.' } };
    }
  } else if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    const encodedSize = JSON.stringify(rawBody).length;
    if (encodedSize > MAX_BODY_BYTES) {
      return { status: 413, body: { ok: false, error: 'payload_too_large', message: 'Request was too large.' } };
    }
    body = rawBody as Record<string, unknown>;
  } else {
    return { status: 400, body: { ok: false, error: 'invalid_json', message: 'Missing request body.' } };
  }

  // Silent honeypot success so bots do not retry.
  if (cleanText(body.website, 200)) {
    return { status: 200, body: { ok: true, message: 'Subscribed.' } };
  }

  const email = cleanText(body.email, 254).toLowerCase();
  if (!email || !EMAIL_RE.test(email)) {
    return { status: 400, body: { ok: false, error: 'invalid_email', message: 'Please enter a valid email address.' } };
  }

  const rawOffer = cleanText(body.offer, 40) as SubscribeOffer;
  const offer: SubscribeOffer = ALLOWED_OFFERS.includes(rawOffer) ? rawOffer : 'starter-kit';

  const rawLists = Array.isArray(body.lists) ? body.lists : [];
  const filteredLists = [...new Set(rawLists.map((l) => cleanText(l, 40) as ListId).filter((l) => ALLOWED_LISTS.includes(l)))];
  const lists = filteredLists.length ? filteredLists : DEFAULT_LISTS_BY_OFFER[offer];

  const source = cleanText(body.source, 120) || 'fdestories:site';
  const payload = sanitizePayload(body.payload);
  const sub: NormalizedSubscription = { email, offer, lists, source, payload };

  const resendKey = env.RESEND_API_KEY?.trim();
  const audienceId = env.RESEND_AUDIENCE_ID?.trim();
  const fromEmail = env.SUBSCRIBE_FROM_EMAIL?.trim();
  const notifyEmails = (env.SUBSCRIBE_NOTIFY_EMAIL ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => EMAIL_RE.test(s));
  const attioKey = env.ATTIO_API_KEY?.trim();

  if (!resendKey && !attioKey) {
    return {
      status: 503,
      body: {
        ok: false,
        error: 'not_configured',
        message: 'Email delivery is being configured. Grab the raw files at /kits/fde-field-kit.md or /feed.xml in the meantime.',
      },
    };
  }

  const tasks: Promise<{ kind: 'audience' | 'email' | 'notify' | 'attio'; ok: boolean }>[] = [];

  if (resendKey && audienceId) {
    tasks.push(
      fetchImpl(`https://api.resend.com/audiences/${encodeURIComponent(audienceId)}/contacts`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, unsubscribed: false }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })
        .then((r) => ({ kind: 'audience' as const, ok: r.ok || r.status === 409 }))
        .catch(() => ({ kind: 'audience' as const, ok: false })),
    );
  }

  if (resendKey && fromEmail) {
    const mail = buildDeliverableEmail(sub);
    tasks.push(
      fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: mail.subject,
          text: mail.text,
          html: mail.html,
        }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })
        .then((r) => ({ kind: 'email' as const, ok: r.ok }))
        .catch(() => ({ kind: 'email' as const, ok: false })),
    );

    if (notifyEmails.length) {
      const noteText = buildContextSummaryLines(sub).join('\n');
      tasks.push(
        fetchImpl('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: fromEmail,
            to: notifyEmails,
            subject: `[FDE Stories] New signup (${offer}): ${email}`,
            text: noteText,
          }),
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        })
          .then((r) => ({ kind: 'notify' as const, ok: r.ok }))
          .catch(() => ({ kind: 'notify' as const, ok: false })),
      );
    }
  }

  if (attioKey) {
    tasks.push(
      (async () => {
        try {
          const personRes = await fetchImpl('https://api.attio.com/v2/objects/people/records?matching_attribute=email_addresses', {
            method: 'PUT',
            headers: { Authorization: `Bearer ${attioKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ data: { values: { email_addresses: [email] } } }),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          });
          if (!personRes.ok) return { kind: 'attio' as const, ok: false };
          const personJson = (await personRes.json()) as { data?: { id?: { record_id?: string } } };
          const personId = personJson.data?.id?.record_id;
          if (!personId) return { kind: 'attio' as const, ok: true };

          await fetchImpl('https://api.attio.com/v2/notes', {
            method: 'POST',
            headers: { Authorization: `Bearer ${attioKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              data: {
                parent_object: 'people',
                parent_record_id: personId,
                title: `FDE Stories signup (${offer}): ${email}`,
                format: 'plaintext',
                content: buildContextSummaryLines(sub).join('\n'),
              },
            }),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
          }).catch(() => {});

          return { kind: 'attio' as const, ok: true };
        } catch {
          return { kind: 'attio' as const, ok: false };
        }
      })(),
    );
  }

  const results = await Promise.all(tasks);
  const delivered = results.some((r) => r.kind === 'email' && r.ok);
  const stored = results.some((r) => (r.kind === 'audience' || r.kind === 'attio') && r.ok);

  if (!delivered && !stored) {
    return {
      status: 502,
      body: {
        ok: false,
        error: 'delivery_failed',
        message: 'Could not save your subscription right now. Please try again shortly.',
      },
    };
  }

  return {
    status: 200,
    body: {
      ok: true,
      delivered,
      stored,
      message: successMessage(offer, delivered),
    },
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method_not_allowed', message: 'Method not allowed.' });
  }
  const result = await processSubscription(req.body, process.env);
  return res.status(result.status).json(result.body);
}
