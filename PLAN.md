# Phases 2–6 Build and Test Plan

## 10-line summary

1. This plan covers PRD Phases 2–6 and is the approved implementation scope.
2. GitHub's public API returned 24 repositories; the profile shows 25, so recheck before display.
3. Metadata candidates: StockSage, StreamCarina, StreamCarina Desktop, Aurella Store, Skill Circle, BlogStack, Expense Tracker, and Vid-Scripter AI.
4. Repos without descriptions, empty repos, forks, and obvious practice/demo repos are weak defaults.
5. Mascot references are pose collages with varying clothes/styles; use only as guidance, not production assets.
6. Keep the visual direction warm, editorial, and character-led; the PRD's restrained style takes precedence over StayHuman's animation cues.
7. Next.js 16.5.3 and React 19.3.1 are current; Tailwind packages should be aligned to 4.3.5.
8. shadcn CLI 4.24.1 is current; the base-nova/Lucide scaffold is initialized, with tokens defined in Phase 2.
9. Decisions: Auth.js/GitHub, Neon Postgres, system theme with saved override, Journey only with confirmed milestones, no resume, eligible repo auto-discovery.
10. Missing credentials, domain, approved art, screenshots, and confirmed bio/education/skills remain owner inputs.

## Summary of findings

### GitHub repository metadata

Public API returned 24 repositories (all `archived=false`, no topics reported, 3 forks). GitHub profile shows 25 repositories. Candidate assessments below use metadata only; inspect README and project evidence before writing display copy. [API](https://api.github.com/users/Aditya-Suresh25/repos?per_page=100&page=1) · [Profile](https://github.com/Aditya-Suresh25)

| Repository | Description | Language | Topics | Fork / archived | pushed_at | Assessment |
|---|---|---|---|---|---|---|
| Aditya-Suresh25 | — | — | — | no / no | 2026-09-07 | Weak: profile repo, no description |
| aurella-store | fashion ecommerce store | TypeScript | — | no / no | 2026-11-01 | Candidate; brief description |
| BlogStack | Full stack blog app using React and Tailwind; create, edit, share, bookmark posts | JavaScript | — | no / no | 2025-07-01 | Candidate; clear description, older push |
| devops-practice | — | — | — | no / no | 2026-02-21 | Weak: no description; practice name |
| docker-b3 | — | HTML | — | no / no | 2026-04-06 | Weak: no description |
| e-commerce-fashion-site | Simple e-commerce site made for a class project | Vue | — | no / no | 2025-11-18 | Review; class project is disclosed |
| expense-tracker | Simple app to track expenses and income, built using React | JavaScript | — | no / no | 2025-12-28 | Candidate; clear description |
| jenkins-demo | — | HTML | — | no / no | 2026-03-09 | Weak: no description; demo name |
| mindease-backend | backend for mindease | TypeScript | — | no / no | 2026-01-23 | Review with companion repo |
| mindease-next-app | — | TypeScript | — | no / no | 2026-01-23 | Review with companion repo; no description |
| my-first-repo | — | — | — | no / no | 2026-02-22 | Weak: no description; API size 0 |
| Personal_Portfolio | Basic portfolio page, described as Razer themed, using HTML/CSS/JS | — | — | no / no | 2025-05-23 | Weak for this portfolio's direction |
| practice-akshay | — | — | — | yes / no | 2026-02-22 | Weak: fork, no description |
| repo_jenkins | — | Java | — | yes / no | 2026-03-01 | Weak: fork, no description |
| resume-genius-backend | — | Python | — | no / no | 2026-02-14 | Review with companion repo; no description |
| ResumeGenius-AI | — | TypeScript | — | no / no | 2026-02-14 | Review; profile-pinned, no description |
| shopmate-ecom | Small e-commerce site using MongoDB, Node, Express, Nuxt | — | — | yes / no | 2026-01-04 | Weak default: fork; profile-pinned |
| Shopping-Cart | Web app demonstrating an e-commerce shopping cart | JavaScript | — | no / no | 2025-06-10 | Review; generic description |
| skill-circle | community sharing android app | Dart | — | no / no | 2026-06-06 | Candidate; verify repo details |
| stocksage | Daily shop inventory triage and shareable neighborhood promotions | TypeScript | — | no / no | 2026-11-29 | Strong metadata candidate |
| stream-carnia | Video downloader for videos and livestreams | CSS | — | no / no | 2026-11-21 | Candidate; verify repo details |
| streamcarnia-desktop | StreamCarina standalone desktop software | HTML | — | no / no | 2026-11-21 | Candidate; verify relationship/details |
| Unity-Hub | major project | HTML | — | no / no | 2025-03-24 | Review: description too vague |
| Vid-Scripter-AI | Place for generating scripts, thumbnails, and hashtags for videos | JavaScript | — | no / no | 2025-08-13 | Candidate; verify repo details |

### References and design direction

The Aditya chibi boards show dark hair, beard, and glasses, but clothing/rendering varies; they are collages, not individual export-ready assets. Generic pose sheets have different styles and clothes. Take pose/expression guidance only, and do not copy them to `public/`. Use a warm, restrained, editorial layout with a subtle character presence. StayHuman contributes broad character-led pacing only; do not reproduce its anime/web3/animation look. [Mascot references](./references/) · [StayHuman](https://webflow.com/made-in-webflow/website/stayhumangenesis)

### Version and scaffold check

Checked official docs and package registry: Next.js 16.5.3, React 19.3.1, Tailwind 4.3.5, shadcn CLI 4.24.1. Scaffold uses Next 16.5.3, strict TypeScript, App Router, pnpm, base-nova and Lucide. Tailwind and its PostCSS integration should both be 4.3.5. Tokens and light/dark variables belong in Phase 2. The restricted network prevents fetching Google Fonts or npm packages during this implementation; local system font stacks are used so builds remain offline-capable. [Next.js](https://nextjs.org/docs/app/getting-started/installation) · [Tailwind](https://tailwindcss.com/blog/tailwindcss-v4-3) · [shadcn](https://ui.shadcn.com/docs/installation/next)

## Build order

Effort assumes one engineer: S ≤1 day, M 2–3 days, L 4–6 days; excludes owner input and credentials.

| Task | Goal and files | Dependencies | Size | Acceptance criteria |
|---|---|---|---|---|
| 2.1 Foundation | package/config, `src/app/globals.css`, `layout.tsx`, `site-config.ts` | Phase 1 | M | title/metadata, system theme plus saved override, no canonical until domain; PRD §§3.4, 9, 12 |
| 2.2 Public experience | public route, layout/header/footer, Hero/About/Skills/Projects/Contact, content data, 404 | 2.1 | L | confirmed facts only; keyboard/mobile navigation; PRD §§2, 5, 11 |
| 2.3 Projects v1 | server GitHub client, normalized types, cards/grid, loading/error/empty states | 2.1 | M | real repo metadata and links, no fabricated summaries; PRD §§5.6, 14 |
| 3.1 Mascot presentation | `MascotStage`, image fallback, approved exports under `public/images/mascot/` | 2.1, art for final pose fidelity | M | no collage copied; fixed stage; idle fallback; PRD §§4.1–4.6 |
| 3.2 Section state flow | active-section hook, pure pose mapper, observer/controller | 2.2, 3.1 | M | PRD section→pose mapping, change-only updates, reduced motion; PRD §§4.3–4.5 |
| 4.1 GitHub hardening | pagination, parsing, optional server token, 1h tagged cache, stale success, tests | 2.3 | M | empty/error/rate-limit behavior, cached fallback; PRD §§5.6, 10 |
| 4.2 Eligibility/curation | `ProjectCuration`, filter/order helpers, overlay | 4.1 | M | exclude forks/archived/empty/blank-description/practice by default; hidden wins; featured override; PRD §§5.6, 14 |
| 5.1 Admin foundation | Auth.js GitHub, owner allowlist, Drizzle/Neon schema and migrations, validation | 4.2, credentials | L | identity guard on every server request; protected cookies/CSRF; PRD §§6.2, 6.4, 13 |
| 5.2 Curation admin | login/list/new/edit routes and validated server actions | 5.1 | L | persistence, targeted revalidation, no public admin link, noindex/robots; PRD §§6, 14 |
| 6.1 Acceptance/performance | Vitest, Testing Library, Playwright, axe, Lighthouse/bundle/image checks | 2–5 | L | tests/QA and PRD performance/a11y targets measured; PRD §§10–12, 19 |
| 6.2 Deployment readiness | security headers, env/deploy docs, image host allowlist, preview verification | 5.2, 6.1, domain/credentials | M | secrets server-side, preview ready, canonical/sitemap after domain; PRD deployment requirements |

## Component and data plan

- **Server components:** root/public layouts, page sections, project cards/grid, admin list/edit shells; GitHub/Neon reads remain server-side.
- **Client components:** mobile menu, theme toggle/provider, section observer/mascot controller, email-copy feedback.
- **GitHub:** fetch paginated `/users/{username}/repos?per_page=100`; normalize id/name/description/language/topics/URL/homepage/fork/archived/size/pushed_at; optional `GITHUB_TOKEN` stays server-only. Cache successful results for about one hour with `github` tag.
- **Curation:** eligible, described, nonempty, nonfork, nonarchived repos auto-appear; seeded practice exclusions; hidden always removes; explicit featured may override default eligibility; featured order then `pushed_at` descending. Neon/Drizzle overlay stores curation keyed by stable repo ID; discovery stays GitHub-sourced.
- **Failure states:** retain prior successful cache on refresh failure; clear error state when no cache; honest empty state; no invented descriptions/demo links.
- **Mascot:** observer chooses active section; pure mapper returns pose; threshold/debounce prevents flicker; idle/wave early, other poses lazy; fixed dimensions; missing art falls back to idle; reduced motion disables fades.

## Test plan

- **Automated tools:** ESLint; `tsc --noEmit`; production `next build`; Vitest for parsing, normalization, pagination, eligibility, curation, and pose mapping; React Testing Library/user-event for menu, theme, empty/error and copy behavior; Playwright for key routes/flows; axe-core Playwright smoke checks.
- **GitHub failures:** pagination, 403/429 with reset, timeout/network/DNS, empty array, missing description/language/topics, malformed payload, cached success then refresh failure, and failure without cache.
- **Mascot/components:** every section maps correctly; unknown/missing art falls to idle; reduced motion; mobile menu opens by keyboard/touch, Escape closes, focus remains sensible.
- **Manual QA:** 320, 375–390, 768, 1024, 1440, 1920 px; keyboard-only; mobile menu; visible focus; reduced motion; NVDA spot check; no horizontal overflow; ≥44px targets; check all profile/project/demo/mail/CTA/footer links.
- **Performance:** Lighthouse mobile and desktop: Performance ≥90, Accessibility ≥95, SEO ≥95, LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; first-load JS ≤~150 KB gzipped, initial transfer ≤~1 MB; inspect image/font weights; mascot art ≤60 KB each.
- **Security:** scan browser bundles with sentinel token; `/admin` noindex and robots-excluded; anonymous pages/mutations rejected; owner allowlist, validation, secure cookies/CSRF, headers and image hosts checked.

## Risks, blockers, decisions

| Item | Default and tradeoff |
|---|---|
| Mascot art absent | Neutral idle placeholder; no collage cropping; absent pose falls back to idle. Final pose review needs approved exports. |
| Screenshots absent | Typographic repo cards; use only supplied/approved screenshots. |
| Bio/education/skills unconfirmed | Neutral pending copy; no invented facts. Journey omitted until confirmed milestones arrive. |
| Repo count mismatch | Re-query API/profile before relying on a complete list. |
| Admin setup | Needs GitHub OAuth app, `AUTH_SECRET`, Neon connection string; all secrets server-only. |
| Domain | Keep canonical URL unset; sitemap activates when supplied. |
| Auth provider | **Auth.js + GitHub.** Matches owner identity and avoids a separate identity provider; requires OAuth app setup. |
| Database | **Neon Postgres + Drizzle.** Durable relational curation and migrations; requires hosted DB config. |
| Theme | **System preference with saved override.** Respects device and visitor choice; requires hydration/flash handling. |
| Journey | **Only with confirmed milestones.** Avoids fabricated history; may be omitted in v1. |
| Resume | **Omit in v1.** Avoids a dead link; add only after a final file is supplied. |
| Project discovery | **Auto-discover eligible repos.** New described repositories appear without manual data entry; admin can hide/override. |

Suggested additions outside scope: none.

## Definition of done

- [ ] Built from clean scaffold; visible title is Aditya Suresh Dev Portfolio. — 2.1, 2.2
- [ ] Accurate information about Aditya; no fabricated content. — 2.2
- [ ] Projects populated from GitHub data, with working curation that does not replace discovery. — 2.3, 4.1, 4.2, 5.2
- [ ] Graceful loading, error and empty states. — 2.3, 4.1
- [ ] Mascot consistent and reacts to intended sections. — 3.1, 3.2
- [ ] Design friendly, polished and only subtly technical. — 2.1, 2.2
- [ ] Admin routes unlinked publicly and protected server-side; persistence implemented/tested or clearly documented as not configured. — 5.1, 5.2
- [ ] All navigation, project and contact links work. — 2.2, 2.3, 6.1
- [ ] Keyboard navigation and reduced motion tested; no horizontal overflow at required widths. — 2.2, 3.2, 6.1
- [ ] Lint, type check and production build pass. — 6.1
- [ ] Lighthouse results measured and reported. — 6.1
