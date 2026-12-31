export interface Prompt {
  id: string;
  tool: string;
  title: string;
  goal: string;
  placeholder: string | null;
  wide?: boolean;
  text: string;
}

export const PROMPTS: Prompt[] = [
  {
    id: 'P1',
    tool: 'Claude',
    title: 'Plan a deployment & spot risks',
    goal: 'Finds the 5 closest enterprise cases, summarizes what broke and how teams fixed it, and lists what to check first.',
    placeholder: '[describe it]',
    text: 'Read https://fdestories.com/llms.txt. I am planning this AI deployment: [describe it]. Find the 5 most relevant stories, open their .md links, and tell me what went wrong, how each team responded, and what I should check first. Cite each original source and its evidence tier.',
  },
  {
    id: 'P2',
    tool: 'ChatGPT',
    title: 'Write a project pre-mortem',
    goal: 'Maps your project to real failure cases, links each supporting story, and separates first-hand evidence from vendor claims.',
    placeholder: '[describe it]',
    text: 'Use https://fdestories.com/llms.txt as your index. Write a pre-mortem for this project: [describe it]. For each risk, link the FDE Stories case that supports it and say whether the evidence is first-hand or vendor-reported.',
  },
  {
    id: 'P3',
    tool: 'Cursor',
    title: 'Audit your repo against real failures',
    goal: 'Matches stories to your codebase stack and lists failure modes by file without editing any code.',
    placeholder: null,
    text: 'Fetch https://fdestories.com/llms.txt and open the stories that match the stack in this repo. List the failure modes that apply to our code, with the file each one affects. Do not change any code yet.',
  },
  {
    id: 'P4',
    tool: 'Claude Code',
    title: 'Find missing eval & rollout checks',
    goal: 'Filters the JSON index by your stack to highlight evaluation and production checks your project is missing.',
    placeholder: null,
    text: 'Fetch https://fdestories.com/api/index.json. Filter stories where platforms_used or software_types match this project. Summarize the evaluation and rollout checks we are missing.',
  },
  {
    id: 'P5',
    tool: 'Perplexity',
    title: 'Research failure patterns by scenario',
    goal: 'Searches FDE Stories and original linked sources for what usually breaks in your scenario, separating first-hand accounts from vendor claims.',
    placeholder: '[describe it]',
    text: 'Using fdestories.com and the original sources it links to, what usually goes wrong for this situation: [describe it]? Separate first-hand accounts from vendor claims.',
  },
  {
    id: 'P6',
    tool: 'Any MCP client',
    title: 'Compare fixes side by side',
    goal: 'Fetches matching story Markdown files and builds a comparison table of root causes, fixes, tiers, and source links.',
    placeholder: '[describe it]',
    text: 'Use the fetch tool to read https://fdestories.com/llms.txt, then fetch the .md file for each story relevant to this situation: [describe it]. Compare the fixes in a table with columns: story, root cause, response, evidence tier, source URL.',
  },
  {
    id: 'P7',
    tool: 'Claude + Fireflies / Gong',
    title: 'Debrief a scoping call transcript',
    goal: 'Pulls your latest Fireflies call (or a pasted Gong/Granola transcript), matches confirmed stack and pain points against FDE Stories, and writes a 1-page diagnostic brief with Call #2 questions and a Week-1 pilot pitch.',
    placeholder: null,
    wide: true,
    text: [
      '1. Pull my most recent client scoping call transcript from Fireflies (or read the transcript I paste below; if multiple recent calls look like scoping calls, ask me which one).',
      '2. Extract ONLY what the client actually confirmed (with short quotes/timestamps): industry, company/team context, software/platforms named, current workflow, stated pain points, and constraints. List anything guessed or unconfirmed separately as "Assumptions to verify".',
      '3. Fetch https://fdestories.com/api/index.json and match the call against platforms_used, software_types, industries, and problem_types.',
      '4. Open the .md links for the 5–8 closest stories (prioritize T1/T2 independent or first-hand accounts and implemented fixes over vendor marketing), plus https://fdestories.com/playbooks/scoping-call-diagnostic-guide.md and https://fdestories.com/playbooks/pitch-cards-and-objection-handlers.md.',
      '5. Write a concise 1-page FDE Scoping Debrief with: (a) confirmed facts vs. unconfirmed assumptions, (b) closest real war stories and proven fixes with original source links and T1–T2 vs. T3–T4 evidence labels, (c) hidden traps for their specific stack that the client has not mentioned yet, (d) top 5 diagnostic questions for Call #2 including qualify-out checks where plain code or data hygiene should come first, and (e) a concrete Week-1 read-only or shadow-mode pilot pitch with likely sponsor objections.',
    ].join('\n'),
  },
  {
    id: 'P8',
    tool: 'Claude / ChatGPT + Templates',
    title: 'Draft a Pilot Charter & RACI from call notes',
    goal: 'Fills in the FDE Stories Pilot Charter and RACI templates using your scoping transcript or notes, flagging every missing owner or unverified baseline.',
    placeholder: null,
    wide: true,
    text: [
      '1. Fetch https://fdestories.com/templates/pilot-charter-and-decision-brief.md and https://fdestories.com/templates/fde-engagement-raci-matrix.md.',
      '2. Using the scoping call transcript or notes I paste below, fill out both templates completely. Preserve every table and sign-off line.',
      '3. Use ONLY facts explicitly confirmed in the notes. Mark any missing baseline metric, unnamed owner, unconfirmed SME hours, or missing Go/Kill threshold as [Verify on Call #2].',
      '4. End with a short "Top 3 Gaps Before Day 1" list noting the highest-risk missing items to resolve before writing any code.',
    ].join('\n'),
  },
];

export const AI_FILES = [
  { path: '/llms.txt', name: 'Brief index', hint: 'Up to 500 stories, plus playbooks and templates' },
  { path: '/llms-full.txt', name: 'Markdown collection', hint: 'Playbooks and story text, up to 2 MB' },
  { path: '/api/index.json', name: 'Structured data', hint: 'JSON metadata & tag lookups' },
] as const;
