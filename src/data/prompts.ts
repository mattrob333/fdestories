export interface Prompt {
  id: string;
  tool: string;
  text: string;
}

export const PROMPTS: Prompt[] = [
  {
    id: 'P1',
    tool: 'Claude',
    text: 'Read https://fdestories.com/llms.txt. I am planning this AI deployment: [describe it]. Find the 5 most relevant stories, open their .md links, and tell me what went wrong, how each team responded, and what I should check first. Cite each original source and its evidence tier.',
  },
  {
    id: 'P2',
    tool: 'ChatGPT',
    text: 'Use https://fdestories.com/llms.txt as your index. Write a pre-mortem for this project: [describe it]. For each risk, link the FDE Stories case that supports it and say whether the evidence is first-hand or vendor-reported.',
  },
  {
    id: 'P3',
    tool: 'Cursor',
    text: 'Fetch https://fdestories.com/llms.txt and open the stories that match the stack in this repo. List the failure modes that apply to our code, with the file each one affects. Do not change any code yet.',
  },
  {
    id: 'P4',
    tool: 'Windsurf',
    text: 'Fetch https://fdestories.com/api/index.json. Filter stories where platforms_used or software_types match this project. Summarize the evaluation and rollout checks we are missing.',
  },
  {
    id: 'P5',
    tool: 'Perplexity',
    text: 'Using fdestories.com and the original sources it links to, what usually goes wrong when companies deploy [type of AI system] in [industry]? Separate first-hand accounts from vendor claims.',
  },
  {
    id: 'P6',
    tool: 'Any MCP client',
    text: 'Use the fetch tool to read https://fdestories.com/llms.txt, then fetch the .md file for each story about [problem]. Compare the fixes in a table with columns: story, root cause, response, evidence tier, source URL.',
  },
];

export const AI_FILES = [
  { path: '/llms.txt', name: 'Index' },
  { path: '/llms-full.txt', name: 'Everything in one file' },
  { path: '/api/index.json', name: 'Structured data' },
] as const;
