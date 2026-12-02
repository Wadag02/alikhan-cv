# Executed verification

Verified on Windows with Node.js 24.18.0 and Microsoft Edge through Playwright, 3 December 2026 (Asia/Qyzylorda).

- Next.js production build completed successfully; all seven project pages and required application routes generated.
- Strict TypeScript and ESLint checks passed before final publication checks.
- Server integration: 12 scenarios passed against the real Next.js production handlers and a local Upstash REST test double. Covered zero passive counts, one consistent increment per request, cooldown, GET/HEAD behavior, source allowlist, preview isolation, missing PDF, Redis failure, unauthorized reads, CSRF rejection, owner login, secure cookies, session tampering, logout and login rate limiting.
- Browser checks cover filters, project evidence, draft 404, eye collection/persistence/deduplication, scroll progress, direct portal entry, actual PDF download, private routes, application source, playground simulation, 320/390/768/1440 px layouts and keyboard entry.
- The automated homepage WCAG A/AA axe scan includes color contrast and returned no violations. This is an automated check, not a claim of complete accessibility conformance.
- Desktop, mobile and final portal screenshots were visually inspected.

Initial checks caught a local-origin mismatch in the PDF POST route, which was fixed. Mobile navigation tests were corrected to inspect active state while the menu is collapsed rather than forcing the hidden navigation to be visible.

Live Redis service configuration and durability remain untested because no production Upstash credentials are configured. The test double does not execute Redis Lua in a real Redis engine. No Lighthouse score is claimed. The final browser-suite result and deployment URL are recorded in the delivery message.
