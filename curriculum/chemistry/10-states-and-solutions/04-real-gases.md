---
id: real-gases
module: 10-states-and-solutions
title: 'Real gases: when the ideal breaks'
summary: A CNG cylinder squeezed to 200 bar holds about 20 % more gas than pV = nRT allows. Find out why real molecules break the ideal gas rules, and when.
level: intermediate
minutes: 10
requires: [kinetic-theory, intermolecular-forces]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Real gases: when the ideal breaks

## Why this matters

Auto-rickshaws and buses across India run on CNG, compressed natural gas, squeezed to about 200 bar. At that pressure $pV = nRT$ gets the amount of gas in the cylinder wrong by about 20 %. Engineers who fill cylinders, and chemists who turn gases into liquids, need to know when the ideal gas rules break, and why.

## Goals

1. Explain why molecules' own size matters when a gas is squeezed hard (ticks at step 2)
2. Explain why attractions between molecules lower the pressure (ticks at step 3)
3. Write the van der Waals equation and link $a$ to intermolecular forces (ticks at step 4)
4. Use $Z = pV \div nRT$ to see when a gas behaves ideally (ticks at step 6)
5. Explain why a gas can only be liquefied below its critical temperature (ticks at step 8)

## Misconceptions this lesson fixes

- **Every gas obeys pV = nRT exactly** → at high pressure and low temperature, real gases can be 20 % or more away from it (steps 1, 5).
- **Attractions make molecules hit the walls harder** → a molecule about to hit the wall is pulled back by its neighbours, so it hits softer and the pressure is lower (step 3).
- **Squeezing hard enough turns any gas into a liquid** → above its critical temperature no pressure will liquefy a gas; methane stays a gas at room temperature however hard you squeeze (step 8).

## Metrics (HUD)

| key | label      | meaning                                          |
| --- | ---------- | ------------------------------------------------ |
| p   | Pressure   | pressure of the gas                              |
| own | Own volume | share of the space the molecules themselves take |
| Z   | Z          | $pV \div nRT$: 1 for an ideal gas                |
| n   | Amount     | amount of gas, in moles                          |

Checked values (python3), van der Waals with $a$ (kPa dm⁶ mol⁻²) and $b$ (dm³ mol⁻¹): He 3.46, 0.0238; $\ce{H2}$ 24.8, 0.0266; $\ce{N2}$ 137, 0.0387; $\ce{CH4}$ 228, 0.0428; $\ce{CO2}$ 364, 0.0427; $\ce{NH3}$ 422, 0.0371. Cylinder: ideal $n = 20\,000 \times 50 \div (8.31 \times 300) = 401$ mol $= 6.4$ kg; van der Waals $V_m = 0.1027$ dm³, $Z = 0.82$, $n = 487$ mol $= 7.8$ kg ($487 \div 401 = 1.21$); measured methane density at 300 K and 20 MPa is about 154 kg/m³, so about 7.7 kg. One mole of methane at 300 K: ideal volume $8.31 \times 300 \div p$ = 24.9, 2.49, 0.499, 0.249, 0.125 dm³ at 100, 1000, 5000, 10 000, 20 000 kPa; own volume $0.0428 \div V$ = 0.2, 1.7, 8.6, 17, 34 %. Z at 300 K for p = 100, 5000, 10 000, 20 000, 30 000, 40 000 kPa: $\ce{H2}$ 1.00, 1.04, 1.07, 1.16, 1.25, 1.35; $\ce{CH4}$ 1.00, 0.90, 0.82, 0.82, 0.98, 1.17. $\ce{CH4}$ at 20 000 kPa: 200 K 0.79, 300 K 0.82, 500 K 1.00; at 10 000 kPa: 0.47, 0.82, 0.98; lowest at 200 K: 0.38 near 6500 kPa. Critical temperatures: $\ce{N2}$ 126 K (−147 °C), $\ce{CH4}$ 191 K (−82 °C), $\ce{CO2}$ 304 K (31 °C), butane 425 K (152 °C), water 647 K (374 °C). Practice: ideal $8.31 \times 300 \div 1.00 = 2493$ kPa; $2240 \div 2493 = 0.90$; $8.31 \times 300 \div 0.9573 - 364 = 2604 - 364 = 2240$ kPa.

## Storyboard

### Step 1 · A CNG cylinder · problem

**Title:** How much gas really fits in a CNG cylinder?

**Scene:** Left: a steel gas cylinder lying on its side (`rect` x 60–400, y 150–290, thick outline, with a valve `rect` at the right end), packed with gas particles (`particleBox`, 40 particles, r 8, no outline), labelled "CNG: methane, $\ce{CH4}$" under it. Right: a `panel` (x 450, y 100, w 320) titled "The cylinder": "Volume: 50 dm³", "Pressure: 20 000 kPa (200 bar)", "Temperature: 27 °C = 300 K", "$pV = nRT$: 401 mol = 6.4 kg", "Weighed: about 7.7 kg. Why?" (highlighted).

**Body:**

Many auto-rickshaws run on CNG: natural gas, mostly methane ($\ce{CH4}$, 16 g/mol), squeezed into a steel cylinder at about 200 bar, 200 times the pressure of the air.

For a 50 dm³ cylinder at 27 °C, $pV = nRT$ gives $n = 20\,000 \times 50 \div (8.31 \times 300) = 401$ mol, or 6.4 kg. But weigh the gas and you find about 7.7 kg, <b>20 % more</b>. Where did the extra gas fit?

**Callout (concept):** 1 bar = 100 kPa, so 200 bar is 20 000 kPa.

**Changes:** `+ a CNG cylinder` · `+ the ideal prediction and the real mass`

**Metrics:** p = 20 000 kPa · own = ? · Z = ? · n = 401 mol predicted

### Step 2 · Squeeze harder · explore

**Title:** Squeezed hard, molecules fill the space

**Scene:** The cylinder and panel go. Left: a close-up window of methane (`particleBox`, x 60–360, y 90–390, lid, heat 2, r 9) with more particles the higher the pressure: 4, 8, 16, 26 or 40. Right: a `panel` (x 410, y 90, w 360) titled "1 mol of methane at 300 K": "ideal volume: 24.9 dm³", "molecules themselves: 0.043 dm³", "= 0.2 % of the space" (highlighted). Under it a bar (`rect` outline x 410–770, y 320–350) filled (tone `error`) to the molecules' share, labelled "molecules' own volume" above it. A slider sets the pressure: 100, 1000, 5000, 10 000 or 20 000 kPa.

**Body:**

The kinetic model treats molecules as points with no size. At normal pressure that is fine: one mole of methane spreads over 24.9 dm³, and the molecules themselves take only about 0.043 dm³, 0.2 % of the space.

Slide the pressure up. At 20 000 kPa the same mole is squeezed into 0.125 dm³, and the molecules take up <b>a third of it</b>. There is less empty space to move in than the ideal model thinks, so the gas is harder to squeeze.

**Callout (insight):** Molecules taking up room pushes the pressure up, above what $pV = nRT$ predicts.

**Changes:** `− the cylinder` · `+ close-up of methane molecules` · `+ own-volume bar` · `+ slider for the pressure`

**Metrics:** p = 100 kPa · own = 0.2 % · Z = ? · n = 1 mol (live: 1000 kPa → 1.7 %; 5000 → 8.6 %; 10 000 → 17 %; 20 000 → 34 %)

**Interaction:** `slider`: pressure, snaps to 100, 1000, 5000, 10 000, 20 000 kPa (starts at 100). The particles, card, bar and metrics update live.

### Step 3 · Pulled back · predict

**Title:** Attractions between molecules: more or less pressure?

**Scene:** The window, card and bar go. A container wall on the right (thick `segment`, x 560, y 80–380) with hatching. One molecule (`counter`, r 14, tone `blue`) at (470, 230) heading for the wall (arrow `segment`, tone `accent`). Behind it, four neighbours (`counter`, r 14, tone `muted`) at the left, each with a dashed pull arrow (`segment`, tone `error`) from the molecule towards it. Label "neighbours pull it back" over the dashed arrows. Before the reveal: `text` "pressure: ?" (tone `unknown`) at the bottom. After the reveal: "softer hits: pressure lower than $pV = nRT$ says" (tone `result`).

**Body:**

Real molecules attract each other a little: these are the intermolecular forces you met earlier. In the middle of the gas, the pulls from all sides cancel. But a molecule about to hit the wall has neighbours only behind it. How do these attractions change the pressure?

After the reveal:

The neighbours pull the molecule back as it is about to hit, so it <b>hits the wall softer</b>. Every hit is a little weaker, so the pressure is <b>lower</b> than $pV = nRT$ predicts.

**Changes:** `− the window and bar` · `+ a molecule about to hit the wall` · `+ its neighbours pulling back` · `~ (after you answer) lower pressure`

**Metrics:** p = ? · own = ? · Z = ? · n = ? (after the reveal: p = lower than ideal)

**Interaction:** `predict`: "Attractions between molecules make the pressure of a real gas…" Choices: (a) "higher than $pV = nRT$ says" (b) "lower than $pV = nRT$ says" ✔ (c) "the same: the pulls cancel" (d) "zero: the molecules stick together". Hint for (a): "Look at which way the neighbours pull: away from the wall, so the hit is softer." Hint for (c): "In the middle the pulls cancel, but next to the wall all the neighbours are on one side." Hint for (d): "The pulls are weak compared with the molecules' motion. They slow a hit down; they don't stop it."

### Step 4 · Two corrections · derive

**Title:** The van der Waals equation

**Scene:** The wall and molecules go. Left: a `panel` (x 40, y 70, w 380) titled "Fixing $pV = nRT$": "pulls lower the pressure: add it back", "$p \to p + an^2 \div V^2$", "molecules take room: subtract it", "$V \to V - nb$", "$(p + an^2 \div V^2)(V - nb) = nRT$" (highlighted). Right: a `table` (x 450, y 70, columns 110, 110, 110): header "Gas · a · b"; rows "He · 3.5 · 0.024", "$\ce{H2}$ · 25 · 0.027", "$\ce{N2}$ · 137 · 0.039", "$\ce{CH4}$ · 228 · 0.043", "$\ce{CO2}$ · 364 · 0.043", "$\ce{NH3}$ · 422 · 0.037". Under the table, `text` "a in kPa dm⁶/mol², b in dm³/mol" (size 14).

**Body:**

In 1873 Johannes van der Waals fixed the ideal gas equation with two numbers for each gas. <b>b</b> is the room the molecules themselves take up, per mole, so the free space is $V - nb$. <b>a</b> measures how strongly the molecules attract, and adds back the pressure the pulls take away.

Look at a: tiny for helium, whose atoms barely attract, and big for ammonia, whose molecules form hydrogen bonds. <b>Stronger intermolecular forces, bigger a.</b>

**Callout (tip):** The pull correction grows with $(n \div V)^2$: it only matters when the molecules are crowded close together.

**Changes:** `− the wall and molecules` · `+ the two corrections` · `+ table of a and b`

**Metrics:** p = $p + an^2 \div V^2$ · own = $nb$ · Z = ? · n = any

### Step 5 · Z tells you · explore

**Title:** Z = pV ÷ nRT: how far from ideal?

**Scene:** The panel and table go. Left: `axes` (x 90–470, y 60–360) with pressure from 0 to 40 000 kPa across and Z from 0.2 to 1.5 up. A dashed line at Z = 1 labelled "ideal". Two curves worked out with the van der Waals equation at 300 K: $\ce{H2}$ (tone `blue`, rising) and $\ce{CH4}$ (tone `error`, dipping to about 0.82, then rising), labelled at their right ends. A dot on each curve at the chosen pressure, and a dashed vertical line there. Right: a `panel` (x 530, y 90, w 240) titled "At 300 K": "p = 20 000 kPa", "$\ce{H2}$: Z = 1.16", "$\ce{CH4}$: Z = 0.82", "ideal: Z = 1". A slider sets the pressure: 100, 5000, 10 000, 20 000, 30 000 or 40 000 kPa.

**Body:**

Chemists measure how far a gas is from ideal with $Z = pV \div nRT$. For an ideal gas Z is always 1. Below 1, attractions win: the gas is easier to squeeze than ideal. Above 1, the molecules' own size wins.

Slide the pressure. Hydrogen's molecules barely attract, so its Z climbs above 1. Methane attracts more: its Z first <b>dips to about 0.82</b>, then rises as the molecules get crowded.

**Callout (concept):** Z is called the compressibility factor. Near 100 kPa, Z is close to 1 for every gas: that is why $pV = nRT$ works so well at RTP.

**Changes:** `− the corrections and table` · `+ graph of Z against pressure` · `+ slider for the pressure`

**Metrics:** p = 20 000 kPa · own = 34 % · Z = 0.82 · n = 1 mol (live: Z for $\ce{CH4}$ at 100 kPa → 1.00; 5000 → 0.90; 10 000 → 0.82; 30 000 → 0.98; 40 000 → 1.17)

**Interaction:** `slider`: pressure, snaps to 100, 5000, 10 000, 20 000, 30 000, 40 000 kPa (starts at 20 000). The dots, line, card and metrics update live.

### Step 6 · Hot or cold · insight

**Title:** Cold gases stray furthest from ideal

**Scene:** The same axes, now with only the methane curve, drawn for the chosen temperature (tone `error`), and the dashed ideal line. The panel (x 530, w 240) titled "$\ce{CH4}$ at 20 000 kPa": "T = 300 K", "Z = 0.82" (highlighted). A `toggle` picks the temperature: 200 K, 300 K or 500 K.

**Body:**

Switch the temperature. At 200 K the methane curve dips deep, to about 0.38. At 500 K it hugs the ideal line. In a cold gas the molecules move slowly, so the pulls between them have more time to act.

So a real gas behaves <b>most like an ideal gas at high temperature and low pressure</b>: molecules far apart and moving fast.

**Callout (insight):** Helium and hydrogen, with tiny a values, are the most ideal gases. Ammonia and water vapour, with strong attractions, are the least.

**Changes:** `− hydrogen curve and pressure slider` · `+ switch: 200 K, 300 K, 500 K`

**Metrics:** p = 20 000 kPa · own = 34 % · Z = 0.82 · n = 1 mol (200 K: Z = 0.79; 500 K: Z = 1.00)

**Interaction:** `toggle`: "200 K", "300 K" (starts here), "500 K". The curve, card and metrics change.

### Step 7 · Back to the cylinder · technique

**Title:** 487 moles, not 401

**Scene:** The graph goes. The cylinder from step 1 returns on the left. Right: a `panel` (x 450, y 90, w 320) titled "Real methane": "at 20 000 kPa, 300 K: Z = 0.82", "$n = pV \div ZRT$", "$n = 401 \div 0.82 = 487$ mol", "$487 \times 16 = 7.8$ kg" (highlighted), "measured: about 7.7 kg".

**Body:**

At 200 bar and 300 K, methane's Z is about 0.82. The attractions let the gas squeeze into less space than ideal, so the cylinder holds more: $n = pV \div ZRT = 401 \div 0.82 = 487$ mol.

That is 7.8 kg of methane, close to the 7.7 kg measured. The van der Waals equation, with two numbers for methane, fixes most of the 20 % error.

**Callout (tip):** For a real gas, write $pV = ZnRT$. Use Z = 1 at everyday pressures, and a measured or calculated Z when the gas is squeezed hard.

**Changes:** `− the graph` · `+ the cylinder` · `+ the corrected working`

**Metrics:** p = 20 000 kPa · own = 34 % · Z = 0.82 · n = 487 mol

### Step 8 · Gas to liquid · insight

**Title:** Why LPG is a liquid but CNG is not

**Scene:** The panel goes; the cylinder shrinks to an upright CNG cylinder (`rect`, x 60–160, y 120–380) full of gas particles (`particleBox`, no outline), labelled "CNG (methane)". Beside it an LPG cylinder (`rect`, x 210–310, y 120–380) with liquid at the bottom (`rect`, tone `blue`, filled, y 230–378) and a few gas particles above it, labelled "LPG (butane)". Right: a `table` (x 360, y 90, columns 180, 220): header "Gas · Critical temperature"; rows "$\ce{N2}$ · −147 °C", "$\ce{CH4}$ · −82 °C", "$\ce{CO2}$ · 31 °C", "butane · 152 °C", "water · 374 °C". Under it, `text` "Room temperature: about 25 °C" (tone `result`).

**Body:**

Squeeze a gas and cool it, and the attractions can win completely: the molecules clump into a liquid. Butane does this at room temperature under a few bar, so an LPG cylinder holds <b>liquid</b>, with gas above it.

But above its <b>critical temperature</b>, a gas cannot be turned into a liquid however hard you squeeze: the molecules move too fast for the pulls to hold them. Methane's is −82 °C, far below room temperature, so CNG stays a gas, even at 200 bar.

**Callout (warn):** Squeezing alone does not always make a liquid. Nitrogen and methane must first be cooled below their critical temperatures; carbon dioxide only liquefies under pressure below 31 °C.

**Changes:** `~ the cylinder stands up` · `+ an LPG cylinder with liquid inside` · `+ table of critical temperatures`

**Metrics:** p = high · own = large · Z = far below 1 · n = more fits as a liquid

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The cylinders and table go. A `panel` (x 120, y 80, w 560) titled "Real gases": "molecules take room → p above ideal", "molecules attract → p below ideal", "$(p + an^2 \div V^2)(V - nb) = nRT$", "$Z = pV \div nRT$: 1 when ideal", "most ideal: hot, low pressure".

**Body:**

- Real molecules have <b>size</b> (b) and <b>attract</b> each other (a); the ideal model ignores both.
- Their own size pushes the pressure up; attractions pull it down.
- The <b>van der Waals equation</b> corrects for both: $(p + an^2 \div V^2)(V - nb) = nRT$. Stronger intermolecular forces mean a bigger a.
- $Z = pV \div nRT$ is 1 for an ideal gas. Real gases are nearly ideal at high temperature and low pressure.
- A gas can only be liquefied below its <b>critical temperature</b>.

**Callout (next):** Next: a mixture of gases, like air. Each gas pushes on the walls as if it were alone.

**Changes:** `− the cylinders and table` · `+ the rules for real gases`

**Metrics:** p = corrected · own = b · Z = 1 if ideal · n = any

## Recap

- Real gases differ from ideal ones because molecules have volume and attract each other.
- Van der Waals: $(p + an^2 \div V^2)(V - nb) = nRT$; a grows with intermolecular forces, b with molecular size.
- Compressibility factor $Z = pV \div nRT$: Z < 1 when attractions win, Z > 1 when size wins.
- Gases are most ideal at high temperature and low pressure.
- Above its critical temperature, no pressure can liquefy a gas.

## Practice

1. 1.00 mol of $\ce{CO2}$ in a 1.00 dm³ flask at 300 K has a pressure of 2240 kPa. What would an ideal gas have? What is Z? — **Answer:** 2493 kPa; Z = 0.90 — _Why:_ $8.31 \times 300 \div 1.00 = 2493$ kPa, and $Z = 2240 \div 2493 = 0.90$.
2. In question 1, is Z below 1 because of attractions or because of molecular size? — **Answer:** attractions — _Why:_ Z below 1 means the gas pushes less than an ideal one, which is what the pulls between molecules do.
3. Use the van der Waals equation ($a = 364$, $b = 0.0427$) to check the pressure in question 1. — **Answer:** about 2240 kPa — _Why:_ $p = 8.31 \times 300 \div (1.00 - 0.0427) - 364 \div 1.00^2 = 2604 - 364 = 2240$ kPa.
4. Which is closer to an ideal gas at RTP: helium or ammonia? Why? — **Answer:** helium — _Why:_ its atoms barely attract (a = 3.5) and are tiny; ammonia molecules form hydrogen bonds (a = 422).
5. A cylinder of carbon dioxide is kept in a hot store room at 40 °C. Can it contain liquid carbon dioxide? — **Answer:** no — _Why:_ 40 °C is above the critical temperature of $\ce{CO2}$, 31 °C, so it stays a gas however high the pressure.

## Visuals needed

- `cylinder` (built from `rect`): a steel gas cylinder lying down or standing up, with gas particles or liquid inside.
- `particleBox`: a close-up of methane whose particle count follows the pressure.
- `counter` + `segment`: a molecule about to hit a wall, pulled back by its neighbours (dashed arrows).
- `axes` + `plot`: Z against pressure for $\ce{H2}$ and $\ce{CH4}$ at 300 K, and for $\ce{CH4}$ at 200, 300 and 500 K (worked out from the van der Waals equation), with the ideal line Z = 1.
- `panel`, `table`: corrections, a and b values, critical temperatures.

## Next up

`partial-pressures`: in a mixture of gases, like air, each gas pushes on the walls as if it were alone, and the pushes add up.
