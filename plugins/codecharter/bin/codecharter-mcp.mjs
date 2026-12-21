#!/usr/bin/env node
// Starts the CodeCharter MCP server from the installed .NET tool (dotnet tool install -g CodeCharter.Cli).
import { spawn } from 'node:child_process';

const child = spawn('codecharter', ['mcp', ...process.argv.slice(2)], { stdio: 'inherit' });
child.on('error', (error) => {
  console.error(`CodeCharter CLI not found (${error.message}). Install it with: dotnet tool install -g CodeCharter.Cli`);
  process.exit(1);
});
child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 1);
});
