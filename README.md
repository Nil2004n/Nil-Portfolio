# Nilotpal Guha — portfolio and blog

Next.js (App Router) + TypeScript. Editorial journal design (Newsreader + JetBrains Mono, light/dark).

## Run locally

```bash
nvm use            # Node 24 (.nvmrc). Verified with v24.22.2. Minimum: Node 22.18 (build-info script runs as TypeScript).
npm install
npm run dev        # http://localhost:3000
```

Preview the production build:

```bash
# example.com is a placeholder for LOCAL TESTING only; it is not a production setting.
SITE_URL=https://example.com npm run build
PORT=3000 npm start
```

`SITE_URL` is read at **build** time. Without it, a production build emits no
sitemap/RSS and no social-image URL, rather than shipping localhost URLs.

## Environment variables (names only)

| Name | Purpose |
|---|---|
| `SITE_URL` | Public origin, no trailing slash. Canonicals, sitemap, RSS, social image. |
| `BLOG_TEST_FIXTURES` | `1` shows clearly-labelled test posts for local layout checks. Never set in production. |
| `PORT` | Port for `npm start` (default 3000). |

See `.env.example`.

## Checks

```bash
npm run lint
npm run typecheck
npm run test:e2e   # builds twice (default + fixtures), runs Playwright on system Chromium
```

`npm test` runs unit tests (Vitest). `test:e2e` needs a Chromium: it uses `CHROMIUM_PATH` if set,
else `/usr/bin/chromium` if present, else Playwright's own browser (`npx playwright install chromium`).
It picks free ports at run time and sets `SITE_URL=https://example.com` as local test configuration only.
`npm run check` runs lint, type check, unit tests and e2e in one go.

Verified locally only: lint, type check, unit tests, production build, and Playwright (Chromium) smoke
tests. Not verified: any CMS or publishing flow, Antideploy login or deployment, other browsers, screen readers.
It verifies the zero-post state, labelled test fixtures, draft exclusion, 360px
layout, keyboard focus, themes and invalid slugs. It does **not** test any real
CMS, sign-in, publishing, unpublishing or export.

## Before going live (checklist, nothing here has been done)

- Set `SITE_URL` to the real public origin (the `https://example.com` in the e2e script is local test configuration only).
- Roles in `content/experience.ts` are all confirmed by the author; add new ones with `confirmed: false` until you have checked them.
- Bump `nowUpdated` in `content/now.ts` whenever you review `/now`.
- `.github/workflows/ci.yml` runs lint, type check, unit and e2e tests. It has not been pushed or run on GitHub.
- Not measured: Lighthouse scores, real-device performance. Accessibility: an automated axe check (WCAG 2 A/AA, serious and critical only) runs in the e2e suite; it is not a substitute for screen-reader testing.

Social images: `/og/<key>` are generated at build time from an allowlist (pages, projects, posts). Nothing from the request is rendered.

## Updating content

All facts live in `content/`, so routine edits don't touch components:

- `content/site.ts` — name, headline, email, LinkedIn/GitHub, nav, blog categories
- `content/projects.ts` — case studies, other projects, awards (add `links` only for URLs you are happy to publish)
- `content/experience.ts` — roles (`confirmed: false` = needs your confirmation before launch), education, credentials, skills

Intentionally not on the site: phone number, Instagram, résumé download, headshot.

## Blog

Content is read through a small interface in `lib/blog/` (`BlogSource`). Today it
returns zero posts (designed empty state). A real provider only needs to
implement `getPublishedPosts()` and return **published posts only**.
Browser publishing is planned but **not implemented**; the provider is pending approval.
Pages revalidate every 300 seconds (`revalidate` in the blog routes).

## Deployment (Antideploy)

Not deployed. No account login, provisioning or upload has been done.
Steps will be finalized after approval, following Antideploy's current docs.
