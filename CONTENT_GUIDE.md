# Editing content

All content is English. Keep verifiable professional facts separate from learning goals.

## Profile and portrait

Edit `src/content/profile.ts` for name, biography, contacts, highlights, skills, education, goals, languages and interests. The portrait is `public/images/profile.webp`; replace it with the owner's real photo, retaining the filename. Keep approximately 800 px maximum width and a portrait crop. Never replace it with a synthetic likeness.

## Resume

Replace `content/documents/alikhan-nauanov-cv.pdf`. This is the only canonical PDF and is bundled by the route tracing rule. Do not add personal identifiers or account credentials. POST download actions automatically serve the replacement with the professional filename `Alikhan_Nauanov_CV.pdf`.

## Projects

Add a `Project` object to `src/content/projects.ts`. Start with `visibility: 'draft'`. Include a unique slug, title, category, technologies, description, project type and source evidence. Confirm the personal role before adding it. Optional fields are hidden when absent. Supported filters are Backend, AI / ML, Hackathons, University and Product.

```ts
{ slug: 'new-project', title: 'New project', subtitle: 'What it does',
  description: 'A factual summary.', category: ['Backend'], tags: ['Go'],
  type: 'Personal project', visibility: 'draft', icon: 'code', color: 'blue',
  evidence: 'Link or document supporting this entry.' }
```

Change visibility to public after checking the facts. The page, index, filter and sitemap update automatically. Screenshots belong in `public/images/projects/`; set `image` and `imageAlt`. Artwork on a card is a conceptual original illustration, not a screenshot of the product.

## Achievements

Edit `src/content/achievements.ts`. Add event name, verified date or an explicitly broad date, detail, result, optional public reference and visibility. A registration message is not proof of attendance. Do not infer a project's competition from its commit date. Avoid duplicate records for the same datathon. The IEEE certificate is at `public/images/achievements/ieee-certificate.webp`.

## Employer pages

Duplicate `src/app/apply/skywhisper-monolotus/page.tsx` into another employer route and create a new typed content module similar to `src/content/applications.ts`. Keep noindex metadata. Add a new download source only by editing the fixed allowlist in `src/lib/analytics.ts`; do not accept arbitrary query strings as Redis keys. The main portfolio stays employer-independent.

## Resume item design

Compare sword/book variants in `/playground`. The public final item defaults to the sword. To switch permanently, pass `variant="book"` to the final `ResumeItem` in `src/components/World.tsx`. Keep one primary resume item.

## Analytics

Connect Redis and configure owner secrets as described in README. Open `/admin/login`, then `/admin/analytics`. These routes are intentionally absent from public navigation and the sitemap. Noindex is not the access-control mechanism; server session checks are.
