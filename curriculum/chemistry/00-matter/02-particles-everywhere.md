---
id: particles-everywhere
module: 00-matter
title: Everything is made of tiny moving particles
summary: Where does sugar go when it vanishes into water? Three simple experiments prove that everything is made of tiny particles that never stop moving.
level: beginner
minutes: 8
requires: [what-is-chemistry]
curricula: [CBSE 9, ICSE 7, TN 7, IGCSE]
---

# Everything is made of tiny moving particles

## Why this matters

Stir a spoonful of sugar into water and it disappears, yet every sip tastes sweet. Nobody has ever seen a particle with their eyes, so how do we know they are real? Three kitchen-sized experiments show that stuff is made of tiny particles, with spaces between them, always on the move.

## Goals

1. Show that a crystal must be made of a huge number of tiny particles (ticks at step 2)
2. Work out how many water particles are in one drop (ticks at step 3)
3. Explain why 50 mL + 50 mL can make less than 100 mL (ticks at step 4)
4. Use jiggling specks as evidence that particles never stop moving (ticks at step 5)

## Misconceptions this lesson fixes

- **Sugar is destroyed when it vanishes in water** → its particles spread out between the water particles, which is why every sip is sweet (steps 1 and 6).
- **Volumes always add: 50 mL + 50 mL = 100 mL** → mixing water and alcohol gives about 96 mL, because smaller particles slip into the gaps between bigger ones (step 4).
- **Jiggling specks under a microscope are alive** → specks of dust and rock jiggle too; they are pushed by moving water particles (step 5).

## Metrics (HUD)

| key    | label               | meaning                                            |
| ------ | ------------------- | -------------------------------------------------- |
| share  | Crystal in glass    | how much of the first crystal is in the last glass |
| size   | Particle width      | the space one water particle takes up              |
| count  | Particles in a drop | water particles in one 0.05 mL drop                |
| moving | Moving?             | are the particles moving?                          |

Checked values (python3): each dilution takes 10 mL into 90 mL of water, so 1/10 each time; after 5, 1/100 000 of the crystal. A water particle takes up a space about 0.31 nm wide; 1 mm = 1 000 000 nm; 1 000 000 ÷ 0.31 = 3 225 806 ≈ 3.2 million across 1 mm; $(3.23 \times 10^6)^3 = 3.36 \times 10^{19}$ ≈ $3.3 \times 10^{19}$ in 1 mm³; a 0.05 mL drop is 50 mm³ → 50 × 3.36 × 10¹⁹ = 1.68 × 10²¹ ≈ 1.7 × 10²¹ (check by weighing: 0.05 g ÷ 18.0 g × 6.02 × 10²³ = 1.67 × 10²¹). 50 mL water + 50 mL ethanol at room temperature mixes to about 96 mL. Practice: 1 cm = 10 mm → 32 million across; 2 mL = 2000 mm³ → 2000 × 3.36 × 10¹⁹ = 6.7 × 10²²; 100 mL + 100 mL → about 192 mL.

## Storyboard

### Step 1 · Sweet everywhere · problem

**Title:** Where does the sugar go?

**Scene:** Left: a `glass` beaker of blue water (base (230, 330)) with a small white heap of sugar (`polygon`) above it and a down arrow `segment`; label "1 spoon of sugar". An arrow `segment` (x 330–450) labelled "stir". Right: the same beaker (base (570, 330)), the water looking exactly as before, with a big "?" (tone `unknown`) above it; label "Sugar gone. Every sip sweet." At the bottom: `text` "Where did the sugar go?"

**Body:**

Stir a spoonful of sugar into a glass of water. In a minute the sugar has gone. You can't see a single grain.

Yet every sip, from the top or the bottom, tastes sweet. So the sugar is still there, everywhere in the glass. <b>How can something be everywhere and invisible at once?</b>

**Callout (concept):** In the last lesson you zoomed in on water and found tiny particles. This lesson shows the evidence that they are real.

**Changes:** `+ a glass of water and a spoon of sugar` · `+ the same glass after stirring` · `+ the question`

**Metrics:** share = ? · size = ? · count = ? · moving = ?

### Step 2 · Divide and divide · explore

**Title:** One crystal, five dilutions, still purple

**Scene:** The sugar glasses go. Six small `glass` beakers in a row (bases at x 90, 210, 330, 450, 570, 690; y 300). Top: `text` "Each time: take 10 mL, add 90 mL of water". The first beaker holds one purple crystal dissolved in 100 mL (deep purple). A slider adds the next beaker, each a paler purple. A "?" marks the next beaker to come. Under each beaker: its share of the crystal, "all", "1/10", "1/100", "1/1000", "1/10 000", "1/100 000".

**Body:**

Dissolve one small crystal of <b>potassium permanganate</b> in 100 mL of water: it turns deep purple. Take 10 mL of it and add 90 mL of water. Drag the slider to repeat.

Each glass holds one tenth of the crystal before it. After 5 times, the last glass holds 1/100 000 of the crystal, and it is still purple. So one crystal must be made of <b>a huge number of tiny particles</b>, enough to share out again and again.

**Callout (tip):** Safe to try with a teacher: potassium permanganate stains skin and clothes, so it is handled with gloves and a spatula, and nobody tastes it.

**Changes:** `− sugar glasses` · `+ a row of beakers` · `+ slider: number of dilutions`

**Metrics:** share = all (live: 1/10, 1/100, 1/1000, 1/10 000, 1/100 000) · size = ? · count = ? · moving = ?

**Interaction:** `slider`: "Dilutions", 0–5 in steps of 1 (starts at 0). Each step adds one paler beaker and its label; the `share` metric updates.

### Step 3 · How small? · derive

**Title:** About 1.7 × 10²¹ particles in a drop

**Scene:** The beakers go. Left: a ruler `segment` (x 60–380, y 260) with end ticks, labelled "1 mm (magnified)". Sitting on it, a row of 9 touching blue `counter`s (r 13) on the left, then "…", and above them `text` "about 3.2 million across". Under the ruler: one drop (`circle`, filled blue, centre (150, 360), r 26) with label "one drop = 50 mm³". Right: a `panel` (x 420, w 350) titled "Counting particles": "One particle: about 0.31 nm wide", "1 mm = 1 000 000 nm", "1 000 000 ÷ 0.31 ≈ 3.2 million", "1 mm³: (3.2 million)³ ≈ $3.3 \times 10^{19}$", "Drop: $50 \times 3.3 \times 10^{19} \approx 1.7 \times 10^{21}$" (highlighted).

**Body:**

Careful experiments show that one water particle takes up a space about 0.31 <b>nanometres</b> (nm) wide. A nanometre is one millionth of a millimetre.

So across 1 mm, about 1 000 000 ÷ 0.31 ≈ 3.2 million particles sit side by side. A cube 1 mm on each side holds 3.2 million rows of 3.2 million, stacked 3.2 million high: about $3.3 \times 10^{19}$ particles.

A drop of water is about 50 mm³, so it holds about $1.7 \times 10^{21}$ particles: 1 700 000 000 000 000 000 000.

**Callout (insight):** $10^{21}$ is scientific notation (standard form): 1 followed by 21 zeros. Big numbers like this are why chemists love it.

**Changes:** `− beakers` · `+ a magnified 1 mm ruler with particles on it` · `+ counting panel`

**Metrics:** share = 1/100 000 · size = about 0.3 nm · count = 1.7 × 10²¹ · moving = ?

### Step 4 · 50 + 50 · predict

**Title:** 50 mL plus 50 mL makes…?

**Scene:** The ruler and panel go. Three `glass` measuring cylinders (100 mL scale, ticks): left (base (140, 340)) half full of blue water, labelled "50 mL water"; middle (base (290, 340)) half full of pale alcohol, labelled "50 mL alcohol"; an arrow `segment` (x 360–470) labelled "mix"; right (base (560, 340)) empty, labelled "? mL". After the reveal: the left and middle cylinders empty, the right one fills to 96 mL and its label reads "about 96 mL"; under it, `text` "Small particles slip into the gaps between bigger ones".

**Body:**

Pour 50 mL of water and 50 mL of alcohol (ethanol) into one measuring cylinder and mix. How much liquid do you get?

After the reveal:

You get <b>about 96 mL</b>. No liquid is lost: weigh it and the mass is all still there. The particles of water and alcohol are different sizes, and when they mix, some fit into the <b>spaces between</b> the others.

It is like pouring a cup of rice into a cup of rajma: you get less than two cups, because the rice slips into the gaps.

**Callout (tip):** Safe to try with a teacher: alcohol catches fire easily, so keep it far from any flame, and never drink it.

**Changes:** `+ 50 mL of water and 50 mL of alcohol` · `+ an empty cylinder for the mix` · `~ (after you answer) the mix fills to about 96 mL`

**Metrics:** share = 1/100 000 · size = about 0.3 nm · count = 1.7 × 10²¹ · moving = ?

**Interaction:** `predict`: "50 mL of water mixed with 50 mL of alcohol makes…" Choices: (a) "exactly 100 mL" (b) "more than 100 mL" (c) "a little less: about 96 mL" ✔ (d) "50 mL, because one dissolves into the other". Hint for (a): "Measure carefully and the mix comes up short. Think about what is between the particles." Hint for (b): "Mixing doesn't make particles bigger or add new ones, so where would extra space come from?" Hint for (d): "The alcohol particles don't vanish: the mix still has the mass of both liquids, and smells strongly of alcohol."

### Step 5 · Jiggling specks · explore

**Title:** Specks that never stop dancing

**Scene:** The cylinders go. Left: a magnified drop of water under a microscope: a blue `circle` outline (centre (290, 225), r 160) labelled "seen under a microscope" below it. Inside, one orange speck (`counter`, r 12) and a thin trail of `segment`s showing where it has been. A slider moves time on, 0–6 s: the speck hops to its next place each second, and the trail grows. Right: three lines of `text`: "Each hop: the speck is hit", "harder on one side than", "the other by water particles", and a clock "Time: 0 s" that counts up.

**Body:**

In 1827 the scientist Robert Brown looked at tiny grains from pollen, floating in water, under a microscope. They <b>jiggled about non-stop</b>, in random zigzags. Drag the slider to watch one.

The grains are far too small to swim. They are pushed by the water particles around them, which are always moving. At any moment more particles hit one side than the other, so the speck lurches. This jiggling is called <b>Brownian motion</b>.

**Callout (warn):** The specks are not alive. Brown saw dust from rocks jiggle in exactly the same way. Nothing living is needed: moving particles do the pushing.

**Changes:** `− cylinders` · `+ a drop under a microscope with one speck` · `+ slider: time`

**Metrics:** share = 1/100 000 · size = about 0.3 nm · count = 1.7 × 10²¹ · moving = yes, always

**Interaction:** `slider`: "Time (s)", 0–6 in steps of 1 (starts at 0). The speck moves along its zigzag; the trail grows behind it.

### Step 6 · Back to the sugar · insight

**Title:** Sugar particles spread out between water particles

**Scene:** The microscope view goes. A wide `glass` beaker (base (400, 410), 460 × 300, pale blue water) packed with 75 blue water `counter`s (r 13) in 7 jumbled rows, and 9 orange sugar `counter`s. A toggle switches "Just added" / "After a while": just added, the sugar particles sit together in a block at the bottom left (a sugar grain); after a while, the same 9 sugar particles are scattered all through the water, and water particles have moved to fill the space the grain left.

**Body:**

Now you can answer the sugar puzzle. A sugar grain is a crowd of sugar particles. In water, moving water particles knock them loose one by one.

Because every particle keeps moving, the loose sugar particles <b>wander all through the water</b>. Soon there are sugar particles near every sip. The sugar is still there; its particles are far too small and too spread out to see.

**Callout (insight):** Three ideas explain all of this: particles are tiny, there are spaces between them, and they never stop moving. Together they are called the particle model.

**Changes:** `− microscope view` · `+ a glass full of water particles with one sugar grain` · `+ switch: just added or after a while`

**Metrics:** share = 1/100 000 · size = about 0.3 nm · count = 1.7 × 10²¹ · moving = yes, always

**Interaction:** `toggle`: "Just added" / "After a while". The 9 sugar particles slide from their block to scattered places; the water particles shift to fill the gaps.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The glass goes. Three small pictures in a row, each with a two-line caption under it: a pale purple `glass` beaker ("Tiny and many:" / "shared 100 000 ways"), a `glass` measuring cylinder at 96 mL ("Spaces between:" / "50 + 50 ≈ 96 mL"), and a speck with its zigzag trail ("Always moving:" / "specks jiggle"). Bottom: `text` "A drop of water: about $1.7 \times 10^{21}$ particles".

**Body:**

- Everything is made of <b>particles</b> far too small to see, about 0.3 nm across.
- One drop of water holds about $1.7 \times 10^{21}$ particles, which is why one crystal can colour glass after glass.
- There are <b>spaces between particles</b>: 50 mL of water and 50 mL of alcohol make only about 96 mL.
- Particles <b>never stop moving</b>: they push specks about (Brownian motion) and spread dissolved sugar everywhere.

**Callout (next):** Next: if all stuff is particles, why is ice hard, water runny and air invisible?

**Changes:** `− the glass` · `+ the three pieces of evidence side by side`

**Metrics:** share = 1/100 000 · size = about 0.3 nm · count = 1.7 × 10²¹ · moving = yes, always

## Recap

- Everything is made of tiny particles, about 0.3 nm across for water.
- A drop of water holds about $1.7 \times 10^{21}$ particles.
- There are spaces between particles, so mixed volumes don't always add up.
- Particles never stop moving: Brownian motion and spreading show it.

## Practice

1. One crystal colours 100 mL of water. You dilute it 1 in 10 three times. What share of the crystal is in the last glass? — **Answer:** 1/1000 — _Why:_ each dilution keeps one tenth: $\frac{1}{10} \times \frac{1}{10} \times \frac{1}{10} = \frac{1}{1000}$.
2. A sugar cube sits in still water, with no stirring. A day later, the water at the top tastes sweet. Why? — **Answer:** the sugar particles moved up through the water on their own — _Why:_ all particles keep moving, so loose sugar particles wander everywhere in time.
3. About how many water particles fit side by side across 1 cm? — **Answer:** about 32 million — _Why:_ 1 cm = 10 mm, and about 3.2 million fit across each mm: 10 × 3.2 million = 32 million.
4. About how many water particles are in 2 mL of water? — **Answer:** about $6.7 \times 10^{22}$ — _Why:_ 2 mL = 2000 mm³, and each mm³ holds about $3.36 \times 10^{19}$: $2000 \times 3.36 \times 10^{19} \approx 6.7 \times 10^{22}$.
5. 50 mL of water and 50 mL of alcohol make about 96 mL. About how much would 100 mL of each make, and why isn't it 200 mL? — **Answer:** about 192 mL — _Why:_ twice as much of each makes twice the mix, 2 × 96 = 192 mL; some particles fit into the spaces between others, so the volumes don’t add up exactly.

## Visuals needed

- `glass`: beakers with purple liquid at falling strength (`liquidAlpha`), measuring cylinders (ticks) filling to 96 %, a wide beaker as a background for counters.
- `counter`: water particles (blue), sugar particles (orange) that keep their ids so they slide between the "just added" and "after a while" pictures; the Brownian speck.
- `segment`: arrows, the 1 mm ruler, the speck's zigzag trail.
- `circle`: the drop and the microscope view.
- `panel`: the counting working.

## Next up

`solids-liquids-gases`: the same particles, arranged and moving in three different ways, make solids, liquids and gases.
