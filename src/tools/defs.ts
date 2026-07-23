// src/tools/defs.ts
import { z } from "zod";

export interface ToolDef {
  name: string;
  description: string;
  endpoint: string;
  inputShape: z.ZodRawShape;
}

const reference = z.string().regex(/^[a-zA-Z0-9-_]{1,100}$/, "letters, digits, hyphen, underscore, max 100");

export const TOOL_DEFS: ToolDef[] = [
  {
    name: "get_payment",
    description: "Get one payment by its merchant reference: existence, amount, status, and timestamps. Customer data is masked.",
    endpoint: "mcp-get-payment",
    inputShape: { reference: reference },
  },
  {
    name: "list_transactions",
    description: "List recent transactions, masked, up to 50 per page. Filter by status, type, or date range. Use the returned nextCursor to page.",
    endpoint: "mcp-list-transactions",
    inputShape: {
      status: z.string().optional(),
      type: z.string().optional(),
      from: z.string().optional(),
      to: z.string().optional(),
      limit: z.number().int().min(1).max(50).optional(),
      cursor: z.string().optional(),
    },
  },
  {
    name: "get_balance",
    description: "Get the merchant's current available balance in HTG.",
    endpoint: "mcp-balance",
    inputShape: {},
  },
  {
    name: "debug_payment",
    description: "Explain why a payment is in its current state, with a sanitized diagnosis and suggestion. Does not expose provider internals.",
    endpoint: "mcp-debug-payment",
    inputShape: { reference: reference },
  },
  {
    name: "create_test_payment",
    description: "Create a SANDBOX test payment and return a payment URL and reference. Requires a sandbox read-only key (sk_ro_test_). Never moves real money.",
    endpoint: "mcp-create-test-payment",
    inputShape: {
      amount: z.number().int().min(1).max(100000),
      description: z.string().max(60).optional(),
    },
  },
  {
    name: "get_api_health",
    description: "Report the abstract MonCashConnect service status (operational or degraded) and environment. No infrastructure internals.",
    endpoint: "mcp-api-health",
    inputShape: {},
  },
  {
    name: "reveal_payment",
    description: "Reveal the UNMASKED customer details for exactly one payment. Requires a reason (5+ chars). Audited and rate-limited. Use only when genuinely needed.",
    endpoint: "mcp-reveal-payment",
    inputShape: {
      reference: reference,
      reason: z.string().min(5, "a short reason is required, 5 characters or more"),
    },
  },
];
