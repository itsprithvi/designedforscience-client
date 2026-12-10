---
id: quadratic-formula
module: 04-algebra
title: Quadratic formula and the discriminant
summary: Complete the square once with letters, and you get one formula that solves every quadratic.
level: intermediate
minutes: 10
requires: [completing-the-square, decimals-and-place-value]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 5, Common Core A-REI.B.4a, A-REI.B.4b]
---

# Quadratic formula and the discriminant

## Why this matters

Completing the square works every time, but it takes several steps for each new equation. Mathematicians asked: what if we do those steps once, with letters instead of numbers? The result is one formula for every quadratic, and a small piece of it tells you, before solving, how many answers there are.

## Goals

1. Write any quadratic as $ax^2 + bx + c = 0$ and read off $a$, $b$, $c$ (ticks at step 2)
2. Derive $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$ by completing the square (ticks at step 5)
3. Use the formula carefully with negative numbers (ticks at step 6)
4. The discriminant $b^2 - 4ac$ tells you how many solutions there are (ticks at step 8)

## Misconceptions this lesson fixes

- **"$-b$ is always negative" and "$b^2$ is negative when $b$ is"** → $-b$ is the opposite of $b$, and $(-2)^2 = 4$ (step 6).
- **"Only $\sqrt{b^2 - 4ac}$ is divided by $2a$"** → the whole top, $-b \pm \sqrt{\ldots}$, is divided by $2a$ (step 6).
- **"Every quadratic has two answers"** → if $b^2 - 4ac < 0$, no number on the number line works (steps 7–8).

## Metrics (HUD)

| key  | label       | meaning                |
| ---- | ----------- | ---------------------- |
| abc  | $a, b, c$   | the three coefficients |
| D    | $b^2 - 4ac$ | the discriminant       |
| sols | Answers     | solutions              |

## Storyboard

### Step 1 · The question · problem

**Title:** One recipe for every quadratic?

**Scene:** `text` e1: "$2x^2 + 4x - 6 = 0$". Below it, faded copies of other quadratics drift by: "$x^2 - 5x + 6 = 0$", "$3x^2 + x - 7 = 0$", "$x^2 + x + 1 = 0$". `text` q: "$x = ?$ for all of them?".

**Body:**

Here is $2x^2 + 4x - 6 = 0$. You could complete the square. But then you would have to start again for the next equation, and the next.

Is there <b>one recipe</b> that solves every quadratic at once?

**Changes:** `+ main equation` · `+ drifting examples` · `+ question`

**Metrics:** abc = ? · D = ? · sols = ?

### Step 2 · Name the parts · explore

**Title:** Every quadratic looks like $ax^2 + bx + c = 0$

**Scene:** `text` e2: "$ax^2 + bx + c = 0$" above e1. Coloured links: $a \to 2$ (blue), $b \to 4$ (green), $c \to -6$ (orange).

**Body:**

Every quadratic can be arranged as $ax^2 + bx + c = 0$. The numbers $a$, $b$ and $c$ are its <b>coefficients</b>. $a$ cannot be 0, or there would be no $x^2$.

For $2x^2 + 4x - 6 = 0$: $a = 2$, $b = 4$, and $c = -6$. The sign belongs to the number.

**Changes:** `+ general form` · `+ coloured links`

**Metrics:** abc = 2, 4, −6 · D = ? · sols = ?

### Step 3 · Clear the way · derive

**Title:** Multiply by $4a$, move $c$ across

**Scene:** Two aligned `panel`s: left "letters", right "our example". Line 1: "$ax^2 + bx + c = 0$" | "$2x^2 + 4x - 6 = 0$". Line 2 (× $4a$, here × 8): "$4a^2x^2 + 4abx + 4ac = 0$" | "$16x^2 + 32x - 48 = 0$". Line 3 (take $4ac$ from both): "$4a^2x^2 + 4abx = -4ac$" | "$16x^2 + 32x = 48$".

**Body:**

A clever first move: multiply both sides by $4a$. For us that is × 8. The balance stays level, and it makes the square easier to complete.

Then move the plain number to the right: take $4ac$ from both sides. Now the left has only the $x^2$ and $x$ terms.

**Callout (insight):** This "multiply by $4a$" trick is credited to the Indian mathematician Śrīdhara (Sridharacharya), more than a thousand years ago. In India the result is often called Sridharacharya's formula.

**Changes:** `− drifting examples` · `+ two aligned panels, lines 1–3`

**Metrics:** abc = 2, 4, −6 · D = ? · sols = ?

### Step 4 · Complete the square · derive

**Title:** Add $b^2$ to both sides

**Scene:** Tile-style picture: a square of side $2ax$ (area $4a^2x^2$), two strips $2ax$ by $b$ (together $4abx$), and a dashed $b$ by $b$ corner that fills in. Panels add line 4: "$4a^2x^2 + 4abx + b^2 = b^2 - 4ac$" | "$16x^2 + 32x + 16 = 64$" and line 5: "$(2ax + b)^2 = b^2 - 4ac$" | "$(4x + 4)^2 = 64$".

**Body:**

$4a^2x^2$ is a square of side $2ax$. The $4abx$ splits into two strips, each $2ax$ by $b$. The missing corner is $b \times b$.

Add $b^2$ to both sides and the square is complete: <b>$(2ax + b)^2 = b^2 - 4ac$</b>. For us, $(4x + 4)^2 = 64$.

**Changes:** `+ tile picture with corner` · `+ panel lines 4–5`

**Metrics:** abc = 2, 4, −6 · D = 64 · sols = ?

### Step 5 · Take the root · derive

**Title:** Undo the square, then free $x$

**Scene:** Panels add line 6: "$2ax + b = \pm\sqrt{b^2 - 4ac}$" | "$4x + 4 = \pm 8$". Line 7: "$2ax = -b \pm \sqrt{b^2 - 4ac}$" | "$4x = -4 \pm 8$". Line 8 (boxed): "$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$" | "$x = 1$ or $x = -3$".

**Body:**

Take square roots, remembering $\pm$: $2ax + b = \pm\sqrt{b^2 - 4ac}$. Take $b$ from both sides, then divide both by $2a$.

That gives the <b>quadratic formula</b>: $x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. For us, $4x = -4 + 8$ or $-4 - 8$, so $x = 1$ or $x = -3$.

**Changes:** `− tile picture` · `+ panel lines 6–8` · `+ box around formula`

**Metrics:** abc = 2, 4, −6 · D = 64 · sols = 1, −3

### Step 6 · Use it · technique

**Title:** Plug in carefully

**Scene:** `panel` p3: "$a = 2$, $b = 4$, $c = -6$" → "$b^2 - 4ac = 16 - 4 \times 2 \times (-6) = 16 + 48 = 64$" → "$x = \dfrac{-4 \pm \sqrt{64}}{2 \times 2} = \dfrac{-4 \pm 8}{4}$" → "$x = \frac{4}{4} = 1$ or $x = \frac{-12}{4} = -3$". Checks: "$2 + 4 - 6 = 0$ ✓", "$18 - 12 - 6 = 0$ ✓".

**Body:**

Now use the formula directly. Work out $b^2 - 4ac$ first. Since $c$ is negative, $-4 \times 2 \times (-6) = +48$.

Then $x = \frac{-4 \pm 8}{4}$, which gives $1$ or $-3$. Both check out ✓. Same answers as before, with <b>no new thinking</b> needed.

**Callout (warn):** Put negative numbers in brackets. If $b = -2$, then $-b = 2$ and $b^2 = (-2)^2 = 4$. And the fraction line divides the whole top, $-b \pm \sqrt{\ldots}$, by $2a$.

**Changes:** `− derivation panels` · `+ panel p3` · `+ checks`

**Metrics:** abc = 2, 4, −6 · D = 64 · sols = 1, −3

### Step 7 · The discriminant · predict

**Title:** What if $b^2 - 4ac$ is negative?

**Scene:** `text`: "$b^2 - 4ac$ is called the discriminant". A card: "$x^2 - 2x + 5 = 0$: $(-2)^2 - 4 \times 1 \times 5 = 4 - 20 = -16$". The formula shows "$\sqrt{-16}$" in red.

**Body:**

The part under the square root, $b^2 - 4ac$, is called the <b>discriminant</b> (it "discriminates", or tells apart, the cases).

For $x^2 - 2x + 5 = 0$ it is $4 - 20 = -16$. The formula asks for $\sqrt{-16}$. How many solutions do you think there are?

**Changes:** `− panel p3` · `+ discriminant card`

**Metrics:** abc = 1, −2, 5 · D = −16 · sols = ?

**Interaction:** `predict`: "If $b^2 - 4ac < 0$, how many solutions on the number line?" Choices: 2, 1, 0. Correct: 0. Hints: 2 → "Which number, times itself, gives $-16$? Positive × positive and negative × negative are both positive." 1 → "One solution happens when the discriminant is exactly 0."

### Step 8 · Three cases · insight

**Title:** Two, one or none

**Scene:** `toggle` among three cards, each with $a = 1$, $b = -2$ and a different $c$. (A) "$x^2 - 2x - 3 = 0$: $D = 4 + 12 = 16 > 0$ → $x = \frac{2 \pm 4}{2}$ = 3 or −1" with two `dot`s on a `numberLine`. (B) "$x^2 - 2x + 1 = 0$: $D = 0$ → $x = \frac{2 \pm 0}{2} = 1$" with one dot. (C) "$x^2 - 2x + 5 = 0$: $D = -16 < 0$ → no solution on the number line", no dots.

**Body:**

No number squared is negative, so when $D < 0$ there is <b>no solution</b> on the number line. When $D = 0$, $\pm 0$ gives the same number twice: <b>one solution</b>. When $D > 0$: <b>two solutions</b>.

You can know how many answers to expect before you finish solving.

**Callout (tip):** Much later in the course you will meet a new kind of number that does solve the $D < 0$ case.

**Changes:** `+ toggle of three cards` · `+ number line with 2/1/0 dots`

**Metrics:** abc = 1, −2, c · D = 16 / 0 / −16 · sols = 2 / 1 / 0

**Interaction:** `toggle` A / B / C. The number line shows two, one or no dots; metrics `D` and `sols` update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The boxed formula large in the centre, with the three-case card (D > 0, D = 0, D < 0) below.

**Body:**

- Write the quadratic as $ax^2 + bx + c = 0$ and read off $a$, $b$, $c$.
- <b>$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$</b>, from completing the square.
- Use brackets for negatives; divide the whole top by $2a$.
- Discriminant $b^2 - 4ac$: positive → two, zero → one, negative → none on the number line.

**Callout (next):** Next: polynomials with $x^3$ and beyond, and a shortcut for finding their factors.

**Changes:** `~ summary view`

**Metrics:** abc = 2, 4, −6 · D = 64 · sols = 1, −3

## Recap

- Any quadratic can be written $ax^2 + bx + c = 0$ with $a \ne 0$.
- Multiplying by $4a$ and adding $b^2$ completes the square: $(2ax + b)^2 = b^2 - 4ac$.
- The quadratic formula: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
- The discriminant $b^2 - 4ac$ decides how many solutions: $>0$ two, $=0$ one, $<0$ none on the number line.

## Practice

1. Write down $a$, $b$, $c$ for $3x^2 - x + 7 = 0$. — **Answer:** $a = 3$, $b = -1$, $c = 7$ — _Why:_ the sign belongs to the number after it.
2. How many solutions does $x^2 + 6x + 9 = 0$ have? — **Answer:** one, $x = -3$ — _Why:_ $36 - 36 = 0$, so $x = \frac{-6}{2} = -3$.
3. Solve $x^2 - 5x + 6 = 0$ with the formula. — **Answer:** $x = 3$ or $x = 2$ — _Why:_ $D = 25 - 24 = 1$, so $x = \frac{5 \pm 1}{2}$.
4. How many solutions does $x^2 + x + 1 = 0$ have? — **Answer:** none on the number line — _Why:_ $D = 1 - 4 = -3 < 0$.
5. Solve $2x^2 - 3x - 2 = 0$. — **Answer:** $x = 2$ or $x = -\frac{1}{2}$ — _Why:_ $D = 9 + 16 = 25$, so $x = \frac{3 \pm 5}{4}$.

## Visuals needed

- `panel`: two aligned panels (letters / numbers) revealing lines in step; a boxed final line (new prop: `boxed`).
- `tile`: generalised tiles with letter side lengths ($2ax$, $b$) and a dashed corner.
- `numberLine`, `dot`: two, one or no solutions.
- `text`: formula and discriminant cards; `toggle` between three cases.

## Next up

`polynomials`: quadratics are the degree-2 members of a bigger family; the factor theorem helps you factorise the higher ones.
