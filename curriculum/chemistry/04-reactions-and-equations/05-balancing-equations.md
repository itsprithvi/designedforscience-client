---
id: balancing-equations
module: 04-reactions-and-equations
title: Balancing equations
summary: Hydrogen burns to make water, but H₂ + O₂ → H₂O seems to lose an oxygen atom. Learn to fix it with whole molecules, and balance any equation step by step.
level: beginner
minutes: 9
requires: [chemical-formulas, conservation-of-mass]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Balancing equations

## Why this matters

Hydrogen buses run on hydrogen and oxygen, and their only exhaust is water. Write that with formulas, $\ce{H2}$ and $\ce{O2}$ making $\ce{H2O}$, and an oxygen atom seems to vanish. Atoms never vanish, so the equation needs fixing. Balancing makes an equation tell the truth about every atom, and it is the starting point for every calculation in chemistry.

## Goals

1. Count atoms on both sides and spot an unbalanced equation (ticks at step 1)
2. Balance an equation by changing coefficients (ticks at step 3)
3. Explain why only coefficients may change, never subscripts (ticks at step 4)
4. Balance an equation step by step and check it (ticks at step 5)
5. Use the LCM and HCF to get the smallest whole numbers (ticks at step 7)

## Misconceptions this lesson fixes

- **You can balance by changing the small numbers** → H₂O₂ is hydrogen peroxide, not water (steps 2 and 4).
- **Fixing one element finishes the job** → adding 2H₂O balances oxygen but unbalances hydrogen; you must recount (step 2).
- **An atom can be used up in a reaction** → atoms are conserved, so both sides must match (step 2).
- **Any balanced set of numbers will do** → use the smallest whole numbers (step 7).

## Metrics (HUD)

| key      | label     | meaning                                      |
| -------- | --------- | -------------------------------------------- |
| atoms    | Atoms     | each element's count, left : right           |
| balanced | Balanced? | yes when every element matches on both sides |

Checked (python3 atom counts): $\ce{2H2 + O2 -> 2H2O}$ H 4 = 4, O 2 = 2; mass 2 × 2.0 + 32.0 = 36.0 g = 2 × 18.0 g. $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ C 1, H 4, O 4. $\ce{2Mg + O2 -> 2MgO}$ Mg 2, O 2. $\ce{4Al + 3O2 -> 2Al2O3}$ Al 4, O 6. Practice: $\ce{N2 + 3H2 -> 2NH3}$, $\ce{2Na + Cl2 -> 2NaCl}$, $\ce{4Fe + 3O2 -> 2Fe2O3}$, $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ (O 10 = 6 + 4). The skeletons (before balancing) are labelled "not balanced" wherever they are shown.

## Storyboard

### Step 1 · A hydrogen bus · problem

**Title:** Where did an oxygen atom go?

**Scene:** Ball-and-stick `molecule`s: one hydrogen molecule (x 110, y 100), one oxygen molecule (x 260, y 200), an arrow `segment` (x 340–420, y 200), one water molecule (x 520, y 100). A `table` (x 590, y 150) "| Left | Right": "H | 2 | 2", "O | 2 | 1" (the O row highlighted red). At the bottom: `text` "H₂ + O₂ → H₂O: not balanced" (tone `error`).

**Body:**

A hydrogen bus burns hydrogen with oxygen, and water comes out of its exhaust. Written with formulas: $\ce{H2}$ and $\ce{O2}$ react to make $\ce{H2O}$.

Count the atoms. Hydrogen: 2 on the left, 2 on the right. Oxygen: <b>2 on the left, 1 on the right</b>. Did an oxygen atom disappear?

**Callout (concept):** An equation is balanced when every element has the same number of atoms on both sides.

**Changes:** `+ hydrogen, oxygen and water molecules` · `+ atom count table` · `+ the unbalanced line`

**Metrics:** atoms = H 2 : 2, O 2 : 1 · balanced = no

### Step 2 · How to fix it? · predict

**Title:** Which change is allowed?

**Scene:** The same picture and table. After the reveal: a second water molecule fades in under the first (x 520, y 177), the table becomes "H | 2 | 4", "O | 2 | 2" (now the H row is red), and the bottom line reads "H₂ + O₂ → 2H₂O: still not balanced".

**Body:**

There are 2 oxygen atoms on the left and only 1 on the right. Which change fixes oxygen without breaking the rules?

After the reveal:

Writing $\ce{2H2O}$ adds a <b>whole water molecule</b>. Now there are 2 oxygen atoms on each side.

But look at hydrogen: 2 on the left, 4 on the right. One fix can break another, so you keep counting.

**Callout (warn):** Never change a subscript to balance an equation. $\ce{H2O2}$ is hydrogen peroxide, a bleach, not water. Only the numbers in front may change.

**Changes:** `~ (after you answer) a second water molecule` · `~ the counts: H 2 : 4, O 2 : 2`

**Metrics:** atoms = H 2 : 2, O 2 : 1 (after the reveal: H 2 : 4, O 2 : 2) · balanced = no

**Interaction:** `predict`: "How can you make the oxygen atoms match?" Choices: (a) "Change $\ce{H2O}$ to $\ce{H2O2}$" (b) "Write $\ce{2H2O}$: two water molecules" ✔ (c) "Write O instead of $\ce{O2}$" (d) "Leave it: one oxygen atom gets used up". Hint for (a): "That turns water into hydrogen peroxide, a different substance. Subscripts must stay." Hint for (c): "Oxygen gas is made of $\ce{O2}$ molecules. You can't write half a molecule." Hint for (d): "Atoms are never destroyed: mass is conserved, so every atom must appear on both sides."

### Step 3 · Try the numbers · explore

**Title:** Add whole molecules until both sides match

**Scene:** Same layout: hydrogen molecules in a column (x 110, y 100, 177, 254, 331), one oxygen molecule, water molecules in a column (x 520). Two `slider`s set how many hydrogen molecules (1–4) and how many water molecules (1–4); extra molecules fade in or out. The `table` updates its counts; the first mismatched row is highlighted red. The bottom line shows the equation with the chosen numbers and "not balanced" or "balanced ✓".

**Body:**

Move the sliders to add hydrogen molecules on the left and water molecules on the right. Each one comes whole, with all its atoms.

Find the numbers that make both hydrogen and oxygen match. You should land on <b>2 hydrogen</b> molecules, <b>1 oxygen</b> and <b>2 water</b>: $\ce{2H2 + O2 -> 2H2O}$.

**Callout (tip):** A number in front is a coefficient. A missing coefficient means 1, so $\ce{O2}$ here means one oxygen molecule.

**Changes:** `+ slider: hydrogen molecules` · `+ slider: water molecules` · `~ the molecules and counts follow the sliders`

**Metrics:** atoms = H 2 : 4, O 2 : 2 (live, e.g. 2 and 2 → H 4 : 4, O 2 : 2) · balanced = no (live: yes at 2 and 2)

**Interaction:** `slider` × 2: hydrogen molecules 1–4 (starts at 1), water molecules 1–4 (starts at 2). Molecules, table, bottom line and metrics update.

### Step 4 · Why only the big numbers · derive

**Title:** Coefficients count molecules; subscripts say what they are

**Scene:** The sliders go; the picture stays at 2 hydrogen, 1 oxygen, 2 water molecules. The table is replaced by a `panel` (x 590, y 80, w 180) titled "Check": "H: 4 = 4", "O: 2 = 2", "4 g + 32 g", "= 36 g" (highlighted). Bottom line: $\ce{2H2 + O2 -> 2H2O}$ (tone `result`).

**Body:**

Two rules decide what you may change. Atoms are never made or destroyed, so both sides need the <b>same atoms</b>. And each formula is fixed by what the substance is, so its <b>subscripts can't change</b>.

That leaves the coefficients: they add or remove whole molecules. Check the masses too: 2 × 2 g of hydrogen + 32 g of oxygen = 36 g, which is 2 × 18 g of water.

**Callout (insight):** A balanced equation is conservation of mass written in symbols: same atoms, so same mass.

**Changes:** `− sliders and table` · `+ the check panel` · `~ the balanced equation`

**Metrics:** atoms = H 4 : 4, O 2 : 2 · balanced = yes

### Step 5 · A step-by-step method · technique

**Title:** Balance one element at a time, then check

**Scene:** The molecules go. Top: `text` of the equation for burning methane (x 400, y 70, size 28), changing as you go. Left: a `table` (x 70, y 130) "| Left | Right" for C, H and O. Right: a `panel` (x 360, y 120, w 400) titled "Method", one line per stage: "1. Count each atom on both sides", "2. H: 4 vs 2 → write $\ce{2H2O}$", "3. O: 2 vs 4 → write $\ce{2O2}$", "4. Check: C 1 = 1, H 4 = 4, O 4 = 4". A `slider` sets the stage (1–4):

- **1:** CH₄ + O₂ → CO₂ + H₂O (not balanced). C 1 : 1, H 4 : 2, O 2 : 3.
- **2:** CH₄ + O₂ → CO₂ + 2H₂O (not balanced). C 1 : 1, H 4 : 4, O 2 : 4.
- **3:** $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. C 1 : 1, H 4 : 4, O 4 : 4.
- **4:** the same, with the check line highlighted.

**Body:**

Balance the burning of methane, the gas in a stove. Count each element on both sides, then fix <b>one element at a time</b>.

Carbon matches. Hydrogen: 4 vs 2, so write 2 in front of $\ce{H2O}$. That changes oxygen on the right to 4, so write 2 in front of $\ce{O2}$. Finally, <b>count everything again</b>.

**Callout (tip):** Leave elements that appear on their own (like $\ce{O2}$) until last: changing them doesn't upset anything else.

**Changes:** `− molecules and check panel` · `+ methane equation` · `+ count table` · `+ method panel` · `+ slider: stage`

**Metrics:** atoms = C 1 : 1, H 4 : 2, O 2 : 3 (live: stage 2 → C 1 : 1, H 4 : 4, O 2 : 4; stages 3–4 → C 1 : 1, H 4 : 4, O 4 : 4) · balanced = no (stages 3–4: yes)

**Interaction:** `slider`: stage 1–4 (starts at 1). The equation, table, panel lines and metrics update.

### Step 6 · Your turn · technique

**Title:** How many magnesium atoms?

**Scene:** The method goes. Left: one magnesium atom (`molecule` with a single Mg atom, x 130, y 170), with a second one faint until the answer; an oxygen molecule (x 280, y 215); an arrow; two magnesium oxide pairs (Mg next to O, x 560, y 170 and 260). Bottom: `text` "? Mg + O₂ → 2MgO". After the answer: the second Mg atom appears and the line becomes $\ce{2Mg + O2 -> 2MgO}$ (tone `result`).

**Body:**

Magnesium burns in oxygen to make magnesium oxide. Oxygen already matches when you write $\ce{2MgO}$: 2 on each side.

What number must go in front of Mg?

**Callout (tip):** Always finish by counting every element on both sides.

**Changes:** `− method` · `+ magnesium, oxygen and two magnesium oxide units` · `~ (after you answer) the second magnesium atom`

**Metrics:** atoms = Mg ? : 2, O 2 : 2 (after the answer: Mg 2 : 2, O 2 : 2) · balanced = ? (after the answer: yes)

**Interaction:** `input`: "Number in front of Mg" Answer 2. Hint for 1: "The right side has 2MgO, so it holds 2 magnesium atoms." Hint for 4: "Count the Mg on the right: 2 × 1 = 2." Any other answer: "Count Mg atoms on the right: 2MgO holds 2."

### Step 7 · Smallest whole numbers · insight

**Title:** Use the LCM, then divide by the HCF

**Scene:** The atoms go. Top: `text` "Al + O₂ → Al₂O₃ (not balanced)" (x 400, y 60). A `panel` (x 120, y 100, w 560) titled "Aluminium burns": "O: 2 on the left, 3 on the right", "LCM of 2 and 3 is 6", "$\ce{3O2}$ and $\ce{2Al2O3}$: 6 O on each side", "Al: 4 on the right, so write 4Al", "$\ce{4Al + 3O2 -> 2Al2O3}$" (highlighted). Bottom: `text` "4H₂ + 2O₂ → 4H₂O is balanced, but ÷ 2 (the HCF) → $\ce{2H2 + O2 -> 2H2O}$" (y 390).

**Body:**

When the counts are 2 and 3, jump straight to their <b>lowest common multiple</b>, 6. Three $\ce{O2}$ and two $\ce{Al2O3}$ each hold 6 oxygen atoms. Then the 4 aluminium atoms on the right need 4Al on the left.

Equations use the <b>smallest whole numbers</b>. If every coefficient shares a factor, divide by it (the highest common factor): 4, 2, 4 becomes 2, 1, 2.

**Callout (insight):** Doubling every coefficient keeps an equation balanced, but it describes the same reaction twice over. Chemists always write the smallest set.

**Changes:** `− magnesium picture` · `+ aluminium worked with the LCM` · `+ dividing by the HCF`

**Metrics:** atoms = Al 4 : 4, O 6 : 6 · balanced = yes

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The panel goes. Big `text` $\ce{2H2 + O2 -> 2H2O}$ (x 400, y 110, size 34), with a `table` under it (x 250, y 170): "| Left | Right", "H | 4 | 4", "O | 2 | 2". At the bottom: "Change the big numbers. Never the small ones."

**Body:**

- Balanced means every element has the <b>same number of atoms</b> on both sides.
- Change only the <b>coefficients</b> (whole molecules), never the subscripts.
- Fix one element at a time, leave lone elements like $\ce{O2}$ until last, and recount.
- Use the LCM to jump to matching numbers, and the HCF to make them as small as possible.
- A balanced equation keeps both atoms and mass the same.

**Callout (next):** Next: adding (s), (l), (g) and (aq) to say whether each substance is a solid, liquid, gas or solution.

**Changes:** `− panel` · `+ the balanced equation and its count`

**Metrics:** atoms = H 4 : 4, O 2 : 2 · balanced = yes

## Recap

- An equation is balanced when each element has the same number of atoms on both sides.
- Balance with coefficients (whole molecules); subscripts are fixed by the substance.
- Method: count, fix one element at a time (lone elements last), recount.
- Use the LCM to match awkward counts and the HCF to reduce to the smallest whole numbers.
- Balanced equations obey conservation of mass.

## Practice

1. Balance: nitrogen + hydrogen → ammonia, N₂ + H₂ → NH₃. — **Answer:** $\ce{N2 + 3H2 -> 2NH3}$ — _Why:_ 2NH₃ matches 2 N; it holds 6 H, so 3H₂.
2. Balance: Na + Cl₂ → NaCl. — **Answer:** $\ce{2Na + Cl2 -> 2NaCl}$ — _Why:_ 2NaCl matches 2 Cl, then 2 Na.
3. Is 2H₂ + 2O₂ → 2H₂O balanced? — **Answer:** no — _Why:_ hydrogen 4 = 4, but oxygen is 4 on the left and 2 on the right.
4. Balance: Fe + O₂ → Fe₂O₃. — **Answer:** $\ce{4Fe + 3O2 -> 2Fe2O3}$ — _Why:_ the LCM of 2 and 3 is 6 oxygen atoms: 3O₂ and 2Fe₂O₃, which hold 4 Fe.
5. Propane (C₃H₈), the gas in camping stoves, burns: C₃H₈ + O₂ → CO₂ + H₂O. Balance it. — **Answer:** $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ — _Why:_ C: 3CO₂; H: 8 needs 4H₂O; O on the right is 6 + 4 = 10, so 5O₂.

## Visuals needed

- `molecule`: hydrogen, oxygen and water presets (columns that fade molecules in and out with `atomAlpha`); single Mg atoms; Mg–O pairs for magnesium oxide.
- `table`: atom counts, left : right, with the mismatched row highlighted.
- `panel`: check, method (one line per stage), LCM worked example.
- `text`: equations, with unbalanced skeletons always labelled "not balanced".

## Next up

`state-symbols`: once an equation balances, state symbols add whether each substance is a solid, liquid, gas or solution, and lead to ionic equations.
