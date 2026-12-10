---
id: matrices
module: 09-sequences-vectors-matrices
title: 'Matrices: adding and multiplying'
summary: Work out two friends' bills at two cafés in one go, and see why matrix order matters.
level: advanced
minutes: 9
requires: [vectors]
curricula: [CBSE 12, ICSE 10, A-level Further Maths, IB DP AI HL, Common Core HSN-VM.C.6–9 (+)]
---

# Matrices: adding and multiplying

## Why this matters

Two friends order tea and samosas. Two cafés charge different prices. Who pays what, where? You can keep all those numbers in neat grids called matrices, and one multiplication gives every bill at once. The way matrices multiply looks strange at first, but the bills show exactly why it works that way.

## Goals

1. Read a matrix: rows, columns, size (ticks at step 2)
2. Add matrices and multiply them by a number (ticks at step 3)
3. Multiply a matrix by a column: row times column (ticks at step 4)
4. Multiply two matrices, and know that $AB \ne BA$ in general (ticks at step 7)

## Misconceptions this lesson fixes

- **"Multiply matrices by multiplying matching entries"** → a bill needs quantity × price for every item, added up: row times column (step 4).
- **"$AB = BA$, like ordinary numbers"** → swapping the order gives different, even meaningless, numbers (step 7).

## Metrics (HUD)

| key  | label       | meaning                              |
| ---- | ----------- | ------------------------------------ |
| size | Size        | rows × columns of the current matrix |
| asha | Asha's bill | what Asha pays (at café 1)           |
| ben  | Ben's bill  | what Ben pays (at café 1)            |

## Storyboard

### Step 1 · The question · problem

**Title:** Who pays what?

**Scene:** Two order cards at left (x ≈ 80–300): "Asha: 2 teas, 3 samosas", "Ben: 1 tea, 4 samosas", with tea-cup and samosa `counter` icons. A price board at right (x ≈ 520–760): "Café 1: tea ₹10, samosa ₹15". `text` below: "Asha pays ₹? Ben pays ₹?".

**Body:**

Asha orders 2 teas and 3 samosas. Ben orders 1 tea and 4 samosas. At Café 1, tea costs ₹10 and a samosa costs ₹15.

How much does each of them pay? Then: what if they go to a second café with different prices?

**Changes:** `+ order cards` · `+ price board` · `+ question`

**Metrics:** size = ? · asha = ? · ben = ?

### Step 2 · A grid of numbers · explore

**Title:** Put the orders in a matrix

**Scene:** Order cards slide into a `table` without borders that becomes a matrix with brackets: $Q = \begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}$. Row labels "Asha", "Ben" on the left; column labels "tea", "samosa" on top. Row 2 briefly highlights, then column 1.

**Body:**

Write the orders as a rectangle of numbers. Each <b>row</b> is a person; each <b>column</b> is an item. A rectangle of numbers like this is a <b>matrix</b>.

This one has 2 rows and 2 columns, so its <b>size</b> is $2 \times 2$ (rows first). The number in row 2, column 1 is 1: Ben's teas.

**Changes:** `~ order cards → matrix Q with labels`

**Metrics:** size = 2 × 2 · asha = ? · ben = ?

### Step 3 · Adding · technique

**Title:** Add matching entries

**Scene:** Q labelled "Monday". A second matrix "Tuesday" $\begin{pmatrix} 1 & 1 \\ 2 & 0 \end{pmatrix}$ beside it, then "=" and the sum $\begin{pmatrix} 3 & 4 \\ 3 & 4 \end{pmatrix}$, each entry animating from its two sources. Below: "2 × Monday = $\begin{pmatrix} 4 & 6 \\ 2 & 8 \end{pmatrix}$".

**Body:**

On Tuesday they order again. To get the total for both days, add the entries in <b>matching places</b>: Asha's teas with Asha's teas, and so on. You can only add matrices of the same size.

If they order exactly double on another day, multiply <b>every</b> entry by 2.

**Changes:** `+ Tuesday matrix` · `+ sum matrix` · `+ doubled matrix`

**Metrics:** size = 2 × 2 · asha = ? · ben = ?

### Step 4 · Row times column · derive

**Title:** A bill is a row times a column

**Scene:** Tuesday and sum removed. Q on the left, price column $\begin{pmatrix} 10 \\ 15 \end{pmatrix}$ ("Café 1") on the right. Asha's row (2, 3) glows; it swings down beside the price column so 2 pairs with 10 and 3 pairs with 15. `panel`: "Asha: $2 \times 10 + 3 \times 15 = 20 + 45 = 65$".

**Body:**

Asha's bill: 2 teas at ₹10 plus 3 samosas at ₹15. That is $2 \times 10 + 3 \times 15 = $ <b>₹65</b>.

Look at what we did: take Asha's <b>row</b>, pair each number with the matching number in the price <b>column</b>, multiply the pairs and add. This is how a matrix multiplies a column.

**Changes:** `− Tuesday and sum` · `+ price column` · `+ row-to-column pairing animation` · `+ panel`

**Metrics:** size = 2 × 2 · asha = 65 · ben = ?

### Step 5 · Predict · predict

**Title:** Ben's bill

**Scene:** Ben's row (1, 4) glows; the result column $\begin{pmatrix} 65 \\ ? \end{pmatrix}$ appears after "=".

**Body:**

Now Ben's row. Pair it with the price column the same way.

**Changes:** `~ highlight Ben's row` · `+ result column`

**Metrics:** size = 2 × 2 · asha = 65 · ben = ?

**Interaction:** `predict`: "What does Ben pay?" Choices: **₹70** (correct), ₹55, ₹25. Hints: ₹55 → "That pairs Ben's tea with the samosa price. Match tea with tea: 1 × 10." · ₹25 → "That adds the prices once each. Multiply by how many he bought." Reveal: "$1 \times 10 + 4 \times 15 = 70$"; result column $\begin{pmatrix} 65 \\ 70 \end{pmatrix}$; the full line reads $\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} 10 \\ 15 \end{pmatrix} = \begin{pmatrix} 65 \\ 70 \end{pmatrix}$.

### Step 6 · Two cafés · technique

**Title:** Multiply two matrices

**Scene:** The price column grows a second column for "Café 2: tea ₹12, samosa ₹12": $P = \begin{pmatrix} 10 & 12 \\ 15 & 12 \end{pmatrix}$. The answer grows to $QP = \begin{pmatrix} 65 & 60 \\ 70 & 60 \end{pmatrix}$, row labels Asha/Ben, column labels Café 1/Café 2. The entry "row 1, column 2" (60) highlights with its row (2, 3) and column (12, 12): "$2 \times 12 + 3 \times 12 = 60$".

**Body:**

Add Café 2's prices as a second column. Now each answer is <b>one person's row times one café's column</b>: the entry in row $r$, column $c$ uses row $r$ of the left matrix and column $c$ of the right.

Asha at Café 2: $2 \times 12 + 3 \times 12 = 60$. Café 2 is cheaper for both of them.

**Callout (concept):** To multiply, the rows of the left matrix must be as long as the columns of the right one: ($2 \times$ <b>2</b>) times (<b>2</b> $\times 2$). The outer numbers give the answer's size.

**Changes:** `~ price column → 2 × 2 price matrix P` · `~ result → 2 × 2` · `+ highlight of one entry`

**Metrics:** size = 2 × 2 · asha = 65 · ben = 70

**Interaction:** `tap`: tap any entry of QP to see its row and column light up and its sum written out.

### Step 7 · Order matters · insight

**Title:** $PQ$ is not $QP$

**Scene:** Two products side by side. Left: $QP = \begin{pmatrix} 65 & 60 \\ 70 & 60 \end{pmatrix}$ (tone `result`, labels "bills"). Right: $PQ = \begin{pmatrix} 10 & 12 \\ 15 & 12 \end{pmatrix}\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix} = \begin{pmatrix} 32 & 78 \\ 42 & 93 \end{pmatrix}$ (tone `error`, label "?"). Entry 32 expands: "$10 \times 2 + 12 \times 1$ = tea price at Café 1 × Asha's teas + tea price at Café 2 × Ben's teas".

**Body:**

With ordinary numbers, $3 \times 5 = 5 \times 3$. With matrices, swap the order and you get <b>different numbers</b>. $PQ$ mixes Café 1's tea price with Asha's order and Café 2's tea price with Ben's: it is not anyone's bill.

**Callout (warn):** In general $AB \ne BA$. Always keep matrices in the order the problem needs. (Sometimes one order is not even possible, when the sizes do not fit.)

**Changes:** `+ PQ product` · `+ breakdown of entry 32`

**Metrics:** size = 2 × 2 · asha = 65 · ben = 70

### Step 8 · The "do nothing" matrix · insight

**Title:** The identity matrix

**Scene:** $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$. `panel`: "$IQ = Q$", "$QI = Q$", worked entry: "row 1 of I × column 1 of Q = $1 \times 2 + 0 \times 1 = 2$".

**Body:**

The matrix with 1s down the diagonal and 0s elsewhere is the <b>identity matrix</b> $I$. Multiplying by it changes nothing, from either side: $IQ = QI = Q$.

It plays the part that the number 1 plays in ordinary multiplication.

**Changes:** `− PQ` · `+ identity matrix and checks`

**Metrics:** size = 2 × 2 · asha = 65 · ben = 70

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** $\begin{pmatrix} 2 & 3 \\ 1 & 4 \end{pmatrix}\begin{pmatrix} 10 & 12 \\ 15 & 12 \end{pmatrix} = \begin{pmatrix} 65 & 60 \\ 70 & 60 \end{pmatrix}$ with row/column labels, one entry's row and column highlighted.

**Body:**

- A <b>matrix</b> is a rectangle of numbers; size = rows × columns.
- Add (same size): add matching entries. Multiply by a number: multiply every entry.
- Multiply matrices: entry (row $r$, column $c$) = row $r$ of the left times column $c$ of the right, pair up, multiply, add.
- <b>$AB \ne BA$</b> in general. $I$ leaves any matrix unchanged.

**Callout (next):** Next: a $2 \times 2$ matrix can move every point of the plane. Its columns tell you exactly how.

**Changes:** `− identity` · `+ summary product`

**Metrics:** size = 2 × 2 · asha = 65 · ben = 70

## Recap

- Matrix: rows × columns.
- $A + B$: add matching entries (same size only); $kA$: multiply every entry.
- $AB$: row of $A$ times column of $B$ for each entry; needs (columns of $A$) = (rows of $B$).
- $AB \ne BA$ in general; $IA = AI = A$.

## Practice

1. Work out $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} + \begin{pmatrix} 5 & 0 \\ 1 & 2 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 6 & 2 \\ 4 & 6 \end{pmatrix}$ — _Why:_ add matching entries.
2. Work out $3\begin{pmatrix} 2 & -1 \\ 0 & 4 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 6 & -3 \\ 0 & 12 \end{pmatrix}$ — _Why:_ multiply every entry by 3.
3. Work out $\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 4 \\ 5 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 13 \\ 15 \end{pmatrix}$ — _Why:_ $2 \times 4 + 1 \times 5 = 13$; $0 \times 4 + 3 \times 5 = 15$.
4. Let $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Find $AS$ and $SA$. — **Answer:** $AS = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$, $SA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$ — _Why:_ $AS$ swaps $A$'s columns, $SA$ swaps its rows, so they differ.
5. Family A buys 5 kg rice, 2 kg dal, 1 L oil; family B buys 3 kg rice, 1 kg dal, 2 L oil. Prices: rice ₹50/kg, dal ₹120/kg, oil ₹150/L. Use a matrix product to find both bills. — **Answer:** A ₹640, B ₹570 — _Why:_ $\begin{pmatrix} 5 & 2 & 1 \\ 3 & 1 & 2 \end{pmatrix}\begin{pmatrix} 50 \\ 120 \\ 150 \end{pmatrix}$: $250 + 240 + 150 = 640$; $150 + 120 + 300 = 570$.

## Visuals needed

- New: `matrix`: a bracketed grid of entries (any size up to 3 × 3, plus columns), with optional row/column labels outside the brackets, per-entry highlight, row/column highlight, and an animation that swings a row down beside a column to pair entries. (The vocabulary's `matrixGrid` is the transformed grid of lines, a different thing.)
- `counter`: tea-cup and samosa icons.
- `table`: order cards morphing into a matrix (can be replaced by the `matrix` entity).
- `panel`: up to 3 lines with the written-out sums.
- `tap` interaction on matrix entries.

## Next up

`matrices-as-transformations`: a $2 \times 2$ matrix moves the whole grid, and its columns show where the basic arrows land.
