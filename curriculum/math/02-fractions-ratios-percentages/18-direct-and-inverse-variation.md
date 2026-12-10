---
id: direct-and-inverse-variation
module: 02-fractions-ratios-percentages
title: Direct and inverse variation
summary: Some quantities grow together and draw a straight line; others trade off and draw a curve that never touches the axes. See both on a graph.
level: beginner
minutes: 10
requires: [proportion-and-unitary-method, the-cartesian-plane]
curricula:
  [
    CBSE 8 (direct and inverse proportions),
    ICSE 8,
    IGCSE (proportion),
    IB MYP 3,
    Common Core 7.RP.2,
    8.F.3
  ]
---

# Direct and inverse variation

## Why this matters

4 kg of rice costs ₹200, so 8 kg costs ₹400. But if 4 workers build a wall in 6 days, do 8 workers take 12 days? No: more workers finish **sooner**. Some quantities grow together, and some move in opposite directions. This lesson shows how to tell which is which, how to solve both kinds, and what each one looks like as a graph.

## Goals

1. Direct variation: the ratio stays the same, $y = kx$ (ticks at step 3)
2. The graph of direct variation is a straight line through $(0, 0)$ (ticks at step 4)
3. Inverse variation: the product stays the same, $y = \frac{k}{x}$ (ticks at step 7)
4. The graph of inverse variation is a curve that never touches the axes (ticks at step 8)
5. Test a table or a graph: direct, inverse or neither (ticks at step 9)

## Misconceptions this lesson fixes

- **"If one amount goes up, the other always goes up in proportion"** → more workers means fewer days (steps 5–6).
- **"Going up together means directly proportional"** → a taxi fare with a fixed starting charge rises in a straight line, but the line does not pass through $(0, 0)$ and the ratio is not constant (step 9).
- **"When one goes down as the other goes up, the graph is a straight line sloping down"** → the inverse graph bends into a curve and never reaches either axis (step 8).

## Metrics (HUD)

| key      | label    | meaning                                                  |
| -------- | -------- | -------------------------------------------------------- |
| first    | First    | the quantity we change (kg, workers, km): later $x$      |
| second   | Second   | the quantity that responds (cost, days, fare): later $y$ |
| constant | Constant | $k$: the ratio (direct) or the product (inverse)         |

## Storyboard

### Step 1 · The question · problem

**Title:** Double the rice, double the workers

**Scene:** Two cards side by side. Left: a rice sack "4 kg = ₹200" and "8 kg = ₹ ?". Right: 4 worker icons and a half-built wall "4 workers: 6 days" and "8 workers: ? days". `text` id `q`: "?" under each card (tone unknown).

**Body:**

4 kg of rice costs ₹200. How much do 8 kg cost?

4 workers build a wall in 6 days. How long would 8 workers take, working at the same pace? Both questions double the first number. Do both answers double?

**Changes:** `+ rice card` · `+ workers card` · `+ two questions`

**Metrics:** first = 4 · second = ? · constant = ?

### Step 2 · Grow together · explore

**Title:** Rice: double the kilograms, double the cost

**Scene:** Workers card fades. `table` id `rice`: kg 1, 2, 4, 8 | cost ₹50, ₹100, ₹200, ₹400. Beside it, stacked `bar`s: 1, 2, 4, 8 blocks of ₹50 each.

**Body:**

Every kilogram costs the same: $200 \div 4 = 50$ rupees. So 8 kg cost $8 \times 50 =$ <b>₹400</b>. Doubling the rice doubles the cost; halving it halves the cost.

When two quantities grow (or shrink) by the same factor like this, they are <b>directly proportional</b>. We also say they vary directly.

**Changes:** `− workers card` · `+ rice table` · `+ block bars`

**Metrics:** first = 8 · second = 400 · constant = ?

### Step 3 · The fixed ratio · derive

**Title:** Cost ÷ kilograms is always 50

**Scene:** Bars fade. A new row in `rice`: "cost ÷ kg" filling with 50, 50, 50, 50. `panel` id `rule`, one line at a time: "cost ÷ kg = 50 (always)", "so cost = 50 × kg", "call kg $x$ and cost $y$: $y = 50 \times x$", "any constant $k$: $y = kx$".

**Body:**

Divide each cost by its kilograms. You always get 50. That never-changing number is the <b>constant of proportionality</b>: here, ₹50 per kg. Because it never changes, cost = 50 × kg for any amount of rice.

Short names help. Let $x$ stand for the kilograms and $y$ for the cost: letters that stand for numbers that can change. Call the constant $k$. Then $y = k \times x$, written <b>$y = kx$</b> with the × sign left out. Here $k = 50$.

**Callout (concept):** Direct variation: $y \div x$ is always the same number $k$, so $y = kx$. Double $x$ and $y$ doubles. (Some books write $y \propto x$, read "$y$ is directly proportional to $x$".)

**Changes:** `− bars` · `+ ratio row` · `+ panel`

**Metrics:** first = 8 · second = 400 · constant = 50 (ratio)

### Step 4 · Draw it · insight

**Title:** A straight line through (0, 0)

**Scene:** Table shrinks to the top corner. `axes` id `ax1`: x-axis 0 to 8 labelled "kg ($x$)", ticks every 1; y-axis 0 to 800 labelled "cost in ₹ ($y$)", ticks every 100. `dot`s at $(0, 0)$, $(1, 50)$, $(2, 100)$, $(4, 200)$, $(8, 400)$, one per table column. `plot` id `line1` of $y = 50x$ from $(0, 0)$ to $(8, 400)$ through all the dots. A `slider` for $k$ under the axes.

**Body:**

Plot each column of the table as a point: $(1, 50)$ means 1 kg costs ₹50. The points sit on a <b>straight line</b>, because each extra kilogram adds the same ₹50: equal steps across give equal steps up. And 0 kg costs ₹0, so the line starts at $(0, 0)$, the point where the axes cross.

Drag $k$, the price of 1 kg. Dearer rice gives a steeper line, cheaper rice a flatter one. But every line still passes through $(0, 0)$.

**Callout (concept):** The graph of $y = kx$ is always a straight line through $(0, 0)$.

**Changes:** `+ axes with the table's points and the line y = 50x` · `+ slider for k`

**Metrics:** first = 8 · second = 400 · constant = 50 (ratio)

**Interaction:** `slider` $k \in \{25, 50, 75, 100\}$. The dots move to $(1, k)$, $(2, 2k)$, $(4, 4k)$, $(8, 8k)$ and the line turns about $(0, 0)$ to follow them. Metrics show second = $8k$ (200, 400, 600, 800) and constant = $k$.

### Step 5 · The wall · predict

**Title:** 8 workers: how many days?

**Scene:** Axes and rice table fade. The workers card returns: 4 workers, 6 days, and 8 workers, "? days".

**Body:**

4 workers build a wall in 6 days. Now 8 workers share the same job, each working at the same pace. How many days will they take?

**Callout (warn):** Not every pair grows together. More workers on the same job means fewer days.

**Changes:** `− axes and rice table` · `+ workers card`

**Metrics:** first = 8 · second = ? · constant = ?

**Interaction:** `predict`: "8 workers take?" Choices: **3 days** (correct) · 12 days — hint: "More people are sharing the work. Will they finish sooner or later?" · 6 days — hint: "Each worker does less of the wall now. Does that change the time?" Reveal: next step.

### Step 6 · Count the work · explore

**Title:** The job is 24 worker-days

**Scene:** A `grid` id `job` with 4 rows (workers) × 6 columns (days) = 24 cells, each cell a brick "1 worker-day". Then the cells rearrange into 8 rows × 3 columns. Label: "still 24 cells".

**Body:**

Think of the wall as blocks of work. One worker working for one day does one block: a "worker-day". 4 workers for 6 days do $4 \times 6 = 24$ worker-days. That is the size of the job.

With 8 workers, the same 24 blocks are spread over 8 rows. Each row needs only 3 blocks, so the job takes <b>3 days</b>.

**Changes:** `− card` · `+ 4 × 6 grid of work` · `~ rearranged to 8 × 3`

**Metrics:** first = 8 · second = 3 · constant = 24

### Step 7 · The fixed product · derive

**Title:** Workers × days is always 24

**Scene:** Grid shrinks to the corner. `table` id `wall`: workers 1, 2, 3, 4, 6, 8, 12, 24 | days 24, 12, 8, 6, 4, 3, 2, 1 | a row "workers × days" filling with 24 every time. `panel` id `rule2`, one line at a time: "workers × days = 24 (always)", "so days = 24 ÷ workers", "call workers $x$ and days $y$: $y = \frac{24}{x}$", "any constant $k$: $y = \frac{k}{x}$".

**Body:**

Multiply workers by days in every column. The answer is always 24, because the size of the job doesn't change. Double the workers and the days halve; triple the workers and the days become a third.

When the <b>product</b> of two quantities stays the same, they are <b>inversely proportional</b> (they vary inversely). With $x$ for workers and $y$ for days, $x \times y = 24$, so $y = 24 \div x$. A fraction bar means "divided by", so we write <b>$y = \frac{k}{x}$</b>, here with $k = 24$.

**Callout (concept):** Inverse variation: $x \times y$ is always the same number $k$, so $y = \frac{k}{x}$. Double $x$ and $y$ halves.

**Changes:** `~ grid to corner` · `+ table with product row` · `+ panel`

**Metrics:** first = 8 · second = 3 · constant = 24 (product)

### Step 8 · Draw it too · insight

**Title:** A curve that never touches the axes

**Scene:** Table shrinks to the top corner. `axes` id `ax2`: x-axis 0 to 24 labelled "workers ($x$)", y-axis 0 to 24 labelled "days ($y$)", ticks every 2 on both. `dot`s at $(1, 24)$, $(2, 12)$, $(3, 8)$, $(4, 6)$, $(6, 4)$, $(8, 3)$, $(12, 2)$, $(24, 1)$, one per table column. A faint `plot` id `curve` of $y = \frac{24}{x}$ through the dots, running off the top of the view near the y-axis. The rectangle from $(0, 0)$ to the dot $(4, 6)$ is shaded and labelled "4 × 6 = 24"; the rectangle to $(8, 3)$ is outlined and labelled "8 × 3 = 24". A `slider` for $k$ under the axes.

**Body:**

Plot the table. These points do not make a straight line: they <b>bend into a curve</b>. Each dot's rectangle, from $(0, 0)$ to the dot, holds $x \times y = 24$ squares: the same 24 blocks of work, reshaped.

The curve never touches the y-axis: 0 workers would never finish. It never touches the x-axis either: more workers make the days smaller and smaller, but $24 \div x$ is never 0. Drag $k$: a bigger job pushes the curve further out, and it still never touches either axis.

**Callout (tip):** Workers come in whole numbers, so only the dots are real answers. The faint curve shows the shape of the pattern.

**Changes:** `+ axes with the table's points, rectangles and the curve y = 24/x` · `+ slider for k`

**Metrics:** first = 8 · second = 3 · constant = 24 (product)

**Interaction:** `slider` $k \in \{12, 24, 36, 48\}$. Each dot moves to $(x, k \div x)$ for $x$ = 1, 2, 3, 4, 6, 8, 12, 24; dots above 24 leave the top of the view. The curve redraws, the two rectangles relabel ($4 \times 3 = 12$ … $4 \times 12 = 48$; $8 \times 1.5 = 12$ … $8 \times 6 = 48$), and metrics show second = $k \div 8$ (1.5, 3, 4.5, 6) and constant = $k$.

### Step 9 · Test it · technique

**Title:** Direct, inverse, or neither?

**Scene:** `toggle` switching between three cases. Each case shows a small `table` and its graph on small `axes`. A: kg 1, 2, 4 | ₹50, ₹100, ₹200; a straight line through $(0, 0)$. B: workers 2, 4, 8 | days 12, 6, 3; a curve. C: taxi km 1, 2, 3 | fare ₹40, ₹60, ₹80; the dots lie on a straight line, and a dashed extension back to the y-axis meets it at $(0, 20)$, not $(0, 0)$. For each, a "second ÷ first" row and a "first × second" row fill in; the constant row gets a green tick. For C, neither row is constant (÷: 40, 30, 26.67; ×: 40, 120, 240), and a red tag says "neither".

**Body:**

To test a table, work out second ÷ first and first × second for each column. If the ratio is constant, it is <b>direct</b>. If the product is constant, it is <b>inverse</b>. If neither stays the same, it is neither.

The taxi fare goes up with distance, and its points even lie on a straight line. But the line meets the y-axis at ₹20, a fixed starting charge, so 2 km does not cost double 1 km. Direct variation needs a straight line <b>through $(0, 0)$</b>.

**Callout (warn):** "Both go up" is not enough for direct variation. Check that the ratio stays the same, or that the straight line passes through $(0, 0)$.

**Changes:** `− curve, table and slider` · `+ three cases with tables and graphs, and a toggle`

**Metrics:** first = 3 · second = 80 · constant = none

**Interaction:** `toggle` A / B / C; the test rows fill in, the graph draws, and the verdict appears.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Side by side: the rice line $y = 50x$ through $(0, 0)$ and the workers curve $y = \frac{24}{x}$ with its 24-square rectangle.

**Body:**

- Direct variation: $y \div x$ stays the same ($k$), so $y = kx$. Double one, double the other.
- Its graph is a straight line through $(0, 0)$.
- Inverse variation: $x \times y$ stays the same ($k$), so $y = \frac{k}{x}$. Double one, halve the other.
- Its graph is a curve that never touches either axis.
- Test a table: is the ratio constant, the product constant, or neither? "Both go up" does not prove direct variation.

**Callout (next):** Next: simple and compound interest, where money grows by a percentage each year.

**Metrics:** first = 8 · second = 3 · constant = 24

## Recap

- Direct: $\frac{y}{x} = k$, so $y = kx$; graph: a straight line through $(0, 0)$.
- Inverse: $x \times y = k$, so $y = \frac{k}{x}$; graph: a curve that never touches the axes.
- Ask "more of one means more or less of the other?", then check the constant.
- Solve by finding $k$ first, then use it.

## Practice

1. 5 kg of apples cost ₹150. How much do 8 kg cost? — **Answer:** ₹240 — _Why:_ direct; $k = 150 \div 5 = 30$ per kg; $8 \times 30 = 240$.
2. 3 workers finish a job in 12 days. How long would 9 workers take? — **Answer:** 4 days — _Why:_ inverse; $k = 3 \times 12 = 36$ worker-days; $36 \div 9 = 4$.
3. Is this direct variation? $x$: 2, 4, 5 · $y$: 10, 20, 25. — **Answer:** Yes, $y = 5x$ — _Why:_ $y \div x = 5$ every time.
4. Is this inverse variation? $x$: 2, 3, 5 · $y$: 30, 20, 12. — **Answer:** Yes, $y = \frac{60}{x}$ — _Why:_ $x \times y = 60$ every time.
5. A graph of $y$ against $x$ is a straight line that meets the y-axis at $(0, 10)$. Is $y$ directly proportional to $x$? — **Answer:** No — _Why:_ when $x = 0$, $y$ is 10, not 0; a direct-variation line must pass through $(0, 0)$.
6. A hostel has enough food for 40 students for 15 days. If 10 more students arrive, how long will the food last? — **Answer:** 12 days — _Why:_ inverse; $40 \times 15 = 600$ student-days; $600 \div 50 = 12$.

## Visuals needed

- `table`: rows that fill in column by column, including a "÷" test row and a "×" test row with a tick or cross verdict.
- `grid`: a rows × columns array of "work blocks" that rearranges into a different rectangle with the same number of cells.
- `axes` + `plot`: first quadrant only, with independent scales on each axis (0–8 by 0–800; 0–24 by 0–24); `plot` draws $y = kx$ as a line from the origin and $y = \frac{k}{x}$ as a faint curve for $x > 0$, clipped at the top of the view; both bound to a `slider` for $k$ with dots that move with it. A dashed extension of a line back to the y-axis (taxi case). Shaded and outlined rectangles from the origin to a chosen dot, with an area label.
- `dot`: data points from a table, moving when $k$ changes.
- Icons: rice sack, workers, wall, taxi on `counter`s.
- `toggle` between three cases; `panel`: standard.

## Next up

`simple-and-compound-interest`: money growing by a percentage each year; simple interest grows in equal steps like a straight line, while compound interest grows faster and faster.
