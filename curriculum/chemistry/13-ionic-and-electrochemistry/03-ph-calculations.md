---
id: ph-calculations
module: 13-ionic-and-electrochemistry
title: Calculating pH
summary: Lemon juice is pH 2 and tomato juice is pH 4, but lemon juice is not twice as acidic. It has a hundred times more H⁺, and a logarithm explains why.
level: intermediate
minutes: 10
requires: [strong-and-weak-acids]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Calculating pH

## Why this matters

Everyone meets pH numbers: lemon juice about 2, tomato juice about 4, pure water 7, soap around 10. They look like an ordinary scale, so pH 2 seems "twice" pH 4. It isn't. pH counts powers of ten of the $\ce{H+}$ concentration, and once you see that, you can calculate the pH of any strong acid, any alkali and any weak acid from its $K_a$.

## Goals

1. Link pH to $[\ce{H+}]$ as powers of ten: one pH step is a factor of 10 (ticks at step 3)
2. Use $\mathrm{pH} = -\log_{10}[\ce{H+}]$ and $[\ce{H+}] = 10^{-\mathrm{pH}}$ (ticks at step 4)
3. Calculate the pH of a strong acid, and see what dilution does (ticks at step 5)
4. Use $K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}$ to find the pH of an alkali (ticks at step 6)
5. Calculate the pH of a weak acid with $[\ce{H+}] = \sqrt{K_a c}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **pH 2 is twice as acidic as pH 4** → it has $10^{2} = 100$ times more $\ce{H+}$ (step 3).
- **Dilute an acid enough and it becomes an alkali** → the pH creeps towards 7 but never passes it (step 5).
- **A weak acid's $[\ce{H+}]$ equals its concentration** → only about 1 molecule in 75 ionises, so $[\ce{H+}] = \sqrt{K_a c}$ (step 7).
- **Neutral always means pH 7** → neutral means $[\ce{H+}] = [\ce{OH-}]$; that is pH 7 only at 25 °C (step 6).

## Metrics (HUD)

| key | label        | meaning                              |
| --- | ------------ | ------------------------------------ |
| h   | $[\ce{H+}]$  | hydrogen ion concentration, mol/dm³  |
| ph  | pH           | $-\log_{10}[\ce{H+}]$                |
| oh  | $[\ce{OH-}]$ | hydroxide ion concentration, mol/dm³ |

Checks (python3): $10^{-2}/10^{-4} = 100$. $-\log_{10}(2.5 \times 10^{-3}) = 2.602$, "2.60". Dilutions of 0.1 mol/dm³ HCl: pH 1, 2, 3, 4, 5, 6 for $n = 0…5$ tenfold dilutions. $K_w = 1.0 \times 10^{-14}$ at 25 °C: pure water $[\ce{H+}] = 10^{-7}$, pH 7; 0.01 mol/dm³ NaOH: $[\ce{H+}] = 10^{-14}/10^{-2} = 10^{-12}$, pH 12. Ethanoic acid, $K_a = 1.8 \times 10^{-5}$, $c = 0.1$: $\sqrt{1.8 \times 10^{-6}} = 1.342 \times 10^{-3}$, pH 2.872, "2.87" (exact quadratic 2.875); $0.1/1.34 \times 10^{-3} = 74.6$, "almost 75 times". $\ce{2H2O <=> H3O+ + OH-}$ (H 4, O 2; charge 0). Practice: $-\log_{10}(0.05) = 1.30$; $10^{-5.6} = 2.5 \times 10^{-6}$; 0.1 mol/dm³ NaOH pH 13; 0.01 mol/dm³ ethanoic acid $\sqrt{1.8 \times 10^{-7}} = 4.24 \times 10^{-4}$, pH 3.37.

## Storyboard

### Step 1 · Lemon or tomato? · problem

**Title:** Is lemon juice twice as acidic as tomato juice?

**Scene:** Top: a `phScale` (x 100, y 70, w 600) with markers at 2 ("lemon juice") and 4 ("tomato juice"). Below: two glasses of juice (`glass` beakers, base y 340, x 260 and 540, liquids `phColor(2)` and `phColor(4)`), labelled "pH 2" and "pH 4". Bottom: "twice as acidic?" (tone `unknown`).

**Body:**

Lemon juice has a pH of about 2. Tomato juice has a pH of about 4. Lower pH means more acidic, and 4 is twice 2.

So is lemon juice twice as acidic as tomato juice? To answer, you need to know what the pH number actually counts.

**Callout (concept):** pH measures the concentration of $\ce{H3O+}$ ions in mol/dm³, written $[\ce{H3O+}]$, or $[\ce{H+}]$ for short.

**Changes:** `+ pH scale with lemon and tomato marked` · `+ two glasses of juice`

**Metrics:** h = ? · ph = ? · oh = ?

### Step 2 · Powers of ten · explore

**Title:** Each pH step is ten times

**Scene:** The glasses and scale go. A `table` (x 110, y 70, columns 120, 220, 200): "pH | $[\ce{H+}]$ (mol/dm³) | as a power of 10"; "1 | 0.1 | $10^{-1}$"; "2 | 0.01 | $10^{-2}$"; "3 | 0.001 | $10^{-3}$"; "4 | 0.0001 | $10^{-4}$"; "7 | 0.0000001 | $10^{-7}$". Beside rows 1–4, three "÷ 10" labels (x 700). Below: "pH = the power of ten, without its minus sign" (size 20).

**Body:**

Look at the pattern. pH 1 means 0.1 mol/dm³ of $\ce{H+}$, pH 2 means 0.01, pH 3 means 0.001. Each step <b>up</b> the pH scale divides $[\ce{H+}]$ by ten.

The pH is the power of ten with its minus sign dropped: $[\ce{H+}] = 10^{-\mathrm{pH}}$. Pure water, at pH 7, has only $10^{-7}$ mol/dm³.

**Callout (tip):** This is why pH exists: it turns tiny numbers like 0.0000001 into friendly ones like 7.

**Changes:** `− juices and scale` · `+ table of pH and $[\ce{H+}]$` · `+ “÷ 10” steps`

**Metrics:** h = $10^{-7}$ · ph = 7 · oh = ?

### Step 3 · How many times? · predict

**Title:** How much more H⁺ is in lemon juice?

**Scene:** The table goes. The pH scale returns at the top with lemon and tomato marked. Left: lemon juice's $\ce{H+}$ as a "?" (tone `unknown`); tomato juice's as one small `counter` (x 365), labelled "tomato: 1 part". Right: a `panel` (x 450, y 180, w 320): "lemon: $[\ce{H+}] = 10^{-2} = 0.01$", "tomato: $[\ce{H+}] = 10^{-4} = 0.0001$", "ratio = ?". After the reveal: the "?" becomes a 10 × 10 block of 100 counters, labelled "lemon: 100 parts", and the panel's last line becomes "$0.01 \div 0.0001 = 100$" (highlighted).

**Body:**

Use the pattern. Lemon juice is pH 2 and tomato juice is pH 4.

How many times more $\ce{H+}$ is there in lemon juice?

After the reveal:

<b>100 times.</b> pH 2 is $10^{-2}$ = 0.01 mol/dm³; pH 4 is $10^{-4}$ = 0.0001 mol/dm³. Two steps of ten: $10 \times 10 = 100$.

**Callout (warn):** pH is not a straight count. A drop of 1 in pH means <b>ten times</b> more $\ce{H+}$, and a drop of 2 means a hundred times. Lemon juice isn't twice as acidic as tomato juice; it has 100 times the $\ce{H+}$.

**Changes:** `− the table` · `+ pH scale` · `+ $\ce{H+}$ shown as parts` · `~ (after you answer) lemon's 100 parts appear`

**Metrics:** h = ? · ph = 2 · oh = ? (after: h = $10^{-2}$)

**Interaction:** `predict`: "Lemon juice (pH 2) has how many times more H⁺ than tomato juice (pH 4)?" Choices: (a) "2 times" (b) "10 times" (c) "100 times" ✔ (d) "1000 times". Hint for (a): "That would be true if pH counted H⁺ directly. Each step of 1 in pH is ten times." Hint for (b): "That's one pH step. Lemon is two steps below tomato: 10 × 10." Hint for (d): "That would be three steps. The gap from 2 to 4 is two steps."

### Step 4 · The log formula · derive

**Title:** pH $= -\log_{10}[\ce{H+}]$

**Scene:** The scale and counters go. Top: the formula $\mathrm{pH} = -\log_{10}[\ce{H+}]$ (`text`, size 34, y 80). Left: a `panel` "Why the log" (x 50, y 150, w 340): "$[\ce{H+}] = 10^{-3}$", "$\log_{10}(10^{-3}) = -3$", "the log undoes the power", "change the sign: pH = 3". Right: a `panel` "Between whole numbers" (x 420, y 150, w 350): "$[\ce{H+}] = 2.5 \times 10^{-3}$", "$\mathrm{pH} = -\log_{10}(2.5 \times 10^{-3})$", "$= 2.60$" (highlighted), "and back: $[\ce{H+}] = 10^{-\mathrm{pH}}$".

**Body:**

The pattern says $[\ce{H+}] = 10^{-\mathrm{pH}}$. To get the pH out of the power, use a logarithm: the log of a number is the power of ten that makes it. So $\log_{10}(10^{-3}) = -3$.

Change the sign and you have the pH: <b>$\mathrm{pH} = -\log_{10}[\ce{H+}]$</b>. It works between whole numbers too: $2.5 \times 10^{-3}$ mol/dm³ of $\ce{H+}$ gives pH 2.60.

**Callout (tip):** On a calculator, take the log of the concentration and change the sign. To go back, use the $10^x$ key: $[\ce{H+}] = 10^{-\mathrm{pH}}$.

**Changes:** `− scale and counters` · `+ the pH formula` · `+ two worked examples`

**Metrics:** h = $2.5 \times 10^{-3}$ · ph = 2.60 · oh = ?

### Step 5 · Dilute it · explore

**Title:** Dilute a strong acid

**Scene:** The panels go. Left: a beaker of hydrochloric acid (`glass`, base y 360, x 200) coloured `phColor(pH)`, labelled "hydrochloric acid". Right: a `phScale` (x 380, y 90, w 390) with a pointer at the pH, labelled "pH 1". Below it: a `panel` (x 380, y 200, w 390): "$[\ce{H+}] = [\ce{HCl}] = 0.1$ mol/dm³", "$\mathrm{pH} = -\log_{10}(0.1) = 1$". Under the panel: "diluted not yet", then "diluted ×10, n times" (tone `muted`). Slider "Tenfold dilutions", 0 to 5.

**Body:**

Hydrochloric acid is strong, so every HCl gives its proton and $[\ce{H+}]$ equals the acid's concentration. Start at 0.1 mol/dm³ (pH 1) and dilute it ten times, again and again.

Each tenfold dilution raises the pH by exactly 1. A hundredfold dilution raises it by 2.

**Callout (insight):** Dilute forever and the pH creeps towards 7 but never passes it: water's own $\ce{H+}$ ions, $10^{-7}$ mol/dm³, take over. You can't dilute an acid into an alkali.

**Changes:** `− the formula panels` · `+ a beaker of hydrochloric acid` · `+ pH scale with pointer` · `+ dilution slider`

**Metrics:** h = 0.1 · ph = 1 · oh = ? (live: $[\ce{H+}] = 0.1, 0.01, 10^{-3}, 10^{-4}, 10^{-5}, 10^{-6}$; pH 1 to 6)

**Interaction:** `slider` "Tenfold dilutions": 0 to 5, step 1 (start 0). The liquid colour, the pointer, the panel and the metrics update.

### Step 6 · Alkalis and Kw · technique

**Title:** Alkalis: water's own ions

**Scene:** The beaker and scale go. Top: $\ce{H2O + H2O <=> H3O+ + OH-}$ (y 55) and $K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}$ at 25 °C (size 26, y 115). Left: a `panel` "Pure water" (x 50, y 180, w 340): "$[\ce{H+}] = [\ce{OH-}]$", "$[\ce{H+}]^2 = 10^{-14}$", "$[\ce{H+}] = 10^{-7}$: pH 7" (highlighted). Right: a `panel` "0.01 mol/dm³ NaOH" (x 420, y 180, w 350): "$[\ce{OH-}] = 0.01 = 10^{-2}$", "$[\ce{H+}] = 10^{-14} \div 10^{-2} = 10^{-12}$", "pH = 12" (highlighted).

**Body:**

Water ionises a tiny bit by itself: one water molecule gives a proton to another. At 25 °C the product $[\ce{H+}][\ce{OH-}]$ is always $1.0 \times 10^{-14}$. This constant is the <b>ionic product of water</b>, $K_w$.

In pure water the two are equal, so each is $10^{-7}$: pH 7. In an alkali, find $[\ce{H+}]$ from $K_w$. 0.01 mol/dm³ sodium hydroxide has $[\ce{H+}] = 10^{-12}$, so <b>pH 12</b>.

**Callout (concept):** Neutral means $[\ce{H+}] = [\ce{OH-}]$. That is pH 7 only at 25 °C. In hot water $K_w$ is bigger, so neutral water there has a pH below 7.

**Changes:** `− beaker and scale` · `+ water's equilibrium and $K_w$` · `+ pure water and sodium hydroxide worked`

**Metrics:** h = $10^{-12}$ · ph = 12 · oh = $10^{-2}$

### Step 7 · Weak acid pH · derive

**Title:** The pH of a weak acid

**Scene:** The panels go. Top: $\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$ (y 55). A `table` (x 60, y 95, columns 140, 170, 80, 110): "| $\ce{CH3COOH}$ | $\ce{H+}$ | $\ce{CH3COO-}$"; "start | 0.1 | 0 | 0"; "equilibrium | $0.1 - x$ | $x$ | $x$". Right of it: "x is tiny, so" / "$0.1 - x \approx 0.1$" (tone `muted`). Below: a `panel` (x 60, y 235, w 680): "$K_a = \dfrac{x \cdot x}{0.1 - x} \approx \dfrac{x^2}{0.1}$", "$x = \sqrt{K_a \times c} = \sqrt{1.8 \times 10^{-5} \times 0.1} = 1.34 \times 10^{-3}$", "$\mathrm{pH} = -\log_{10}(1.34 \times 10^{-3}) = \ ?$". After the answer the last line ends "= 2.87" (highlighted).

**Body:**

A weak acid doesn't give all its protons, so $[\ce{H+}]$ is not the acid's concentration. Use $K_a$ instead. Call the $\ce{H+}$ made $x$: the same amount of ethanoate forms, and $x$ of the acid is used up.

So little ionises that $0.1 - x$ is almost exactly 0.1. Then $K_a = x^2/c$, so <b>$[\ce{H+}] = \sqrt{K_a \times c}$</b>. What is the pH of 0.1 mol/dm³ ethanoic acid?

After the reveal:

<b>pH 2.87</b>, the 2.9 measured in the last lesson. $[\ce{H+}] = 1.34 \times 10^{-3}$ mol/dm³, almost 75 times less than in 0.1 mol/dm³ hydrochloric acid.

**Callout (tip):** The shortcut works while only a few per cent of the acid ionises. For a weak acid that ionises more, solve the full equation.

**Changes:** `− $K_w$ and the panels` · `+ ethanoic acid's equilibrium` · `+ start and equilibrium table` · `+ the square-root working` · `~ (after you answer) the pH fills in`

**Metrics:** h = $1.34 \times 10^{-3}$ · ph = ? · oh = ? (after: ph = 2.87)

**Interaction:** `input`: "pH of 0.1 mol/dm³ ethanoic acid: …" Answer 2.87, tolerance 0.05. Hint for 1: "pH 1 would mean every molecule ionised, as in hydrochloric acid. Ethanoic acid is weak: use $x = \sqrt{K_a c}$." Hint for 5.74: "You found $-\log_{10}(K_a c)$. Take the square root first: $x = \sqrt{K_a c}$." Hint for 4.74: "That's the pKa of ethanoic acid, not the pH of this solution." Other: "Work out $\sqrt{1.8 \times 10^{-5} \times 0.1}$, then take $-\log_{10}$ of it."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The working goes. Top: a `phScale` (x 100, y 80, w 600) with markers at 2 ("lemon"), 4 ("tomato"), 7 ("water") and 12 ("0.01 M NaOH"). Below: a `panel` "Rules" (x 110, y 200, w 580): "$\mathrm{pH} = -\log_{10}[\ce{H+}]$; $[\ce{H+}] = 10^{-\mathrm{pH}}$", "1 pH step = 10 times the $\ce{H+}$", "strong acid: $[\ce{H+}] = c$", "$K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}$", "weak acid: $[\ce{H+}] = \sqrt{K_a c}$".

**Body:**

<ul class="takeaways"><li>$\mathrm{pH} = -\log_{10}[\ce{H+}]$, and back again $[\ce{H+}] = 10^{-\mathrm{pH}}$.</li><li>One pH step is a <b>factor of ten</b> in $[\ce{H+}]$: pH 2 has 100 times the $\ce{H+}$ of pH 4.</li><li>For a strong acid, $[\ce{H+}]$ equals the acid's concentration. Diluting tenfold raises the pH by 1, but never past 7.</li><li>$K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}$ at 25 °C: use it for alkalis.</li><li>For a weak acid, $[\ce{H+}] = \sqrt{K_a c}$ while only a little ionises.</li></ul>

**Callout (next):** Next: blood stays at pH 7.4 even when acids pour into it. A buffer is how.

**Changes:** `− the working` · `+ pH scale with four solutions` · `+ recap card`

**Metrics:** h = $1.34 \times 10^{-3}$ · ph = 2.87 · oh = ?

## Recap

- $\mathrm{pH} = -\log_{10}[\ce{H+}]$; $[\ce{H+}] = 10^{-\mathrm{pH}}$.
- One pH step = a factor of 10 in $[\ce{H+}]$.
- Strong acid: $[\ce{H+}] = c$; tenfold dilution raises pH by 1 (never past 7).
- $K_w = [\ce{H+}][\ce{OH-}] = 1.0 \times 10^{-14}$ at 25 °C; neutral is pH 7 at 25 °C.
- Weak acid: $[\ce{H+}] = \sqrt{K_a c}$.

## Practice

1. Find the pH of 0.001 mol/dm³ hydrochloric acid. — **Answer:** 3 — _Why:_ strong, so $[\ce{H+}] = 10^{-3}$; $-\log_{10}(10^{-3}) = 3$.
2. Find the pH of 0.05 mol/dm³ hydrochloric acid. — **Answer:** 1.30 — _Why:_ $-\log_{10}(0.05) = 1.30$.
3. Rain has a pH of 5.6. What is its $[\ce{H+}]$? — **Answer:** $2.5 \times 10^{-6}$ mol/dm³ — _Why:_ $[\ce{H+}] = 10^{-5.6} = 2.5 \times 10^{-6}$.
4. Find the pH of 0.1 mol/dm³ sodium hydroxide at 25 °C. — **Answer:** 13 — _Why:_ $[\ce{OH-}] = 10^{-1}$, so $[\ce{H+}] = 10^{-14} \div 10^{-1} = 10^{-13}$.
5. Find the pH of 0.01 mol/dm³ ethanoic acid ($K_a = 1.8 \times 10^{-5}$). — **Answer:** 3.37 — _Why:_ $[\ce{H+}] = \sqrt{1.8 \times 10^{-5} \times 0.01} = 4.24 \times 10^{-4}$; $-\log_{10}(4.24 \times 10^{-4}) = 3.37$.

## Visuals needed

- `phScale`: markers for lemon, tomato, water and sodium hydroxide; a pointer that moves with the slider.
- `glass`: beakers of juice and of acid coloured with `phColor`.
- `table`: pH against $[\ce{H+}]$; start and equilibrium amounts for ethanoic acid.
- `counter`: one counter for tomato juice's $\ce{H+}$ and a 10 × 10 block for lemon juice's.
- `panel`, `text`: the formulas and the worked examples.

## Next up

`buffers`: mix a weak acid with its conjugate base and the pH hardly moves when acid or alkali is added; the same $K_a$ maths explains why.
