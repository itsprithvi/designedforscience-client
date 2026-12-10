---
id: solubility-product
module: 13-ionic-and-electrochemistry
title: Solubility product Ksp
summary: Two clear liquids make a white cloud the moment they mix. An equilibrium constant, Ksp, says how much of an "insoluble" salt really dissolves and exactly when a precipitate must appear.
level: intermediate
minutes: 10
requires: [equilibrium-constant, solubility-and-temperature]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Solubility product Ksp

## Why this matters

Pour a few drops of silver nitrate into salt water and a white cloud appears at once. Silver chloride is called "insoluble", but a little of it does dissolve, and the amount is fixed by an equilibrium constant. The same idea explains why a barium meal is safe to drink before an X-ray, why fluorite and silver chloride can't be compared by their constants alone, and how chemists squeeze a precipitate out of a solution.

## Goals

1. Describe a saturated solution of a sparingly soluble salt as a dynamic equilibrium (ticks at step 2)
2. Write $K_{sp}$ and find the solubility $s$ of an AB salt (ticks at step 3)
3. Write $K_{sp}$ for an AB₂ salt and see why $K_{sp}$ values can't always be compared directly (ticks at step 4)
4. Predict a precipitate by comparing the ionic product $Q$ with $K_{sp}$ (ticks at step 5)
5. Explain the common ion effect (ticks at step 7)

## Misconceptions this lesson fixes

- **Insoluble means none dissolves** → silver chloride dissolves 1.9 mg per litre (step 3).
- **Once a solution is saturated, nothing happens** → ions keep leaving and joining the crystal at equal rates (step 2).
- **A smaller $K\_{sp}$ always means a less soluble salt** → fluorite has the smaller $K_{sp}$ but dissolves more than silver chloride (step 4).
- **Mixing any two solutions of the right ions makes a precipitate** → only when $Q$ is above $K_{sp}$ (step 5).

## Metrics (HUD)

| key | label      | meaning                                        |
| --- | ---------- | ---------------------------------------------- |
| s   | Solubility | mol/dm³ of the salt that dissolves             |
| ksp | $K_{sp}$   | solubility product at 25 °C                    |
| q   | $Q$        | ionic product: the same product, at any moment |

Checks (python3; molar masses from the kit: Ag 107.9, Cl 35.5, Ca 40.1, F 19.0, Ba 137.3, S 32.1, O 16.0): AgCl $K_{sp} = 1.8 \times 10^{-10}$: $s = 1.34 \times 10^{-5}$ mol/dm³ ("$1.3 \times 10^{-5}$"), × 143.4 g/mol = $1.92 \times 10^{-3}$ g = 1.9 mg per litre. $\ce{CaF2}$ $K_{sp} = 3.9 \times 10^{-11}$: $s = (3.9 \times 10^{-11}/4)^{1/3} = 2.14 \times 10^{-4}$ mol/dm³, × 78.1 = 16.7 mg ("about 17 mg"). $\ce{BaSO4}$ $K_{sp} = 1.1 \times 10^{-10}$: $s = 1.049 \times 10^{-5}$ ("$1.05 \times 10^{-5}$"), × 233.4 = 2.45 mg ("about 2.4 mg"). Tap water $[\ce{Cl-}] \approx 10^{-3}$ (35 mg/dm³ ÷ 35.5 = $9.9 \times 10^{-4}$): $Q = 10^{n} \times 10^{-3}$; precipitate when $[\ce{Ag+}] > 1.8 \times 10^{-7}$, so $n = -9, -8, -7$ clear ($Q = 10^{-12}, 10^{-11}, 10^{-10}$) and $n = -6, -5$ cloudy. Common ion: $1.8 \times 10^{-10}/0.1 = 1.8 \times 10^{-9}$; $1.34 \times 10^{-5}/1.8 \times 10^{-9} = 7450$, "about 7,500 times less". Equations: $\ce{AgNO3 + NaCl -> AgCl + NaNO3}$ (Ag 1, N 1, O 3, Na 1, Cl 1); $\ce{CaF2 <=> Ca^2+ + 2F-}$ (charge 0 = +2 − 2); $\ce{BaSO4 <=> Ba^2+ + SO4^2-}$ (charge 0). Practice: $\sqrt{5.0 \times 10^{-13}} = 7.1 \times 10^{-7}$; $(4.9 \times 10^{-3})^2 = 2.4 \times 10^{-5}$; $(5.6 \times 10^{-12}/4)^{1/3} = 1.1 \times 10^{-4}$.

## Storyboard

### Step 1 · A white cloud · problem

**Title:** Two clear liquids, one white cloud

**Scene:** Left: two test tubes (`glass` kind `tube`, base y 260, x 120 and 260) of clear liquid, labelled "silver nitrate" / "$\ce{AgNO3(aq)}$" and "salt water" / "$\ce{NaCl(aq)}$". An arrow (`segment`) to a beaker (`glass`, base y 260, x 560) of cloudy liquid with white solid settling on the bottom, labelled "a white precipitate". Bottom: $\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$ and "insoluble, but how insoluble?" (tone `unknown`).

**Body:**

Pour a few drops of silver nitrate solution into salt water. Both liquids are clear, yet at once a <b>white cloud</b> forms and slowly settles: solid silver chloride, a <b>precipitate</b>.

Silver chloride is called insoluble. Does none of it dissolve at all? And why does the cloud appear only once enough of both ions is there?

**Callout (tip):** Wear gloves and goggles: silver nitrate stains skin dark brown for days. Use a few drops, and pour the waste into the bottle your teacher provides.

**Changes:** `+ two test tubes of clear solution` · `+ a beaker with a white precipitate` · `+ the equation`

**Metrics:** s = ? · ksp = ? · q = ?

### Step 2 · Saturated · explore

**Title:** Dissolving and precipitating at the same rate

**Scene:** The tubes go. Left: a big beaker (`glass`, base y 380, x 220, w 300, h 260) holding a crystal of silver chloride on the bottom: 3 rows of 6 `counter`s, alternating "Ag⁺" (tone `muted`) and "Cl⁻" (tone `result`), and four free ions in the water. Right: a `panel` "Saturated solution" (x 440, y 110, w 330): "$\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$", "rate of dissolving = rate of precipitating", "4 ions in the water, at both moments". Toggle "Moment": first / a moment later: one Ag⁺ from the crystal moves into the water while a free Ag⁺ takes a place in the crystal.

**Body:**

Shake solid silver chloride with water. A few ions break away from the crystal into the water; a few ions in the water bump into the crystal and stick. Flip between two moments.

Soon the two rates are equal: a <b>dynamic equilibrium</b>. The solution is <b>saturated</b>: it holds as much silver chloride as it can at that temperature.

**Callout (concept):** The number of ions in the water stays the same, but they are not the same ions. Particles keep swapping places.

**Changes:** `− the tubes and equation` · `+ a crystal in water, with free ions` · `+ moment switch`

**Metrics:** s = ? · ksp = ? · q = ?

**Interaction:** `toggle` "Moment": first / a moment later. Two ions swap between the crystal and the water; the count in the water stays 4.

### Step 3 · Ksp · derive

**Title:** The solubility product, $K_{sp}$

**Scene:** The beaker goes. Top: $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$ (y 55). Left: big $K_{sp} = [\ce{Ag+}][\ce{Cl-}]$ (`text`, size 30, at (210, 140)), and under it "the solid is left out:" / "more solid doesn't change [ions]" (tone `muted`). Right: a `panel` "Silver chloride, 25 °C" (x 410, y 100, w 360): "$K_{sp} = 1.8 \times 10^{-10}$ mol²/dm⁶", "$[\ce{Ag+}] = [\ce{Cl-}] = s$, so $K_{sp} = s^2$", "$s = \sqrt{1.8 \times 10^{-10}} = 1.3 \times 10^{-5}$ mol/dm³", "× 143.4 g/mol = 1.9 mg per litre" (highlighted).

**Body:**

Write the equilibrium constant for the saturated solution. The solid is left out, as water was for $K_a$: adding more solid doesn't make the ions any more concentrated. The result is the <b>solubility product</b>, $K_{sp}$.

If $s$ mol/dm³ of silver chloride dissolves, it makes $s$ of each ion, so $K_{sp} = s^2$. At 25 °C, $K_{sp} = 1.8 \times 10^{-10}$, so <b>$s = 1.3 \times 10^{-5}$ mol/dm³</b>: about 1.9 mg in a litre.

**Callout (warn):** “Insoluble” never means none dissolves. Silver chloride dissolves 1.9 mg per litre: tiny, but enough to matter in chemistry and in rivers.

**Changes:** `− the beaker` · `+ the $K_{sp}$ expression` · `+ working for silver chloride`

**Metrics:** s = $1.3 \times 10^{-5}$ · ksp = $1.8 \times 10^{-10}$ · q = ?

### Step 4 · Two fluorides · predict

**Title:** Fluorite: one Ca²⁺, two F⁻

**Scene:** The working goes. Top: $\ce{CaF2(s) <=> Ca^2+(aq) + 2F-(aq)}$ (y 55). Left: two dissolved formula units, each one "Ca" `counter` (tone `teal`, r 24; the charge is in the label under it) with two "F⁻" `counter`s (tone `accent`, r 15). Under them: "$[\ce{Ca^2+}] = s$" and "$[\ce{F-}] = 2s$". Right: a `panel` (x 430, y 110, w 340): "$K_{sp} = [\ce{Ca^2+}][\ce{F-}]^2$", "$= s \times (2s)^2 = \ ?$". After the reveal: "$= 4s^3$" (highlighted), "$s = \sqrt[3]{3.9 \times 10^{-11} \div 4} = 2.1 \times 10^{-4}$", "about 17 mg per litre".

**Body:**

Fluorite, calcium fluoride, is the mineral that gives fluorine its name. Each $\ce{CaF2}$ that dissolves releases one $\ce{Ca^2+}$ and two $\ce{F-}$, and the 2 in the equation becomes a power in $K_{sp}$.

If $s$ mol/dm³ dissolves, what is $K_{sp}$?

After the reveal:

<b>$K_{sp} = 4s^3$.</b> The ions are $s$ of $\ce{Ca^2+}$ and $2s$ of $\ce{F-}$, and the $\ce{F-}$ term is squared: $s \times (2s)^2 = 4s^3$.

Fluorite's $K_{sp}$ is $3.9 \times 10^{-11}$, smaller than silver chloride's, yet it dissolves more: $s = 2.1 \times 10^{-4}$ mol/dm³, about 17 mg per litre.

**Callout (insight):** Compare $K_{sp}$ values only for salts with the same pattern, such as AB with AB. For different patterns, work out $s$ first: a smaller $K_{sp}$ can still mean a more soluble salt.

**Changes:** `− silver chloride working` · `+ fluorite's ions` · `~ (after you answer) $K_{sp} = 4s^3$ and fluorite's solubility`

**Metrics:** s = ? · ksp = $3.9 \times 10^{-11}$ · q = ? (after: s = $2.1 \times 10^{-4}$)

**Interaction:** `predict`: "For CaF₂, Ksp = …" Choices: (a) "$s^2$" (b) "$2s^2$" (c) "$4s^3$" ✔ (d) "$s^3$". Hint for (a): "Count the ions: each CaF₂ gives one Ca²⁺ but two F⁻." Hint for (b): "[F⁻] is 2s, and the whole of it is squared: (2s)² = 4s²." Hint for (d): "Close, but [F⁻] is 2s, and (2s)² is 4s², not s²."

### Step 5 · Q against Ksp · explore

**Title:** Will a precipitate form?

**Scene:** The ions go. Left: a beaker of tap water (`glass`, base y 360, x 200), clear, labelled "tap water + silver ions". Right: a `panel` (x 380, y 90, w 390): "$[\ce{Cl-}] = 10^{-3}$ (tap water)", "$[\ce{Ag+}] = 10^{-8}$", "$Q = [\ce{Ag+}][\ce{Cl-}] = 10^{-11}$", "$K_{sp} = 1.8 \times 10^{-10}$", "$Q < K_{sp}$: stays clear" (highlighted). Slider "log₁₀[Ag⁺]", −9 to −5. From −6 up the beaker turns cloudy with solid at the bottom and the last line reads "$Q > K_{sp}$: precipitate forms".

**Body:**

Tap water often holds about 0.001 mol/dm³ of chloride ions. Add silver ions with the slider. At any moment, the product of the ion concentrations is called the <b>ionic product</b>, $Q$.

While $Q$ is less than $K_{sp}$, any solid would dissolve, so the water stays clear. Once <b>$Q$ goes above $K_{sp}$</b>, ions must leave the water as solid until $Q$ falls back to $K_{sp}$: a precipitate forms.

**Callout (tip):** This is the silver nitrate test for chloride ions: even the small amount of chloride in tap water turns cloudy when enough silver ions are added.

**Changes:** `− fluorite's ions` · `+ a beaker of tap water` · `+ $Q$ against $K_{sp}$ working` · `+ silver ion slider`

**Metrics:** s = ? · ksp = $1.8 \times 10^{-10}$ · q = $10^{-11}$ (live: $Q = 10^{-12}$ to $10^{-8}$)

**Interaction:** `slider` "log₁₀[Ag⁺]": −9 to −5, step 1 (start −8). The panel, $Q$ and the beaker (clear or cloudy with solid) update.

### Step 6 · Barium meal · technique

**Title:** A barium meal: safe because it barely dissolves

**Scene:** The tap water goes. Left: a beaker (`glass`, base y 330, x 180) of white suspension with solid at the bottom, labelled "barium sulfate in water". Right: a `panel` (x 340, y 90, w 430): "$\ce{BaSO4(s) <=> Ba^2+(aq) + SO4^2-(aq)}$", "$K_{sp} = [\ce{Ba^2+}][\ce{SO4^2-}] = s^2 = 1.1 \times 10^{-10}$", "$s = \sqrt{1.1 \times 10^{-10}} = \ ? \times 10^{-5}$ mol/dm³". After the answer: the last line ends "$1.05 \times 10^{-5}$ mol/dm³" and a line "× 233.4 g/mol = 2.4 mg per litre" (highlighted) appears.

**Body:**

Before an X-ray of the stomach, patients drink a “barium meal”: barium sulfate stirred into water. Barium ions are poisonous, so why is it safe?

Barium sulfate's $K_{sp}$ is $1.1 \times 10^{-10}$ at 25 °C. Find its solubility $s$.

After the reveal:

<b>$s = 1.05 \times 10^{-5}$ mol/dm³</b>, about 2.4 mg per litre. So little dissolves that hardly any barium ions reach the blood, while the solid blocks X-rays and outlines the gut.

**Callout (tip):** Its safety also depends on purity: hospitals use a specially made and tested product, never any other barium compound.

**Changes:** `− tap water` · `+ a barium sulfate suspension` · `+ $K_{sp}$ working` · `~ (after you answer) the solubility fills in`

**Metrics:** s = ? · ksp = $1.1 \times 10^{-10}$ · q = ? (after: s = $1.05 \times 10^{-5}$)

**Interaction:** `input`: "s = ? × 10⁻⁵ mol/dm³" Answer 1.05, tolerance 0.03. Hint for 1.1: "That's the number in $K_{sp}$. Take the square root: $s = \sqrt{K_{sp}}$." Other: "Work out $\sqrt{1.1 \times 10^{-10}}$ and write it as a number times $10^{-5}$."

### Step 7 · Common ion · insight

**Title:** Add a common ion: even less dissolves

**Scene:** The barium beaker goes. Two beakers (`glass`, base y 220, x 220 and 580) each with a little silver chloride on the bottom: left "pure water", "$s = 1.3 \times 10^{-5}$"; right "0.1 mol/dm³ NaCl", "$s = 1.8 \times 10^{-9}$" (tone `result`). Bottom: a `panel` (x 90, y 320, w 620): "$s = [\ce{Ag+}] = K_{sp} \div [\ce{Cl-}] = 1.8 \times 10^{-10} \div 0.1 = 1.8 \times 10^{-9}$", "about 7,500 times less than in pure water" (highlighted).

**Body:**

Now shake silver chloride with salt water that already holds 0.1 mol/dm³ of $\ce{Cl-}$. The equilibrium $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$ already has plenty of one product, so it shifts left (Le Chatelier).

$K_{sp}$ stays the same, so $[\ce{Ag+}] = 1.8 \times 10^{-10} \div 0.1 = 1.8 \times 10^{-9}$ mol/dm³: <b>about 7,500 times less</b> than in pure water. This is the <b>common ion effect</b>.

**Callout (insight):** Chemists use it to get a precipitate out as completely as possible: they add a little more of one of its ions than is needed.

**Changes:** `− the barium sulfate` · `+ silver chloride in pure water and in salt water` · `+ common ion working`

**Metrics:** s = $1.8 \times 10^{-9}$ · ksp = $1.8 \times 10^{-10}$ · q = ?

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The beakers go. Left: the beaker with the white precipitate from step 1 (`glass`, base y 330, x 170). Right: a `panel` "Rules" (x 330, y 80, w 440): "saturated: dissolving = precipitating", "$K_{sp}$: ion concentrations multiplied", "AB: $K_{sp} = s^2$; AB₂: $K_{sp} = 4s^3$", "$Q > K_{sp}$: a precipitate forms", "a common ion makes less dissolve".

**Body:**

<ul class="takeaways"><li>A saturated solution of a sparingly soluble salt is a <b>dynamic equilibrium</b>: ions dissolve and precipitate at equal rates.</li><li>The <b>solubility product</b> $K_{sp}$ is the product of the ion concentrations, each raised to its number in the equation; the solid is left out.</li><li>For AB, $K_{sp} = s^2$; for AB₂, $K_{sp} = 4s^3$. Compare salts by $s$, not by $K_{sp}$, when their patterns differ.</li><li>If the ionic product $Q$ is above $K_{sp}$, a precipitate forms.</li><li>A <b>common ion</b> pushes the equilibrium left, so less of the salt dissolves.</li></ul>

**Callout (next):** Next: a new way to follow electrons. Oxidation numbers track who gains and who loses them.

**Changes:** `− the two beakers` · `+ the precipitate` · `+ recap card`

**Metrics:** s = $1.3 \times 10^{-5}$ · ksp = $1.8 \times 10^{-10}$ · q = ?

## Recap

- Saturated solution: $\ce{AgCl(s) <=> Ag+(aq) + Cl-(aq)}$ at dynamic equilibrium.
- $K_{sp} = [\ce{Ag+}][\ce{Cl-}]$; solid left out; AgCl $K_{sp} = 1.8 \times 10^{-10}$, $s = 1.3 \times 10^{-5}$ mol/dm³.
- AB: $K_{sp} = s^2$; AB₂: $K_{sp} = 4s^3$.
- $Q > K_{sp}$: precipitate forms; $Q < K_{sp}$: more can dissolve.
- Common ion effect: a shared ion lowers the solubility.

## Practice

1. Write the $K_{sp}$ expression for magnesium hydroxide, $\ce{Mg(OH)2}$. — **Answer:** $K_{sp} = [\ce{Mg^2+}][\ce{OH-}]^2$ — _Why:_ $\ce{Mg(OH)2(s) <=> Mg^2+(aq) + 2OH-(aq)}$; the 2 becomes a power, and the solid is left out.
2. Silver bromide has $K_{sp} = 5.0 \times 10^{-13}$. Find its solubility. — **Answer:** $7.1 \times 10^{-7}$ mol/dm³ — _Why:_ AB salt, so $s = \sqrt{5.0 \times 10^{-13}} = 7.1 \times 10^{-7}$.
3. The solubility of calcium sulfate is $4.9 \times 10^{-3}$ mol/dm³. Find $K_{sp}$. — **Answer:** $2.4 \times 10^{-5}$ — _Why:_ $K_{sp} = s^2 = (4.9 \times 10^{-3})^2 = 2.4 \times 10^{-5}$.
4. A solution has $[\ce{Ag+}] = 1 \times 10^{-4}$ and $[\ce{Cl-}] = 1 \times 10^{-4}$ mol/dm³. Does silver chloride precipitate? — **Answer:** yes — _Why:_ $Q = 10^{-4} \times 10^{-4} = 10^{-8}$, which is above $K_{sp} = 1.8 \times 10^{-10}$.
5. Magnesium hydroxide (the milk of magnesia antacid) has $K_{sp} = 5.6 \times 10^{-12}$. Find its solubility in water. — **Answer:** $1.1 \times 10^{-4}$ mol/dm³ — _Why:_ AB₂ salt, so $4s^3 = 5.6 \times 10^{-12}$; $s = \sqrt[3]{1.4 \times 10^{-12}} = 1.1 \times 10^{-4}$.

## Visuals needed

- `glass`: test tubes and beakers; cloudy liquid with `solid` and a pale `solidColor` for the precipitate.
- `counter` crystal (stable ids, text "Ag⁺"/"Cl⁻") with free ions; two ions swap between crystal and water.
- `counter` groups for $\ce{CaF2}$: one Ca²⁺ with two F⁻.
- `panel`, `text`: $K_{sp}$ expressions, $Q$ against $K_{sp}$, and the worked solubilities.

## Next up

`oxidation-numbers`: the module turns from protons to electrons; oxidation numbers track which atoms gain or lose electrons in a reaction.
