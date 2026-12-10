# Storyboard style guide

Every lesson storyboard follows these rules. They exist because the learner is someone physics class already failed: told formulas to memorise before seeing what they describe.

## Voice and language

- **Plain English, short sentences** (aim ≤ 20 words). Write for a 10–12-year-old reader without sounding childish. Adults use this too.
- **Define every word the first time it appears,** in the same sentence. Never use a term from a later lesson.
- **Concrete → picture → words → symbols.** Show objects first, then the picture, then name it, and only then write the notation.
- **Never say** "obviously", "simply", "just", "clearly", "trivial", "easy". If it were obvious, the learner would not be here.
- **Never ask the learner to memorise a rule.** Every rule gets a "why" step (chapter `derive` or `prove`) that shows it must be true.
- **Address the learner as "you".** Warm, calm, encouraging. No jokes that depend on culture or wordplay, because every lesson will be translated into 20+ languages.
- **Examples:** small, friendly numbers first (2, 3, 5, 10), harder ones later. Mix global and Indian contexts (₹ and $, cricket and football, rotis and pizzas, km and m). Use **metric units**.
- **Notation:** inline math in `$…$` (KaTeX). Use a true minus `−` in learner text. Mention both names where countries differ (standard form/scientific notation, aluminium/aluminum, earthing/grounding, p.d./voltage).
- **Body text:** 1–3 short paragraphs per step, each under ~50 words. `<b>` for the one key phrase per step.

## Lesson shape

- **6–10 steps,** about 6–10 minutes.
- **Step 1 is always a question** (chapter `problem`): a real situation or puzzle, with unknowns shown as `?`.
- **Every step changes exactly one thing** in the picture. List it in **Changes** (`+` added, `~` changed, `−` removed).
- **At least one `predict` step** per lesson: ask first, then reveal.
- **At least one `derive` or `prove` step** for every rule or formula.
- **At least one misconception callout** (`warn`) addressing the most common mistake for this topic.
- **Last step is `recap`:** the rules as one-liners, plus "Next up".
- **Metrics (HUD):** 2–4 numbers that start as `?` and fill in as the learner earns them.

Chapters: `problem` · `explore` · `derive` · `prove` · `predict` · `insight` · `technique` · `recap`
Callout kinds: `insight` · `tip` · `warn` · `concept` · `next`

## Physics rules

- **See it before you name it.** Every law starts as something the learner watches happen in the scene (a ball, a spring, a beam of light), then becomes a sentence, and only then a formula.
- **SI units everywhere,** with the unit on every number ("9.8 m/s²", never "9.8"). Show unit working in `derive` steps: units cancel like numbers.
- **State the model.** Say what is being ignored ("ignore air resistance", "treat the car as a dot") the first time it matters, and show what changes when it isn't ignored.
- **Standard values:** $g = 9.8\ \text{m/s}^2$ unless a lesson says otherwise (use 10 only in mental-estimate steps, and say so). Speed of sound about 343 m/s in air at 20 °C; $c = 3.00 \times 10^8$ m/s.
- **Forces are arrows drawn on the object they act on,** tail at the object, length proportional to size. Never mix forces on two different objects in one free-body picture.
- **Everyday misconceptions are the enemy:** "a moving thing needs a force to keep moving", "heavy things fall faster", "current gets used up", "heat and temperature are the same". Each has a lesson that confronts it with a `predict` step.

## Accuracy

- **Check every number** in every step, every scene label and every practice answer. Recompute them; don't trust memory.
- If a scene shows positions (dots on a line, bars), the numbers in the text must match the picture.
- Definitions must be **correct at higher levels too.** Simplify, but never say something a later lesson must "unteach" (for example, never say "you can't subtract a bigger number from a smaller one").

## Visual vocabulary

The stage is **800 × 450** scene units (16:9); give scene coordinates in that space.

Scenes are described with these entity types so kits stay small and reusable. Flat 2D by default; `iso*` only for 3D topics. If a lesson truly needs something new, use a new name and describe it in the lesson's **Visuals needed** section.

| Entity                                                              | What it draws                                                                     |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `text`                                                              | Free text or a big equation                                                       |
| `panel`                                                             | Worked-calculation card next to the visual (lines of math, one revealed per step) |
| `counter`                                                           | A countable object (dot, coin, apple…) with optional colour/label                 |
| `group`                                                             | A ring around counters (equal groups, sets)                                       |
| `numberLine`                                                        | Number line with ticks, range, optional zoom                                      |
| `dot`                                                               | A point on a line or plane, with label                                            |
| `jump`                                                              | Curved arrow between two positions                                                |
| `interval`                                                          | Shaded segment of a number line, open/closed ends                                 |
| `block`                                                             | Base-10 block: unit, rod (10), flat (100), cube (1000)                            |
| `placeChart`                                                        | Place-value columns (…, thousands, hundreds, tens, ones, tenths, …)               |
| `grid`                                                              | rows × cols cells; cells can be shaded/labelled (arrays, area models, 10 × 10)    |
| `bar`                                                               | Fraction / bar-model strip split into parts, some shaded                          |
| `pie`                                                               | Circle split into equal sectors, some shaded                                      |
| `balance`                                                           | Two-pan scale with items on each side; tilts by weight                            |
| `tile`                                                              | Algebra tile: $1$, $x$, $x^2$ (and negatives)                                     |
| `exprTree`                                                          | Expression tree that collapses node by node                                       |
| `machine`                                                           | Function machine: input → rule → output                                           |
| `table`                                                             | Small table of values                                                             |
| `axes`                                                              | x/y axes with grid, ticks, labels                                                 |
| `plot`                                                              | Graph of a function on axes; can show points, shading under the curve             |
| `point`, `segment`, `line`, `ray`                                   | Geometry primitives                                                               |
| `angle`                                                             | Angle arc with measure label                                                      |
| `polygon`                                                           | Triangle, quadrilateral, any polygon; side/angle labels                           |
| `circle`, `arc`, `sector`                                           | Circle parts                                                                      |
| `protractor`                                                        | Protractor overlay                                                                |
| `vector`                                                            | Arrow with components                                                             |
| `matrixGrid`                                                        | Grid of lines transformed by a 2×2 matrix                                         |
| `tree`                                                              | Branching tree (factor tree, probability tree, expression tree)                   |
| `venn`                                                              | 2 or 3 overlapping sets with items                                                |
| `chart`                                                             | Bar chart, pie chart, histogram, box plot, scatter plot                           |
| `isoCube`, `isoPrism`, `isoCylinder`, `isoCone`, `isoSphere`, `net` | Isometric 3D solids and their nets                                                |

### Physics entities (kit `physics-2d`, to be built)

| Entity        | What it draws                                                                     |
| ------------- | --------------------------------------------------------------------------------- |
| `body`        | A physical object: ball, box, car, person, planet; with mass label and velocity   |
| `force`       | A force arrow attached to a body, with label ($F$, $W$, $N$, $f$) and size        |
| `trail`       | Strobe-style trail of past positions (motion diagrams)                            |
| `spring`      | A coil that stretches/compresses between two points                               |
| `surface`     | Ground, slope or table, optionally rough (friction hatching)                      |
| `pulley`      | Pulley wheel with rope                                                            |
| `wave`        | Transverse or longitudinal wave, animated by phase                                |
| `ray`         | Light ray with arrowheads; reflects/refracts at boundaries                        |
| `mirror`      | Plane, concave or convex mirror                                                   |
| `lens`        | Converging or diverging lens with focal points                                    |
| `circuit`     | Circuit symbols on a grid: cell, bulb, resistor, switch, ammeter, voltmeter, wire |
| `fieldLines`  | Field lines around charges, magnets or masses                                     |
| `thermometer` | Thermometer with a liquid column                                                  |
| `particles`   | A box of moving particles (solid / liquid / gas, temperature)                     |

Until `physics-2d` exists, lessons draw these from math-2d pieces (`counter`, `vector`, `segment`, `polygon`, `plot`).

## Interaction vocabulary

Default is passive step-through. A step may add **one** interaction:

| Interaction | What the learner does                                                           |
| ----------- | ------------------------------------------------------------------------------- |
| `predict`   | Picks an answer (2–4 choices) before the reveal; wrong answers get a short hint |
| `slider`    | Drags a slider bound to one value; the scene and metrics update live            |
| `drag`      | Drags a point or object (optionally along a path/grid)                          |
| `toggle`    | Switches between 2–4 cases (e.g. intersecting / parallel / same line)           |
| `tap`       | Taps items in the scene (e.g. cross out multiples in the sieve)                 |
| `input`     | Types a number answer; checked with a tolerance                                 |
