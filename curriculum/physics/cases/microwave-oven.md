---
id: microwave-oven
module: cases
category: home
uses: [standing-waves, wave-speed]
title: The microwave’s hot spots
summary: Take the turntable out and chocolate melts in spots, not all over. The spots are a standing wave of microwaves, and their spacing lets you measure the speed of light.
level: intermediate
minutes: 6
requires: []
---

# The microwave’s hot spots

## Why this matters

Almost every kitchen has a microwave oven, and almost everyone has eaten food from it that was hot in one place and icy in another. The reason is a standing wave, the same physics as a guitar string, made of microwaves bouncing inside a metal box. Its spacing is set by $v = f\lambda$, and a bar of chocolate is enough to measure the speed of light.

## Metrics (HUD)

| key | label        | meaning                                         |
| --- | ------------ | ----------------------------------------------- |
| f   | Frequency    | the oven's microwave frequency, 2.45 GHz        |
| lam | Wavelength   | the length of one microwave                     |
| d   | Spot gap     | the distance between neighbouring melted spots  |
| c   | Measured $c$ | the speed of light worked out from the spot gap |

## Storyboard

Pictures: the inside of the oven seen from the side, a thick-walled `rect` (tone `ink`) whose inside is 30.6 cm wide (five half-waves of 6.12 cm), about 11.8 scene units per cm. A chocolate bar (`rect`, tone `accent`) lies on a plate (`rect`, tone `muted`); melted spots are `counter`s (tone `error`) on its top edge at the antinodes, 3.06 cm + 6.12 cm × n. Waves are `plot`s on one frame across the oven; nodes are `counter`s (tone `blue`). Panels sit on the right.

Numbers (python3): $\lambda = 3.00 \times 10^8 \div 2.45 \times 10^9 = 0.1224$ m = 12.2 cm; antinodes $\lambda/2 = 6.12$ cm apart. A measured gap $d$ gives $c = 2d \times f$: 6.0 cm → $2.94 \times 10^8$, 6.1 cm → $2.99 \times 10^8$, 6.2 cm → $3.04 \times 10^8$ m/s; 5.0 → 2.45, 7.0 → $3.43 \times 10^8$ m/s.

### Step 1 · Melted spots · problem

**Title:** How far apart are the hot spots?

**Scene:** Left: the oven from the side ("inside the oven, from the side" above), the chocolate bar with five melted spots, a two-headed arrow between the first two spots labelled "? cm" (tone `unknown`). Right: `panel` (title "The test"): "turntable taken out", "about 20 s at full power", "microwaves: 2.45 GHz".

**Body:**

Take the turntable out of a microwave oven, lay a bar of chocolate on a plate, and heat it for about 20 seconds. It doesn't soften evenly: it melts in <b>spots</b>, with hard chocolate between them.

The oven makes microwaves at 2.45 GHz. How far apart are the melted spots, and why are they there at all?

**Callout (concept):** One gigahertz (GHz) is a thousand million hertz, $10^9$ Hz. The microwaves swing back and forth 2 450 000 000 times a second.

**Changes:** `+ the oven, seen from the side` · `+ chocolate with melted spots` · `+ gap: ? cm`

**Metrics:** f = 2.45 GHz · lam = ? · d = ? · c = ?

### Step 2 · 12.2 cm waves · derive

**Title:** How long are the waves?

**Scene:** − the gap. A travelling wave (`plot`, tone `blue`) across the oven, with a two-headed arrow from crest to crest above the oven labelled "$\lambda$ = 12.2 cm" (tone `result`). Right: `panel` (title "Use $c = f\lambda$"): "$f = 2.45$ GHz $= 2.45 \times 10^9$ Hz", "$c = 3.00 \times 10^8$ m/s", "$\lambda = c \div f$", "$= 3.00 \times 10^8 \div (2.45 \times 10^9)$", "$\lambda = 0.122$ m $= 12.2$ cm".

**Body:**

Microwaves are electromagnetic waves, in the same family as light, so they travel at $c = 3.00 \times 10^8$ m/s. The wave rule $v = f\lambda$ works for them too.

$\lambda = c \div f = 3.00 \times 10^8 \div (2.45 \times 10^9) = 0.122$ m. Each wave is <b>12.2 cm</b> long, about the width of your hand.

**Callout (concept):** You did this sum in the electromagnetic spectrum lesson. Check the units: m/s ÷ Hz is (m/s) × s = m.

**Changes:** `− the gap` · `+ a wave inside the oven` · `+ the wavelength worked out`

**Metrics:** f = 2.45 GHz · lam = 12.2 cm · d = ? · c = ?

### Step 3 · Bouncing waves · insight

**Title:** The walls make a standing wave

**Scene:** − the single wave. The standing wave (two `plot`s, tone `accent`, five loops) with six node dots, one at each wall. Right: `panel` (title "Inside the box"): "the walls reflect the waves", "two waves run opposite ways", "they add: a standing wave", "nodes (blue dots): always zero", "antinodes: the biggest swing".

**Body:**

The oven's metal walls reflect microwaves, as a mirror reflects light. The waves bounce back and forth, so there are always <b>two waves running opposite ways</b>.

As on a guitar string, they add up to a <b>standing wave</b>. At the nodes the two waves always cancel. At the antinodes, halfway between, the wave swings hardest.

**Callout (concept):** The metal walls act like the fixed ends of a string: the wave there is always zero, so each wall is a node. In this simple picture five loops fit across the oven.

**Changes:** `− the single wave` · `+ the standing wave and its nodes` · `+ panel`

**Metrics:** f = 2.45 GHz · lam = 12.2 cm · d = ? · c = ?

### Step 4 · Your guess · predict

**Title:** Where does the chocolate melt?

**Scene:** The standing wave above the chocolate with its melted spots, and the gap arrow "? cm" (tone `unknown`).

**Body:**

The microwaves heat the water and fat in the food. The chocolate melts fastest where the wave swings hardest: at the antinodes.

**Interaction:** `predict`

- Question: "How far apart are the melted spots?"
- "12.2 cm: one wavelength apart" — hint: "Look at the standing wave: there is an antinode in every loop, and each loop is only half a wave long."
- "6.1 cm: half a wavelength apart" ✓
- "3.05 cm: a quarter of a wavelength apart" — hint: "A quarter wavelength is from a node to the next antinode. From one antinode to the next is twice that."
- "There is no pattern: microwaves heat food evenly" — hint: "Then the bar would soften all over at once. The melted spots and the hard bits between them are a pattern that stays put."

**After the reveal:** "<b>About 6.1 cm</b>. Antinodes, like nodes, are half a wavelength apart: $12.2 \div 2 = 6.1$ cm. In between, at the nodes, the chocolate stays hard." The gap label becomes "6.1 cm" (tone `result`), and a `panel` (title "Hot spots"): "antinodes are $\lambda/2$ apart", "$12.2 \div 2 = 6.1$ cm", "between them, nodes: hard chocolate".

**Changes:** `+ chocolate under the wave` · `~ (after you answer) the gap`

**Metrics:** f = 2.45 GHz · lam = 12.2 cm · d = ? (after the reveal: 6.1 cm) · c = ?

### Step 5 · Why it turns · insight

**Title:** Why the oven has a turntable

**Scene:** − panel and gap. Left: the standing wave and spots, with "hot" (tone `error`) under an antinode and "cold" (tone `blue`) under a node. Right: the turntable from above, a `circle` with an arc arrow and a 3 × 3 grid of faint hot-spot `counter`s about 6.1 cm apart; "turntable, from above" below.

**Body:**

In a real oven the waves bounce off all six walls, so the hot and cold spots make a pattern in three dimensions, roughly half a wavelength apart.

Food left in one place cooks unevenly. The <b>turntable</b> carries every part of the food through hot spots and cold spots, so it heats more evenly.

**Callout (warn):** A cold spot is not a place the waves can't reach. Waves pass through it all the time, but there the two waves always cancel: it is a node. That is why food can come out with icy patches unless it turns or you stir it.

**Changes:** `− panel and gap` · `+ hot and cold labels` · `+ the turntable from above`

**Metrics:** f = 2.45 GHz · lam = 12.2 cm · d = 6.1 cm · c = ?

### Step 6 · Measure light · explore

**Title:** Measure the speed of light with chocolate

**Scene:** The oven with only the chocolate: melted spots every $d$ cm from the first antinode, the gap arrow labelled "d = … cm" (tone `given`). Right: `panel` (title "Measure $c$"): "gap: $d = …$ cm", "$\lambda = 2d = …$ cm", "$c = f\lambda = 2.45 \times 10^9 \times …$", "$c =$ … $\times 10^8$ m/s"; below it "real value: $3.00 \times 10^8$ m/s" (tone `muted`).

**Body:**

Turn it round: measure the gap between melted spots with a ruler, and you can work out $c$. Drag to the gap you measure.

The gap is half a wavelength, so $\lambda = 2d$. The frequency is printed on the oven's label, usually at the back. Then $c = f\lambda$.

**Interaction:** `slider` gap you measure, 5.0 to 7.0 cm, step 0.1, start 6.1. The spots, the panel and the metrics update; $c = 2d \times 2.45 \times 10^9$, shown to 3 significant figures.

**Callout (tip):** A gap of 6.1 cm gives $2.99 \times 10^8$ m/s, within 1% of the real value. Each spot is a few millimetres wide, so measure from the middle of one to the middle of the next.

**Changes:** `− the wave and the turntable` · `+ gap slider` · `+ $c$ worked out`

**Metrics:** f = 2.45 GHz · lam = live · d = live · c = live

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The standing wave and spots in the oven, and a `panel` (title "Rules"): "$\lambda = c \div f = 12.2$ cm", "hot spots $\lambda/2 = 6.1$ cm apart", "measure the gap $d$: $c = f \times 2d$".

**Body:**

- A microwave oven fills its metal box with 2.45 GHz waves: $\lambda = c \div f = 12.2$ cm.
- The walls reflect them, so waves run both ways and make a standing wave.
- Food heats most at the antinodes, half a wavelength apart: about 6.1 cm.
- The turntable carries food through the hot and cold spots.
- Physics used: standing waves; wave speed.

**Callout (insight):** Microwaves soak only a centimetre or two into most food (a typical figure), not to the middle. The centre of a big dish warms by conduction, which is why packets say "let it stand".

**Changes:** `− slider and panel` · `+ the standing wave and spots` · `+ rules`

**Metrics:** f = 2.45 GHz · lam = 12.2 cm · d = 6.1 cm · c = $2.99 \times 10^8$ m/s

## Visuals needed

- Oven, plate and chocolate: `rect`s; melted spots and nodes: `counter`s; waves: `plot`s on one frame.
- Turntable from above: `circle`, `arc` with an arrow, faint `counter`s.
