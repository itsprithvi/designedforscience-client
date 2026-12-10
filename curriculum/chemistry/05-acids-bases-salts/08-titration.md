---
id: titration
module: 05-acids-bases-salts
title: 'Titration: finding exactly how much acid'
summary: One drop too many and the answer is wrong. Use a burette and an indicator to find exactly how much alkali an acid needs.
level: beginner
minutes: 9
requires: [neutralisation]
curricula: [ICSE 10, IGCSE]
---

# Titration: finding exactly how much acid

## Why this matters

A dairy checks whether milk is turning sour. A vinegar factory checks that every bottle has the right amount of acid. A chemist making pure table salt from sodium hydroxide needs exactly the right amount of alkali, with none left over. All three use the same careful method, adding alkali drop by drop until an indicator changes colour.

## Goals

1. Watch the indicator change at the end point as alkali is added (ticks at step 2)
2. Explain why a rough titration overshoots (ticks at step 3)
3. Read a burette, find each titre, and average the careful results (ticks at step 4)
4. Show why a bigger titre means more acid (ticks at step 5)
5. Give uses of titration (ticks at step 6)

## Misconceptions this lesson fixes

- **Add alkali until the flask is bright pink** → the end point is the first faint pink that stays; bright pink means you went past it (step 3).
- **Average every result, including the first** → the rough run overshoots on purpose and is left out (step 4).
- **The colour change shows the acid is strong** → it shows only that the acid is used up; how much alkali that took tells you how much acid there was (step 5).

## Metrics (HUD)

| key    | label        | meaning                                            |
| ------ | ------------ | -------------------------------------------------- |
| added  | Alkali added | cm³ of sodium hydroxide run in from the burette    |
| colour | Flask colour | the colour of the indicator in the flask           |
| titre  | Titre        | the volume of alkali needed to reach the end point |

Checked (python3): 25.0 cm³ of hydrochloric acid with sodium hydroxide; end point at 20.0 cm³ (for example 0.100 mol/dm³ acid and 0.125 mol/dm³ alkali, not shown to learners). Acid left = (20.0 − V) ÷ 20.0: 0 → 100%, 5 → 75%, 10 → 50%, 15 → 25%, 19 → 5%, 19.5 → 3%, 20 → none. Phenolphthalein (as in `indicators`): colourless below about pH 8.2, pink above; the pH is 2.6 at 19.0 cm³ and 10.1 one drop (0.05 cm³) past 20.00 cm³, so one drop turns it pink. Results: rough 0.00 → 21.50 = 21.50; run 1 0.50 → 20.55 = 20.05; run 2 1.20 → 21.15 = 19.95; run 3 0.00 → 20.00 = 20.00 cm³. Runs 1–3 lie within 0.10 cm³ (concordant); mean (20.05 + 19.95 + 20.00) ÷ 3 = 60.00 ÷ 3 = 20.00 cm³. Including the rough run would give 81.50 ÷ 4 = 20.375. Model in step 5: one $\ce{OH-}$ counter for every 2 cm³ of alkali; acid A has 10 $\ce{H+}$ (titre 20.0 cm³), acid B 5 (titre 10.0 cm³). Practice: 23.70 − 0.50 = 23.20; (24.10 + 24.20 + 24.15) ÷ 3 = 24.15; 22.5 ÷ 15.0 = 1.5. Equation $\ce{NaOH + HCl -> NaCl + H2O}$: Na 1/1, O 1/1, H 2/2, Cl 1/1.

## Storyboard

### Step 1 · Exactly enough · problem

**Title:** How much alkali neutralises this acid, to the drop?

**Scene:** Left: a conical flask (`glass` conical, base (250, 380)) of colourless acid, labelled "25.0 cm³ of hydrochloric acid". Right: a beaker (`glass` beaker, base (560, 380)) of colourless sodium hydroxide, labelled "sodium hydroxide". An arrow (`segment`, from the beaker towards the flask, y 250) and above it `text` "? cm³" (tone `unknown`, size 34).

**Body:**

You want to make pure table salt from hydrochloric acid and sodium hydroxide. Both are colourless, and both dissolve. Add too little alkali and acid is left; add too much and the salt is spoiled with alkali.

So you need to know <b>exactly</b> how much sodium hydroxide neutralises 25.0 cm³ of this acid, to the nearest drop. How can you measure it?

**Callout (concept):** Two lessons ago you saw that when the base dissolves, you can't add extra and filter it off. Titration is the answer.

**Changes:** `+ flask of acid` · `+ beaker of alkali` · `+ the question`

**Metrics:** added = ? · colour = ? · titre = ?

### Step 2 · Drop by drop · explore

**Title:** Add alkali until the indicator just turns pink

**Scene:** The beaker and arrow go. A burette (`glass` burette, jet tip (250, 290), 24 × 260) full of sodium hydroxide, labelled "burette" and "sodium hydroxide" (`text`, left of it). Under its jet, the flask (`glass` conical, base (250, 410), 130 × 110) standing on a white tile (`rect`, tone `muted`), labelled "25.0 cm³ acid" and "+ phenolphthalein" (`text`, left of it). Right: a `panel` (x 430, y 50, w 340) titled "In the flask": "Alkali added: V cm³", "Acid left: p%", "Colour: …" (highlighted). Below it, `text` "phenolphthalein:" and "colourless in acid, pink in alkali" (size 16, y 235 and 260). From 18 to 19.5 cm³, `text` "pink flashes, then fades as you swirl" (tone `accent`, y 315). A slider runs the alkali in, 0–24 cm³ in steps of 0.5: the burette level falls, the flask fills a little, and the liquid stays colourless until 20.0 cm³, turns pale pink at 20.0 cm³ and deeper pink beyond.

**Body:**

A pipette has put exactly 25.0 cm³ of acid into the flask, with a few drops of <b>phenolphthalein</b> indicator. Drag the slider to run in sodium hydroxide from the <b>burette</b>, a long tube with a tap that measures what comes out.

The flask stays colourless while any acid is left. At 20.0 cm³ the last acid is used up, and the next drop turns it <b>pale pink</b> for good. That is the <b>end point</b>. The volume of alkali needed to reach it is called the <b>titre</b>.

**Callout (concept):** Wear goggles. Fill the burette below eye level using a funnel, and fill the pipette with a pipette filler, never by mouth.

**Changes:** `− beaker and arrow` · `+ burette of sodium hydroxide` · `+ flask on a white tile` · `+ slider: alkali added`

**Metrics:** added = 0 cm³ · colour = colourless · titre = ? (live: added follows the slider; colour = colourless below 20.0 cm³, pale pink at 20.0 cm³, pink above)

**Interaction:** `slider`: alkali added, 0–24 cm³ in steps of 0.5 (starts at 0). The burette level, the flask's level and colour, the panel and the metrics update.

### Step 3 · Too pink? · predict

**Title:** Your first try went bright pink at 21.50 cm³

**Scene:** The slider goes. The burette, nearly 22 cm³ lower, and the flask, bright pink. Right: a `panel` (x 430, y 50, w 340) titled "First try": "Start reading: 0.00 cm³", "End reading: 21.50 cm³", "Alkali added: 21.50 cm³" (highlighted). After the reveal, `text` "rough titration:" and "the end point is a little lower" (tone `result`, y 250 and 275).

**Body:**

On a first try you don't know where the end point is, so you run the alkali in quickly, swirling, and stop when the flask turns pink. It turned <b>bright pink</b> at 21.50 cm³. Is 21.50 cm³ the answer?

After the reveal:

<b>No, the true end point is a little lower.</b> Bright pink means several drops went in after the acid was used up. This first try is a <b>rough titration</b>: it tells you roughly where to slow down.

Next time, run in the alkali quickly to about 1 cm³ below the rough value, then add it <b>drop by drop</b>, swirling after each drop.

**Changes:** `− slider` · `~ the flask is bright pink` · `+ first-try readings` · `~ (after you answer) what the rough value means`

**Metrics:** added = 21.50 cm³ · colour = bright pink · titre = ? (after the reveal: titre = rough, about 21.5 cm³)

**Interaction:** `predict`: "Is 21.50 cm³ the amount of alkali that exactly neutralises the acid?" Choices: (a) "yes: it turned pink at 21.50 cm³" (b) "no: the true amount is a little less" ✔ (c) "no: keep going until it is deep purple". Hint for (a): "Pink appears as soon as there is spare alkali. Bright pink means many spare drops." Hint for (c): "Deeper colour only means even more spare alkali. The acid was used up before the pink appeared."

### Step 4 · Repeat and average · technique

**Title:** Read the burette, then average the careful runs

**Scene:** The burette and flask go. Left: a `table` (x 20, y 60, columns 90, 110, 110, 110) "Run" / "Start (cm³)" / "End (cm³)" / "Titre (cm³)": "rough" / 0.00 / 21.50 / 21.50; "1" / 0.50 / 20.55 / 20.05; "2" / 1.20 / 21.15 / 19.95; "3" / 0.00 / 20.00 / 20.00. Under it, `text` "Mean of runs 1, 2 and 3 = ?" (y 330); after the answer, "= 20.00 cm³" (tone `result`). Right: a close-up of the burette scale (`text` "close-up: end of run 1", y 55): two walls (`segment`s, x 640 and 700, y 80–300), ticks every 0.1 cm³ from 20.0 (y 80) to 21.0 (y 280) with "20.0", "20.5" and "21.0" labels, the liquid below a curved meniscus (`polygon`) whose bottom is at 20.55 (y 190), and a short dashed eye line (`segment`) beside it with the reading "20.55".

**Body:**

A burette's scale reads from 0 at the top, downwards. Read it at <b>eye level</b>, at the bottom of the curved surface, called the <b>meniscus</b>, to the nearest 0.05 cm³. Each titre is the end reading minus the start reading.

Runs 1, 2 and 3 agree to within 0.10 cm³: they are <b>concordant</b>. Find the mean titre of the three careful runs.

**Callout (warn):** Leave the rough run out of the average. It overshot on purpose, so including it would make the answer too big: 20.375 cm³ instead of 20.00 cm³.

**Changes:** `− burette and flask` · `+ table of four runs` · `+ close-up of the burette scale` · `+ the mean, with a ?`

**Metrics:** added = – · colour = pale pink · titre = ? (after the answer: 20.00 cm³)

**Interaction:** `input`: "Mean titre of runs 1, 2 and 3, in cm³?" Answer 20.00 (tolerance 0.01). Hint for 20.375: "Leave out the rough run: use only runs 1, 2 and 3." Hint for 60: "That is the total of the three. Now divide by 3." Other answers: "Add 20.05, 19.95 and 20.00, then divide by 3."

### Step 5 · What the titre says · derive

**Title:** Twice the titre means twice the acid

**Scene:** The table and close-up go. Left: two beakers (`glass` beaker, 200 × 180, base y 330, x 130 and 370), labelled "acid A" and "acid B", each holding 25.0 cm³. Inside A, 10 $\ce{H+}$ (`counter`, r 16, tone `error`) in two rows of five; inside B, 5 $\ce{H+}$ in one row. Above each (`text`, y 120): "needs 10 $\ce{OH-}$". "needs 5 $\ce{OH-}$". Under each (`text`, y 378): "titre 20.0 cm³", "titre 10.0 cm³". Right: a `panel` (x 480, y 150, w 300) titled "Why": "One OH⁻ cancels one H⁺", "Each 2 cm³ of alkali: one OH⁻", "Half the titre: half the acid" (highlighted).

**Body:**

Why does the titre measure the acid? Each $\ce{OH-}$ from the alkali cancels exactly one $\ce{H+}$: $\ce{H+ + OH- -> H2O}$. So the end point comes when you have added one $\ce{OH-}$ for every $\ce{H+}$ in the flask.

In this model each counter stands for a huge number of ions, and every 2 cm³ of alkali holds one counter's worth of $\ce{OH-}$. Acid A has 10 $\ce{H+}$ and needs 20.0 cm³. Acid B, the same volume, needs only 10.0 cm³, so it holds <b>half as much acid</b>.

**Callout (tip):** This works only if you use the same alkali and the same volume of acid each time. A later lesson turns a titre into a concentration in mol/dm³.

**Changes:** `− table and close-up` · `+ two acids as ions` · `+ why the titre counts the acid`

**Metrics:** added = – · colour = pale pink · titre = 20.0 cm³ (acid A)

### Step 6 · Who titrates? · insight

**Title:** Titration in dairies, factories and labs

**Scene:** The beakers go. A `table` (x 40, y 50, columns 300, 420, row height 52): "Where" / "What the titration finds": "a dairy" / "how sour the milk is turning"; "a vinegar factory" / "how much acid is in each batch"; "a medicine company" / "how much base is in an antacid tablet"; "a school lab" / "exact amounts to make a pure salt". Below: $\ce{NaOH + HCl -> NaCl + H2O}$ (`text`, size 24, y 380).

**Body:**

To make pure salt, repeat the titration with exactly 25.0 cm³ of acid and 20.00 cm³ of alkali but <b>no indicator</b>. Then crystallise the solution, as you did with copper sulfate. There is no acid or alkali left over to spoil it.

Dairies titrate milk with sodium hydroxide and phenolphthalein: fresh milk needs only a little alkali, and souring milk needs more. Factories check vinegar and medicines the same way.

**Callout (concept):** Leave the indicator out when you make the salt: otherwise it would end up in your crystals.

**Changes:** `− the two acids` · `+ table of uses` · `+ the equation for making salt`

**Metrics:** added = 20.00 cm³ · colour = none (no indicator) · titre = 20.00 cm³

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The burette and the pale pink flask on the white tile from step 2 at 20.0 cm³ (same ids). Right: `text` lines "pipette: exactly 25.0 cm³", "burette: alkali, drop by drop", "end point: first pale pink", "titre = end − start", "average concordant runs".

**Body:**

- A <b>titration</b> finds exactly how much alkali neutralises a measured volume of acid.
- The <b>end point</b> is the first permanent colour change of the indicator: pale pink with phenolphthalein.
- The <b>titre</b> is the end reading minus the start reading. Read the meniscus at eye level.
- Do a rough run first, then careful runs drop by drop near the end point. Average the <b>concordant</b> runs only.
- Same alkali, same volume of acid: twice the titre means twice the acid.

**Callout (next):** Next: how do you tell which salt is in a jar? Tests for gases and ions.

**Changes:** `− table` · `+ the burette and flask at the end point` · `+ the rules`

**Metrics:** added = 20.00 cm³ · colour = pale pink · titre = 20.00 cm³

## Recap

- Titration: measure acid with a pipette, add alkali from a burette with an indicator.
- End point: the first permanent colour change; titre = end reading − start reading.
- Rough run first, then careful drop-by-drop runs; average concordant titres (within 0.10 cm³).
- Each $\ce{OH-}$ cancels one $\ce{H+}$, so the titre measures how much acid there is.
- Repeat with the same volumes and no indicator to make a pure salt.

## Practice

1. A burette reads 0.50 cm³ at the start and 23.70 cm³ at the end point. What is the titre? — **Answer:** 23.20 cm³ — _Why:_ titre = end − start = 23.70 − 0.50 = 23.20 cm³.
2. A student's titres are 25.00 (rough), 24.10, 24.20 and 24.15 cm³. What is the mean titre? — **Answer:** 24.15 cm³ — _Why:_ leave out the rough run; (24.10 + 24.20 + 24.15) ÷ 3 = 72.45 ÷ 3 = 24.15 cm³.
3. Why is the flask stood on a white tile? — **Answer:** so you can see the first faint colour change — _Why:_ against white, a pale pink is easy to spot.
4. Why do you add the alkali drop by drop near the end point? — **Answer:** so you don't overshoot — _Why:_ one drop past the end point turns the indicator; adding quickly would add several spare drops.
5. 25.0 cm³ of one brand of vinegar needs 15.0 cm³ of sodium hydroxide. 25.0 cm³ of another brand needs 22.5 cm³ of the same alkali. How many times as much acid does the second brand hold? — **Answer:** 1.5 times — _Why:_ the same alkali and the same volume of vinegar, so the titres compare the acid: 22.5 ÷ 15.0 = 1.5.

## Visuals needed

- `glass`: a burette whose `fill` falls as alkali runs out; a conical flask whose colour changes (colourless, pale pink, pink); beakers for the two acids.
- White tile (new): a thin `rect`, tone `muted`.
- Burette close-up (new): two `segment` walls, tick `segment`s every 0.1 cm³ with `text` numbers, a curved `polygon` meniscus and a dashed eye line.
- `counter`: $\ce{H+}$ ions (tone `error`) in the two acids.
- `table`: titration results, uses; `panel`: flask readings, first-try readings, why the titre counts the acid.

## Next up

`tests-for-ions`: simple tests with flames, sodium hydroxide, silver nitrate and barium chloride name the ions in a salt.
