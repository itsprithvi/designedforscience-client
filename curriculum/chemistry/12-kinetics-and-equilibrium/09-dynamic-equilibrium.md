---
id: dynamic-equilibrium
module: 12-kinetics-and-equilibrium
title: 'Dynamic equilibrium: both ways at once'
summary: In a sealed bottle the water level stops falling, yet water never stops evaporating. Discover the busy balance hiding behind "nothing is happening".
level: intermediate
minutes: 9
requires: [rate-of-reaction]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Dynamic equilibrium: both ways at once

## Why this matters

A sealed bottle of water, a closed soda bottle and the oxygen in your blood all look as if nothing is happening. In fact particles are changing both ways all the time, at the same rate. This balance, dynamic equilibrium, controls how much product a factory can make, how much acid is in vinegar and how much oxygen your blood carries.

## Goals

1. Explain why a closed system stops changing when the forward and backward rates become equal (ticks at step 4)
2. Say that at equilibrium both changes go on: the balance is dynamic (ticks at step 3)
3. Write a reversible reaction with the ⇌ sign (ticks at step 5)
4. Show that the same equilibrium is reached from either side (ticks at step 6)

## Misconceptions this lesson fixes

- **At equilibrium the reaction has stopped** → 6 molecules leave and 6 return every second (step 3).
- **At equilibrium there are equal amounts of each substance** → the tube settles at 9 $\ce{N2O4}$ and 6 $\ce{NO2}$ (step 7).
- **Equilibrium is reached only from the reactant side** → starting with pure $\ce{NO2}$ gives the same mixture (step 6).

## Metrics (HUD)

| key  | label         | meaning                                   |
| ---- | ------------- | ----------------------------------------- |
| fwd  | Forward rate  | how fast the forward change happens       |
| back | Backward rate | how fast the backward change happens      |
| amt  | Amounts       | how many particles of each kind there are |

Checked values (python3), model bottle: 6 molecules leave the water each second; each vapour molecule has a 1 in 2 chance of returning each second, so returning = vapour ÷ 2. Condensation rate $c(t) = 0.35t - 0.005t^2$ for $t \le 30$ s, then 6: $t$ = 0, 10, 20, 30, 40 s → 0, 3, 5, 6, 6 per second; vapour = 2c = 0, 6, 10, 12, 12. Tube model (12 $\ce{N2O4}$ to start): settles at 9 $\ce{N2O4}$ + 6 $\ce{NO2}$ (3 split, each into 2). From the other side, 24 $\ce{NO2}$: 18 pair up → 9 $\ce{N2O4}$, 6 $\ce{NO2}$ left. N atoms: 9 × 2 + 6 = 24 both times. Curves ($\tau$ = 8 s): from $\ce{N2O4}$: $\ce{N2O4} = 9 + 3e^{-t/8}$, $\ce{NO2} = 6 - 6e^{-t/8}$; from $\ce{NO2}$: $\ce{N2O4} = 9 - 9e^{-t/8}$, $\ce{NO2} = 6 + 18e^{-t/8}$; in both, $\ce{N2O4} + \ce{NO2}/2 = 12$ at every moment. $\ce{N2O4 <=> 2NO2}$ balances (N 2, O 4).

## Storyboard

### Step 1 · Sealed bottle · problem

**Title:** Has the water stopped evaporating?

**Scene:** Two bottles drawn from `rect`s (outline, cap on top), water as a blue `rect`: left "just filled" with water up to y 220; right "a day later" with water a little lower (y 232) and a dashed line at the old level. Between them an arrow. Under the right bottle: "the level fell a little, then stopped" (muted). Right side: "Is anything still happening?" (tone `unknown`).

**Body:**

Fill a bottle three-quarters full of water, screw the cap on tightly and leave it on a sunny windowsill. Over the first few hours the level drops a tiny bit. Then it stays exactly where it is, for weeks.

In an open glass the water would slowly vanish. In the sealed bottle the level stops falling. Has evaporation stopped?

**Callout (concept):** Evaporation: molecules at the surface escape into the air as vapour. Condensation: vapour molecules hit the water and stick.

**Changes:** `+ a bottle just filled` · `+ the same bottle a day later` · `+ the question`

**Metrics:** fwd = ? · back = ? · amt = ?

### Step 2 · Watch it settle · explore

**Title:** Molecules leave and come back

**Scene:** Bottles go. Left: one big bottle (`rect` outline x 80–380, y 60–390, cap on top) with water (`rect`, y 280–390, tone `blue`). Up to 12 vapour molecules (`counter`s, tone `blue`) in the air above; the first N are shown. An orange up-arrow from the water "evaporate" and a blue down-arrow "condense". Right: `panel` "Model bottle" (x 430, y 70, w 340): "time: 0 s", "leaving: 6 per second", "returning: 0 per second", "vapour: 0 molecules" (highlighted). Slider: time 0–40 s, step 10 (returning 0, 3, 5, 6, 6; vapour 0, 6, 10, 12, 12).

**Body:**

Here is the bottle as a model with a few molecules. Each second, 6 molecules escape from the water: that is the <b>forward</b> change. Drag the time on.

The more vapour there is, the more often vapour molecules hit the water and stick: the <b>backward</b> change speeds up. After 30 s, 6 come back each second, as many as leave. From then on the vapour stays at 12.

**Callout (tip):** A real bottle has billions of billions of molecules, but the counting works the same way.

**Changes:** `− two bottles` · `+ one bottle with vapour molecules` · `+ slider: time`

**Metrics:** fwd = 6 per second · back = 0 per second · amt = 0 vapour molecules (live: 10 s 3, 6; 20 s 5, 10; 30 s 6, 12; 40 s 6, 12)

**Interaction:** `slider`: time 0–40 s, step 10. Molecules, panel and metrics update.

### Step 3 · Still happening? · predict

**Title:** When the vapour stops changing…

**Scene:** The bottle at 40 s, 12 vapour molecules. The panel shows "time: 40 s", "vapour: 12, not changing", "leaving: ?", "returning: ?". After the reveal: two molecules near the surface get orange up-arrows and two get blue down-arrows; the panel reads "leaving: 6 per second", "returning: 6 per second" (highlighted), and a label "dynamic equilibrium" (tone `result`) appears under the bottle.

**Body:**

After 40 seconds the vapour count stays at 12 and the water level stays put. What is happening at the surface now?

After the reveal:

<b>Both changes go on.</b> Every second 6 molecules leave and 6 different ones come back, so the totals don't change.

This is a <b>dynamic equilibrium</b>: dynamic because particles keep moving both ways, equilibrium because the two rates balance.

**Changes:** `− slider` · `+ the bottle after 40 s` · `~ (after you answer) arrows show molecules leaving and returning`

**Metrics:** fwd = ? (after: 6 per second) · back = ? (after: 6 per second) · amt = 12 vapour molecules

**Interaction:** `predict`: "At 40 s, molecules at the surface are…" (a) "doing nothing: evaporation has stopped" — hint: "The water is as warm as ever, so surface molecules still escape. What must be balancing them?" (b) "still leaving, but none coming back" — hint: "Then the vapour would keep growing. It stays at 12." (c) "leaving and returning at the same rate" ✔

### Step 4 · Rates meet · derive

**Title:** Why the two rates must meet

**Scene:** Bottle goes. Left: `axes` time 0–40 s, "rate (per second)" 0–8: an orange flat line at 6 "leaving" and a blue curve rising from 0 and joining it at 30 s "returning"; a dashed vertical `segment` at 30 s labelled "equal". Right: `panel` (x 470, y 70, w 310): "leaving: steady, 6 per second", "returning: grows with the vapour", "vapour grows while leaving > returning", "until returning = leaving" (highlighted), "then nothing changes overall".

**Body:**

At the start the backward rate is zero, so vapour builds up. More vapour means more molecules returning, so the backward rate climbs.

It climbs until it equals the forward rate. Then vapour arrives and leaves at the same rate, so the amount stops changing, and so does the backward rate. The two rates <b>must</b> meet, and once they meet they stay together.

**Callout (insight):** This only works in a closed system. In an open glass the vapour drifts away, the backward rate never catches up, and all the water evaporates.

**Changes:** `− bottle` · `+ graph of the two rates` · `+ the reasoning`

**Metrics:** fwd = 6 per second · back = 0 → 6 per second · amt = 0 → 12

### Step 5 · Reactions too · insight

**Title:** A reaction that runs both ways

**Scene:** Graph goes. Left: a sealed glass tube (`glass` tube, 60 × 280, pale brown gas `liquid` 'accent', alpha 0.25, fill 1, stopper) labelled "sealed tube". Centre: a box (`rect` outline x 200–520, y 80–330) with 9 $\ce{N2O4}$ molecules (pairs of touching grey `counter`s) and 6 $\ce{NO2}$ (single brown `counter`s, tone `accent`). Key: "pair: $\ce{N2O4}$, colourless", "single: $\ce{NO2}$, brown". Right: $\ce{N2O4 <=> 2NO2}$ (size 22) and "9 $\ce{N2O4}$, 6 $\ce{NO2}$" (size 17).

**Body:**

Chemical reactions can do the same. Dinitrogen tetroxide, $\ce{N2O4}$, is colourless. Each molecule can split into two brown $\ce{NO2}$ molecules, and two $\ce{NO2}$ can join back into one $\ce{N2O4}$.

A reaction that goes both ways is <b>reversible</b>, written with the sign <b>⇌</b>: $\ce{N2O4 <=> 2NO2}$. In a sealed tube it settles at a fixed pale brown, with splitting and joining going on at the same rate.

**Callout (concept):** Safe as a demonstration: the tubes are made and sealed by suppliers and never opened, because $\ce{NO2}$ is a toxic gas.

**Changes:** `− rate graph` · `+ sealed tube of brown gas` · `+ particle model of $\ce{N2O4}$ and $\ce{NO2}$` · `+ the ⇌ sign`

**Metrics:** fwd = splitting · back = joining · amt = 9 $\ce{N2O4}$, 6 $\ce{NO2}$

### Step 6 · Either way · explore

**Title:** Start from either side, end at the same mix

**Scene:** Box goes. Left: `axes` time 0–40 s, "number of molecules" 0–24, with a grey curve ($\ce{N2O4}$) and an orange curve ($\ce{NO2}$) levelling at 9 and 6; labels at the right ends "$\ce{N2O4}$: 9" and "$\ce{NO2}$: 6". Right: `text` lines "start: 12 $\ce{N2O4}$, no $\ce{NO2}$" / "end: 9 $\ce{N2O4}$, 6 $\ce{NO2}$" (tone `result`) and the tube. A toggle picks "Start with $\ce{N2O4}$" (curves from 12 and 0) or "Start with $\ce{NO2}$" (curves from 0 and 24; "start: 24 $\ce{NO2}$, no $\ce{N2O4}$").

**Body:**

Fill one tube with $\ce{N2O4}$ alone, and another with the same atoms as $\ce{NO2}$ alone: 24 molecules of $\ce{NO2}$ instead of 12 of $\ce{N2O4}$. Switch between the two starts.

From the left side, some $\ce{N2O4}$ splits. From the right side, many $\ce{NO2}$ pair up. Both tubes end at <b>the same mixture</b>, 9 $\ce{N2O4}$ and 6 $\ce{NO2}$, and the same shade of brown.

**Callout (tip):** Check the atoms: 9 × 2 + 6 = 24 nitrogen atoms in both tubes, all the time.

**Changes:** `− particle box` · `+ graph of amounts over time` · `+ switch: which side to start from`

**Metrics:** fwd = faster at first (live: slower at first) · back = slower at first (live: faster at first) · amt = 12 → 9 $\ce{N2O4}$, 0 → 6 $\ce{NO2}$ (live: 0 → 9, 24 → 6)

**Interaction:** `toggle`: "Start with N₂O₄", "Start with NO₂". Curves, start text and metrics update.

### Step 7 · Equal rates · insight

**Title:** Equal rates, not equal amounts

**Scene:** Graph goes. Left: two bars (`rect`, 22 px per molecule from a baseline at y 360): $\ce{N2O4}$ 9 (grey) and $\ce{NO2}$ 6 (orange), with their numbers. Between them two arrows of the same thickness: "splitting: 3 per second" → and ← "joining: 3 per second" (illustrative). Right: `panel` "At equilibrium" (x 430, y 70, w 350): "closed container", "both reactions keep going", "forward rate = backward rate" (highlighted), "amounts stay constant", "amounts need not be equal".

**Body:**

At equilibrium the two <b>rates</b> are equal. The two <b>amounts</b> usually are not: this tube holds 9 $\ce{N2O4}$ but only 6 $\ce{NO2}$.

Some reactions settle with almost all products, others with almost all reactants. What all of them share is that the amounts stop changing, because each change is undone as fast as it happens.

**Callout (warn):** Equilibrium does not mean "half and half", and it does not mean "stopped". It means the forward and backward rates are equal, so the amounts stay constant.

**Changes:** `− graph` · `+ bars of each amount` · `+ equal arrows both ways` · `+ the conditions`

**Metrics:** fwd = equal · back = equal · amt = 9 $\ce{N2O4}$, 6 $\ce{NO2}$: not equal

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the equation $\ce{N2O4 <=> 2NO2}$ (size 24) at (210, 110) and the two equal arrows under it. Right: `panel` "Rules" (x 420, y 60, w 360): "reversible: goes both ways, ⇌", "closed system needed", "rates become equal", "both changes keep going", "amounts constant, not equal".

**Body:**

- A <b>reversible</b> change goes both ways; write it with ⇌.
- In a closed system the backward rate grows until it equals the forward rate.
- At <b>dynamic equilibrium</b> both changes keep going, at the same rate.
- So the amounts stay constant, but they are usually not equal.
- The same equilibrium is reached from either side.

**Callout (next):** Next: the equilibrium constant, one number that tells you where the balance settles.

**Changes:** `− bars` · `+ equation and arrows` · `+ rules`

**Metrics:** fwd = = backward · back = = forward · amt = constant

## Recap

- Reversible reactions go both ways: $\ce{N2O4 <=> 2NO2}$.
- In a closed system, the forward rate falls and the backward rate rises until they are equal.
- Dynamic equilibrium: both reactions continue at equal rates; amounts stay constant.
- Equilibrium amounts are usually not equal.
- The same equilibrium mixture is reached from either direction (same atoms, same conditions).

## Practice

1. In a sealed bottle of water at equilibrium, 500 molecules evaporate each second. How many condense each second? — **Answer:** 500 — _Why:_ at equilibrium the forward and backward rates are equal.
2. Why does water in an open glass never reach equilibrium? — **Answer:** the vapour escapes — _Why:_ the vapour drifts away, so the condensation rate never catches up with evaporation.
3. True or false: at equilibrium the concentrations of reactants and products are equal. — **Answer:** false — _Why:_ the rates are equal; the amounts are constant but can be very different (9 and 6 in the tube).
4. A tube starts with 12 $\ce{N2O4}$ molecules and settles with 6 $\ce{NO2}$. How many $\ce{N2O4}$ are left? — **Answer:** 9 — _Why:_ 6 $\ce{NO2}$ came from 3 $\ce{N2O4}$; 12 − 3 = 9.
5. A tube starts with 20 $\ce{NO2}$ molecules. At equilibrium it holds 8 $\ce{N2O4}$. How many $\ce{NO2}$ are left, and how do you know it is at equilibrium? — **Answer:** 4 $\ce{NO2}$; the amounts stop changing — _Why:_ 8 $\ce{N2O4}$ used 16 $\ce{NO2}$; 20 − 16 = 4. The colour stays constant while both reactions go on.

## Visuals needed

- Bottles from `rect`s with blue water `rect`s; `counter`s for vapour molecules; `segment` arrows.
- `axes` + `plot` for the two rates and for the amounts over time.
- `glass` tube (stopper) with pale brown gas; `counter` pairs for $\ce{N2O4}$ and single `counter`s for $\ce{NO2}$.
- `rect` bars and `panel`s.

## Next up

`equilibrium-constant`: a single number, $K_c$, made from the equilibrium concentrations, tells you where an equilibrium settles.
