# Designed for Math: Reverse-Engineering Notes and Product Blueprint

> **Goal:** a first-principles math course where every idea is an **animated, step-through diagram**, from counting up to vectors and rates of change. Nuts and bolts only.
>
> This document covers **phase 1: design patterns and structure**, reverse engineered from three reference products. Tech stack, models, database and auth come in later phases (placeholders at the end).

---

## 0. Method and sources

| #   | Site                                             | What it is                                                                                                          |
| --- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| A   | `https://designedtoscale.app/#/napkin-math/9`    | The production "Designed to Scale" course (40 system-design lessons)                                                |
| B   | `https://a2aprotocol.ai/tools/designed-to-scale` | A Next.js wrapper that embeds an older build of A in an `<iframe>` (`/vendor/designed-to-scale/`)                   |
| C   | `https://a2aprotocol.ai/tools/protocol-explorer` | Protocol Explorer (39 network-protocol lessons with packet playback), also an iframe (`/vendor/protocol-explorer/`) |

**Tools used:** REA (Reverse Engineer Anything), run against a dedicated Chrome profile over CDP:
`list-browser-targets` → `inspect-web-page` (DOM, a11y, scripts, storage keys) → `analyze-web-bundle` (chunk graph, endpoints, vendor fingerprints) → `export-web-scripts` → `analyze-javascript-application`, plus reading the exported bundles and CSS directly.

**Confidence legend:** ✅ observed in code, 🔶 inferred from code or UI, ❓ unknown.

---

## 1. Key findings at a glance

1. ✅ **The lessons are data, not code.** Each lesson is a plain JS object: `steps[]`, and each step declares a full `scene` snapshot. The engine animates the _difference_ between consecutive scenes. **This is the single most important pattern to copy.**
2. ✅ **The renderer is custom, framework-free SVG.** Designed to Scale is vanilla JS (`document.createElementNS(svg)`), with an isometric projection and hand-written easing. It uses no React, GSAP, D3 or canvas.
3. ✅ **A shell plus an app island.** The marketing/SEO shell is **Astro** (`/_astro/*`), and the interactive classroom is one ES module (`/assets/classroom-*.js`, about 194 KB) loaded with a dynamic `import()`.
4. ✅ **Hash routing** (`#/<lesson-id>/<step>`) means every step is deep-linkable. A `hashchange` listener drives navigation.
5. ✅ **Progress lives in `localStorage`** (keys `sdt:done`, `sdt:recent`, `sdt:last`, `sdt:progressOpen`; Protocol Explorer uses `protocol-explorer:progress:v1`). There's no backend needed for progress.
6. ✅ **The backend is minimal:** `/api/auth/get-session` plus `/api/billing/checkout` and `/api/billing/reconcile`. It's freemium, with one paid flag (`user.proStatus === 1`).
7. ✅ **i18n is lazy:** `import('./course-i18n-${locale}.js')`, with per-lesson translation chunks, RTL support (`dir=rtl`) and about 24 locales (48 `hreflang` tags).
8. ✅ **Read-aloud** uses the browser's `speechSynthesis` (free TTS), with per-locale voice matching.
9. ✅ **SEO is heavy:** JSON-LD `Course`, `CourseInstance`, `FAQPage` and `CreativeWork` per lesson, plus a static catalog of every lesson link in the HTML.

---

## 2. Information architecture

```
Course
 └─ Module (num "01", title, color)        e.g. 01 Foundations · sand
     └─ Lesson (id, title, ready?)          e.g. napkin-math
         └─ Step 1..N                       e.g. 9 steps, last one = Recap
```

✅ Actual module registry shape (from `classroom.js`):

```js
{ id: 'foundations', num: '01', title: 'Foundations', color: 'sand',
  lessons: [
    { id: 'request-lifecycle',  title: 'How a Request Travels' },
    { id: 'latency-throughput', title: 'Latency & Throughput' },
    { id: 'napkin-math',        title: 'Napkin Math' } ] },
{ id: 'scaling', num: '02', title: 'Scaling', color: 'green', lessons: [...] }
```

- 9 modules and 40 lessons; each module has its own colour (sand, green, violet, orange, blue, teal, pink, olive, slate).
- The sidebar shows `done/total` per module (for example `3/3`, `0/5`) and a global `PROGRESS 3 / 40`.
- The free tier is the first module; the rest are locked behind "Unlock Full Course US$4.99 one-time".

**Mapping to Designed for Math:**

```
01 Numbers · 02 Patterns → Algebra · 03 Shape & Space · 04 Bridges to Science
```

(the 23-lesson outline from our discussion goes here)

---

## 3. The lesson data schema (core pattern) ✅

Extracted almost verbatim from the `napkin-math` lesson:

```js
{
  id: 'napkin-math',
  title: 'Napkin Math',
  summary: 'Turn a product idea into servers and terabytes with math that fits on a napkin.',
  minutes: 10,
  level: 'beginner',
  metrics: ['dau', 'avg', 'peak', 'servers', 'storage'],   // HUD chips shown on the stage
  legend:  ['req', 'fail'],                                // legend under the stage
  goals: [                                                 // "You'll learn" panel; ticks when step is reached
    { text: 'Daily users → requests per second', step: 1 },
    { text: 'Size for the peak, not the average', step: 2 },
  ],
  steps: [
    {
      short:   'Requests / s',                 // label on the bottom stepper
      chapter: 'technique',                    // problem | setup | technique | insight | solution | tradeoff | recap
      title:   'Daily users → requests per second',
      body:    ['Start from what you know…', 'A day has 86,400 seconds. Round it to <b>100,000</b>…'],
      callout: { kind: 'tip', text: 'Handy shortcut: 1M requests per day ≈ 12 requests per second.' },
      changes: ['+ Average load ≈ 2,300 req/s'],          // diff log: + added, ~ changed
      metrics: { dau: '10M', avg: 2300, peak: '?', servers: '?', storage: '?' },  // '?' = not yet known
      scene: {
        entities: { users: crowd(...), s0: block(...), card: panel('Requests per second', [...lines]) },
        links:    { u: link('users', 's0', ['users', 's0']) },
        flows:    [{ route: ['u'], rate: 3.2 }]          // animated particles along links
      }
    },
    // … last step: chapter 'recap', body = <ul class="takeaways">, callout { kind: 'next' }
  ]
}
```

**Design rules visible in the data:**

- **Narrative arc per lesson:** `problem → technique → insight → solution → … → recap`. The **chapter** tag drives styling and pacing.
- **Metrics start as `?` and fill in step by step.** The learner _watches the answer being built_. (This is first-principles thinking by design.)
- **`changes[]`** is a git-style diff of what this step added or changed (`+` / `~`).
- **Callout kinds:** `insight`, `tip`, `warn`, `concept`, `lesson`, `next`, `step`, plus domain ones (`ping`, `push`, `slow`, `heavy`).
- **Every step is a full scene snapshot,** not a delta. Authors never write animation code; the engine works out what entered, moved or exited.
- **Small helper factories** (`crowd()`, `block()`, `db()`, `zone()`, `panel()`, `link()`) keep lesson files short and readable.

### Protocol Explorer variant ✅ (event-timeline model)

```js
{ id: 'http', name: 'HTTP', title: 'Web Communication', layer: 7,
  nodes: ['client','router','dns','internet','web'],
  legend: [['blue','DNS'],['green','TCP'],['amber','Request'],['violet','Response']],
  overview: { full, description, facts: [['Layer','Application (Layer 7)'], …] },
  start: { nodes: ['client'], frame: 'client' },
  steps: [{ title, desc, detail, facts: [...],
            events: [ { type: 'show', nodes: [...], frame: 'lookup' },
                      packet('client','dns','blue','DNS QUERY', [...], { time, src, dst, proto, info, len, wire }) ] }],
  outro: { title: 'Page delivered', desc, text, facts } }
```

- Steps contain **timed events** (show nodes, move the camera "frame", send a packet).
- A **timeline table** (the PACKET FLOW panel) is generated from the same events, so one data source drives two views.
- Reusable **sequence generators** (for example `tcpHandshake({sport, dport, t:[…]})` returns 3 events).

**What we take for math:** use the **scene-snapshot model** (A) for most lessons, and the **event-timeline model** (C) for procedural lessons such as long addition with carrying, long division, or solving an equation step by step, where each event is one "move".

---

## 4. Scene engine (how the animation works) ✅

From the bundle (`hf = createElementNS(svg)`, easing table and timing table):

| Concern           | Implementation                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Rendering         | Pure SVG built by hand (`createElementNS`), with one `<svg>` stage                                                                                                                   |
| Projection        | **Isometric** world coordinates (x, y, z), giving the 2.5D "paper blocks" look                                                                                                       |
| Entity types      | `block` (server cube), `crowd` (people on a slab), `db` (cylinder), `zone` (dashed region with a label), `panel` (info card), `queue`, `device`, `ghost` (faded placeholder), `ring` |
| Renderer registry | `Oi = { block, crowd, ghost, device, db, zone, queue, panel, ring }`, a type mapped to a draw function, plus a second map for bounding boxes                                         |
| Transitions       | Diffs scene N to scene N+1 by entity **id**, then runs **exit → move → enter → draw** with timings `exit 420ms, move 820ms, enter 680ms, stagger 130ms, draw 560ms`                  |
| Easing            | `inOut` (cubic), `out` (cubic), `back` (overshoot), interpolated with `lerp` and `clamp`                                                                                             |
| Links and flows   | Polyline routes between entities; **particles** travel along them at a `rate`; `bounce`, `kind:'push'` and `fail` (red particles) variants                                           |
| Label placement   | **Collision-avoiding** placement: it tries candidate positions along the path and scores the overlap with entity polygons and boxes                                                  |
| Change detection  | Compares `tags`, `label` and `sub` to animate a swap only for what changed                                                                                                           |
| Typography in SVG | Text measurement plus smart line breaks, including CJK word segmentation via `Intl.Segmenter`                                                                                        |
| Loop              | `requestAnimationFrame`; Replay (R), Pause (Space), Step (← →)                                                                                                                       |
| Responsive        | `ResizeObserver` on the stage; `data-layout=desktop` switches to a drawer sidebar on mobile                                                                                          |

**For math** we keep the same architecture (`entity registry + snapshot diff + timed phases`) but change the **entity vocabulary**:

| Math entity                                     | Used for                                                |
| ----------------------------------------------- | ------------------------------------------------------- |
| `numberLine` (range, ticks, highlighted points) | counting, addition as movement, negatives               |
| `token` / `dot` / `counter`                     | counting, grouping, place value                         |
| `grid` / `area` (rows × cols)                   | multiplication as area, fractions, square numbers       |
| `bar` (fraction bar, tape diagram)              | fractions, ratios, percentages                          |
| `balance` (two pans)                            | equations as balance                                    |
| `shape` (polygon, circle, angle arc)            | geometry, π, Pythagoras                                 |
| `axes` + `plot`                                 | graphs and functions, rate of change                    |
| `vector` (arrow with components)                | vectors, trigonometry                                   |
| `expr` (typeset expression, morphable terms)    | algebra steps (each term is an entity so it can _move_) |
| `panel` (keep as is)                            | worked calculation card                                 |
| `ghost` (keep as is)                            | showing "what was here" or "what will be here"          |

---

## 5. Screen layout (UI anatomy) ✅🔶

```
┌───────────────────────────────────────────────────────────────────────────────┐
│ TOPBAR: logo · [Learn] Practice  Design Lab  Cheatsheets · ⌘K search · lang · ☾ · account │
├──────────────┬───────────────────────────────────────────┬────────────────────┤
│ SIDEBAR      │ LESSON HEADER                             │ GUIDE PANEL        │
│ Course (40)  │ breadcrumb · Title · summary              │ STEP 9 / 9 [chapter]│
│ ▾ 01 Module  │ chips: ⏱ 10 min · Beginner · 9 steps      │ Step title         │
│   ✓ lesson   ├───────────────────────────────────────────┤ body paragraphs    │
│   ● lesson   │ STAGE                                     │ callout box        │
│ 🔒 Unlock    │  HUD metric chips (top-left)  Replay/Pause│ "Next up" card     │
│ ▸ 02 Module  │  floating info panel (corner-placed)      │ [← Back] [Next →]  │
│ ▸ 03 …       │  isometric SVG scene                      │ keyboard hints     │
│              │  legend (bottom-left)                     ├────────────────────┤
│              ├───────────────────────────────────────────┤ YOU'LL LEARN       │
│ PROGRESS 3/40│ IN THIS LESSON: ①─②─③─…─⑨ stepper          │ ☑ goals (tick on step)│
└──────────────┴───────────────────────────────────────────┴────────────────────┘
```

Protocol Explorer uses the same three-column idea: **list of topics with nested steps | NETWORK / SEQUENCE stage tabs | overview facts table**, plus a **bottom timeline table** with PLAY / STEP / RESET and a speed selector (1×).

**Interaction patterns to copy:**

- Step with ← →, **R** replays, **Space** pauses; visible key hints.
- A stepper with labelled dots, where every dot is clickable.
- Goals in "You'll learn" **tick off** when the learner reaches the linked step.
- A sidebar tree with done ticks, a current-lesson highlight and module counts.
- A "Next up" callout at the recap leads into the next lesson.
- ⌘K search across lessons and concepts.
- A mobile layout with a drawer sidebar, a horizontally scrolling HUD and `safe-area-inset` padding.
- Toasts for "coming soon" sections (Practice, Design Lab and Cheatsheets are placeholders on the live site).

---

## 6. Visual design system ✅

**Style:** warm "paper notebook" tones with ink outlines and hard offset shadows (neo-brutalist light), all in monospace.

### Fonts

- `--font: "JetBrains Mono", ui-monospace, …` for all UI text (designedtoscale)
- **Iosevka** in Protocol Explorer
- For math we'd add a **math font** for expressions (for example KaTeX's fonts or STIX Two), keeping the mono font for UI.

### Colour tokens (light, then dark)

| Token                      | Light                 | Dark                  | Role                  |
| -------------------------- | --------------------- | --------------------- | --------------------- |
| `--paper`                  | `#f4ebe0`             | `#211e1a`             | page background       |
| `--sheet`                  | `#f9f2e8`             | `#28241f`             | main panel            |
| `--card`                   | `#f8f0e6`             | `#26231e`             | cards / chips         |
| `--line` / `--line-strong` | `#ddd3c5` / `#c6bbac` | `#342f28` / `#4f473d` | borders               |
| `--ink` / `--ink-2`        | `#1d1b18` / `#34302b` | `#efe6d6` / `#ddd3c2` | text and outlines     |
| `--muted`                  | `#6f6961`             | `#a3998b`             | secondary text        |
| `--green` / `--green-3`    | `#cfe3b2` / `#7fc278` | `#3f4c2b` / `#7fc278` | active, done, success |
| `--violet`                 | `#e7ddf5`             | `#493563`             | storage / accent      |
| `--orange`                 | `#fcdcbd`             | `#5a4531`             | paywall / attention   |
| `--rust`                   | `#d0683a`             | `#d0683a`             | requests / emphasis   |

- `--radius: 12px`
- `--pop-shadow: 1.5px 2.5px 0 var(--ink)` gives the hard offset "sticker" shadow on buttons and active items.
- `--card-shadow`: an inset highlight plus a soft drop shadow.
- Dark mode uses `:root[data-theme=dark]`, which overrides every token, including about 80 generated `--c-xxxxxx` palette tokens (each hex colour gets a dark twin).
- Protocol Explorer uses a different palette (blueprint blue on white, with a dark theme), so the **same layout works with different skins**.

**For math:** keep the paper/ink language (it feels like a notebook, which suits math), give each module its own colour, and assign **semantic colours to math roles**. For example: unknown/variable = violet, given = ink, result = green, error = rust, ghost/previous = muted dashed.

---

## 7. App architecture (observed) ✅

```
designedtoscale.app
├─ Astro static shell (per-locale pages /, /es/, /ar/ …, /about/, /contact/)
│   ├─ SEO: full lesson catalog as <a href="/#/<id>/1">, JSON-LD Course/FAQ
│   ├─ /_astro/CoursePage.*.css, SiteLinks.*.css
│   └─ ProUpgrade.astro island → /api/billing/checkout, /api/billing/reconcile
├─ /assets/classroom-<hash>.js      ← the whole interactive app (vanilla ES module)
│   ├─ course registry (modules → lessons)
│   ├─ lesson data (steps → scenes)
│   ├─ SVG scene engine
│   ├─ router (hashchange), state X = {lessonId, step, done:Set, recent, metrics}
│   ├─ storage wrapper Rm.get/set → localStorage "sdt:*"
│   ├─ read-aloud (speechSynthesis)
│   └─ i18n loader → course-i18n-<locale>.js + per-lesson translation chunks
├─ /assets/course-access.js          ← session + paywall gate
│     loadSession() → GET /api/auth/get-session → user.proStatus
│     hasPro(), requestUpgrade(), CustomEvents 'course:session' / 'course:upgrade'
└─ /.well-known/ard.json
```

- **Free lessons are prefetched; paid lessons only load translations once `hasPro()` is true** (the gate is client-side; 🔶 lesson content itself may also be shipped only to paying users).
- Events between islands use `window` CustomEvents, so there's no global framework state.
- a2aprotocol.ai is a **Next.js (Turbopack) host** that embeds both apps in iframes (`?theme=light|dark` is passed in the URL), with a shared `/api/topbar`.
- Protocol Explorer: **Vite** build, vanilla JS + SVG, lazy locale chunks (`assets/es-*.js`, …), with progress `{seen:[stepIdx], done}` per protocol in localStorage.

---

## 8. Pedagogy patterns worth stealing

1. **Start with a concrete question** ("Will one server do?"), never a definition.
2. **Unknowns stay as `?`** until the learner earns them, step by step.
3. **Every step changes exactly one thing** in the picture, and the `changes[]` log says what changed.
4. **A worked calculation card** (`panel`) sits next to the visual, so the symbols and the picture stay linked.
5. **Callouts carry the "why"** (insight, warning about a common mistake, shortcut).
6. **The recap restates the rules as one-liners,** and the goals tick off.
7. **"Next up"** ties each lesson into a chain, which suits a first-principles prerequisite tree.
8. **Short sessions:** about 10 minutes, about 9 steps, beginner tag.

**Additions for Designed for Math (our edge):**

- **Interaction inside steps:** sliders or drags on the scene (change `a` in `a×b` and watch the grid resize). Designed to Scale is mostly passive.
- **"Why must this be true?" step type:** a visual proof (for example rearranging squares for Pythagoras).
- **"Predict" step:** ask the learner first, then animate the answer.
- **Prerequisite graph:** each lesson declares `requires: [...]` so the course is a true first-principles tree.

---

## 9. Proposed lesson schema for Designed for Math (draft)

```js
{
  id: 'negative-times-negative',
  module: 'numbers',
  title: 'Why − × − = +',
  summary: 'Derive the sign rule instead of memorising it.',
  minutes: 8, level: 'foundation',
  requires: ['number-line', 'multiplication-as-repeated-addition'],
  metrics: ['a', 'b', 'product'],
  goals: [{ text: 'Multiplication as scaling on the number line', step: 1 }, …],
  steps: [{
    short: 'Pattern', chapter: 'problem' | 'explore' | 'derive' | 'prove' | 'predict' | 'insight' | 'recap',
    title, body: [...], callout: { kind, text },
    changes: ['+ …'],
    metrics: { a: 3, b: -2, product: '?' },
    interact: { control: 'slider', bind: 'a', min: -5, max: 5 },   // NEW: optional
    predict:  { question, choices, answer },                       // NEW: optional
    scene: { entities: { line: numberLine(-10, 10), arrow: vector(0, '{a*b}') , card: panel(...) },
             links: {}, flows: [] }
  }]
}
```

---

## 10. Tech stack (decided 2026-11-25)

| Layer                                                          | Choice                                                                                                                 | Reason                                                                                                                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App framework (pages, routing, SEO, server later)              | **SvelteKit** (Svelte 5)                                                                                               | One framework. Phase 1 ships fully static with `adapter-static` and every lesson pre-rendered; Phase 2 switches to `adapter-node` and adds `+server.ts` API routes in the **same codebase** |
| i18n                                                           | **Own typed modules** (`.ts` per language)                                                                             | Interface and course text in typed files per language, loaded only for the chosen language and swapped in the browser; replaced Paraglide (see curriculum/CODING.md, Languages)             |
| Language                                                       | **TypeScript** everywhere                                                                                              | Lessons are data, so types catch broken lessons at build time                                                                                                                               |
| Scene engine                                                   | **Framework-free TypeScript + hand-built SVG**                                                                         | Same as both references: full control over motion, small, portable                                                                                                                          |
| UI panels (sidebar, guide, stepper, sliders, quizzes, paywall) | **Svelte 5** components                                                                                                | Smallest runtime (~3–8 KB gz versus React's ~50–60 KB), its reactivity suits sliders and live values, close to plain HTML/CSS/JS                                                            |
| Math typesetting                                               | **KaTeX**                                                                                                              | Fast and can render at build time; load it only on lessons that need equations (~70 KB)                                                                                                     |
| Animation                                                      | Our own tween timeline (exit → move → enter → draw)                                                                    | Same pattern as the reference; GSAP (free) is only a fallback                                                                                                                               |
| Lesson content                                                 | One TS file per lesson, built from typed helper functions and checked with **Zod**; each lesson loads only when opened | Keeps "lessons are data" safe                                                                                                                                                               |
| State                                                          | **nanostores**                                                                                                         | Shared by the engine and the Svelte panels                                                                                                                                                  |
| Styling                                                        | **Plain CSS** custom-property tokens (light/dark), no Tailwind                                                         | Mirrors the reference design system                                                                                                                                                         |
| Progress                                                       | localStorage first, synced to the server later                                                                         | Works with no backend on day one                                                                                                                                                            |
| Tests                                                          | **Vitest** (engine maths) + **Playwright** screenshots of every lesson step                                            | Catches visual regressions                                                                                                                                                                  |
| Hosting (Phase 1)                                              | Any static host (Cloudflare Pages, Netlify, Vercel)                                                                    | Static, global, near free                                                                                                                                                                   |
| Hosting (Phase 2+)                                             | Node.js 22 in **Docker**: Railway/Render first, a VPS later. **Not Cloudflare Workers.**                               | Portable; moving hosts is a redeploy                                                                                                                                                        |
| Repo                                                           | pnpm workspaces monorepo                                                                                               | Engine and lessons stay independent of the UI                                                                                                                                               |

```
designedformath/
├─ apps/web/                      SvelteKit app (UI only — no course data lives here)
│   ├─ src/routes/
│   │   ├─ +page.svelte                                   catalog (subjects → modules → lessons)
│   │   ├─ learn/[subject]/[module]/[lesson]/             lesson player (one pre-rendered page per lesson; ?step=n)
│   │   └─ api/…  (Phase 2+)                              progress, billing
│   ├─ src/lib/
│   │   ├─ player/     LessonPlayer + ModuleOutline, LessonHeader, MetricsHud, SceneStage, StepStrip, StepGuide, LessonGoals
│   │   ├─ catalog/    SubjectSection, ModuleSection, LessonCard
│   │   ├─ layout/     Topbar, LocalePicker, ThemeToggle
│   │   ├─ state/      progress.svelte.ts (ONE storage module), theme.svelte.ts
│   │   ├─ i18n/       messages/<locale>.ts (UI strings), runtime.ts, locale.svelte.ts (switching), fonts.ts, locales.ts
│   │   ├─ routes.ts   every internal URL is built here
│   │   └─ styles/     tokens.css, app.css
├─ packages/engine/               @dfs/engine — framework-free SVG scene engine: diff, tween, Stage, kit API
├─ packages/kits/math-2d/         @dfs/kit-math-2d — flat-2D entities, one file each (numberLine, dot, jump, text)
│                                 later: kits/math-iso (isometric 3D), kits/physics, kits/chemistry
└─ packages/content/              @dfs/content — the course
    ├─ src/schema/                Zod: scene, lesson, module, subject
    ├─ src/subjects/<subject>/<NN-module>/  module.ts + one file per lesson
    ├─ src/catalog.ts             validates everything at import; lookups (findLesson, allLessons)
    └─ src/registry.ts            composes the kits content may use
```

**Dependency direction (one way only):** `engine` ← `kits/*` ← `content` ← `apps/web`. The engine knows nothing about math; kits know nothing about lessons; content knows nothing about Svelte. A second front end (mobile app, video renderer) reuses everything except `apps/web`.

**Routing:** real URLs (`/learn/math/numbers/addition-on-number-line?step=3`) instead of the reference's `#/…/3`. Each lesson is one pre-rendered page with its title and description (in English), so each lesson can be indexed; the step is a query read in the browser. Languages don't change the URL: the browser swaps the words (see curriculum/CODING.md, Languages), which keeps the build to about 200 pages instead of one per step per language.

## 11. Client decisions (2026-11-25)

| #   | Topic                | Decision                                                                                                                     |
| --- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | Visual style         | **Flat 2D by default**; isometric only for 3D topics (volume, solids, 3D vectors)                                            |
| 2   | Interaction types    | **predict, slider, toggle, drag, input, tap** (derived from the curriculum; see curriculum/VISUALS.md)                       |
| 3   | First module lessons | **Full course map in curriculum/README.md**: 12 modules, 153 lessons, all storyboarded                                       |
| 4   | Audience             | **Everyone, mainly ages 10+.** Plain language, short sentences, no jargon before it's derived; the UI must not feel childish |
| 5   | Languages            | **Launch with major global languages plus the major Indian languages** (see §12)                                             |
| 6   | Accessibility        | Not discussed. Default baseline: keyboard stepping, `prefers-reduced-motion`, text alternatives for scenes                   |
| 7   | Offline / PWA        | Undecided. Not in Phase 1; revisit after launch                                                                              |
| 8   | Name                 | **Designed for Math** (`designedformath`), with its own branding, clearly distinct from Designed to Scale                    |

## 12. Internationalisation plan

**Launch locales (proposed):**

- **Global:** English, Spanish, Portuguese (BR), French, German, Arabic (RTL), Chinese (Simplified), Japanese, Korean, Russian, Indonesian, Turkish, Vietnamese
- **Indian:** Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi (Gurmukhi), Odia, Urdu (RTL)

**What many scripts mean for the build:**

- **Fonts:** JetBrains Mono has **no Indic, CJK or Arabic glyphs**. Use a per-script font stack: JetBrains Mono (Latin and numbers) → **Noto Sans <Script>** (Devanagari, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Gurmukhi, Oriya) → Noto Sans SC/JP/KR → Noto Naskh/Nastaliq for Arabic and Urdu. Load **only the current locale's font**, subset it, and use `font-display: swap`.
- **Text rendering in SVG:** Indic scripts need proper shaping (conjuncts, vowel signs), so text measurement must use real font metrics (canvas `measureText` with the loaded font), not character-count estimates. Line breaking uses `Intl.Segmenter` (the reference already does this for CJK).
- **RTL:** Arabic and Urdu flip the page layout through `dir="rtl"` and CSS logical properties (`inline-start/end`). **Math stays left-to-right**: number lines, equations and graphs are not mirrored (wrap them in `dir="ltr"`).
- **Numerals:** math always uses Western digits 0–9 for consistency; localised digit display can be an optional setting later.
- **Math notation:** KaTeX expressions are language-neutral; only the words around them are translated.
- **Read-aloud:** browser `speechSynthesis` voice coverage for Indian languages varies by device. Detect support and hide the button when no voice exists. Pre-recorded or TTS-generated audio can be a later upgrade.
- **Translation workflow:** UI strings in Paraglide message files; lesson text in `packages/content/src/subjects/<subject>/<module>/i18n/<locale>/<lesson>.ts` keyed by step and field; English is the source of truth; machine translation first, then **native-speaker review**. A CI check flags missing or stale keys when the English text changes.
- **Loading:** each locale's UI strings and lesson translations are separate chunks, loaded only when needed (same pattern as the reference).

## 13. Phased plan

| Phase               | Scope                                                                                                                                                                                             | Server?                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| **1. Static MVP**   | Engine + math-kit + Module 1 (about 5–8 lessons), all free; progress in localStorage; i18n wiring with English plus a few pilot locales (for example Hindi, Tamil, Arabic) to prove fonts and RTL | **No**                         |
| **2. Accounts**     | Better Auth, sign-in, progress sync across devices, profile preferences, analytics                                                                                                                | Yes (SvelteKit `adapter-node`) |
| **3. Monetisation** | Payments, entitlements, protected paid lessons, admin dashboard                                                                                                                                   | Yes                            |
| **4. Expansion**    | More modules, Practice/Quiz, more locales, physics and chemistry built on the math foundation                                                                                                     | Yes                            |

**Built in Phase 1 so later phases are easy:** one `progress.ts` storage module with a versioned schema (`dfm:progress:v1`); a `free: boolean` flag on every lesson; stable lesson `id`s plus a `version`.

## 14. Data architecture (Phase 2+)

Four kinds of data, each with its own home:

| Data                                                 | Lives in                                                                      | Notes                                                                                          |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Course content** (modules, lessons, steps, scenes) | **Git** (TS files)                                                            | Never stored in the DB; the DB refers to lessons by a stable `lesson_id` plus `lesson_version` |
| **Course activity**                                  | Postgres `progress` (current state) + `activity_events` (append-only history) | Progress drives ticks and resume; events show drop-off, replays and wrong predictions          |
| **User information**                                 | Postgres `users`, `profiles` + Better Auth tables                             | Minimal personal data (minors: DPDP Act / COPPA); soft delete then hard delete; data export    |
| **Subscription / payments**                          | The provider is the source of truth; Postgres mirrors it via webhooks         | Never store card data; `entitlements` is the only thing the app checks                         |

```
users           id, email, name, locale, role, created_at, deleted_at
profiles        user_id, level?, preferences jsonb
accounts/sessions  (Better Auth)
progress        user_id, lesson_id, lesson_version, steps_seen int[], last_step, completed_at, updated_at  PK(user_id, lesson_id)
activity_events id, user_id?, anon_id, lesson_id, step, type, data jsonb, at
customers       user_id, provider, provider_customer_id
purchases       id, user_id, provider, provider_payment_id UNIQUE, product, amount, currency, status, created_at
subscriptions   id, user_id, provider_subscription_id UNIQUE, plan, status, current_period_end, cancel_at_period_end
entitlements    user_id, feature, source, source_id, starts_at, ends_at (null = lifetime)
webhook_events  provider, event_id UNIQUE, type, payload jsonb, processed_at
```

- **Progress sync:** signed out, localStorage only; on sign-in, merge (combine steps seen, keep the earliest completion); then a debounced `PUT /api/progress/:lesson`.
- **Payments:** checkout → provider → **signed webhook** (idempotent via `webhook_events`) → purchase/subscription → entitlement. A nightly **reconcile** job catches missed webhooks. Never trust the browser's success redirect.
- **Operations:** Drizzle migrations, managed Postgres point-in-time recovery plus daily dumps, a `/admin` route to look up users and grant, revoke or refund access, pg-boss for background jobs.
- **API (SvelteKit `+server.ts`):** `/api/auth/*`, `GET /api/me`, `GET|PUT /api/progress`, `POST /api/billing/checkout`, `POST /api/billing/webhook`, `GET /api/lessons/:id` (gated).
- **Stack:** Postgres + Drizzle + Better Auth; payments Razorpay / Stripe / Paddle (decide by market); Resend for email; Plausible or PostHog for analytics.

## 15. Open items

- [x] **Tech stack:** see §10.
- [x] **Data architecture:** see §14.
- [ ] **Interaction types** for Phase 1 (from you).
- [ ] **Module 1 lesson list** (from you).
- [ ] **Final launch-locale list** (§12 is a proposal).
- [ ] Phase 2+: hosting provider, payment market, pricing model, sign-in methods, analytics.
- [ ] **Authoring workflow:** a lesson DSL and a live preview tool for writing lessons fast.

---

## Appendix: raw evidence

- Bundles: `designedtoscale.app/assets/classroom-76f3e88821.js` (193,941 B), `course-access.js` (1,084 B), `_astro/ProUpgrade…js` (5,544 B), `a2aprotocol.ai/vendor/protocol-explorer/app.js` (761,369 B), `a2aprotocol.ai/vendor/designed-to-scale/assets/index-BeXJu_A0.js`.
- Endpoints found: `/api/auth/get-session`, `/api/billing/checkout`, `/api/billing/reconcile`, `/api/topbar` (a2a host).
- Vendor fingerprints (REA): Astro (designedtoscale), Next.js + React (a2a host only), Vite (Protocol Explorer). **No UI framework inside either lesson app.**
- ❓ Not determined: the server runtime behind `/api/*`, the payment provider, and how paid lesson content is protected server-side.
- Captures were made on 2026-11-25 and are kept locally in the REA working folder (temporary).
