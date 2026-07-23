// src/server.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { Config } from "./config.ts";
import { createClient } from "./client.js";
import { TOOL_DEFS } from "./tools/defs.js";
import { runTool } from "./tools/run.js";

export function buildServer(config: Config): McpServer {
  const client = createClient(config);
  const server = new McpServer({ name: "moncashconnect", version: config.version });

  for (const def of TOOL_DEFS) {
    server.registerTool(
      def.name,
      { description: def.description, inputSchema: def.inputShape },
      async (args: Record<string, unknown>) => runTool(client, def, args),
    );
  }
  return server;
}
