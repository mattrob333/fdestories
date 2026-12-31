export interface CourseModule {
  day: number;
  slug: string;
  title: string;
  painStat: string;
  summary: string;
  principles: string[];
  stories: { id: string; title: string; tier: string }[];
  templateSlug: string;
  templateTitle: string;
  playbookSlug: string;
  playbookTitle: string;
  exercise: string;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    day: 1,
    slug: 'scoping-and-qualifying-out',
    title: 'Scope the decision—and know when NOT to use AI',
    painStat: '54% of stories involve discovery & scoping gaps',
    summary: 'Most doomed pilots lose in Week 0, not Week 6. Start by replaying one real operator case, locking baseline metrics, and checking whether plain code or data hygiene should come first.',
    principles: [
      'Write the exact operator decision in one sentence before mentioning a model or agent.',
      'Measure one normal week of volume, handling time, rework, and exceptions—never guess.',
      'Lock Go, Iterate, and Kill thresholds with the executive sponsor before building.',
      'Qualify out early when master data is broken or deterministic SQL/rules solve 80%+ of the job.',
    ],
    stories: [
      { id: 'abhinav-bhatia-fde-discovery', title: "Get the sponsor's signature before the first build", tier: 'T4' },
      { id: 'palantir-bootcamps-qualifying-out', title: 'Who belongs in a Palantir bootcamp?', tier: 'T3' },
      { id: 'e2open-demand-sensing-fva', title: 'When planners made the forecast worse', tier: 'T4' },
    ],
    templateSlug: 'pilot-charter-and-decision-brief',
    templateTitle: '1-Page Pilot Charter & Decision Brief',
    playbookSlug: 'scoping-call-diagnostic-guide',
    playbookTitle: 'Run a 45-minute scoping call',
    exercise: 'Take your current or next AI request and write its 1-sentence operator decision plus one metric that would immediately kill the pilot.',
  },
  {
    day: 2,
    slug: 'golden-evals-in-48-hours',
    title: 'Build a 30-case golden eval set in 48 hours',
    painStat: '74% of stories hit evaluation & measurement failures',
    summary: 'This is the single biggest pain point across the FDE Stories library. Replace five happy-path demo prompts with 30 real redacted cases across the six mandatory trap buckets.',
    principles: [
      'Pull 30–50 real tickets/records including escalations, messy PDFs, and policy exceptions.',
      'Use binary pass/fail assertions in code where possible instead of vague 1–5 ratings.',
      'Inject 3 deliberately broken answers to prove every sanity check can actually fail.',
      'Double-grade 20 cases with an Ops SME before trusting an LLM-as-judge.',
    ],
    stories: [
      { id: 'x-bytemenderai-2125973328511086939', title: 'Support agent invented refund policy; 40 real cases became the eval', tier: 'T2' },
      { id: 'braintrust-five-lessons-evals', title: 'How Braintrust teams narrow a failed model evaluation', tier: 'T2' },
      { id: 'fiddler-llm-as-judge-production', title: 'A judge may prefer the first answer it sees', tier: 'T2' },
    ],
    templateSlug: 'golden-eval-and-guardrail-kit',
    templateTitle: '30-Case Golden Eval & Guardrail Kit',
    playbookSlug: 'problem-solution-matrix',
    playbookTitle: 'Diagnose a failing deployment by symptom',
    exercise: 'Download the 30-row Golden Eval CSV and replace the first 6 rows (one per trap bucket) with real redacted examples from a workflow you know.',
  },
  {
    day: 3,
    slug: 'rag-permissions-and-stale-data',
    title: 'Fix RAG permission leaks & stale policies',
    painStat: '35% hit data silos · 28% hit security & RBAC',
    summary: 'Retrieval bugs rarely throw HTTP errors—they quietly cite an expired policy or summarize a confidential HR memo. Fix metadata freshness and ACLs inside the index itself.',
    principles: [
      'Pass live caller groups and tenant_id into retrieval before scoring (zero retrieve-then-filter).',
      'Store effective_date and status metadata so superseded policies never beat active ones.',
      'Route multi-column PDFs and scans to layout-aware extractors and preserve page coordinates.',
      'Test lexical/keyword search alongside embeddings—it often catches exact codes and IDs.',
    ],
    stories: [
      { id: 'x-ando_w-2075048886972907736', title: 'Enterprise RAG permission leak from retrieve-then-filter', tier: 'T4' },
      { id: 'x-accidentalai-2130287027786834208', title: 'Dental clinic moved policy Q&A to git-tracked markdown wiki', tier: 'T2' },
      { id: 'x-eugeneyan-1804270554033328359', title: 'Embeddings-only RAG missed most relevant docs; lexical search found 80%', tier: 'T2' },
    ],
    templateSlug: 'day-1-access-and-data-checklist',
    templateTitle: 'Day-1 Access & Data Request Checklist',
    playbookSlug: 'stack-and-platform-patterns',
    playbookTitle: 'Choose an integration pattern for the job',
    exercise: 'Run one query as a restricted/intern user role against your RAG app and inspect the raw retrieved document IDs—not just the final answer.',
  },
  {
    day: 4,
    slug: 'stop-tool-lies-and-spend-spikes',
    title: 'Stop tool-call lies, runaway loops & spend spikes',
    painStat: '38% hit latency & cost · 34% hit hallucination & reliability',
    summary: 'Agents fail loudly on your invoice and silently to your customers. Add deterministic tool-return verification, idempotency keys, step caps, and end-to-end latency measurement.',
    principles: [
      'Block confirmation text ("ticket created / email sent") unless the tool returned a verified ID.',
      'Require idempotency keys on every mutating call so retries never double-execute.',
      'Set gateway-level hard daily budget caps and max tool-turn breakers (6–10 steps).',
      'Time real user-perceived wait end-to-end and drop unnecessary routing hops.',
    ],
    stories: [
      { id: 'x-rarestomaa-2125129659926855695', title: 'WhatsApp support agent falsely confirmed ticket creation without tool calls', tier: 'T2' },
      { id: 'routing-and-guardrails-after-a-705-day-of-llm-spend', title: 'Routing and Guardrails After a $705 Day of LLM Spend', tier: 'T4' },
      { id: 'x-moeidsaleem-2124865561406427476', title: 'Voice agent reply gap cut from 2.1s to 900ms', tier: 'T2' },
    ],
    templateSlug: 'production-readiness-checklist',
    templateTitle: 'Production Readiness Checklist',
    playbookSlug: 'problem-solution-matrix',
    playbookTitle: 'Diagnose a failing deployment by symptom',
    exercise: 'Force a 503 timeout on one tool call in staging and verify your agent tells the truth, stops retrying after 2 attempts, and falls back safely.',
  },
  {
    day: 5,
    slug: 'autonomy-ladder-and-kill-switches',
    title: 'Climb the autonomy ladder safely (L0 → L3)',
    painStat: '11% hit excessive agency with severe blast radius',
    summary: 'Production databases and customer refunds are not playgrounds. Promote workflows one rung at a time—Read-Only, Shadow, Human-Approved Drafts, Bounded Action—with a 2-minute kill switch.',
    principles: [
      'Run L1 Shadow Mode against real traffic before showing outputs to customers.',
      'Keep destructive deletes prohibited and financial/policy promises behind human approval.',
      'Define dollar, record, and rate caps per tool—never blanket write permissions.',
      'Name exactly who can flip the kill switch and verify manual fallback works in < 5 minutes.',
    ],
    stories: [
      { id: 'splunk-soc-delegate-guide-bound', title: 'How Splunk decides which security tasks to delegate', tier: 'T2' },
      { id: 'zenity-pocketos-agent-database-deletion', title: 'A staging task deleted the PocketOS production database', tier: 'T5' },
      { id: 'x-_lumenio-2121187952705593780', title: 'Support bot passed written tests, then invented a refund policy live', tier: 'T2' },
    ],
    templateSlug: 'autonomy-ladder-hitl-signoff',
    templateTitle: 'Autonomy Ladder & HITL Sign-Off Sheet',
    playbookSlug: 'fde-engagement-playbook',
    playbookTitle: 'Run an FDE engagement from discovery to handoff',
    exercise: 'List every tool your agent can invoke today and assign each one an explicit L0–L3 ceiling, reversibility status, and daily blast-radius cap.',
  },
  {
    day: 6,
    slug: 'infosec-legal-and-sow-fast-track',
    title: 'Fast-track InfoSec, Legal & SOW guardrails',
    painStat: '14% stall in formal security & governance review',
    summary: 'Most procurement delays come from the same five unanswered questions. Hand InfoSec and Legal clear 1-page briefs on Day 1—before the pilot clock starts burning.',
    principles: [
      'Document every model endpoint, region, subprocessor, and ZDR/no-training term in one table.',
      'Separate Background IP (reusable playbooks/connectors) from client Foreground IP and evals.',
      'Include a timeline tolling clause so client IT/SSO delays pause the pilot clock.',
      'Clarify human accountability for external outputs to avoid unauthorized-promise liability.',
    ],
    stories: [
      { id: 'arstechnica-air-canada-chatbot-liability', title: "Air Canada's chatbot promised a refund the airline refused", tier: 'T5' },
      { id: 'noma-forcedleak-agentforce-prompt-injection', title: 'A sales lead exposed a gap in Agentforce controls', tier: 'T2' },
      { id: 'palantir-fde-culture-barry', title: 'When embedded engineering becomes too expensive', tier: 'T2' },
    ],
    templateSlug: 'pilot-sow-legal-companion-checklist',
    templateTitle: 'Pilot SOW & Legal Companion Checklist',
    playbookSlug: 'pitch-cards-and-objection-handlers',
    playbookTitle: "Answer a sponsor's hardest pilot questions",
    exercise: 'Fill in the Subprocessor & Model Endpoint Registry table for your current stack—mark any unknown ZDR or DPA detail as TBD to verify with IT.',
  },
  {
    day: 7,
    slug: 'handoff-and-day-2-drift',
    title: 'Hand off cleanly & stop silent Day-2 rot',
    painStat: '24% hit production monitoring, drift & handoff gaps',
    summary: 'An engagement is not finished when the demo works—it is finished when the internal team can run one release, add one regression test, and execute a rollback without you.',
    principles: [
      'Track operator override rate, exception spikes, and index age—not just HTTP 200 uptime.',
      'Version prompts, retrieval configs, and model IDs in git behind the CI golden eval gate.',
      'Schedule a live customer-led kill-switch and rollback drill before rolling off.',
      'Book 30/60/90-day check-ins to re-score against the original Pilot Charter baseline.',
    ],
    stories: [
      { id: 'x-colintjarvis-2113264496512762130', title: 'OpenAI FDE lesson: make the next customer able to solve it without you', tier: 'T2' },
      { id: 'epic-sepsis-model-falls-validation', title: "Michigan Medicine found gaps in Epic's sepsis predictions", tier: 'T5' },
      { id: 'x-eugeneyan-1964103249230774682', title: 'When evals saturate, inspect traces and add new evals', tier: 'T2' },
    ],
    templateSlug: 'fde-handoff-runbook-packet',
    templateTitle: 'FDE Handoff Runbook Packet',
    playbookSlug: 'fde-engagement-playbook',
    playbookTitle: 'Run an FDE engagement from discovery to handoff',
    exercise: 'Run the 2-Minute Pilot Pre-Mortem Scorer on a live or upcoming project and download your filled Markdown action plan.',
  },
];
