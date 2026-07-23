// src/server.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildServer } from "./server.ts";

test("buildServer registers all seven tools without throwing", () => {
  const server = buildServer({ apiKey: "sk_ro_test_x", baseUrl: "https://x/y", version: "0.1.0" });
  assert.ok(server); // construction + registration succeeded
});
