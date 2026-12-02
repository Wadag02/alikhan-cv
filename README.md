# My World — Alikhan Nauanov

A personal portfolio built as a quiet, Minecraft-inspired journey: curiosity, learning, practical projects and the next professional chapter. All visitor-facing content is English.

## Run locally

Requires Node.js 20.9 or newer (built with Node 24) and npm.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The public portfolio and real PDF download work without environment variables. The owner dashboard displays configuration/unavailable states instead of fabricated statistics.

## Routes

- `/`: full portfolio and seven environmental chapters.
- `/projects`: filterable project index; `/projects/[slug]`: evidence-based case studies.
- `/apply/skywhisper-monolotus`: focused internship application, noindex.
- `/playground`: simulated world progress, visual intensity, eyes, portal and sword/book comparison, noindex. No real resume endpoint is called by its simulation.
- `/admin/login`, `/admin/analytics`: owner-only aggregate analytics, noindex.
- `POST /api/resume`: centrally managed PDF download.

## Architecture

Next.js App Router, strict TypeScript, React, Tailwind CSS, Motion, original SVG/CSS art, Upstash Redis, ESLint and Playwright. Public project detail pages use Server Components. Interactive exploration and filters use Client Components. Content lives in typed `src/content` modules. Project and achievement data modules are server-only; only explicitly public records are passed to the browser. Draft fields never enter public RSC props, HTML, metadata or sitemap.

The scenery moves from Overworld through forest, stone workshop, deepslate, emerald caverns, a muted Nether-inspired palette and the stronghold. Native scrolling remains available. Motion Values drive parallax and the XP bar; the displayed percentage only updates on integer changes. Reduced-motion preferences disable animation.

Intersection Observer awards 12 eyes after 750 ms of meaningful chapter visibility: About 1, Education 2, Skills 2, AI workflow 1, Projects 2, Achievements 2, Goals 2. Validated milestone IDs live in sessionStorage. Repeated visits do not award duplicates. Direct contact navigation illuminates all 12 frame slots cinematically without adding fake exploration milestones. Three slots sit on each side; the four corners remain empty. The portal never leads to combat or a separate End scene.

## Resume and privacy

Replace `content/documents/alikhan-nauanov-cv.pdf` with a valid PDF; every download control uses it automatically. The current file is the owner's supplied CV, unchanged. It includes the contact phone already present in that document. The Next.js tracing configuration includes the PDF in the Vercel Function.

A normal POST form supplies an allowlisted source. The server validates the PDF before analytics, attempts one Lua script for related counter increments, then returns `application/pdf`, `attachment; filename="Alikhan_Nauanov_CV.pdf"`, and `private, no-store`. GET and HEAD do not count. Unrecognized sources become `other`. The short-lived 10-second cooldown cookie contains only a constant flag, not a visitor identifier. An aggregate 120-request/minute analytics cap limits amplification without collecting IP histories. It is not a bot-proof or unique-user measurement. Redis failures do not block the file. Counts represent tracked download request responses, not a guarantee the file was saved.

Only total, daily and allowlisted source counts are retained. Daily boundaries use Asia/Almaty (UTC+5). `VERCEL_ENV` chooses production or preview; all other runs use development. No visitor identity, private referrer, IP history or fingerprint is stored. The playground never increments counters.

## Owner access

Set a password of at least 16 characters and an independent random session secret of at least 32 characters. Do not use example values. Credentials remain in server environment variables. Server-side constant-time comparison protects the login; HMAC-signed, random-nonce sessions expire after eight hours. Cookies are HttpOnly, SameSite=Strict, Secure in production. All analytics reads independently verify the session. Login uses a shared Redis attempt limit (10 attempts per 15 minutes); production login fails closed if Redis is missing/unreachable. Development uses a process-local limiter when Redis is absent. This intentionally simple single-owner scheme can temporarily lock out the owner under sustained login abuse; use a managed identity provider if that becomes a concern. Logout removes the browser session; stolen tokens remain valid until expiry or secret rotation.

The dashboard shows total, today, 7 days, 30 days, daily chart/table and source breakdown, including internship-page requests. Date filtering selects 7 or 30 days. No fake demo numbers appear in the application.

## Vercel deployment

1. Import the GitHub repository `Wadag02/alikhan-cv` into the existing Vercel account.
2. Keep the detected Next.js framework, repository root, `npm run build` and default output settings. This is a server-backed Next.js deployment, not a static export.
3. Deploy. Add `NEXT_PUBLIC_SITE_URL=https://YOUR_DOMAIN` and redeploy so canonical and Open Graph URLs and sitemap use the production domain. No Redis subscription is needed for the public site.
4. To enable analytics, create an Upstash Redis database in the Upstash console or through **Vercel Marketplace → Storage → Upstash → Redis**, then connect it to the Vercel project. Select the intended plan explicitly; this project does not enable paid services.
5. Copy the database's `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` into Vercel environment variables. The URL/token must be the REST credentials, not a Redis TCP connection string.
6. Add `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET` as secret server variables. Never use a `NEXT_PUBLIC_` prefix for them. Redeploy after changing environment variables.
7. Visit `/admin/login`, sign in, request the CV once, and verify the source and daily counters. Preview deployments use a separate key namespace even if they share the database.

Official setup reference: https://upstash.com/docs/redis/overall/getstarted

## Editing and assets

See `CONTENT_GUIDE.md` for portrait/CV replacement, projects, achievements and application pages. `VERIFICATION.md` records source confidence, missing evidence and test limits. `ASSET_LICENSES.md` records the licensed local pixel font and original illustrations. `DESIGN.md` describes visual decisions.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
node tests/server-integration.mjs
```

Browser tests use installed Microsoft Edge via Playwright; change `channel` or install a Playwright browser on another machine. The integration script needs a completed production build, starts temporary listeners on 3101/3102 and uses random in-memory test credentials. It temporarily renames the working PDF to test the missing-file path and restores it in a `finally` block. Do not run it against a live checkout serving public traffic. Its REST test double verifies handler integration and expected counter semantics; it is not proof of live Upstash availability or Redis execution. A live verification remains necessary after configuration.

The project does not claim measured Lighthouse scores, complete WCAG conformance, commercial engineering experience or unverified competition victories.
