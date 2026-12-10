---
id: composite-and-inverse-functions
module: 05-functions-and-graphs
title: Composite and inverse functions
summary: Chain machines to build new functions, then build the machine that undoes one, and see it as a mirror image of the graph.
level: intermediate
minutes: 10
requires: [what-is-a-function, graph-transformations]
curricula:
  [
    CBSE 12,
    ISC 12,
    IGCSE Extended,
    IB DP AA SL 2.5,
    Common Core HSF-BF.A.1c,
    Common Core HSF-BF.B.4
  ]
---

# Composite and inverse functions

## Why this matters

A shop adds a $3 delivery charge and then doubles everything for a gift box. Does the order matter? And if you see the final bill, can you work out the original price? Chaining functions and undoing them are the two ideas behind this, and they are everywhere: unit converters, secret codes and every "undo" button.

## Goals

1. Find $g(f(x))$ by running one machine after another, and see that order matters (ticks at step 4)
2. Build the inverse $f^{-1}$ by undoing the steps in reverse order (ticks at step 6)
3. See the inverse's graph as a reflection in $y = x$, and know when no inverse exists (ticks at step 9)

## Misconceptions this lesson fixes

- **"f⁻¹(x) = 1 ÷ f(x)"** → the −1 means "undo", not "one over" (step 7).
- **"g(f(x)) and f(g(x)) are the same"** → order changes the result (step 3).
- **"To undo, do the same steps' opposites in the same order"** → you must reverse the order too (step 6).

## Metrics (HUD)

| key    | label  | meaning                         |
| ------ | ------ | ------------------------------- |
| input  | In     | number going in                 |
| middle | Middle | number between the two machines |
| output | Out    | final output                    |

## Storyboard

### Step 1 · The question · problem

**Title:** Does the order of the machines matter?

**Scene:** Two `machine`s side by side: "f: add 3" and "g: double". A ball "4" waits at the left. Two outcome slots: "f then g = ?" and "g then f = ?", tone `unknown`.

**Body:**

Machine f adds 3. Machine g doubles. You put 4 into one machine and feed its output straight into the other.

Do you get the same answer whichever machine goes first?

**Changes:** `+ two machines` · `+ input 4` · `+ two outcome slots`

**Metrics:** input = 4 · middle = ? · output = ?

### Step 2 · f then g · explore

**Title:** Feeding one machine into another

**Scene:** The machines join in a chain: f then g. Ball 4 goes into f, comes out 7, goes into g, comes out 14. `text` id `not`: "g(f(4)) = g(7) = 14".

**Body:**

Put 4 into f: 4 + 3 = 7. Feed 7 into g: 7 × 2 = 14.

We write this as $g(f(4))$, said "g of f of 4". Work from the <b>inside out</b>: f acts first, then g. A chain like this is called a <b>composite function</b>, sometimes written $(g \circ f)(x)$.

**Changes:** `~ machines chained f → g` · `+ ball path 4 → 7 → 14` · `+ notation`

**Metrics:** input = 4 · middle = 7 · output = 14

### Step 3 · Swap the order · predict

**Title:** What is f(g(4))?

**Scene:** The chain re-orders: g then f. Ball 4 waits; "?" output. After the reveal: 4 → 8 → 11. Both outcomes shown side by side: "g(f(4)) = 14", "f(g(4)) = 11".

**Body:**

Now g goes first, then f. Predict the output.

4 doubled is 8; 8 + 3 = <b>11</b>. That is not 14. <b>Order matters</b>: in general, $g(f(x))$ and $f(g(x))$ are different functions.

**Changes:** `~ chain order g → f` · `+ second outcome`

**Metrics:** input = 4 · middle = 8 · output = 11

**Interaction:** `predict`: "What is f(g(4))?" Choices: "14" (hint: "That was f first. Now g, doubling, goes first."), "11" (correct), "8" (hint: "That is only after g. Don't forget to send it through f.").

### Step 4 · Any input · derive

**Title:** Writing the chain as one rule

**Scene:** Ball labels become "x". `panel`:

1. "g(f(x)) = g(x + 3) = 2(x + 3) = 2x + 6"
2. "f(g(x)) = f(2x) = 2x + 3"
3. "check x = 4: 2 × 4 + 6 = 14 ✓, 2 × 4 + 3 = 11 ✓"

**Body:**

With x going in, f gives x + 3. Then g doubles all of it: double x and double 3, so $2(x + 3) = 2x + 6$. So $g(f(x)) = 2x + 6$.

The other way, g gives 2x and f adds 3: $f(g(x)) = 2x + 3$. They differ by 3 for every input, because doubling after adding also doubles the 3.

**Changes:** `~ inputs become x` · `+ derivation panel`

**Metrics:** input = x · middle = x + 3 · output = 2x + 6

### Step 5 · Undo · explore

**Title:** A machine that runs backwards

**Scene:** New single `machine` "f(x) = 2x + 3", drawn as two stages: "× 2" then "+ 3". Ball 4 → 8 → 11. Then a mirrored machine below it, arrows pointing left, with stages "?" and "?". The ball 11 sits at its right end.

**Body:**

Here is a new f: double, then add 3. It turns 4 into 11.

Suppose you only see the 11. Can you build a machine that takes 11 and gives back 4? A machine that undoes f is called the <b>inverse</b> of f, written $f^{-1}$, said "f inverse".

**Changes:** `− chain` · `+ machine 2x + 3 in two stages` · `+ empty reverse machine`

**Metrics:** input = 4 · middle = 8 · output = 11

### Step 6 · Reverse the steps · derive

**Title:** Undo the last step first

**Scene:** The reverse machine fills in: first stage "− 3", second stage "÷ 2". Ball 11 → 8 → 4. A small picture: putting on socks then shoes; taking off shoes then socks. `panel`:

1. "f: × 2, then + 3"
2. "f⁻¹: − 3, then ÷ 2"
3. "f⁻¹(x) = (x − 3) ÷ 2"
4. "check: f⁻¹(f(x)) = ((2x + 3) − 3) ÷ 2 = 2x ÷ 2 = x ✓"

**Body:**

You put on socks, then shoes. To undo, you take off the <b>shoes first</b>, then the socks. Undoing reverses the order.

f doubles, then adds 3. So $f^{-1}$ subtracts 3, then halves: $f^{-1}(x) = \frac{x − 3}{2}$. Check: $f^{-1}(11) = 8 ÷ 2 = 4$. Running f and then $f^{-1}$ always brings x back.

**Changes:** `+ reverse stages − 3, ÷ 2` · `+ socks-and-shoes picture` · `+ derivation panel`

**Metrics:** input = 11 · middle = 8 · output = 4

### Step 7 · The −1 trap · insight

**Title:** f⁻¹ is not 1 ÷ f

**Scene:** Two cards. Left: "f⁻¹(11) = 4 ✓ (undo)". Right, crossed out: "1 ÷ f(11) = 1 ÷ 25 ✗". Under the right card: "f(11) = 2 × 11 + 3 = 25".

**Body:**

The little "−1" in $f^{-1}$ is a label, not a sum to work out. (If you have met powers, you may have seen $5^{-1}$ mean $\frac{1}{5}$. That is a different use.) Here it means <b>the function that undoes f</b>.

$f^{-1}(11) = 4$. But $\frac{1}{f(11)} = \frac{1}{25}$. Completely different numbers.

**Callout (warn):** $f^{-1}(x)$ means "undo f". If you want one over f, write $\frac{1}{f(x)}$.

**Changes:** `+ two comparison cards`

**Metrics:** input = 11 · middle = — · output = 4

### Step 8 · Mirror graphs · explore

**Title:** The inverse's graph is a reflection

**Scene:** `axes` id `ax`, x from −2 to 10, y from −2 to 10, equal scale. `plot` y = 2x + 3 with points (0, 3), (1, 5), (2, 7). `plot` y = (x − 3) ÷ 2 with points (3, 0), (5, 1), (7, 2). A dashed `line` y = x through (0, 0), (5, 5). Dotted `segment`s join (1, 5) ↔ (5, 1) and (2, 7) ↔ (7, 2), crossing y = x at right angles.

**Body:**

If f sends 1 to 5, then $f^{-1}$ sends 5 back to 1. So the point (1, 5) on f's graph becomes (5, 1) on the inverse's graph: <b>x and y swap</b>.

Swapping x and y reflects a point in the line $y = x$ (the line through (0, 0), (1, 1), (2, 2), …). So the inverse's graph is f's graph <b>mirrored in y = x</b>.

**Changes:** `− machines` · `+ axes` · `+ both graphs` · `+ mirror line y = x` · `+ swap segments`

**Metrics:** input = 1 · middle = — · output = 5

**Interaction:** `drag`: a point slides along f's graph; its mirror image moves along the inverse's graph, with the dotted connector crossing y = x.

### Step 9 · No way back · insight

**Title:** When there is no inverse

**Scene:** Graphs replaced by `plot` y = x². A horizontal `line` y = 9 meets it at (−3, 9) and (3, 9). A `mapping` inset: 3 → 9 and −3 → 9; reversed: 9 → 3 and 9 → −3 (two arrows, red). Then the left half of the parabola fades, leaving x ≥ 0, and the reversed mapping keeps one arrow 9 → 3.

**Body:**

$y = x^2$ sends both 3 and −3 to 9. To undo 9, which answer do you give? There are two, so the "undo" machine would not be a function. <b>$x^2$ has no inverse</b> on all numbers.

A quick check: if a horizontal line hits the graph more than once, there is no inverse. Fix it by keeping only $x ≥ 0$: then 9 undoes to 3 only.

**Changes:** `− linear graphs` · `+ y = x²` · `+ horizontal line test` · `+ mapping inset` · `~ keep only x ≥ 0`

**Metrics:** input = 9 · middle = — · output = 3 or −3?

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The chain f → g with 4 → 7 → 14, the reverse machine 11 → 8 → 4, and the mirror graphs about y = x.

**Body:**

- $g(f(x))$: f first, then g. Work inside out. Order matters.
- $f^{-1}$ undoes f: reverse the steps <b>and</b> their order.
- $f^{-1}(f(x)) = x$.
- $f^{-1}(x)$ is not $\frac{1}{f(x)}$.
- The graph of $f^{-1}$ is f's graph reflected in $y = x$.
- A function has an inverse only if no two inputs share an output.

**Callout (next):** Next: curves that double again and again, and their mirror images in $y = x$, the log graphs.

**Changes:** `+ summary picture`

**Metrics:** input = 4 · middle = 7 · output = 14

## Recap

- Composite: $g(f(x))$ means apply f, then g.
- Inverse: $f^{-1}$ reverses each step in reverse order; $f^{-1}(f(x)) = x$.
- $f^{-1}(x) \ne \frac{1}{f(x)}$.
- Graph of $f^{-1}$ = reflection of f's graph in $y = x$.
- No inverse if two inputs give the same output (horizontal line test).

## Practice

1. $f(x) = x + 5$, $g(x) = 3x$. Find $g(f(2))$. — **Answer:** 21 — _Why:_ $f(2) = 7$, then $g(7) = 21$.
2. Same f and g. Find $f(g(2))$. — **Answer:** 11 — _Why:_ $g(2) = 6$, then $f(6) = 11$.
3. Find the inverse of $f(x) = x − 4$. — **Answer:** $f^{-1}(x) = x + 4$ — _Why:_ subtracting 4 is undone by adding 4.
4. $h(x) = 3x − 2$. Find $h^{-1}(x)$ and $h^{-1}(10)$. — **Answer:** $h^{-1}(x) = \frac{x + 2}{3}$; 4 — _Why:_ undo "− 2" first, then "× 3": $(10 + 2) ÷ 3 = 4$.
5. $f(x) = 2x + 3$. Find $f^{-1}(7)$ and $\frac{1}{f(7)}$. — **Answer:** 2 and $\frac{1}{17}$ — _Why:_ $(7 − 3) ÷ 2 = 2$; $f(7) = 17$, so one over it is $\frac{1}{17}$.

## Visuals needed

- `machine`: chainable (output chute feeds next funnel), reorderable, multi-stage boxes ("× 2" then "+ 3"), and a mirrored reverse machine with arrows pointing left.
- `axes`: −2..10 square, equal scale; dashed `line` y = x.
- `plot`: f and $f^{-1}$; draggable point with linked mirror point and dotted connector perpendicular to y = x.
- **`mapping`** (new, specified in what-is-a-function): small inset with red highlight for one-to-many.
- Horizontal test `line`; fade of half a parabola (domain restriction).
- Socks-and-shoes mini-illustration; `panel`; comparison cards.

## Next up

`exponential-and-log-graphs`: uses the mirror in $y = x$ to turn the growth curve $y = a^x$ into its inverse, the log graph.
