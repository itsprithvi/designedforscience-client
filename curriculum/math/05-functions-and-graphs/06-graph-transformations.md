---
id: graph-transformations
module: 05-functions-and-graphs
title: Shifting, stretching, reflecting
summary: Drag sliders to move, stretch and flip any graph, and discover why changes inside the brackets work "backwards".
level: intermediate
minutes: 10
requires: [other-graph-shapes]
curricula: [CBSE 11, IGCSE Additional Mathematics, IB DP AA SL 2.11, Common Core HSF-BF.B.3]
---

# Shifting, stretching, reflecting

## Why this matters

Once you know one graph, you know a whole family. Add a number to the rule and the graph moves; multiply and it stretches; put in a minus sign and it flips. But one change surprises almost everyone: $f(x + 2)$ moves the graph to the <b>left</b>, not the right. This lesson shows why, so you never have to memorise it.

## Goals

1. Move a graph up and down with $f(x) + k$ (ticks at step 3)
2. Explain why $f(x + h)$ moves the graph left by h (ticks at step 5)
3. Stretch with $a f(x)$ and $f(ax)$, and reflect with $−f(x)$ and $f(−x)$ (ticks at step 9)

## Misconceptions this lesson fixes

- **"f(x + 2) moves the graph 2 to the right"** → it moves left; the input reaches each output 2 earlier (step 5).
- **"f(2x) stretches the graph wider"** → it squeezes it to half the width (step 8).
- **"−f(x) and f(−x) are the same flip"** → one flips over the x-axis, the other over the y-axis (step 9).

## Metrics (HUD)

| key  | label | meaning                                       |
| ---- | ----- | --------------------------------------------- |
| rule | Rule  | the transformed rule                          |
| B    | B     | where the tracked point B (0, 2) has moved to |
| move | Move  | the transformation in words                   |

## Storyboard

### Step 1 · The question · problem

**Title:** Where does f(x + 2) go?

**Scene:** `axes` id `ax`, x from −6 to 6, y from −4 to 7, equal scale. `plot` id `f` (tone `given`): a lopsided zigzag joining A (−2, 0), B (0, 2), C (1, 1), D (3, 3) with straight segments, each point labelled. A ghost copy labelled "y = f(x + 2) ?" (tone `unknown`) hovers with arrows pointing both left and right.

**Body:**

Meet the graph of a function f. We chose a lopsided zigzag so you can see every move.

The graph of $y = f(x + 2)$ is the same shape, moved. Does it move 2 to the <b>right</b> or 2 to the <b>left</b>? Make a guess now.

**Changes:** `+ axes` · `+ zigzag f with points A, B, C, D` · `+ ghost with ?`

**Metrics:** rule = y = f(x + 2) · B = ? · move = ?

### Step 2 · Read the graph · explore

**Title:** Know your starting graph

**Scene:** Ghost removed. A `table` id `t`: x = −2, 0, 1, 3 → f(x) = 0, 2, 1, 3. Each row links to its point on the graph.

**Body:**

You can read f's values straight off the graph. $f(−2) = 0$, $f(0) = 2$, $f(1) = 1$, $f(3) = 3$.

We will follow the four corner points A, B, C, D through every change. If you know where they go, you know where the whole graph goes.

**Changes:** `− ghost` · `+ table of corner values`

**Metrics:** rule = y = f(x) · B = (0, 2) · move = none

### Step 3 · Add outside · explore

**Title:** f(x) + k moves it up or down

**Scene:** Slider k from −3 to 3 (step 1). A transformed copy `g` (tone `result`) of the zigzag for y = f(x) + k, with corners A′, B′, C′, D′. At k = 2: A′ (−2, 2), B′ (0, 4), C′ (1, 3), D′ (3, 5). Vertical arrows from each corner to its new position. The original stays as a faint ghost.

**Body:**

$f(x) + k$ takes every output of f and adds k. Same inputs, every height raised by k. So the whole graph moves <b>up by k</b> (down if k is negative).

At k = 2, B (0, 2) moves to B′ (0, 4). This one behaves the way you would expect.

**Changes:** `+ slider k` · `+ transformed copy with corner arrows`

**Metrics:** rule = y = f(x) + 2 · B = (0, 4) · move = up 2

**Interaction:** `slider`: k from −3 to 3; the copy, corner labels, rule text and metrics update live.

### Step 4 · Add inside · predict

**Title:** f(x + 2): left or right?

**Scene:** Slider removed; copy reset. The rule label shows "y = f(x + 2)". The learner predicts; then the copy slides to A′ (−4, 0), B′ (−2, 2), C′ (−1, 1), D′ (1, 3), with horizontal arrows pointing left.

**Body:**

Now the 2 is <b>inside</b> the brackets, added to x before f sees it. Predict which way the graph moves.

It moves <b>2 to the left</b>. B was at (0, 2); now it is at (−2, 2). Most people expect it to go right. The next step shows why left is correct.

**Changes:** `− slider` · `~ copy moves to y = f(x + 2)` · `+ leftward arrows`

**Metrics:** rule = y = f(x + 2) · B = (−2, 2) · move = left 2

**Interaction:** `predict`: "Where does y = f(x + 2) go?" Choices: "2 to the right" (hint: "Which x now gives f(0)? Solve x + 2 = 0."), "2 to the left" (correct), "2 up" (hint: "The 2 is inside the brackets, so it changes the input, not the output.").

### Step 5 · Why left · derive

**Title:** The input gets there early

**Scene:** Two `machine`s in a row: "+ 2" then "f". `table` id `t2` with columns "x", "x + 2", "f(x + 2)": rows −4 → −2 → 0; −2 → 0 → 2; −1 → 1 → 1; 1 → 3 → 3. The row "−2 → 0 → 2" is highlighted and linked to B′ (−2, 2).

**Body:**

In $y = f(x + 2)$, the machine adds 2 to x <b>before</b> f works. To get f's output 2 (point B), f must receive 0. That happens when x + 2 = 0, so x = <b>−2</b>.

Every output now arrives at an x that is 2 smaller. Smaller x means further <b>left</b>. So + 2 inside moves the graph 2 the <b>other</b> way.

**Callout (warn):** Changes <b>inside</b> the brackets act on x, and they work the opposite way to how they look. $f(x + h)$ moves left by h; $f(x − h)$ moves right by h.

**Changes:** `+ two-machine chain` · `+ three-column table`

**Metrics:** rule = y = f(x + 2) · B = (−2, 2) · move = left 2

### Step 6 · Slide it · explore

**Title:** Drag h and watch

**Scene:** Slider h from −3 to 3 (step 1) for y = f(x + h). The copy moves horizontally; the rule text updates ("f(x − 1)" at h = −1, "f(x + 3)" at h = 3). A reminder chip: "inside: opposite".

**Body:**

Drag h. Positive h moves the graph left; negative h moves it right. So $f(x − 3)$ is f moved <b>3 to the right</b>.

Combine both: $f(x − 3) + 1$ moves 3 right and 1 up. The point B would go to (3, 3).

**Changes:** `+ slider h` · `+ live rule text`

**Metrics:** rule = y = f(x + h) · B = (−h, 2) · move = left h

**Interaction:** `slider`: h from −3 to 3; the copy, rule text, B metric and "move" metric update live.

### Step 7 · Multiply outside · explore

**Title:** a·f(x) stretches up and down

**Scene:** Slider h removed. Slider a from 0.5 to 2 (step 0.5) for y = a·f(x), so the copy stays on the axes. At a = 2: A′ (−2, 0), B′ (0, 4), C′ (1, 2), D′ (3, 6), with vertical arrows away from the x-axis. A stays put and is ringed: "on the x-axis, stays".

**Body:**

$2f(x)$ doubles every output: every point gets <b>twice as far from the x-axis</b>. B (0, 2) goes to (0, 4), D (3, 3) to (3, 6).

Points on the x-axis, like A, have output 0, and 2 × 0 = 0, so they stay. With a = 0.5, the graph is squashed to half its height.

**Changes:** `− slider h` · `+ slider a` · `~ copy is a vertical stretch`

**Metrics:** rule = y = 2f(x) · B = (0, 4) · move = stretch up ×2

**Interaction:** `slider`: a from 0.5 to 2; copy, labels and metrics update live.

### Step 8 · Multiply inside · insight

**Title:** f(2x) squeezes sideways

**Scene:** Slider b from 0.5 to 3 (step 0.5) for y = f(bx). At b = 2: A′ (−1, 0), B′ (0, 2), C′ (0.5, 1), D′ (1.5, 3), with horizontal arrows toward the y-axis. B is on the y-axis and stays put.

**Body:**

Inside again, so expect the opposite. In $f(2x)$, to reach f(3) (point D), you need 2x = 3, so x = 1.5, not 3. Every point is pulled to <b>half</b> its distance from the y-axis.

So $f(2x)$ <b>squeezes</b> the graph to half its width; $f(0.5x)$ stretches it to double width. Points on the y-axis, like B, stay.

**Callout (insight):** One idea covers every case: outside changes act on y as written; inside changes act on x in reverse.

**Changes:** `− slider a` · `+ slider b` · `~ copy is a horizontal squeeze`

**Metrics:** rule = y = f(2x) · B = (0, 2) · move = squeeze sideways ÷2

**Interaction:** `slider`: b from 0.5 to 3; copy, labels and metrics update live.

### Step 9 · Two mirrors · explore

**Title:** −f(x) and f(−x)

**Scene:** A `toggle` with two cases.

1. "−f(x)": copy at A′ (−2, 0), B′ (0, −2), C′ (1, −1), D′ (3, −3); the x-axis glows as the mirror.
2. "f(−x)": copy at A′ (2, 0), B′ (0, 2), C′ (−1, 1), D′ (−3, 3); the y-axis glows as the mirror.

**Body:**

$−f(x)$ changes the sign of every output: up becomes down. The graph <b>flips over the x-axis</b>.

$f(−x)$ changes the sign of every input. To get f(3), you now need x = −3. The graph <b>flips over the y-axis</b>. Our lopsided zigzag shows these are two different flips.

**Changes:** `− slider b` · `+ toggle between two reflections` · `+ glowing mirror axis`

**Metrics:** rule = y = −f(x) · B = (0, −2) · move = flip over x-axis

**Interaction:** `toggle`: −f(x) / f(−x); the copy, mirror axis and metrics switch.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** A 2 × 3 grid of mini-graphs, each showing the zigzag and one transformed copy: f(x) + 2, f(x + 2), 2f(x), f(2x), −f(x), f(−x).

**Body:**

- Outside changes act on <b>y</b>, as written: $f(x) + k$ moves up k; $a f(x)$ stretches vertically by a; $−f(x)$ flips over the x-axis.
- Inside changes act on <b>x</b>, in reverse: $f(x + h)$ moves <b>left</b> h; $f(bx)$ squeezes horizontally by b; $f(−x)$ flips over the y-axis.
- Why reverse? The input has to be changed back to reach the same output.

**Callout (next):** Next: chain two function machines together, and build machines that undo each other.

**Changes:** `+ six summary mini-graphs`

**Metrics:** rule = — · B = — · move = —

## Recap

- $y = f(x) + k$: up $k$. $y = f(x + h)$: left $h$ (right if $h < 0$).
- $y = a f(x)$: vertical stretch by $a$. $y = f(bx)$: horizontal squeeze by $b$.
- $y = −f(x)$: reflect in the x-axis. $y = f(−x)$: reflect in the y-axis.
- Outside acts on y as written; inside acts on x in reverse.

## Practice

1. Where is the vertex of $y = x^2 + 3$? — **Answer:** $(0, 3)$ — _Why:_ $y = x^2$ moved up 3.
2. Where is the vertex of $y = (x − 4)^2$? — **Answer:** $(4, 0)$ — _Why:_ inside −4 moves the graph 4 to the right.
3. The point $(2, 5)$ is on $y = f(x)$. Where does it go on $y = f(x) − 1$ and on $y = 3f(x)$? — **Answer:** $(2, 4)$ and $(2, 15)$ — _Why:_ outside changes act on y: $5 − 1$ and $3 × 5$.
4. The point $(2, 5)$ is on $y = f(x)$. Where does it go on $y = f(x + 3)$ and on $y = f(2x)$? — **Answer:** $(−1, 5)$ and $(1, 5)$ — _Why:_ need $x + 3 = 2$, so $x = −1$; need $2x = 2$, so $x = 1$.
5. Write the rule for $y = x^2$ moved 3 right and 2 up. Where is its vertex? — **Answer:** $y = (x − 3)^2 + 2$; vertex $(3, 2)$ — _Why:_ right 3 is $x − 3$ inside; up 2 is $+ 2$ outside.

## Visuals needed

- `axes`: −6..6 by −4..7, equal scale.
- `plot`: a function given as a list of points joined by straight segments (piecewise linear "zigzag"), with labelled corner points; supports a transformed copy defined by (k, h, a, b, reflect) parameters, with the original as a ghost.
- Corner-tracking arrows from each original point to its image.
- Sliders bound to k, h, a, b, one per step; `toggle` for the two reflections; glowing mirror axis.
- `machine` chain ("+ 2" then "f") with a three-column `table`.
- Six mini-graph summary grid.

## Next up

`composite-and-inverse-functions`: chains machines together and builds the machine that undoes another.
