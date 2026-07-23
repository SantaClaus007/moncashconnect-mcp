// src/config.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "./config.ts";

test("loadConfig requires MONCASHCONNECT_API_KEY", () => {
  assert.throws(() => loadConfig({}), /MONCASHCONNECT_API_KEY/);
});

test("loadConfig rejects a non-read-only key", () => {
  assert.throws(() => loadConfig({ MONCASHCONNECT_API_KEY: "sk_proj_abc" }), /read-only/i);
});

test("loadConfig accepts an sk_ro_ key and defaults the base URL", () => {
  const c = loadConfig({ MONCASHCONNECT_API_KEY: "sk_ro_test_" + "a".repeat(48) });
  assert.equal(c.apiKey.startsWith("sk_ro_test_"), true);
  assert.equal(c.baseUrl, "https://api.moncashconnect.com/functions/v1");
  assert.equal(typeof c.version, "string");
});

test("loadConfig honors MONCASHCONNECT_BASE_URL override", () => {
  const c = loadConfig({ MONCASHCONNECT_API_KEY: "sk_ro_proj_x", MONCASHCONNECT_BASE_URL: "https://x/y" });
  assert.equal(c.baseUrl, "https://x/y");
});
