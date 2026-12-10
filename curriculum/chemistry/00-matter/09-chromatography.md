---
id: chromatography
module: 00-matter
title: 'Chromatography: splitting the colours in ink'
summary: Black ink looks like one colour. Dip a strip of paper in water and watch it split into yellow, red and blue, then use the pattern to find which pen signed a card.
level: beginner
minutes: 8
requires: [separating-mixtures]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Chromatography: splitting the colours in ink

## Why this matters

Three black pens look exactly the same, and one of them signed a birthday card. Filtering and distilling can’t help: the dyes in the ink are all dissolved together. A strip of paper and a little water can pull them apart, and the pattern they make is a fingerprint that tells the pens apart. The same trick checks food colours and medicines.

## Goals

1. Watch paper chromatography separate the dyes in an ink (ticks at step 2)
2. Explain why different dyes travel different distances (ticks at step 3)
3. Work out an $R_f$ value from a chromatogram (ticks at step 4)
4. Set up a fair chromatogram: a pencil start line above the water (ticks at step 5)
5. Match an unknown ink to its pen, and tell a pure dye from a mixture (ticks at step 6)

## Misconceptions this lesson fixes

- **Black ink is one black substance** → it splits into yellow, red and blue dyes (step 2).
- **Heavier colours sink, so they stay low** → dyes move up, against gravity; how far depends on how strongly each one clings to the paper and how well it dissolves in the water (step 3).
- **It doesn’t matter how you draw the start line** → a pen line runs too, and a line below the water washes the ink into the beaker (step 5).

## Metrics (HUD)

| key   | label           | meaning                              |
| ----- | --------------- | ------------------------------------ |
| dyes  | Dyes in the ink | how many dyes the black ink contains |
| rf    | $R_f$ of blue   | blue dye distance ÷ water distance   |
| match | Signed with     | which pen matches the card           |

Checked values (python3): the water front climbs 10.0 cm (drawn 24 scene units per cm, from the start line at y 350 to y 110). Dyes: yellow 7.5 cm → $R_f$ = 7.5 ÷ 10.0 = 0.75; red 4.0 cm → 0.40; blue 2.0 cm → 0.20. Slider: 0–20 min in steps of 5, front at 2.5 cm every 5 min. Pens: card = blue 0.20, red 0.40, yellow 0.75; pen A = blue 0.20, red 0.40, green 0.60; pen B = blue 0.20, red 0.40, yellow 0.75 (match); pen C = purple 0.30, yellow 0.75. Food colour: red 0.35, yellow 0.65; pure dye: yellow 0.65. Practice: 6.0 ÷ 8.0 = 0.75; 0.5 × 12 = 6 cm; 3.2 ÷ 8.0 = 0.40.

## Storyboard

### Step 1 · Which pen? · problem

**Title:** Three black pens. Which one signed the card?

**Scene:** Left: a birthday card (`rect`, x 60–360, y 90–300) with `text` "Happy birthday!" and a black signature squiggle (`polygon`, open). Right: three pens (`rect`s, 30 × 170, black) at x 480, 580 and 680, each labelled under it: "pen A", "pen B", "pen C". A big "?" (tone `unknown`) at (580, 90). Bottom: `text` "All three write the same black".

**Body:**

Someone signed a class birthday card in black ink, and three classmates each have a black pen. Side by side, the three inks <b>look exactly the same</b>.

The ink on the card is already dry, and every dye in it was dissolved in the same liquid. How could you find out <b>which pen signed the card</b>?

**Callout (concept):** Filtering and distilling can’t separate substances that are all dissolved together. You need a new method.

**Changes:** `+ a signed birthday card` · `+ three black pens` · `+ the question`

**Metrics:** dyes = ? · rf = ? · match = ?

### Step 2 · Watch it split · explore

**Title:** Black ink splits into three dyes

**Scene:** The card and pens go. Left: a `glass` beaker (base (230, 410), 200 × 260) with a little water (fill 0.13). A strip of filter paper (`rect`, x 205–255, y 80–392) hangs from a rod (`segment`, y 80) with its bottom in the water. A dashed pencil line (`segment`, y 350) crosses the strip with a black ink dot on it (`counter`, tone `ink`). A slider moves time on, 0–20 minutes: the wet part of the paper (`rect`, pale blue) climbs, with a dashed water front; the black dot splits into a yellow (tone `given`), a red (tone `error`) and a blue (tone `blue`) spot that climb to different heights. Right (`text`, x 560): "Time: … min", "water has climbed: … cm", and at the end "3 dyes: yellow, red, blue" (tone `result`).

**Body:**

Put a dot of black ink on a pencil line near the bottom of a strip of filter paper. Dip the bottom of the strip in water, keeping the dot above the water. Drag the slider.

The water soaks up the paper and carries the ink with it. The black dot <b>splits into yellow, red and blue spots</b>. Black ink was a mixture of three dyes all along. This is <b>chromatography</b>, and the finished strip is a <b>chromatogram</b>.

**Callout (tip):** Try it at home with a felt-tip pen, a strip of kitchen roll or a coffee filter, and a glass of water.

**Changes:** `− card and pens` · `+ a paper strip in a beaker of water` · `+ slider: time`

**Metrics:** dyes = ? (live: 3 from 5 min on) · rf = ? · match = ?

**Interaction:** `slider`: "Time (min)", 0–20 in steps of 5 (starts at 0). The water front climbs 2.5 cm each step; the three spots climb and separate; the `dyes` metric fills in.

### Step 3 · Why apart? · predict

**Title:** Why do the dyes stop at different heights?

**Scene:** The finished strip from step 2 (at 20 minutes), lifted out of the beaker; the beaker, rod and slider go. Right: `text` "Why are they at different heights?" (removed after the reveal). After the reveal: `text` "a tug-of-war between water and paper" (tone `result`) at the top right, and three labels with short arrows (`segment`) pointing at the spots: "yellow: carried along easily" (at the yellow spot), "red: in between" (red), "blue: clings to the paper" (blue).

**Body:**

All three dyes started on the same dot and had the same water flowing past them. Why did they end up at different heights?

After the reveal:

Every dye is pulled two ways. The flowing water <b>carries it up</b>, and the paper <b>holds it back</b>. A dye that dissolves well in water and clings only a little to the paper (yellow) travels far. A dye that clings strongly to the paper (blue) stays near the start.

Because each dye feels a different tug-of-war, they spread apart.

**Callout (warn):** It is not about weight. The dyes move upwards, against gravity, and a heavy dye can travel farther than a light one if it clings less to the paper.

**Changes:** `− the beaker and slider` · `+ the question` · `~ (after you answer) the tug-of-war labels`

**Metrics:** dyes = 3 · rf = ? · match = ?

**Interaction:** `predict`: "The dyes stop at different heights because…" Choices: (a) "heavier dyes sink, so they stay lower" (b) "each dye clings to the paper and dissolves in the water by a different amount" ✔ (c) "the colours were already in layers inside the pen" (d) "the water changes the colour of the ink as it climbs". Hint for (a): "Everything here moves up, against gravity. Weight isn’t what decides how far." Hint for (c): "The ink was one well-mixed black dot at the start. The paper did the separating." Hint for (d): "The same three spots appear every time, and each looks the same as its own pure dye. The water only moves them."

### Step 4 · The Rf value · derive

**Title:** $R_f$: how far a dye moves, as a share

**Scene:** The question labels go. The finished strip (out of the beaker) stays on the left. Measuring arrows (`segment`, arrow at the top) rise from the start line to the water front (x 290, label "10.0" above it), to the yellow spot (x 325, "7.5"), the red spot (x 360, "4.0") and the blue spot (x 395, "2.0"), with dashed guide lines (`segment`) across from the spots; under them `text` "distances in cm". Right: a `panel` (x 430, y 90, w 340) titled "$R_f$ value": "$R_f = \dfrac{\text{distance moved by dye}}{\text{distance moved by water}}$", "yellow: 7.5 ÷ 10.0 = 0.75", "red: 4.0 ÷ 10.0 = 0.40", "blue: 2.0 ÷ 10.0 = ?" (highlighted). After the reveal the last line reads "blue: 2.0 ÷ 10.0 = 0.20".

**Body:**

If you let the water run longer, every spot goes farther, so a distance alone doesn’t describe a dye. Instead, compare each dye’s distance with the water’s distance: this share is the <b>$R_f$ value</b>.

$R_f$ = distance moved by the dye ÷ distance moved by the water. The yellow dye moved 7.5 cm while the water moved 10.0 cm, so its $R_f$ is 0.75. What is the $R_f$ of the blue dye?

After the reveal:

2.0 ÷ 10.0 = <b>0.20</b>. An $R_f$ is always between 0 and 1, because no dye can outrun the water. With the same paper and the same solvent, a dye always has the same $R_f$, like a fingerprint.

**Changes:** `− tug-of-war labels` · `+ measuring arrows` · `+ $R_f$ panel` · `~ (after you answer) the blue line`

**Metrics:** dyes = 3 · rf = ? (after the reveal: 0.20) · match = ?

**Interaction:** `input`: "$R_f$ of the blue dye"; answer 0.2 (tolerance 0.005). Hint for 2: "That is the distance the blue dye moved. Divide it by the distance the water moved, 10.0 cm." Hint for 5: "That is upside down: the dye’s distance goes on top." Other answers: "Divide 2.0 cm by 10.0 cm."

### Step 5 · Pencil line · explore

**Title:** A pencil line, above the water

**Scene:** The arrows and panel go. The beaker and strip again, at 20 minutes. Right (`text`, x 560): a line saying what went wrong or right. A toggle picks the set-up:

- **Pencil line above the water:** as before, three neat spots. "Three clean spots".
- **Ink dot below the water:** the start line and dot sit at y 390, under the water surface; no spots climb; the water in the beaker turns grey. "The ink washed into the beaker".
- **Start line drawn in pen:** the line is solid blue, and a blue smear (`rect`) runs up the strip from it, over the spots. "The pen line ran too".

**Body:**

Switch between the three set-ups. The start line must be drawn in <b>pencil</b>: pencil marks don’t dissolve in water, but a pen line is made of dyes, and they would run up the paper and spoil the result.

The line and the dots must also sit <b>above the water</b> in the beaker. If they start under the water, the ink dissolves straight into the beaker instead of climbing the paper.

**Callout (warn):** Two common mistakes: a start line drawn in pen, and a water level above the start line. Either one ruins the chromatogram.

**Changes:** `− arrows and panel` · `+ the beaker and strip again` · `+ switch: three set-ups`

**Metrics:** dyes = 3 · rf = 0.20 · match = ?

**Interaction:** `toggle`: "Pencil line above the water" / "Ink dot below the water" / "Start line drawn in pen". The strip and the beaker change; the line of text explains.

### Step 6 · Catch the pen · explore

**Title:** Which pen matches the card?

**Scene:** The beaker goes. A wide sheet of filter paper (`rect`, x 150–650, y 70–380) with a pencil start line (y 350) and a water front (y 110). Four lanes of spots, at x 213, 338, 463 and 588, with `card`s under them (100 × 40, y 405): "card" (tone `unknown`), "pen A", "pen B", "pen C".

- card: blue 0.20, red 0.40, yellow 0.75
- pen A: blue 0.20, red 0.40, green (tone `teal`) 0.60
- pen B: blue 0.20, red 0.40, yellow 0.75
- pen C: purple (tone `unknown`) 0.30, yellow 0.75

After the reveal pen B’s card turns green (tone `result`) and `text` at the top reads "Same spots, same heights: pen B".

**Body:**

Ink scraped from the card and ink from each pen were run side by side on one sheet of paper, with the same water. Tap the pen whose spots <b>match the card’s</b>, colour for colour and height for height.

After the reveal:

Pen B has the same three dyes at the same heights, so the same $R_f$ values. Pens A and C each share some dyes with the card, but not all of them.

**Changes:** `− beaker and strip` · `+ a chromatogram of the card and three pens` · `~ (after you answer) pen B lights up`

**Metrics:** dyes = 3 · rf = 0.20 · match = ? (after the reveal: pen B)

**Interaction:** `tap` (one): the three pen cards; answer: "pen B". Hint for "pen A": "Look at the top of pen A’s lane: a green spot, and no yellow one. The card has yellow." Hint for "pen C": "Pen C has a purple spot and no red or blue. Compare it spot by spot with the card."

### Step 7 · One spot · insight

**Title:** One spot means one substance

**Scene:** The four lanes go. A sheet of paper (`rect`, x 120–680, y 70–375) with three lanes at x 200, 400 and 600: black ink (yellow 0.75, red 0.40, blue 0.20), orange food colour (yellow 0.65, red 0.35) and a pure yellow dye (0.65). Under each, two lines of `text`: "black ink" / "3 spots: mixture", "orange colour" / "2 spots: mixture", "pure dye" / "1 spot: pure".

**Body:**

A pure substance has only one kind of particle, so it gives <b>only one spot</b>. A mixture of dyes gives one spot for each dye in it.

The orange colouring in a sweet turns out to be a yellow dye and a red dye mixed. Food inspectors use chromatography in this way to check that sweets and drinks contain only permitted colours.

**Callout (insight):** Chemists use the same idea, with other solvents and with plates instead of paper, to find what is in a medicine, a perfume or a river.

**Changes:** `− the four lanes` · `+ black ink, a food colour and a pure dye`

**Metrics:** dyes = 3 · rf = 0.20 · match = pen B

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The paper goes. Left: the finished strip in its beaker. Right: three lines of `text` (x 560): "$R_f$ = dye distance ÷ water distance", "pencil line, above the water", "1 spot: pure · 2 or more: mixture".

**Body:**

- <b>Chromatography</b> separates dissolved substances, such as the dyes in ink, as a solvent carries them along paper.
- Each dye travels a different distance: the water carries it, the paper holds it back.
- <b>$R_f$</b> = distance moved by the dye ÷ distance moved by the solvent. It is between 0 and 1 and identifies the dye.
- Draw the start line in pencil and keep it above the solvent.
- One spot means a pure substance; two or more spots, a mixture.

**Callout (next):** Next: melting, dissolving, burning, rusting. Which changes make new substances?

**Changes:** `− the paper` · `+ the strip and the three rules`

**Metrics:** dyes = 3 · rf = 0.20 · match = pen B

## Recap

- Chromatography separates substances dissolved together, like the dyes in ink.
- The solvent carries each substance; the paper holds it back by a different amount.
- $R_f$ = distance moved by the substance ÷ distance moved by the solvent.
- Pencil start line, above the solvent level.
- One spot: pure. More than one: a mixture. Matching spots and $R_f$ values identify substances.

## Practice

1. The water moved 8.0 cm and a dye moved 6.0 cm. What is the dye’s $R_f$? — **Answer:** 0.75 — _Why:_ $R_f$ = 6.0 ÷ 8.0 = 0.75.
2. A dye has an $R_f$ of 0.5. The water moved 12 cm. How far did the dye move? — **Answer:** 6 cm — _Why:_ the dye moves half as far as the water: 0.5 × 12 = 6 cm.
3. Why is the start line drawn in pencil, not pen? — **Answer:** pencil doesn’t dissolve in the water — _Why:_ ink from a pen line would dissolve and run up the paper with the spots.
4. A green food colour gives two spots, blue and yellow. Is it a pure substance? — **Answer:** no, it is a mixture of two dyes — _Why:_ a pure substance gives only one spot.
5. A known red dye has an $R_f$ of 0.40 with water on this paper. A red spot from a sweet moves 3.2 cm while the water moves 8.0 cm. Could it be the same dye? — **Answer:** yes, it could — _Why:_ 3.2 ÷ 8.0 = 0.40, the same $R_f$ with the same paper and solvent.

## Visuals needed

- `glass` beaker with a little water (tinted grey when the ink washes in); `rect` paper strip and its wet part, `segment` rod, pencil line and water front.
- `counter`: ink dot and dye spots (tones `given`, `error`, `blue`, `teal`, `unknown`) that keep their ids as they climb.
- `segment`: measuring arrows and guide lines; `panel`: $R_f$ working.
- `rect` sheet with four lanes and `card`s to tap; three lanes for pure and mixed dyes.
- `rect` + `polygon`: the birthday card with a signature and three pens.

## Next up

`physical-and-chemical-change`: separating only moves particles apart; next, changes that make brand-new substances.
