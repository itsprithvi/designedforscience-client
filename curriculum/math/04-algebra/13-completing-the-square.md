---
id: completing-the-square
module: 04-algebra
title: Completing a real square
summary: Fill the missing corner of a square made of tiles, and solve quadratics that will not factorise.
level: intermediate
minutes: 10
requires:
  [
    solving-quadratics-by-factoring,
    algebraic-identities,
    squares-cubes-and-roots,
    fractions-as-parts
  ]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 5, Common Core A-REI.B.4a, A-SSE.B.3b]
---

# Completing a real square

## Why this matters

Factorising only works when you can find two nice numbers. For $x^2 + 4x = 1$, there are none. Yet there is a method that always works, and it is a picture: arrange the tiles into a square with one corner missing, then fill that corner.

## Goals

1. Rearrange $x^2 + bx$ into a square with a missing corner (ticks at step 3)
2. Add $\left(\frac{b}{2}\right)^2$ to both sides to complete the square (ticks at step 4)
3. Undo a square with $\pm$ square roots (ticks at step 5)
4. Solve quadratics that do not factorise (ticks at step 8)

## Misconceptions this lesson fixes

- **"Add the corner to one side only"** → it is an equation, so add it to both sides to keep the balance (step 4).
- **"If $(x + 3)^2 = 25$ then $x + 3 = 5$"** → $(-5)^2 = 25$ too, so $x + 3 = 5$ or $-5$ (step 5).
- **"Add $b^2$ to complete $x^2 + bx$"** → each strip is $\frac{b}{2}$ wide, so the corner is $\left(\frac{b}{2}\right)^2$ (step 7).

## Metrics (HUD)

| key    | label       | meaning                                 |
| ------ | ----------- | --------------------------------------- |
| half   | Half of $b$ | width of each strip                     |
| corner | Corner      | the number added to complete the square |
| sols   | Answers     | solutions found                         |

## Storyboard

### Step 1 · The question · problem

**Title:** Can these tiles become a perfect square?

**Scene:** `tile`s: one $x^2$ (blue), six $x$ tiles (green) in a row. `text` eq: "$x^2 + 6x = 16$". `text` q: "Make a square?" (tone `unknown`).

**Body:**

Here is $x^2 + 6x = 16$ as tiles: one big square and six long strips.

A square can be undone in one move, as you will see. Can we rearrange these tiles into <b>one perfect square</b>?

**Changes:** `+ tiles` · `+ equation` · `+ question`

**Metrics:** half = ? · corner = ? · sols = ?

### Step 2 · Split the strips · explore

**Title:** Half the strips on each side

**Scene:** The six $x$ tiles split into two groups of 3. Three stand on the right of the $x^2$ tile (vertical), three lie below it (horizontal). Edge labels: top "$x + 3$", left "$x + 3$".

**Body:**

Put half the strips on the right and half below: 3 and 3.

Now both sides of the shape are $x + 3$ long. It is <b>almost a square</b>.

**Changes:** `~ strips split 3 and 3` · `+ edge labels`

**Metrics:** half = 3 · corner = ? · sols = ?

### Step 3 · The missing corner · explore

**Title:** One corner is empty

**Scene:** The empty bottom-right corner flashes with a dashed outline, 3 by 3. Label: "missing: $3 \times 3 = 9$".

**Body:**

The bottom-right corner is empty. It is 3 by 3, so it needs <b>9 unit tiles</b>.

With those 9 tiles, the shape would be a full square of side $x + 3$.

**Changes:** `+ dashed corner outline` · `+ label`

**Metrics:** half = 3 · corner = 9 · sols = ?

### Step 4 · Fill it, both sides · derive

**Title:** Add 9 to both sides

**Scene:** 9 unit tiles (yellow) drop into the corner. At the same time, a `balance` b1 below shows left pan "$x^2 + 6x$", right pan "16"; 9 units are added to both pans. `panel` p1: "$x^2 + 6x + 9 = 16 + 9$" → "$(x + 3)^2 = 25$".

**Body:**

Add 9 tiles to complete the square. It is an equation, so add 9 to the other side as well: $16 + 9 = 25$.

The tiles now form a square of side $x + 3$. From the identity $(a + b)^2 = a^2 + 2ab + b^2$: $x^2 + 6x + 9 = (x + 3)^2$. So <b>$(x + 3)^2 = 25$</b>.

**Changes:** `+ 9 unit tiles` · `+ balance` · `+ panel p1`

**Metrics:** half = 3 · corner = 9 · sols = ?

### Step 5 · Undo the square · predict

**Title:** $(x + 3)^2 = 25$. What is $x + 3$?

**Scene:** `text` big: "$(\;?\;)^2 = 25$". After the answer, two cards appear: "$5 \times 5 = 25$" and "$(-5) \times (-5) = 25$".

**Body:**

Some number, squared, gives 25. What could it be?

Both 5 and $-5$ work. A <b>square root</b> of 25 is a number that, multiplied by itself, gives 25. Every positive number has two: $\sqrt{25} = 5$ and $-\sqrt{25} = -5$. We write $\pm 5$, "plus or minus 5".

**Callout (warn):** Do not forget the negative root. If $(x + 3)^2 = 25$, then $x + 3 = 5$ or $x + 3 = -5$.

**Changes:** `− balance` · `+ (?)² = 25` · `+ two cards (after answer)`

**Metrics:** half = 3 · corner = 9 · sols = ?

**Interaction:** `predict`: "If $(x + 3)^2 = 25$, then $x + 3$ is…" Choices: "5 only", "5 or −5", "$\frac{25}{2}$". Correct: "5 or −5". Hints: "5 only" → "What is $(-5) \times (-5)$?" "$\frac{25}{2}$" → "Squaring is not doubling. Half of 25, times itself, is far more than 25."

### Step 6 · Finish · technique

**Title:** Two answers

**Scene:** `panel` p1 continues: "$x + 3 = 5$ → $x = 2$" and "$x + 3 = -5$ → $x = -8$". Checks: "$2^2 + 6 \times 2 = 4 + 12 = 16$ ✓", "$(-8)^2 + 6 \times (-8) = 64 - 48 = 16$ ✓". `numberLine` (−10 to 4) with `dot`s at −8 and 2.

**Body:**

Take 3 from both sides in each case. $x + 3 = 5$ gives $x = 2$. $x + 3 = -5$ gives $x = -8$.

Check both in $x^2 + 6x = 16$: $4 + 12 = 16$ ✓ and $64 - 48 = 16$ ✓. <b>Two solutions</b>, as expected.

**Changes:** `+ panel lines` · `+ checks` · `+ number line`

**Metrics:** half = 3 · corner = 9 · sols = 2, −8

### Step 7 · Any $b$ · derive

**Title:** The corner is always $\left(\frac{b}{2}\right)^2$

**Scene:** Tiles for $x^2 + bx$ with a `slider` for $b$ (2, 4, 6, 8, 10). Strips split $\frac{b}{2}$ and $\frac{b}{2}$; corner outline is $\frac{b}{2}$ by $\frac{b}{2}$. Labels update: e.g. $b = 10$: "half = 5, corner = 25, $x^2 + 10x + 25 = (x + 5)^2$".

**Body:**

For $x^2 + bx$, each side gets half the strips, so each strip block is $\frac{b}{2}$ wide. The corner is <b>$\frac{b}{2}$ by $\frac{b}{2}$</b>.

So add $\left(\frac{b}{2}\right)^2$: $x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2$. For $x^2 + 10x$, add 25 to get $(x + 5)^2$.

**Changes:** `− number line` · `~ tiles general` · `+ slider b`

**Metrics:** half = 5 · corner = 25 · sols = –

**Interaction:** `slider` $b$ over 2, 4, 6, 8, 10. The tile picture resizes; metrics `half` ($b \div 2$) and `corner` ($(b \div 2)^2$) update; the label shows $(x + \frac{b}{2})^2$.

### Step 8 · No nice factors · technique

**Title:** Solve $x^2 + 4x = 1$

**Scene:** `panel` p2: "$x^2 + 4x = 1$" → "add $\left(\frac{4}{2}\right)^2 = 4$ to both sides: $x^2 + 4x + 4 = 5$" → "$(x + 2)^2 = 5$" → "$x + 2 = \sqrt{5}$ or $x + 2 = -\sqrt{5}$" → "$x = -2 + \sqrt{5}$ (between 0 and 1) or $x = -2 - \sqrt{5}$ (between −5 and −4)". Small tile picture: $x^2$, two strips each side, 2 × 2 corner.

**Body:**

No two whole numbers, positive or negative, multiply to $-1$ and add to 4, so factorising is stuck. Complete the square: add 4 to both sides, giving $(x + 2)^2 = 5$.

So $x + 2 = \pm\sqrt{5}$, and <b>$x = -2 \pm \sqrt{5}$</b>. Since $\sqrt{5}$ is between 2 and 3, one answer is between 0 and 1, and the other is between −5 and −4.

**Callout (tip):** $\sqrt{5}$ is not a whole number, but it is still a point on the number line. Since $4 < 5 < 9$, it lies between $\sqrt{4} = 2$ and $\sqrt{9} = 3$.

**Changes:** `− slider picture` · `+ panel p2` · `+ small tile picture`

**Metrics:** half = 2 · corner = 4 · sols = $-2 \pm \sqrt{5}$

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The completed tile square for $(x + 3)^2$, with the 9-tile corner highlighted, and panel p1.

**Body:**

- Split the $bx$ strips in half, one half on each side of $x^2$.
- The missing corner is <b>$\left(\frac{b}{2}\right)^2$</b>. Add it to both sides.
- Write the left side as $\left(x + \frac{b}{2}\right)^2$.
- Take square roots: <b>$\pm$</b>, never only $+$.
- Works even when factorising does not.

**Callout (next):** Next: do this once with letters $a$, $b$, $c$, and get a formula for every quadratic.

**Changes:** `~ summary view`

**Metrics:** half = 3 · corner = 9 · sols = 2, −8

## Recap

- $x^2 + bx$ is a square with a missing corner of size $\left(\frac{b}{2}\right)^2$.
- Add the corner to both sides, then write $\left(x + \frac{b}{2}\right)^2 = \ldots$.
- If $y^2 = k$ with $k > 0$, then $y = \sqrt{k}$ or $y = -\sqrt{k}$.
- Completing the square solves quadratics that do not factorise.

## Practice

1. What number completes $x^2 + 8x + \;?$ into a perfect square? — **Answer:** 16 — _Why:_ half of 8 is 4, and $4^2 = 16$, giving $(x + 4)^2$.
2. Write $x^2 + 10x + 25$ as a square. — **Answer:** $(x + 5)^2$ — _Why:_ half of 10 is 5 and $5^2 = 25$.
3. Solve $x^2 + 2x = 8$. — **Answer:** $x = 2$ or $x = -4$ — _Why:_ add 1: $(x + 1)^2 = 9$, so $x + 1 = \pm 3$.
4. Solve $x^2 - 6x = 7$. — **Answer:** $x = 7$ or $x = -1$ — _Why:_ half of $-6$ is $-3$ and $(-3)^2 = 9$; add 9: $(x - 3)^2 = 16$, so $x - 3 = \pm 4$.
5. Solve $x^2 + 6x + 4 = 0$. — **Answer:** $x = -3 \pm \sqrt{5}$ (one between −1 and 0, the other between −6 and −5) — _Why:_ $x^2 + 6x = -4$; add 9: $(x + 3)^2 = 5$.

## Visuals needed

- `tile`: $x^2$, $x$ and unit tiles; strips split into two groups; a dashed "missing corner" outline; unit tiles drop in; resizes with a slider for $b$.
- `balance`: adds the same amount to both pans.
- `panel`: solving steps with $\pm$ branches.
- `numberLine`, `dot`: the two solutions.

## Next up

`quadratic-formula`: completing the square once for $ax^2 + bx + c = 0$ gives a formula that solves every quadratic.
