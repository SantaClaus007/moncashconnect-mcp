// src/tools.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { TOOL_DEFS } from "./tools/defs.ts";
import { runTool } from "./tools/run.ts";
import { McpApiError } from "./client.ts";

const byName = (n: string) => TOOL_DEFS.find((d) => d.name === n)!;

test("exactly seven tools, none exposing writes beyond sandbox test-pay", () => {
  assert.equal(TOOL_DEFS.length, 7);
  const names = TOOL_DEFS.map((d) => d.name).sort();
  assert.deepEqual(names, ["create_test_payment","debug_payment","get_api_health","get_balance","get_payment","list_transactions","reveal_payment"]);
});

test("runTool returns the endpoint body as text on success", async () => {
  const client = { call: async (ep: string) => { assert.equal(ep, "mcp-balance"); return { balanceHtg: 42, mode: "live" }; } };
  const res: any = await runTool(client as any, byName("get_balance"), {});
  assert.equal(res.isError, undefined);
  assert.match(res.content[0].text, /balanceHtg/);
  assert.match(res.content[0].text, /42/);
});

test("runTool maps an McpApiError to an isError result with the code", async () => {
  const client = { call: async () => { throw new McpApiError("denied_limit", 429); } };
  const res: any = await runTool(client as any, byName("reveal_payment"), { reference: "R", reason: "debugging" });
  assert.equal(res.isError, true);
  assert.match(res.content[0].text, /denied_limit/);
});
