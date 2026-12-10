---
id: linear-programming
module: 04-algebra
title: Linear programming: best corner wins
summary: Shade every plan you can afford, then slide a profit line to see why the best plan sits at a corner.
level: intermediate
minutes: 10
requires: [linear-inequalities, simultaneous-equations]
curricula: [CBSE 12, ISC 12, IGCSE (Extended, regions), IB MYP 5, Common Core A-CED.A.3]
---

# Linear programming: best corner wins

## Why this matters

A small bakery has limited oven space and flour. Cakes and pies earn different profits. How many of each should it bake to earn the most? There are many possible plans, but a picture shows that you only ever need to check a few: the corners.

## Goals

1. Turn limits into inequalities called constraints (ticks at step 2)
2. The feasible region is the overlap of all the constraints (ticks at step 4)
3. The best value of a straight-line objective is at a corner, and why (ticks at step 7)
4. Solve by checking every corner (ticks at step 8)

## Misconceptions this lesson fixes

- **"Make as many as possible of one item to earn the most"** → 6 cakes, $(6, 0)$, earn ₹180, less than ₹200 for $(4, 2)$ (step 8).
- **"The best point is somewhere in the middle of the region"** → a profit line can always slide further until it leaves at a corner (steps 6–7).
- **"Checking one or two corners is enough"** → you must compare every corner (step 8).

## Metrics (HUD)

| key    | label  | meaning              |
| ------ | ------ | -------------------- |
| cakes  | Cakes  | number of cakes, $x$ |
| pies   | Pies   | number of pies, $y$  |
| profit | Profit | $30x + 40y$ in ₹     |

## Storyboard

### Step 1 · The question · problem

**Title:** How many cakes and pies should the bakery make?

**Scene:** Bakery counter: cake icon tagged "₹30 profit", pie icon tagged "₹40 profit". Two limit cards: "Oven: 6 slots (1 per item)" and "Flour: 8 kg (cake 1 kg, pie 2 kg)". `text` q: "Cakes = ?, Pies = ?, Profit = ?".

**Body:**

A bakery makes cakes and pies each day. The oven has room for 6 items. There are 8 kg of flour: a cake uses 1 kg, a pie uses 2 kg.

Each cake earns ₹30 profit and each pie ₹40. <b>How many of each should it bake to earn the most?</b>

**Changes:** `+ cake and pie` · `+ limit cards` · `+ question`

**Metrics:** cakes = ? · pies = ? · profit = ?

### Step 2 · Constraints · explore

**Title:** Write each limit as an inequality

**Scene:** `panel` p1 reveals: "Let $x$ = cakes, $y$ = pies" → "Oven: $x + y \le 6$" → "Flour: $x + 2y \le 8$" → "Can't bake negatives: $x \ge 0$, $y \ge 0$". Each line links to its card with a thin arrow.

**Body:**

Let $x$ be the number of cakes and $y$ the number of pies. Each limit becomes an inequality, called a <b>constraint</b>.

Oven: $x + y \le 6$. Flour: $x + 2y \le 8$. And you cannot bake a negative number of anything: $x \ge 0$ and $y \ge 0$.

**Changes:** `+ panel p1` · `+ arrows to cards`

**Metrics:** cakes = $x$ · pies = $y$ · profit = ?

### Step 3 · First region · explore

**Title:** Shade the oven limit

**Scene:** `axes` a1: $x$ (cakes) 0 to 9, $y$ (pies) 0 to 7, first quarter only. `line` $x + y = 6$ (solid) through $(6, 0)$ and $(0, 6)$. Test point $(0, 0)$: "$0 \le 6$ ✓". `region` r1 (blue) shades the side containing the origin, within $x \ge 0$, $y \ge 0$.

**Body:**

Draw $x + y = 6$. It passes through $(6, 0)$ and $(0, 6)$. Test $(0, 0)$: $0 \le 6$ is true, so shade that side.

Every point in the blue triangle <b>fits in the oven</b>.

**Changes:** `~ cards shrink to a sidebar` · `+ axes` · `+ oven line` · `+ blue region`

**Metrics:** cakes = – · pies = – · profit = –

### Step 4 · Overlap · explore

**Title:** Add the flour limit

**Scene:** `line` $x + 2y = 8$ (solid) through $(8, 0)$ and $(0, 4)$. `region` r2 (yellow) on the origin side. The overlap of r1 and r2 turns green: `polygon` f1 with corners $(0, 0)$, $(6, 0)$, $(4, 2)$, $(0, 4)$, each marked with a `dot` and label.

**Body:**

Now draw $x + 2y = 8$, through $(8, 0)$ and $(0, 4)$, and shade its allowed side. The green part obeys <b>both</b> limits.

This is the <b>feasible region</b>: every point in it is a plan you can actually bake. Its corners are $(0, 0)$, $(6, 0)$, $(4, 2)$ and $(0, 4)$.

**Callout (tip):** The corner $(4, 2)$ is where the two lines cross. Check: $4 + 2 = 6$ ✓ and $4 + 2 \times 2 = 8$ ✓.

**Changes:** `+ flour line` · `+ yellow region` · `+ green feasible polygon` · `+ corner dots`

**Metrics:** cakes = – · pies = – · profit = –

### Step 5 · Profit · explore

**Title:** Every plan has a profit

**Scene:** `text` obj: "Profit $P = 30x + 40y$". A `drag`gable `point` P inside the feasible region (snaps to whole numbers). Live label "₹…". Examples flash as P moves: $(2, 2)$ → ₹140, $(3, 1)$ → ₹130, $(5, 1)$ → ₹190.

**Body:**

The profit of a plan is $P = 30x + 40y$ rupees. The thing we want to make as big as possible is called the <b>objective</b>.

Drag the point around the green region. 2 cakes and 2 pies earn ₹140. 5 cakes and 1 pie earn ₹190. Can you do better?

**Changes:** `− yellow and blue shading (green stays)` · `+ objective` · `+ draggable point`

**Metrics:** cakes = 5 · pies = 1 · profit = 190

**Interaction:** `drag` point P inside the feasible region, snapping to whole-number points. Metrics `cakes`, `pies` and `profit` update; P cannot leave the green region.

### Step 6 · Where is the best? · predict

**Title:** Where will the best plan be?

**Scene:** Feasible region, no point. Three highlighted zones as choices: the middle of the region, the middle of an edge, a corner.

**Body:**

Think about where the most profitable plan must be. In the middle, along an edge, or at a corner?

Make your choice, then watch the next step.

**Changes:** `− draggable point` · `+ three highlighted zones`

**Metrics:** cakes = ? · pies = ? · profit = ?

**Interaction:** `predict`: "Where is the most profitable plan?" Choices: "In the middle of the region", "Somewhere along an edge", "At a corner". Correct: "At a corner". Hints: middle → "From the middle, you could always add one more pie and earn more." edge → "Along an edge, profit usually rises in one direction until the edge ends at a corner."

### Step 7 · Slide the profit line · prove

**Title:** Push the line until it is about to leave

**Scene:** `line` L (dashed, purple): $30x + 40y = P$, with a `slider` for $P$ from 0 to 240 (step 10). At $P = 120$ it passes through $(4, 0)$ and $(0, 3)$. As $P$ grows, L slides up-right, staying parallel. Its part inside the region is drawn bold. At $P = 200$, L touches the region only at $(4, 2)$, which glows. Above 200, L misses the region entirely.

**Body:**

All plans with the same profit lie on one straight line. For ₹120: $30x + 40y = 120$, through $(4, 0)$ and $(0, 3)$. A bigger profit gives a <b>parallel line further out</b>.

Slide it outward. While some of the green region lies beyond the line, a better plan exists. The last point it touches is a <b>corner</b>: $(4, 2)$, with $P = 200$.

**Callout (insight):** A straight line sliding across a shape with straight edges always leaves it at a corner. If the line is parallel to an edge, it leaves along that whole edge, and both corners tie.

**Changes:** `− zones` · `+ profit line` · `+ slider P`

**Metrics:** cakes = – · pies = – · profit = 120 (the slider's start; at P = 200: cakes = 4 · pies = 2 · profit = 200)

**Interaction:** `slider` $P$ from 0 to 240, step 10. The profit line slides; its overlap with the region is bold; at 200 only $(4, 2)$ remains; above 200 the line no longer meets the region.

### Step 8 · Check every corner · technique

**Title:** The corner method

**Scene:** `table` t1: Corner | $30x + 40y$: $(0, 0)$ → 0; $(6, 0)$ → 180; $(4, 2)$ → 200; $(0, 4)$ → 160. Row $(4, 2)$ highlighted. The matching corner dots show their profits on the graph.

**Body:**

So you only need the corners. Work out the profit at each one and pick the biggest: <b>4 cakes and 2 pies</b>, profit ₹200.

Notice that filling the oven with 6 cakes earns only ₹180, and using all the flour on 4 pies earns only ₹160.

**Callout (warn):** Do not guess the "biggest-looking" corner, and do not stop after one or two. Work out the objective at every corner and compare.

**Changes:** `− profit line` · `+ table t1` · `+ profit labels at corners`

**Metrics:** cakes = 4 · pies = 2 · profit = 200

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Final graph: green feasible region, all four corners labelled with profits, $(4, 2)$ glowing, and the $P = 200$ line touching it.

**Body:**

- Write each limit as a <b>constraint</b> (an inequality), including $x \ge 0$, $y \ge 0$.
- The <b>feasible region</b> is where all constraints overlap.
- The objective is a straight-line formula; equal-profit lines are parallel.
- The best value is always at a <b>corner</b>. Check them all.

**Callout (next):** Next: you have finished the algebra module. Functions and graphs build on everything here.

**Changes:** `~ summary view`

**Metrics:** cakes = 4 · pies = 2 · profit = 200

## Recap

- Linear programming finds the best value of a linear objective under linear constraints.
- Draw each constraint's boundary, test a point, shade; the overlap is the feasible region.
- Lines of equal objective value are parallel; sliding one outward shows the best point is a corner.
- Evaluate the objective at every corner and choose the best.

## Practice

1. Is 3 cakes and 2 pies, $(3, 2)$, a possible plan? — **Answer:** Yes — _Why:_ $3 + 2 = 5 \le 6$ and $3 + 4 = 7 \le 8$.
2. Is $(5, 2)$ a possible plan? — **Answer:** No — _Why:_ $5 + 2 = 7$, which is more than 6 oven slots.
3. What profit does $(2, 3)$ give? — **Answer:** ₹180 — _Why:_ $30 \times 2 + 40 \times 3 = 60 + 120$.
4. If profits change to ₹50 per cake and ₹20 per pie, which corner is best now? — **Answer:** $(6, 0)$, ₹300 — _Why:_ corners give 0, 300, 240 and 80.
5. Maximise $P = 2x + 3y$ with $x \ge 0$, $y \ge 0$, $x + y \le 5$, $y \le 3$. — **Answer:** $(2, 3)$, $P = 13$ — _Why:_ corners $(0, 0)$, $(5, 0)$, $(2, 3)$, $(0, 3)$ give 0, 10, 13, 9.

## Visuals needed

- `axes`, `line` (solid boundaries; dashed objective line bound to a slider), `dot` (corner labels).
- `region` (**new**, from `linear-inequalities`): half-plane shading per constraint, several overlapping in different tints.
- `polygon`: the feasible region as a filled polygon with labelled corners.
- `point`: draggable, constrained to stay inside a polygon (new prop: `within`).
- `table`: corner → objective value.
- `counter`: cake and pie icons.

## Next up

`what-is-a-function`: the recipes and lines you used here are functions; the next module studies them as machines and graphs.
