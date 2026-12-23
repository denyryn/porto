# Portfolio content sync: jobhunt -> portfolio

> Source of truth: `/home/denyryn/Projects/personal/jobhunt/full-content.md` (last updated 2026-12-23, jobhunt `main` at `0049762`).
> Portfolio snapshot: 2026-10-27 (`docs/CV.md`), porto `main` at `2f934c6`.
> Status: applied 2026-12-23. Decisions on open questions used defaults: keep Histora/Wecom/Authentia portfolio-only; drop games-based and vendor-API wording; align project ranges to Azura role; Katresna label Fullstack Developer; thesis in docs/CV.md only; COPYWRITING role order ID Career then Azura; TOEIC compact `TOEIC 815/990` on site.

## 0. Rules for applying this reference

1. Copy facts from jobhunt `full-content.md` only. Rephrase, reorder, and emphasize freely; do not add frameworks, dates, projects, clients, or metrics.
2. Keep the real overlap: ID Career (`Aug 2026 – Dec 2026`) runs in parallel with Azura Labs (`Sept 2025 – Dec 2026`) from Aug to Dec 2026. Keep separate rows and do not add an explanation on the page.
3. No em dashes in body copy. Use colon, comma, period, or parentheses. En dashes stay only inside date ranges.
4. Do not reintroduce what jobhunt removed: NDA fintech client/bank name, security/CVE identifiers, old agent-tool and self-hosted PaaS names, the old `80%` AI-drafting claim, and the old `90%` app-speed claim. Use the anonymized wording in `full-content.md`.
5. Portfolio-only items: `Histora`, `Wecom`, `Authentia`. They are not in jobhunt `full-content.md`. Do not delete them silently and do not add them to the jobhunt CV without owner approval. Ask the owner whether they stay on the portfolio and in `docs/CV.md` as portfolio-only.
6. The public site keeps the phone number omitted. The CV/PDF keeps `+62 896-6481-8032`.
7. Do not touch jobhunt source files while syncing the portfolio.

## 1. Delta checklist

- ID Career: dates `Sept 2026 – Present` -> `Aug 2026 – Dec 2026`; location `Indonesia`; stack adds `NestJS`, `Next.js`, `Jenkins`; replace `90%` speed claim with `85%` performance claim; add IT delivery from week two and stakeholder communication.
- Azura Labs: dates `Sept 2025 – Present` -> `Sept 2025 – Dec 2026`; five responsibilities; add production maintenance and anonymized Singapore-to-Indonesia remittance platform; stack adds `Git`, `Next.js`, `MySQL`, `Redis`, `Nomad`, `Grafana`; remove old project-lead wording and old three-tasks wording.
- PT. Muri: title `Remote Mobile Developer Intern` -> `Remote Mobile Developer`; dates `Apr 2025 – Jun 2025`.
- Skills: add `NestJS`, `Inertia`, `Strapi`, `Minio (S3-compatible)`, `Kubernetes`, `Jenkins`, `Nomad`, `Grafana`, `Agent Harness`; remove stale tools and old agent workflow rows.
- Education: `Semarang State Polytechnic` -> `Politeknik Negeri Semarang`; thesis replaces Relevant Coursework.
- Certifications: TOEIC date is `2026`, not `Jul 2026`; full-content names it `TOEIC Listening & Reading` with score `815/990`.
- Projects: align ID Career and Azura metadata dates; remove `90%` app speed from National Competition System; update Enterprise Task Distribution description; change Katresna role to `Fullstack Developer` and start date to `Mar 2025`; update Muri metadata.
- `site.ts` and `cv.astro`: replace old summary/bio wording including the `80%` AI-drafting claim; update description, OG description, `alumniOf`, and `knowsAbout`.
- `docs/CV.md`, `docs/PLAN.md`, `docs/COPYWRITING.md`: sync in place; `docs/CV.md` is currently the 2026-10-27 copy of jobhunt CV.

## 2. `src/constants/profile.ts`

### 2.1 `stackTiers` (lines 14-53)

Recommended replacement:

```ts
export const stackTiers: StackTier[] = [
  {
    tier: "CORE",
    skills: [
      "Go",
      "Nuxt.js",
      "Docker",
      "Tailwind CSS",
      "Laravel",
      "Agent Harness",
      "CI/CD",
    ],
  },
  {
    tier: "WORKING",
    skills: [
      "Java Spring Boot",
      "React",
      "jQuery",
      "Bootstrap",
      "Git",
      "Linux server administration",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    tier: "FAMILIAR",
    skills: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "NestJS",
      "Inertia",
      "Strapi",
      "Minio",
      "Redis",
      "Kubernetes",
      "Jenkins",
      "Nomad",
      "Grafana",
    ],
  },
];
```

Change map:

- `CORE`: replace the old agent-tool entry at line 23 with `"Agent Harness"`. All other entries stay.
- `WORKING`: no change.
- `FAMILIAR`: `"Nest.js"` (line 46) -> `"NestJS"`; `"Inertia.js"` (line 47) -> `"Inertia"`; delete the two old self-hosted PaaS entries at lines 49 and 50; add `"Strapi"`, `"Minio"`, `"Kubernetes"`, `"Jenkins"`, `"Nomad"`, `"Grafana"`.
- `stack.kicker`: keep `"Six languages. One deployment habit."`; full-content still lists six languages.
- Optional: append `"React Native"`, `"Expo"`, `"Redux"` to `FAMILIAR` if the site tiers should mirror the full-content Mobile row.

### 2.2 `experience.earlier` (line 59)

Old:

```ts
"Earlier: curriculum content developer at Semarang State Polytechnic, writing WordPress and WooCommerce course modules (Oct – Dec 2024)."
```

New:

```ts
"Earlier: curriculum content developer at Politeknik Negeri Semarang, writing WordPress and WooCommerce course modules (Oct – Dec 2024)."
```

### 2.3 `roles` (lines 62-94)

ID Career:

- `dates` old: `"Sept 2026 – Present"` -> new: `"Aug 2026 – Dec 2026"`
- `line` old: `"Enterprise-grade national competition system, served Indonesia-wide, on Laravel, Inertia.js, and React. 90% of the build in the first week, vendor APIs integrated alongside. Sole developer; frontend and backend work cut overall app speed by 90%."`
- `line` new: `"Sole developer of a national competition platform: 90% delivered in week one; reworked an inherited legacy codebase for 85% better performance. Led IT delivery from week two, aligning teams and vendor integrations through launch."`
- `stack` old: `["Laravel", "Inertia.js", "React", "REST API integration", "Git"]`
- `stack` new: `["Laravel", "Inertia", "React", "NestJS", "Next.js", "Jenkins", "Git"]`

Azura Labs:

- `dates` old: `"Sept 2025 – Present"` -> new: `"Sept 2025 – Dec 2026"`
- `line` old: `"Three engagements: a games competition platform in Go and Nuxt, a ministry trademark system in Spring Boot, SatuSehat in Laravel. Project engineer lead; reviews others' code while shipping his own, takes over in-flight features."`
- `line` new: `"Five responsibilities: a national competition platform in Go and Nuxt, a ministry trademark system in Spring Boot, SatuSehat in Laravel, production maintenance, and a Singapore-to-Indonesia remittance platform under NDA, with DevOps and incident response."`
- `stack` old: `["Go", "Nuxt.js", "Tailwind CSS", "PostgreSQL", "Docker", "Java Spring Boot", "jQuery", "Bootstrap", "Laravel"]`
- `stack` new: `["Go", "Nuxt.js", "Tailwind CSS", "PostgreSQL", "Docker", "Java Spring Boot", "jQuery", "Bootstrap", "Laravel", "Git", "Next.js", "MySQL", "Redis", "Nomad", "Grafana"]`

PT. Muri Digital Grup Internasional:

- `role` old: `"Remote Mobile Developer Intern"` -> new: `"Remote Mobile Developer"`
- `org` unchanged: `"PT. Muri Digital Grup Internasional"`
- `dates` unchanged in portfolio style: `"Apr – Jun 2025"` (full-content writes `Apr 2025 – Jun 2025`)
- `line` and `stack` unchanged.

### 2.4 Education and certifications (lines 101-118)

- `education.school` old: `"Semarang State Polytechnic"` -> new: `"Politeknik Negeri Semarang"`
- `education.award`: keep `"D4, Computer Engineering Technology"` (full-content writes `D4 Computer Engineering Technology` without the comma).
- `education.years` and `education.gpa` unchanged.
- Thesis (from full-content): `Design and Development of a Library Room Occupancy Detection System Based on Artificial Intelligence of Things (AIoT)`. The `Education` interface in `src/types/content.ts` has no thesis field. To display it on `/cv` or the credentials block, add `thesis?: string` to `Education` and render it in `CredentialsSection.astro` and `cv.astro`; otherwise keep it in `docs/CV.md` only.
- `certifications` line 109 old: `{ name: "TOEIC 815", issuer: "ETS", date: "Jul 2026" }`
- New site-friendly value: `{ name: "TOEIC 815/990", issuer: "ETS", date: "2026" }`
  - Full-content table row is `TOEIC Listening & Reading | 815/990 | 2026`. Use `2026` as the date; do not keep `Jul 2026`.
  - If mirroring full-content naming exactly is preferred, use `name: "TOEIC Listening & Reading"` and keep `issuer: "ETS"` with score `815/990` noted in the name or issuer display.
- Other four certifications unchanged.

## 3. `src/constants/projects.ts`

File uses ` - ` between date range parts. Keep that separator style here; `docs/COPYWRITING.md` uses ` – ` for ranges.

| Card | Field | Current | New |
|---|---|---|---|
| 1 Katresna Creations | `meta` | `Product Engineer · Katresna · 2025 - Present` | `Fullstack Developer · Katresna · Mar 2025 - Present` |
| 1 Katresna Creations | `description` | `A digital service platform: Strapi content, Next.js SSR for search visibility, PostgreSQL, S3-compatible media. Ships through a self-hosted pipeline behind a Docker reverse proxy, the unglamorous infrastructure that keeps a small product online.` | `A digital service platform: Strapi content, Next.js SSR for search visibility, PostgreSQL, S3-compatible media. Paying customers across Asia and the Americas, on a self-hosted Docker pipeline behind a reverse proxy.` |
| 2 National Games Competition Platform | `meta` | `Fullstack & DevOps · Azura Labs · Nov 2025 - Dec 2025 & Jul 2026 - Nov 2026` | `Fullstack & DevOps · Azura Labs · Sept 2025 - Dec 2026` (align to Azura role; see open question about project sub-ranges) |
| 2 National Games Competition Platform | `description` | `Go services, a Nuxt and Tailwind interface, PostgreSQL, and Docker deploys for a games-based national competition. Delivered ahead of schedule, with external vendor APIs integrated end to end.` | `Go services, a Nuxt and Tailwind interface, PostgreSQL, and Docker deploys for a national competition platform. Delivered ahead of schedule as DevOps and Fullstack Engineer, owning the stack end to end.` |
| 3 National Competition System | `meta` | `Hybrid Fullstack Engineer & IT Lead · ID Career · Sept 2026 - Nov 2026` | `Hybrid Fullstack Engineer & IT Lead · ID Career · Aug 2026 - Dec 2026` |
| 3 National Competition System | `description` | `Sole developer on an enterprise-grade national competition system served Indonesia-wide: Laravel, Inertia.js, and React. 90% complete in the first week, with vendor APIs integrated alongside. Frontend and backend work cut overall app speed by 90%.` | `Sole developer of a national competition platform: 90% delivered in week one; reworked an inherited legacy codebase for 85% better performance. Led IT delivery from week two, aligning teams and vendor integrations.` |
| 4 Enterprise Task Distribution & Document Processing Platform | `meta` | `Fullstack Engineer · Azura Labs · Nov 2025 - May 2026` | `Fullstack Engineer · Azura Labs · Sept 2025 - Dec 2026` (align to Azura role; see open question about project sub-ranges) |
| 4 Enterprise Task Distribution & Document Processing Platform | `description` | `Trademark application documents, assigned and processed for a government ministry: Java Spring Boot, jQuery, Bootstrap. Sole bugfix owner through the maintenance window, then 35% of feature delivery and three tasks taken over from other engineers.` | `Trademark application documents, assigned and processed for a government ministry: Java Spring Boot, jQuery, Bootstrap. Contributed 35% of the development phase, then took over all bugfix work from senior engineers.` |
| 5 SatuSehat Hospital Integration | `meta` | `Fullstack Engineer · Azura Labs · 2025 - Present` | `Fullstack Engineer · Azura Labs · 2025 - Dec 2026` |
| 6 Cross-Platform Mobile App | `meta` | `Mobile Developer Intern · PT. Muri Digital Grup Internasional · 2025` | `Remote Mobile Developer · PT. Muri Digital Grup Internasional · Apr 2025 - Jun 2025` |

Notes:

- Card 1 description keeps the existing framing but adds the paying-customers fact from full-content Projects and drops the old PaaS reference.
- Card 2 `games-based` and `external vendor APIs` no longer appear in current `full-content.md`; see open questions.
- Card 3 description removes `90%` app speed, `enterprise-grade`, and `served Indonesia-wide` wording; merges the new 85% performance and IT-delivery facts.
- Card 4 replaces old `three tasks taken over` wording with `35% of the development phase` and `100% bugfix` from new Azura item 2.
- Cards 7-9 (`Histora`, `Wecom`, `Authentia`): unchanged, portfolio-only, not in jobhunt `full-content.md`.

## 4. `src/constants/site.ts`

### `site.description` (line 13)

Old:

```ts
"Fullstack engineer in Semarang, ID. Go, Laravel, Nuxt, PostgreSQL, Docker. Two years building government, healthcare, and competition systems end to end."
```

New (151 chars, under the 155-char cap):

```ts
"Fullstack engineer in Semarang, ID. Go, Laravel, Nuxt, PostgreSQL, Docker. Two years building government, fintech, healthcare, and competition systems."
```

### `site.ogDescription` (line 16)

Old:

```ts
"Two years of production web systems: Go, Laravel, Nuxt, PostgreSQL, Docker. Built end to end, deployed on self-hosted infrastructure."
```

New:

```ts
"Two years of production web and mobile systems: Go, Laravel, Nuxt, PostgreSQL, Docker. Built end to end, deployed on self-hosted infrastructure."
```

### `site.alumniOf` (line 19)

- Old: `"Semarang State Polytechnic"` -> new: `"Politeknik Negeri Semarang"`

### `site.knowsAbout` (lines 20-29)

Recommended replacement, limited to skills listed in full-content:

```ts
knowsAbout: [
  "Go",
  "Laravel",
  "Nuxt.js",
  "PostgreSQL",
  "Docker",
  "Java Spring Boot",
  "React",
  "TypeScript",
  "Next.js",
  "NestJS",
  "Kubernetes",
  "Jenkins",
  "Strapi",
  "MySQL",
  "Redis",
  "React Native",
],
```

### `bio.body` (line 63)

Old:

```ts
"Deny Rianto builds systems end to end: schema and API through container and reverse proxy. Two years of production work: a games competition platform, a ministry trademark system, a hospital integration on Indonesia’s national health platform. Go, Laravel, Nuxt. AI coding agents draft roughly 80% of the code. He directs, reviews, integrates, and owns what ships."
```

New (57 words, under the 60-word cap; no AI-drafting claim):

```ts
"Deny Rianto builds systems end to end: schema and API through container and reverse proxy. Two years of production work: a national competition platform, a ministry trademark system, a hospital integration on Indonesia’s national health platform, and a Singapore-to-Indonesia remittance platform under NDA. Go, Laravel, Nuxt. He leads IT delivery, integrates third-party vendors, and owns what ships."
```

No changes needed: `title`, `ogTitle`, `jobTitle`, `address`, `email`, `location`, `wordmark`, `contacts`, `hero.display`, `hero.portrait`, `hero.downloads`, `colophon`, `copyright`.
`hero.subhead` still matches full-content (2 years, web and mobile); optional tweak only if you want to mention cross-border or fintech.

## 5. `src/pages/cv.astro`

Replace the `summary` constant at lines 15-16 with the verbatim Professional Summary from `full-content.md`:

```ts
const summary =
  "Fullstack Engineer with 2 years of experience owning production web and mobile systems end-to-end, from API and database design to containerized deployment and CI/CD. Delivered national-scale and cross-border platforms across government, fintech, and digital services, leading IT delivery and third-party integrations. Comfortable coordinating across teams and communicating progress clearly to management and external partners.";
```

The rest of `/cv` consumes `roles`, `stackTiers`, `education`, and `certifications` from `profile.ts`; updating `profile.ts` updates the page. The comment at line 14 says the summary is verbatim from `docs/CV.md`; keep both in sync.

## 6. `docs/CV.md`

Current file is the 2026-10-27 CV copy and is the most stale doc. Fast path: replace its content with the current jobhunt `full-content.md` content, then add a clearly labelled `### Portfolio-only projects` section only if the owner confirms keeping Histora/Wecom/Authentia. If editing by hand, apply these changes:

- Header: use `# Deny Rianto: Full CV Reference`; update `Last updated` to `2026-12-23`; mirror jobhunt warning punctuation.
- Contact: add `- **Education:** D4 Computer Engineering Technology, Politeknik Negeri Semarang, GPA 3.88/4.00`.
- Professional Summary: replace lines 25 with the new full-content summary (same string as `cv.astro` above). Remove the old `AI coding agents draft roughly 80%` sentence.
- Technical Skills: replace lines 31-40 with the full-content table:
  - Languages: `Go, Java, PHP, JavaScript, TypeScript, SQL`
  - Frontend: `Nuxt.js, Tailwind CSS, Bootstrap, JQuery, Next.js, React`
  - Backend: `Laravel, Java Spring Boot, Node.js, Express.js, NestJS, Inertia, Strapi, REST API Design`
  - Mobile: `React Native, Expo, Redux`
  - Databases: `PostgreSQL, Redis, MySQL, Minio (S3-compatible)`
  - DevOps & Tools: `Docker, Kubernetes, Jenkins, Git, CI/CD, Vercel, Nomad, Grafana, Linux Server Administration, Agent Harness`
  - Other: `Agile/Scrum, Technical Documentation, Team Collaboration`
  - Remove old rows for Inertia.js/HTML5/CSS3, old self-hosted PaaS names, old agent tools, and old Workflow percentage line.
- Proficiency Bubble Ratings: replace line 44 with `Go (6), Nuxt.js (6), PostgreSQL (6), Docker (5), Laravel (5), Java Spring Boot (5), Tailwind CSS (5), Bootstrap (5), JQuery (5), Git (5), JavaScript (5), TypeScript (4), Next.js (4), Node.js (4), Express.js (4)`.
- Bar Chart Ratings: unchanged.
- Experience: replace lines 57-93 with the current full-content Experience section:
  - ID Career: `Aug 2026 – Dec 2026 | Indonesia`, parallel-work note, four new bullets, stack `Laravel, Inertia, React, NestJS, Next.js, Jenkins, Git`.
  - Azura Labs: `Sept 2025 – Dec 2026 | Semarang, Indonesia`, five responsibilities, overall stack `Go, Nuxt.js, Tailwind CSS, PostgreSQL, Docker, Java Spring Boot, JQuery, Bootstrap, Laravel, Git, Next.js, MySQL, Redis, Nomad, Grafana`.
  - Earlier Experience: `Remote Mobile Developer` at PT. Muri Digital Grup Internasional (`Apr 2025 – Jun 2025, Remote`); `Curriculum Content Developer` at Politeknik Negeri Semarang (`Oct 2024 – Dec 2024, Semarang`). Remove stale `FLAG: exclude-from-tex` / `cv-design` notes if copying full-content verbatim.
- Projects: replace Katresna block with full-content version: heading `Katresna Creations: Digital Service Platform`, `Mar 2025 – Present | Fullstack Developer`, paying-customers bullet, SSR/SEO bullet, self-hosted Docker CI/CD bullet, stack `Next.js, Strapi, PostgreSQL, Minio (S3-compatible), Docker, Git`. Remove old PaaS references.
- Browser extensions: not in jobhunt `full-content.md`; mark as portfolio-only or move to a separate appendix pending owner decision.
- Education: `D4 Computer Engineering Technology at Politeknik Negeri Semarang (2022–2026)`, GPA `3.88 / 4.00`, thesis `Design and Development of a Library Room Occupancy Detection System Based on Artificial Intelligence of Things (AIoT)` replacing old `Relevant Coursework`.
- Certifications: TOEIC row -> `| TOEIC Listening & Reading | 815/990 | 2026 |`; other four rows unchanged.
- CV File Locations and LaTeX notes: replace old `cv-design` / `pdflatex` notes with full-content lines: ATS resume `resume-ats/resume.tex` -> `resume-ats/resume.pdf` (1-page), compile with `xelatex`; keep portfolio-only notes separate if needed.

## 7. `docs/PLAN.md`

Line-targeted updates:

| Location | Current stale text | Replace with |
|---|---|---|
| §2 rule 2 (line 28) | Only two hard numbers: 90% week-one build and 35% feature work, plus GPA 3.88 and TOEIC 815 | Allowed numbers from current CV: 2 years, 90% week-one build, 85% performance improvement, 35% development phase, 100% bugfix ownership, GPA 3.88, TOEIC 815/990. No invented percentages, user counts, or revenue. |
| §4.3 row 2 (line 93) | `Go + Nuxt + Postgres + Docker, games-based competition, delivered ahead of schedule` | `Go + Nuxt + PostgreSQL + Docker, national competition platform, delivered ahead of schedule` (confirm `games-based` with owner) |
| §4.3 row 3 (line 94) | `Laravel + Inertia + React, enterprise-grade and Indonesia-wide, 90% of the build in week one` | `Laravel + Inertia + React + NestJS + Next.js + Jenkins, 90% in week one, legacy rework improved performance 85%` |
| §4.3 row 4 (line 95) | `Trademark application documents, sole bugfix owner, 35% feature contribution, three tasks taken over, Java stack` | `Trademark application documents, 35% development phase, 100% bugfix ownership, Java stack` |
| §4.7 CORE row (line 135) | `Go, Nuxt.js, Docker, Tailwind CSS, Laravel, <old agent tool>, CI/CD` | `Go, Nuxt.js, Docker, Tailwind CSS, Laravel, Agent Harness, CI/CD` |
| §4.7 FAMILIAR row (line 137) | `TypeScript, Next.js, Express.js, Nest.js, Inertia.js, Redis, <two old self-hosted PaaS names>` | `TypeScript, Next.js, Express.js, NestJS, Inertia, Strapi, Minio, Redis, Kubernetes, Jenkins, Nomad, Grafana` |
| §4.8 Azura row (line 146) | `Sept 2025 – Present`; three distinct engagements | `Sept 2025 – Dec 2026`; five responsibilities: national competition platform (Go/Nuxt), ministry trademark platform (Spring Boot), SatuSehat (Laravel), production maintenance, anonymized Singapore-to-Indonesia remittance platform (DevOps and incident response) |
| §4.8 ID Career row (line 147) | `Sept 2026 – Present`; old one-line proof | `Aug 2026 – Dec 2026`; national competition platform, 90% in week one, legacy rework improved performance 85%, IT delivery lead, Laravel + Inertia + React + NestJS + Next.js + Jenkins |
| §4.8 PT Muri row (line 148) | `Remote Mobile Developer Intern`, `Apr – Jun 2025` | `Remote Mobile Developer`, `Apr 2025 – Jun 2025` |
| §4.8 tertiary row (line 149) | `Curriculum Content Developer, Semarang State Polytechnic` | `Curriculum Content Developer, Politeknik Negeri Semarang` |
| §4.8 overlap note (line 151) | overlap sentence with old `Present` dates | `Sept 2025 – Dec 2026` (Azura) and `Aug 2026 – Dec 2026` (ID Career) overlap Aug to Dec 2026; keep separate and explain nothing on page |
| §4.9 education (line 156) | `Semarang State Polytechnic` | `Politeknik Negeri Semarang` |
| §5 content map (line 175) | summary rewritten to fit 55 words, all claims retained | rewritten to fit 55 words from current summary; drop the removed 80% AI-drafting claim |
| §5 content map (line 179) | `Only card with a URL` | `Katresna is one of four project URLs once personal extensions stay` (or reword; current cards also link Histora/Wecom/Authentia) |

## 8. `docs/COPYWRITING.md`

Line-targeted updates:

| Location | Current stale text | Replace with |
|---|---|---|
| §0 rule 3 (line 15) | concrete-nouns example includes `Coolify` | `Go, PostgreSQL, Kubernetes, SatuSehat` (or another current skill) |
| §0 rule 5 (line 17) | `2 years, 90%, 35%, 3.88, 815.` | `2 years, 90%, 85%, 35%, 100%, 3.88, 815.` |
| §0 rule 12 (line 33) | date-range example `Sept 2025 – Present` | `Sept 2025 – Dec 2026` |
| §3 Card 1 description (line 79) | old Katresna description | use new Card 1 description from `projects.ts` above |
| §3 Card 1 metadata (line 80) | `Product Engineer · Katresna · 2025–Present` | `Fullstack Developer · Katresna · Mar 2025 – Present` |
| §3 Card 2 description (line 86) | games-based / vendor API lines | use new Card 2 description from `projects.ts` above (confirm games/vendor wording) |
| §3 Card 2 metadata (line 87) | `Fullstack & DevOps · Azura Labs · 2025–Present` | `Fullstack & DevOps · Azura Labs · Sept 2025 – Dec 2026` |
| §3 Card 3 description (line 92) | old 90% speed description | use new Card 3 description from `projects.ts` above |
| §3 Card 3 metadata (line 93) | `Hybrid Fullstack Engineer & IT Lead · ID Career · Sept 2026 – Present` | `Hybrid Fullstack Engineer & IT Lead · ID Career · Aug 2026 – Dec 2026` |
| §3 Card 4 description (line 98) | old three-tasks wording | use new Card 4 description from `projects.ts` above |
| §3 Card 4 metadata (line 100) | `Fullstack Engineer · Azura Labs · 2025–Present` | `Fullstack Engineer · Azura Labs · Sept 2025 – Dec 2026` |
| §3 Card 5 metadata (line 106) | `Fullstack Engineer · Azura Labs · 2025–Present` | `Fullstack Engineer · Azura Labs · 2025 – Dec 2026` |
| §3 Card 6 metadata (line 112) | `Mobile Developer Intern · PT. Muri Digital Grup Internasional · 2025` | `Remote Mobile Developer · PT. Muri Digital Grup Internasional · Apr 2025 – Jun 2025` |
| §3 Cards 7-9 (lines 115-134) | browser extensions | keep as portfolio-only, mark not sourced from jobhunt `full-content.md` |
| §5 About body (line 183) | old bio with `80%` AI-drafting sentence | use new `bio.body` from `site.ts` above |
| §7 Stack rows (lines 221 and 223) | old CORE / FAMILIAR rows | `CORE`: `Go · Nuxt.js · Docker · Tailwind CSS · Laravel · Agent Harness · CI/CD`; `FAMILIAR`: `TypeScript · Next.js · Express.js · NestJS · Inertia · Strapi · Minio · Redis · Kubernetes · Jenkins · Nomad · Grafana` |
| §8 Row order (lines 235 and 242) | Row 1 Azura, Row 2 ID Career | check `profile.ts` order: `roles` renders ID Career first, Azura second. Full-content also lists ID Career first. Align COPYWRITING row numbers with rendered order (recommended ID Career then Azura). |
| §8 Azura dates/line/stack (lines 238-240) | `Sept 2025 – Present`; old three-engagement line; old stack | `Sept 2025 – Dec 2026`; use new Azura `line` from `profile.ts` above; stack `Go · Nuxt.js · Tailwind CSS · PostgreSQL · Docker · Java Spring Boot · jQuery · Bootstrap · Laravel · Git · Next.js · MySQL · Redis · Nomad · Grafana` |
| §8 ID Career dates/line/stack (lines 245-247) | `Sept 2026 – Present`; old 90% speed line; old stack | `Aug 2026 – Dec 2026`; use new ID Career `line` from `profile.ts` above; stack `Laravel · Inertia · React · NestJS · Next.js · Jenkins · Git` |
| §8 Row 3 role/dates (lines 250-252) | `Remote Mobile Developer Intern`; `Apr – Jun 2025` | `Remote Mobile Developer`; `Apr 2025 – Jun 2025` |
| §8 earlier line (line 257) | `Semarang State Polytechnic` | `Politeknik Negeri Semarang` |
| §8 overlap note (line 259) | old `Present` date pair | `Sept 2025 – Dec 2026` (Azura) and `Aug 2026 – Dec 2026` (ID Career); overlap Aug to Dec 2026 |
| §9 Left block (line 272) | `Semarang State Polytechnic · 2022–2026` | `Politeknik Negeri Semarang · 2022–2026` |
| §9 TOEIC row (line 279) | `TOEIC 815` / `ETS · Jul 2026` | `TOEIC 815/990` / `ETS · 2026` (or mirror full-content `TOEIC Listening & Reading` / `815/990 · 2026`) |
| §11 meta description (lines 332-334) | old `Fullstack engineer...` description | `Fullstack engineer in Semarang, ID. Go, Laravel, Nuxt, PostgreSQL, Docker. Two years building government, fintech, healthcare, and competition systems.` (151 chars) |
| §11 OG description (lines 344-346) | old `production web systems` | `Two years of production web and mobile systems: Go, Laravel, Nuxt, PostgreSQL, Docker. Built end to end, deployed on self-hosted infrastructure.` |
| §11 JSON-LD `alumniOf` (line 356) | `Semarang State Polytechnic` | `Politeknik Negeri Semarang` |
| §11 JSON-LD `knowsAbout` (line 358) | old 8-skill list | use new `knowsAbout` list from `site.ts` above |

Consistency ledger §14 (lines 399-422):

- Update `90% app speed improvement (solo)` row to `85% performance improvement by reworking an inherited legacy codebase | ID Career bullet`.
- Change `35% feature contribution` row to `35% of development phase | Azura Labs, item 2`.
- Add `100% bugfix ownership | Azura Labs, items 2 and 4`.
- Remove `Project engineer lead ...` row; not in current full-content.
- Replace `...three tasks taken over` row with `Trademark application processing; 35% development phase then 100% bugfix from senior engineers | Azura Labs, item 2`.
- Add `Production maintenance: 100% bugfixing | Azura Labs, item 4`.
- Add `Singapore-to-Indonesia remittance platform under NDA; bank disbursement, DevOps, incident response | Azura Labs, item 5`.
- Update `TOEIC 815` -> `TOEIC 815/990 (2026)`.
- Replace `80% of delivery via AI agent harness...` row with `Agent Harness tool listed | Technical Skills -> DevOps & Tools` (no percentage).
- Mark `Histora, Wecom, Authentia` row as `Portfolio-only; not in jobhunt full-content.md; owner confirmation required`.
- Re-check `Games-based format` and `Enterprise-grade system, served Indonesia-wide` rows: current full-content no longer contains those phrases; remove from copy or get owner confirmation and cite it.

## 9. Consumers that do not need source edits

- `src/components/Bio.astro`: reads `bio.body` and `bio.byline` from `site.ts`; updates flow automatically.
- `src/components/ExperienceSection.astro`, `CredentialsSection.astro`, `StackSection.astro`, `WorkSection.astro`, `ProjectCard.astro`: read `profile.ts` / `projects.ts`; no copy to edit.
- `src/components/OpeningStrip.astro`: its hardcoded lead `Two years building web systems end to end, from schema to deploy.` is still true; no stale number or tool name. Optional wording refresh only.
- `src/components/SiteFooter.astro`, `Header.astro`, `StampSeal.astro`: no changed facts.

## 10. Open questions for owner

1. Keep `Histora`, `Wecom`, `Authentia` on the portfolio? If yes, keep them marked portfolio-only and decide whether `docs/CV.md` keeps the extensions appendix. Do not add them to jobhunt without confirmation.
2. `games-based` format and `external vendor APIs` for the Azura competition project are not in current `full-content.md`; should they stay in the project title/description?
3. Project-specific sub-ranges (`Nov 2025 - Dec 2025 & Jul 2026 - Nov 2026`, `Nov 2025 - May 2026`) are not in `full-content.md`; use the Azura role range (`Sept 2025 - Dec 2026`) or keep specific ranges if still accurate?
4. Katresna role label: full-content says `Fullstack Developer`; portfolio currently says `Product Engineer`. Use `Fullstack Developer` unless owner prefers the portfolio label.
5. Should the AIoT thesis appear on the site credentials block? That needs an optional `thesis` field in `Education` plus rendering; otherwise it stays in `docs/CV.md` only.
6. Align `docs/COPYWRITING.md §8` row order with rendered `roles` order (recommended ID Career first, Azura second, per full-content and `profile.ts`).
7. Choose one TOEIC display: full-content exact `TOEIC Listening & Reading` / `815/990` / `2026`, or compact site label `TOEIC 815/990` / `ETS` / `2026`.

## 11. Operational follow-up and verification

After applying source changes:

- Re-copy the updated jobhunt PDF to `public/resume.pdf` (`jobhunt/resume-ats/resume.pdf` is the source per `docs/PLAN.md §7`).
- With the dev server running, run `npm run pdf` to regenerate `public/deny-rianto-cv.pdf` and `public/deny-rianto-portfolio.pdf`.
- Run `npm run build` and confirm it exits 0.
- Check stale strings are gone:
  - `rg -n "Sept 2026|Sept 2025 – Present|Semarang State Polytechnic|Relevant Coursework|Product Engineer|Mobile Developer Intern|90% app|roughly 80%|three tasks|Project engineer|HTML5|CSS3" src docs`
  - Also check the removed agent/PaaS tool names and the removed NDA client/bank and security identifiers do not appear in any edited file.
  - Check no em dashes were introduced in the edited body copy.
