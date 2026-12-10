# Curriculum: Designed for Math

The full course map: every module and lesson, in order, with prerequisites. Each lesson has its own storyboard file at `curriculum/<module>/<NN-lesson-id>.md`, written to [\_TEMPLATE.md](_TEMPLATE.md) and the [style guide](STYLE.md).

**Who it is for:** anyone, mainly ages 10+, who did not understand math in class. Nobody is assumed to remember anything. Every idea is built from something simpler, shown as a picture first, and named only after it is understood.

**How the storyboards become lessons:** each storyboard step maps 1:1 to a step in `packages/content` (`short`, `chapter`, `title`, `body`, `callout`, `changes`, `metrics`, `scene`). The scene descriptions use the shared visual vocabulary in [STYLE.md](STYLE.md#visual-vocabulary), which drives what the kits must draw.

## What changed from the original topic list

The original list (10 modules, 80 topics) is kept in full. Changes:

1. **Added Module 00, Counting & the Four Operations.** The original list starts at place value. A learner who never understood addition, "=" or division cannot start there.
2. **Added missing basics inside modules** (marked ➕ below), for example: column addition with carrying, fraction of a quantity, comparing fractions, decimal operations, converting fractions/decimals/percentages, unitary method, substitution, expanding brackets, changing the subject of a formula, units of measurement, circles and π, reading graphs, probability basics, sets and Venn diagrams, mean/median/mode on their own.
3. **Split large topics** so each lesson stays around 8 minutes and changes one idea at a time. For example "Factors, Multiples, HCF & LCM" became two lessons; "Unit Circle & Trig Waves" became two.
4. **Moved "Bounds"** from Module 01 to Module 02 (as significant figures and bounds), because bounds need decimals.
5. **Added after the first draft:** `exponential-and-log-graphs` (05-09) so logarithms lead somewhere; split `circle-theorems` (angles / chords and tangents) and `surface-area-and-volume` (two lessons) because they were too dense; put `factors-and-multiples` before `prime-and-composite` because primes are defined by their factors.
6. **Split Module 10** into **10 Calculus** and **11 Statistics & Probability**. Together they had 12 large topics plus missing basics.

**Three layers:** the modules are grouped into **Beginner** (00–03), **Intermediate** (04–08) and **Advanced** (09–11). Each layer opens with a **hook**, a 3-minute playable puzzle that shows what the layer teaches. Every lesson's `level` is its module's layer. See [hooks/README.md](hooks/README.md).

Module order is the suggested order. The real order is the prerequisite graph (`requires`), which can point across modules. For example, Module 05 graphs need the Cartesian plane (07-01), and linear programming (04) needs equations of lines (07).

Legend: ➕ added basic · ✂ split from an original topic · ↪ moved

---

## 00 · Counting & the Four Operations ➕ (`00-counting-and-operations`)

| #   | id                                    | Lesson                                  | Requires                                                                             |
| --- | ------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------ |
| 01  | `what-is-a-number`                    | What is a number? Counting and zero     | —                                                                                    |
| 02  | `comparing-numbers`                   | Bigger, smaller, equal: <, >, =         | what-is-a-number                                                                     |
| 03  | `addition-as-combining`               | Addition: putting together              | what-is-a-number                                                                     |
| 04  | `subtraction-as-taking-away`          | Subtraction: taking away and difference | addition-as-combining                                                                |
| 05  | `the-equals-sign`                     | What "=" really means (a balance)       | addition-as-combining, subtraction-as-taking-away                                    |
| 06  | `multiplication-as-repeated-addition` | Multiplication: equal groups and arrays | addition-as-combining                                                                |
| 07  | `division-as-sharing`                 | Division: sharing, grouping, remainders | multiplication-as-repeated-addition, subtraction-as-taking-away                      |
| 08  | `properties-of-operations`            | Order, grouping and splitting rules     | multiplication-as-repeated-addition, subtraction-as-taking-away, division-as-sharing |
| 09  | `even-and-odd`                        | Even and odd numbers                    | division-as-sharing                                                                  |

## 01 · Number Sense & Arithmetic Foundations (`01-number-sense`)

| #   | id                                     | Lesson                                     | Requires                                                                                  |
| --- | -------------------------------------- | ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| 01  | `place-value`                          | Base-10 and place value (incl. lakh/crore) | what-is-a-number, addition-as-combining                                                   |
| 02  | `column-addition-and-subtraction` ➕   | Carrying and borrowing with blocks         | place-value, subtraction-as-taking-away                                                   |
| 03  | `the-number-line`                      | The number line                            | comparing-numbers, addition-as-combining                                                  |
| 04  | `negative-numbers`                     | Below zero: negative numbers               | the-number-line                                                                           |
| 05  | `adding-and-subtracting-integers`      | Walking left and right with integers       | negative-numbers                                                                          |
| 06  | `multiplying-and-dividing-integers` ➕ | Why − × − = +                              | adding-and-subtracting-integers, multiplication-as-repeated-addition, division-as-sharing |
| 07  | `visual-multiplication`                | Multiplication with area grids             | place-value, properties-of-operations                                                     |
| 08  | `visual-division`                      | Long division as grouping                  | visual-multiplication, division-as-sharing                                                |
| 09  | `order-of-operations`                  | BODMAS / PEMDAS as an expression tree      | visual-multiplication, adding-and-subtracting-integers, division-as-sharing, exponents    |
| 10  | `divisibility-rules` ➕                | Divisibility rules (2, 3, 4, 5, 6, 9, 10)  | division-as-sharing, place-value                                                          |
| 11  | `factors-and-multiples` ✂              | Factors and multiples                      | division-as-sharing                                                                       |
| 12  | `prime-and-composite`                  | Primes and the Sieve of Eratosthenes       | divisibility-rules, factors-and-multiples                                                 |
| 13  | `prime-factorisation` ➕               | Factor trees                               | prime-and-composite, factors-and-multiples                                                |
| 14  | `hcf-and-lcm` ✂                        | HCF and LCM: Venn diagrams and gears       | prime-factorisation                                                                       |
| 15  | `rounding-and-estimation`              | Rounding whole numbers and estimating      | place-value, the-number-line                                                              |

## 02 · Fractions, Decimals, Ratios & Percentages (`02-fractions-ratios-percentages`)

| #   | id                                  | Lesson                                        | Requires                                                                           |
| --- | ----------------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------------- |
| 01  | `fractions-as-parts`                | Fractions as parts of a whole                 | division-as-sharing, the-number-line                                               |
| 02  | `fraction-of-a-quantity` ➕         | Finding ¾ of 20                               | fractions-as-parts                                                                 |
| 03  | `equivalent-fractions`              | Equivalent fractions and simplifying          | fractions-as-parts, hcf-and-lcm                                                    |
| 04  | `comparing-fractions` ➕            | Which fraction is bigger?                     | equivalent-fractions                                                               |
| 05  | `mixed-numbers` ➕                  | Mixed numbers and improper fractions          | fractions-as-parts                                                                 |
| 06  | `adding-subtracting-fractions`      | Adding and subtracting fractions              | equivalent-fractions, hcf-and-lcm                                                  |
| 07  | `multiplying-fractions`             | Multiplying fractions (area model)            | fraction-of-a-quantity, visual-multiplication, equivalent-fractions, mixed-numbers |
| 08  | `dividing-fractions`                | Dividing fractions: why we flip               | multiplying-fractions                                                              |
| 09  | `decimals-and-place-value`          | Decimals: zooming into place value            | place-value, fractions-as-parts                                                    |
| 10  | `decimal-operations` ➕             | Adding, multiplying and dividing decimals     | decimals-and-place-value                                                           |
| 11  | `fractions-decimals-percentages` ➕ | Converting fractions, decimals, percentages   | decimals-and-place-value, equivalent-fractions                                     |
| 12  | `significant-figures-and-bounds` ↪  | Decimal places, significant figures, bounds   | decimal-operations, rounding-and-estimation                                        |
| 13  | `percentages`                       | Percentages on a 10 × 10 grid                 | fractions-decimals-percentages, decimal-operations                                 |
| 14  | `percentage-change` ✂               | Discounts, profit & loss, % increase/decrease | percentages                                                                        |
| 15  | `ratios`                            | Ratios: mixing paint                          | equivalent-fractions                                                               |
| 16  | `proportion-and-unitary-method` ➕  | Proportion and the unitary method             | ratios                                                                             |
| 17  | `rates-and-speed` ➕                | Rates: speed = distance ÷ time                | proportion-and-unitary-method, decimal-operations                                  |
| 18  | `direct-and-inverse-variation`      | Direct and inverse variation                  | proportion-and-unitary-method, the-cartesian-plane                                 |
| 19  | `simple-and-compound-interest`      | Simple vs compound interest                   | percentage-change, exponents                                                       |

## 03 · Powers, Roots & Logarithms (`03-powers-roots-logs`)

| #   | id                             | Lesson                                       | Requires                                                              |
| --- | ------------------------------ | -------------------------------------------- | --------------------------------------------------------------------- |
| 01  | `exponents`                    | Powers: repeated multiplication              | multiplication-as-repeated-addition                                   |
| 02  | `laws-of-exponents`            | Laws of powers, zero and negative exponents  | exponents, dividing-fractions, adding-and-subtracting-integers        |
| 03  | `squares-cubes-and-roots`      | Squares, cubes and roots                     | exponents                                                             |
| 04  | `fractional-exponents` ➕      | Roots as powers: $a^{1/n}$                   | laws-of-exponents, squares-cubes-and-roots                            |
| 05  | `scientific-notation`          | Standard form: from atoms to galaxies        | laws-of-exponents, decimals-and-place-value                           |
| 06  | `irrational-numbers-and-surds` | √2 on the number line; surds                 | squares-cubes-and-roots, pythagoras-theorem, decimals-and-place-value |
| 07  | `number-systems` ➕            | Natural, integer, rational, irrational, real | irrational-numbers-and-surds, negative-numbers, visual-division       |
| 08  | `logarithms`                   | Logarithms: undoing powers                   | laws-of-exponents                                                     |
| 09  | `laws-of-logarithms` ✂         | Laws of logarithms                           | logarithms                                                            |

## 04 · Algebra & Equations (`04-algebra`)

| #   | id                                   | Lesson                                     | Requires                                                                                           |
| --- | ------------------------------------ | ------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| 01  | `variables-and-expressions`          | Mystery boxes: variables and expressions   | the-equals-sign, properties-of-operations                                                          |
| 02  | `substitution` ➕                    | Substituting values                        | variables-and-expressions, order-of-operations                                                     |
| 03  | `simplifying-expressions` ➕         | Like terms                                 | variables-and-expressions                                                                          |
| 04  | `expanding-brackets` ➕              | Expanding brackets with area               | simplifying-expressions, multiplying-and-dividing-integers, exponents                              |
| 05  | `forming-equations` ➕               | Turning words into equations               | variables-and-expressions                                                                          |
| 06  | `solving-linear-equations`           | Balancing linear equations                 | the-equals-sign, simplifying-expressions                                                           |
| 07  | `rearranging-formulae` ➕            | Changing the subject of a formula          | solving-linear-equations                                                                           |
| 08  | `algebraic-identities`               | $(a+b)^2$ and $a^2-b^2$ as areas           | expanding-brackets                                                                                 |
| 09  | `factorisation`                      | Factorising with algebra tiles             | algebraic-identities                                                                               |
| 10  | `linear-inequalities`                | Inequalities on a line and in the plane    | solving-linear-equations, equation-of-a-line                                                       |
| 11  | `simultaneous-equations`             | Two equations, two lines                   | solving-linear-equations, equation-of-a-line                                                       |
| 12  | `solving-quadratics-by-factoring` ➕ | Quadratics: the zero-product idea          | factorisation                                                                                      |
| 13  | `completing-the-square`              | Completing a real square                   | solving-quadratics-by-factoring, algebraic-identities, squares-cubes-and-roots, fractions-as-parts |
| 14  | `quadratic-formula`                  | Quadratic formula and the discriminant     | completing-the-square, decimals-and-place-value                                                    |
| 15  | `polynomials`                        | Polynomials; remainder and factor theorems | quadratic-formula                                                                                  |
| 16  | `linear-programming`                 | Linear programming: best corner wins       | linear-inequalities, simultaneous-equations                                                        |

## 05 · Functions & Graphs (`05-functions-and-graphs`)

| #   | id                                | Lesson                                     | Requires                                                                   |
| --- | --------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------- |
| 01  | `what-is-a-function`              | Function machines                          | substitution                                                               |
| 02  | `domain-and-range`                | Domain, codomain and range                 | what-is-a-function, the-cartesian-plane                                    |
| 03  | `plotting-graphs` ➕              | From table to graph                        | what-is-a-function, the-cartesian-plane, multiplying-and-dividing-integers |
| 04  | `linear-and-quadratic-graphs` ✂   | Straight lines and parabolas               | plotting-graphs, slope                                                     |
| 05  | `other-graph-shapes` ✂            | Cubic, reciprocal, modulus and step graphs | linear-and-quadratic-graphs                                                |
| 06  | `graph-transformations`           | Shifting, stretching, reflecting           | other-graph-shapes                                                         |
| 07  | `composite-and-inverse-functions` | Composite and inverse functions            | what-is-a-function, graph-transformations                                  |
| 08  | `distance-time-graphs`            | Distance-time and speed-time graphs        | rates-and-speed, slope                                                     |
| 09  | `exponential-and-log-graphs` ➕   | Exponential growth and log graphs          | other-graph-shapes, laws-of-logarithms, composite-and-inverse-functions    |

## 06 · Geometry & Measurement (`06-geometry-and-measurement`)

| #   | id                             | Lesson                                                   | Requires                                                             |
| --- | ------------------------------ | -------------------------------------------------------- | -------------------------------------------------------------------- |
| 01  | `points-lines-and-angles`      | Points, lines, rays and measuring angles                 | what-is-a-number                                                     |
| 02  | `angle-relationships` ✂        | Complementary, supplementary, vertical angles            | points-lines-and-angles                                              |
| 03  | `parallel-lines`               | Parallel lines and transversals                          | angle-relationships                                                  |
| 04  | `triangles` ➕                 | Triangles: types and the 180° rule                       | parallel-lines                                                       |
| 05  | `congruent-triangles` ✂        | Congruence: SSS, SAS, ASA, RHS                           | triangles                                                            |
| 06  | `similar-triangles` ✂          | Similarity and Thales' theorem                           | triangles, ratios, congruent-triangles                               |
| 07  | `pythagoras-theorem`           | Pythagoras: a rearrangement proof                        | triangles, squares-cubes-and-roots                                   |
| 08  | `quadrilaterals-and-polygons`  | Quadrilateral family; polygon angle sums                 | triangles                                                            |
| 09  | `symmetry-and-transformations` | Symmetry, translation, rotation, reflection, enlargement | points-lines-and-angles                                              |
| 10  | `units-of-measurement` ➕      | Length, mass, capacity; converting units                 | decimals-and-place-value                                             |
| 11  | `perimeter-and-area`           | Perimeter and area: cut and rearrange                    | units-of-measurement, visual-multiplication, points-lines-and-angles |
| 12  | `circles-and-pi` ➕            | Radius, diameter, circumference and π                    | perimeter-and-area, decimal-operations                               |
| 13  | `area-of-a-circle`             | Unrolling a circle; sectors                              | circles-and-pi, exponents                                            |
| 14  | `circle-theorems` ✂            | Circle theorems: angles                                  | circles-and-pi, triangles                                            |
| 15  | `chords-and-tangents` ✂        | Circle theorems: chords and tangents                     | circle-theorems, congruent-triangles                                 |
| 16  | `3d-shapes-and-nets`           | 3D shapes and their nets                                 | perimeter-and-area                                                   |
| 17  | `surface-area` ✂               | Surface area: unfold and add                             | 3d-shapes-and-nets, area-of-a-circle, pythagoras-theorem             |
| 18  | `volume` ✂                     | Volume: stacking layers; cones and spheres               | surface-area                                                         |

## 07 · Coordinate Geometry & Conic Sections (`07-coordinate-geometry`)

| #   | id                                 | Lesson                                 | Requires                                               |
| --- | ---------------------------------- | -------------------------------------- | ------------------------------------------------------ |
| 01  | `the-cartesian-plane`              | The Cartesian plane                    | negative-numbers                                       |
| 02  | `midpoint`                         | Midpoints                              | the-cartesian-plane, fractions-as-parts                |
| 03  | `distance-formula`                 | Distance between two points            | the-cartesian-plane, pythagoras-theorem                |
| 04  | `section-formula`                  | Dividing a segment in a ratio          | midpoint, ratios, simplifying-expressions              |
| 05  | `slope`                            | Slope: rise over run                   | the-cartesian-plane, rates-and-speed                   |
| 06  | `equation-of-a-line`               | $y = mx + c$                           | slope, substitution                                    |
| 07  | `parallel-and-perpendicular-lines` | Parallel and perpendicular lines       | equation-of-a-line                                     |
| 08  | `equation-of-a-circle` ➕          | The equation of a circle               | distance-formula, circles-and-pi                       |
| 09  | `conic-sections`                   | Slicing a cone                         | equation-of-a-circle, 3d-shapes-and-nets               |
| 10  | `parabola-focus-directrix` ✂       | The parabola: focus and directrix      | conic-sections, distance-formula, algebraic-identities |
| 11  | `ellipse-and-hyperbola` ✂          | Ellipse and hyperbola: pins and string | parabola-focus-directrix                               |

## 08 · Trigonometry (`08-trigonometry`)

| #   | id                       | Lesson                                        | Requires                                     |
| --- | ------------------------ | --------------------------------------------- | -------------------------------------------- |
| 01  | `trig-ratios`            | sin, cos, tan: ratios that depend on angle    | similar-triangles, pythagoras-theorem        |
| 02  | `special-angles` ➕      | Exact values at 30°, 45°, 60°                 | trig-ratios, irrational-numbers-and-surds    |
| 03  | `heights-and-distances`  | Angles of elevation and depression            | trig-ratios                                  |
| 04  | `bearings` ✂             | Compass bearings                              | heights-and-distances, angle-relationships   |
| 05  | `radians`                | Radian measure                                | circles-and-pi                               |
| 06  | `the-unit-circle` ✂      | The unit circle                               | trig-ratios, radians, the-cartesian-plane    |
| 07  | `trig-graphs` ✂          | Unrolling the circle into waves               | the-unit-circle, graph-transformations       |
| 08  | `trig-identities`        | $\sin^2\theta + \cos^2\theta = 1$ and friends | the-unit-circle, expanding-brackets          |
| 09  | `sine-and-cosine-rules`  | Sine rule, cosine rule, area ½ab sin C        | trig-ratios, the-unit-circle                 |
| 10  | `inverse-trig-functions` | Inverse trig functions                        | trig-graphs, composite-and-inverse-functions |

## 09 · Sequences, Counting, Complex Numbers, Vectors & Matrices (`09-sequences-vectors-matrices`)

| #   | id                               | Lesson                                     | Requires                                                    |
| --- | -------------------------------- | ------------------------------------------ | ----------------------------------------------------------- |
| 01  | `sequences-and-patterns` ➕      | Sequences and the nth term                 | substitution                                                |
| 02  | `arithmetic-progressions`        | Arithmetic progressions: staircases        | sequences-and-patterns, solving-linear-equations            |
| 03  | `geometric-progressions`         | Geometric progressions                     | sequences-and-patterns, exponents, solving-linear-equations |
| 04  | `infinite-geometric-series`      | Folding a square: ½ + ¼ + ⅛ + … = 1        | geometric-progressions                                      |
| 05  | `counting-principle` ➕          | The counting principle and factorials      | multiplication-as-repeated-addition                         |
| 06  | `permutations` ✂                 | Permutations: order matters                | counting-principle                                          |
| 07  | `combinations` ✂                 | Combinations: order doesn't matter         | permutations                                                |
| 08  | `binomial-theorem`               | Pascal's triangle and the binomial theorem | combinations, expanding-brackets, exponents                 |
| 09  | `complex-numbers`                | Complex numbers and the Argand plane       | number-systems, the-cartesian-plane                         |
| 10  | `complex-multiplication` ✂       | Multiplying by $i$ is a 90° turn           | complex-numbers, the-unit-circle, expanding-brackets        |
| 11  | `vectors`                        | Vectors: tip to tail                       | the-cartesian-plane, pythagoras-theorem                     |
| 12  | `dot-product` ✂                  | The dot product as projection              | vectors, trig-ratios                                        |
| 13  | `cross-product-and-3d-vectors` ✂ | 3D vectors and the cross product           | dot-product                                                 |
| 14  | `matrices` ➕                    | Matrices: adding and multiplying           | vectors                                                     |
| 15  | `matrices-as-transformations`    | A 2×2 matrix moves the whole grid          | matrices, symmetry-and-transformations                      |
| 16  | `determinants`                   | The determinant is an area scale factor    | matrices-as-transformations, expanding-brackets             |
| 17  | `lines-and-planes-in-3d`         | Lines and planes in 3D                     | cross-product-and-3d-vectors, solving-linear-equations      |

## 10 · Calculus (`10-calculus`)

| #   | id                                | Lesson                                 | Requires                                    |
| --- | --------------------------------- | -------------------------------------- | ------------------------------------------- |
| 01  | `limits-and-continuity`           | Limits: zooming in on a hole           | other-graph-shapes, factorisation           |
| 02  | `derivative-as-slope`             | From secant to tangent                 | limits-and-continuity, slope                |
| 03  | `power-rule` ➕                   | The power rule and basic rules         | derivative-as-slope, laws-of-exponents      |
| 04  | `product-quotient-chain-rules`    | Product, quotient and chain rules      | power-rule, composite-and-inverse-functions |
| 05  | `maxima-and-minima`               | Peaks, valleys and optimisation        | power-rule                                  |
| 06  | `integrals-and-riemann-sums`      | Area under a curve with rectangles     | limits-and-continuity, perimeter-and-area   |
| 07  | `fundamental-theorem-of-calculus` | Rate of change ↔ accumulated area      | integrals-and-riemann-sums, power-rule      |
| 08  | `slope-fields`                    | Differential equations as slope fields | fundamental-theorem-of-calculus             |

## 11 · Statistics & Probability (`11-statistics-and-probability`)

| #   | id                                  | Lesson                                       | Requires                                              |
| --- | ----------------------------------- | -------------------------------------------- | ----------------------------------------------------- |
| 01  | `data-and-charts` ➕                | Data, tally tables, bar and pie charts       | fractions-decimals-percentages                        |
| 02  | `mean-median-mode` ✂                | Averages: balance point, middle, most common | data-and-charts                                       |
| 03  | `spread-and-box-plots` ✂            | Range, quartiles, IQR and box plots          | mean-median-mode                                      |
| 04  | `standard-deviation` ➕             | Standard deviation                           | spread-and-box-plots, squares-cubes-and-roots         |
| 05  | `histograms` ✂                      | Histograms and grouped data                  | data-and-charts                                       |
| 06  | `scatter-plots-and-correlation` ✂   | Scatter plots, correlation, best-fit lines   | equation-of-a-line, mean-median-mode                  |
| 07  | `probability-basics` ➕             | Probability from 0 to 1                      | fractions-decimals-percentages                        |
| 08  | `sets-and-venn-diagrams` ➕         | Sets and Venn diagrams                       | probability-basics                                    |
| 09  | `probability-trees`                 | Probability trees and sample spaces          | sets-and-venn-diagrams, multiplying-fractions         |
| 10  | `conditional-probability-and-bayes` | Conditional probability and Bayes' theorem   | probability-trees                                     |
| 11  | `binomial-distribution` ✂           | The binomial distribution                    | probability-trees, combinations, exponents            |
| 12  | `normal-distribution` ✂             | The Galton board and the bell curve          | binomial-distribution, standard-deviation, histograms |

---

**Totals:** 12 modules, 153 lessons (80 original topics, some split, plus added basics).
