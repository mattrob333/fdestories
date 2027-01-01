import assert from 'node:assert/strict';
import type { ExplorerStory } from '../src/lib/filter';
import { getGraphData } from '../src/lib/graph';
import { parsePastedContext } from '../src/lib/paste-matcher';
import { canonicalPlatform, canonicalPlatforms, detectCauses, resolveStack } from '../src/lib/stack-resolver';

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

// New canonical alias, multi-SKU expansion, package, industry, and cause checks
assert.equal(canonicalPlatform('gemini'), 'google-gemini');
assert.deepEqual(canonicalPlatforms('copilot'), ['microsoft-copilot-studio', 'microsoft-365-copilot']);
assert.deepEqual(canonicalPlatforms('sap'), ['sap-s4hana', 'sap-ecc', 'sap-btp', 'sap-document-ai']);
assert.deepEqual(canonicalPlatforms('atlassian'), ['jira', 'confluence', 'bitbucket', 'atlassian-rovo']);
assert.deepEqual(canonicalPlatforms('purview'), ['microsoft-purview']);
assert.deepEqual(canonicalPlatforms('aws-bedrock'), ['aws-bedrock']);

assert.deepEqual(resolveStack('Google Gemini with Vertex AI', known).software, ['google-gemini', 'vertex-ai']);
assert.deepEqual(resolveStack('@google/genai==1.0.0', known).software, ['google-gemini']);
assert.deepEqual(resolveStack('google-generativeai>=0.8', known).software, ['google-gemini']);
assert.deepEqual(resolveStack('llama-index==0.12', known).software, ['llamaindex']);
assert.deepEqual(resolveStack('@aws-sdk/client-bedrock==3.0', known).software, ['aws-bedrock']);
assert.deepEqual(resolveStack('Copilot Studio with Purview', known).software, [
  'microsoft-copilot-studio', 'microsoft-purview',
]);
assert.equal(resolveStack('Copilot Studio with Purview', known).platformCount, 2);
assert.deepEqual(resolveStack('GitHub Copilot workflow', known).software, ['github', 'github-copilot-cli']);
assert.deepEqual(resolveStack('Atlassian workspace rollout', known).software, [
  'atlassian-rovo', 'bitbucket', 'confluence', 'jira',
]);
assert.equal(resolveStack('Atlassian workspace rollout', known).platformCount, 1);
assert.deepEqual(resolveStack('Atlassian Jira', known).software, ['jira']);
assert.deepEqual(resolveStack('SAP migration project', known).software, [
  'sap-btp', 'sap-document-ai', 'sap-ecc', 'sap-s4hana',
]);
assert.equal(resolveStack('SAP migration project', known).platformCount, 1);

// Industry non-hijack, false-positive guard, plurals, and life-sciences support (M7)
assert.equal(
  resolveStack('Pharmaceutical biotech clinical trial team automating invoice reconciliation', known).industry,
  'life-sciences',
);
assert.equal(resolveStack('DSCSA batch release cold chain', known).industry, 'life-sciences');
assert.equal(resolveStack('Hospitals and clinics deploying RAG', known).industry, 'healthcare');
assert.equal(resolveStack('Underwriting team with broker submissions', known).industry, 'insurance');
assert.equal(
  resolveStack('Manufacturing plant reviewing SOX segregation of duties and audit access', known).industry,
  'manufacturing',
);
assert.equal(
  resolveStack('Law firm reviewing compliance across litigation matters', known).industry,
  'legal',
);
for (const benign of [
  'Company reviewing compliance and state laws',
  'Company checking SOX audit',
  'Company checking invoice reconciliation',
  'Test coverage for the API',
  'The model claims it is done',
  'Function returns null',
  'Epic story in Jira',
  'Be patient with us',
  'Data warehouse procurement pipeline',
]) {
  assert.equal(resolveStack(benign, known).industry, undefined, `False positive industry for: ${benign}`);
}

// Causal detection, hyphenated terms (M1), bare vendor non-trigger (M2), & optional known.cause contract
const causeKnown = { ...known, cause: new Set(graph.ontology.root_causes.map((c) => c.id)) };
const withCauses = resolveStack('Saviynt non-human identity offboarding and SOX segregation of duties', causeKnown);
assert.ok(withCauses.causes?.includes('over-broad-agent-permissions'));
const hyphenated = resolveStack('text-to-SQL post-merger Day-2 end-to-end latency', causeKnown);
assert.ok(hyphenated.causes?.includes('undefined-business-semantics'), 'M1: text-to-SQL');
assert.ok(hyphenated.causes?.includes('missing-day2-ownership-and-rollback'), 'M1: Day-2');
assert.ok(hyphenated.causes?.includes('wrong-latency-or-metric-instrumentation'), 'M1: end-to-end latency');
assert.ok(hyphenated.causes?.includes('fragile-legacy-integration'), 'M1: post-merger');
assert.ok(!detectCauses('SAP NetSuite Oracle').includes('fragile-legacy-integration'), 'M2: bare vendor names must not imply fragile integration');
assert.ok(detectCauses('MuleSoft legacy ERP integration after post-M&A rollup').includes('fragile-legacy-integration'));
assert.ok(detectCauses('Undefined shared data definitions and inconsistent margin calculations').includes('undefined-business-semantics'));
assert.ok(detectCauses('Teams lack AI maturity assessments and NIST maturity baselines').includes('missing-workflow-discovery'));
assert.ok(detectCauses('Need departmental attribution and FinOps chargeback for shadow AI').includes('unbounded-agent-loops-or-routing'));
assert.ok(!('causes' in resolveStack('Healthcare RAG', known)), 'Must omit causes key when known.cause is not supplied');

console.log('test_stack_resolver: all assertions passed');
