# Portfolio — Copywriting

Every user-facing string for the site, final unless marked *(draft)*.
Facts restricted to `docs/CV.md`. Structure from `docs/PLAN.md`. Design from `docs/DESIGN.md`.

---

## 0. Voice

**Register:** a printed profile in a design annual — declarative, dry, first-name-basis. Not a résumé, not a sales page.

Rules:
1. Short declaratives. One idea per sentence. Full stop beats a comma splice.
2. Verbs do the work: *built, shipped, integrated, deployed, owned, maintained*. Not *was responsible for*.
3. Concrete nouns only — Go, PostgreSQL, Kubernetes, SatuSehat. No abstractions standing in for facts.
4. No adjectives about himself. "Detail-oriented", "passionate", "innovative" never appear.
5. Numbers only where the CV has them: 2 years, 90%, 85%, 35%, 100%, 3.88, 815.
6. Sentence case for running text; ALL CAPS only in Canopee display and micro-labels.
7. No exclamation marks anywhere. The display banners state their section and stop; the closing band says `SAY HI` and stops.

Banned words: passionate, leverage, seamless, cutting-edge, journey, dynamic, robust, synergy, ninja, rockstar,
"results-driven", "proven track record". They date the page and say nothing.

Also banned, because they read as machine-written even when the sentence is true:

8. Negation chains — "no telemetry, no network requests, no remote code", "no screenshots, no DevTools,
   nothing leaves the browser". State what runs, then at most one absence.
9. A closing aphorism on every card. One card may land a line; nine in a row is a template.
10. Self-assessment with no object — "practiced cross-team communication", "clean, maintainable code",
    "adept at". Say what was built and who it was handed to.
11. "end to end" more than three times on the page. It is a house phrase, not a tic.
12. Em dashes in running copy — the colon-shaped tell of machine prose. Use a colon, a comma, or a full
    stop. En dashes stay only inside date ranges (`Sept 2025 – Dec 2026`).

---

## 1. Navigation

| Slot | Copy |
|---|---|
| Header left | `Semarang, ID` |
| Header center | `Deny Rianto, Fullstack Engineer` |
| Menu items | `Work` · `About` · `Stack` · `Experience` · `Contact` |
| Section anchors | `#work` `#about` `#stack` `#experience` `#contact` |
| Skip link (a11y) | `Skip to content` |

No "Home" item — the wordmark is the home link.

---

## 2. Opening strip

**Display (Canopee, 65–86px) — this is the page's only `<h1>`, carrying the `#work` section label:**

> BUILT, SHIPPED.

**Portrait:** left slot, 4:5, 0px radius. Placeholder art until a real photo exists.

**Subhead (Editorial New 17px) — professional profile, not a project count:**

> Fullstack engineer in Semarang, Indonesia. Two years shipping web and mobile products end to end. Schema, API, container, deploy.

**Downloads (text links under the subhead, `download` attribute):**

| Label | File |
|---|---|
| `Download CV (PDF)` | `/resume.pdf` |
| `Portfolio (PDF)` | `/deny-rianto-portfolio.pdf` |

---

## 3. Work section

Nine cards. Visuals are off: every card renders a hairline rule and a stack kicker (`NEXT`, `GO`, `INERTIA`,
`JAVA`, `LARAVEL`, `EXPO`, then `MV3` on the three tools). A card with more than one picture cycles them inside its plate.

### Card 1 — Katresna Creations
- **Title:** `Katresna Creations`
- **Description:** A digital service platform: Strapi content, Next.js SSR for search visibility, PostgreSQL, S3-compatible media. Paying customers across Asia and the Americas, on a self-hosted Docker pipeline behind a reverse proxy.
- **Metadata:** `Fullstack Developer · Katresna · Mar 2025 – Present`
- **Link label:** `katresna.web.id`
- **Visual:** none for now — stack kicker only (assets kept, unreferenced)

### Card 2 — National Games Competition Platform
- **Title:** `National Games Competition Platform`
- **Description:** Go services, a Nuxt and Tailwind interface, PostgreSQL, and Docker deploys for a national competition platform. Delivered ahead of schedule as DevOps and Fullstack Engineer, owning the stack end to end.
- **Metadata:** `Fullstack & DevOps · Azura Labs · Sept 2025 – Dec 2026`
- **Visual:** none for now — stack kicker only (assets kept, unreferenced)

### Card 3 — National Competition System
- **Title:** `National Competition System`
- **Description:** Sole developer of a national competition platform: 90% delivered in week one; reworked an inherited legacy codebase for 85% better performance. Led IT delivery from week two, aligning teams and vendor integrations.
- **Metadata:** `Hybrid Fullstack Engineer & IT Lead · ID Career · Aug 2026 – Dec 2026`
- **Visual:** none for now — stack kicker only (assets kept, unreferenced)

### Card 4 — Enterprise Task Distribution & Document Processing Platform
- **Title:** `Enterprise Task Distribution & Document Processing Platform`
- **Description:** Trademark application documents, assigned and processed for a government ministry: Java Spring Boot, jQuery, Bootstrap. Contributed 35% of the development phase, then took over all bugfix work from senior engineers.
- **NDA:** client is a directorate under a government ministry; the domain (trademark application processing) may be described, the client's name may not. The description must not repeat the title.
- **Metadata:** `Fullstack Engineer · Azura Labs · Sept 2025 – Dec 2026`
- **Visual:** none (NDA) — stack kicker only

### Card 5 — SatuSehat Hospital Integration
- **Title:** `SatuSehat Hospital Integration`
- **Description:** A hospital feature wired into Indonesia’s national health platform. Laravel, jQuery, Bootstrap. The integration was the work; the screen was the easy part.
- **Metadata:** `Fullstack Engineer · Azura Labs · 2025 – Dec 2026`
- **Visual:** none (NDA) — stack kicker only

### Card 6 — Mobile App
- **Title:** `Cross-Platform Mobile App`
- **Description:** A cross-platform mobile app in React Native and Expo, delivered in sprint cycles within a remote Agile team. Held the API contract and data flow with backend engineers.
- **Metadata:** `Remote Mobile Developer · PT. Muri Digital Grup Internasional · Apr 2025 – Jun 2025`
- **Visual:** none (NDA) — stack kicker only

### Card 7 — Histora (portfolio-only, not sourced from jobhunt `full-content.md`)
- **Title:** `Histora`
- **Description:** A browser extension that removes chosen pages from history as they load. Rules match domain, subdomain, keyword, and path exactly, with an audit log and a scheduled re-check. All of it runs on the device, with no network requests.
- **Metadata:** `Browser extension · Personal · 2026`
- **Link label:** `github.com/denyryn/histora`
- **Visual:** none — stack kicker `MV3`

### Card 8 — Wecom (portfolio-only, not sourced from jobhunt `full-content.md`)
- **Title:** `Wecom`
- **Description:** Point at any element on a page, leave a comment, and export a locator a coding agent can act on: selector, tag, text, geometry, URL. Reads the DOM instead of a screenshot; nothing leaves the browser.
- **Metadata:** `Browser extension · Personal · 2026`
- **Link label:** `github.com/denyryn/wecom`
- **Visual:** none — stack kicker `MV3`

### Card 9 — Authentia (portfolio-only, not sourced from jobhunt `full-content.md`)
- **Title:** `Authentia`
- **Description:** A TOTP authenticator in the toolbar: live codes, a vault encrypted behind a passcode, encrypted backups, and QR capture by framing the code on the page, no camera. Chromium MV3 and Firefox MV2.
- **Metadata:** `Browser extension · Personal · 2026`
- **Link label:** `github.com/denyryn/authentia`
- **Visual:** none — stack kicker `MV3`

### Media controls (only on cards with more than one image)
| Slot | Copy |
|---|---|
| Previous button (`aria-label`) | `Previous image` |
| Next button (`aria-label`) | `Next image` |
| Position counter (live region) | `1 / 3` — current image, then total |

---

## 4. Section banners

Every section opens with an ink-black, full-bleed display band. One line, left-aligned to the shell,
Bodoni Moda 700, `−0.03em` tracking, parchment type. The band is the section's labelling heading —
it carries the `id` the section's `aria-labelledby` points at. The small caption-scale `h2` it
replaced is gone; the kicker/note lines beneath it remain.

| Section | Word | Em advance | Size | At 390 / 768 / 1200 / 1440 |
|---|---|---|---|---|
| Work grid | `SELECTED WORK` | 8.45 | 5.62cqw | 21 / 41 / 63 / 76px |
| About | `ABOUT` | 3.49 | 13.60cqw | 50 / 98 / 153 / 184px |
| Stack | `STACK` | 3.29 | 14.41cqw | 53 / 104 / 163 / 195px |
| Experience | `THE RECORD` | 6.38 | 7.45cqw | 27 / 54 / 84 / 101px |
| Credentials | `PAPER TRAIL` | 6.53 | 7.27cqw | 27 / 53 / 82 / 99px |

Sizes are half the old full-measure fill (owner request, Nov 2026). `cqw` of the shell content box —
the line never wraps and never clips horizontally.

**Shrink on scroll:** a GSAP `ScrollTrigger` scrubs each band from display size down to a slim
caption bar (26px, `0.14em` tracking) as it travels from the lower viewport to
centre screen; scrolling back up grows it again. Without JS or under `prefers-reduced-motion` the
band stays at display size. Print replaces the band with the same words as a plain caption-scale
charcoal label (no ink fill). Vertical padding is minimal by design — the black sits close around
the type.

The banner words state their section and stop. No subtitle, no chip.

---

## 5. About block

**Section label:** `ABOUT` — caption scale, uppercase, wide tracking. Same treatment as `STACK`,
`THE RECORD`, `PAPER TRAIL`; it is the section's `h2`, not a display headline.

**Canopee drop cap:** `D` (decorative, first letter of the name)

**Body, one column capped at ~65ch (58 of 60 words — cut before adding):**

> Deny Rianto builds systems end to end: schema and API through container and reverse proxy. Two years of production work: a national competition platform, a ministry trademark system, a hospital integration on Indonesia’s national health platform, and a Singapore-to-Indonesia remittance platform under NDA. Go, Laravel, Nuxt. He leads IT delivery, integrates third-party vendors, and owns what ships.

**Byline beneath the body (Editorial New 17px, Charcoal):**

> Deny Rianto · fullstack engineer · Semarang, ID

The byline closes the paragraph it follows — there is no second column and no portrait in this block, so
nothing sits alone in an empty half. The title and city reach the document through the body and the byline,
not through a claim set in display type.

---

## 6. Closing banner

> SAY HI

Full-bleed ink-black band below the footer — the page's last element. The whole band is a
`mailto:denyrianto@outlook.com` link; `aria-label` spells out the destination for screen readers.
Bodoni Moda 700, `14.6cqw`, parchment type, centred; a Lucide `arrow-up-right` sits in the
top-right corner. Hover and `:focus-visible` shift the word and the arrow to Ember Orange and the
focus outline keeps the band keyboard-visible. Print hides it — a mailto is dead weight on paper.
Decorative-feeling, functional in fact: it is the final call to action.

---

## 7. Stack section

**Section label:** `STACK`
**Kicker (Editorial New 16px, Charcoal):**

> Six languages. One deployment habit.

**Micro-line beneath (Editorial New 14px, Charcoal):**

> Ordered by use: CORE first, FAMILIAR last.

| Row label | Copy |
|---|---|
| `CORE` | `Go · Nuxt.js · Docker · Tailwind CSS · Laravel · Agent Harness · CI/CD` |
| `WORKING` | `Java Spring Boot · React · jQuery · Bootstrap · Git · Linux server administration · PostgreSQL · MySQL` |
| `FAMILIAR` | `TypeScript · Next.js · Express.js · NestJS · Inertia · Strapi · Minio · Redis · Kubernetes · Jenkins · Nomad · Grafana` |

Separator `·` throughout — never `/`, never commas inside a row (commas imply a sentence, dots imply a set).

---

## 8. Experience section

**Section label:** `THE RECORD`

Small kicker beneath: `Roles, newest first.`

### Row 1
- **Role:** `Hybrid Fullstack Engineer & IT Lead`
- **Org:** `ID Career`
- **Dates:** `Aug 2026 – Dec 2026`
- **Line:** Sole developer of a national competition platform: 90% delivered in week one; reworked an inherited legacy codebase for 85% better performance. Led IT delivery from week two, aligning teams and vendor integrations through launch.
- **Stack:** `Laravel · Inertia · React · NestJS · Next.js · Jenkins · Git`

### Row 2
- **Role:** `Hybrid Fullstack Engineer`
- **Org:** `Azura Labs`
- **Dates:** `Sept 2025 – Dec 2026`
- **Line:** Five responsibilities: a national competition platform in Go and Nuxt, a ministry trademark system in Spring Boot, SatuSehat in Laravel, production maintenance, and a Singapore-to-Indonesia remittance platform under NDA, with DevOps and incident response.
- **Stack:** `Go · Nuxt.js · Tailwind CSS · PostgreSQL · Docker · Java Spring Boot · jQuery · Bootstrap · Laravel · Git · Next.js · MySQL · Redis · Nomad · Grafana`

### Row 3
- **Role:** `Remote Mobile Developer`
- **Org:** `PT. Muri Digital Grup Internasional`
- **Dates:** `Apr 2025 – Jun 2025`
- **Line:** Cross-platform mobile delivery in a remote Agile team: sprint planning, daily stand-ups, and a shared API contract with the backend.
- **Stack:** `React Native · Expo · Redux · Git`

### Earlier (caption line, no card)
> Earlier: curriculum content developer at Politeknik Negeri Semarang, writing WordPress and WooCommerce course modules (Oct – Dec 2024).

The overlapping `Sept 2025 – Dec 2026` (Azura) and `Aug 2026 – Dec 2026` (ID Career) rows are both genuine. Do not merge them, do not add an explanation on the page.

---

## 9. Credentials

**Section label:** `PAPER TRAIL`

Small kicker beneath: `Education, GPA, five certifications.`

**Left block:**

> **D4, Computer Engineering Technology**
> Politeknik Negeri Semarang · 2022–2026
> GPA 3.88 / 4.00

**Right block (rows, issuer + date in Charcoal caption):**

| Line | Caption |
|---|---|
| `TOEIC 815/990` | `ETS · 2026` |
| `Frontend Developer (React)` | `HackerRank · Jun 2025` |
| `Problem Solving (Basic)` | `HackerRank · Jun 2025` |
| `Oracle Database Programming SQL` | `Oracle Academy · Jul 2023` |
| `Oracle Database Design` | `Oracle Academy · May 2023` |

---

## 10. Contact / footer

**The closing banner lives in §6** — `SAY HI`, built (Nov 2026).

**Left column — link list, each label is the destination:**

| Label | href |
|---|---|
| `denyrianto@outlook.com` | `mailto:denyrianto@outlook.com` |
| `github.com/denyryn` | `https://github.com/denyryn` |
| `linkedin.com/in/denyrianto` | `https://linkedin.com/in/denyrianto` |
| `portfolio.rianto.site` | `https://portfolio.rianto.site` |

**Right column — stamp seal:**

| Field | Copy |
|---|---|
| Top caption | `THIS IS TO CERTIFY` |
| Signature line | handwritten-style `Deny Rianto` |
| Row 1 | `NAME` — `Deny Rianto` |
| Row 2 | `BASE` — `Semarang, ID` |
| Row 3 | `YEAR` — `2026` |

**Colophon (caption, centred, Charcoal):**

> Set in Bodoni Moda and Source Serif 4. Written, built, deployed, and maintained by one pair of hands.

**Copyright line:**

> © 2026 Deny Rianto. Cookieless, aggregate page counts only.

Vercel Web Analytics is installed (cookieless, aggregate, no cross-site tracking). Keep the
claim true: no cookies, no personal profiles. If a tracking or cookie-based tool is ever added,
cut the clause rather than soften it.

**Phone:** intentionally absent from the site. Do not add it back without a decision in `PLAN.md §11`.

---

## 11. SEO & social

**`<title>`**

> Deny Rianto, Fullstack Engineer & DevOps, Semarang

**Meta description (151 chars):**

> Fullstack engineer in Semarang, ID. Go, Laravel, Nuxt, PostgreSQL, Docker. Two years building government, fintech, healthcare, and competition systems.

**OG title**

> Deny Rianto, Fullstack Engineer

**OG image**

> `/images/og.jpg` — 1200×630, portrait centred on its own background.

**OG description**

> Two years of production web and mobile systems: Go, Laravel, Nuxt, PostgreSQL, Docker. Built end to end, deployed on self-hosted infrastructure.

**`Person` JSON-LD values**

| Field | Value |
|---|---|
| `name` | `Deny Rianto` |
| `jobTitle` | `Fullstack Engineer` |
| `address` | `Semarang, Central Java, Indonesia` |
| `email` | `denyrianto@outlook.com` |
| `alumniOf` | `Politeknik Negeri Semarang` |
| `sameAs` | GitHub, LinkedIn, `https://portfolio.rianto.site` |
| `knowsAbout` | `Go`, `Laravel`, `Nuxt.js`, `PostgreSQL`, `Docker`, `Java Spring Boot`, `React`, `TypeScript`, `Next.js`, `NestJS`, `Kubernetes`, `Jenkins`, `Strapi`, `MySQL`, `Redis`, `React Native` |

---

## 12. Alt text

Alt text describes what is visible, not the project's value.

| Image | Alt |
|---|---|
| Portrait | `Stylised portrait of Deny Rianto against a warm parchment background.` |
| Katresna card | `Katresna Creations homepage: service listings on a cream background.` |
| Competition platform card | `Competition platform interface showing a leaderboard and bracket view.` |
| Enterprise platform card | `Task distribution dashboard with document queues, data tables, and navigation.` |
| SatuSehat card | `Hospital patient record screen with national health platform integration status.` |
| Mobile app card | `Cross-platform mobile app screens on a phone frame.` |
| Stamp seal | `Decorative postage stamp reading Deny Rianto, Semarang, 2026.` |
| Banners | none — real text in the DOM (heading / link), nothing to describe |

Write the real alt after the screenshot is chosen; the above are placeholders that already describe the intended shot.
Card plates render `alt=""` on purpose: the title, description, and metadata already say what the project is, and
the carousel announces position, so a description of the picture would only repeat the card. An empty `alt=""`
is correct for the banners and for the plates.

---

## 13. Length budget

Display type sets the budget. Anything that must be read at 300px+ has to survive being cut in half.

| Element | Target | Hard ceiling |
|---|---|---|
| Banner phrase | 2 words | 13 characters |
| Section headline (Canopee 65–86px) | 2–4 words | 5 words |
| Project description | 25–35 words | 40 words |
| Experience line | 20–30 words | 35 words |
| Bio paragraph | ~50 words | 60 words |
| Meta description | 140–150 chars | 155 chars |

---

## 14. Consistency ledger

Facts used, and where they come from — check this before publishing.

| Claim | CV source |
|---|---|
| 2 years of experience | Professional Summary |
| 90% of build in first week | ID Career bullet |
| 85% performance improvement by reworking an inherited legacy codebase | ID Career bullet |
| 35% of development phase | Azura Labs, item 2 |
| 100% bugfix ownership | Azura Labs, items 2 and 4 |
| Production maintenance: 100% bugfixing | Azura Labs, item 4 |
| Singapore-to-Indonesia remittance platform under NDA; bank disbursement, DevOps, incident response | Azura Labs, item 5 |
| Trademark application processing; 35% development phase then 100% bugfix from senior engineers | Azura Labs, item 2 |
| Delivered ahead of schedule | Azura Labs, item 1 |
| GPA 3.88/4.00 | Education |
| TOEIC 815/990 (2026) | Certifications |
| Katresna URL | Projects |
| All 5 project stack lists | Experience + Projects tech stack lines |
| Job titles and dates | Experience |
| Agent Harness tool listed | Technical Skills -> DevOps & Tools |
| Histora, Wecom, Authentia — portfolio-only; not in jobhunt full-content.md; owner confirmation required | Projects -> Browser extensions |

Anything not in this table does not go on the page.
