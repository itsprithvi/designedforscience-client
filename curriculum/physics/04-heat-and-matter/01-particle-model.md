---
id: particle-model
module: 04-heat-and-matter
title: 'Solids, liquids and gases: the particle model'
summary: Why can you squash air in a syringe but not water? Zoom in on the tiny particles that everything is made of.
level: beginner
minutes: 8
requires: [mass-volume-density]
curricula: [CBSE 9, ICSE 6, TN 6, IGCSE]
---

# Solids, liquids and gases: the particle model

## Why this matters

Seal the tip of a syringe full of air and push: the air squashes to half its size. Do the same with water and the plunger will not move. Ice, water and steam are the same stuff, yet they behave completely differently. One simple picture, tiny particles, explains all of it.

## Goals

1. Say that all matter is made of tiny moving particles (ticks at step 2)
2. Describe how particles are arranged and move in a solid, a liquid and a gas (ticks at step 4)
3. Work out how far apart the particles in steam are (ticks at step 5)
4. Use the particle model to explain why a gas squashes and a liquid doesn't (ticks at step 6)

## Misconceptions this lesson fixes

- **Particles swell up when water turns to steam** → the same 1 g of particles takes 1670 times the space because they spread apart, not because they grow (step 3).
- **Particles in a solid are perfectly still** → they vibrate on the spot all the time (step 4).
- **There is air between the particles of a gas** → between them is empty space: air is made of particles too (step 5).
- **Squashing a gas squashes its particles** → pushing only shrinks the empty space between them (step 6).

## Metrics (HUD)

| key   | label                 | meaning                                        |
| ----- | --------------------- | ---------------------------------------------- |
| state | State                 | solid, liquid or gas                           |
| gap   | Gap between particles | how far apart the particles are                |
| space | 1 g takes up          | the volume that 1 gram of the stuff fills, cm³ |

Checked values (python3): ice density 0.917 g/cm³ → 1 g takes 1/0.917 = 1.0905 cm³ (1.09 cm³); water 1.00 g/cm³ → 1.00 cm³ (at 20 °C, 1.002 cm³); steam at 100 °C and normal air pressure 0.000598 g/cm³ → 1673 cm³ (about 1670 cm³). Cube root of 1673 = 11.87, so steam particles are about 12 particle widths apart, centre to centre ($11^3 = 1331$, $12^3 = 1728$). A 0.05 mL drop of water holds 0.05 g ÷ 18.0 g per mole × 6.02 × 10²³ = 1.67 × 10²¹ particles (about 1.7 × 10²¹). Air at 20 °C: 1.204 kg/m³ → 1 g takes 830.6 cm³; squashed to 15, 10 and 5 mL out of 20 mL: 623, 415 and 208 cm³.

## Storyboard

### Step 1 · The squash test · problem

**Title:** Why does air squash but water doesn't?

**Scene:** Two sealed syringes drawn sideways (barrel `polygon` x 170–470, 15 units per mL, so 20 mL = 300 units; nozzle on the left with a sealing cap `counter`; plunger head, rod `segment` and thumb pad on the right; a push arrow `segment` pointing left at the thumb pad). Top syringe (y 150): air, plunger pushed in to 10 mL, contents faint grey; label "Air: 20 mL → 10 mL". Bottom syringe (y 320): water, plunger still at 20 mL, contents blue; label "Water: 20 mL → still 20 mL". At the bottom: `text` "Same push. Why does only the air squash?"

**Body:**

Fill one syringe with air and another with water, 20 mL each. Seal the tips and push both plungers hard.

The air squashes to 10 mL, half its size. The water <b>does not budge</b>. Both are 20 mL of stuff. So why can you squash one and not the other?

**Callout (concept):** mL means millilitre: 1 mL is the same volume as 1 cm³.

**Changes:** `+ two sealed syringes, air and water` · `+ push on each plunger` · `+ the question`

**Metrics:** state = ? · gap = ? · space = ?

### Step 2 · Zoom in · explore

**Title:** Everything is made of tiny particles

**Scene:** The air syringe goes; the water syringe moves up (y 110). Two dashed zoom lines run from the middle of its barrel down to a big magnifier `circle` (centre (400, 300), r 110). Inside it, blue particles (`counter`, r 15) packed close together, touching, slightly uneven. Left of the circle: `text` "water particles:" / "touching, but" / "free to slide". Right: "zoomed in about" / "100 million times".

**Body:**

If you could zoom in about 100 million times, you would see that water is made of tiny <b>particles</b>, packed close together. Each one is a water molecule, far too small to see.

One drop of water holds about $1.7 \times 10^{21}$ of them: 1 700 000 000 000 000 000 000. Ice, steam, air, rock and you are made of particles too.

**Callout (concept):** This picture is called the particle model. We draw each particle as a small ball and ignore what is inside it.

**Changes:** `− air syringe` · `+ magnifier on the water` · `+ water particles, touching`

**Metrics:** state = liquid · gap = touching · space = 1.00 cm³

### Step 3 · Boiling water · predict

**Title:** Where does the extra space come from?

**Scene:** The syringe and magnifier go. Left: a small box (square, 80 units) labelled "1 g of water" above and "1 cm³" below, holding 9 blue particles packed 3 × 3. An arrow `segment` labelled "boil" points right to a big box (x 330–760, y 60–400) labelled "1 g of steam: about 1670 cm³" above, with a big "?" inside (tone `unknown`). After the reveal: the "?" goes and the same 9 particles slide out of the small box and spread across the big box, each with a short motion arrow; small `text` "not to scale" in the corner.

**Body:**

1 g of water fills 1 cm³. Boil it, and the 1 g of steam fills about 1670 cm³. What happened to the particles?

After the reveal:

The <b>same particles</b> moved much farther apart. None of them grew, and none were made: the steam still has a mass of 1 g.

Cool the steam on a cold window and you get back 1 g of water, 1 cm³, made of the very same particles.

**Changes:** `+ 1 g of water in 1 cm³` · `+ 1 g of steam in 1670 cm³` · `~ (after you answer) the particles spread out into the steam box`

**Metrics:** state = liquid · gap = touching · space = 1.00 cm³ (after the reveal: state = gas · gap = far apart · space = 1670 cm³)

**Interaction:** `predict`: "When 1 g of water boils into 1670 cm³ of steam, the particles…" Choices: (a) "each swell up to about 1670 times their size" (b) "multiply: the heat makes new particles" (c) "move much farther apart" ✔ (d) "turn into air particles". Hint for (a): "Particles don't change size. Cool the steam and it shrinks back to 1 cm³ of the same particles." Hint for (b): "The steam still has a mass of 1 g. New particles would add mass." Hint for (d): "Steam is still water. It turns back into water drops on a cold window."

### Step 4 · Three states · explore

**Title:** Solid, liquid, gas: same particles, different spacing

**Scene:** The two boxes go. Left: one box (x 70–370, y 110–410) holding 24 particles (`counter`, r 11) that keep their ids in all three states. Label above the box: "Ice", "Water" or "Steam". Right: a `panel` (x 410, w 350) with four lines about the state. Under it, muted `text` "Gaps not to scale". A `toggle` picks the state:

- **Solid:** a 6 × 4 block sitting in the middle of the floor, in neat rows. Panel "Solid (ice)": "Packed in fixed places", "Vibrate on the spot", "Keeps its own shape", "1 g of ice: 1.09 cm³".
- **Liquid:** two uneven rows spread across the whole floor of the box, touching. Panel "Liquid (water)": "Touching, no fixed places", "Slide past each other", "Flows to fit its container", "1 g of water: 1.00 cm³".
- **Gas:** spread through the whole box, each with a short motion arrow. Panel "Gas (steam)": "Far apart, mostly empty space", "Fly about, bump and bounce", "Spreads to fill any space", "1 g of steam: 1670 cm³".

**Body:**

Switch between ice, water and steam. The particles are <b>exactly the same</b> in all three. Only two things change: how close together they are, and how they move.

In a <b>solid</b>, particles are held in fixed places. In a <b>liquid</b>, they touch but can slide past each other, so a liquid flows. In a <b>gas</b>, they are far apart and fly about, so a gas spreads out to fill its container.

**Callout (warn):** Particles in a solid are never still. They vibrate on the spot all the time, even in ice. A solid keeps its shape because each particle stays in its own place.

**Changes:** `− the two boxes` · `+ one box of 24 particles` · `+ switch: solid, liquid, gas`

**Metrics:** state = solid · gap = touching · space = 1.09 cm³ (liquid: liquid · touching · 1.00 cm³; gas: gas · far apart · 1670 cm³)

**Interaction:** `toggle`: "Solid (ice)", "Liquid (water)", "Gas (steam)". The particles slide to their new places; the label, the panel and the metrics update to the values above.

### Step 5 · How far apart? · derive

**Title:** Steam particles are about 12 widths apart

**Scene:** The box and panel go. Left: a 12 × 12 `grid` of small squares (cell 22, at (60, 60)), with the top-left cell shaded and one particle (`counter`, r 9) in it, and one particle at the centre of the whole grid. `text` "12 widths" above the grid. Under the grid: "Shaded square: space for one water particle" and "Big square: space for one steam particle". Right: a `panel` (x 450, w 320) titled "Space for one particle": "Steam: 1670 × the space", "$11 \times 11 \times 11 = 1331$", "$12 \times 12 \times 12 = 1728$", "Side: nearly 12 × longer", "About 12 widths apart" (highlighted).

**Body:**

In water, each particle has a tiny cube of space, about one particle wide. In steam, each particle has <b>1670 times</b> as much space.

A cube 12 times as wide holds $12 \times 12 \times 12 = 1728$ small cubes. That is close to 1670. So the side of each particle's cube of space is nearly 12 times as long: steam particles are about <b>12 widths apart</b>.

The grid is the side view of that cube: 12 small squares along each edge.

**Callout (warn):** Between the particles of a gas there is nothing at all, not even air. Air is a gas, so it is made of particles with empty space between them too.

**Changes:** `− box and panel` · `+ 12 × 12 grid: one particle's space in water and in steam` · `+ cube working`

**Metrics:** state = gas · gap = about 12 widths · space = 1670 cm³

### Step 6 · Back to the syringe · insight

**Title:** Pushing squeezes the empty space

**Scene:** The grid and panel go. The two syringes return (air at y 130, water at y 320, same drawing as step 1), now with particles drawn inside (`counter`, r 9). Air: 9 particles in 3 rows, spread through the air; label "Air: 20 mL". Water: 48 particles packed in 3 touching rows filling the barrel; label "Water: 20 mL, won't squash". A slider moves the air plunger: 20, 15, 10 or 5 mL. The air particles crowd closer as the space shrinks; the water syringe does not change.

**Body:**

Push the air plunger in. The air particles get <b>closer together</b>, but they do not get smaller. You are only squeezing the empty space between them.

Water particles already touch, so there is no empty space to squeeze. That is why water barely squashes at all, and why solids hardly squash either.

**Callout (insight):** Squash the air to half its volume and each gram of it takes up half the space: 831 cm³ becomes 415 cm³.

**Changes:** `− grid` · `+ syringes with particles inside` · `+ slider for the air plunger`

**Metrics:** state = gas (air) · gap = far apart · space = 831 cm³ (live: 15 mL → closer · 623 cm³; 10 mL → closer · 415 cm³; 5 mL → much closer · 208 cm³)

**Interaction:** `slider`: air volume, 5–20 mL in steps of 5 mL (starts at 20 mL). The air plunger, the air particles, the air label and the metrics update live.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The syringes go. Three small boxes side by side (y 120–300), each with 18 particles: a neat block (solid), touching rows across the floor (liquid) and particles spread out with motion arrows (gas). Under each: the state name and a two-word reminder ("packed, vibrate", "touching, slide", "far apart, fly"). At the bottom: "Same particles. Only the spacing and movement change."

**Body:**

- All matter is made of tiny <b>particles</b> that are always moving.
- <b>Solid:</b> packed in fixed places, vibrating. It keeps its shape.
- <b>Liquid:</b> touching, but sliding past each other. It flows.
- <b>Gas:</b> far apart, flying about, with empty space between. It spreads out and squashes.
- Water to steam: the same particles spread about 12 widths apart, so 1 g goes from 1 cm³ to about 1670 cm³.

**Callout (next):** Next: particles move faster when things get hotter. What does a thermometer really measure?

**Changes:** `− syringes` · `+ the three states side by side`

**Metrics:** state = solid, liquid, gas · gap = touching → about 12 widths · space = 1.09, 1.00, 1670 cm³

## Recap

- All matter is made of tiny particles that are always moving.
- Solid: particles packed in fixed places, vibrating; keeps its shape and volume.
- Liquid: particles touching but free to slide; flows, keeps its volume.
- Gas: particles far apart with empty space between; fills any container and can be squashed.
- Changing state moves the same particles closer or farther apart; it never changes their size or number.

## Practice

1. Which state of matter keeps its own shape, even when you take it out of its container? — **Answer:** a solid — _Why:_ its particles are held in fixed places, so they can't flow.
2. Why can you squash a gas, but hardly squash a liquid at all? — **Answer:** gas particles have empty space between them; liquid particles already touch — _Why:_ pushing only removes empty space, and a liquid has almost none.
3. 1 g of ice takes up 1.09 cm³. How much space do 10 g of ice take up? — **Answer:** 10.9 cm³ — _Why:_ 10 times the mass takes 10 times the space: 10 × 1.09 cm³ = 10.9 cm³.
4. A sealed syringe holds 30 mL of air. You push the plunger in to 10 mL. How does the space for each air particle change? — **Answer:** it becomes one third as much — _Why:_ the same particles share 10 mL instead of 30 mL, and 30 ÷ 10 = 3.
5. A kettle boils away 250 g of water. About how much space does that steam fill at 100 °C, and what is its mass? — **Answer:** about 418 000 cm³ (418 litres), with a mass of 250 g — _Why:_ each gram becomes about 1670 cm³: 250 × 1670 cm³ = 417 500 cm³ ≈ 418 L; no particles are made or lost, so the mass stays 250 g.

## Visuals needed

- `syringe` (new, for kit `physics-2d`): a sideways barrel with a scale in mL, a sealed nozzle, a plunger whose head sits at a given volume, a push arrow and optional contents (tint) or particles inside. Until the kit exists: `polygon` (barrel, nozzle, contents, plunger head), `segment` (rod, thumb pad, push arrow), `counter` (seal).
- `particles` (planned for `physics-2d`): a box of particles in solid, liquid or gas arrangement, keeping ids so they slide between states; motion arrows for a gas. Until the kit exists: `polygon` box, `counter` particles at fixed, seeded positions, `segment` arrows.
- `circle` + dashed `segment`s: the magnifier and its zoom lines.
- `grid`: 12 × 12 squares with one shaded cell.
- `panel`: the state facts and the cube working.

## Next up

`temperature`: particles are always moving; next you see that temperature measures how fast, and how a thermometer reads it.
