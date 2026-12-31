#!/usr/bin/env node
/**
 * Thin stdio shim for Made's remote Streamable HTTP MCP server.
 *
 * The real server runs at https://mcp.made.app/mcp with OAuth 2.1 browser sign-in.
 * Clients that support remote HTTP MCP servers natively (Claude, ChatGPT, Claude Code,
 * Cursor, Codex, VS Code) should connect to https://mcp.made.app/mcp directly.
 *
 * Stdio-only clients can run `npx -y @made-app/mcp`, which launches `mcp-remote`
 * pointed at https://mcp.made.app/mcp (overrideable via MADE_MCP_URL).
 */
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const DEFAULT_URL = 'https://mcp.made.app/mcp';
const url = process.env.MADE_MCP_URL?.trim() || DEFAULT_URL;

const require = createRequire(import.meta.url);
const pkg = require('mcp-remote/package.json');
const binRel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['mcp-remote'];
const proxyBin = require.resolve(`mcp-remote/${binRel}`);

const child = spawn(process.execPath, [proxyBin, url, ...process.argv.slice(2)], {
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
