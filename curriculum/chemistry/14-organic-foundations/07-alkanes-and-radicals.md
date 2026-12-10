---
id: alkanes-and-radicals
module: 14-organic-foundations
title: Alkanes and free-radical substitution
summary: Methane and chlorine can sit together in the dark for days, yet react within minutes in sunlight. Follow the radicals that light sets loose.
level: intermediate
minutes: 10
requires: [curly-arrows]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Alkanes and free-radical substitution

## Why this matters

Alkanes such as methane (the gas in biogas and natural gas) and butane (LPG) ignore acids, alkalis and most other chemicals. Yet mixed with chlorine in sunlight, methane reacts within minutes. The reason is a chain reaction carried by radicals, the same kind of chain that lets one chlorine atom destroy thousands of ozone molecules high in the sky.

## Goals

1. Explain why alkanes are so unreactive (ticks at step 2)
2. Explain why light is needed: it must break the weakest bond, Cl–Cl (ticks at step 3)
3. Decide with bond enthalpies which way a chlorine radical attacks methane (ticks at step 5)
4. Write the initiation, propagation and termination steps (ticks at step 6)
5. Explain why the reaction gives a mixture of products (ticks at step 8)

## Misconceptions this lesson fixes

- **Light warms the gases, and heat makes them react** → only light with enough energy per photon to break Cl–Cl works; at 500 nm and beyond no bond can break, however bright (step 3).
- **The chlorine atom swaps straight in for a hydrogen** → making C–Cl (340) gives back less than breaking C–H (410) costs, so it takes an H atom instead (steps 4 and 5).
- **Each photon makes one molecule of product** → the radical comes back after each cycle, so one photon can start a chain of thousands (steps 6 and 7).
- **Substitution stops after one swap** → chloromethane reacts again, giving a mixture up to $\ce{CCl4}$ (step 8, warn).

## Metrics (HUD)

| key   | label | meaning                               |
| ----- | ----- | ------------------------------------- |
| light | Light | energy of one mole of photons, kJ/mol |
| bond  | Bond  | the bond being broken or the stage    |
| dh    | ΔH    | enthalpy change of the step, kJ/mol   |

Checks (python3): bond enthalpies as in `bond-enthalpy` (A Level data booklet averages, kJ/mol): C–H 410, Cl–Cl 242, H–Cl 431, C–C 350; plus C–Cl 340 from the same booklet. Photon energy per mole $E = N_A hc/\lambda$ with $N_A = 6.02 \times 10^{23}$, $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s: $N_A hc = 0.1197$ J m/mol, so $E = 119\,738 / \lambda$ kJ/mol with λ in nm ("about 120,000 ÷ λ"): 250 → 479, 300 → 399, 350 → 342, 400 → 299, 450 → 266, 500 → 239, 550 → 218, 600 → 200, 650 → 184, 700 → 171. Thresholds: Cl–Cl 242 → 495 nm; C–C 350 → 342 nm; C–H 410 → 292 nm. Route A $\ce{CH4 + Cl^. -> CH3^. + HCl}$: $410 - 431 = -21$. Route B $\ce{CH4 + Cl^. -> CH3Cl + H^.}$: $410 - 340 = +70$. Second propagation $\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$: $242 - 340 = -98$. Overall $\ce{CH4 + Cl2 -> CH3Cl + HCl}$: $(410 + 242) - (340 + 431) = 652 - 771 = -119$ = $-21 + (-98)$ ✔; atoms C 1, H 4, Cl 2 both sides. Termination: $\ce{Cl^. + Cl^. -> Cl2}$ −242; $\ce{CH3^. + Cl^. -> CH3Cl}$ −340; $\ce{CH3^. + CH3^. -> C2H6}$ −350. Electronegativity C 2.5, H 2.1, difference 0.4. Further substitution: each $\ce{CH_{n}Cl_{4-n} + Cl2 -> CH_{n-1}Cl_{5-n} + HCl}$ breaks C–H + Cl–Cl and makes C–Cl + H–Cl: −119 each (estimate). Practice: ethane $\ce{C2H6 + Cl2 -> C2H5Cl + HCl}$ (C 2, H 6, Cl 2 ✔); $\ce{C2H5^. + C2H5^. -> C4H10}$ (C 4, H 10 ✔).

## Storyboard

### Step 1 · Light or dark · problem

**Title:** Why does this mixture need light?

**Scene:** Two gas jars (`glass` jar, 80 × 140) of methane and chlorine. Left jar (base (200, 300)) full of pale yellow-green gas, behind a dark `rect` (x 130–270, y 140–320, tone `ink`, fill 0.25); label "kept in the dark" (y 345) and "still green after days" (y 375, muted). Right jar (base (560, 300)) almost colourless, with a sun (`circle` filled, tone `given`, at (690, 110), r 26, plus 8 short ray `segment`s); label "in sunlight" (y 345) and "green fades in minutes" (y 375, tone `result`). A "?" (tone `unknown`) at (380, 220).

**Body:**

Fill two jars with methane and chlorine. Keep one in the dark: days later it is still yellow-green. Put the other in sunlight: the colour fades within minutes, and misty hydrogen chloride forms.

Methane is famous for ignoring most chemicals. <b>What does the light do that the dark can't?</b>

**Callout (warn):** Chlorine is poisonous, and the mixture can react violently in bright light. This is a demonstration for a fume cupboard, with small amounts and a trained teacher. Here you study it on paper.

**Changes:** `+ two jars of methane and chlorine` · `+ one in the dark, one in sunlight`

**Metrics:** light = ? · bond = ? · dh = ?

### Step 2 · Why alkanes sit still · insight

**Title:** Nothing for a reagent to grab

**Scene:** The jars and sun go. Left: methane (`molecule` preset, ball, r 22) at (200, 220), label "methane, $\ce{CH4}$" (y 340). Right: `panel` (x 400, y 100, w 370) "Why alkanes are unreactive": "C–H bonds: strong, 410 kJ/mol", "C 2.5, H 2.1: barely polar", "no lone pairs, no π bond", "nothing for a nucleophile or electrophile".

**Body:**

Alkanes contain only C–C and C–H single bonds. Both are strong, and carbon and hydrogen pull on electrons almost equally (2.5 against 2.1), so there is no δ+ or δ− for a reagent to aim at.

With no lone pairs and no π bond, alkanes give a nucleophile nothing to attack and an electrophile nothing to take. They burn, and they react with <b>radicals</b>, which need no charges at all.

**Callout (concept):** Alkanes used to be called paraffins, from Latin for "too little affinity": they react with very little.

**Changes:** `− the jars and sun` · `+ methane` · `+ a card of reasons`

**Metrics:** light = ? · bond = C–H 410 · dh = ?

### Step 3 · Light as energy · explore

**Title:** Which bond can the light break?

**Scene:** Methane and card go. Three horizontal bars (`rect`, from x 230, 1 scene unit per kJ/mol, height 30) at y 150, 220, 290, labels right-aligned at x 215: "Cl–Cl 242", "C–C 350", "C–H 410". A dashed vertical line (`segment`, tone `accent`) at x = 230 + E (y 110–330) with "light: E kJ/mol" above it (y 95). Bars at or below E turn tone `result` ("can break"); the others stay `muted`. Under: "wavelength: λ nm (colour)" (y 370) and "can break: …" (y 405).

**Body:**

Light comes in packets called photons. One mole of photons carries $E = \tfrac{N_A hc}{\lambda}$, about 120,000 kJ/mol divided by the wavelength in nm. Shorter wavelength, more energy.

Slide the wavelength down from red light. Nothing breaks until the photons reach <b>242 kJ/mol</b>, the Cl–Cl bond enthalpy, below about 495 nm. Breaking a C–H bond would need ultraviolet below about 292 nm.

**Callout (insight):** Sunlight at the ground has almost no light below about 290 nm, so it splits Cl–Cl but leaves C–H alone. Each $\ce{Cl2}$ splits homolytically: $\ce{Cl2 -> 2Cl^.}$.

**Changes:** `− methane and card` · `+ three bond-enthalpy bars` · `+ a light-energy line` · `+ a wavelength slider`

**Metrics:** light = 200 kJ/mol (live: 479, 399, 342, 299, 266, 239, 218, 200, 184, 171 for 250–700 nm) · bond = none (live: the strongest bond the light can break: Cl–Cl at 350–450 nm, C–C at 300 nm, C–H at 250 nm) · dh = ?

**Interaction:** `slider` "Wavelength (nm)", 250 to 700 in steps of 50 (start 600). The line moves; bars light up; metrics update.

### Step 4 · Radical meets methane · predict

**Title:** What does a chlorine radical do to methane?

**Scene:** The bars go. Left: methane (`molecule` id `ch4`, letters, every H; C at (230, 220), H right at (290, 220)) and a chlorine radical (`molecule` id `clr`, letters, Cl at (370, 220), with its unpaired electron as a blue `dot` to its upper left). Right: `panel` (x 470, y 110, w 300) "Chlorine radical": "7 outer electrons", "1 unpaired: wants a partner". After the reveal: three fish-hook arrows (one electron from the C–H bond to the C, one from the C–H bond to between H and Cl, one from the Cl's dot to between H and Cl); the panel shows "$\ce{CH4 + Cl^. -> CH3^. + HCl}$", "a new radical: methyl".

**Body:**

Sunlight has made chlorine radicals, $\ce{Cl^.}$. One bumps into a methane molecule. Its unpaired electron needs a partner. What happens?

After the reveal:

<b>It takes a hydrogen atom.</b> The C–H bond breaks homolytically: one electron pairs with the chlorine's to make H–Cl; the other stays on the carbon. That leaves a <b>methyl radical</b>, $\ce{CH3^.}$, with its own unpaired electron.

**Callout (concept):** "Substitution" means one atom swaps for another. Overall a Cl will replace an H, but not in one move, as the next step shows.

**Changes:** `− the bars` · `+ methane and a chlorine radical` · `+ a card` · `~ (after you answer) three fish-hook arrows`

**Metrics:** light = — · bond = C–H · dh = ?

**Interaction:** `predict`: "When $\ce{Cl^.}$ hits $\ce{CH4}$, what forms?" Choices: (a) "$\ce{CH3^.}$ and HCl: it pulls off a hydrogen atom" ✔ (b) "$\ce{CH3Cl}$ and $\ce{H^.}$: it swaps straight in for a hydrogen" (c) "Nothing: methane is unreactive". Hint for (b): "Compare the bonds: making C–Cl gives back 340 kJ/mol, less than the 410 that breaking C–H costs. The next step shows the numbers." Hint for (c): "Methane ignores charged reagents, but a radical is hungry enough to pull off an H atom."

### Step 5 · Which swap wins? · derive

**Title:** Bond enthalpies pick the route

**Scene:** The molecules go. Left: `table` (x 40, y 110) "Bond | kJ/mol": C–H 410, H–Cl 431, C–Cl 340, Cl–Cl 242. Right: `panel` (x 330, y 110, w 440). Toggle: Route A: "$\ce{CH4 + Cl^. -> CH3^. + HCl}$", "break C–H: +410", "make H–Cl: −431", "ΔH = −21 kJ/mol" (highlighted). Route B: "$\ce{CH4 + Cl^. -> CH3Cl + H^.}$", "break C–H: +410", "make C–Cl: −340", "ΔH = +70 kJ/mol" (highlighted). Under the panel (y 340): "downhill: this one happens" (tone `result`) or "uphill: too costly" (tone `error`).

**Body:**

Each route breaks one C–H bond (410 kJ/mol in) and makes one new bond. Route A makes H–Cl, giving back 431, so ΔH = 410 − 431 = <b>−21 kJ/mol</b>. Route B makes C–Cl, giving back only 340: ΔH = <b>+70 kJ/mol</b>.

Route A gives out energy; route B would need 70 kJ/mol more. So the radical takes a hydrogen atom, as you saw. Switch between the routes to compare.

**Callout (tip):** These are the same average bond enthalpies as in the bond-enthalpy lesson: ΔH = bonds broken − bonds made.

**Changes:** `− methane and the radical` · `+ bond-enthalpy table` · `+ a switch: route A or B` · `+ working card`

**Metrics:** light = — · bond = C–H · dh = −21 kJ/mol (live: route B +70 kJ/mol)

**Interaction:** `toggle` "Route": A: takes H (start) / B: swaps in. The card and verdict change.

### Step 6 · A chain reaction · explore

**Title:** Start, keep going, stop

**Scene:** The table goes. Left: a loop of two radicals, "$\ce{Cl^.}$" at (190, 140) and "$\ce{CH3^.}$" at (190, 320) (size 26), with a curved arrow down the left side labelled "+ $\ce{CH4}$, out HCl" (x 60) and one up the right side labelled "+ $\ce{Cl2}$, out $\ce{CH3Cl}$" (x 330). Right: `panel` (x 420, y 90, w 350), switched by the toggle. Initiation: "$\ce{Cl2 -> 2Cl^.}$", "light breaks Cl–Cl", "makes the first radicals". Propagation: "$\ce{Cl^. + CH4 -> CH3^. + HCl}$", "$\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$", "a radical in, a radical out". Termination: "$\ce{Cl^. + Cl^. -> Cl2}$", "$\ce{CH3^. + Cl^. -> CH3Cl}$", "$\ce{CH3^. + CH3^. -> C2H6}$", "two radicals in, none out". The loop arrows turn tone `accent` only for propagation.

**Body:**

The methyl radical is hungry too. It pulls a Cl atom off a $\ce{Cl2}$ molecule, making chloromethane, $\ce{CH3Cl}$, and a new $\ce{Cl^.}$, which attacks the next methane. Round and round the loop it goes.

Use the switch to see the three stages: <b>initiation</b> makes radicals, <b>propagation</b> uses one radical and makes another, <b>termination</b> joins two radicals and ends a chain.

**Callout (insight):** Because propagation hands the radical on, one photon can start a chain that turns thousands of methane molecules into chloromethane.

**Changes:** `− the table and card` · `+ the radical loop` · `+ a switch: three stages` · `+ equations card`

**Metrics:** light = — · bond = Cl–Cl (live: initiation Cl–Cl; propagation C–H, Cl–Cl; termination none) · dh = +242 kJ/mol (live: propagation −21 and −98; termination −242, −340, −350)

**Interaction:** `toggle` "Stage": Initiation (start) / Propagation / Termination.

### Step 7 · Adding the loop · prove

**Title:** The radicals cancel out

**Scene:** The loop goes. `panel` (x 60, y 70, w 680) "Add the two propagation steps": "$\ce{Cl^. + CH4 -> CH3^. + HCl}$ ΔH = −21", "$\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$ ΔH = −98", "$\ce{Cl^.}$ and $\ce{CH3^.}$ appear on both sides: cancel", "$\ce{CH4 + Cl2 -> CH3Cl + HCl}$ ΔH = −119" (highlighted), "check: (410 + 242) − (340 + 431) = −119". Under it (y 340): "methane + chlorine → chloromethane + hydrogen chloride".

**Body:**

Add the two propagation steps. Each radical is made in one step and used in the other, so they cancel. What is left is the overall equation: $\ce{CH4 + Cl2 -> CH3Cl + HCl}$. One H has been substituted by one Cl.

The ΔH values add too: −21 + (−98) = <b>−119 kJ/mol</b>. Working from the overall equation gives the same: break C–H and Cl–Cl (652 in), make C–Cl and H–Cl (771 out).

**Callout (concept):** The radicals are like a relay baton: handed on, never used up. That is why they never appear in the overall equation.

**Changes:** `− the loop and card` · `+ the propagation steps added up`

**Metrics:** light = — · bond = C–H, Cl–Cl · dh = −119 kJ/mol

### Step 8 · Not one product · insight

**Title:** The swapping doesn't stop at one

**Scene:** The card goes. A row of formulas (y 160, size 22): "$\ce{CH4}$" (x 80), "$\ce{CH3Cl}$" (x 245), "$\ce{CH2Cl2}$" (x 410), "$\ce{CHCl3}$" (x 570), "$\ce{CCl4}$" (x 720), with arrows (`segment`) between them labelled "+ $\ce{Cl2}$" above (y 125). Names under (y 205, muted): "methane", "chloromethane", "dichloromethane", "trichloromethane", "tetrachloromethane". Bottom `text` (y 300): "termination also makes a little ethane, $\ce{C2H6}$" and (y 340): "result: a mixture, separated by distillation".

**Body:**

Chloromethane still has C–H bonds, so a chlorine radical can attack it too, and again, and again. Each swap breaks C–H and Cl–Cl and makes C–Cl and H–Cl: about −119 kJ/mol every time.

So the jar ends up with a <b>mixture</b>: chloromethane, dichloromethane, trichloromethane (chloroform) and tetrachloromethane, plus traces of ethane from termination.

**Callout (warn):** Free-radical substitution does not stop neatly after one swap. Using a large excess of methane makes chloromethane the main product, because a radical is then far more likely to meet methane than chloromethane.

**Changes:** `− the working card` · `+ the chain of further substitutions` · `+ the mixture`

**Metrics:** light = — · bond = C–H · dh = −119 kJ/mol each

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The row goes. Left: the radical loop from step 6, small (x 60–300). Right: `panel` "Free-radical substitution" (x 350, y 60, w 420): "Alkanes: strong, barely polar bonds", "Light breaks Cl–Cl: initiation", "Propagation: radical in, radical out", "Termination: two radicals join", "Overall: $\ce{CH4 + Cl2 -> CH3Cl + HCl}$", "Gives a mixture of products".

**Body:**

<ul class="takeaways"><li>Alkanes are unreactive: strong, barely polar C–C and C–H bonds, no lone pairs, no π bond.</li><li>Light with at least 242 kJ/mol per mole of photons splits Cl–Cl homolytically: <b>initiation</b>.</li><li><b>Propagation</b>: $\ce{Cl^. + CH4 -> CH3^. + HCl}$, then $\ce{CH3^. + Cl2 -> CH3Cl + Cl^.}$. The radical is handed on.</li><li><b>Termination</b>: two radicals join and the chain stops.</li><li>Overall $\ce{CH4 + Cl2 -> CH3Cl + HCl}$, ΔH ≈ −119 kJ/mol, but further substitution gives a <b>mixture</b>.</li></ul>

**Callout (next):** Next: alkenes, whose π bond is an easy target, so they add things across the double bond instead of swapping atoms.

**Changes:** `− the row of products` · `+ the radical loop, small` · `+ recap card`

**Metrics:** light = 242 kJ/mol needed · bond = Cl–Cl first · dh = −119 kJ/mol

## Recap

- Alkanes: only strong, nearly non-polar σ bonds, so they resist most reagents.
- UV or short-wavelength light (≥ 242 kJ/mol of photons, λ below about 495 nm) splits Cl–Cl into radicals.
- Initiation, propagation (two steps, radical regenerated), termination (two radicals join).
- Bond enthalpies show why $\ce{Cl^.}$ takes an H atom (−21) instead of swapping in (+70).
- Overall $\ce{CH4 + Cl2 -> CH3Cl + HCl}$; further substitution gives $\ce{CH2Cl2}$, $\ce{CHCl3}$, $\ce{CCl4}$.

## Practice

1. Why does a mixture of methane and chlorine not react in the dark at room temperature? — **Answer:** no radicals form — _Why:_ nothing supplies the 242 kJ/mol needed to break Cl–Cl, so the chain never starts.
2. Write the initiation step for the reaction of bromine with ethane in sunlight. — **Answer:** $\ce{Br2 -> 2Br^.}$ — _Why:_ light splits the Br–Br bond homolytically, one electron to each atom.
3. Write the two propagation steps for chlorine with ethane. — **Answer:** $\ce{Cl^. + C2H6 -> C2H5^. + HCl}$; $\ce{C2H5^. + Cl2 -> C2H5Cl + Cl^.}$ — _Why:_ the first takes an H atom; the second hands a new $\ce{Cl^.}$ on.
4. Estimate ΔH for $\ce{CH3Cl + Cl2 -> CH2Cl2 + HCl}$ (C–H 410, Cl–Cl 242, C–Cl 340, H–Cl 431 kJ/mol). — **Answer:** −119 kJ/mol — _Why:_ broken 410 + 242 = 652; made 340 + 431 = 771; 652 − 771 = −119.
5. When ethane reacts with chlorine, a little butane, $\ce{C4H10}$, is found in the product. Explain. — **Answer:** two ethyl radicals join in a termination step — _Why:_ $\ce{C2H5^. + C2H5^. -> C4H10}$ (C 4, H 10 on both sides).

## Visuals needed

- `glass` jar ×2 with a pale green "gas" fill; `rect` (dark cover); sun from `circle` + `segment` rays.
- `molecule`: methane preset (ball); methane letters with every H; a Cl atom with a "•" (charge label) as the radical.
- `rect` bars and a dashed `segment` for the light-energy comparison (slider-driven).
- `fishHook` (new): `arc` plus one `segment` barb, as in `curly-arrows`. `curlyArrow` (`arc` with arrowhead) for the loop.
- `table`, `panel`, `text`.

## Next up

`alkenes-and-addition`: the π bond of an alkene is rich in electrons, so electrophiles such as bromine add across it, drawn with full curly arrows.
