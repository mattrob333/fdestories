export interface Prompt {
  id: string;
  tool: string;
  title: string;
  goal: string;
  placeholder: string | null;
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
    tool: 'Windsurf',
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
];

export const AI_FILES = [
  { path: '/llms.txt', name: 'Index', hint: 'Start here — one line per story' },
  { path: '/llms-full.txt', name: 'Everything in one file', hint: 'Full library in one Markdown file' },
  { path: '/api/index.json', name: 'Structured data', hint: 'JSON metadata & tag lookups' },
] as const;
