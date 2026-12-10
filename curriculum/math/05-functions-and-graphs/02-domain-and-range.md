---
id: domain-and-range
module: 05-functions-and-graphs
title: Domain, codomain and range
summary: Every function has inputs it accepts, outputs it promises, and outputs it really makes, and a graph shows all three as shadows.
level: intermediate
minutes: 9
requires: [what-is-a-function, the-cartesian-plane]
curricula:
  [CBSE 11, ICSE 11, IGCSE Extended, IB MYP 5, Common Core HSF-IF.A.1, Common Core HSF-IF.B.5]
---

# Domain, codomain and range

## Why this matters

A pizza shop sells boxes of 1, 2, 3 or 4 pizzas at $5 each. Can you order 2.5 pizzas? Could your bill be $12? Every function comes with limits like these: which inputs it accepts, and which outputs it can really produce. Knowing them stops you asking a function questions it cannot answer.

## Goals

1. Name the domain (allowed inputs) of a function, including inputs a rule cannot accept (ticks at step 5)
2. Tell the codomain (allowed outputs) from the range (outputs actually produced) (ticks at step 4)
3. Read domain and range from a graph as shadows on the axes (ticks at step 7)

## Misconceptions this lesson fixes

- **"Range means biggest minus smallest"** → that is the range in statistics; here it is the whole set of outputs (step 8).
- **"Range and codomain are the same thing"** → the range sits inside the codomain and can be smaller (step 4).
- **"You can put any number into any function"** → 12 ÷ x has no output at x = 0 (step 5).

## Metrics (HUD)

| key      | label    | meaning                    |
| -------- | -------- | -------------------------- |
| domain   | Domain   | inputs allowed             |
| codomain | Codomain | outputs allowed (declared) |
| range    | Range    | outputs actually produced  |

## Storyboard

### Step 1 · The question · problem

**Title:** Can the bill be $12?

**Scene:** A pizza `machine` id `m` labelled "cost = 5 × n", input funnel with "n pizzas", output "$ ?". Two question bubbles (`text`): "Order 2.5 pizzas?" and "Bill of $12?", both tone `unknown`.

**Body:**

A pizza shop sells boxes of 1, 2, 3 or 4 pizzas. Each pizza costs $5, so the cost is $c(n) = 5n$, where n is the number of pizzas.

Can you order 2.5 pizzas? Could your bill ever be $12? Let's find out which inputs and outputs this function really has.

**Changes:** `+ pizza machine` · `+ two questions`

**Metrics:** domain = ? · codomain = ? · range = ?

### Step 2 · Allowed inputs · explore

**Title:** The domain: what can go in

**Scene:** `mapping` id `map`: left oval labelled "Domain" containing 1, 2, 3, 4. The value 2.5 sits outside the oval, greyed and crossed. The right oval is empty for now.

**Body:**

The shop only sells boxes of 1, 2, 3 or 4. So the only inputs this function accepts are 1, 2, 3 and 4.

The set (collection) of all allowed inputs is the <b>domain</b>. We write it with curly brackets: {1, 2, 3, 4}. 2.5 is not in the domain, so you cannot order 2.5 pizzas here.

**Changes:** `+ domain oval {1, 2, 3, 4}` · `+ 2.5 crossed out`

**Metrics:** domain = {1, 2, 3, 4} · codomain = ? · range = ?

### Step 3 · Allowed outputs · explore

**Title:** The codomain: where outputs are allowed to land

**Scene:** The right oval fills with a long strip of whole numbers 0, 1, 2, … 25, … (fading off), labelled "Codomain: whole numbers of dollars". Arrows from the domain: 1 → 5, 2 → 10, 3 → 15, 4 → 20.

**Body:**

The shop's bills are always whole numbers of dollars. So we say the outputs belong to the whole numbers 0, 1, 2, 3, …. This chosen set of allowed outputs is called the <b>codomain</b>.

Now follow the arrows: 1 → 5, 2 → 10, 3 → 15, 4 → 20. Every arrow lands somewhere in the codomain.

**Changes:** `+ codomain oval of whole numbers` · `+ four arrows`

**Metrics:** domain = {1, 2, 3, 4} · codomain = whole numbers · range = ?

### Step 4 · What really comes out · predict

**Title:** The range: outputs you actually get

**Scene:** Inside the codomain oval, the four hit values 5, 10, 15, 20 glow and are ringed together with a `group` labelled "Range". Three test tags: "$12", "$15", "$25". After the reveal, $15 is ticked; $12 and $25 are crossed.

**Body:**

Which of these bills can really happen: $12, $15 or $25?

Only <b>$15</b>. The outputs that actually come out are {5, 10, 15, 20}. This set is the <b>range</b>. It sits inside the codomain, but it is smaller: 12 is a whole number, yet no order costs $12.

**Callout (concept):** Domain: inputs allowed. Codomain: outputs allowed. Range: outputs actually produced. The range is always part of the codomain.

**Changes:** `+ range ring around 5, 10, 15, 20` · `+ test tags`

**Metrics:** domain = {1, 2, 3, 4} · codomain = whole numbers · range = {5, 10, 15, 20}

**Interaction:** `predict`: "Which bill is possible?" Choices: "$12" (hint: "Is 12 a multiple of 5?"), "$15" (correct), "$25" (hint: "That needs 5 pizzas. Is 5 in the domain?").

### Step 5 · An input with no output · derive

**Title:** Why 12 ÷ x cannot take 0

**Scene:** The pizza machine is replaced by `machine` "g(x) = 12 ÷ x". Inputs 1, 2, 3, 4, 6 roll in and give 12, 6, 4, 3, 2. Then 0 rolls in; the machine shakes and shows "no answer". `panel`:

1. "12 ÷ 0 = ? means ? × 0 = 12"
2. "any number × 0 = 0, never 12"
3. "so 12 ÷ 0 has no answer"

**Body:**

Sometimes the rule itself forbids an input. Take $g(x) = 12 ÷ x$. Dividing 12 by 4 asks "what times 4 makes 12?" (3).

So 12 ÷ 0 asks "what times 0 makes 12?" But anything times 0 is 0, never 12. There is <b>no answer</b>, so 0 must be left out of the domain. The domain of g is every number <b>except 0</b>.

**Changes:** `~ machine becomes g(x) = 12 ÷ x` · `+ input 0 rejected` · `+ reasoning panel`

**Metrics:** domain = all numbers except 0 · codomain = all numbers · range = ?

### Step 6 · Inputs on a line · explore

**Title:** When the domain is a stretch of numbers

**Scene:** `axes` id `ax`, x from −1 to 5, y from −1 to 9. `plot` id `f` of y = 2x + 1 drawn only for 0 ≤ x ≤ 3, from (0, 1) to (3, 7), with closed dots at both ends. A draggable `point` P on the plot with dashed guides to both axes.

**Body:**

Take $f(x) = 2x + 1$, but only for inputs from 0 to 3. We write the domain as $0 ≤ x ≤ 3$, where ≤ means "less than or equal to". Every number in that stretch is allowed, including 1.5 and 2.25.

Each allowed input x gives one point (x, f(x)) on the graph. Drag P from end to end and watch both of its coordinates.

**Changes:** `− machine` · `+ axes` · `+ graph from (0, 1) to (3, 7)` · `+ draggable point`

**Metrics:** domain = 0 ≤ x ≤ 3 · codomain = all numbers · range = ?

**Interaction:** `drag`: P slides along the graph; its guides and the label "(x, f(x))" update live.

### Step 7 · Shadows · insight

**Title:** Domain and range are the graph's shadows

**Scene:** Light shines down from above and across from the right. The graph casts a shadow (an `interval`, thick and coloured) on the x-axis from 0 to 3, labelled "domain", and a shadow on the y-axis from 1 to 7, labelled "range".

**Body:**

Shine a light straight down onto the graph. Its shadow on the x-axis covers 0 to 3: that is the <b>domain</b>.

Shine a light from the side. Its shadow on the y-axis covers 1 to 7: that is the <b>range</b>, $1 ≤ y ≤ 7$. Inputs live on the x-axis; outputs live on the y-axis.

**Changes:** `+ shadow on x-axis (domain)` · `+ shadow on y-axis (range)`

**Metrics:** domain = 0 ≤ x ≤ 3 · codomain = all numbers · range = 1 ≤ y ≤ 7

### Step 8 · Two meanings of range · insight

**Title:** Not "biggest minus smallest"

**Scene:** A crossed-out card: "range = 7 − 1 = 6 ✗". Beside it, the y-axis shadow from 1 to 7, labelled "range = all outputs from 1 to 7 ✓".

**Body:**

In statistics, the "range" of some data is one number: biggest minus smallest. That is a different meaning of the same word.

For a function, the range is <b>the whole set of outputs</b>, here every number from 1 to 7. Writing "6" would lose all of them.

**Callout (warn):** For functions, give the range as a set or a stretch of numbers, like {5, 10, 15, 20} or $1 ≤ y ≤ 7$, never as a single difference.

**Changes:** `+ crossed-out statistics card`

**Metrics:** domain = 0 ≤ x ≤ 3 · codomain = all numbers · range = 1 ≤ y ≤ 7

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The mapping diagram for the pizza shop (domain, codomain with range ringed) beside the graph with its two shadows.

**Body:**

- <b>Domain</b>: all the inputs a function allows.
- <b>Codomain</b>: the set the outputs are allowed to belong to.
- <b>Range</b>: the outputs actually produced. It is part of the codomain.
- Some rules forbid inputs: you cannot divide by 0.
- On a graph, the domain is the shadow on the x-axis; the range is the shadow on the y-axis.

**Callout (next):** Next: turn a function's input–output pairs into points and draw its graph.

**Changes:** `+ pizza mapping` · `~ graph with shadows`

**Metrics:** domain = 0 ≤ x ≤ 3 · codomain = all numbers · range = 1 ≤ y ≤ 7

## Recap

- Domain = allowed inputs; codomain = allowed outputs; range = actual outputs.
- Range ⊆ codomain (the range is inside the codomain).
- Leave out inputs that make a rule impossible, such as dividing by 0.
- Graph: domain is the x-shadow, range is the y-shadow.

## Practice

1. $f(x) = x + 10$ with domain {1, 2, 3}. What is the range? — **Answer:** {11, 12, 13} — _Why:_ add 10 to each input.
2. Which number must be left out of the domain of $g(x) = 6 ÷ x$? — **Answer:** 0 — _Why:_ nothing times 0 makes 6.
3. $h(x) = 3x$ with domain $0 ≤ x ≤ 4$. What is the range? — **Answer:** $0 ≤ y ≤ 12$ — _Why:_ the smallest output is $3 × 0 = 0$ and the largest is $3 × 4 = 12$.
4. $f(n) = 2n$ has domain {1, 2, 3} and codomain the whole numbers. Is 5 in the codomain? In the range? — **Answer:** yes; no — _Why:_ 5 is a whole number, but the outputs are only 2, 4 and 6.
5. Which input must be left out of the domain of $k(x) = 10 ÷ (x − 2)$? — **Answer:** $x = 2$ — _Why:_ then $x − 2 = 0$, and $10 ÷ 0$ has no answer.

## Visuals needed

- `machine`: can reject an input (shake + "no answer" label).
- **`mapping`** (new, specified in what-is-a-function): two ovals with arrows; right oval can show a long fading list (codomain) with a `group` ring around the range.
- `axes`: −1..5 by −1..9.
- `plot`: restricted domain with closed (or open) end dots.
- `interval`: drawn on the x-axis and the y-axis as "shadows" (projection animation from the graph).
- `point` draggable along a plot with dashed guides to both axes.
- `panel`, crossed-out cards.

## Next up

`plotting-graphs`: builds a graph from a table of values, one point at a time.
