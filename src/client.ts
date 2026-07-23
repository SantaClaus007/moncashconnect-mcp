// src/client.ts
import type { Config } from "./config.ts";

export class McpApiError extends Error {
  constructor(public code: string, public status: number) {
    super(code);
    this.name = "McpApiError";
  }
}

type FetchLike = (url: string, init: any) => Promise<{ status: number; ok: boolean; json(): Promise<any> }>;

export interface ApiClient {
  call(endpoint: string, body: Record<string, unknown>): Promise<any>;
}

export function createClient(config: Config, fetchImpl: FetchLike = fetch as unknown as FetchLike): ApiClient {
  return {
    async call(endpoint, body) {
      const res = await fetchImpl(`${config.baseUrl}/${endpoint}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${config.apiKey}`,
          "Content-Type": "application/json",
          "X-MCC-Client": `mcp/${config.version}`,
        },
        body: JSON.stringify(body ?? {}),
      });
      let json: any = {};
      try { json = await res.json(); } catch { json = {}; }
      if (!res.ok || (json && typeof json === "object" && "error" in json)) {
        const code = (json && json.error) ? String(json.error) : `http_${res.status}`;
        throw new McpApiError(code, res.status);
      }
      return json;
    },
  };
}
