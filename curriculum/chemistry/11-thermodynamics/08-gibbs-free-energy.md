---
id: gibbs-free-energy
module: 11-thermodynamics
title: 'Gibbs free energy: will it go?'
summary: Limestone sits on a shelf for ever, yet in a kiln it turns into chuna. One number, ΔG = ΔH − TΔS, tells you whether a reaction will go, and at what temperature it starts.
level: intermediate
minutes: 10
requires: [entropy]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Gibbs free energy: will it go?

## Why this matters

Limestone can sit in a wall for a thousand years without changing. Put it in a lime kiln at about 900 °C and it breaks down into chuna (quicklime) and carbon dioxide. Its ΔH and ΔS hardly change with temperature, so what flips? Gibbs free energy, ΔG, weighs the heat cost against the entropy gain at a given temperature, and its sign says whether the reaction can go on its own.

## Goals

1. Derive ΔG = ΔH − TΔS from the total entropy (ticks at step 2)
2. Use the sign of ΔG to decide whether a reaction goes at a given temperature (ticks at step 3)
3. Find the temperature at which a reaction starts to go: T = ΔH ÷ ΔS (ticks at step 4)
4. Sort reactions into the four cases of ΔH and ΔS signs (ticks at step 5)

## Misconceptions this lesson fixes

- **If entropy increases, the reaction will go** → limestone's ΔS is positive, but at 25 °C ΔG = +130.4 kJ/mol, so it doesn't (step 3).
- **Endothermic reactions can never happen on their own** → above 837 °C limestone breaks down by itself (step 4).
- **ΔH and ΔS can be put straight into ΔG** → ΔS is in J/(K mol): divide by 1000 first, and use kelvin (step 6).
- **A negative ΔG means the reaction happens quickly** → diamond turning into graphite has ΔG = −2.9 kJ/mol but takes longer than the age of the Earth (step 7).

## Metrics (HUD)

| key  | label       | meaning                                 |
| ---- | ----------- | --------------------------------------- |
| temp | Temperature | temperature of the reaction, K (and °C) |
| dg   | ΔG          | Gibbs free energy change, kJ/mol        |
| go   | Will it go? | yes if ΔG is negative, no if positive   |

Checked values (python3; ΔH from `formation-and-combustion`, ΔS from `entropy`; 0 °C = 273 K). Limestone: ΔH = +178.3 kJ/mol, ΔS = +160.6 J/(K mol) = 0.1606 kJ/(K mol). ΔG = 178.3 − T × 0.1606: 298 K → 178.3 − 47.9 = +130.4; 300 → +130.1; 400 → +114.1; 500 → +98.0; 600 → +81.9; 700 → +65.9; 800 → +49.8; 900 → +33.8; 1000 → +17.7; 1100 → +1.6; 1200 → −14.4; 1300 → −30.5; 1400 → −46.5; 1500 → −62.6. Switch-over T = 178 300 ÷ 160.6 = 1110 K = 837 °C. Graph: T 0–1500 K over x 80–480; ΔG −100 to +200 over y 380–60. Hydrogen peroxide: ΔH = 2(−285.8) − 2(−187.8) = −196.0; ΔS = 2(69.9) + 205.2 − 2(109.6) = +125.8; ΔG(298) = −196.0 − 37.5 = −233.5. Freezing water: −6.01, −22.0 J/(K mol), T = 6010 ÷ 22.0 = 273 K. Ozone from oxygen: ΔH = 2(+142.7) = +285.4; ΔS = 2(238.9) − 3(205.2) = −137.8; ΔG(298) = 285.4 + 41.1 = +326.5. Cold pack: ΔH +25.7, ΔS +108.7: ΔG = 25.7 − 298 × 0.1087 = 25.7 − 32.4 = −6.7 kJ/mol; mistakes: 25.7 − 298 × 108.7 = −32 366.9; with T = 25: +23.0. Diamond → graphite: ΔH −1.9 (from `hess-law`), ΔS 5.7 − 2.4 = +3.3; ΔG = −1.9 − 1.0 = −2.9. Practice: −100 − 300 × 0.050 = −115; ammonia T = 92 200 ÷ 198.1 = 465 K; ice 6.01 − 298 × 0.0220 = −0.55; MgCO₃: ΔH −601.6 − 393.5 + 1095.8 = +100.7, ΔS 26.9 + 213.8 − 65.7 = +175.0, T = 100 700 ÷ 175.0 = 575 K = 302 °C.

## Storyboard

### Step 1 · Lime kiln · problem

**Title:** Why does limestone break down only when it is very hot?

**Scene:** Left: a lime kiln (`polygon` trapezoid, x 60–300, y 140–390, muted) with limestone lumps (`counter`s, muted) inside and a glow of flame (`counter`s, `error`) at the bottom; label "lime kiln, about 900 °C" (x 180, y 415). Right: equation `text` $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$ (x 560, y 80), "$\Delta H = +178.3$ kJ/mol: heat cost" (y 130), "$\Delta S = +160.6$ J/(K mol): spreading gain" (y 170), "At 25 °C: nothing happens" (y 240), "In the kiln: chuna forms" (y 280), "Where is the switch-over?" (y 350, `unknown`).

**Body:**

Limestone, $\ce{CaCO3}$, can stay unchanged in a wall for centuries. In a lime kiln at about 900 °C it breaks down into chuna (quicklime, $\ce{CaO}$) and carbon dioxide.

The reaction costs heat (ΔH positive) but makes a gas, so entropy rises (ΔS positive). One pulls each way. Who wins, and at what temperature does the winner change?

**Callout (concept):** Both numbers come from earlier lessons: ΔH from formation enthalpies, ΔS from standard entropies.

**Changes:** `+ lime kiln` · `+ the limestone reaction with ΔH and ΔS` · `+ the question`

**Metrics:** temp = ? · dg = ? · go = ?

### Step 2 · One number · derive

**Title:** From total entropy to ΔG

**Scene:** The kiln goes. Left: a `panel` (x 40, y 60, w 440) titled "Total entropy decides": "$\Delta S_\text{total} = \Delta S + \Delta S_\text{surr}$", "$\Delta S_\text{surr} = -\Delta H \div T$", "$\Delta S_\text{total} = \Delta S - \Delta H \div T$", "Multiply by $-T$:", "$-T\Delta S_\text{total} = \Delta H - T\Delta S$", "Call this $\Delta G$" (highlighted). Right: big `text` "$\Delta G = \Delta H - T\Delta S$" (x 640, y 180, size 28, `result`) and "it goes if $\Delta G < 0$" (y 240).

**Body:**

From the last lesson: a change goes on its own when the total entropy rises, and the surroundings gain $-\Delta H \div T$. So $\Delta S_\text{total} = \Delta S - \Delta H \div T$.

Multiply both sides by $-T$. That flips the sign, so "total entropy goes up" becomes "this quantity goes down". It is called the <b>Gibbs free energy change</b>: $\Delta G = \Delta H - T\Delta S$. <b>A reaction can go on its own when ΔG is negative.</b>

**Callout (concept):** ΔG needs only numbers about the reacting chemicals, ΔH and ΔS, plus the temperature. It is named after Josiah Willard Gibbs, who worked it out in the 1870s.

**Changes:** `− kiln` · `+ working from total entropy` · `+ ΔG = ΔH − TΔS`

**Metrics:** temp = ? · dg = ? · go = ?

### Step 3 · At room temperature · predict

**Title:** Does limestone break down at 25 °C?

**Scene:** The working goes. Left: a shelf (`segment`, x 60–360, y 300) with limestone lumps (`counter`s, muted) on it; "limestone at 25 °C" (x 210, y 340). Right: a `panel` (x 420, y 80, w 355) titled "At 25 °C = 298 K": "$\Delta S = 160.6$ J = $0.1606$ kJ", "$\Delta G = 178.3 - 298 \times 0.1606$", "$= ?$" (highlighted). After the reveal the last line becomes "$= 178.3 - 47.9 = +130.4$ kJ/mol" and `text` "ΔG positive: it does not go" (x 600, y 300, `error`).

**Body:**

At 25 °C, T = 298 K. Entropy is in joules, enthalpy in kilojoules, so first change ΔS to 0.1606 kJ/(K mol). Then put the numbers into ΔG = ΔH − TΔS.

Does limestone break down on its own at room temperature?

After the reveal:

$\Delta G = 178.3 - 47.9 = $ <b>+130.4 kJ/mol</b>. Positive, so it doesn't go. At 298 K the entropy gain, TΔS = 47.9 kJ/mol, is far too small to pay the heat cost of 178.3.

**Changes:** `− working` · `+ limestone on a shelf` · `+ ΔG at 298 K` · `~ (after you answer) ΔG = +130.4`

**Metrics:** temp = 298 K (25 °C) · dg = ? · go = ? (after the reveal: dg = +130.4 kJ/mol · go = no)

**Interaction:** `predict`: "At 25 °C, limestone…" Choices: (a) "breaks down, because it makes a gas and entropy increases" (b) "does not break down: ΔG is positive" ✔ (c) "can never break down by itself, because the reaction is endothermic". Hint for (a): "Entropy does increase, but count it with the heat cost: ΔG = 178.3 − 47.9. Is that negative?" Hint for (c): "'Never' is too strong. ΔG at 298 K is positive, but TΔS grows with temperature. The next step shows what happens when it is hotter."

### Step 4 · Turn up the heat · explore

**Title:** Above 1110 K, ΔG turns negative

**Scene:** The shelf goes. Left: a graph built from `segment`s: axes (x 80–480, y 60–380) with "T (K)" and "ΔG (kJ/mol)", ticks at T = 0, 500, 1000, 1500 and ΔG = −100, 0, 100, 200; a dashed zero line; the straight line of ΔG from (0, +178.3) to (1500, −62.6); the crossing marked "1110 K (837 °C)" (`result`); a dot (`counter`) at the slider's temperature. Right: a `panel` (x 520, y 80, w 255) titled with the temperature in K and °C: "$T\Delta S = $ …", "$\Delta G = $ … kJ/mol", verdict "does not go" / "goes" (highlighted). A slider sets T from 300 to 1500 K in steps of 100.

**Body:**

ΔH and ΔS hardly change with temperature, so treat them as fixed. But the entropy term, TΔS, grows as T rises. Drag the temperature.

ΔG falls in a straight line. It reaches zero where $T\Delta S = \Delta H$: $T = 178\,300 \div 160.6 = $ <b>1110 K (837 °C)</b>. Hotter than that, ΔG is negative and limestone breaks down. That is why lime kilns run at about 900 °C.

**Callout (tip):** The switch-over temperature is $T = \Delta H \div \Delta S$, with both in joules (or both in kilojoules).

**Changes:** `− shelf` · `+ graph of ΔG against temperature` · `+ slider: temperature`

**Metrics:** temp = 300 K (27 °C) · dg = +130.1 kJ/mol · go = no (live: e.g. 900 K → +33.8, no; 1200 K → −14.4, yes; 1500 K → −62.6, yes)

**Interaction:** `slider`: "Temperature (K)", 300 to 1500, step 100, starts at 300. The dot slides along the line; the panel and the metrics update.

### Step 5 · Four cases · technique

**Title:** The signs of ΔH and ΔS decide

**Scene:** The graph goes. Top: a 2 × 2 grid (`rect`s, columns x 260–400 and 400–540, rows y 70–150 and 150–230) with column headers "ΔS +" and "ΔS −" (y 55) and row headers "ΔH −" and "ΔH +" (x 245, right-aligned). Cells: "always goes", "goes when cold", "goes when hot", "never goes". The chosen cell is filled `accent`. Below: the example's equation (x 400, y 285), its values (y 330) and verdict (y 375, `result`). A `toggle` picks:

- **Always:** $\ce{2H2O2(l) -> 2H2O(l) + O2(g)}$; "ΔH = −196.0 kJ/mol · ΔS = +125.8 J/(K mol)"; "ΔG negative at every temperature (−233.5 kJ/mol at 298 K)".
- **When cold:** $\ce{H2O(l) -> H2O(s)}$; "ΔH = −6.01 kJ/mol · ΔS = −22.0 J/(K mol)"; "goes below 273 K (0 °C)".
- **When hot:** $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$; "ΔH = +178.3 kJ/mol · ΔS = +160.6 J/(K mol)"; "goes above 1110 K (837 °C)".
- **Never:** $\ce{3O2(g) -> 2O3(g)}$; "ΔH = +285.4 kJ/mol · ΔS = −137.8 J/(K mol)"; "ΔG positive at every temperature (+326.5 kJ/mol at 298 K)".

**Body:**

Switch between the four cases. When ΔH is negative and ΔS positive, both parts of ΔH − TΔS are negative: the reaction always goes. When ΔH is positive and ΔS negative, both are positive: it never goes on its own.

In the other two cases, temperature decides. A big T makes the TΔS term win, so a reaction with positive ΔS goes when hot, and one with negative ΔS goes only when cold.

**Callout (insight):** "Never" means never by itself. Ozone does form high in the air, but only because ultraviolet light from the Sun pushes energy in.

**Changes:** `− graph` · `+ grid of four cases` · `+ one example for each` · `+ switch: always, when cold, when hot, never`

**Metrics:** temp = 298 K (25 °C) · dg = −233.5 kJ/mol · go = yes (when cold: below 273 K; when hot: above 1110 K; never: +326.5 kJ/mol, no)

**Interaction:** `toggle`: "Always", "When cold", "When hot", "Never" (starts at Always). The highlighted cell, the example and the metrics update.

### Step 6 · Your turn: cold pack · technique

**Title:** Will the cold pack work at 25 °C?

**Scene:** The grid goes. Top: equation `text` $\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$ (x 400, y 70). Rows of `text`: "$\Delta H = +25.7$ kJ/mol" (x 400, y 130), "$\Delta S = +108.7$ J/(K mol)" (y 170), "$T = 25$ °C" (y 210), "$\Delta G = ?$" (y 260, `unknown`). After the reveal, a `panel` (x 170, y 290, w 460) with "$\Delta G = 25.7 - 298 \times 0.1087 = 25.7 - 32.4$", "$= -6.7$ kJ/mol: it goes" (highlighted).

**Body:**

In the last lesson the cold pack dissolved on its own even though it takes in heat. Now check it with numbers. Find ΔG for dissolving ammonium nitrate at 25 °C.

Hint: change ΔS to kJ/(K mol) and the temperature to kelvin first.

After the reveal:

$\Delta G = 25.7 - 298 \times 0.1087 = 25.7 - 32.4 = $ <b>−6.7 kJ/mol</b>. Negative, so it dissolves on its own: the entropy gain beats the heat cost.

**Changes:** `− grid` · `+ cold-pack data` · `~ (after you answer) the working`

**Metrics:** temp = 298 K (25 °C) · dg = ? · go = ? (after the reveal: dg = −6.7 kJ/mol · go = yes)

**Interaction:** `input`: "ΔG in kJ/mol (include the sign)". Answer −6.7, tolerance 0.1. Hint for 6.7: "Right size. TΔS (32.4) is bigger than ΔH (25.7), so ΔG is negative." Hint for −32 366.9 or −32 367: "ΔS is in joules. Use 0.1087 kJ/(K mol), not 108.7." Hint for 23.0: "Use kelvin: 25 °C is 298 K." Other answers: "ΔG = 25.7 − 298 × 0.1087."

### Step 7 · Will go, not fast · insight

**Title:** Negative ΔG doesn't mean fast

**Scene:** The cold-pack data goes. Left: a diamond (`polygon` gem shape, x 90–230, y 130–260, `blue`) labelled "diamond" (y 290); an arrow (`segment`, x 260 → 360, y 195); a pencil lead (`rect`, x 390–470, y 150–240, ink) labelled "graphite" (y 290). Under them: $\ce{C(diamond) -> C(graphite)}$ (x 280, y 340). Right: a `panel` (x 520, y 110, w 255) titled "At 298 K": "ΔH = −1.9 kJ/mol", "ΔS = +3.3 J/(K mol)", "ΔG = −2.9 kJ/mol", "Speed: far too slow to see" (highlighted).

**Body:**

Diamond turning into graphite (the "lead" in a pencil) has ΔG = −2.9 kJ/mol at room temperature. So diamonds can turn into graphite on their own. Yet a diamond ring lasts for ever.

ΔG says <b>whether</b> a reaction can go, not <b>how fast</b>. For diamond, the carbon atoms would have to break strong bonds first, and almost none have the energy. The change is far too slow to notice.

**Callout (warn):** A negative ΔG means "can go on its own", not "goes quickly". Methane and air have a hugely negative ΔG, yet a gas stove's methane waits safely until a spark lights it. How fast is a separate question: kinetics.

**Changes:** `− cold-pack data` · `+ diamond and graphite` · `+ ΔG card`

**Metrics:** temp = 298 K (25 °C) · dg = −2.9 kJ/mol · go = yes, but very slowly

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The diamond goes. Big `text` "$\Delta G = \Delta H - T\Delta S$" (x 400, y 100, size 30, `result`). Below, the 2 × 2 grid of cases from step 5 with no cell highlighted (y 150–310), and "switch-over: $T = \Delta H \div \Delta S$" (x 400, y 360).

**Body:**

- <b>$\Delta G = \Delta H - T\Delta S$</b>; it comes from the total entropy: $\Delta G = -T\Delta S_\text{total}$.
- <b>ΔG negative: the reaction can go on its own.</b> ΔG positive: it can't.
- Change ΔS to kJ/(K mol) and T to kelvin before you calculate.
- ΔH and ΔS signs give four cases; when they pull opposite ways, the switch-over is at $T = \Delta H \div \Delta S$.
- ΔG says whether, not how fast.

**Callout (next):** Next: internal energy and the first law. What exactly is the "heat" in ΔH, and what about work?

**Changes:** `− diamond` · `+ the ΔG equation and the four cases`

**Metrics:** temp = 1110 K (837 °C) · dg = 0 kJ/mol · go = switch-over

## Recap

- ΔG = ΔH − TΔS, with ΔS in kJ/(K mol) and T in K.
- ΔG < 0: the reaction can go on its own (feasible, or spontaneous); ΔG > 0: it can't.
- Limestone breaks down above T = ΔH ÷ ΔS = 1110 K (837 °C).
- ΔH −, ΔS +: always; ΔH +, ΔS −: never; otherwise the temperature decides.
- ΔG says nothing about rate.

## Practice

1. A reaction has ΔH = −100 kJ/mol and ΔS = +50 J/(K mol). Find ΔG at 300 K. — **Answer:** −115 kJ/mol — _Why:_ −100 − 300 × 0.050 = −100 − 15 = −115.
2. A reaction has positive ΔH and negative ΔS. At what temperatures does it go? — **Answer:** none — _Why:_ both ΔH and −TΔS are positive, so ΔG is always positive.
3. Making ammonia, $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$, has ΔH = −92.2 kJ/mol and ΔS = −198.1 J/(K mol). Below what temperature can it go? — **Answer:** 465 K (192 °C) — _Why:_ T = 92 200 ÷ 198.1 = 465 K; colder than that, ΔH beats −TΔS.
4. Ice melting has ΔH = +6.01 kJ/mol and ΔS = +22.0 J/(K mol). Find ΔG at 25 °C. Does ice melt? — **Answer:** −0.55 kJ/mol; yes — _Why:_ 6.01 − 298 × 0.0220 = 6.01 − 6.56 = −0.55, negative.
5. Magnesium carbonate breaks down: $\ce{MgCO3(s) -> MgO(s) + CO2(g)}$. ΔfH°: $\ce{MgCO3}$ −1095.8, $\ce{MgO}$ −601.6, $\ce{CO2}$ −393.5 kJ/mol; S°: 65.7, 26.9, 213.8 J/(K mol). Find the lowest temperature at which it goes. — **Answer:** about 575 K (302 °C) — _Why:_ ΔH = −601.6 − 393.5 + 1095.8 = +100.7 kJ/mol; ΔS = 26.9 + 213.8 − 65.7 = +175.0 J/(K mol); T = 100 700 ÷ 175.0 = 575 K.

## Visuals needed

- Lime kiln (built from math-2d): `polygon` kiln, `counter` lumps and flame glow.
- `panel`: the derivation, ΔG at 298 K, the slider readout, the working, the diamond card.
- ΔG graph (built from math-2d): axes, ticks and the straight line as `segment`s, a `counter` dot that slides with the temperature.
- Four-case grid (built from `rect`s and `text`), the chosen cell highlighted.
- Diamond and graphite (built from math-2d): `polygon` gem, `rect` pencil lead.

## Next up

`first-law`: internal energy, heat and work; why ΔH is the heat at constant pressure, and how it differs from the energy change in a sealed container.
