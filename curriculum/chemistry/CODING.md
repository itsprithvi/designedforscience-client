# Coding a lesson from its storyboard

How a storyboard in `curriculum/<module>/<NN>-<id>.md` becomes a lesson in `packages/content`. The reference implementation (in the designedformath repo, next to this one) is [06-multiplication-as-repeated-addition.ts](../../designedformath/packages/content/src/subjects/math/00-counting-and-operations/06-multiplication-as-repeated-addition.ts); read it first.

## Where things go

- One file per lesson: `packages/content/src/subjects/chemistry/<module-folder>/<NN>-<lesson-id>.ts`, exporting `default` a `LessonInput`.
- Register it by importing it into your module's `module.ts` and adding it to the `coded` array. `inMapOrder` sorts lessons into course order. A module with no coded lessons stays hidden.
- Front matter maps directly: `id`, `title`, `summary`, `level`, `minutes`, `requires` (exactly as in the storyboard), `version: 1`. There is no `free` field: the first lesson of each module is free automatically (`isFree` in the catalog). `level` must equal the `layer` in the module's `module.ts` (beginner, intermediate or advanced); the schema checks it.
- Layer hooks (`curriculum/hooks/`) are coded the same way in `packages/content/src/subjects/chemistry/hooks/hook-<layer>.ts` and attached to the layer in `subject.ts`. They play at `/learn/<subject>/<layer>/hook-<layer>`.
- Case studies (`curriculum/cases/`) are coded in `packages/content/src/cases/<id>.ts` as `{ category, uses, lesson }` and listed in `caseSources` in `cases/index.ts`. `uses` names the course lessons they rely on, and `lesson.level` must be the highest layer among them. They play at `/cases/<id>`; see [cases/README.md](cases/README.md).
- Goals: `{ text, step }` from the storyboard's Goals list. Metrics: `{ key, label }` from the Metrics (HUD) table.

## Text

- **Copy learner-facing text verbatim** from the storyboard: titles, body paragraphs, callouts, predict questions, choices and hints, changes. Do not rewrite or shorten it.
- Body is trusted HTML: keep `<b>`; recap bullet lists go in one paragraph as `<ul class="takeaways"><li>…</li></ul>`.
- Math is `$…$` (KaTeX). In TypeScript strings, double the backslashes: `'$4 \\times 3$'`. A literal dollar sign (money) is `\\$` in a TS string: `'It costs \\$5'`.
- `short` labels must be ≤ 24 characters.
- Text that the storyboard marks as appearing **after the reveal** goes in `revealBody`. On steps with a predict or typed answer, the callout and "What changed" are hidden until the reveal automatically.

## Scenes

- The stage is **800 × 450** scene units. Keep every shape inside x 20–780, y 20–430, including labels. Nothing may overlap unless the storyboard asks for it. Text size 14 or more.
- Each step is a **full snapshot**. Things that move between steps must keep the **same id** (e.g. counters `s0…s11`), so the engine slides them instead of popping them.
- Graph entities share a `Frame` (`{ x, y, w, h, xmin, xmax, ymin, ymax }`): define it once per lesson and pass it to `axes`, `point`, `line`, `region`, `plot`, and to `polygon` via `frame`. `sx(F, v)` / `sy(F, v)` convert graph values to scene units for other entities.
- Use only the kit's entities: see `packages/kits/math-2d/src/index.ts` and each file in `src/entities/` for props. `apps/web/src/routes/dev/gallery/gallery.ts` shows every entity in use. [KIT-PHASE-D.md](KIT-PHASE-D.md) summarises the vector, matrix, chart, stats, calculus and 3D-vector entities.
- **Chemistry visuals come from `@dfs/kit-chem-2d`** (atoms, molecules, the periodic table, glassware, burners, particle boxes, energy profiles, orbitals, spectra, the pH scale): see [CHEM-KIT.md](CHEM-KIT.md). Chemical formulas and equations in any text or label use mhchem: `'$\\ce{2H2 + O2 -> 2H2O}$'`.
- If the storyboard asks for a visual the kits don't have, build it from the existing entities and mention it in your report. Do not edit the kits.
- Small helper functions inside the lesson file are encouraged (layouts, repeated pieces). Don't add shared helper files.

### Moving, turning, flipping and ghost copies

Every entity accepts placement props on top of its own: `tx`, `ty` (move), `turn` (degrees, counter-clockwise), `scale` / `scaleX` / `scaleY`, `flipX` / `flipY` (1 or −1), `origin: [x, y]` (the pivot, in scene units) and `alpha` (0–1). They are numbers, so they tween between steps: give a shape `turn: 0` in one step and `turn: 180` in the next (same id) and it rotates into place; `flipX` from 1 to −1 flips it. A "tracing paper" copy is a second entity with the same shape and `alpha: 0.35`.

### 3D solids (`@dfs/kit-iso-3d`)

Only for genuinely 3D topics. Every solid takes an `IsoFrame { ox, oy, s }`: the scene point of its floor origin and the length of one unit. `isoBox`/`isoCube` (grid, hidden edges, `glass` + water `fill` 0–1, `count` unit cubes stacking), `isoPrism` (any floor polygon raised to height h; `pyramid: true`), `isoCylinder`, `isoCone` (`apexDown` for a funnel; `fill`), `isoSphere`, and `net` (flat nets of faces with hinges and a `fold` 0–1 foreshortening; `cubeCross` is the cross net; `clash` marks overlapping faces). See the gallery for each in use.

## Interactions

| Storyboard says | Code                                                                                                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `predict`       | `predict: { question, choices: [{ text, correct?, hint? }], explain? }` — exactly one `correct: true`.                                                                                                 |
| `slider`        | `interact: { kind: 'slider', controls: [{ key, label, min, max, step?, value, snaps? }] }` (`snaps: [0, 30, 45, 60, 90]` limits it to those values) (1–2 controls) + `live(vars)`.                     |
| `toggle`        | `interact: { kind: 'toggle', key, label?, value, options: [{ value, label }] }` (2–4 options) + `live(vars)`.                                                                                          |
| `input`         | `interact: { kind: 'input', prompt, answer, tolerance?, hints?: [{ values, text }], otherHint? }`.                                                                                                     |
| `drag`          | `interact: { kind: 'drag', handles: [{ target, label, frame?, x?: { key, min, max, step, value }, y?: {…}, project? }] }` (1–12 handles, e.g. cards to place) + `live(vars)`. See the reference below. |
| `tap`           | `interact: { kind: 'tap', key, label, targets: [ids], mode: 'one' \| 'many', answer?: [ids], hints?: [{ targets, text }], otherHint? }` + `live(vars)`.                                                |

- `live(vars)` returns `{ scene?, metrics? }` and overrides the step's static `scene`/`metrics`. It must handle every value the control can take; the tests call it at the default, at both slider ends, for every toggle option, and with `revealed: true`.
- `vars.revealed` turns true when the predict or typed answer is solved. Use `live` to show the answer then (e.g. the array turns, a metric goes from `'?'` to `12`). Before the reveal, metrics that give the answer away stay `'?'`.
- Read control values with `Number(vars.key)` or `String(vars.key)`.

### Drag

The reference is [07-coordinate-geometry/01-the-cartesian-plane.ts](../../designedformath/packages/content/src/subjects/math/07-coordinate-geometry/01-the-cartesian-plane.ts) (step 6).

- `target` is the id of the scene entity the learner grabs (usually a `point`). `label` is its accessible name ("point P").
- With `frame`, the axis values are graph coordinates on that frame (pass the same frame as the `axes`/`point`); without it they are scene units.
- `step` snaps (1 = whole numbers, 0.5 = halves, 0 = smooth). Keyboard users Tab to the handle and nudge it with the arrow keys by one step.
- To move along a curve, give only `x` and place the point at `(x, f(x))` in `live`. For a circle, ellipse, or "stay inside a region", give a `project(p)` that turns the pointer's scene position `{ x, y }` into the axis variables (e.g. an angle), and use `step: 0` for smooth movement.
- Two handles (e.g. points A and B) each get their own keys.

### Tap

- `mode: 'one'`: the variable holds the last tapped id. `mode: 'many'`: taps toggle ids in a comma-separated set; read it with `tapped(vars.key)` from `@dfs/content`.
- With `answer`, wrong taps show the matching hint (or `otherHint`) instead of being recorded, and tapping the answer (all of it, for `many`) sets `vars.revealed`.
- Every target must be an entity id in the scene; give targets with text (numbers in cells, nodes) so screen readers can name them.

## Check your work

```bash
pnpm test     # schema, every live state, entity types, stage bounds, prerequisites
pnpm check    # types
pnpm lint     # prettier + eslint (pnpm format fixes formatting)
```

All three must pass. Then run `pnpm --filter @dfs/content generate`, then open `/learn/chemistry/<module-id>/<lesson-id>` in the dev server to look at it.

## Languages

The site has 23 languages. Two kinds of text are translated:

- **Interface text** (buttons, labels, page headings): `apps/web/src/lib/i18n/messages/<locale>.ts`. `en.ts` is the source and exports the `MessageKey` type; every other language is a `Record<MessageKey, string>`, so a missing or misspelled key is a type error, and a test checks each keeps the same `{placeholders}`. Components call `m.back()` or `m.step_of({ step, total })` from `#lib/i18n/messages.ts`; the placeholders are typed parameters.
- **Course text**: `packages/content/src/i18n/<locale>.ts`, one key per string, like `lesson.bmi.step.3.body.1`. Two groups:
  - **Titles** (subject, layer, module and category titles; lesson and case titles and summaries; step headings and strip labels; goals; metric and control labels). Every language must have all of them.
  - **Explanations** (step paragraphs, revealed paragraphs, callouts, "what changed" lines, predict questions, choices and hints, answer prompts and hints). A language may have any of them; a step whose paragraphs aren't translated shows its explanation in English, marked `lang="en"` so it reads left to right, with a note on step 1.

The English stays where authors write it, in the lesson files. `en.ts` is generated from them and exports the `TitleKey` and `TextKey` types; every other language is a `Record<TitleKey, string> & Partial<Record<TextKey, string>>`, so a missing title or a misspelled key is a type error (`pnpm check`). Keys come from one walker (`walkLesson` in `packages/content/src/i18n.ts`) used both to collect the English and to apply a translation, so the two can't disagree. Keys are positions (step 3, paragraph 1): if you insert a paragraph or step, the translations after it shift, so re-check or re-translate that lesson. Scene labels (text drawn in the pictures) are produced by lesson code and aren't keyed yet. The language files are data, so Prettier skips them.

**How switching works.** There is one set of pages for every language: the build pre-renders each lesson once, in English (about 200 pages in all). In the browser, `apps/web/src/lib/i18n/locale.svelte.ts` remembers the learner's choice in `localStorage`, downloads only that language's interface and course-text files, and re-renders the page with the new words; the picker switches in place, with no reload and no change of URL. A small script in `app.html` hides the page until the switch is done, so English doesn't flash by. Search engines therefore see English only.

**After editing lessons:** `pnpm --filter @dfs/content generate` regenerates `en.ts` (and the lesson manifest). The content tests fail until you do, and then fail for any language missing a new title.

**Translating** (a new language, new lessons, or explanations):

1. `pnpm i18n status` shows how much of each language is done.
2. `pnpm i18n split <locale>` writes that language's missing English strings to `packages/content/i18n-work/<locale>/source/part-NN.json` (identical strings once). Add `--titles` to export only the titles.
3. Translate them into `i18n-work/<locale>/part-NN.json` with the same numbers. Math in `$…$`, HTML tags and `{placeholders}` must stay as they are.
4. `pnpm i18n check <locale>` lists problems; `pnpm i18n merge <locale>` adds the translations to `src/i18n/<locale>.ts`. Delete `i18n-work/` afterwards.

To add a language: add it to `locales` in `apps/web/src/lib/i18n/runtime.ts` (and to the right-to-left list there and in `app.html` if it is one), give it a native name in `locales.ts` and, for a non-Latin script, a Noto font in `fonts.ts`, add `apps/web/src/lib/i18n/messages/<locale>.ts`, then create `packages/content/src/i18n/<locale>.ts` with the translation steps above.
