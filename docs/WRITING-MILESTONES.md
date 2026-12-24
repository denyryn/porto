# Writing Section — Milestones

> Source decision: MDX-backed writing section, styled as a quiet Medium-like reading experience inside the existing dark Console system.
> Status: implemented 2026-12-23. First real post added: `migrate-your-build-from-home-server-to-github-actions.mdx`.
> Authoring guide for new posts: [WRITING.md](WRITING.md). RSS, contents rail, heading anchors, share dialog and code toolbar shipped after this milestone record; `WRITING.md` describes the current behaviour.

## Locked decisions

- Routes: `/writing` index and `/writing/<slug>` article pages, both statically prerendered.
- Source: `src/content/writings/<slug>.mdx`; filename is the slug.
- Frontmatter: `title`, `description`, `date`, optional `updated`, optional `draft`.
- Drafts are excluded from the index, routes, and nav check.
- `Writing` nav item appears only when at least one published post exists.
- Homepage showcase after Paper Trail shows the latest 3 published posts; it is hidden when the collection is empty.
- Article header: title, description as subtitle, byline `Deny Rianto`, publish date, computed reading time, optional updated date.
- Same non-sticky `Header` and `SiteFooter` as the rest of the site.
- Reading column: max `68ch`, centred in the page container, left-aligned.
- Typography: Inter for article title/headings; Source Serif 4 Variable for body; OpenTUI Mono for site chrome and code.
- Inline images: `public/images/writings/<slug>/...`, referenced as `/images/writings/...`. Include `width`/`height` in MDX (and `loading="lazy"` below the fold) to avoid layout shift.
- Out of scope: tags, categories, RSS, pagination, search, TOC, comments, share controls, claps, progress bar, custom MDX component library, cover-image schema.

## Milestone 1 — MDX pipeline and content collection

- [x] Install `@astrojs/mdx` and register `mdx()` in `astro.config.mjs`.
- [x] Install `@fontsource-variable/source-serif-4` and import it in `src/styles/global.css`.
- [x] Add `src/content.config.ts` defining the `writings` collection with the frontmatter schema and glob loader.
- [x] Add `src/lib/writings.ts` for published-entry sorting and reading-time calculation.

**Done when:** `npm run build` succeeds with an empty collection and draft entries are filtered out.

## Milestone 2 — Shared shell and navigation

- [x] Add `Writing` to `navItems` in `src/constants/site.ts`.
- [x] Add a `base` prop to `Header.astro` so hash links resolve to `/#work`, `/#about`, etc. outside the homepage.
- [x] Auto-hide the `Writing` nav item while the published collection is empty.
- [x] Extend `BaseLayout.astro` with per-page OG title/description/type and optional article publish/update metadata.
- [x] Keep existing pages unchanged by default.

**Done when:** existing pages render as before; from a non-home page, nav links land on the correct homepage sections; `Writing` stays hidden with no published posts.

## Milestone 3 — Writing index

- [x] Create `src/pages/writing/index.astro` with `prerender = true`.
- [x] Render published posts newest first as hairline rows: title, description, date.
- [x] Add a quiet empty state for direct visits when no posts exist.
- [x] Link each row to `/writing/<slug>/`.

**Done when:** a temporary fixture appears once, sorted correctly; drafts never appear; empty collection renders cleanly.

## Milestone 4 — Article page and reading styles

- [x] Create `src/pages/writing/[slug].astro` with `getStaticPaths()` and `render(entry)`.
- [x] Render the article header and MDX body inside the shared header/footer shell.
- [x] Add tokenised `.prose` styles in `global.css`: Source Serif 4 body, Inter headings, links, lists, blockquotes, code, images, rules.
- [x] Map Shiki CSS variables to existing palette tokens.
- [x] Ensure metadata uses separate flex spans, not middle-dot punctuation.
- [x] Include a back link to `/writing`.
- [x] Keep type sizing in rem/clamp, unitless line-height, `text-wrap: pretty` for prose, balanced headings, and wrapping safeguards.

**Done when:** the fixture renders fully; typography stays readable at desktop, 320px reflow, and 200% zoom; focus states and reduced-motion rules hold; no literal colours or font families bypass tokens.

## Milestone 5 — Documentation and final validation

- [x] Update the stale “no blog” line in `docs/PLAN.md`.
- [x] Remove the temporary fixture and confirm no placeholder post remains.
- [x] Run `npm run build`; confirm `/writing` prerenders and no draft route is generated.
- [x] Smoke-test list → post → back, nav from post to `/#work`, mobile menu, metadata, code blocks, images.
- [x] Run Hallmark `sloplint --render` on the writing routes; fix every `FAIL` and waive or fix `REFLEX`.
- [x] Review changed files against `web-design-guidelines`: focus-visible, reduced motion, keyboard access, contrast, zoom, reflow, semantics.
- [x] Confirm `Writing` nav hides again after the fixture is removed.

**Done when:** build exits 0, no temporary content remains, checks are clean, and the milestone list is complete.

## Milestone 6 — Homepage article showcase

- [x] Add `WritingSection` after `CredentialsSection` on the homepage.
- [x] Show the latest 3 published posts newest first, with title, description, and date.
- [x] Add an `All writing` link to `/writing`; hide the section when the collection is empty.
- [x] Share the writing-list styles between the index page and homepage showcase.
- [x] Verify fixture ordering, 3-post limit, draft exclusion, and empty-state hiding.

## Deferred

Tags, RSS, sitemap changes, pagination, search, TOC, comments, share controls, dynamic per-post OG images, co-located optimised images, and a custom MDX component library.
