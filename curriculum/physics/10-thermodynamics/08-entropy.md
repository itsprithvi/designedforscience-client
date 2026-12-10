---
id: entropy
module: 10-thermodynamics
title: 'Entropy: why heat flows only one way'
summary: A cup of tea cools in the room, but a cool cup never warms itself up from the room, even though energy would be saved either way. Count the ways and find out why.
level: intermediate
minutes: 10
requires: [second-law, kinetic-theory]
curricula: [CBSE 11, ISC 11, TN 11]
---

# Entropy: why heat flows only one way

## Why this matters

Hot tea cools down in a room. You have never seen a cup of cool tea take energy from the room and start to steam. Energy would be conserved either way, so the first law does not forbid it. The reason it never happens is counting: there are far more ways for energy to be spread out than bunched up. That count is called entropy.

## Goals

1. Find the chance that moving particles all gather on one side, and see it shrink as the number grows (ticks at step 4)
2. Count the ways energy can be shared, and see that heat flows towards more ways (ticks at step 5)
3. Use $S = k \ln W$ and $\Delta S = Q/T$ to show that total entropy goes up (ticks at step 7)
4. Explain how a freezer can lower the water's entropy without breaking the second law (ticks at step 8)

## Misconceptions this lesson fixes

- **Something forbids the air from gathering in one corner** → nothing forbids it; it is only fantastically unlikely (steps 2 and 4).
- **Heat flows from hot to cold because of a force that pushes it** → energy packets hop at random; the spread-out sharing has many more ways (step 5).
- **Entropy can never go down anywhere** → the water in a freezer loses entropy; the kitchen gains more, so the total still rises (step 8).
- **Entropy means "mess"** → it is a count of the ways the particles and their energy can be arranged (step 6).

## Metrics (HUD)

| key  | label    | meaning                                                     |
| ---- | -------- | ----------------------------------------------------------- |
| ways | Ways $W$ | number of arrangements (microstates) for the state shown    |
| one  | One side | chance of finding everything bunched on one side            |
| dS   | Total ΔS | change in entropy of everything involved (system plus room) |

Checked values (python3). Particles, each equally likely left or right: chance all $N$ on the left $= 1/2^N$; $N = 4$: $1/16 = 6.25\%$; ways by number on the left $1, 4, 6, 4, 1$ (sum 16); even split $6/16 = 37.5\%$. Slider (even split / total / all left): 2 → 2 / 4 / 1 in 4; 4 → 6 / 16; 6 → 20 / 64; 8 → 70 / 256; 10 → 252 / 1024; 12 → 924 / 4096; 14 → 3432 / 16 384; 16 → 12 870 / 65 536; 18 → 48 620 / 262 144; 20 → 184 756 / 1 048 576. $N = 100$: $1/2^{100} = 7.9 \times 10^{-31}$, about 1 in $10^{30}$ ($2^{100} = 1.27 \times 10^{30}$). A 60 m³ room at $2.5 \times 10^{25}$ molecules per m³ holds $1.5 \times 10^{27}$ molecules. Two blocks of 3 atoms sharing 6 energy packets: ways for one block with $q$ packets $= (q+1)(q+2)/2$; splits (A, B) → $W_A \times W_B$: (6, 0) 28 × 1 = 28; (5, 1) 21 × 3 = 63; (4, 2) 15 × 6 = 90; (3, 3) 10 × 10 = 100; (2, 4) 90; (1, 5) 63; (0, 6) 28; total 462; $28/462 = 6.1\%$, $100/462 = 21.6\%$. $\ln 28 = 3.33$, $\ln 10 = 2.30$, $\ln 100 = 4.61$, $\ln 6 = 1.79$; $k = 1.38 \times 10^{-23}$ J/K. Tea: 77 °C = 350 K, room 27 °C = 300 K, $Q = 2100$ J: $-2100/350 = -6.0$ J/K, $+2100/300 = +7.0$ J/K, total $+1.0$ J/K; 2100 J from 250 g of tea is a drop of $2100 / (250 \times 4.2) = 2$ °C. Freezer: 100 g of water at 0 °C freezing gives out $0.1 \times 334\,000 = 33\,400$ J at 273 K: $-33\,400/273 = -122.3$ J/K; with 10 000 J of electrical work the kitchen (300 K) gets $43\,400$ J: $+144.7$ J/K; total $+22.3$ J/K (+22). Smallest work that keeps the total from falling: $122.3 \times 300 - 33\,400 = 3300$ J.

## Storyboard

### Step 1 · Tea never warms up · problem

**Title:** Why does heat only flow one way?

**Scene:** Two framed cards side by side (`rect`, x 40–380 and x 420–760, y 70–330), titled "happens" (tone `result`) and "never happens" (tone `error`). In each: a cup (`polygon`, open U, x 150–270 in the left card) of tea (filled `polygon`, tone `accent`) with a room label "room: 27 °C" beside it. Left card: tea "77 °C", three steam lines (open `polygon`s), a red arrow (`segment`, arrow) out of the cup labelled "2100 J". Right card: tea "75 °C", no steam, the arrow points into the cup, labelled "2100 J". Under the cards: `text` "Energy is conserved both ways. So why only one?" with "?" (tone `unknown`).

**Body:**

A cup of tea at 77 °C sits in a room at 27 °C. It gives 2100 J of energy to the room and cools by 2 °C. Run the film backwards: the cup takes the 2100 J back from the room and warms up again.

Energy is conserved in both films, so the first law is happy with both. Yet only one ever happens. <b>Why does heat only flow from hot to cold?</b>

**Callout (concept):** The second law says heat flows on its own only from hotter to colder. This lesson finds the reason behind it.

**Changes:** `+ a cup that cools` · `+ the same film backwards` · `+ the question`

**Metrics:** ways = ? · one = ? · dS = ?

### Step 2 · Four particles · predict

**Title:** Will they all come back?

**Scene:** The cards go. Left: a box (`rect`, x 60–380, y 120–330) with a dashed divider (`segment`, x 220) where a wall used to be, and four gas particles (`counter`s, r 14, tones `error`, `blue`, `teal`, `accent`, labelled a, b, c, d) spread over both halves, each with a short velocity arrow. Above the box: "the wall is lifted" (tone `muted`); under it the halves are labelled "left" and "right". Right: `text` "Chance all four are on" / "the left at one moment?" and a big "?" (tone `unknown`). After the reveal the "?" becomes "$\tfrac12 \times \tfrac12 \times \tfrac12 \times \tfrac12 = \tfrac1{16}$" (tone `result`).

**Body:**

Four gas particles start in the left half of a box. Lift the wall between the halves. The particles zoom about at random, hundreds of metres per second, bouncing off the walls and each other.

You take a snapshot. What is the chance that all four are back in the left half?

After the reveal:

Each particle is equally likely to be in either half, so it is on the left with chance $\tfrac12$. All four at once: $\tfrac12 \times \tfrac12 \times \tfrac12 \times \tfrac12 = \tfrac1{16}$. <b>Nothing forbids it</b>. With four particles it happens about once in every 16 snapshots.

**Changes:** `− the tea cards` · `+ a box with four moving particles` · `~ (after you answer) the chance, worked out`

**Metrics:** ways = ? · one = ? · dS = ? (after the answer: ways = 1 (all left) · one = 1 in 16)

**Interaction:** `predict`: "Chance all four are in the left half…" Choices: (a) "zero: once spread out, gas can never gather again" (b) "1 in 2" (c) "1 in 16" ✔ (d) "1 in 4". Hint for (a): "No law pushes the particles apart. Each one moves at random, so sometimes all four happen to be on the left." Hint for (b): "That is the chance for one particle. All four must be on the left at the same moment." Hint for (d): "Each particle has a chance of $\tfrac12$. Multiply four halves together."

### Step 3 · List every way · derive

**Title:** Count the arrangements

**Scene:** The box goes. Sixteen small boxes (`rect`, 110 × 34, divided in half by a `segment`) in five columns, one column for each number of particles on the left: 4, 3, 2, 1, 0. Each small box holds the four coloured particles (`counter`, r 6) placed left or right, so every arrangement appears once. Above each column: "4 left", "3 left", "2 left", "1 left", "0 left"; below it the count: "1 way", "4 ways", "6 ways", "4 ways", "1 way". The middle column is highlighted (counts tone `result`).

**Body:**

Each particle is left or right, so four particles have $2 \times 2 \times 2 \times 2 = 16$ arrangements. Each exact arrangement, saying where every particle is, is a <b>microstate</b>. All 16 are equally likely.

What you can measure is only how many are on the left: a <b>macrostate</b>. "All 4 left" has 1 microstate. "2 and 2" has 6. So an even split turns up $\tfrac{6}{16}$ of the time, six times as often as all on one side.

**Callout (tip):** The particles don't prefer to spread out. There are far more ways to be spread out.

**Changes:** `− the box` · `+ all 16 arrangements, grouped by how many are on the left`

**Metrics:** ways = 6 for 2 and 2 · one = 1 in 16 · dS = ?

### Step 4 · More particles · explore

**Title:** More particles, far fewer chances

**Scene:** The small boxes go. Left: a bar `chart` (x 70–470, y 90–350): one bar for each number on the left, 0 to $N$, height = the number of ways; the two end bars (all left, all right) marked "1", the middle bar marked with its count. Right: a `panel` (x 510, w 260) titled "N particles": "Arrangements: $2^N$", "Even split: (count)", "All on the left: 1 way", "Chance: 1 in $2^N$". Under the panel: `text` "100 particles: 1 in $10^{30}$" (tone `muted`).

**Body:**

Drag the slider to add particles. The middle of the chart towers over the ends. With 20 particles there are 184 756 ways to split them evenly, and still only 1 way to have all on the left: a chance of 1 in 1 048 576.

The air in a room has more than $10^{27}$ particles. <b>All of it gathering in one half is not forbidden, only so unlikely that it never happens</b>, not in the whole age of the universe.

**Callout (insight):** This is what "only one way" really means. The other way is possible, but its chance is far too small to ever see.

**Changes:** `− the 16 boxes` · `+ chart of ways for each split` · `+ particle slider`

**Metrics:** ways = 6 (even split) · one = 1 in 16 (live: 2 → 2, 1 in 4 · 10 → 252, 1 in 1024 · 20 → 184 756, 1 in 1 048 576)

**Interaction:** `slider`: particles $N$, 2–20 in steps of 2 (starts at 4). The chart, the panel and the metrics update.

### Step 5 · Sharing energy · explore

**Title:** Heat flows towards more ways

**Scene:** The chart goes. Left: two blocks A and B (`rect`, x 50–210 and x 240–400, y 290–350), each with three atoms (`counter`s, r 14) inside. Six energy packets (`counter`s, r 7, tone `accent`) are stacked above the atoms. Labels under the blocks: "A: 6 packets", "B: 0 packets", and above them "A is hotter" / "same temperature" / "B is hotter". Right: a bar `chart` (x 460–760, y 90–330): one bar for each split (A's packets 6 down to 0), heights 28, 63, 90, 100, 90, 63, 28, the current split highlighted, values on top. Packets slide from A to B as the slider moves.

**Body:**

Make a tiny model of a solid. Block A and block B each have 3 atoms, and they share 6 packets of energy. A packet can sit on any atom, and packets hop between atoms at random. Start with all 6 in A: A is hot, B is cold.

Drag the slider to move packets into B. Count the ways for each block, then multiply: 28 ways with all 6 in A, but <b>100 ways with 3 in each</b>. Random hops take the blocks towards the splits with the most ways. That is heat flowing from hot to cold.

**Callout (tip):** With 3 atoms, $q$ packets can sit in $(q+1)(q+2)/2$ ways: 1 packet in 3 ways, 2 packets in 6, 3 packets in 10.

**Changes:** `− the particle chart` · `+ two blocks sharing 6 energy packets` · `+ chart of ways for each split` · `+ packet slider`

**Metrics:** ways = 28 × 1 = 28 · one = 28 in 462 (6.1 %) · dS = ? (live: 5 → 21 × 3 = 63 · 4 → 15 × 6 = 90 · 3 → 10 × 10 = 100 · 2 → 90 · 1 → 63 · 0 → 28)

**Interaction:** `slider`: packets in A, 0–6 in steps of 1 (starts at 6). The packets, labels, highlighted bar and metrics update.

### Step 6 · Entropy · derive

**Title:** Entropy counts the ways: $S = k \ln W$

**Scene:** The chart goes. The blocks stay at 3 and 3 on the left. Right: a `panel` (x 450, w 320) titled "Count, then take the log": "Start (6, 0): $W = 28$, $\ln 28 = 3.33$", "Even (3, 3): $W = 10 \times 10 = 100$", "$\ln 100 = \ln 10 + \ln 10 = 4.61$", "Entropy went up by $1.28\,k$" (highlighted). Under it a big `text` "$S = k \ln W$" (tone `result`) and a small `text` "$k = 1.38 \times 10^{-23}$ J/K".

**Body:**

The number of ways is so useful that it gets a name. <b>Entropy</b> $S$ is a measure of how many ways $W$ a thing's particles and energy can be arranged: $S = k \ln W$, where $k$ is Boltzmann's constant.

$\ln$ is the natural logarithm. It turns multiplying into adding: the ways of two blocks multiply, $10 \times 10$, so their entropies add. Going from 28 ways to 100, the entropy of the two blocks rose.

**Callout (warn):** Entropy is not "mess". A shuffled pack of cards has the same entropy as a sorted one. Entropy counts the ways the particles and their energy can be arranged, which you cannot see.

**Changes:** `− the ways chart` · `+ entropy working` · `+ $S = k \ln W$`

**Metrics:** ways = 100 · one = 28 in 462 (6.1 %) · dS = $+1.28\,k$ for the two blocks

### Step 7 · Heat and entropy · derive

**Title:** Clausius's shortcut: $\Delta S = Q/T$

**Scene:** The blocks and panel go. Left: the cup of tea (as step 1) labelled "tea: 350 K" and a room box (`rect`, dashed, around it, x 40–400, y 90–380) labelled "room: 300 K". An arrow (`segment`, arrow, tone `error`) between cup and room labelled "2100 J". Right: a `panel` (x 440, w 330) titled "Entropy changes": "Tea: $\Delta S = -2100 \div 350 = -6.0$ J/K", "Room: $\Delta S = +2100 \div 300 = +7.0$ J/K", "Total: $+1.0$ J/K ✓". A `toggle` picks the direction: "Tea → room" (the panel as above, total tone `result`) or "Room → tea" (the arrow turns round; "Tea: +6.0 J/K", "Room: −7.0 J/K", "Total: −1.0 J/K ✗", total tone `error`).

**Body:**

You can't count the ways for a real cup: it has around $10^{25}$ particles. Rudolf Clausius found a shortcut. When heat $Q$ flows into something at kelvin temperature $T$, its entropy rises by $\Delta S = Q/T$. A cold thing gains more entropy from the same heat, because to it the extra energy is a bigger share.

Switch the direction. Tea to room: the total entropy <b>rises by 1.0 J/K</b>. Room to tea: it would fall. The second law says the total entropy of everything involved never falls.

**Callout (insight):** The tea loses only 2 °C, so its temperature barely changes and $Q/T$ works. For bigger changes you add up small steps.

**Changes:** `− the blocks` · `+ tea in a room` · `+ entropy sums` · `+ direction switch`

**Metrics:** ways = far too many to count · one = far too small · dS = +1.0 J/K (live: room → tea: −1.0 J/K)

**Interaction:** `toggle`: "Tea → room" (starts here), "Room → tea". The arrow, panel and total update.

### Step 8 · Making ice · predict

**Title:** Does a freezer break the law?

**Scene:** The tea goes. Left: a fridge (`rect`, x 80–300, y 60–400) with a freezer compartment at the top holding an ice tray (`rect`, tone `blue`) labelled "100 g of water → ice, 0 °C (273 K)". A wavy grille at the back (open `polygon`) with an arrow out to the kitchen labelled "heat to the kitchen (300 K)", and a plug line labelled "10 000 J of electricity". Right: `text` "The water's entropy falls." / "Is the second law broken?". After the reveal: a `panel` (x 430, w 340) titled "Entropy changes": "Water: $-33\,400 \div 273 = -122$ J/K", "Kitchen: $+43\,400 \div 300 = +145$ J/K", "Total: $+22$ J/K ✓" (highlighted).

**Body:**

Put 100 g of water at 0 °C in the freezer. It turns to ice, giving out 33 400 J of heat at 273 K. Its entropy falls by 122 J/K: ice has far fewer ways to arrange its particles than water. Does this break the second law?

After the reveal:

No. The fridge uses 10 000 J of electricity and dumps <b>all</b> the energy, $33\,400 + 10\,000 = 43\,400$ J, into the kitchen at 300 K. The kitchen gains 145 J/K. In total, entropy still rises by 22 J/K.

**Callout (warn):** Entropy can fall in one place, like the water, if it rises by more somewhere else. The second law is about the total of everything involved.

**Changes:** `− the tea` · `+ a freezer making ice` · `~ (after you answer) the entropy sums`

**Metrics:** ways = ? · one = ? · dS = ? (after the answer: dS = +22 J/K)

**Interaction:** `predict`: "Water freezing in a freezer loses entropy. So…" Choices: (a) "the second law is broken inside every freezer" (b) "the kitchen gains even more entropy, so the total still rises" ✔ (c) "ice has more entropy than water, so nothing fell" (d) "entropy only counts for gases, not water". Hint for (a): "The fridge puts heat out of the back into the kitchen. Count the kitchen too." Hint for (c): "In ice the particles are locked in a pattern. That leaves far fewer ways than in water." Hint for (d): "Entropy counts ways for anything: gases, liquids and solids."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The freezer goes. Left: the two blocks at 3 and 3 (as step 6). Right: a `panel` (x 440, w 330) titled "Rules": "Spread out: far more ways", "Heat flows towards more ways", "$S = k \ln W$", "$\Delta S = Q/T$ for heat $Q$ at $T$", "Total entropy never falls".

**Body:**

- Particles and energy move at random. Spread-out arrangements have <b>far more ways</b> than bunched-up ones, so they are what you see.
- All of a room's air in one half is not forbidden, only unimaginably unlikely.
- Heat flows from hot to cold because that sharing has more ways.
- <b>Entropy</b> counts the ways: $S = k \ln W$. Heat $Q$ into something at $T$ raises its entropy by $Q/T$.
- <b>Second law:</b> the total entropy of everything involved never falls. It can fall in one place if it rises more elsewhere.

**Callout (next):** Next: every warm thing glows, mostly in infrared. How does that glow depend on temperature?

**Changes:** `− the freezer` · `+ blocks at 3 and 3` · `+ recap card`

**Metrics:** ways = 100 · one = 28 in 462 (6.1 %) · dS = always ≥ 0 in total

## Recap

- A microstate says where every particle and packet of energy is; a macrostate is what you can measure.
- The macrostates you see are the ones with the most microstates.
- Entropy $S = k \ln W$ measures the number of ways $W$, with $k = 1.38 \times 10^{-23}$ J/K.
- Heat $Q$ flowing into something at kelvin temperature $T$ changes its entropy by $\Delta S = Q/T$.
- Second law: the total entropy of an isolated group of things never decreases.

## Practice

1. Six particles move at random in a box. What is the chance that all six are in the left half at one moment? — **Answer:** 1 in 64 — _Why:_ $\left(\tfrac12\right)^6 = \tfrac1{64}$.
2. In how many ways can 4 packets of energy sit on 3 atoms? — **Answer:** 15 — _Why:_ $(q+1)(q+2)/2 = 5 \times 6 \div 2 = 15$.
3. 600 J of heat flows from an oven wall at 400 K into a kitchen at 300 K. What is the total entropy change? — **Answer:** +0.5 J/K — _Why:_ $-600 \div 400 + 600 \div 300 = -1.5 + 2.0 = +0.5$ J/K.
4. A friend says, "The air in this room could never all rush into one corner, it's against the laws of physics." What would you tell them? — **Answer:** it is allowed, only unimaginably unlikely — _Why:_ with more than $10^{27}$ particles, the bunched-up state has a tiny fraction of the ways the spread-out state has.
5. 50 g of water at 0 °C freezes in a freezer, and the fridge puts 25 000 J of heat into the 300 K kitchen. Find the total entropy change. ($L = 334\,000$ J/kg.) — **Answer:** about +22 J/K — _Why:_ water: $-0.05 \times 334\,000 \div 273 = -16\,700 \div 273 = -61.2$ J/K; kitchen: $+25\,000 \div 300 = +83.3$ J/K; total $+22.1$ J/K.

## Visuals needed

- `particles` (for kit `physics-2d`): a box of moving particles with velocity arrows and a liftable divider. Until the kit exists: `rect`, `counter`s, arrow `segment`s.
- Arrangement grid: 16 small divided boxes with coloured `counter`s, grouped into columns.
- `chart`: ways for each split (particles; energy packets).
- Energy-sharing blocks (new): two `rect` blocks with atom `counter`s and small packet `counter`s that slide between them.
- Cup of tea in a room; a fridge with freezer, grille and plug: `polygon`, `rect`, `segment` pieces.
- `panel`: chance, entropy working, entropy sums, recap rules.

## Next up

`thermal-radiation`: energy also leaves hot things as light and infrared; next you see how the colour and power of that glow depend on temperature.
