import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildProxyArgs, parseBudgetCents, resolveSurfaceUrl } from '../bin/made-mcp.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('resolveSurfaceUrl maps full, ads, dev, and studio surfaces', () => {
  assert.equal(resolveSurfaceUrl('full'), 'https://mcp.made.app/mcp');
  assert.equal(resolveSurfaceUrl('ads'), 'https://mcp.made.app/ads/mcp');
  assert.equal(resolveSurfaceUrl('dev'), 'https://mcp.made.app/dev/mcp');
  assert.equal(resolveSurfaceUrl('studio'), 'https://mcp.made.app/studio/mcp');
  assert.throws(() => resolveSurfaceUrl('unknown'), /Unsupported Made MCP surface/);
});

test('buildProxyArgs defaults to https://mcp.made.app/mcp with no headers', () => {
  const res = buildProxyArgs([], {});
  assert.equal(res.targetUrl, 'https://mcp.made.app/mcp');
  assert.deepEqual(res.args, ['https://mcp.made.app/mcp']);
});

test('buildProxyArgs supports env vars MADE_MCP_SURFACE, MADE_API_KEY, and MADE_MCP_BUDGET_CENTS', () => {
  const res = buildProxyArgs([], {
    MADE_MCP_SURFACE: 'dev',
    MADE_API_KEY: 'made_sk_test123',
    MADE_MCP_BUDGET_CENTS: '500',
  });
  assert.equal(res.targetUrl, 'https://mcp.made.app/dev/mcp');
  assert.deepEqual(res.args, [
    'https://mcp.made.app/dev/mcp',
    '--header',
    'Authorization: Bearer made_sk_test123',
    '--header',
    'X-MADE-Budget-Cents: 500',
  ]);
});

test('CLI flags override env vars and preserve extra mcp-remote passthrough args', () => {
  const res = buildProxyArgs(
    ['--surface', 'ads', '--api-key=made_sk_flag', '--budget-cents', '1200', '--transport', 'http-only'],
    {
      MADE_MCP_SURFACE: 'dev',
      MADE_API_KEY: 'made_sk_env',
      MADE_MCP_BUDGET_CENTS: '300',
    },
  );
  assert.equal(res.targetUrl, 'https://mcp.made.app/ads/mcp');
  assert.deepEqual(res.args, [
    'https://mcp.made.app/ads/mcp',
    '--header',
    'Authorization: Bearer made_sk_flag',
    '--header',
    'X-MADE-Budget-Cents: 1200',
    '--transport',
    'http-only',
  ]);
});

test('MADE_MCP_URL and --url override surface routing', () => {
  const fromEnv = buildProxyArgs(['--surface', 'dev'], { MADE_MCP_URL: 'https://staging.mcp.made.app/mcp' });
  assert.equal(fromEnv.targetUrl, 'https://staging.mcp.made.app/mcp');

  const fromFlag = buildProxyArgs(['--url', 'http://localhost:8080/dev/mcp'], {
    MADE_MCP_URL: 'https://staging.mcp.made.app/mcp',
  });
  assert.equal(fromFlag.targetUrl, 'http://localhost:8080/dev/mcp');
});

test('parseBudgetCents rejects invalid or out-of-range values', () => {
  assert.equal(parseBudgetCents(undefined), undefined);
  assert.equal(parseBudgetCents('250'), 250);
  assert.throws(() => parseBudgetCents('0'), /out of range/);
  assert.throws(() => parseBudgetCents('100001'), /out of range/);
  assert.throws(() => parseBudgetCents('abc'), /Invalid budget cents/);
  assert.throws(() => parseBudgetCents('-10'), /Invalid budget cents/);
});

test('package.json, server.json, and skills/dev-assets/SKILL.md are in sync', () => {
  const pkg = JSON.parse(readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const server = JSON.parse(readFileSync(path.join(ROOT, 'server.json'), 'utf8'));
  const skill = readFileSync(path.join(ROOT, 'skills/dev-assets/SKILL.md'), 'utf8');

  assert.equal(pkg.version, server.version);
  assert.equal(server.packages[0].version, pkg.version);
  assert.deepEqual(
    server.remotes.map((r) => r.url),
    [
      'https://mcp.made.app/mcp',
      'https://mcp.made.app/ads/mcp',
      'https://mcp.made.app/dev/mcp',
      'https://mcp.made.app/studio/mcp',
    ],
  );
  assert.match(skill, /^---\nname: dev-assets\n/);
  assert.match(skill, /generate_batch/);
  assert.match(skill, /wait_all/);
});
