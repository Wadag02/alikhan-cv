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

## Revision — 3 December 2026
- Owner confirmed final-year Software Engineering status, 15+ hackathons, and Senate industrial practice.
- Practice report records 8–30 June 2026. Public copy summarizes digital processes and documentation; internal details excluded.
- Education now prioritizes OOP, algorithms, databases, CV/ML, architecture/testing and cloud/networks based on supplied AITU curriculum and coursework.
- KZ/EN/RU selector (English default); session choice retained across portfolio and project pages.
- Fixed-width segmented XP with clipping; final-section CV; revised portrait framing, proportional typography and terrain transitions.
- Reference reviewed: https://github.com/andrewwoan/woan-minecraft-folio (inspiration only; no source/assets copied).
- Lint and production build pass. Original 11 browser tests pass; added multilingual/responsive/XP/detail test passes after correcting its scroll-to-bottom setup. WCAG A/AA automated scan passes for all three languages.
