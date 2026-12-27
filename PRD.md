# Security
Assets: AI key and quota, visitor's browser, project supply chain. No accounts, no personal data.

| Threat | Control |
|---|---|
| Key leak | server env var only, `server-only` import, .env git-ignored, GitHub push protection, gitleaks in CI, rotate on any leak |
| Quota abuse | rate limit per IP plus global daily cap in a shared store (not in-memory on serverless), spend limit at provider |
| Bad requests | POST only, check Origin and content type, body under 2 KB, prompt under 300 chars, timeout |
| Prompt injection | model has no tools or secrets; output parsed by strict Zod schema, ranges clamped, unknown keys rejected |
| XSS | render AI and link text as plain text; no dangerouslySetInnerHTML |
| Malicious share link | cap encoded and decompressed length, try/catch, schema validate, version check |
| Headers | CSP (start report-only, then enforce; avoid unsafe-eval), HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors 'none' |
| Dependencies | few packages, lockfile, `pnpm audit`, Dependabot, avoid releases newer than 2 weeks except security fixes |
| Error leaks | generic messages to client; never log keys or full prompts |

Origin checks don't stop scripts; rate limits and caps do.

## Release gate
Tests for bad schema, oversized link, oversized body and rate limit; secret scan of git history; security headers scan; run a Claude Code security review. This reduces risk and cannot guarantee safety.
