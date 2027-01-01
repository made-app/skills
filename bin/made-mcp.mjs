#!/usr/bin/env node
/**
 * Thin stdio shim for Made's remote Streamable HTTP MCP server.
 *
 * Interactive clients that support remote HTTP MCP natively (Claude, ChatGPT,
 * Claude Code, Cursor, Codex, VS Code) can connect to https://mcp.made.app/mcp
 * directly with OAuth 2.1 browser sign-in or `Authorization: Bearer made_sk_...`.
 *
 * Stdio-only clients and headless scripts can run `npx -y @made-app/mcp`:
 *   MADE_API_KEY=made_sk_... npx -y @made-app/mcp --surface dev --budget-cents 500
 */
import { spawn } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_ORIGIN = 'https://mcp.made.app';
export const MAX_BUDGET_CENTS = 100_000;

export const SURFACE_PATHS = Object.freeze({
  full: '/mcp',
  ads: '/ads/mcp',
  dev: '/dev/mcp',
  studio: '/studio/mcp',
});

export function resolveSurfaceUrl(surface, origin = DEFAULT_ORIGIN) {
  const key = (surface || 'full').trim().toLowerCase();
  const suffix = SURFACE_PATHS[key];
  if (!suffix) {
    throw new Error(
      `Unsupported Made MCP surface "${surface}". Expected one of: ${Object.keys(SURFACE_PATHS).join(', ')}.`,
    );
  }
  return `${origin.replace(/\/+$/, '')}${suffix}`;
}

export function parseBudgetCents(raw) {
  if (raw === undefined || raw === null || String(raw).trim() === '') return undefined;
  const trimmed = String(raw).trim();
  if (!/^\d+$/.test(trimmed)) {
    throw new Error(`Invalid budget cents "${raw}". Expected a positive integer (1-${MAX_BUDGET_CENTS}).`);
  }
  const value = Number.parseInt(trimmed, 10);
  if (value < 1 || value > MAX_BUDGET_CENTS) {
    throw new Error(`Budget cents ${value} out of range (1-${MAX_BUDGET_CENTS}).`);
  }
  return value;
}

export function parseCliOptions(argv, env = process.env) {
  let surface = env.MADE_MCP_SURFACE?.trim() || undefined;
  let url = env.MADE_MCP_URL?.trim() || undefined;
  let apiKey = env.MADE_API_KEY?.trim() || undefined;
  let budgetRaw = env.MADE_MCP_BUDGET_CENTS?.trim() || undefined;
  let help = false;
  const passthrough = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      help = true;
      continue;
    }
    if (arg === '--surface' && i + 1 < argv.length) {
      surface = argv[++i];
      continue;
    }
    if (arg.startsWith('--surface=')) {
      surface = arg.slice('--surface='.length);
      continue;
    }
    if (arg === '--url' && i + 1 < argv.length) {
      url = argv[++i];
      continue;
    }
    if (arg.startsWith('--url=')) {
      url = arg.slice('--url='.length);
      continue;
    }
    if (arg === '--api-key' && i + 1 < argv.length) {
      apiKey = argv[++i];
      continue;
    }
    if (arg.startsWith('--api-key=')) {
      apiKey = arg.slice('--api-key='.length);
      continue;
    }
    if (arg === '--budget-cents' && i + 1 < argv.length) {
      budgetRaw = argv[++i];
      continue;
    }
    if (arg.startsWith('--budget-cents=')) {
      budgetRaw = arg.slice('--budget-cents='.length);
      continue;
    }
    passthrough.push(arg);
  }

  const targetUrl = url || resolveSurfaceUrl(surface || 'full');
  const budgetCents = parseBudgetCents(budgetRaw);
  const trimmedKey = apiKey?.trim() || undefined;

  return {
    help,
    targetUrl,
    apiKey: trimmedKey,
    budgetCents,
    passthrough,
  };
}

export function buildProxyArgs(argv, env = process.env) {
  const opts = parseCliOptions(argv, env);
  const args = [opts.targetUrl];
  if (opts.apiKey) {
    args.push('--header', `Authorization: Bearer ${opts.apiKey}`);
  }
  if (opts.budgetCents !== undefined) {
    args.push('--header', `X-MADE-Budget-Cents: ${opts.budgetCents}`);
  }
  args.push(...opts.passthrough);
  return { ...opts, args };
}

export function usageText() {
  return [
    'Usage: made-mcp [options] [-- mcp-remote options]',
    '',
    'Options:',
    '  --surface <full|ads|dev|studio>   Select a Made MCP surface (env: MADE_MCP_SURFACE)',
    '  --url <https://...>               Override the MCP endpoint URL (env: MADE_MCP_URL)',
    '  --api-key <made_sk_...>           Headless API key auth, skips browser OAuth (env: MADE_API_KEY)',
    '  --budget-cents <1..100000>        Pre-authorized spend cap per call (env: MADE_MCP_BUDGET_CENTS)',
    '  -h, --help                        Show this help message',
    '',
    'Examples:',
    '  npx -y @made-app/mcp',
    '  npx -y @made-app/mcp --surface dev',
    '  MADE_API_KEY=made_sk_... npx -y @made-app/mcp --surface ads --budget-cents 500',
  ].join('\n');
}

function isDirectExecution() {
  if (!process.argv[1]) return false;
  try {
    return realpathSync(fileURLToPath(import.meta.url)) === realpathSync(path.resolve(process.argv[1]));
  } catch {
    return fileURLToPath(import.meta.url) === path.resolve(process.argv[1]);
  }
}

if (isDirectExecution()) {
  let built;
  try {
    built = buildProxyArgs(process.argv.slice(2), process.env);
  } catch (err) {
    console.error(`[made-mcp] ${err.message}`);
    process.exit(1);
  }

  if (built.help) {
    console.log(usageText());
    process.exit(0);
  }

  const require = createRequire(import.meta.url);
  const pkg = require('mcp-remote/package.json');
  const binRel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['mcp-remote'];
  const proxyBin = require.resolve(`mcp-remote/${binRel}`);

  const child = spawn(process.execPath, [proxyBin, ...built.args], {
    stdio: 'inherit',
  });

  child.on('exit', (code, signal) => {
    if (signal) process.kill(process.pid, signal);
    else process.exit(code ?? 0);
  });

  child.on('error', (err) => {
    console.error(`[made-mcp] failed to start mcp-remote: ${err.message}`);
    process.exit(1);
  });

  for (const signal of ['SIGTERM', 'SIGINT']) {
    process.on(signal, () => child.kill(signal));
  }
}
