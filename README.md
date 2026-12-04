# Fickle Dragon Publishing

This repository is the authoritative code and project home for the Fickle Dragon
Publishing website at `fickledragon.com`.

The site is live in production. This Next.js app runs on Appwrite Sites and has
served `fickledragon.com` since it replaced the former WordPress site on
September 27, 2026. The canonical origin is `https://www.fickledragon.com`;
Cloudflare redirects the apex domain to it. Post-launch monitoring and the
retirement or archive of the old WordPress installation are tracked in
[#11](https://github.com/novelcoder/FickleDragon.com/issues/11).

This repository is for the publisher site; Jamie McFarlane and Mac Worden remain
distinct reader-facing author brands.

The authoritative local checkout is:

```text
~/Projects/fickledragon.com
```

## Local development

The site uses Next.js, React, and TypeScript.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` to review it locally. Before opening a pull request,
run:

```bash
npm run lint
npm run build
```

Book pages are served from `/books/[slug]` and load the shared Appwrite catalog
on the server. Copy `.env.example` to `.env.local` and provide a server-only
`CATALOG_API_KEY` with `rows.read` access. Do not expose this key through a
`NEXT_PUBLIC_` variable.

Indexing is separately controlled by the server-only `SITE_INDEXING_ENABLED`
variable. Production sets it to the exact value `true`. Leave it false or unset
for local, preview, and staging deployments; with any other value, pages,
`robots.txt`, and `sitemap.xml` are non-indexable.

Optional analytics uses the existing Fickle Dragon GA4 property. Production sets
the server-only `GA4_MEASUREMENT_ID` to `G-SS2ZB4J95T`; set it elsewhere only
where analytics is intentionally enabled. Missing or malformed values disable
both the Google tag and the consent interface. The browser receives the validated
ID through the root layout; it is not configured with a `NEXT_PUBLIC_`
variable.

The site uses first-party basic consent mode: it does not load Google code or
send Analytics requests until a visitor selects **Allow analytics**. Consent
and GA cookies have a six-month maximum. Page views are sent manually with
automatic page views disabled so Next.js navigation records one event per URL.
Keep the GA4 web stream's Enhanced Measurement option **Page changes based on
browser history events** disabled; Google documents that this provider-side
option can independently emit history page views even when
`send_page_view: false`, which would duplicate the application events.

Book routes load from the shared Appwrite catalog, so production and any other
deployment must provide the server-only `CATALOG_API_KEY`.

`WORDPRESS_SERIES_AND_BOOK_INVENTORY.md` is a dated factual inventory of the
former WordPress site's published series and book pages, taken before launch. It
is migration reference material, not a complete bibliography.

## Project plan

GitHub issues are the authoritative plan. The launch sequence below is kept for
history, in dependency order rather than issue-number order. The site has
launched; see the issue tracker for current status and later work. Issue #3 was
closed as not planned, and #9 as superseded by the completed cutover.

1. [#4 Bootstrap the repository and import the current project plans](https://github.com/novelcoder/FickleDragon.com/issues/4)
2. [#1 Create a non-production code-first MVP with the intended homepage aesthetic](https://github.com/novelcoder/FickleDragon.com/issues/1)
3. [#5 Define the holistic site design, content disposition, routes, and blog strategy](https://github.com/novelcoder/FickleDragon.com/issues/5)
4. [#3 Create the Appwrite Site and stage custom domains without DNS cutover](https://github.com/novelcoder/FickleDragon.com/issues/3)
5. [#6 Audit Appwrite, prove one publisher record, and define the publishing workflow](https://github.com/novelcoder/FickleDragon.com/issues/6)
6. [#12 Track deferred master-plan scope not covered by implementation issues](https://github.com/novelcoder/FickleDragon.com/issues/12)
7. [#7 Create the publisher business, contact, and policy pages](https://github.com/novelcoder/FickleDragon.com/issues/7)
8. [#8 Implement metadata, structured data, canonicals, sitemap, and indexability rules](https://github.com/novelcoder/FickleDragon.com/issues/8)
9. [#2 Add and test legacy redirects in the non-production site](https://github.com/novelcoder/FickleDragon.com/issues/2)
10. [#9 Prepare the production cutover and rollback runbook without executing it](https://github.com/novelcoder/FickleDragon.com/issues/9)
11. [#10 Execute the approved DNS cutover and launch the Appwrite site](https://github.com/novelcoder/FickleDragon.com/issues/10)
12. [#11 Monitor the launch and retire or archive WordPress only after stabilization](https://github.com/novelcoder/FickleDragon.com/issues/11)

Issue #12 was the pre-launch umbrella for deferred scope.

## Workflow

- Associate work with a GitHub issue before creating a branch.
- Use pull requests for changes to `main`.
- Treat a merge to `main` as a production release: Appwrite Sites deploys it to
  the live site.
- Do not change Appwrite settings, hosting, DNS, public URLs, or the old
  WordPress installation unless an issue explicitly authorizes it.
