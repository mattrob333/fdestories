import assert from 'node:assert/strict';
import handler, { processSubscription, type ApiRequest, type ApiResponse } from '../api/subscribe';

interface RecordedCall {
  url: string;
  method: string;
  body: Record<string, unknown>;
}

function makeMockFetch(failAll = false): { calls: RecordedCall[]; fn: typeof fetch } {
  const calls: RecordedCall[] = [];
  const fn = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const body = init?.body ? (JSON.parse(String(init.body)) as Record<string, unknown>) : {};
    calls.push({ url, method: init?.method ?? 'GET', body });
    if (failAll) {
      return new Response(JSON.stringify({ error: 'boom' }), { status: 500 });
    }
    if (url.includes('/objects/people/records')) {
      return new Response(JSON.stringify({ data: { id: { record_id: 'person-123' } } }), { status: 200 });
    }
    return new Response(JSON.stringify({ id: 'ok-1' }), { status: 200 });
  }) as typeof fetch;
  return { calls, fn };
}

// 1. Non-POST rejected with 405
{
  let statusCode = 0;
  let headers: Record<string, string> = {};
  let jsonOut: unknown;
  const req: ApiRequest = { method: 'GET' };
  const res: ApiResponse = {
    setHeader(k, v) { headers[k] = v; },
    status(c) { statusCode = c; return this; },
    json(d) { jsonOut = d; return d; },
  };
  await handler(req, res);
  assert.equal(statusCode, 405);
  assert.equal(headers.Allow, 'POST');
  assert.equal((jsonOut as { error?: string }).error, 'method_not_allowed');
}

// 2. Invalid email -> 400
{
  const mock = makeMockFetch();
  const r = await processSubscription({ email: 'not-an-email' }, { RESEND_API_KEY: 're_test' }, mock.fn);
  assert.equal(r.status, 400);
  assert.equal(r.body.error, 'invalid_email');
  assert.equal(mock.calls.length, 0);
}

// 3. Malformed JSON string -> 400
{
  const mock = makeMockFetch();
  const r = await processSubscription('{bad json', { RESEND_API_KEY: 're_test' }, mock.fn);
  assert.equal(r.status, 400);
  assert.equal(r.body.error, 'invalid_json');
}

// 4. Honeypot filled -> 200 silent success, 0 upstream calls
{
  const mock = makeMockFetch();
  const r = await processSubscription(
    { email: 'bot@example.com', website: 'https://spam.example' },
    { RESEND_API_KEY: 're_test', ATTIO_API_KEY: 'at_test', SUBSCRIBE_FROM_EMAIL: 'brief@fdestories.com' },
    mock.fn,
  );
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(mock.calls.length, 0);
}

// 5. Neither Resend nor Attio configured -> 503
{
  const mock = makeMockFetch();
  const r = await processSubscription({ email: 'alex@company.com' }, {}, mock.fn);
  assert.equal(r.status, 503);
  assert.equal(r.body.error, 'not_configured');
  assert.equal(mock.calls.length, 0);
}

// 6. Full Resend + Audience + Notify + Attio upsert + Note across all offers
const FULL_ENV = {
  RESEND_API_KEY: 're_test_key',
  RESEND_AUDIENCE_ID: 'aud_123',
  SUBSCRIBE_FROM_EMAIL: 'FDE Stories <brief@fdestories.com>',
  SUBSCRIBE_NOTIFY_EMAIL: 'matt@example.com, ops@example.com',
  ATTIO_API_KEY: 'attio_test_key',
};

{
  const mock = makeMockFetch();
  const r = await processSubscription(
    {
      email: 'Alex@Company.com',
      offer: 'premortem-report',
      lists: ['weekly-brief', 'starter-kit'],
      source: 'fdestories:readiness',
      payload: {
        pastedSummary: 'Hospital <script>alert(1)</script> SharePoint RAG',
        detectedIndustry: 'Healthcare',
        detectedPattern: 'RAG / enterprise search',
        detectedPlatforms: ['SharePoint'],
        score: 42,
        band: 'High failure risk — pause writes',
        missingChecks: [
          { short: 'Golden eval set', weight: 18, mondayAction: 'Pull 30 tickets', templateSlug: 'golden-eval-and-guardrail-kit', templateTitle: 'Golden Eval Kit' },
        ],
        matchedStories: [
          { id: 'x-accidentalai-2130287027786834208', title: 'Stale RAG policies', org: 'AcciDentalAI', tier: 2 },
        ],
      },
    },
    FULL_ENV,
    mock.fn,
  );
  assert.equal(r.status, 200);
  assert.equal(r.body.ok, true);
  assert.equal(r.body.delivered, true);
  assert.equal(r.body.stored, true);
  // audience + deliverable email + notify email + attio person + attio note = 5 calls
  assert.equal(mock.calls.length, 5);
  const deliverable = mock.calls.find((c) => c.url === 'https://api.resend.com/emails' && Array.isArray(c.body.to) && c.body.to[0] === 'alex@company.com');
  assert.ok(deliverable, 'Expected deliverable email to subscriber');
  assert.ok(String(deliverable.body.subject).includes('42/100'));
  assert.ok(String(deliverable.body.html).includes('Golden Eval Kit'));
  assert.ok(!String(deliverable.body.html).includes('<script>'), 'HTML must escape user strings');
  const notify = mock.calls.find((c) => c.url === 'https://api.resend.com/emails' && Array.isArray(c.body.to) && c.body.to.includes('matt@example.com'));
  assert.ok(notify, 'Expected team alert email');
  const attioPerson = mock.calls.find((c) => c.url.includes('/objects/people/records'));
  assert.ok(attioPerson);
  const attioNote = mock.calls.find((c) => c.url.includes('/v2/notes'));
  assert.ok(attioNote);
  assert.ok(String((attioNote.body.data as { content?: string }).content).includes('fdestories:readiness'));
}

// 7. Risk brief, job alerts, starter-kit, and new inquiry offers
for (const offer of ['risk-brief', 'job-alerts', 'starter-kit', 'weekly-brief', 'cs-review', 'dutygraph-pilot', 'employer-featured', 'employer-assessment'] as const) {
  const mock = makeMockFetch();
  const r = await processSubscription(
    {
      email: 'eng@acme.io',
      offer,
      payload: {
        detectedIndustry: 'Financial services',
        jobFilterLabel: 'Remote · Pay listed',
        company: 'Acme Corp',
        roleUrl: 'https://jobs.ashbyhq.com/acme/1234',
        inquiryNote: 'Looking to feature a senior FDE role.',
        unverifiedChecks: ['Golden eval set (30+ real cases)'],
        matchedStories: [{ id: 'netsuite-close', title: 'NetSuite close audit', org: 'BooksAndBotsAI', tier: 2 }],
        recommendedTemplates: [{ slug: 'pilot-charter-and-decision-brief', title: 'Pilot Charter', reason: 'Written charter' }],
      },
    },
    { RESEND_API_KEY: 're_test', SUBSCRIBE_FROM_EMAIL: 'brief@fdestories.com' },
    mock.fn,
  );
  assert.equal(r.status, 200);
  assert.equal(r.body.delivered, true);
  assert.equal(mock.calls.length, 1);
  if (offer === 'job-alerts') {
    assert.ok(String(mock.calls[0]!.body.text).includes('Remote · Pay listed'));
  }
  if (offer === 'dutygraph-pilot') {
    assert.ok(String(mock.calls[0]!.body.text).includes('v0.3.0'));
  }
  if (offer === 'employer-featured') {
    assert.ok(String(mock.calls[0]!.body.text).includes('Acme Corp'));
  }
}

// 8. Upstream failure -> 502
{
  const mock = makeMockFetch(true);
  const r = await processSubscription(
    { email: 'fail@acme.io', offer: 'starter-kit' },
    FULL_ENV,
    mock.fn,
  );
  assert.equal(r.status, 502);
  assert.equal(r.body.error, 'delivery_failed');
}

console.log('test_subscribe_api: all assertions passed');
