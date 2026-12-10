---
id: half-life-kinetics
module: 12-kinetics-and-equilibrium
title: First-order reactions and half-life
summary: Hydrogen peroxide breaking down on a catalyst halves every 10 minutes, whether you start with a lot or a little. See why first-order reactions have a half-life that never changes.
level: intermediate
minutes: 9
requires: [rate-equations]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# First-order reactions and half-life

## Why this matters

How long until a medicine has mostly left your blood? How long does a pollutant last in a lake? For first-order processes the answer is one number, the half-life, which stays the same however much you start with. This lesson shows why, and how to find it from a graph.

## Goals

1. Read a half-life off a concentration–time graph (ticks at step 2)
2. Explain why a first-order reaction has a constant half-life (ticks at step 4)
3. Use $t_{1/2} = 0.693/k$ and the ln graph to find k (ticks at step 6)
4. Work out how much is left after a number of half-lives (ticks at step 7)

## Misconceptions this lesson fixes

- **Two half-lives use it all up** → after two half-lives a quarter is left; halving never reaches zero (step 2).
- **Less to start with means a shorter half-life** → from 0.40 to 0.20 still takes 10 minutes (step 3).
- **Every reaction has a constant half-life** → zero-order half-lives shrink and second-order ones grow (step 5).

## Metrics (HUD)

| key    | label           | meaning                            |
| ------ | --------------- | ---------------------------------- |
| t      | Time            | minutes since timing started       |
| conc   | [H₂O₂]          | concentration of hydrogen peroxide |
| halves | Half-lives      | how many half-lives have passed    |
| k      | Rate constant k | first-order rate constant          |

Checked values (python3): $[\ce{H2O2}] = 0.80 \times 0.5^{t/10}$ mol/dm³: 0.80, 0.40, 0.20, 0.10, 0.050, 0.025 at 0, 10, …, 50 min; at 5 min 0.566 (fraction 0.71). $k = \ln 2 / 10$ = 0.0693 min⁻¹ = 0.0693 ÷ 60 = 1.16 × 10⁻³ s⁻¹. Rates $k[A]$: 0.0693 × 0.80 = 0.0554 (0.055) and 0.0693 × 0.40 = 0.0277 (0.028) mol dm⁻³ min⁻¹. ln values: −0.223, −0.916, −1.609, −2.303, −2.996, −3.689; slope (−3.689 + 0.223) ÷ 50 = −0.0693. Zero order with the same first half-life: $[A] = 0.80 - 0.04t$ → 0.40 at 10, 0.20 at 15, 0.10 at 17.5 min (half-lives 10, 5, 2.5). Second order: $1/[A] = 1.25 + 0.125t$ → 0.40 at 10, 0.20 at 30, 0.10 at 70 min (10, 20, 40). 0.80 ÷ 2⁵ = 0.025. Equation $\ce{2H2O2 -> 2H2O + O2}$ balances (H 4, O 4).

## Storyboard

### Step 1 · Halving · problem

**Title:** Does it keep halving?

**Scene:** Left: `table` time (min) / [$\ce{H2O2}$] (mol/dm³): 0 → 0.80, 10 → 0.40, 20 → 0.20, 30 → ? (highlighted); $\ce{2H2O2 -> 2H2O + O2}$ under it. Right: a beaker of pale liquid with bubbles, "with a catalyst, 25 °C", and "Halves every 10 min?" above.

**Body:**

Hydrogen peroxide breaks down into water and oxygen. With a little catalyst at 25 °C, its concentration falls from 0.80 to 0.40 mol/dm³ in 10 minutes, then to 0.20 in the next 10 minutes.

The amount that disappears gets smaller each time, yet the time stays the same. What will it be at 30 minutes, and <b>why</b> does it halve so regularly?

**Callout (concept):** Square brackets mean concentration: [$\ce{H2O2}$] is in mol/dm³ (mol/L).

**Changes:** `+ table of concentrations` · `+ beaker` · `+ the question`

**Metrics:** t = ? · conc = ? · halves = ? · k = ?

### Step 2 · Watch it fall · explore

**Title:** The same time for every halving

**Scene:** Table and beaker go. Left: `axes` time 0–50 min, [$\ce{H2O2}$] 0–0.9 mol/dm³. A slider (0–50 min, step 5) draws the decay curve up to that time with a dot at its end; each completed half-life adds orange dashed guides from the axes to the curve. Right: "after 0 min", "[$\ce{H2O2}$] = 0.80 mol/dm³", "fraction left: 1/1" (1/2, 1/4… at whole half-lives; decimals between).

**Body:**

Drag the time slider. Every 10 minutes the concentration halves: 0.80, 0.40, 0.20, 0.10… The time to halve is the <b>half-life</b>, $t_{1/2}$.

Here $t_{1/2}$ = 10 min, and it is the same for every halving. At 30 minutes, 0.10 mol/dm³ is left.

**Callout (warn):** Two half-lives do not use it all up. After one half-life, half is left; after two, a <b>quarter</b>; after three, an eighth.

**Changes:** `− table` · `+ graph that fills in over time` · `+ slider: time`

**Metrics:** t = 0 min · conc = 0.80 mol/dm³ · halves = 0 · k = ? (live: 10 min 0.40, 1; 20 min 0.20, 2; 30 min 0.10, 3; 40 min 0.050, 4; 50 min 0.025, 5)

**Interaction:** `slider`: time 0–50 min, step 5. Curve, guides, text and metrics update.

### Step 3 · Start with less · predict

**Title:** Start the clock at 0.40

**Scene:** The full curve with a dot at (10 min, 0.40). Right: "start the clock at 0.40", "time to reach 0.20 = ?". After the reveal: halving guides at 10, 20 and 30 min; "time to reach 0.20: 10 min" (green), "0.80 → 0.40: 10 min", "0.40 → 0.20: 10 min", "0.20 → 0.10: 10 min".

**Body:**

Suppose you start timing when the concentration is already 0.40 mol/dm³. How long until it is 0.20 mol/dm³?

After the reveal:

<b>10 minutes</b>, the same as before. Each halving takes 10 minutes, wherever you start.

A half-life that doesn’t depend on the starting concentration is the mark of a <b>first-order</b> reaction.

**Changes:** `− slider` · `+ the full curve` · `~ (after you answer) the halvings are marked`

**Metrics:** t = 10 min · conc = 0.40 mol/dm³ · halves = ? (after: every 10 min) · k = ?

**Interaction:** `predict`: "From 0.40 to 0.20 takes…" (a) "5 minutes: half as much, so half the time" — hint: "There is less to lose, but it is also lost more slowly. Read the graph from 0.40 down to 0.20." (b) "10 minutes, the same as before" ✔ (c) "20 minutes: it slows down, so it takes longer" — hint: "It does slow down, but there is only half as much to lose. The two effects cancel: 10 minutes."

### Step 4 · Why it is constant · derive

**Title:** Half the amount, half the rate

**Scene:** Guides go. The curve with dots at 0.80 and 0.40 and orange tangent `line`s there (slopes −0.055 and −0.028). Right: `panel` "First order": "rate $= k[A]$", "0.80: rate 0.055 per min", "0.40: rate 0.028 per min", "same fraction lost each minute", "$[A] = [A]_0 e^{-kt}$", "$t_{1/2} = \dfrac{\ln 2}{k} = \dfrac{0.693}{k}$" (highlighted).

**Body:**

This reaction is first order: rate $= k[\ce{H2O2}]$. At 0.80 the tangent is steep; at 0.40 it is exactly <b>half as steep</b>. Half as much to lose, lost half as fast: the same time.

Put another way, each minute the same <b>fraction</b> disappears. Solving rate $= k[A]$ gives $[A] = [A]_0 e^{-kt}$, and setting $[A] = \tfrac{1}{2}[A]_0$ gives <b>$t_{1/2} = \tfrac{\ln 2}{k} = \tfrac{0.693}{k}$</b>.

**Callout (tip):** $e^{-kt}$ is an exponential decay; ln is the natural logarithm, which undoes $e$. ln 2 = 0.693.

**Changes:** `~ halving marks off` · `+ tangents at 0.80 and 0.40` · `+ working`

**Metrics:** t = 0 and 10 min · conc = 0.80 and 0.40 · halves = 1 · k = 0.0693 min⁻¹

### Step 5 · Other orders · explore

**Title:** Only first order keeps a steady half-life

**Scene:** Tangents and panel go. The axes show one curve with dots where it halves. Right: a description and the half-lives; "each curve starts at 0.80 / and first halves at 10 min" (muted). A toggle picks:

- **Zero:** straight line $0.80 - 0.04t$ (blue), dots at 10, 15, 17.5 min; "Zero order: straight down", "half-lives: 10, 5, 2.5 min".
- **First:** the decay curve (green), dots at 10, 20, 30 min; "First order: halves steadily", "half-lives: 10, 10, 10 min".
- **Second:** $1/(1.25 + 0.125t)$ (orange), dots at 10 and 30 min; "Second order: slows a lot", "half-lives: 10, 20, 40 min".

**Body:**

Compare three reactions that all start at 0.80 mol/dm³ and first halve at 10 minutes. Switch between them and read the half-lives.

Zero order loses the same <b>amount</b> each minute, so its half-lives shrink. Second order slows down even more, so its half-lives grow. Only first order keeps them equal.

**Callout (insight):** Radioactive decay is first order too, which is why every radioactive isotope has a fixed half-life.

**Changes:** `− tangents and working` · `+ curve with halving dots` · `+ switch: zero, first, second order`

**Metrics:** t = 0–50 min · conc = 0.80 → … · halves = constant (zero: shrinking; second: growing) · k = 0.0693 min⁻¹

**Interaction:** `toggle`: "Zero", "First", "Second". Curve, dots and text update.

### Step 6 · The ln graph · technique

**Title:** A straight-line test

**Scene:** Left: `axes` time 0–50 min against ln[$\ce{H2O2}$] from 0 down to −4, with six points on a straight green line; caption "time (min) → up: ln [$\ce{H2O2}$]". Right: `panel` "Test for first order": "$\ln[A] = \ln[A]_0 - kt$", "a straight line, slope $-k$", "slope $= \dfrac{-3.689 - (-0.223)}{50}$", "$k = 0.0693$ per min" (highlighted), "$t_{1/2} = 0.693 \div 0.0693 = 10$ min".

**Body:**

Take the natural log of each concentration and plot ln[$\ce{H2O2}$] against time. For a first-order reaction the points lie on a <b>straight line</b>: $\ln[A] = \ln[A]_0 - kt$.

Its slope is $-k$. Here the slope is $-0.0693$ per minute, so $k$ = 0.0693 min⁻¹ and $t_{1/2} = 0.693 \div 0.0693 = 10$ min.

**Callout (tip):** In seconds: $k = 0.0693 \div 60 = 1.16 \times 10^{-3}$ s⁻¹. A curved ln graph means the reaction is not first order.

**Changes:** `− curve` · `+ ln graph with a straight line` · `+ working for k`

**Metrics:** t = 0–50 min · conc = ln falls steadily · halves = every 10 min · k = 0.0693 min⁻¹

### Step 7 · Your turn · technique

**Title:** How much is left after 50 minutes?

**Scene:** Graph goes. Left: `panel` "Your turn": "start: 0.80 mol/dm³", "half-life: 10 min", "[$\ce{H2O2}$] after 50 min = ?". Right: a beaker "50 min later". After the answer: "50 min = 5 half-lives", "$0.80 \to 0.40 \to 0.20 \to 0.10 \to 0.050 \to 0.025$", "or: $0.80 \times (\tfrac{1}{2})^5 = 0.80 \div 32$", "= 0.025 mol/dm³" (highlighted); the liquid fades.

**Body:**

Start with 0.80 mol/dm³ of hydrogen peroxide; the half-life is 10 minutes. What is the concentration after 50 minutes, in mol/dm³?

After the reveal:

50 minutes is 5 half-lives: $0.80 \to 0.40 \to 0.20 \to 0.10 \to 0.050 \to$ <b>0.025 mol/dm³</b>. That is $(\tfrac{1}{2})^5 = \tfrac{1}{32}$ of the start.

**Changes:** `− ln graph` · `+ working` · `~ (after you answer) the working fills in`

**Metrics:** t = 50 min · conc = ? (after: 0.025 mol/dm³) · halves = 5 · k = 0.0693 min⁻¹

**Interaction:** `input`: "[H₂O₂] after 50 min = … mol/dm³", answer 0.025 (tolerance 0.001). Hints: 0 → "Halving never reaches zero. Halve 0.80 five times."; 0.05 → "That is after 4 half-lives (40 min). Halve once more."; 0.16 → "That is 0.80 ÷ 5. Each half-life divides by 2, so 5 of them divide by 32."; other → "50 ÷ 10 = 5 half-lives. Halve 0.80 five times."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The decay curve with guides for three half-lives on the left; `panel` "Rules": "first order: rate $= k[A]$", "constant half-life $t_{1/2}$", "$t_{1/2} = 0.693 / k$", "after $n$ half-lives: $(\tfrac{1}{2})^n$ left", "ln[A] against t: straight line".

**Body:**

- The <b>half-life</b> $t_{1/2}$ is the time for a concentration to fall to half.
- A <b>first-order</b> reaction (rate $= k[A]$) has a constant half-life: half the amount, lost half as fast.
- $t_{1/2} = \tfrac{\ln 2}{k} = \tfrac{0.693}{k}$, whatever the starting concentration.
- After $n$ half-lives, $(\tfrac{1}{2})^n$ is left: never zero.
- A straight line of ln[A] against time, slope $-k$, shows a reaction is first order.

**Callout (next):** Next: the Arrhenius equation. Exactly how does k change with temperature?

**Changes:** `− working` · `+ curve with three half-lives` · `+ rules`

**Metrics:** t = 10 min each · conc = 0.80 → 0.40 → 0.20 → 0.10 · halves = constant · k = 0.0693 min⁻¹

## Recap

- Half-life = time for the concentration to halve.
- First-order reactions have a constant half-life, independent of starting concentration.
- $t_{1/2} = \ln 2 / k = 0.693/k$.
- After n half-lives, (½)ⁿ of the reactant remains.
- ln[A] against t is a straight line of slope −k for first order.

## Practice

1. A first-order reaction has $t_{1/2}$ = 20 s. What fraction is left after 60 s? — **Answer:** 1/8 — _Why:_ 60 ÷ 20 = 3 half-lives; (½)³ = 1/8.
2. $k$ = 0.0231 s⁻¹ for a first-order reaction. Find $t_{1/2}$. — **Answer:** 30 s — _Why:_ 0.693 ÷ 0.0231 = 30.0 s.
3. A first-order reaction takes 15 min to go from 1.00 to 0.50 mol/dm³. How long from 0.50 to 0.25 mol/dm³? — **Answer:** 15 min — _Why:_ the half-life of a first-order reaction doesn't depend on concentration.
4. The half-lives of a reaction are 10 min, then 20 min, then 40 min. Is it first order? — **Answer:** no (it behaves like second order) — _Why:_ a first-order reaction would have equal half-lives.
5. A drug is removed from the blood by a first-order process with $t_{1/2}$ = 4 hours. A dose gives 64 mg/L. How long until it falls to 4 mg/L, and what is $k$? — **Answer:** 16 hours; $k$ = 0.17 h⁻¹ — _Why:_ 64 → 32 → 16 → 8 → 4 is 4 half-lives = 16 h; $k$ = 0.693 ÷ 4 = 0.173 h⁻¹.

## Visuals needed

- `table` of concentrations; `glass` beaker.
- `axes` + `plot` (curve with dots), dashed `segment` halving guides, `line` tangents.
- `axes` with negative y for ln[A] and a straight `plot` with dots.
- `panel` for working and rules.

## Next up

`arrhenius-equation`: how the rate constant k itself depends on temperature and activation energy.
