#!/usr/bin/env node
// src/index.ts
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { buildServer } from "./server.js";

async function main() {
  let config;
  try {
    config = loadConfig(process.env);
  } catch (e) {
    // Config errors go to stderr (never the key), then exit non-zero.
    process.stderr.write(`${e instanceof Error ? e.message : e}\n`);
    process.exit(1);
    return;
  }
  const server = buildServer(config);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  // stdio transport keeps the process alive; nothing more to do here.
}

main().catch((e) => {
  process.stderr.write(`Fatal: ${e instanceof Error ? e.message : e}\n`);
  process.exit(1);
});
