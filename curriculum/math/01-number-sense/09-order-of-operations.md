---
id: order-of-operations
module: 01-number-sense
title: BODMAS / PEMDAS as an expression tree
summary: Is 2 + 3 × 4 equal to 20 or 14? Build a tree, collapse it from the bottom, and never argue about it again.
level: beginner
minutes: 9
requires: [visual-multiplication, adding-and-subtracting-integers, division-as-sharing, exponents]
curricula:
  [
    CBSE 6,
    CBSE 7,
    ICSE 6,
    Cambridge Lower Secondary 7,
    IGCSE,
    Common Core 5.OA.1,
    Common Core 6.EE.2c
  ]
---

# BODMAS / PEMDAS as an expression tree

## Why this matters

Two friends work out $2 + 3 \times 4$. One gets 20, the other gets 14. Both did the arithmetic correctly, so who is right? Maths needs one agreed order, or the same line would mean different things to different people. In this lesson you see where that order comes from and draw it as a tree.

## Goals

1. Explain why × and ÷ are done before + and − (ticks at step 2)
2. Draw a calculation as an expression tree and collapse it from the bottom (ticks at step 3)
3. Work left to right when operations have the same rank (ticks at step 6)
4. Use BODMAS, BIDMAS or PEMDAS on a long calculation, including negative numbers (ticks at step 9)

## Misconceptions this lesson fixes

- **"Always go left to right"** → $2 + 3 \times 4$ written out as repeated addition is 14, not 20 (step 2).
- **"PEMDAS means always multiply before dividing, and add before subtracting"** → M and D share one rank, A and S share one rank; equal ranks go left to right (step 6).
- **Brackets are decoration** → brackets change the shape of the tree, and so the answer (step 4).

## Metrics (HUD)

| key   | label     | meaning                               |
| ----- | --------- | ------------------------------------- |
| rank  | Doing now | which rank of operation is being done |
| left  | Ops left  | operations still waiting in the tree  |
| value | Value     | the final value of the expression     |

## Storyboard

### Step 1 · The question · problem

**Title:** 20 or 14?

**Scene:** `text` expr centred: "2 + 3 × 4 = ?" (tone unknown). Below it two speech cards: left "Asha: 2 + 3 = 5, then 5 × 4 = 20", right "Ben: 3 × 4 = 12, then 2 + 12 = 14". Both cards neutral.

**Body:**

Asha and Ben both work out $2 + 3 \times 4$. Asha adds first and gets 20. Ben multiplies first and gets 14.

Their arithmetic is correct. They only disagree about <b>which operation to do first</b>. Who is right?

**Changes:** `+ expression 2 + 3 × 4 = ?` · `+ two answer cards`

**Metrics:** rank = ? · left = 2 · value = ?

### Step 2 · Why multiply first · derive

**Title:** A multiplication is a packed-up addition

**Scene:** Answer cards shrink to the side. `counter`s appear: 2 loose apples, then 3 `group` rings of 4 apples each, with the label "3 × 4" over the groups. `panel` line 1: "3 × 4 means 4 + 4 + 4". Line 2: "2 + 3 × 4 = 2 + 4 + 4 + 4 = 14".

**Body:**

Remember what $3 \times 4$ means: 3 groups of 4, or $4 + 4 + 4$. It is a <b>shorthand for one amount</b>, 12.

So $2 + 3 \times 4$ means 2 apples plus three bags of 4. Unpack it: $2 + 4 + 4 + 4 = 14$. Ben is right.

**Callout (insight):** Multiplication is packed-up addition, so it must be unpacked into one number before you add. That is why × comes before +.

**Changes:** `+ 2 loose counters and 3 groups of 4` · `+ panel lines 1–2` · `~ Ben's card turns green`

**Metrics:** rank = × ÷ · left = 2 · value = 14

### Step 3 · The tree · insight

**Title:** Draw it as a tree

**Scene:** Counters removed. `exprTree` tree: root node "+" with left leaf "2" and right child node "×" whose leaves are "3" and "4". Then the "×" node collapses: it and its leaves shrink into a single leaf "12" (tone result). Then the root collapses to "14".

**Body:**

An <b>expression tree</b> shows what is done to what. Numbers sit at the leaves. Each operation joins the two things below it.

The lowest operation is worked out first. "3 × 4" collapses into 12. Then "2 + 12" collapses into 14. You always collapse from the bottom up.

**Changes:** `− counters` · `+ expression tree` · `~ × node collapses to 12, then + node to 14`

**Metrics:** rank = × ÷ · left = 0 · value = 14

### Step 4 · Brackets · explore

**Title:** Brackets reshape the tree

**Scene:** `text` expr changes to "(2 + 3) × 4". `exprTree` redraws: root "×", left child "+" with leaves "2" and "3", right leaf "4". The bracketed part is shaded as one branch. Collapse: "+" → 5, then "×" → 20.

**Body:**

What if Asha really meant "add 2 and 3, then multiply by 4"? She writes <b>brackets</b>: $(2 + 3) \times 4$.

Brackets say "this part is one thing". In the tree, the addition moves to the bottom, so it is done first: $5 \times 4 = 20$.

**Callout (tip):** Brackets are always done first, because whatever is inside them sits lowest in the tree.

**Changes:** `~ expression gains brackets` · `~ tree changes shape` · `~ value becomes 20`

**Metrics:** rank = brackets · left = 0 · value = 20

### Step 5 · Same rank · predict

**Title:** What is 12 ÷ 3 × 2?

**Scene:** `text` expr: "12 ÷ 3 × 2 = ?" (tone unknown). On reveal, `exprTree` appears: root "×" with left child "÷" (leaves 12, 3) and right leaf "2". Collapse: ÷ → 4, then × → 8.

**Body:**

Multiplication and division are partners: each one undoes the other. So neither one outranks the other. They have the <b>same rank</b>.

When operations share a rank, you work <b>from left to right</b>, the way you read: $12 \div 3 = 4$, then $4 \times 2 = 8$.

**Changes:** `~ new expression 12 ÷ 3 × 2` · `+ tree with ÷ lower than ×`

**Metrics:** rank = × ÷ · left = 0 · value = 8

**Interaction:** `predict`: "What is 12 ÷ 3 × 2?" Choices: 8 · 2. Correct: 8. Hint for 2: "That multiplies first: 12 ÷ 6. But × and ÷ have the same rank, so go left to right: divide by 3 first."

### Step 6 · Why left to right · derive

**Title:** Walk it on the number line

**Scene:** `exprTree` removed. `numberLine` from 0 to 12. `text` expr: "10 − 4 + 3". `dot` at 10 (tone given), `jump` left 4 to 6 labelled "−4", then `jump` right 3 to 9 labelled "+3", final `dot` at 9 (tone result). A ghost wrong path, faded and crossed: "10 − 7 = 3 ✗" (tone error).

**Body:**

Each step of $10 - 4 + 3$ is an instruction to walk. Start at 10, walk 4 left to 6, then 3 right to <b>9</b>.

If you added first you would do $10 - 7 = 3$. But that walks 7 left, which nobody asked for. The minus sign belongs to the 4 only, and the plus sign belongs to the 3.

**Callout (warn):** PEMDAS does not mean "multiply before divide" or "add before subtract". M and D share a rank. A and S share a rank. Within a rank, go left to right.

**Changes:** `− tree` · `+ number line with two jumps` · `+ crossed-out wrong answer 3`

**Metrics:** rank = + − · left = 0 · value = 9

### Step 7 · The names · technique

**Title:** BODMAS, BIDMAS and PEMDAS are the same ladder

**Scene:** A four-rung ladder drawn as a `table` with four rows, top to bottom: "1 · Brackets / Parentheses", "2 · Orders / Indices / Exponents (powers)", "3 · × and ÷, left to right", "4 · + and −, left to right". Beside it three `text` labels: "BODMAS (India, UK)", "BIDMAS (UK)", "PEMDAS (USA)" with arrows to the matching rungs.

**Body:**

Different countries use different memory words for the same order. <b>BODMAS</b>: Brackets, Orders, Division and Multiplication, Addition and Subtraction. <b>BIDMAS</b> says Indices instead of Orders. <b>PEMDAS</b>: Parentheses, Exponents, Multiplication and Division, Addition and Subtraction.

"Orders", "indices" and "exponents" all mean <b>powers</b>, which you met in the powers lesson: $2^3 = 2 \times 2 \times 2 = 8$. A power is packed-up multiplication, so it is unpacked first, before × and ÷: $3 \times 2^2 = 3 \times 4 = 12$, not $6^2 = 36$.

**Callout (concept):** Every name gives four ranks, not six. Rungs 3 and 4 each hold two partners.

**Changes:** `− number line` · `+ four-rung ladder` · `+ three memory words`

**Metrics:** rank = ? · left = ? · value = ?

### Step 8 · A long one · technique

**Title:** Collapse a big tree, one node at a time

**Scene:** `text` expr: "20 − 2 × (3 + 4) + 6 ÷ 2". `exprTree`: root "+" with left child "−" and right child "÷" (leaves 6, 2). The "−" node has left leaf "20" and right child "×" (left leaf 2, right child "+" with leaves 3, 4). Nodes collapse in order, each one highlighted as it goes: (3 + 4) → 7; 2 × 7 → 14; 6 ÷ 2 → 3; 20 − 14 → 6; 6 + 3 → 9. `panel` mirrors each line: "20 − 2 × 7 + 6 ÷ 2" → "20 − 14 + 3" → "6 + 3" → "9".

**Body:**

Brackets first: $3 + 4 = 7$. Then the × and ÷: $2 \times 7 = 14$ and $6 \div 2 = 3$. That leaves $20 - 14 + 3$.

Now only + and − are left, so go left to right: $20 - 14 = 6$, then $6 + 3 = 9$. The answer is <b>9</b>. Each line of working is the tree with one more node collapsed.

**Changes:** `~ new expression and tree` · `~ nodes collapse one by one` · `+ panel lines`

**Metrics:** rank = + − · left = 0 · value = 9

**Interaction:** `tap`: the learner taps the node that should collapse next. A correct tap collapses it; a wrong tap shakes the node with the hint "Something below this must be worked out first" or "These are the same rank: which is further left?".

### Step 9 · Negative numbers · explore

**Title:** The ladder works for negatives too

**Scene:** `text` expr: "8 − 2 × (−3)". `exprTree`: root "−" with left leaf "8" and right child "×" (leaves 2 and −3). Collapse: 2 × (−3) → −6; then 8 − (−6) → 14. `panel`: "8 − 2 × (−3) = 8 − (−6) = 8 + 6 = 14".

**Body:**

The same ranks hold with negative numbers. First the multiplication: $2 \times (-3) = -6$.

Then $8 - (-6)$. Taking away a negative is the same as adding, so it is $8 + 6 = 14$. The brackets around $-3$ only keep its minus sign from looking like a subtraction.

**Changes:** `~ new expression with a negative number` · `~ tree collapses to 14`

**Metrics:** rank = + − · left = 0 · value = 14

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The ladder from step 7 next to the collapsed tree for "2 + 3 × 4 = 14".

**Body:**

- × and ÷ are packed-up + and −, so they are done first.
- Brackets go first of all; powers (packed-up ×) come next.
- Equal ranks (× with ÷, + with −) go left to right.
- An expression tree is collapsed from the bottom up.
- BODMAS, BIDMAS and PEMDAS are three names for the same four-rung ladder.

**Callout (next):** Next: divisibility rules, quick tests that tell you if a number shares out evenly.

**Changes:** `~ summary view`

**Metrics:** rank = done · left = 0 · value = 14

## Recap

- Brackets → powers → × and ÷ → + and −.
- × and ÷ share a rank; + and − share a rank. Equal ranks: left to right.
- Draw a tree; collapse it from the bottom up.
- BODMAS = BIDMAS = PEMDAS.

## Practice

1. $5 + 2 \times 3$ — **Answer:** 11 — _Why:_ $2 \times 3 = 6$ first, then $5 + 6 = 11$.
2. $(5 + 2) \times 3$ — **Answer:** 21 — _Why:_ brackets first: $7 \times 3 = 21$.
3. $18 \div 3 \times 2$ — **Answer:** 12 — _Why:_ same rank, left to right: $18 \div 3 = 6$, then $6 \times 2 = 12$.
4. $20 - 2^2 \times (4 + 2) \div 8$ — **Answer:** 17 — _Why:_ brackets: $4 + 2 = 6$; power: $2^2 = 4$; then left to right, $4 \times 6 = 24$ and $24 \div 8 = 3$; last, $20 - 3 = 17$.
5. You buy 3 notebooks at ₹40 each and 2 pens at ₹15 each, and pay with ₹200. Write one calculation for your change and work it out. — **Answer:** $200 - (3 \times 40 + 2 \times 15) = 50$, so ₹50 — _Why:_ $120 + 30 = 150$ inside the brackets, then $200 - 150 = 50$.

## Visuals needed

- `exprTree`: binary tree of operation nodes and number leaves; nodes collapse bottom-up into a result leaf with animation; highlight the next node; bracketed branch shading; tap-to-collapse with wrong-tap hints.
- `counter`, `group`: apples and bags for the "packed-up addition" step.
- `numberLine`, `dot`, `jump`: the 10 − 4 + 3 walk with a faded wrong path.
- `table`: the four-rung ladder of ranks.
- `panel`: one line per collapsed node.

## Next up

`divisibility-rules`: quick tests on the digits of a number that tell you whether a division will leave no remainder.
