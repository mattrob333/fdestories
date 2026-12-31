import assert from 'node:assert/strict';
import type { ExplorerStory } from '../src/lib/filter';
import { getGraphData } from '../src/lib/graph';
import { parsePastedContext } from '../src/lib/paste-matcher';
import { resolveStack } from '../src/lib/stack-resolver';

const graph = getGraphData()!;
const known = {
  software: new Set(graph.stories.flatMap((story) => [...story.platforms, ...story.software_types])),
  industry: new Set(graph.stories.flatMap((story) => story.industries)),
};
const sample: ExplorerStory = {
  id: 'other', title: 'A deployment', summary: '', tier: 2, org: '', author: '', date: '',
  source: '', phases: [], problems: [], software: ['agentic-workflow'], industries: [],
};
for (const [phrase, alias, slug] of [
  ['Claude', 'claude', 'anthropic-claude'],
  ['SharePoint', 'sharepoint', 'microsoft-sharepoint'],
  ['Microsoft Teams', 'teams', 'microsoft-teams'],
]) {
  const result = parsePastedContext(phrase, [sample, { ...sample, id: 'matched', software: [slug] }]);
  assert.equal(result.platforms[0]?.slug, alias);
  assert.equal(result.matchedStories[0]?.id, 'matched');
  assert.deepEqual(resolveStack(phrase, known).software, [slug]);
}
for (const [slug, ...packages] of [
  ['anthropic-claude', '@anthropic-ai/sdk', 'anthropic'],
  ['mcp', '@modelcontextprotocol/sdk', 'mcp'], ['openai', 'openai'], ['langchain', 'langchain'],
  ['langgraph', '@langchain/langgraph', 'langgraph'], ['postgres', 'pg', 'psycopg', 'pgvector'],
  ['aws-bedrock', '@aws-sdk/client-bedrock-runtime'],
  ['snowflake', 'snowflake-sdk', 'snowflake-connector-python'], ['slack', '@slack/bolt', 'slack-sdk'],
]) {
  for (const name of packages) {
    assert.deepEqual(resolveStack(name + '==1.2.3', known).software, [slug], name);
    const manifest = { name: 'openai', scripts: { test: 'mcp' }, devDependencies: { [name]: 'latest' } };
    assert.deepEqual(resolveStack(JSON.stringify(manifest), known).software, [slug]);
    assert.deepEqual(resolveStack(name + '-other', known).software, []);
  }
}
assert.deepEqual(resolveStack('Claude RAG over SharePoint PDFs', known).software, ['anthropic-claude', 'microsoft-sharepoint']);
assert.deepEqual(resolveStack('pgvector>=0.1\npsycopg[binary]==3\npg\n@slack/bolt', known).software, ['postgres', 'slack']);
assert.deepEqual(resolveStack('Healthcare RAG', known), { software: ['rag-enterprise-search'], platformCount: 0, industry: 'healthcare' });
assert.deepEqual(resolveStack('my-openai-proxy @other/mcp anthropic-test postgres-plus pgsql', known).software, []);
assert.deepEqual(resolveStack('openai pg slack', { software: new Set(['postgres']), industry: new Set() }).software, ['postgres']);
assert.deepEqual(resolveStack('', known).software, []);
console.log('test_stack_resolver: all assertions passed');
