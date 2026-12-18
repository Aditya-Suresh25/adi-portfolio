# Aditya Suresh Dev Portfolio — Product Requirements Document

| | |
|---|---|
| **Status** | Implementation-ready (v1.1) |
| **Project type** | Greenfield personal developer portfolio |
| **Owner** | Aditya Suresh |
| **GitHub** | [`Aditya-Suresh25`](https://github.com/Aditya-Suresh25) |
| **Objective** | A polished, responsive, fast portfolio with a chibi mascot and a calm, approachable, subtly technical identity |

> Items marked **[Added]** were not in the original draft and are suggested improvements. Remove or change any you disagree with.

---

## 1. Product vision

Build a new portfolio from scratch that introduces **Aditya Suresh**, explains his interests and background, and showcases his real projects. It should feel like a personal creative workspace: modern, warm, playful in small doses, and professional enough for recruiters, engineers and collaborators.

**Visual identity**
- A cute chibi illustration of Aditya in a grey hoodie.
- Restrained technical motifs: diagrams, small terminal or UI details, soft accents.
- Project visuals that explain what each project does.
- Clear editorial layout, strong typography, generous spacing.

**Do not make the site extremely techy.** No hacker aesthetic, neon, dense terminals, cyberpunk styling, or glow everywhere.

This is greenfield. Do not assume an existing site or repo.

### 1.1 Goals
1. Clearly introduce Aditya and his developer interests.
2. Show real projects discovered from his GitHub account.
3. Keep projects dynamic: new public repos appear without hand-editing cards.
4. Provide a private, route-based admin workflow for curating projects later.
5. Make the mascot react to the active page section.
6. Be responsive and accessible on phones, tablets, laptops and desktops.
7. Stay fast, maintainable and simple to deploy.

### 1.2 Non-goals (v1)
- Visitor accounts, login, or public project submission.
- 3D, WebGL, particles, video backgrounds, auto-playing audio.
- Gamification (XP, coins, leaderboards).
- A full CMS.
- Fabricated skills, experience, testimonials, metrics or project descriptions.
- A hardcoded project-card dataset as the live source of truth.

### 1.3 Success metrics **[Added]**
| Metric | Target |
|---|---|
| Lighthouse Performance (mobile, prod) | ≥ 90 |
| LCP / INP / CLS | ≤ 2.5 s / ≤ 200 ms / ≤ 0.1 |
| Lighthouse Accessibility / SEO | ≥ 95 |
| Visitor can find GitHub, projects and contact | Within one screen of scrolling or one tap |
| GitHub API calls | Cached; not one per visitor request |

### 1.4 Personas and user stories **[Added]**
- **Recruiter:** "In under a minute I want to know who Aditya is, what he has built, and how to contact him."
- **Engineer / interviewer:** "I want to open real repos and see honest, accurate summaries."
- **Collaborator:** "I want a clear way to get in touch."
- **Owner (Aditya):** "I want new GitHub projects to show up automatically, and I want to feature, hide or describe them without redeploying code."

---

## 2. Audience and content principles

**Audience:** recruiters, engineering interviewers, developers, potential collaborators, visitors arriving from GitHub or social profiles.

**Content must explain:** who Aditya is; what he enjoys building; education and learning journey (where confirmed); technical interests and real skills; projects and decisions; how to explore his work or contact him.

**Tone:** first person where natural; confident, friendly, clear, honest.

**Never invent** employment history, achievements, adoption numbers or skill proficiency. Missing content stays an explicit TODO (see §18).

---

## 3. Brand and visual direction

### 3.1 Creative direction
A **friendly developer studio**: clean editorial typography, soft neutral surfaces, a few memorable illustrations, composed project previews, subtle technical motifs, one consistent mascot, one restrained accent. It should feel designed, not assembled from unrelated cards.

### 3.2 Suggested visuals (use only what fits)
1. Soft abstract workspace illustration (desk, laptop, notebook) for hero or About.
2. Chibi mascot poses (main personality).
3. Project previews using real screenshots in tasteful frames.
4. Small workflow diagrams for selected projects.
5. Tiny technical details: grid patterns, code brackets, cursor marks, window dots, node connections.
6. Small consistent skill-category icons, not logo walls.
7. Subtle section-transition accents.

### 3.3 Avoid
Full-screen neon gradients; cyberpunk or hacker-room styling; giant terminal windows; heavy glassmorphism; floating elements everywhere; too many badges or logos; constant animated backgrounds; stock photos; clutter; overly childish presentation.

### 3.4 Design tokens
Define and document tokens **before** building sections.
- **Background:** warm off-white/ivory, or a tuned dark neutral.
- **Surfaces:** clean neutral cards, subtle contrast.
- **Text:** high-contrast primary, accessible muted secondary.
- **Accent:** one restrained colour (muted indigo, soft blue or warm coral).
- **Mascot hoodie:** grey/charcoal.
- **Borders/shadows:** subtle and consistent.
- **Fonts:** one expressive display font plus one readable body font via `next/font`; few weights.
- **Theme:** light-first with a properly designed dark theme (not a colour inversion). **[Added]** Default to the system preference; persist the choice; avoid a flash of wrong theme on load.

---

## 4. Chibi mascot system

### 4.1 Character identity
Use the owner's supplied photographs as reference. The character must look recognisably like Aditya:
- Short dark hair, neat and naturally swept (not messy or spiky).
- Clean, well-shaped, close-trimmed beard and moustache (not shabby or oversized).
- Friendly, approachable expression.
- Chibi proportions: slightly oversized head, compact body.
- Signature grey/charcoal hoodie.
- Glasses only if part of the final approved reference, then in **every** pose.

### 4.2 Required poses
Transparent WebP/PNG. Keep scale, face, hair, beard, hoodie, outline, lighting and style consistent.

| Key | Pose | Use |
|---|---|---|
| `idle` | Friendly neutral smile | Default / fallback |
| `wave` | Smiling, waving | Hero |
| `curious` | Slight head tilt | About |
| `focused` | Working on laptop | Skills |
| `proud` | Confident, happy | Projects |
| `thinking` | Thoughtful | Journey |
| `happy` | Extra cheerful | Contact |

### 4.3 Section mapping
| Section | State |
|---|---|
| Hero | `wave`, then `idle` |
| About | `curious` |
| Skills | `focused` |
| Projects | `proud` |
| Journey | `thinking` |
| Contact | `happy` |
| Footer | `idle` |

### 4.4 Behaviour and performance
- Use `IntersectionObserver`; update only when the active section changes.
- Short, subtle fade/transform. Avoid flicker near thresholds (use hysteresis or a threshold band). **[Added]**
- Fixed container size to prevent layout shift.
- Load `idle`/`wave` first; load others on demand or when preloading is justified.
- Fall back to `idle` if an image fails.
- Small screens: smaller or inline mascot; never cover content or controls.
- No cursor following, per-scroll-pixel animation, sound, speech or chat UI.

### 4.5 Accessibility
- Decorative images use `alt=""`; meaningful alt only when the image adds unique information.
- Respect `prefers-reduced-motion` (instant swap or minimal fade).
- Mascot expression is never the only carrier of meaning.

### 4.6 Assets
```text
public/images/mascot/
  mascot-idle.webp   mascot-wave.webp     mascot-curious.webp
  mascot-focused.webp mascot-proud.webp   mascot-thinking.webp
  mascot-happy.webp
```
Keep high-res source art outside the production bundle. **[Added]** Export at 2× display size (e.g. ~480 px wide for a 240 px slot), target ≤ 60 KB each.

**[Added] Asset production note:** the code cannot generate the character from photos. Artwork must come from the owner, an illustrator or an approved image workflow. Until it exists, ship a single placeholder `idle` and keep the mascot system working with it.

---

## 5. Information architecture and sections

Single-page portfolio with accessible anchored navigation, structured so extra routes can be added later. Section order: Hero → About → Skills → Projects → Journey → Contact → Footer.

### 5.1 Header and navigation
- Brand text **Aditya Suresh Dev Portfolio** (or compact visual treatment).
- Links: Home, About, Skills, Projects, Journey (if included), Contact, plus a clear contact CTA.
- Responsive; mobile menu works by touch and keyboard; `Esc` closes it; sensible focus management; visible focus states; minimal animation.
- **[Added]** Skip-to-content link; highlight the active section link; account for sticky-header offset with `scroll-margin-top`.

### 5.2 Hero
- Name **Aditya Suresh**; title **Aditya Suresh Dev Portfolio**.
- Short editable headline about building useful software.
- Brief intro to his developer interests.
- Primary CTA: Explore Projects. Secondary: Get in Touch or GitHub.
- `wave` mascot; optional subtle workspace illustration.
- No unsupported claims about seniority, expertise, employment or availability.

### 5.3 About
A genuine introduction. Candidate topics (owner to verify): turning ideas into working products; learning by building; interest in systems and modern app development; education and learning journey if he wants it shown; a short working philosophy. Concise and human; `curious` pose.

### 5.4 Skills / Toolkit
Categories: languages, frontend, backend, AI/automation, tools/platforms.
Candidates to **verify before publishing**: Java, Python, JavaScript/TypeScript, React, Next.js, Node.js, Linux, Git, Docker, AWS.
- Based on real knowledge and project work; **no proficiency percentages**.
- No logo walls; consistent small icons.
- Optional category filter, keyboard and touch accessible.
- `focused` pose.

### 5.5 Journey **[Added definition]**
Optional. A short timeline of education and learning milestones, **only confirmed items**. If nothing is confirmed, omit the section and its nav link (and the `thinking` state). `thinking` pose.

### 5.6 Projects (GitHub-driven)

**Mandatory: the live source of truth is GitHub, never a hardcoded card list.**

**Discovery**
1. Fetch public repos for `Aditya-Suresh25` via the GitHub REST API (`GET /users/{username}/repos`) server-side, paginated (`per_page=100`).
2. Apply owner-configurable selection rules.
3. Exclude forks, archived repos, obvious experiments and irrelevant repos by default unless explicitly selected.
4. Sort: owner-featured list first, then most recently pushed. **[Added]** Use `pushed_at`, not `updated_at`.
5. Fetch README or metadata only when needed for summaries; never publish raw README text blindly.
6. Use real names, descriptions, languages, topics and links. Do not invent purpose or features.

**Card contents**
- Repository name; short summary from verified info.
- Main language or topics.
- GitHub link; live demo link only if present and verified.
- Last-updated date (if useful).
- Image/screenshot when available.
- Status label only when known.
- Restrained design, not a dense GitHub dashboard.

**Data architecture**
- Server-side fetching only; no token in browser code.
- Unauthenticated access if limits allow; otherwise a server-only `GITHUB_TOKEN`. Never commit secrets.
- Caching/revalidation (e.g. `revalidate` ≈ 1 hour) **[Added]**; optionally on-demand revalidation after admin changes.
- Handle rate limits, network errors, missing descriptions, empty repos.
- Never replace failed live data with fake projects. **[Added]** If a previous successful result is cached, serve stale data rather than an error.
- **[Added]** Use `next: { tags: ['github'] }` so revalidation can be targeted.

```env
GITHUB_USERNAME=Aditya-Suresh25
GITHUB_TOKEN=            # optional, server-only
```

**Curation layer (overlay, not a dataset)**
- Featured repo names/IDs, excluded names/IDs.
- Optional manual summary, image and category overrides.
- Applies **only** to GitHub-discovered repos.

**[Added] Curation data shape**
```ts
type ProjectCuration = {
  repoId: number;            // stable GitHub repo ID (survives renames)
  repoName: string;
  featured?: boolean;
  featuredOrder?: number;
  hidden?: boolean;
  summaryOverride?: string;  // plain text or sanitised Markdown
  imageOverride?: string;    // path or URL under allowed hosts
  category?: string;
  demoUrl?: string;          // verified before display
};
```

**States**
- Empty: friendly message that projects appear when repos are available.
- GitHub unavailable: non-disruptive message plus link to the GitHub profile.
- Loading: skeleton cards with fixed dimensions (no layout shift). **[Added]**
- No sample/fabricated repos in production.

`proud` pose.

### 5.7 Contact **[Added definition]**
- Public email (owner to confirm) with a copy-to-clipboard button and visible confirmation; `mailto:` link.
- GitHub and other confirmed profile links.
- **No contact form in v1** unless a real backend and spam protection are configured. No dead or fake submissions.
- `happy` pose.

### 5.8 Footer and 404 **[Added]**
- Footer: name, year, key links; `idle` pose. No admin link.
- Branded `not-found` page with a link home.

---

## 6. Admin project management (route-based, no public button)

### 6.1 Routes
```text
/admin/login
/admin/projects
/admin/projects/new
/admin/projects/[id]/edit
```
Names may be refined; the route-oriented workflow is mandatory.

### 6.2 Public behaviour
- No Admin button or link in header, hero, footer, navigation or project cards.
- Owner reaches it by direct URL.
- **Hiding a link is not security.** Every admin page and mutation verifies authorisation server-side.

### 6.3 Capabilities
Sign in securely; view featured projects; add/edit entries; publish/unpublish; remove from curated list; set featured order; add a manual entry for work not in a public repo (only if explicitly needed).

The public Projects section remains GitHub-driven. Admin entries are a curated overlay or an additional entry, not a replacement. When adding a GitHub project, select from discovered repos rather than retyping details.

### 6.4 Persistence and security
- No client-side-only password checks.
- Secure auth method suited to the deployment; protect server actions and API routes server-side.
- Validate all input on the server (e.g. Zod). **[Added]**
- Sanitise or safely render rich text/Markdown.
- Persistent database/managed storage only once the owner approves and configures it; never pretend in-memory state persists.
- Secrets in environment variables; rate-limit auth endpoints.
- `noindex` metadata and robots rules for admin.
- **[Added]** Single-owner model: allow-list the owner's identity (e.g. one GitHub account or email); deny everyone else. Secure, `HttpOnly`, `SameSite` cookies; CSRF protection on mutations; audit `updatedAt`/`updatedBy`.
- **[Added] Provider options to decide (not chosen yet):** Auth.js (GitHub provider, simplest since the owner already has GitHub) or Clerk; Postgres via Neon/Supabase, or Vercel KV/Blob for a tiny curation file.

### 6.5 Scope control
Build the public portfolio and GitHub integration first. Admin auth and persistence are a separate phase. If no auth/database provider is selected, create the route structure and a documented integration boundary, and **do not claim secure persistent admin is complete**.

---

## 7. Additional visuals and storytelling

Allowed if they support the friendly developer-studio feel: compact desk illustration, laptop mockup with a real screenshot, small architecture/workflow diagrams, grouped toolkit illustration, small code/UI fragments, clean timeline, contact illustration.

Rules: every visual has a purpose; prefer SVG or optimised raster; real screenshots for real products; label conceptual art as illustration; low density; not every section gets a large illustration; no page-weight growth without value.

---

## 8. Lightweight interaction

**Approved:** section-aware mascot; subtle card hover/focus; optional skill filters; restrained entrance transitions; one optional keyboard-accessible easter egg; small "copied" feedback for email.

**Avoid:** XP/coins/levels/leaderboards; scroll hijacking; forced tours; surprise modals; cursor-following; continuous animation loops; hover-only interactions; anything blocking information.

All important content remains available with animations and optional interactions disabled.

---

## 9. Technology and architecture

### 9.1 Stack
Use latest stable, mutually compatible versions at implementation time; verify against official docs; no canary/experimental builds without justification.

- **Framework:** Next.js (App Router), TypeScript strict mode
- **Styling/UI:** Tailwind CSS; shadcn/ui only where useful; Lucide icons
- **Animation:** CSS transitions first; Motion only with clear need
- **Fonts/images:** `next/font`, `next/image`
- **GitHub:** server-side REST API or official SDK (Octokit)
- **Admin persistence:** decided later (see §6.4)
- **Deploy:** Vercel or another platform with verified Next.js support
- **Package manager:** pnpm preferred, npm acceptable

### 9.2 Rendering
- Server Components by default; small client components only for interactivity (mobile menu, mascot controller, filters, copy button, theme toggle).
- Never make the whole app a client component.
- GitHub data fetched server-side, cached and revalidated.
- Content server-rendered and indexable.

### 9.3 Suggested structure
Add files only when they have a clear job; do not create empty files to match the tree.

```text
aditya-suresh-portfolio/
├── public/images/{mascot,projects,illustrations,og}/
├── src/
│   ├── app/
│   │   ├── (public)/{page.tsx,layout.tsx}
│   │   ├── admin/{login,projects/{new,[id]/edit}}/
│   │   ├── api/github/
│   │   ├── globals.css  robots.ts  sitemap.ts  not-found.tsx
│   ├── components/{layout,sections,mascot,projects,ui}/
│   ├── data/{site-content.ts,skills.ts,github-curation.ts}
│   ├── lib/{github,auth,validation}/ utils.ts site-config.ts
│   ├── hooks/use-active-section.ts
│   └── types/portfolio.ts
├── .env.example  next.config.ts  README.md  package.json
```

---

## 10. Performance

**Targets** (measure on the production build and report actuals): Lighthouse Performance ≥ 90; LCP ≤ 2.5 s; INP ≤ 200 ms; CLS ≤ 0.1.

**Rules**
- Mostly Server Components; minimal hydration and client JS; no unnecessary state libraries.
- WebP/AVIF; set dimensions or aspect ratios; lazy-load below the fold; `priority` only on the true LCP image.
- Do not preload all mascot poses.
- Cache GitHub responses; API failures never block the page.
- CSS for simple transitions; no video backgrounds or heavy effects.
- Minimal dependencies; no analytics/trackers/third-party scripts by default.
- Mascot swaps cause no layout shift.
- **[Added]** Budget: ≤ ~150 KB gzipped JS on first load, ≤ ~1 MB total initial transfer.

**Validation:** Lighthouse (desktop + mobile, production build); bundle size; image payloads; font loading; mid-range mobile profile; confirm GitHub calls are cached; confirm site is useful when GitHub is down.

---

## 11. Responsive design and accessibility

**Test widths:** 320, 375–390, 768, 1024, 1440, 1920 px. At each: no horizontal overflow, usable navigation, readable text, natural card reflow, mascot never covers content, comfortable touch targets (**[Added]** ≥ 44×44 px), nothing hover-only.

**Accessibility (target WCAG 2.2 AA) [Added]:** semantic landmarks and heading order; full keyboard access; visible focus; sufficient contrast (4.5:1 text); labels on icon-only controls; meaningful link text; reduced-motion support; no flashing; meaning never by colour or expression alone; test keyboard-only and a screen reader (VoiceOver/NVDA) where practical.

---

## 12. SEO and metadata
- Title **Aditya Suresh Dev Portfolio**; accurate meta description.
- Open Graph and Twitter card metadata; branded OG image (1200×630).
- Favicon and web manifest.
- Meaningful alt text for project images; empty alt for decorative ones.
- Sitemap and robots; admin not indexed.
- Canonical URL once the domain is known.
- **[Added]** JSON-LD `Person` schema (name, URL, `sameAs` links) using only confirmed facts.
- No keyword stuffing or fabricated claims.

---

## 13. Security and privacy
- Tokens and secrets server-side only; never in `NEXT_PUBLIC_` variables.
- Server-side authorisation on all admin pages and mutations; server-side input validation.
- Safe Markdown/user-content rendering.
- Obscure URLs are not security.
- Secure session and cookie settings; rate-limit login.
- No visitor personal data collection without a clear, disclosed need; no analytics by default.
- **[Added]** Security headers (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors`); restrict `next/image` remote hosts to an allow-list; `npm audit`/Dependabot enabled; `.env*` in `.gitignore`.

---

## 14. Functional requirements summary **[Added]**

| ID | Requirement | Priority |
|---|---|---|
| FR-1 | Single-page site with Hero, About, Skills, Projects, Contact, Footer (+ Journey if content confirmed) | Must |
| FR-2 | Projects fetched server-side from GitHub for `Aditya-Suresh25`, cached | Must |
| FR-3 | Curation overlay (feature/exclude/override) without a hardcoded card list | Must |
| FR-4 | Empty, loading and error states for Projects | Must |
| FR-5 | Mascot reacts to the active section with reduced-motion support | Must |
| FR-6 | Responsive layout at all required widths | Must |
| FR-7 | WCAG 2.2 AA accessibility | Must |
| FR-8 | SEO metadata, OG image, sitemap, robots | Must |
| FR-9 | Light and dark themes | Should |
| FR-10 | Skill category filter | Could |
| FR-11 | Admin routes with real auth and server-side authorisation | Should (Phase 5) |
| FR-12 | Persistent admin curation | Should (provider decision required) |
| FR-13 | Keyboard-accessible easter egg | Could |

---

## 15. Instructions for the AI coding agent

**Must**
1. Read this PRD fully before implementing.
2. Start from a clean scaffold; use the exact title **Aditya Suresh Dev Portfolio**.
3. Make the site introduce Aditya, not just list projects.
4. Inspect `https://github.com/Aditya-Suresh25` and real repo metadata before building Projects.
5. Implement server-side fetching, caching, curation and graceful errors; keep curation separate from discovery.
6. Build the mascot system from the supplied references (or placeholder until art exists).
7. Keep the look friendly and polished, not excessively technical.
8. Use latest stable compatible Next.js, TypeScript, Tailwind, shadcn/ui.
9. Default to Server Components; isolate client interactions.
10. Build responsiveness and accessibility into each component.
11. Keep admin out of public navigation; protect it with real server-side auth.
12. Run lint, type-check and production build; test links, breakpoints, mascot states and GitHub failure behaviour.
13. Run Lighthouse on the production build and report actual results.
14. Write a README: setup, env vars, GitHub integration, curation, admin setup, deployment, asset replacement.

**Must not**
- Assume an existing site; use a hardcoded project array as the live source; fabricate repos, descriptions, experience, skills or metrics.
- Expose a token to the browser, a visible Admin button or public admin link; treat a hidden route as security; fake auth or fake persistence.
- Go techy, cyberpunk or neon; fill sections with terminals/glowing cards.
- Make the hair messy, the beard shabby, or change the mascot's identity/outfit between poses.
- Animate the mascot continuously or per scroll pixel; use scroll hijacking, cursor following or audio.
- Add 3D/WebGL/particles, unnecessary dependencies or services, or a whole-app client component.
- Sacrifice accessibility for effects; leave dead buttons, broken links or fake forms.
- Claim performance targets are met without testing.

---

## 16. Implementation phases

| Phase | Scope | Exit criteria **[Added]** |
|---|---|---|
| 1. Discovery and foundation | Inspect GitHub; scaffold Next.js/TS/Tailwind/shadcn; tokens, fonts, metadata, layout | App runs; tokens documented; repo list inspected |
| 2. Public portfolio | Header, all sections, visual language, verified GitHub project info | All sections render with real or TODO content |
| 3. Mascot and interaction | Poses, section observer, transitions, reduced motion, optional filters | Pose changes without flicker or layout shift |
| 4. GitHub hardening | Caching, featured/excluded curation, errors, rate limits, empty results | Simulated outage shows graceful state; no fake data |
| 5. Admin foundation | Routes, auth, server-side authz, curation/publish controls, persistence once chosen | Unauthenticated requests rejected; `noindex` verified |
| 6. Validation and deploy | Lint, types, build, viewport/keyboard/reduced-motion tests, Lighthouse, deploy | Definition of done met |

---

## 17. Risks and mitigations **[Added]**

| Risk | Impact | Mitigation |
|---|---|---|
| Mascot art not ready | Blocks Phase 3 visuals | Ship `idle` placeholder; system works with one pose |
| Few or poorly described repos | Weak Projects section | Curation overrides; improve READMEs/descriptions; honest empty state |
| GitHub rate limits or outage | Empty Projects | Cache, stale-while-revalidate, optional token, fallback link |
| Admin scope creep | Delays public launch | Separate Phase 5; no completion claims without persistence |
| Image weight hurts LCP | Fails performance targets | Size budgets, AVIF/WebP, `priority` only on LCP |
| Unverified skills or claims | Credibility loss | Owner confirms all content (§18) |
| Mascot flicker between sections | Poor polish | Threshold band, debounce, only change on section change |

---

## 18. Open questions and owner checklist

The agent keeps these as explicit TODOs and does not invent them.

- [ ] Approved chibi master artwork and consistent expression assets
- [ ] Final hero headline and About biography
- [ ] Confirmed education details to publish
- [ ] Confirmed skills and honest proficiency wording
- [ ] GitHub access and repository discovery verified
- [ ] Featured and excluded repository preferences
- [ ] Project screenshots or image overrides
- [ ] Public email address
- [ ] Other professional profile URLs (LinkedIn etc.)
- [ ] Production domain
- [ ] Admin authentication provider decision
- [ ] Admin persistence/database provider decision
- [ ] Final theme preference (light-first, dark, or system)
- [ ] Whether to include the Journey section **[Added]**
- [ ] Resume/CV download: include or not **[Added]**

---

## 19. Definition of done

- Built from a clean scaffold; visible title is **Aditya Suresh Dev Portfolio**.
- Accurate information about Aditya; no fabricated content.
- Projects populated from GitHub data, with working curation that does not replace discovery.
- Graceful loading, error and empty states.
- Mascot consistent and reacts to the intended sections.
- Design friendly, polished and only subtly technical.
- Admin routes unlinked publicly and protected server-side; persistence either implemented and tested or clearly documented as not configured.
- All navigation, project and contact links work.
- Keyboard navigation and reduced-motion tested; no horizontal overflow at required widths.
- Lint, type check and production build pass.
- Lighthouse results measured and reported.
- README covers setup, env vars, GitHub integration, curation, admin, deployment and asset replacement.

---

## 20. References

**Framework/UI:** [Next.js](https://nextjs.org/docs) · [App Router](https://nextjs.org/docs/app) · [Image](https://nextjs.org/docs/app/api-reference/components/image) · [Fonts](https://nextjs.org/docs/app/getting-started/fonts) · [Tailwind](https://tailwindcss.com/docs) · [shadcn/ui](https://ui.shadcn.com/docs) · [shadcn Next.js install](https://ui.shadcn.com/docs/installation/next) · [TypeScript](https://www.typescriptlang.org/docs/) · [Lucide](https://lucide.dev/icons)

**GitHub:** [REST API](https://docs.github.com/en/rest) · [List user repos](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) · [Authentication](https://docs.github.com/en/rest/authentication) · [Rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

**Motion/accessibility:** [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) · [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)

**Performance/deploy:** [Core Web Vitals](https://web.dev/explore/learn-core-web-vitals) · [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) · [PageSpeed Insights](https://pagespeed.web.dev/) · [Image performance](https://web.dev/learn/performance/image-performance) · [Vercel](https://vercel.com/docs)

---

## Final instruction to the AI coding agent

Build **Aditya Suresh Dev Portfolio** from scratch as a personal, polished developer portfolio that tells visitors who Aditya Suresh is and showcases real work discovered from `https://github.com/Aditya-Suresh25`. Do not hardcode the Projects section. Add a private, route-oriented admin workflow for future curation with no visible admin button or public admin link. Use a consistent chibi mascot in a neat grey hoodie whose expressions react to meaningful sections. Keep the design warm and approachable with a subtle technical atmosphere. Prioritise performance, responsiveness, accessibility, real content and maintainability. Do not claim completion until the production build and acceptance checks pass.
