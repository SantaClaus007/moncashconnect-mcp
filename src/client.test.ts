// src/client.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { createClient, McpApiError } from "./client.ts";

const cfg = { apiKey: "sk_ro_test_x", baseUrl: "https://x/y", version: "0.1.0" };

function fakeFetch(status: number, body: unknown) {
  return async (_url: string, init: any) => ({
    status, ok: status >= 200 && status < 300,
    async json() { return body; },
    _init: init,
  }) as any;
}

test("call sends Bearer key + X-MCC-Client and returns the body on 200", async () => {
  let seen: any = null;
  const client = createClient(cfg, async (url: string, init: any) => { seen = { url, init }; return { status: 200, ok: true, async json() { return { balanceHtg: 5 }; } } as any; });
  const out = await client.call("mcp-balance", {});
  assert.deepEqual(out, { balanceHtg: 5 });
  assert.equal(seen.url, "https://x/y/mcp-balance");
  assert.equal(seen.init.headers.Authorization, "Bearer sk_ro_test_x");
  assert.equal(seen.init.headers["X-MCC-Client"], "mcp/0.1.0");
  assert.equal(seen.init.method, "POST");
});

test("a JSON {error} body throws McpApiError with the code", async () => {
  const client = createClient(cfg, fakeFetch(403, { error: "denied_kind" }));
  let err: unknown;
  try {
    await client.call("mcp-create-test-payment", { amount: 1 });
  } catch (e) {
    err = e;
  }
  assert.ok(err instanceof McpApiError);
  assert.equal((err as McpApiError).code, "denied_kind");
  assert.equal((err as McpApiError).status, 403);
});

test("a non-2xx with no error field throws http_<status>", async () => {
  const client = createClient(cfg, fakeFetch(500, {}));
  await assert.rejects(() => client.call("mcp-balance", {}), (e: any) => e instanceof McpApiError && e.code === "http_500");
});
