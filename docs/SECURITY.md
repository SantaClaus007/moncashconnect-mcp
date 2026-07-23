# Security

## Reporting an issue

If you find a security issue in this package, please report it to the MonCashConnect security contact rather than opening a public issue. Include steps to reproduce and the version of `@moncashconnect/mcp` you are using.

## What this package does

- It is a local (stdio) MCP server. It runs on your machine and is not a hosted service.
- It calls only `api.moncashconnect.com`. It makes no other outbound network requests.
- It never logs your API key. It never logs the raw, unmasked PII returned by `reveal_payment`.
- Every tool it exposes is read only. None of the seven tools can move money or write to your live account.

## Key handling

- Read your key from the `MONCASHCONNECT_API_KEY` environment variable only; never hard code it in a config file that gets committed.
- Scope keys to read-only: use `sk_ro_proj_...` for live access and `sk_ro_test_...` for sandbox access. A full power key is rejected at startup.
- Rotate or revoke a key at any time from the MonCashConnect dashboard, under Read-only / AI keys. Revoking a key takes effect immediately; no restart of this package is required beyond the next call.
- If a key is ever exposed (committed to a repo, pasted into a shared chat, and so on), revoke it from the dashboard immediately and issue a new one.
