---
id: algebraic-identities
module: 04-algebra
title: $(a+b)^2$ and $a^2-b^2$ as areas
summary: Cut up a square and see why $(a + b)^2$ is not $a^2 + b^2$.
level: intermediate
minutes: 9
requires: [expanding-brackets]
curricula: [CBSE 8, CBSE 9, ICSE 8, IGCSE, IB MYP 3, Common Core A-SSE.A.2]
---

# $(a+b)^2$ and $a^2-b^2$ as areas

## Why this matters

A square garden has side $3 + 2 = 5$ m. Many people think its area is $3^2 + 2^2 = 13$ m². It is actually 25 m². Where did the missing 12 m² go? Three famous patterns, called identities, answer this, and they also make some hard sums quick to do in your head.

## Goals

1. $(a + b)^2 = a^2 + 2ab + b^2$, seen as a cut-up square (ticks at step 4)
2. An identity is true for every value of its letters (ticks at step 5)
3. $(a - b)^2 = a^2 - 2ab + b^2$ (ticks at step 6)
4. $(a + b)(a - b) = a^2 - b^2$ (ticks at step 7)

## Misconceptions this lesson fixes

- **"$(a + b)^2 = a^2 + b^2$"** → the square has two extra $a \times b$ rectangles; with $a = 3$, $b = 2$: 25, not 13 (steps 2–4).
- **"$(a - b)^2 = a^2 - b^2$"** → with $a = 5$, $b = 2$: $3^2 = 9$, but $25 - 4 = 21$ (step 6).
- **"An identity and an equation are the same"** → an identity is true for every value; an equation only for some (step 5).

## Metrics (HUD)

| key  | label | meaning                 |
| ---- | ----- | ----------------------- |
| a    | $a$   | length $a$              |
| b    | $b$   | length $b$              |
| area | Area  | area of the whole shape |

## Storyboard

### Step 1 · The question · problem

**Title:** What is the area of a square with side $3 + 2$?

**Scene:** `polygon` s1: a square, each side drawn as a blue part of length 3 and an orange part of length 2. Labels "$a = 3$", "$b = 2$" on the bottom and left. `text` q: "Area $= (a + b)^2 = ?$".

**Body:**

This square garden has side $a + b$, where $a = 3$ m and $b = 2$ m. Its area is $(a + b) \times (a + b)$, written $(a + b)^2$.

What is the area, and can we write $(a + b)^2$ <b>without the bracket</b>?

**Changes:** `+ square with two-part sides` · `+ labels` · `+ question`

**Metrics:** a = 3 · b = 2 · area = ?

### Step 2 · A popular guess · predict

**Title:** Is it $a^2 + b^2$?

**Scene:** Same square. Two small squares appear in opposite corners: blue $3 \times 3$ (labelled "$a^2 = 9$") and orange $2 \times 2$ ("$b^2 = 4$"). The two remaining corner rectangles stay empty and blink. `text` q: "Area = 9 + 4 = 13?"

**Body:**

A common guess: square each part and add, $a^2 + b^2 = 9 + 4 = 13$.

But the whole square is $5 \times 5 = 25$. Look at the picture: the two small squares <b>do not cover the whole garden</b>.

**Callout (warn):** $(a + b)^2$ is not $a^2 + b^2$. Two pieces are missing.

**Changes:** `+ blue square a²` · `+ orange square b²` · `~ empty corners blink`

**Metrics:** a = 3 · b = 2 · area = 25

**Interaction:** `predict`: "Is the area $a^2 + b^2 = 13$?" Choices: "Yes, 13", "No, it is 25". Correct: "No, 25". Hint for 13: "Count the whole square: it is 5 by 5."

### Step 3 · The missing pieces · explore

**Title:** Two rectangles fill the gaps

**Scene:** The two empty corners fill in green, each labelled "$a \times b = ab = 6$". All four pieces now tile the square.

**Body:**

The gaps are two rectangles, each $a$ long and $b$ wide. Each has area $ab = 3 \times 2 = 6$.

So the square is made of four pieces: $a^2$, $b^2$ and <b>two copies of $ab$</b>.

**Changes:** `+ two green rectangles ab`

**Metrics:** a = 3 · b = 2 · area = 25

### Step 4 · The identity · prove

**Title:** $(a + b)^2 = a^2 + 2ab + b^2$

**Scene:** `panel` p1: "$(a + b)^2 = a^2 + ab + ab + b^2$" → "$= a^2 + 2ab + b^2$" → "$9 + 12 + 4 = 25$ ✓". `slider`s for $a$ and $b$ resize the square; the pieces and their labels update.

**Body:**

Add the four pieces: $(a + b)^2 = a^2 + 2ab + b^2$. With our numbers, $9 + 12 + 4 = 25$ ✓.

Drag the sliders. The square changes size, but it <b>always</b> splits into the same four pieces. That is why the rule holds for any lengths.

**Callout (tip):** Expanding gives the same result: $(a + b)(a + b) = a^2 + ab + ba + b^2$.

**Changes:** `+ panel p1` · `+ sliders a, b`

**Metrics:** a = 3 · b = 2 · area = 25

**Interaction:** `slider` $a$ (1 to 6) and `slider` $b$ (1 to 4), step 1. The square and its four pieces resize; metric `area` shows $(a+b)^2$ and the panel shows $a^2 + 2ab + b^2$ with numbers, always equal.

### Step 5 · Identity · insight

**Title:** True for every value

**Scene:** Two cards. Card 1: "$(a + b)^2 = a^2 + 2ab + b^2$" with a tick for every row of a small `table` (a, b) = (1, 1), (3, 2), (5, 4), (10, 1). Card 2: "$2x + 1 = 7$" with a tick only at $x = 3$, crosses at $x = 1, 2, 4$.

**Body:**

An equation like $2x + 1 = 7$ is true only for $x = 3$. But $(a + b)^2 = a^2 + 2ab + b^2$ is true for <b>every</b> pair of numbers.

An equation that is true for every value of its letters is called an <b>identity</b>.

**Changes:** `− square` · `+ two cards` · `+ table of checks`

**Metrics:** a = – · b = – · area = –

### Step 6 · The minus version · prove

**Title:** $(a - b)^2 = a^2 - 2ab + b^2$

**Scene:** `polygon` s2: big square $a \times a$ with $a = 5$. A strip of width $b = 2$ is cut from the right side (area $ab$) and from the top (area $ab$). The small corner $b \times b$ where the strips overlap flashes: it was taken away twice. It is added back. The remaining square in the bottom-left is $(a - b) \times (a - b) = 3 \times 3$. `panel` p2: "$a^2 - ab - ab + b^2$" → "$= a^2 - 2ab + b^2$" → "$25 - 20 + 4 = 9$ ✓".

**Body:**

Start with a square of side $a$, and cut off a strip of width $b$ on the right and another on top. Each strip has area $ab$.

The corner $b^2$ sat in both strips, so it was <b>taken away twice</b>. Put it back once: $(a - b)^2 = a^2 - 2ab + b^2$. Check: $3^2 = 9$ and $25 - 20 + 4 = 9$ ✓.

**Changes:** `− cards` · `+ square s2` · `+ strips removed` · `+ corner added back` · `+ panel p2`

**Metrics:** a = 5 · b = 2 · area = 9

### Step 7 · Difference of squares · prove

**Title:** $(a + b)(a - b) = a^2 - b^2$

**Scene:** `polygon` s3: square $a \times a$ ($a = 5$) with a small $b \times b$ corner ($b = 2$) removed from the top-right: an L-shape, area $a^2 - b^2 = 21$. The L is cut into two rectangles; the top rectangle ($b$ tall, $a - b$ wide) slides and rotates to attach to the side of the bottom one, forming one long rectangle $(a + b)$ by $(a - b)$ = 7 by 3.

**Body:**

Take a square of side $a$ and remove a small square of side $b$ from a corner. The L-shape left has area $a^2 - b^2$.

Cut the L in two and move one piece. It becomes a rectangle <b>$(a + b)$ long and $(a - b)$ wide</b>. So $(a + b)(a - b) = a^2 - b^2$. Check: $7 \times 3 = 21 = 25 - 4$ ✓.

**Changes:** `− s2` · `+ L-shape s3` · `~ piece slides into a rectangle`

**Metrics:** a = 5 · b = 2 · area = 21

### Step 8 · Mental maths · technique

**Title:** Hard sums made quick

**Scene:** `panel` p3: "$102^2 = (100 + 2)^2 = 10000 + 400 + 4 = 10404$". `panel` p4: "$47 \times 53 = (50 - 3)(50 + 3) = 2500 - 9 = 2491$". Small square/L diagrams next to each panel echo the earlier pictures.

**Body:**

Identities turn hard sums into quick ones. $102^2 = (100 + 2)^2 = 100^2 + 2 \times 100 \times 2 + 2^2 = 10404$.

And $47 \times 53$: both are 3 away from 50, so it is $(50 - 3)(50 + 3) = 2500 - 9 =$ <b>2491</b>.

**Changes:** `− s3` · `+ panels p3, p4` · `+ mini diagrams`

**Metrics:** a = – · b = – · area = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Three small pictures in a row: the four-piece square, the strip-cut square, and the L-turned-rectangle, each with its identity underneath.

**Body:**

- <b>$(a + b)^2 = a^2 + 2ab + b^2$</b>, never $a^2 + b^2$.
- $(a - b)^2 = a^2 - 2ab + b^2$.
- $(a + b)(a - b) = a^2 - b^2$.
- An identity is true for every value of the letters.

**Callout (next):** Next: run these backwards. Turning $x^2 + 5x + 6$ back into brackets is called factorising.

**Changes:** `~ summary view`

**Metrics:** a = 3 · b = 2 · area = 25

## Recap

- $(a + b)^2 = a^2 + 2ab + b^2$: a square cut into two squares and two rectangles.
- $(a - b)^2 = a^2 - 2ab + b^2$: the corner was removed twice, so add it back once.
- $(a + b)(a - b) = a^2 - b^2$: an L-shape rearranged into a rectangle.
- An identity holds for all values; an equation holds only for some.

## Practice

1. Expand $(x + 3)^2$. — **Answer:** $x^2 + 6x + 9$ — _Why:_ $a = x$, $b = 3$: $x^2 + 2 \times 3x + 9$.
2. Expand $(y - 4)^2$. — **Answer:** $y^2 - 8y + 16$ — _Why:_ $y^2 - 2 \times 4y + 16$.
3. Expand $(m + 5)(m - 5)$. — **Answer:** $m^2 - 25$ — _Why:_ difference of two squares: $m^2 - 5^2$.
4. Work out $41 \times 39$ in your head. — **Answer:** 1599 — _Why:_ $(40 + 1)(40 - 1) = 1600 - 1$.
5. Expand $(2x + 3)^2$. — **Answer:** $4x^2 + 12x + 9$ — _Why:_ $a = 2x$: $(2x)^2 + 2 \times 2x \times 3 + 3^2$.

## Visuals needed

- `polygon`: squares with two-colour split sides; pieces that fill, flash, cut away and slide/rotate into a new rectangle (cut-and-rearrange animation).
- `panel`: identity derivations with number checks.
- `table`: value checks for the identity card.
- `slider`s for $a$ and $b$ resizing the square.

## Next up

`factorisation`: you will run expansions backwards, arranging algebra tiles into rectangles to find the brackets.
