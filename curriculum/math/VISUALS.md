# Visuals and interactions build list

What the 153 storyboards ask the engine to draw and let learners do. Counts come from `node scripts/curriculum-inventory.mjs`, which reads each lesson's **Visuals needed** section and every **Interaction** line, so re-run it after editing lessons. Counts are lessons, not uses.

## Interactions

Every lesson uses at least one. This settles the open "interaction types" decision: the content needs these six.

| Interaction | Lessons | Notes                                                                        |
| ----------- | ------: | ---------------------------------------------------------------------------- |
| `predict`   |     153 | Multiple choice before the reveal, with a hint per wrong answer. Build first |
| `slider`    |      81 | One value bound to the scene and HUD; live re-render                         |
| `toggle`    |      45 | Switch between 2–4 cases                                                     |
| `drag`      |      39 | A point or object, optionally constrained to a path, grid or region          |
| `input`     |      19 | Type a number; check with a tolerance                                        |
| `tap`       |       6 | Select scene items (sieve, cells)                                            |

## Entities, grouped into kits

Each kit is a package under `packages/kits/`, composed in `packages/content/src/registry.ts`. ✅ = exists today.

### `math-2d`: numbers, counting and arithmetic (Modules 00–03, used everywhere)

| Entity               | Lessons | Notes                                                                           |
| -------------------- | ------: | ------------------------------------------------------------------------------- |
| `panel`              |     112 | Worked-calculation card; lines revealed step by step (KaTeX)                    |
| `table`              |      64 | Small value table; cells fill in                                                |
| `counter`            |      46 | Countable object; can fill a tank (calculus)                                    |
| `numberLine` ✅      |      42 | Needs: vertical orientation, zoom, `mirrorAt`, themed looks (thermometer, lift) |
| `grid`               |      38 | Arrays, area models, 10 × 10; shading, remainder cell, re-shape                 |
| `text` ✅            |      26 |                                                                                 |
| `bar`                |      22 | Fraction / bar model; unequal parts; re-cut and merge                           |
| `group`              |      19 | Ring around counters; slides independently                                      |
| `machine`            |      15 | Function machine; runs in reverse                                               |
| `dot` ✅, `jump` ✅  |      12 |                                                                                 |
| `chart`              |      11 | Bar, pie, histogram (variable width), box plot, scatter, dot plot               |
| `placeChart`         |      10 | Place-value columns incl. decimals                                              |
| `block`              |       8 | Base-10 blocks; snap 10 → next size, unbundle                                   |
| `interval`           |       8 | Shaded number-line segment, open/closed ends                                    |
| `tree`               |       7 | Factor / probability tree                                                       |
| `balance`            |       6 | Two-pan scale that tilts                                                        |
| `pie`                |       5 | Equal sectors, shaded                                                           |
| `box`                |       5 | Mystery box (variable) that opens                                               |
| `tile`               |       4 | Algebra tiles $1$, $x$, $x^2$ and negatives                                     |
| `tally`              |       4 | Tally marks in fives                                                            |
| `nestedSets`, `venn` |   5 + 3 | Number systems; overlapping sets                                                |
| `logScale`           |       5 | Exponent line aligned with powers; slide-rule mode                              |
| `exprTree`           |       2 | Expression tree collapse (order of operations)                                  |

### `geometry-2d`: shapes, graphs, trig, vectors (Modules 04–11)

| Entity                            |   Lessons | Notes                                                  |
| --------------------------------- | --------: | ------------------------------------------------------ |
| `polygon`                         |        36 | Labels; cut corners; fold; ghost copies                |
| `axes`                            |        32 | Grid, ticks, deep zoom                                 |
| `segment`, `line`, `ray`, `point` | 22–7 each | Geometry primitives; draggable points                  |
| `plot`                            |        20 | Function curve; shading; Riemann rectangles (n → 1000) |
| `angle`                           |        18 | Arc + measure                                          |
| `circle`, `arc`, `sector`         |  11, 3, 2 | Arc that bends from a radius (radians)                 |
| `vector`                          |         6 | Arrow with components                                  |
| `mapping`                         |         6 | Function ovals with arrows (domain/range)              |
| `ruler`, `protractor`, `compass`  |   5, 1, 1 | Measuring tools                                        |
| `region`                          |         2 | Inequality half-plane                                  |
| `matrix`, `matrixGrid`            |     2 + 2 | Bracketed matrix; transformed grid                     |
| `slopeField`, `particle`          |     1 + 1 | Differential equations                                 |
| `stringLoop`, `track`             |     1 + 2 | Ellipse/hyperbola drawing; moving car                  |

### `iso-3d`: isometric solids (only for 3D topics)

`isoCube` (5), `isoPrism`, `isoCylinder`, `isoCone`, `isoSphere` (2–3 each, with a `fill` prop and pour animation), `net` (3; fold 0 → 1), `coneSlice` (3; tilting cutting plane), `isoAxes`, `isoVector`, `isoPolygon`, `handRule` (3D vectors).

### One-off visuals (build when their lesson is built)

`gear` (HCF/LCM, chain rule), `fulcrum` (mean as balance point), `galton` (normal distribution), `slot`, `podium`, `card` (permutations), `pathLattice` (Pascal), `projection` (dot product), `orientationArrow` (determinant sign), `overlapSquares` (√2 is irrational), `tileRow` (GP sum), `swatch` (ratios), `clock` (time).

## Platform work the storyboards need

1. **Schema:** add `predict` (question, choices, answer, hints) and `interact` (`slider`/`toggle`/`drag`/`tap`/`input` with bindings) to a step, following the draft in designedformath.md §9.
2. **Math typesetting:** KaTeX for `$…$` in step bodies, callouts and panels.
3. **Scene expressions:** scenes whose values depend on a slider, e.g. `{a*b}`, re-rendered live without a step change.
4. **Ghost copies and morphs:** duplicate an entity as a see-through copy that slides, turns or flips (geometry proofs).

## Suggested build order

1. **Phase A (Modules 00–02):** `predict`, `slider`, `toggle`, KaTeX, `panel`, `table`, `counter`, `group`, `grid`, `bar`, `block`, `placeChart`, `interval`, `balance`, `machine`, `pie`, `tally`, `tree`. This makes the first 43 lessons buildable.
2. **Phase B (Modules 03–05, 07):** `axes`, `plot`, `point`/`segment`/`line`, `box`, `tile`, `exprTree`, `logScale`, `nestedSets`, `mapping`, `region`, `drag`, `input`.
3. **Phase C (Modules 06, 08):** `polygon`, `angle`, `circle`/`arc`/`sector`, measuring tools, ghost copies, `iso-3d` kit.
4. **Phase D (Modules 09–11):** vectors, matrices, `chart` kinds, `venn`, one-off visuals.
