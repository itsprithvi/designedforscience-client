---
id: irrational-numbers-and-surds
module: 03-powers-roots-logs
title: √2 on the number line; surds
summary: The diagonal of a 1-by-1 square is a real length you can draw, yet no fraction can ever name it exactly. Here is the picture proof.
level: beginner
minutes: 10
requires: [squares-cubes-and-roots, pythagoras-theorem, decimals-and-place-value]
curricula:
  [
    CBSE 9,
    CBSE 10,
    ICSE 9,
    IGCSE Extended,
    IB MYP 4,
    Common Core 8.NS.1,
    Common Core 8.NS.2,
    Common Core HSN-RN.B.3
  ]
---

# √2 on the number line; surds

## Why this matters

Draw a square with sides 1 unit long and measure its diagonal. You get a definite length, a real point on the number line. But for 2,000 years people have known something shocking about it: no fraction, however clever, is exactly equal to it. In this lesson you find $\sqrt{2}$, prove it isn't a fraction with a picture, and learn to work with such roots exactly.

## Goals

1. Find the diagonal of a unit square and mark $\sqrt{2}$ on the number line (ticks at step 3)
2. Prove that $\sqrt{2}$ is not a fraction (ticks at step 6)
3. Say what an irrational number is (ticks at step 7)
4. Simplify surds like $\sqrt{12} = 2\sqrt{3}$, and avoid splitting a root across + (ticks at step 9)

## Misconceptions this lesson fixes

- **"$\sqrt{2} = 1.41$" or "$\sqrt{2} = \frac{7}{5}$"** → these are close, but squaring them never gives exactly 2 (step 4).
- **"A number whose decimal goes on forever must be irrational"** → $\frac{1}{3} = 0.333\ldots$ goes on forever but repeats; irrational decimals never repeat (step 7).
- **"$\sqrt{9 + 16} = \sqrt{9} + \sqrt{16}$"** → 5, not 7; a 3-4-5 triangle shows it (step 9).

## Metrics (HUD)

| key     | label    | meaning                         |
| ------- | -------- | ------------------------------- |
| guess   | Fraction | the fraction being tested as √2 |
| squared | Squared  | that fraction times itself      |
| gap     | Off by   | how far the square is from 2    |

## Storyboard

### Step 1 · The question · problem

**Title:** How long is the diagonal of a 1-by-1 square?

**Scene:** `polygon` unit square with sides labelled "1". Its diagonal `segment` drawn in orange, labelled "?" (tone unknown).

**Body:**

Here is a square with sides exactly 1 unit long. Its diagonal runs from one corner to the opposite corner.

The diagonal is a real line you can draw and measure. How long is it, exactly?

**Changes:** `+ unit square` · `+ diagonal labelled ?`

**Metrics:** guess = ? · squared = ? · gap = ?

### Step 2 · Square on the diagonal · explore

**Title:** The diagonal's square has area 2

**Scene:** A tilted square built on the diagonal. The unit square's two triangles (each half of the square) are shaded; the tilted square is shown to be made of 4 such triangles, i.e. area 2. `panel`: "Pythagoras: $d^2 = 1^2 + 1^2 = 2$", "$d = \sqrt{2}$".

**Body:**

Build a square on the diagonal. It is made of 4 triangles, each half of the unit square. So its area is $4 \times \frac{1}{2} = 2$.

Pythagoras says the same: $d^2 = 1^2 + 1^2 = 2$. So the diagonal is the number whose square is 2: <b>$d = \sqrt{2}$</b>.

**Changes:** `+ tilted square on the diagonal made of 4 half-squares` · `+ panel lines`

**Metrics:** guess = ? · squared = 2 · gap = ?

### Step 3 · On the number line · explore

**Title:** Swing the diagonal down onto the line

**Scene:** `numberLine` from 0 to 2 with ticks at tenths. The unit square sits on the line from 0 to 1. An `arc` centred at 0 swings the diagonal down until it lands on the line between 1.4 and 1.5. A `dot` there labelled "$\sqrt{2}$" (tone result).

**Body:**

Stand the square on a number line with one corner at 0. Put a compass point at 0, open it to the diagonal, and swing it down to the line.

It lands on a definite point between 1.4 and 1.5. That point is <b>$\sqrt{2}$</b>. It is a true number, with its own place on the line.

**Changes:** `− tilted square` · `+ number line` · `+ arc swinging the diagonal down` · `+ dot √2`

**Metrics:** guess = ? · squared = 2 · gap = ?

### Step 4 · Try fractions · predict

**Title:** Is $\sqrt{2}$ equal to $\frac{7}{5}$?

**Scene:** `table` of fraction attempts, revealed row by row: "$\frac{7}{5}$: $\frac{49}{25}$, needs $49 = 2 \times 25 = 50$ ✗ (off by 1)", "$\frac{17}{12}$: $\frac{289}{144}$, needs $289 = 2 \times 144 = 288$ ✗ (off by 1)", "$\frac{41}{29}$: $\frac{1681}{841}$, needs $1681 = 1682$ ✗". On the number line, the fractions' `dot`s crowd around √2 without ever landing on it.

**Body:**

If $\sqrt{2}$ were a fraction $\frac{p}{q}$, then $\frac{p}{q} \times \frac{p}{q} = \frac{p \times p}{q \times q} = 2$. The top must be twice the bottom, which means <b>$p \times p = 2 \times q \times q$</b>. Try $\frac{7}{5}$: $7 \times 7 = 49$, but $2 \times 5 \times 5 = 50$. So close!

Try $\frac{17}{12}$: $289$ against $288$. Off by one again. Fractions get closer and closer, but none has hit exactly.

**Changes:** `+ table of near-miss fractions` · `+ fraction dots near √2`

**Metrics:** guess = 17/12 · squared = 289/144 · gap = 1/144

**Interaction:** `predict`: "Is $\frac{7}{5}$ exactly $\sqrt{2}$?" Choices: Yes · No, but close. Correct: No, but close. Hint for Yes: "Square it: $\frac{7}{5} \times \frac{7}{5} = \frac{49}{25}$. Is that exactly 2?"

### Step 5 · Suppose it works · prove

**Title:** Suppose some whole-number square is exactly twice another

**Scene:** A large square of side $p$ (made of tiles, labelled "p × p tiles"), and two equal smaller squares of side $q$ (labelled "q × q tiles each"). `text`: "suppose p × p = 2 × q × q, with p as small as possible".

**Body:**

Let's imagine $\sqrt{2}$ <b>is</b> a fraction $\frac{p}{q}$, with $p$ and $q$ whole numbers. Then $p \times p = 2 \times q \times q$. In tiles: one big square of $p$ by $p$ tiles has exactly as many tiles as two smaller squares of $q$ by $q$ together.

If there were such squares, there would be a <b>smallest</b> such pair. Pick that smallest pair. We'll show this leads to something impossible.

**Changes:** `− number line and table` · `+ one p-square and two q-squares`

**Metrics:** guess = p/q · squared = 2 · gap = 0?

### Step 6 · The squeeze · prove

**Title:** The overlap makes an even smaller pair

**Scene:** The two q-squares slide into the big p-square, one into the bottom-left corner, one into the top-right corner. They overlap in a middle square (dark, double covered, labelled "side 2q − p") and leave two small corner squares uncovered (white, labelled "side p − q" each). An arrow: "dark area = white area". Then the dark square and two white squares slide out and form a new, smaller version of the same picture. A red "✗ smaller than the smallest!" stamp.

**Body:**

Put the two small squares inside the big one, in opposite corners. They overlap in the middle and leave two corners uncovered. Because the two small squares have exactly the big square's number of tiles, the doubly covered middle square must have <b>exactly as many tiles as the two empty corner squares together</b>. The two corners are the same size, and every side is a whole number of tiles.

So the middle square is exactly twice a corner square: a new, smaller pair of the same kind, which is impossible, since we started with the smallest. So no such squares exist, and <b>$\sqrt{2}$ is not a fraction</b>.

**Callout (insight):** This kind of argument is called proof by contradiction: assume something, and show it leads to nonsense.

**Changes:** `~ q-squares placed in opposite corners` · `+ overlap and corner squares` · `+ smaller copy of the picture` · `+ contradiction stamp`

**Metrics:** guess = none · squared = — · gap = never 0

### Step 7 · Irrational numbers · insight

**Title:** Numbers that are not ratios

**Scene:** `numberLine` 0–4 returns. Dots: "$\frac{1}{2}$", "$\frac{3}{4}$", "$2 = \frac{2}{1}$" in blue (rational); "$\sqrt{2} = 1.41421356\ldots$", "$\sqrt{3} = 1.7320508\ldots$", "$\pi = 3.14159265\ldots$" in orange (irrational). Beside the blue dots, "$\frac{1}{3} = 0.333\ldots$" with the repeating 3 underlined.

**Body:**

A number that can be written as a fraction of whole numbers is <b>rational</b> (from "ratio"). A number that can't is <b>irrational</b>. $\sqrt{2}$ is irrational. So are $\sqrt{3}$, $\sqrt{5}$, the square root of every whole number that is not a square number, and $\pi$.

As decimals, irrational numbers <b>never end and never repeat</b>. $\frac{1}{3} = 0.333\ldots$ goes on forever, but it repeats, so it is rational.

**Changes:** `− squares` · `+ number line with rational and irrational dots`

**Metrics:** guess = — · squared = — · gap = —

### Step 8 · Surds · derive

**Title:** Keep the root, and simplify it

**Scene:** `panel`: "$\sqrt{12} = \sqrt{4 \times 3}$". A 2 × 2 `grid` labelled 4 and a strip labelled 3. Check line: "$(\sqrt{4} \times \sqrt{3}) \times (\sqrt{4} \times \sqrt{3}) = (\sqrt4 \times \sqrt4) \times (\sqrt3 \times \sqrt3) = 4 \times 3 = 12$". So "$\sqrt{12} = \sqrt{4} \times \sqrt{3} = 2\sqrt{3}$" (tone result).

**Body:**

A root left in root form, like $\sqrt{2}$ or $\sqrt{3}$, is called a <b>surd</b>. Writing 1.414 rounds it; writing $\sqrt{2}$ keeps it exact.

To simplify $\sqrt{12}$, split off a square number: $12 = 4 \times 3$. Since $\sqrt{4} \times \sqrt{3}$ times itself regroups to $4 \times 3 = 12$, we get $\sqrt{4 \times 3} = \sqrt{4} \times \sqrt{3}$, which is <b>$2\sqrt{3}$</b>.

**Callout (tip):** Look for the biggest square factor: $\sqrt{72} = \sqrt{36 \times 2} = 6\sqrt{2}$.

**Changes:** `− number line` · `+ panel splitting √12` · `+ check by regrouping`

**Metrics:** guess = — · squared = 12 · gap = —

**Interaction:** `input`: "Simplify $\sqrt{50}$ as $a\sqrt{b}$." Accepts $5\sqrt{2}$. Hint: "Which square number goes into 50?"

### Step 9 · Roots don't split over + · insight

**Title:** $\sqrt{9 + 16}$ is not $\sqrt{9} + \sqrt{16}$

**Scene:** A right-angled `polygon` triangle with legs 3 and 4 and hypotenuse 5. `panel`: "$\sqrt{9 + 16} = \sqrt{25} = 5$" (tone result) and, crossed out, "$\sqrt{9} + \sqrt{16} = 3 + 4 = 7$ ✗" (tone warn). The path along the two legs (3 + 4 = 7) is drawn dashed, longer than the hypotenuse (5).

**Body:**

Roots split over ×, but <b>not over +</b>. $\sqrt{9 + 16} = \sqrt{25} = 5$. But $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.

The triangle shows why. Walking along the two short sides is 7. The direct route, the hypotenuse, is only 5.

**Callout (warn):** $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$, but $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$. Add first, then take the root.

**Changes:** `− surd panel` · `+ 3-4-5 triangle` · `+ correct and crossed-out calculations`

**Metrics:** guess = — · squared = 25 · gap = —

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The unit square, its diagonal swung onto the number line at $\sqrt{2}$, and the overlap picture from the proof, small.

**Body:**

- The diagonal of a 1-by-1 square is $\sqrt{2}$, a real point on the number line.
- If $\sqrt{2} = \frac{p}{q}$, a square would be exactly twice another; the overlap picture shows that is impossible.
- Rational: a fraction of whole numbers. Irrational: not a fraction; decimal never ends or repeats.
- A surd keeps a root exact. Simplify by splitting off a square: $\sqrt{12} = 2\sqrt{3}$.
- Roots split over ×, never over +.

**Callout (next):** Next: the whole family of numbers, from counting numbers to the real numbers, and where each fits.

**Changes:** `~ summary view`

**Metrics:** guess = none · squared = 2 · gap = never 0

## Recap

- $\sqrt{2}$ is the diagonal of a unit square and is irrational.
- Rational = can be written $\frac{p}{q}$ with whole numbers ($q \neq 0$); irrational = can't.
- $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$; use it to simplify surds.
- $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.

## Practice

1. Which of these are irrational: $\sqrt{16}$, $\sqrt{15}$, $\frac{3}{4}$, $0.333\ldots$? — **Answer:** only $\sqrt{15}$ — _Why:_ $\sqrt{16} = 4$; $\frac34$ is a fraction; $0.333\ldots = \frac13$; 15 is not a square number.
2. Simplify $\sqrt{18}$. — **Answer:** $3\sqrt{2}$ — _Why:_ $\sqrt{9 \times 2} = \sqrt{9} \times \sqrt{2} = 3\sqrt{2}$.
3. Simplify $\sqrt{75}$. — **Answer:** $5\sqrt{3}$ — _Why:_ $75 = 25 \times 3$, and $\sqrt{25} = 5$.
4. Is $\sqrt{36 + 64}$ equal to $\sqrt{36} + \sqrt{64}$? — **Answer:** no: 10 versus 14 — _Why:_ $\sqrt{100} = 10$, while $6 + 8 = 14$.
5. A square park has sides of 10 m. A path runs along its diagonal. Write the path's exact length as a simplified surd. — **Answer:** $10\sqrt{2}$ m (about 14.1 m) — _Why:_ $d^2 = 10^2 + 10^2 = 200$, and $\sqrt{200} = \sqrt{100 \times 2} = 10\sqrt{2}$.

## Visuals needed

- `polygon`: unit square with diagonal; tilted square on the diagonal made of 4 half-square triangles; 3-4-5 right triangle.
- `arc`: compass swing from the diagonal down onto the number line.
- `numberLine`, `dot`: √2 between 1.4 and 1.5; crowding fraction dots; rational vs irrational dots in two colours.
- `table`: near-miss fractions with "off by" column.
- **New** `overlapSquares`: a large square and two equal smaller squares (tile-filled) that slide into opposite corners, showing the double-covered middle square and two uncovered corner squares, with side labels; then the three pieces slide out into a smaller copy of the same arrangement.
- `panel`, `grid` (2 × 2 for the square factor 4).

## Next up

`number-systems`: natural numbers, integers, rationals and irrationals fit together into the real numbers, each new family solving a problem the last couldn't.
