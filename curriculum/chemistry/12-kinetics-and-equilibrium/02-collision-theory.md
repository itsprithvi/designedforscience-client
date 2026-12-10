---
id: collision-theory
module: 12-kinetics-and-equilibrium
title: 'Collision theory: hit hard, hit right'
summary: Air hits a match head billions of times a second, yet nothing happens until you strike it. Find out the two hurdles every collision must clear before particles react.
level: intermediate
minutes: 8
requires: [rate-of-reaction, kinetic-theory]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Collision theory: hit hard, hit right

## Why this matters

A match sits in air for years without catching fire, even though air molecules crash into it billions of times a second. Strike it once and it burns by itself. Collision theory explains both, and it is the key to every way of speeding a reaction up or slowing it down.

## Goals

1. Describe a reaction as bonds breaking and forming when particles collide (ticks at step 2)
2. Explain activation energy: the least energy a collision needs to react (ticks at step 4)
3. Explain why particles must collide the right way round (ticks at step 5)
4. Use the three conditions to explain why most collisions fail (ticks at step 6)

## Misconceptions this lesson fixes

- **Every collision causes a reaction** → air hits a match billions of times a second, yet it doesn't burn (step 3).
- **A hard enough hit always works** → the same energy fails if the particles face the wrong way (step 5).
- **Reactions that give out lots of heat are fast** → rusting gives out heat but takes years; the rate depends on $E_a$, not $\Delta H$ (step 7).

## Metrics (HUD)

| key    | label            | meaning                                    |
| ------ | ---------------- | ------------------------------------------ |
| hits   | Collide?         | whether (and how often) the particles meet |
| energy | Hard enough?     | whether the collision energy reaches $E_a$ |
| way    | Right way round? | whether the particles face the right way   |

Checked values (python3): one $\ce{N2}$ molecule at 25 °C: mean speed $\sqrt{8kT/\pi m}$ = 475 m/s; collisions per second $z = \sqrt2\,\pi d^2 v n$ with $d$ = 0.37 nm and $n = p/kT$ gives 7.1 × 10⁹ s⁻¹ ("about 7 billion"). Fraction of collisions with energy ≥ $E_a$ ≈ $e^{-E_a/RT}$: $E_a$ = 50 kJ/mol, $T$ = 298 K, $R$ = 8.31 J/(mol K) → 1.7 × 10⁻⁹ ("about 2 in a billion"); half of those → about 1 in a billion. $\ce{CO + NO2 -> CO2 + NO}$ balances: C 1, N 1, O 3 on each side. The energy explorer uses an illustrative $E_a$ = 60 kJ/mol and ΔH = −30 kJ/mol.

## Storyboard

### Step 1 · A match in air · problem

**Title:** Why doesn’t a match light by itself?

**Scene:** Left: a match (`rect` stick, red `counter` head at (330, 248), label "match") with six air molecules (`molecule` oxygen and nitrogen, ball mode) around it, each with a grey arrow towards the head. Right: "Each air molecule is hit" / "about 7 billion times a second", and "So why no flame?" in the unknown colour.

**Body:**

A match head is surrounded by air. Oxygen molecules in the air are always flying about and crashing into it. Each air molecule is hit about <b>7 billion times every second</b>.

Burning is a reaction between the match head and oxygen. With so many collisions, why does the match sit there doing nothing until you strike it?

**Callout (concept):** From kinetic theory: gas particles at room temperature fly at hundreds of metres per second, about 475 m/s for nitrogen.

**Changes:** `+ match` · `+ air molecules hitting it` · `+ the question`

**Metrics:** hits = ? · energy = ? · way = ?

### Step 2 · Bonds break and form · explore

**Title:** A reaction happens in a collision

**Scene:** Match and air go. Centre: one `molecule` (ball mode) holding all five atoms of CO and $\ce{NO2}$ (C, O, N, O, O), so the atoms slide between stages. Above: a caption; below: $\ce{CO + NO2 -> CO2 + NO}$ and the key "grey: carbon red: oxygen blue: nitrogen". A toggle picks the stage:

- **Before:** CO on the left (C facing right), bent $\ce{NO2}$ on the right; "two molecules fly towards each other".
- **Collide:** CO's carbon touches the near O of $\ce{NO2}$; the N–O bond and a new C–O bond are both half-drawn; "they collide: one bond breaks, one forms" (accent).
- **After:** $\ce{CO2}$ on the left, NO on the right; "new molecules fly apart".

**Body:**

Take a simpler reaction: carbon monoxide meets nitrogen dioxide. Step through it. The molecules fly together, <b>collide</b>, and an oxygen atom jumps from one to the other.

In every reaction, old bonds break and new bonds form. That can only happen when the particles <b>meet</b>. No collision, no reaction.

**Callout (concept):** This idea is called <b>collision theory</b>. Balls and sticks are a model: real atoms have no edges.

**Changes:** `− match and air` · `+ CO and NO₂ molecules` · `+ switch: before, collide, after`

**Metrics:** hits = needed · energy = ? · way = ?

**Interaction:** `toggle`: "Before", "Collide", "After". The atoms slide and the bonds fade in and out.

### Step 3 · How many work? · predict

**Title:** How many collisions lead to a reaction?

**Scene:** Molecules go; the match returns on the left. Right: "hits each second:" / "about 7 000 000 000" (blue), "hits that make it burn:" / "?". After the reveal: "almost none" (green) and "Two hurdles stand in the way".

**Body:**

Back to the match. Air hits it billions of times a second. What fraction of those hits make it start to burn, at room temperature?

After the reveal:

<b>Almost none.</b> If every hit worked, every match would burst into flame the moment it touched air.

Colliding is needed, but it is not enough. A collision has to clear two more hurdles. You will meet them next.

**Changes:** `− molecules` · `+ match with the hit count` · `~ (after you answer) the answer appears`

**Metrics:** hits = 7 billion/s · energy = ? · way = ?

**Interaction:** `predict`: "The fraction of hits that make the match burn is…" (a) "all of them: every collision is a reaction" — hint: "Then the match would catch fire as soon as it met air. It doesn’t." (b) "about half" — hint: "Half of 7 billion a second is still billions of reactions every second: it would burst into flame." (c) "almost none" ✔

### Step 4 · Hard enough? · explore

**Title:** Activation energy: the hill to climb

**Scene:** Match goes. Left: `energyProfile` (x 90–490, y 70–370; reactants 0, products −30, peak 60 kJ/mol) with the $E_a$ arrow, "$\ce{CO + NO2}$" and "$\ce{CO2 + NO}$" under the two levels, a dashed blue line at the chosen collision energy and a dot (the colliding pair). Right: "collision energy: 30 kJ/mol", the outcome, and "blue dot = the colliding pair". A slider sets the energy 0–100 kJ/mol. Below 60 the dot stops partway up the hill and the outcome reads "not enough: they bounce apart" (red); at 60 or more the dot is past the top on the products side and it reads "over the hill: they react" (green).

**Body:**

To break bonds, particles must hit <b>hard</b>. The least energy a collision needs to react is the <b>activation energy</b>, $E_a$. Think of it as a hill between reactants and products.

Drag the slider to set the collision energy. Below 60 kJ/mol, the pair rolls back and the particles bounce apart unchanged. At 60 or more, they get over the top and react.

**Callout (tip):** kJ/mol means kilojoules for a mole of collisions. A profile like this one is called an energy profile.

**Changes:** `− match` · `+ energy profile with $E_a$` · `+ slider: collision energy`

**Metrics:** hits = yes · energy = 30 < 60: no · way = ? (live: 60 and above → "60 ≥ 60: yes" etc.)

**Interaction:** `slider`: collision energy 0–100 kJ/mol, step 10, starts at 30. Dot, dashed level, outcome and metric update.

### Step 5 · Right way round? · explore

**Title:** Hitting the right spot

**Scene:** Profile goes. CO (`molecule`, left, at (250, 210)) moving towards $\ce{NO2}$ (right, at (470, 210)) with a grey motion arrow. A toggle turns the CO (its `angle` tweens 0 ↔ 180):

- **Carbon end:** top "C hits the O of $\ce{NO2}$"; bottom "the O can jump across: reaction" (green).
- **Oxygen end:** top "O hits the O of $\ce{NO2}$"; bottom "nothing to grab: they bounce apart" (red).

Under both: "same energy in both collisions".

**Body:**

Energy is not the only hurdle. For CO to take an oxygen from $\ce{NO2}$, its <b>carbon</b> end has to hit that oxygen. Switch the way the CO is facing.

If the oxygen end of CO hits first, there is nothing to grab. Even a hard hit only makes them bounce apart. Particles must collide <b>the right way round</b>.

**Callout (concept):** The way the particles face each other when they hit is called their orientation.

**Changes:** `− energy profile` · `+ CO about to hit NO₂` · `+ switch: which end first`

**Metrics:** hits = yes · energy = yes · way = yes (oxygen end: no)

**Interaction:** `toggle`: "Carbon end", "Oxygen end". The CO turns round; captions and metric update.

### Step 6 · Three conditions · derive

**Title:** Why most collisions fail

**Scene:** Molecules go. Left: a funnel of three `rect` bars joined by arrows: "collisions: 1 000 000 000" (wide, blue), "hard enough: 2" (narrower, orange), "react: 1" (narrowest, green); caption "$E_a$ = 50 kJ/mol, 25 °C, half the right way". Right: `panel` "Collision theory": "1. the particles must collide", "2. with energy ≥ $E_a$", "3. the right way round", "rate = how often they collide", "× fraction hard enough" (highlighted), "× fraction the right way round".

**Body:**

Put the hurdles together. A collision only leads to a reaction if the particles <b>collide</b>, with <b>energy at least $E_a$</b>, and <b>the right way round</b>.

For a reaction with $E_a$ = 50 kJ/mol at 25 °C, only about 2 collisions in every billion are hard enough. If half of those face the right way, 1 in a billion reacts.

So the rate depends on how often particles collide, times the fraction that clear each hurdle.

**Callout (insight):** Change how often particles collide, or how many are hard enough, and you change the rate. That is the next lesson.

**Changes:** `− molecules` · `+ funnel: collisions → hard enough → react` · `+ the three conditions`

**Metrics:** hits = 1 billion · energy = 2 in a billion · way = about half

### Step 7 · Strike! · insight

**Title:** What striking a match does

**Scene:** Funnel and panel go. Left: `energyProfile` for burning (reactants 0, products −80, peak 60) with the $E_a$ arrow, a "heat out" ΔH arrow, "match + air" and "ash + gases" labels, and the dot on the products side. Right, five lines: "Striking: friction heats the head", "a few particles get over $E_a$", "Burning gives out heat", "and pushes the next ones over", "so it keeps going on its own" (green).

**Body:**

Striking rubs the head on the box. Friction heats it, so a few collisions get enough energy to climb over $E_a$.

Burning gives out heat. That heat gives the next particles enough energy, and those give out more heat. Once started, the match <b>keeps itself going</b>.

**Callout (warn):** A reaction that gives out lots of heat is not always fast. Rusting gives out heat too, yet takes years. How fast depends on the <b>height of the hill</b>, $E_a$, not on the heat given out, $\Delta H$.

**Changes:** `− funnel` · `+ energy profile for burning, with heat out` · `+ how striking works`

**Metrics:** hits = yes · energy = yes, after striking · way = some

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A plain energy profile ("reactants", "products", $E_a$ arrow) on the left; `panel` "Rules" on the right: "Particles must collide", "with energy ≥ $E_a$", "and the right way round", "Most collisions fail", "$E_a$ decides the rate, not $\Delta H$".

**Body:**

- A reaction happens when particles <b>collide</b>: old bonds break and new ones form.
- The collision must have at least the <b>activation energy</b>, $E_a$, the hill on the energy profile.
- The particles must hit <b>the right way round</b>.
- Most collisions fail, so the rate depends on how often they collide and what fraction clear both hurdles.
- How fast a reaction goes depends on $E_a$, not on how much heat it gives out.

**Callout (next):** Next: heat it, crush it, concentrate it. Each one changes the collisions, and so the rate.

**Changes:** `− match profile` · `+ energy profile` · `+ rules`

**Metrics:** hits = needed · energy = ≥ Ea · way = right way round

## Recap

- Reactions happen in collisions: bonds break and new ones form.
- A collision must have energy ≥ the activation energy $E_a$.
- The particles must collide with the right orientation.
- Rate ∝ collision frequency × fraction with enough energy × fraction correctly oriented.
- The rate depends on $E_a$, not on ΔH.

## Practice

1. What is activation energy? — **Answer:** the least energy a collision needs for the particles to react — _Why:_ below it they bounce apart unchanged.
2. Give the three conditions for a collision to lead to a reaction. — **Answer:** the particles collide, with energy ≥ $E_a$, the right way round — _Why:_ missing any one of them, the collision fails.
3. Reaction A has $E_a$ = 40 kJ/mol; reaction B has $E_a$ = 90 kJ/mol. At the same temperature, which is faster (other things equal)? — **Answer:** A — _Why:_ a lower hill means far more collisions are hard enough.
4. Methane and air can sit mixed in a kitchen without reacting, but a spark makes the gas burn. Why? — **Answer:** at room temperature almost no collisions reach $E_a$; the spark gives some enough energy, and the heat of burning keeps it going — _Why:_ the reaction gives out heat, which pushes more particles over the hill.
5. Out of 1 000 000 000 collisions, 4 have enough energy and one quarter of those face the right way. How many react? — **Answer:** 1 — _Why:_ 4 × ¼ = 1, so 1 collision in a billion leads to a reaction.

## Visuals needed

- `molecule` (ball mode): air molecules (presets), one 5-atom molecule for CO + NO₂ whose `xy` and `bonds` change between stages, separate CO and NO₂ with a tweening `angle`.
- `energyProfile` with `showEa`, `showDH` and `progress`; level labels drawn as `text` so they clear the axes.
- `rect` and `counter` for the match; `rect` funnel bars; `panel` for the conditions.

## Next up

`factors-affecting-rate`: heating, crushing and concentrating each change how often particles collide or how many are hard enough.
