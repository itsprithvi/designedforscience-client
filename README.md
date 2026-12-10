# Designed for Science

Math, physics and chemistry from first principles, one animated step at a time. One site, **designedforscience.com**:

| Address                                      | What                                                                        |
| -------------------------------------------- | --------------------------------------------------------------------------- |
| `/`                                          | Home: today's "Why?", the five courses, support                             |
| `/math`                                      | Designed for Math: counting to calculus (153 lessons, 24 case studies)      |
| `/physics`                                   | Designed for Physics: measuring to quantum physics (183 lessons, 29 cases)  |
| `/chemistry`                                 | Designed for Chemistry: atoms to molecular orbitals (184 lessons, 25 cases) |
| `/membership`                                | Forwards to /support (voluntary support; everything is free)                |
| `/contact`, `/privacy`, `/terms`, `/refunds` | Shared pages                                                                |

This repo merges the three earlier single-course repos (designedformath, designedforphysics, designedforchemistry). The product blueprint is [designedformath.md](designedformath.md); each course's map is `curriculum/<course>/README.md`.

## Layout

```
apps/web/                    SvelteKit 3 + Svelte 5 app (static, pre-rendered). UI only.
packages/engine/             @dfs/engine          framework-free SVG scene engine (diff, tween, kit API)
packages/kits/math-2d/       @dfs/kit-math-2d     flat-2D diagram entities, one file per entity
packages/kits/iso-3d/        @dfs/kit-iso-3d      isometric 3D entities
packages/kits/chem-2d/       @dfs/kit-chem-2d     atoms, molecules, periodic table, glassware… (curriculum/chemistry/CHEM-KIT.md)
packages/content/            @dfs/content         what every course shares: schema, catalog builders, registry, translation helpers, the course tests
packages/courses/math/       @dfs/course-math     the math course: lessons, case studies, translations, generated manifest
packages/courses/physics/    @dfs/course-physics  the physics course
packages/courses/chemistry/  @dfs/course-chemistry the chemistry course
packages/account/            @dfs/account         typed client for the backend, progress merge rules, Razorpay checkout
curriculum/<course>/         lesson storyboards (Markdown); the source for packages/courses/<course>
scripts/                     curriculum checker, translation workflow, visuals inventory
```

Dependencies point one way: `engine` ← `kits/*` ← `content` ← `courses/*` ← `apps/web`.
The engine knows nothing about science, kits know nothing about lessons, and content knows nothing about Svelte.

**Why three course packages, not one catalog?** Lesson ids are unique within a course but not across courses (every course has `hook-beginner`; physics and chemistry both have `entropy`). Progress and translations key on lesson ids, so each course keeps its own namespace. The site keeps progress per course.

### Inside `apps/web/src`

| Where                          | What lives there                                                                                           |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `routes/+page.svelte`          | Designed for Science's home                                                                                |
| `routes/[site=site]/`          | A course's pages: home, `learn/<module>/<lesson>`, `cases`, dev tools. `params.ts` matches the course      |
| `routes/support`, `contact`, … | Shared pages                                                                                               |
| `lib/site.ts`                  | The courses (`SITES`), the account's backend site (`MEMBERSHIP = 'science'`), business details             |
| `lib/courses.ts`               | The three light catalogs; `course()` and `currentSite()` read the course from the address                  |
| `lib/player/`                  | Lesson player, one component per panel                                                                     |
| `lib/catalog/`                 | Course home sections: subject → module → lesson card                                                       |
| `lib/layout/`                  | Header (course dropdown and Learn / Case studies tabs), logos, language picker, theme toggle               |
| `lib/state/`                   | Client state (`progress` per course, `theme`, `autoplay`). The only code that touches storage              |
| `lib/i18n/`                    | Interface text (`messages/<locale>.ts`), per-course text (`site-text.ts`), course-text loading, fonts      |
| `lib/routes.ts`                | Every internal URL. Change a route here, nowhere else                                                      |
| `lib/styles/tokens.css`        | Colours: Iris for the shared pages, Slate (math), Sand (physics), Mint (chemistry), via `<html data-site>` |

### Inside `packages/courses/<course>/src`

```
subjects/<course>/subject.ts    the course: layers (with their hooks) and ordered modules
subjects/<course>/hooks/        the three layer puzzles
subjects/<course>/NN-module/    module.ts + one lesson per file
cases/                          case studies (index.ts lists them and the gallery categories)
i18n/<locale>.ts                course text per language (en.ts is GENERATED)
manifest.ts                     GENERATED: light catalog (titles, summaries, lengths) + one loader per lesson file
index.ts / full.ts              the light catalog (for the app) / every lesson validated (for tests and dev tools)
course.test.ts                  runs the shared course checks (packages/content/src/testing.ts)
schema/, live.ts                re-exports of @dfs/content (lessons import them as ../../../schema)
```

## Commands (run from the repo root)

```bash
pnpm install        # install all workspaces
pnpm dev            # dev server at http://localhost:5180
pnpm build          # static site → apps/web/build
pnpm check          # TypeScript for every package + svelte-check
pnpm test           # engine, kits, every course, app
pnpm lint           # prettier + eslint, whole repo (one root config)
pnpm lint:fix       # auto-fix what prettier and eslint can
pnpm check:curriculum                          # every course's storyboards (or: node scripts/check-curriculum.mjs physics)
pnpm --filter @dfs/course-math generate        # after editing math lessons: regenerate manifest.ts and i18n/en.ts
node scripts/i18n.mjs chemistry status         # how much of each language is translated, per course
```

## How to extend

**A lesson:** add `packages/courses/<course>/src/subjects/<course>/<NN-module>/<lesson-id>.ts` exporting a `LessonInput`, then add it to that folder's `module.ts`. Lesson ids are unique within a course and permanent, because progress keys on them. Then run `pnpm --filter @dfs/course-<course> generate`: the site loads lessons through the generated `manifest.ts` (one small download per lesson), and the course tests fail until it is up to date.

**A module:** add a `<NN-module>/` folder with a `module.ts`, then list it in the course's `subject.ts`.

**A course:** copy one of `packages/courses/*` and `curriculum/*`, add the course to `SITES` in `apps/web/src/lib/site.ts`, `lib/courses.ts`, `lib/i18n/site-text.ts` (with its messages) and `tokens.css`, and to `Sites` in the backend.

**A visual (entity):** add `packages/kits/<kit>/src/entities/<name>.ts` (interface, renderer, factory), export it, and register it in the kit. Numeric props tween; everything else switches at the midpoint.

**A kit:** create `packages/kits/<name>/` exporting `defineKit(...)`, then add it to `packages/content/src/registry.ts`. Two kits claiming the same entity type fail at startup.

**A language:** see curriculum/math/CODING.md, "Languages".

## Dev pages (not linked from the app)

- `/<course>/dev/gallery`: every visual in the kits
- `/<course>/dev/sheet?lesson=<id>`: every step of one lesson as thumbnails, including each control value
- `/<course>/dev/qa`: draws every scene and lists labels that overlap, spill out of cards or leave the stage

These tools load every lesson, so they work only in `pnpm dev`. Production builds leave them out.

## Accounts and the backend

**Everything is free.** What needs signing in is following a course, so progress is kept:

- **Open to everyone:** each course's 3 layer puzzles, its first lesson, and every case study (also the daily "Why?" on the home page). The rule is `isOpen` in `packages/content/src/catalog.ts` (`open` in each lesson's catalog entry).
- **Everything else:** the first 2 steps play for anyone; then, and for every quiz, the learner signs in (free). The gate is `apps/web/src/lib/account/gate.svelte.ts` (`FREE_STEPS`).
- **Support:** a voluntary "buy the team a chai" page (`/support`), paid by UPI or a Razorpay Payment Page. No server involved; fill in `apps/web/src/lib/support/support.ts` before launch.

**The backend** is a separate Go repo, **designedforscience-server**, next to this one. It handles sign-in (email code or Google), progress sync, the contact form and account export/delete. Its [API.md](../designedforscience-server/API.md) is the contract. On this side, that contract lives in `packages/account` and `apps/web/src/lib/account/` (the session, sign-in dialog, sign-in gate). One sign-in covers every course.

**Without a backend running** (or if it can't be reached), nobody is locked out: sign-in hides, every lesson plays, and progress stays in the browser.

**Business details** for the policy pages and the payment popup are in `apps/web/src/lib/site.ts`; fill in its `[FILL IN]` values. Keys and the price live only in the backend's `.env`.

See curriculum/<course>/CODING.md for turning a storyboard into a lesson.

## Notes

- Interface text and course titles in the 22 other languages are machine translations and need native-speaker review. Lesson explanations are keyed for translation but still English.
- Routes: `/<course>` (catalog), `/<course>/learn/<module>/<lesson>?step=<n>` (player), `/<course>/cases` and `/<course>/cases/<id>?step=<n>`. One pre-built page per lesson; every language shares the same URLs (the browser swaps the words).
- Keyboard in the player: `←` `→` step, `R` replay, `P` autoplay.
