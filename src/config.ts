// src/config.ts
const DEFAULT_BASE_URL = "https://api.moncashconnect.com/functions/v1";
export const PKG_VERSION = "0.1.0"; // keep in sync with package.json

export interface Config {
  apiKey: string;
  baseUrl: string;
  version: string;
}

export function loadConfig(env: Record<string, string | undefined>): Config {
  const apiKey = env.MONCASHCONNECT_API_KEY;
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("MONCASHCONNECT_API_KEY is required. Create a read-only key (sk_ro_...) in the MonCashConnect dashboard under Read-only / AI keys.");
  }
  if (!apiKey.startsWith("sk_ro_proj_") && !apiKey.startsWith("sk_ro_test_")) {
    throw new Error("MONCASHCONNECT_API_KEY must be a read-only key (starts with sk_ro_proj_ or sk_ro_test_). Do not use a full-power sk_proj_ key.");
  }
  const baseUrl = env.MONCASHCONNECT_BASE_URL?.trim() || DEFAULT_BASE_URL;
  return { apiKey, baseUrl, version: PKG_VERSION };
}
