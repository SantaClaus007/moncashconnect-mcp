// src/tools/run.ts
import type { ApiClient } from "../client.ts";
import { McpApiError } from "../client.js";
import type { ToolDef } from "./defs.ts";

// Friendly, non-leaking messages for the error codes the endpoints return.
const HINTS: Record<string, string> = {
  denied_kind: "This key cannot perform that action. create_test_payment needs a sandbox key (sk_ro_test_).",
  denied_limit: "Daily read or reveal cap reached for this key. Try again later.",
  denied_expired: "This read-only key has expired. Create a new one in the dashboard.",
  denied_revoked: "This read-only key was revoked.",
  denied_inactive: "The project for this key is not active.",
  reason_required: "reveal_payment needs a reason of at least 5 characters.",
  invalid_reference: "The reference must be letters, digits, hyphen or underscore, up to 100 characters.",
  invalid_amount: "amount must be a whole number between 1 and 100000.",
  not_found: "No key matched. Check MONCASHCONNECT_API_KEY.",
  bad_key: "Missing or malformed API key.",
};

export async function runTool(client: ApiClient, def: ToolDef, args: Record<string, unknown>) {
  try {
    const data = await client.call(def.endpoint, args ?? {});
    return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
  } catch (e) {
    if (e instanceof McpApiError) {
      const hint = HINTS[e.code] ?? `The request failed (${e.code}).`;
      return { isError: true, content: [{ type: "text" as const, text: `Error: ${e.code}. ${hint}` }] };
    }
    const msg = e instanceof Error ? e.message : "unknown error";
    return { isError: true, content: [{ type: "text" as const, text: `Error contacting MonCashConnect: ${msg.slice(0, 200)}` }] };
  }
}
