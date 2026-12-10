---
id: buffers
module: 13-ionic-and-electrochemistry
title: Buffers: how blood holds pH 7.4
summary: A drop of acid crashes the pH of water from 7 to 3, but the same drop in a buffer moves it by 0.01. Two stores of particles, and one log equation, explain how your blood stays at 7.4.
level: intermediate
minutes: 10
requires: [ph-calculations]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Buffers: how blood holds pH 7.4

## Why this matters

When you sprint, your muscles release acids into your blood, yet its pH stays between 7.35 and 7.45. A little outside that range and you would be seriously ill. Blood, shampoo, eye drops and the solutions used to calibrate pH meters all rely on buffers: mixtures that soak up added acid or alkali. This lesson shows how they work, particle by particle, and how to calculate their pH.

## Goals

1. Describe a buffer as a weak acid with plenty of its conjugate base (ticks at step 2)
2. Explain how the conjugate base removes added $\ce{H+}$ and the acid removes added $\ce{OH-}$ (ticks at step 5)
3. Derive $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\dfrac{[\ce{A-}]}{[\ce{HA}]}$ (ticks at step 4)
4. Calculate the pH of a buffer, and its small change when acid is added (ticks at step 6)
5. Explain blood's carbonic acid–hydrogencarbonate buffer (ticks at step 7)

## Misconceptions this lesson fixes

- **Added acid is neutralised by water** → water would leave it as $\ce{H3O+}$; in a buffer the conjugate base takes it (step 3).
- **A buffer keeps the pH at 7** → it keeps the pH near its own pKa: 4.74 for the ethanoic acid buffer (steps 4 and 7).
- **A buffer stops any pH change, however much acid you add** → once one store runs out the pH changes fast (step 7).
- **More water changes a buffer's pH** → the pH depends on the ratio of base to acid (step 4).

## Metrics (HUD)

| key   | label                 | meaning                       |
| ----- | --------------------- | ----------------------------- |
| ph    | pH                    | the buffer's pH               |
| ratio | $[\ce{A-}]/[\ce{HA}]$ | conjugate base over weak acid |

Checks (python3): 1 cm³ × 1 mol/dm³ = 0.001 mol $\ce{H+}$; in 1.001 dm³ of water $[\ce{H+}] = 9.99 \times 10^{-4}$, pH 3.00; $10^{-3}/10^{-7} = 10^{4}$. Ethanoic acid $K_a = 1.8 \times 10^{-5}$, pKa 4.74 (as in the strong-and-weak lesson). Buffer 0.1/0.1 mol in 1 dm³: pH 4.74; after 0.001 mol $\ce{H+}$: $4.74 + \log_{10}(0.099/0.101) = 4.74 - 0.0087 = 4.73$. Model of 10 HA + 10 A⁻: +2 $\ce{H+}$ → 12/8: $4.74 + \log_{10}(8/12) = 4.74 - 0.18 = 4.56$; +2 $\ce{OH-}$ → 8/12: $4.74 + 0.18 = 4.92$; ratios 0.67, 1, 1.5. 0.2/0.1: $4.74 + 0.30 = 5.04$ (inverted: 4.44). Blood: pKa 6.1 (37 °C), ratio 20: $6.1 + 1.30 = 7.40$. Equations: $\ce{CH3COO- + H+ -> CH3COOH}$ (C 2, H 4, O 2; charge 0); $\ce{CH3COOH + OH- -> CH3COO- + H2O}$ (C 2, H 5, O 3; charge −1); $\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$ (C 1, H 2, O 3; charge 0).

## Storyboard

### Step 1 · Blood at 7.4 · problem

**Title:** Why doesn't your blood turn acidic?

**Scene:** Top: "+ 1 cm³ of 1 mol/dm³ HCl to each" with two arrows (`segment`) down into two beakers (`glass`, base y 330, x 230 and 570). Left beaker liquid `phColor(3)`, labelled "1 dm³ pure water" and "pH 7 → 3" (tone `error`). Right beaker liquid `phColor(4.74)`, labelled "1 dm³ buffer" and "pH 4.74 → ?" (tone `unknown`).

**Body:**

When you sprint, your muscles release acids into your blood. Yet blood stays between pH 7.35 and 7.45; outside that range you would be seriously ill.

Try it in a lab. Add 1 cm³ of 1 mol/dm³ hydrochloric acid to a litre of pure water: the pH crashes from 7 to 3. Add the same to a litre of a <b>buffer</b> solution, and the pH barely moves. <b>How?</b>

**Callout (tip):** 1 cm³ of 1 mol/dm³ acid is 0.001 mol of $\ce{H+}$. In a litre of water that is $10^{-3}$ mol/dm³: pH 3, ten thousand times more $\ce{H+}$ than before.

**Changes:** `+ two beakers` · `+ the same drop of acid into each`

**Metrics:** ph = ? · ratio = ?

### Step 2 · Inside a buffer · explore

**Title:** A weak acid and its conjugate base, together

**Scene:** The beakers go. Left: a box (`rect`, x 60–400, y 80–360) holding 20 particles (`counter`, r 18): 10 "HA" (tone `blue`) and 10 "A⁻" (tone `accent`), mixed. Legend under the box: "$\ce{CH3COOH}$ (HA)" and "$\ce{CH3COO-}$ (A⁻)". Right: a `panel` "Ethanoic acid buffer" (x 415, y 90, w 360): "HA: $\ce{CH3COOH}$, 0.1 mol/dm³", "A⁻: $\ce{CH3COO-}$, 0.1 mol/dm³", "(the A⁻ comes from sodium ethanoate)", "pH = 4.74"; under it $\ce{CH3COOH <=> CH3COO- + H+}$.

**Body:**

A buffer is a weak acid mixed with plenty of its own conjugate base. A common lab buffer is 0.1 mol/dm³ ethanoic acid with 0.1 mol/dm³ sodium ethanoate, which supplies ethanoate ions.

So the solution holds two big stores: whole acid molecules, <b>HA</b>, ready to give a proton, and ethanoate ions, <b>A⁻</b>, ready to take one.

**Callout (concept):** In plain ethanoic acid only about 1 molecule in 75 is ionised, so there is hardly any A⁻. Adding sodium ethanoate makes both stores large.

**Changes:** `− the beakers` · `+ a box of HA and A⁻ particles` · `+ the buffer's recipe`

**Metrics:** ph = 4.74 · ratio = 1

### Step 3 · Where does H⁺ go? · predict

**Title:** Add acid: where does the H⁺ go?

**Scene:** The panel changes. Two small $\ce{H+}$ counters (r 12, tone `error`) appear above the box, with "+ 2 $\ce{H+}$". Panel (x 415, y 90, w 360): "$\ce{H+}$ added: where does it go?", "pH: 4.74 → ?". After the reveal: each $\ce{H+}$ slides onto an A⁻ and fades; those two A⁻ turn into HA (12 HA, 8 A⁻); the panel shows "$\ce{CH3COO- + H+ -> CH3COOH}$" and "pH: 4.74 → 4.73 (1 cm³ of acid)".

**Body:**

Now add some acid to the buffer: extra $\ce{H+}$ ions arrive.

What happens to them?

After the reveal:

<b>Ethanoate ions mop them up:</b> $\ce{CH3COO- + H+ -> CH3COOH}$. The added $\ce{H+}$ is locked inside weak acid molecules, which hardly ionise again.

The 1 cm³ of acid from step 1 changes this buffer's pH from 4.74 to only 4.73.

**Callout (insight):** That is why a buffer needs a <b>weak</b> acid. Its conjugate base holds on to protons. The $\ce{Cl-}$ of a strong acid would let them go again.

**Changes:** `+ two H⁺ ions` · `~ panel asks where they go` · `~ (after you answer) two A⁻ become HA`

**Metrics:** ph = ? · ratio = ? (after, for the 1 cm³ dose: ph = 4.73 · ratio = 0.98)

**Interaction:** `predict`: "The added H⁺ ions…" Choices: (a) "stay free in the water, so the pH falls a lot" (b) "are taken by ethanoate ions, making ethanoic acid" ✔ (c) "are taken by ethanoic acid molecules" (d) "are neutralised by water". Hint for (a): "That's what happens in pure water. In a buffer, something grabs them." Hint for (c): "HA already has its proton. It's the conjugate base, A⁻, that takes protons." Hint for (d): "Water takes a proton only to become H₃O⁺, which is still the acid. The pH would still fall a lot."

### Step 4 · The buffer equation · derive

**Title:** Why the pH depends on the ratio

**Scene:** The box goes. Top: $K_a = [\ce{H+}][\ce{A-}] \,/\, [\ce{HA}]$ (`text`, size 28, at (230, 95)) and "Henderson–Hasselbalch" (tone `muted`, at (590, 95)). Below: a `panel` (x 60, y 180, w 680): "rearrange: $[\ce{H+}] = K_a \times \dfrac{[\ce{HA}]}{[\ce{A-}]}$", "take $-\log_{10}$: $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\dfrac{[\ce{A-}]}{[\ce{HA}]}$" (highlighted), "equal amounts: $\log_{10} 1 = 0$, so pH = pKa = 4.74".

**Body:**

Start from $K_a$ and rearrange it for $[\ce{H+}]$. Then take minus the log of both sides, as in the pH lesson. The result is the <b>Henderson–Hasselbalch equation</b>.

The pH depends on the pKa and on the <b>ratio</b> of base to acid, not on how much water there is. With equal amounts the ratio is 1, $\log_{10} 1 = 0$, and the pH equals the pKa: 4.74.

**Callout (tip):** Logs turn multiplying into adding: $-\log_{10}(K_a \times r) = -\log_{10} K_a - \log_{10} r$. Turning the fraction upside down changes the sign of its log.

**Changes:** `− the box of particles` · `+ the $K_a$ expression` · `+ rearranging into the buffer equation`

**Metrics:** ph = 4.74 · ratio = 1

### Step 5 · Acid or alkali · explore

**Title:** Add acid, add alkali

**Scene:** The equation panel goes; the box of 10 HA and 10 A⁻ returns. Right: a `panel` (x 415, y 90, w 360). Toggle "Add": nothing / 2 H⁺ / 2 OH⁻. Nothing: "$\ce{CH3COOH <=> CH3COO- + H+}$", "HA: 10, A⁻: 10", "pH $= 4.74 + \log_{10}(10/10) = 4.74$". 2 H⁺: two A⁻ become HA; "$\ce{CH3COO- + H+ -> CH3COOH}$", "HA: 12, A⁻: 8", "pH $= 4.74 + \log_{10}(8/12) = 4.56$". 2 OH⁻: two HA become A⁻; "$\ce{CH3COOH + OH- -> CH3COO- + H2O}$", "HA: 8, A⁻: 12", "pH $= 4.74 + \log_{10}(12/8) = 4.92$".

**Body:**

Switch between adding a little acid and a little alkali. The model has 10 HA and 10 A⁻; each dose is 2 particles.

Added $\ce{H+}$ turns A⁻ into HA. Added $\ce{OH-}$ takes a proton from HA, making A⁻ and water. Either way the ratio shifts only a little, so <b>the pH moves only a little</b>.

**Callout (insight):** This dose is huge: it uses up a fifth of one store. Even so the pH moves only 0.18. A real dose, like the 1 cm³ in step 1, moves it by about 0.01.

**Changes:** `− the equation panel` · `+ the box again` · `+ add switch` · `+ live pH working`

**Metrics:** ph = 4.74 · ratio = 1 (live: 2 H⁺ → 4.56, 0.67; 2 OH⁻ → 4.92, 1.5)

**Interaction:** `toggle` "Add": nothing / 2 H⁺ / 2 OH⁻ (start nothing). The particles change, the panel and the metrics update.

### Step 6 · Design a buffer · technique

**Title:** Calculate a buffer's pH

**Scene:** The box goes. Top: a `panel` "Check step 1" (x 60, y 50, w 680): "A⁻: 0.1 − 0.001 = 0.099 mol", "HA: 0.1 + 0.001 = 0.101 mol", "$\mathrm{pH} = 4.74 + \log_{10}\dfrac{0.099}{0.101} = 4.73$". Below: a `panel` "More base than acid" (x 60, y 236, w 680): "0.1 mol/dm³ ethanoic acid + 0.2 mol/dm³ sodium ethanoate", "$\mathrm{pH} = 4.74 + \log_{10}\dfrac{0.2}{0.1}$", "$= 4.74 + \log_{10} 2 = \ ?$". After the answer the last line becomes "$= 4.74 + 0.30 = 5.04$" (highlighted).

**Body:**

Check the claim from step 1. A litre of buffer holds 0.1 mol of each. Adding 0.001 mol of $\ce{H+}$ turns 0.001 mol of A⁻ into HA, so the ratio becomes 0.099/0.101 and the pH 4.73.

To make a buffer with a higher pH, use more base than acid. What is the pH with 0.2 mol/dm³ sodium ethanoate and 0.1 mol/dm³ ethanoic acid?

After the reveal:

<b>5.04.</b> The ratio is 2 and $\log_{10} 2 = 0.30$. A buffer works best within about 1 pH unit of its pKa, where both stores are still large.

**Callout (concept):** To make a buffer for a different pH, choose a weak acid whose pKa is close to the pH you want, then fine-tune the ratio.

**Changes:** `− the box` · `+ check of step 1` · `+ a buffer with twice as much base` · `~ (after you answer) its pH fills in`

**Metrics:** ph = ? · ratio = 2 (after: ph = 5.04)

**Interaction:** `input`: "pH of the buffer: …" Answer 5.04, tolerance 0.02. Hint for 4.44: "You used the ratio upside down. It is base over acid: 0.2 ÷ 0.1." Hint for 4.74: "That's the pKa, the pH when the amounts are equal. Here there is twice as much base." Other: "pH = 4.74 + log₁₀(0.2 ÷ 0.1)."

### Step 7 · Blood's buffer · insight

**Title:** Blood: carbonic acid and hydrogencarbonate

**Scene:** The panels go. Top: $\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$ (y 60). Left: a `panel` "In blood (37 °C)" (x 60, y 110, w 380): "$\mathrm{p}K_a = 6.1$", "$[\ce{HCO3-}] : [\ce{H2CO3}] = 20 : 1$", "$\mathrm{pH} = 6.1 + \log_{10} 20 = 6.1 + 1.30 = 7.4$" (highlighted). Right: a `phScale` (x 460, y 200, w 315) with a pointer at 7.4, "blood 7.4", and "healthy: 7.35 to 7.45" under it. Bottom: "you breathe out the $\ce{CO2}$" (size 18, y 360).

**Body:**

Your blood's main buffer is carbonic acid, $\ce{H2CO3}$, made from dissolved carbon dioxide, with its conjugate base, hydrogencarbonate, $\ce{HCO3-}$. Blood holds about 20 times more base than acid.

The buffer equation gives 6.1 + log₁₀ 20 = <b>7.4</b>. When acid enters, $\ce{HCO3-}$ takes it up as $\ce{H2CO3}$, which breaks into $\ce{CO2}$ and water. You breathe that $\ce{CO2}$ out, which is one reason you pant after a sprint.

**Callout (warn):** A buffer doesn't hold the pH at 7, and it can't resist for ever. It keeps the pH near its own pKa, and once one store (A⁻ or HA) runs out, the pH changes fast.

**Changes:** `− the calculation panels` · `+ blood's equilibrium` · `+ blood's buffer worked` · `+ pH scale at 7.4`

**Metrics:** ph = 7.4 · ratio = 20

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The blood panels go. Left: the box of 10 HA and 10 A⁻. Right: a `panel` "Rules" (x 415, y 90, w 360): "buffer = weak acid + its conjugate base", "A⁻ mops up $\ce{H+}$; HA mops up $\ce{OH-}$", "$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\dfrac{[\ce{A-}]}{[\ce{HA}]}$", "equal amounts: pH = pKa", "blood: $\ce{H2CO3}$ / $\ce{HCO3-}$, pH 7.4".

**Body:**

<ul class="takeaways"><li>A <b>buffer</b> is a weak acid (HA) with plenty of its conjugate base (A⁻).</li><li>Added $\ce{H+}$ is taken by A⁻; added $\ce{OH-}$ is taken by HA. The ratio changes only a little.</li><li>$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\dfrac{[\ce{A-}]}{[\ce{HA}]}$: equal amounts give pH = pKa.</li><li>A buffer keeps the pH near its pKa, not at 7, and it fails once a store runs out.</li><li>Blood uses $\ce{H2CO3}$ and $\ce{HCO3-}$ (ratio 1 : 20) to stay at pH 7.4, helped by breathing out $\ce{CO2}$.</li></ul>

**Callout (next):** Next: "insoluble" salts dissolve a little too. Another equilibrium constant, $K_{sp}$, says exactly how much.

**Changes:** `− blood's buffer` · `+ the box of particles` · `+ recap card`

**Metrics:** ph = 4.74 · ratio = 1

## Recap

- Buffer = weak acid + its conjugate base, both in large amounts.
- A⁻ removes added $\ce{H+}$; HA removes added $\ce{OH-}$.
- $\mathrm{pH} = \mathrm{p}K_a + \log_{10}([\ce{A-}]/[\ce{HA}])$; equal amounts give pH = pKa.
- Ethanoic acid buffer (0.1/0.1): pH 4.74; 1 cm³ of 1 mol/dm³ acid moves it to 4.73.
- Blood: $\ce{H2CO3}$/$\ce{HCO3-}$, pKa 6.1, ratio 1 : 20, pH 7.4.

## Practice

1. Which pair makes a buffer: (a) HCl and NaCl, (b) ethanoic acid and sodium ethanoate, (c) NaOH and NaCl? — **Answer:** (b) — _Why:_ a buffer needs a weak acid and its conjugate base; HCl is strong and NaOH is not an acid.
2. Write the equation for how an ethanoic acid buffer removes added $\ce{OH-}$. — **Answer:** $\ce{CH3COOH + OH- -> CH3COO- + H2O}$ — _Why:_ the acid store gives a proton to $\ce{OH-}$; it balances (C 2, H 5, O 3, charge −1).
3. A buffer has equal concentrations of a weak acid (pKa 3.75) and its conjugate base. What is its pH? — **Answer:** 3.75 — _Why:_ ratio 1, $\log_{10} 1 = 0$, so pH = pKa.
4. Find the pH of 0.1 mol/dm³ ethanoic acid with 0.05 mol/dm³ sodium ethanoate. — **Answer:** 4.44 — _Why:_ $4.74 + \log_{10}(0.05/0.1) = 4.74 - 0.30 = 4.44$.
5. If a person breathes too slowly, $\ce{CO2}$ builds up in their blood. Use the blood equilibrium to say what happens to the blood's pH. — **Answer:** it falls (the blood becomes more acidic) — _Why:_ more $\ce{CO2}$ pushes $\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$ to the right, making more $\ce{H+}$ and raising $[\ce{H2CO3}]$ relative to $[\ce{HCO3-}]$.

## Visuals needed

- `glass`: two beakers coloured with `phColor` for the water-versus-buffer test.
- `rect` box with `counter` particles (stable ids `p0…p19`, text "HA" or "A⁻", tones `blue` and `accent`); $\ce{H+}$ counters that slide onto an A⁻ and fade (`alpha`).
- `phScale`: pointer at blood's pH 7.4.
- `panel`, `text`: the buffer equation, its derivation and the worked examples.

## Next up

`solubility-product`: equilibrium constants also describe salts that barely dissolve; $K_{sp}$ predicts when a precipitate forms.
