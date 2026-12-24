# Writing — Authoring Guide

How to write and ship a new post on `/writing`. Follow this so every article reads and behaves like the first one: `migrate-your-build-from-home-server-to-github-actions.mdx`.
Build history and milestones live in `docs/WRITING-MILESTONES.md`; site copy voice lives in `docs/COPYWRITING.md §0`.

## 1. File and frontmatter

- Path: `src/content/writings/<slug>.mdx`. The filename is the slug and the URL: `/writing/<slug>/`. Use lowercase kebab-case, no date prefix.
- Frontmatter (only these fields exist):

```yaml
---
title: "Migrate your build from home server to GitHub Actions"
description: "One or two sentences: what broke, what changed, what the reader gets."
date: 2026-03-05
updated: 2026-04-01   # optional, only when a published post is materially revised
draft: false          # true hides the post from index, route, feed and nav
---
```

- `title`: sentence case, plain statement, no trailing period, reads well on its own because it doubles as the share text and RSS item title.
- `description`: 1–2 sentences, used as the article dek, meta description, index row teaser and RSS item description. Say the concrete problem and the outcome, not a table of contents.
- `date`: `YYYY-MM-DD`, UTC. Do not backdate or edit it to fake freshness; use `updated` instead.
- No byline, date, reading time or title in the body. The template renders the `h1`, dek, date, reading time (200 wpm, code stripped), optional `Updated`, breadcrumb, contents, share dialog and RSS links.

## 2. Voice

- First-person engineering note: what I ran, what broke, what I changed. Dry and specific, like a lab notebook entry.
- Short declaratives. One idea per sentence. Active verbs: built, moved, pulled, pushed, checked, panicked.
- Concrete nouns only: tool names, commands, file names, real numbers actually observed. No invented benchmarks, quotes or counts.
- No hype adjectives, no filler openers, no "In conclusion" recap. End on a concrete outcome or rule of thumb.
- Banned words (from `COPYWRITING.md §0`): passionate, leverage, seamless, cutting-edge, journey, dynamic, robust, synergy, ninja, rockstar, results-driven, proven track record, plus the usual AI filler (delve, foster, empower, streamline, elevate, harness, unleash).
- Punctuation: sentence case in headings; curly apostrophes/quotes (`’ “ ”`) and `…` in prose; **no em dashes** in running copy (use a colon, comma or full stop); no exclamation marks; no clickbait or rhetorical-question openers.
- Keep names consistent across the post (e.g. GitHub Actions, GitHub Container Registry (GHCR), Dokploy, Docker). Backtick identifiers, commands, paths and env vars.

## 3. Structure

- Open with one or two short framing paragraphs before the first `##`: what used to happen and why it stopped working.
- Sections: 4–8 `##` headings, one idea each. A typical flow: problem/context → goal → approach → concrete artifact (code, commands, diagram) → trade-offs → short closing.
- `###` only for sub-steps inside a section. Do not use `#` in the body: the title comes from frontmatter. Do not skip heading levels (`##` before `###`).
- Heading text: sentence case, short enough to read in the contents rail (it truncates with ellipsis past the rail width). Put the specific words first: "The problem: HDD, home Wi-Fi, and heat" works, "A look at what went wrong on the server" does not.
- Every `##` and `###` goes into the contents rail automatically. Keep the section order the order a reader needs.

## 4. Body patterns

- Lists: `-` bullet items (the site renders dash markers) and `1.` numbered steps. Leave a blank line around every list in MDX. One nesting level at most.
- Bullet items start with a bold lead-in only when every item in that list does: `- **A small home server with HDD storage.** Fine for media and backups.`
- Use `>` for the one central takeaway sentence of the post; do not stack quotes as decoration.
- Use `**bold**` for lead-ins and key terms sparingly; inline code for anything a reader would copy: `` `docker pull` ``, `` `secrets.*` ``, `` `main` ``.
- Say each fact once. Do not restate the heading in the section's last line.

## 5. Code blocks

- Always fence with a language (`yaml`, `bash`, `ts`, `dockerfile`, ...) so Shiki highlights it.
- Do not wrap code blocks in HTML or add copy buttons: the page builds the toolbar (language label, Wrap, Copy) automatically.
- Keep lines readable on a phone (roughly 80 characters or less). The toolbar Wrap button is for long lines, not a substitute for readable code.
- Trim unrelated lines. A reader should be able to run or adapt the snippet without guessing what was removed.
- Never paste real secrets or webhook URLs; use `secrets.*` or placeholders and say so in prose, as the first post does with `DOKPLOY_DEPLOY_WEBHOOK_URL`.

## 6. Figures and diagrams

- When explaining a pipeline, topology or sequence, add a diagram instead of another bullet list. Only diagram real systems and real steps; never invent nodes or metrics.
- The article styles ship one diagram: a four-step pipeline in a hairline panel. Write it as raw MDX HTML:

```mdx
<figure class="pipeline-diagram" aria-label="Diagram of the build and deploy pipeline">
  <ol class="pipeline-diagram__track">
    <li class="pipeline-diagram__step">
      <span class="pipeline-diagram__stage">Push to main</span>
      <span class="pipeline-diagram__detail">A commit starts the workflow.</span>
    </li>
    <!-- ... -->
  </ol>
  <figcaption>The pipeline: push to main, build on a GitHub runner, pull on the home server.</figcaption>
</figure>
```

- Keep diagram labels in the body face and sentence case; the paragraph and list rhythm around the figure is handled by `.prose .pipeline-diagram` margins.
- Images: put files under `public/images/writings/<slug>/` and reference them as `/images/writings/<slug>/<file>`. Include descriptive `alt`, `width` and `height`, and `loading="lazy"` below the fold.

## 7. What not to add

- No tags or categories (the collection schema has no such fields), no custom table of contents, no manual bylines or read-time text, no engagement widgets, no cover-image frontmatter.
- Do not re-implement the share dialog, RSS or heading anchors in a post; they come from the layout and the article script.
- Do not duplicate the closing "Back to writing" / pager / footer; the `[slug].astro` template renders them.

## 8. Pre-publish checklist

1. `npm run build` passes; the route is `/writing/<slug>/` and the post appears on `/writing`, the homepage Writing section (latest 3) and `/rss.xml`.
2. Draft while writing (`draft: true`) then flip to `false`; confirm no draft route or feed item exists.
3. Read it once out loud for the voice rules in §2, then grep for em dashes, `...`, straight quotes, banned words.
4. Check 320px and 390px widths: headings reflow, code wraps or scrolls inside the block only, no horizontal page scroll.
5. Confirm the contents rail (desktop ≥1600px) / Contents disclosure (narrower), heading anchors and Share links point at the right section and URL.
6. Run `node ~/.config/opencode/skills/hallmark/scripts/sloplint.mjs --url http://localhost:4321/writing/<slug>/ --render` if available; no `FAIL`. (The article routes carry an existing waiver for 44c/79 in `src/styles/base.css`; URL-mode runs cannot see that stamp and report it as `REFLEX`.)
7. If the post was already published and changed materially, set `updated` to today.
