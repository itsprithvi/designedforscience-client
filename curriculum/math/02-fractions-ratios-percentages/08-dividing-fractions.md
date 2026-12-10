---
id: dividing-fractions
module: 02-fractions-ratios-percentages
title: 'Dividing fractions: why we flip'
summary: How many halves fit in 3? Answer that, and "flip and multiply" stops being magic.
level: beginner
minutes: 10
requires: [multiplying-fractions]
curricula: [CBSE 6–7, ICSE 7, IGCSE, IB MYP 1–2, Common Core 5.NF.7, 6.NS.1]
---

# Dividing fractions: why we flip

## Why this matters

You have 3 pizzas and each person eats $\frac{1}{2}$ a pizza. How many people can you feed? That is $3 \div \frac{1}{2}$, and the answer is 6, not $1\frac{1}{2}$. In class you may have been told "flip the second fraction and multiply". This lesson shows **why** that works.

## Goals

1. Division asks "how many of these fit into that?" (ticks at step 2)
2. Dividing by $\frac{1}{2}$ is the same as multiplying by 2 (ticks at step 5)
3. Dividing by any fraction = multiplying by its reciprocal, with a reason (ticks at step 6)
4. Check a division by multiplying back (ticks at step 8)

## Misconceptions this lesson fixes

- **"$3 \div \frac{1}{2}$ means half of 3"** → half of 3 is $3 \div 2$; $3 \div \frac{1}{2}$ asks how many halves fit in 3 (step 3).
- **"Dividing always makes a number smaller"** → dividing by a number between 0 and 1 gives a bigger answer (steps 3–4).
- **"Flip and multiply is a trick to memorise"** → it is counting: how many unit pieces fit, then group them (steps 5–6).

## Metrics (HUD)

| key     | label        | meaning                    |
| ------- | ------------ | -------------------------- |
| amount  | Amount       | what we are dividing up    |
| size    | Group size   | the size of each group     |
| howMany | How many fit | the answer to the division |

## Storyboard

### Step 1 · The question · problem

**Title:** Three pizzas, half a pizza each

**Scene:** Three `pie`s ids `p1`–`p3`, each whole, in a row. A row of 8 hungry `counter`s (faces) with "?" on them: more than can be fed, so the count does not give away the answer. `text` id `q`: "$3 \div \frac{1}{2} = ?$" (tone unknown).

**Body:**

You have 3 pizzas. Each person eats exactly $\frac{1}{2}$ a pizza.

How many people can you feed? This is a division: $3 \div \frac{1}{2}$. Before working it out, think about what division really asks.

**Changes:** `+ 3 pizzas` · `+ faces` · `+ question`

**Metrics:** amount = 3 · size = 1/2 · howMany = ?

### Step 2 · What ÷ asks · explore

**Title:** Division asks "how many fit?"

**Scene:** Pizzas shrink to the top. `numberLine` id `line` from 0 to 6. Three `jump`s of length 2 from 0 to 6, numbered 1, 2, 3. `panel`: "$6 \div 2$ = how many 2s fit in 6? → 3".

**Body:**

You know $6 \div 2 = 3$. One way to read it: <b>how many 2s fit into 6?</b> Jump along in steps of 2 from 0, and count the jumps until you reach 6.

That reading works for fractions too. $3 \div \frac{1}{2}$ asks: how many halves fit into 3?

**Callout (concept):** $a \div b$ = how many groups of size $b$ fit into $a$.

**Changes:** `+ number line 0–6` · `+ 3 jumps of 2` · `+ panel`

**Metrics:** amount = 6 · size = 2 · howMany = 3

### Step 3 · Guess first · predict

**Title:** How many halves fit in 3?

**Scene:** Number line changes to 0–3 with half ticks (no jumps yet). Pizzas visible above.

**Body:**

Now the real question: how many halves fit into 3? Choose before the jumps appear.

**Callout (warn):** Dividing by $\frac{1}{2}$ is not the same as halving. Halving is dividing by 2.

**Changes:** `~ number line 0–3 with half ticks` · `− jumps of 2`

**Metrics:** amount = 3 · size = 1/2 · howMany = ?

**Interaction:** `predict`: "$3 \div \frac{1}{2} = ?$" Choices: **6** (correct) · $1\frac{1}{2}$ — hint: "$1\frac{1}{2}$ is half of 3. That answers $3 \div 2$. How many half-pizzas can you cut from 3 pizzas?" · 3 — hint: "Each pizza gives more than one half." · $\frac{1}{6}$ — hint: "Count the pieces: will there be fewer than 1?" Reveal: next step.

### Step 4 · Cut and count · explore

**Title:** Six halves fit in three

**Scene:** Each `pie` is cut into 2 halves: 6 half-pizzas. On the number line, 6 `jump`s of $\frac{1}{2}$ from 0 to 3, numbered 1–6. Six faces each receive a half.

**Body:**

Cut each pizza in half. Each pizza gives 2 halves, so 3 pizzas give <b>6 halves</b>. You can feed 6 people.

The number line agrees: 6 jumps of $\frac{1}{2}$ take you from 0 to 3. So $3 \div \frac{1}{2} = 6$. The answer is bigger than 3, because the pieces are small.

**Changes:** `~ pizzas cut into halves` · `+ 6 half-jumps` · `~ faces fed`

**Metrics:** amount = 3 · size = 1/2 · howMany = 6

### Step 5 · The pattern · derive

**Title:** Why dividing by a half doubles

**Scene:** `table` id `pat` with rows: "$3 \div \frac{1}{2}$ | halves in 1 whole: 2 | $3 \times 2 = 6$", "$3 \div \frac{1}{3}$ | thirds in 1 whole: 3 | $3 \times 3 = 9$", "$3 \div \frac{1}{4}$ | quarters in 1 whole: 4 | $3 \times 4 = 12$". The number line re-cuts for each row as it is revealed.

**Body:**

Why 6? Each whole holds 2 halves, so 3 wholes hold $3 \times 2$ halves. In the same way, each whole holds 3 thirds, so $3 \div \frac{1}{3} = 3 \times 3 = 9$.

So <b>dividing by $\frac{1}{2}$ is the same as multiplying by 2</b>, and dividing by $\frac{1}{4}$ is the same as multiplying by 4.

**Changes:** `− pizzas` · `+ pattern table` · `~ number line re-cut per row`

**Metrics:** amount = 3 · size = 1/3 · howMany = 9

### Step 6 · Any fraction · derive

**Title:** How many two-thirds fit in 4?

**Scene:** Table removed. `numberLine` 0–4 in thirds. First, 12 small `jump`s of $\frac{1}{3}$ (light). Then `group` brackets pair them up: 6 jumps of $\frac{2}{3}$ (bold), numbered 1–6. `panel`: "thirds in 4: $4 \times 3 = 12$", "groups of 2 thirds: $12 \div 2 = 6$", "$4 \div \frac{2}{3} = 4 \times 3 \div 2 = 4 \times \frac{3}{2} = 6$".

**Body:**

Now divide by a fraction with a top bigger than 1: $4 \div \frac{2}{3}$. First count thirds: 4 wholes hold $4 \times 3 = 12$ thirds. Then put them in groups of 2 thirds: $12 \div 2 = 6$ groups.

You multiplied by 3, then divided by 2. That is the same as multiplying by $\frac{3}{2}$. The fraction $\frac{3}{2}$ is $\frac{2}{3}$ <b>flipped</b>. It is called the <b>reciprocal</b> of $\frac{2}{3}$.

**Callout (concept):** Dividing by $\frac{a}{b}$ = multiplying by its reciprocal $\frac{b}{a}$. The bottom $b$ counts pieces; the top $a$ groups them.

**Changes:** `~ number line 0–4 in thirds` · `+ 12 small jumps grouped into 6` · `+ panel`

**Metrics:** amount = 4 · size = 2/3 · howMany = 6

### Step 7 · Fraction ÷ fraction · technique

**Title:** How many eighths fit in three quarters?

**Scene:** `numberLine` 0–1 cut into eighths, with a bold mark at $\frac{3}{4}$ (= $\frac{6}{8}$). 6 `jump`s of $\frac{1}{8}$ from 0 to $\frac{3}{4}$. `panel`: "$\frac{3}{4} \div \frac{1}{8} = \frac{3}{4} \times \frac{8}{1} = \frac{24}{4} = 6$".

**Body:**

It also works when both are fractions. A ribbon is $\frac{3}{4}$ m long. How many pieces $\frac{1}{8}$ m long can you cut? The number line shows <b>6</b> eighths fit in $\frac{3}{4}$.

With the rule: $\frac{3}{4} \times \frac{8}{1} = \frac{24}{4}$. 24 quarters make 6 wholes, so the answer is 6. The picture and the rule agree.

**Changes:** `~ number line 0–1 in eighths` · `+ 6 jumps` · `~ panel`

**Metrics:** amount = 3/4 · size = 1/8 · howMany = 6

### Step 8 · Check it · insight

**Title:** Multiply back to check

**Scene:** Number line from step 6 returns (0–4 in thirds) with the 6 bold jumps of $\frac{2}{3}$. `panel`: "$6 \times \frac{2}{3} = \frac{12}{3} = 4$ ✓".

**Body:**

Division undoes multiplication. If 6 groups of $\frac{2}{3}$ fit in 4, then 6 groups of $\frac{2}{3}$ should make 4.

$6 \times \frac{2}{3} = \frac{12}{3}$, and 12 thirds are 4 wholes. ✓ You can check any fraction division this way.

**Changes:** `~ back to 0–4 line` · `~ panel check`

**Metrics:** amount = 4 · size = 2/3 · howMany = 6

### Step 9 · Divide by a whole number · insight

**Title:** Share half a pizza among 3

**Scene:** One `pie` with one half shaded; the half is cut into 3 equal slices, one highlighted. `panel`: "$\frac{1}{2} \div 3 = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$". A whole pie outline shows that the highlighted slice is $\frac{1}{6}$ of a whole.

**Body:**

The same rule works when you divide by a whole number. Write 3 as $\frac{3}{1}$; its reciprocal is $\frac{1}{3}$.

So $\frac{1}{2} \div 3 = \frac{1}{2} \times \frac{1}{3} = \frac{1}{6}$. The picture agrees: half a pizza shared among 3 people gives each <b>$\frac{1}{6}$</b> of a pizza.

**Changes:** `− number line` · `+ half pizza cut into 3`

**Metrics:** amount = 1/2 · size = 3 · howMany = 1/6

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 0–3 number line with 6 half-jumps and the `text` "$3 \div \frac{1}{2} = 3 \times 2 = 6$".

**Body:**

- $a \div b$ asks: how many $b$s fit into $a$?
- Dividing by $\frac{1}{2}$ doubles: each whole holds 2 halves.
- Dividing by $\frac{a}{b}$ = multiplying by the reciprocal $\frac{b}{a}$.
- Dividing by a number between 0 and 1 gives a bigger answer.
- Check by multiplying back.

**Callout (next):** Later: powers like $2^{-1} = \frac{1}{2}$, where dividing by fractions comes back.

**Metrics:** amount = 3 · size = 1/2 · howMany = 6

## Recap

- Division = "how many fit?"
- $\div \frac{1}{n}$ = $\times n$.
- $\div \frac{a}{b}$ = $\times \frac{b}{a}$ (count $b$-ths, then group them in $a$s).
- Answer × divisor = the starting amount.

## Practice

1. $2 \div \frac{1}{4}$ — **Answer:** 8 — _Why:_ each whole holds 4 quarters, so $2 \times 4 = 8$.
2. $5 \div \frac{1}{3}$ — **Answer:** 15 — _Why:_ $5 \times 3 = 15$ thirds.
3. $\frac{1}{4} \div 2$ — **Answer:** $\frac{1}{8}$ — _Why:_ $\frac{1}{4} \times \frac{1}{2} = \frac{1}{8}$.
4. $6 \div \frac{3}{4}$ — **Answer:** 8 — _Why:_ $6 \times \frac{4}{3} = \frac{24}{3} = 8$ (24 quarters in groups of 3).
5. A 9 m rope is cut into pieces each $\frac{3}{4}$ m long. How many pieces? — **Answer:** 12 — _Why:_ $9 \times \frac{4}{3} = \frac{36}{3} = 12$; check: $12 \times \frac{3}{4} = 9$.

## Visuals needed

- `pie`: pizzas cut into halves; a half cut into 3 slices.
- `numberLine`: ranges 0–6, 0–3, 0–4, 0–1 with changing fractional ticks.
- `jump`: many small jumps, numbered; light vs bold styles; a `group` bracket that gathers several small jumps into one bigger jump.
- `table`: pattern table revealed row by row.
- `counter` (faces), `panel`, `text`: standard.

## Next up

`laws-of-exponents`: dividing powers and negative powers lead to fractions like $\frac{1}{8}$, and dividing by a fraction is part of the toolkit.
