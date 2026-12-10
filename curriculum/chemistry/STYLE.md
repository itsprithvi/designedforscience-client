# Storyboard style guide

Every lesson storyboard follows these rules. They exist because the learner is someone chemistry class already failed: told formulas to memorise before seeing what they describe.

## Voice and language

- **Plain English, short sentences** (aim ≤ 20 words). Write for a 10–12-year-old reader without sounding childish. Adults use this too.
- **Define every word the first time it appears,** in the same sentence. Never use a term from a later lesson.
- **Concrete → picture → words → symbols.** Show objects first, then the picture, then name it, and only then write the notation.
- **Never say** "obviously", "simply", "just", "clearly", "trivial", "easy". If it were obvious, the learner would not be here.
- **Never ask the learner to memorise a rule.** Every rule gets a "why" step (chapter `derive` or `prove`) that shows it must be true.
- **Address the learner as "you".** Warm, calm, encouraging. No jokes that depend on culture or wordplay, because every lesson will be translated into 20+ languages.
- **Examples:** small, friendly numbers first (2, 3, 5, 10), harder ones later. Mix global and Indian contexts (₹ and $, cricket and football, rotis and pizzas, km and m). Use **metric units**.
- **Notation:** inline math in `$…$` (KaTeX). Use a true minus `−` in learner text. Mention both names where countries differ (standard form/scientific notation, aluminium/aluminum, sulfur/sulphur, caesium/cesium, aluminium/aluminum).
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

## Chemistry rules

- **Particles first.** Every idea starts as something the learner can see happen (a crystal dissolving, a gas jar turning brown, a nail rusting), then is shown as moving particles, then named, and only then written as a formula or equation.
- **Write chemistry with mhchem.** Formulas and equations go in `$\ce{…}$`: `$\ce{H2O}$`, `$\ce{2H2 + O2 -> 2H2O}$`, `$\ce{Na+}$`, `$\ce{SO4^2-}$`, `$\ce{CuSO4.5H2O}$`, `$\ce{N2 + 3H2 <=> 2NH3}$`, state symbols `$\ce{NaCl(aq)}$`. Units with numbers can use `$\pu{24 dm3 mol-1}$` or plain text ("24 dm³/mol").
- **Every equation balances,** atoms and charges, every time it is shown. Check it.
- **SI units with every number** ("0.1 mol/dm³", "2.5 g", "−286 kJ/mol"). Say both names where countries differ (mol/dm³ and mol/L, M; dm³ and litre).
- **Standard values:** $N_A = 6.02 \times 10^{23}$ per mole; molar gas volume 24 dm³/mol at room temperature and pressure (RTP, 20–25 °C, 1 atm) and 22.4 dm³/mol at STP (0 °C, 1 atm), always saying which; $R = 8.31$ J/(mol K); relative atomic masses from the kit's periodic table (Cl = 35.5, Cu = 63.5). Grep earlier lessons and keep the same value and wording.
- **Name the model.** Say when a picture is a model ("we draw atoms as balls; real atoms have no edge") and when a later lesson will refine it (shells → orbitals), without saying anything that must be unlearned.
- **Safety:** when a lesson shows a real experiment, say what makes it safe (goggles, small amounts, an adult, a fume cupboard). Never describe how to make anything dangerous.
- **Everyday misconceptions are the enemy:** "dissolving is melting", "mass is lost when something burns", "bonds store energy that is released when they break", "atoms are alive or expand when heated", "a strong acid is a concentrated acid", "covalent means weak". Each has a lesson that confronts it with a `predict` step.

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

### Chemistry entities (kit `chem-2d`, see [CHEM-KIT.md](CHEM-KIT.md))

| Entity          | What it draws                                                                          |
| --------------- | -------------------------------------------------------------------------------------- |
| `atom`          | Bohr atom: nucleus and electron shells (2, 8, 8); ions in brackets; dot-and-cross      |
| `molecule`      | Ball-and-stick, space-filling, structural (letters) or skeletal molecule; bonds tween  |
| `periodicTable` | Full 18-column or 8-column table; colour by block or metal; highlight, trends, gaps    |
| `glass`         | Beaker, conical flask, round flask, test tube, measuring cylinder, burette, gas jar    |
| `burner`        | Bunsen burner, spirit lamp or candle with a flame                                      |
| `particleBox`   | Particles in a box: solid → liquid → gas (`heat` 0–2), diffusion of a second kind      |
| `energyProfile` | Reaction energy profile with Ea and ΔH arrows, catalysed route, a dot riding the curve |
| `orbital`       | s, p and d orbital shapes                                                              |
| `orbitalBoxes`  | Arrows-in-boxes electron configuration (Hund's rule)                                   |
| `spectrum`      | Visible spectrum: emission lines, absorption lines or the continuous rainbow           |
| `phScale`       | pH 0–14 in universal-indicator colours with a pointer and markers                      |

Anything else (a distillation condenser, a balance, an electrolysis cell, a crystal) is built from math-2d pieces (`segment`, `polygon`, `circle`, `rect`, `text`) next to these.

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
