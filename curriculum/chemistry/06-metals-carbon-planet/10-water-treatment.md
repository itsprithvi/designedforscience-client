---
id: water-treatment
module: 06-metals-carbon-planet
title: 'From river to tap: cleaning water'
summary: River water is brown and full of germs, yet tap water is clear and safe. Follow it through four stages, and find out why clear water isn't always clean.
level: beginner
minutes: 8
requires: [separating-mixtures, tests-for-ions]
curricula: [CBSE 6, CBSE 8, ICSE 9, TN 8, IGCSE]
---

# From river to tap: cleaning water

## Why this matters

Many Indian cities take their water from rivers that are brown with mud and carry germs. Yet the water that reaches the tap is clear and safe to drink. A treatment works does it in four stages, each removing something smaller than the last. And it has to test the water, because water that looks clean can still make you ill.

## Goals

1. Explain why clear water is not always safe: dissolved substances and germs are invisible (ticks at step 2)
2. Describe the four stages of water treatment: screening, settling with alum, sand filtering and chlorine (ticks at step 3)
3. Use sizes to explain why each stage is needed, and why filtering can't remove dissolved salt (ticks at step 4)
4. Test water for chloride ions with silver nitrate (ticks at step 6)

## Misconceptions this lesson fixes

- **Clear water is clean water** → dissolved substances and germs can't be seen (step 2).
- **A good filter removes everything** → a filter stops only pieces bigger than its gaps; dissolved salt passes straight through (step 4).
- **Chlorine in tap water is dangerous** → about 1 mg per litre kills germs and is safe to drink (step 5).
- **Drinking water is pure water** → safe tap water still holds harmless dissolved minerals, such as a little chloride (step 6).

## Metrics (HUD)

| key   | label              | meaning                             |
| ----- | ------------------ | ----------------------------------- |
| stage | Stage              | where the water is in the treatment |
| left  | Still in the water | what has not been removed yet       |
| safe  | Safe to drink?     | whether the water is safe yet       |

Checked values (python3): gaps between sand grains in a filter bed about 0.1 mm; a single clay particle about 0.002 mm → 0.1 ÷ 0.002 = 50 times smaller; a bacterium about 0.001 mm → 100 times smaller; alum clumps (flocs) about 1 mm; a dissolved ion under 0.000001 mm. Chlorine dose about 1 mg per litre: 1 L of water has a mass of 1 kg = 1,000,000 mg, so 1 mg/L = 1 part per million. Practice: 200 L × 1 mg/L = 200 mg. About 2.5 % of the Earth's water is fresh (97.5 % salt water); on a 600-unit bar, 2.5 % is 15 units. Sea water holds about 35 g of dissolved salts per kilogram (3.5 %). Silver chloride test: $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$: Ag 1, Cl 1, charge +1 − 1 = 0 on each side. Pure water boils at 100 °C and freezes at 0 °C at normal air pressure.

## Storyboard

### Step 1 · River to tap · problem

**Title:** How does muddy river water become safe tap water?

**Scene:** Left: a beaker (`glass` beaker, x 200, base y 330) of brown, muddy water with mud at the bottom, labelled "river water". Right: a beaker (x 600) of clear water, labelled "tap water". Between them an arrow (`segment`) with `text` "?" (tone unknown) above it. Bottom: `text` "brown, full of germs → clear and safe. How?" (tone unknown).

**Body:**

Many cities take their water from a river. Delhi, for example, draws much of its water from the Yamuna: brown with mud and carrying germs from sewage.

Yet the water from the tap is clear and safe to drink. What happens in between? And how does anyone know the water is safe?

**Callout (concept):** Water that is safe to drink is called potable water. It isn't pure water: it still holds some harmless dissolved minerals.

**Changes:** `+ a beaker of river water and a beaker of tap water` · `+ the question`

**Metrics:** stage = ? · left = ? · safe = ?

### Step 2 · Clear means clean? · predict

**Title:** Is clear water safe to drink?

**Scene:** The two beakers go. Left: one beaker of perfectly clear water (`glass` beaker, x 200, base y 330), labelled "clear well water"; `text` "?" (tone unknown) above it. After the reveal: a zoomed-in view on the right (`rect` x 430, y 80, w 320, h 240) packed with water particles (`circle`s, tone blue), with six small dissolved particles (tone accent) and two larger germs (tone teal) among them; a dashed `segment` from the beaker to the box. Key below: "orange: dissolved particles", "green: germs" (`text`).

**Body:**

This water from a well looks perfectly clear. Is it safe to drink?

After the reveal:

You can't tell by looking. Clear water can hold <b>dissolved</b> substances, such as salts or arsenic, spread out as single particles far too small to see. It can also carry <b>germs</b>, bacteria and viruses, that are invisible without a microscope.

Diseases such as cholera and typhoid spread through water that looks clean. Safe water has to be treated and tested.

**Changes:** `− the river and tap beakers` · `+ a beaker of clear well water` · `~ (after you answer) a zoomed-in view of what is in it`

**Metrics:** stage = well water · left = ? · safe = ? (after the reveal: left = maybe dissolved particles and germs · safe = can't tell by looking)

**Interaction:** `predict`: "This well water looks perfectly clear. Is it safe to drink?" Choices: (a) "Yes: clear water is clean water" (b) "Not for sure: it can hold dissolved substances and germs too small to see" ✔ (c) "Yes, as long as it is cold" (d) "No: all well water is poisonous". Hint for (a): "Salt dissolves without a trace, and germs are microscopic. Looking can't find either." Hint for (c): "Cold water can carry cholera germs just as well as warm water." Hint for (d): "Much well water is safe. The point is that you can't tell by looking: it needs testing."

### Step 3 · The treatment works · explore

**Title:** Four stages from river to tap

**Scene:** The well water and zoom go. Top: four stage boxes in a row (`rect`s 160 × 70 at x 40, 230, 420, 610, y 60) with arrows between them: "1 screens", "2 settling", "3 sand filter", "4 chlorine". The current stage is coloured (tone result); finished stages fade (tone muted). Below left: a beaker (`glass` beaker, x 200, base y 390) showing the water after the chosen stage: brown and muddy at the start, lighter after settling, clear after filtering. Right: a `panel` (x 360, y 220, w 400): the stage, what it does, what is still in the water. A slider moves the water through the stages, 0 (river) to 4 (starts at 0).

- **0 River:** "River water", "Still in it: rubbish, mud, germs", "Drag to start treating it".
- **1 Screens:** "Metal bars and screens", "catch sticks, leaves and plastic", "Still in it: mud, fine bits, germs".
- **2 Settling:** "Alum makes tiny clay bits clump", "the clumps sink to the bottom", "Still in it: fine bits, germs".
- **3 Sand filter:** "Water trickles through sand and gravel", "the fine bits are left behind", "Still in it: some germs, dissolved salts".
- **4 Chlorine:** "A tiny amount of chlorine is added", "it kills the germs", "Safe to drink, once tested".

**Body:**

Drag the slider to send river water through a treatment works, one stage at a time.

Each stage removes something <b>smaller</b> than the stage before: first big rubbish, then mud, then fine bits, and last of all the germs.

**Callout (tip):** Alum is the fitkari some families stir into a bucket of muddy water: the mud clumps and sinks, and the clear water is poured off the top.

**Changes:** `− the well water and zoom` · `+ four stage boxes` · `+ a sample beaker and a panel` · `+ slider: stage`

**Metrics:** stage = river · left = rubbish, mud, germs · safe = no (live: 1 screens → mud, fine bits, germs; 2 settling → fine bits, germs; 3 sand filter → some germs, dissolved salts; 4 chlorine → harmless minerals · safe = yes, once tested)

**Interaction:** `slider`: stage, 0–4 (starts at 0). The boxes, the beaker, the panel and the metrics update.

### Step 4 · Why every stage? · derive

**Title:** A filter only stops what is bigger than its gaps

**Scene:** The stages, beaker and panel go. A `table` (x 40, y 70): thing · size · stopped by sand? Rows: clump of mud (after alum) · about 1 mm · yes; single clay particle · 0.002 mm · no: 50 × smaller than the gaps; bacterium · 0.001 mm · no: 100 × smaller; dissolved salt particle · under 0.000001 mm · no: it is dissolved. Above the table: `text` "gaps between sand grains: about 0.1 mm". Bottom: `text` "so: clump the mud first, kill the germs with chlorine" (tone result).

**Body:**

A filter works like a sieve: it stops only pieces <b>bigger than its gaps</b>. The gaps between sand grains are about 0.1 mm.

A single clay particle is about 0.002 mm: 0.1 ÷ 0.002 = 50 times smaller than the gaps, so it would slip through. That is why alum first clumps the clay into bits about 1 mm across. A bacterium is about 0.001 mm, 100 times smaller than the gaps, so chlorine is needed to kill germs.

**Callout (warn):** Filtering does not remove anything dissolved. Salt, and dissolved poisons such as arsenic, pass straight through the sand. Removing them needs distillation or reverse osmosis (RO).

**Changes:** `− stages, beaker and panel` · `+ table of sizes against the gaps in sand`

**Metrics:** stage = sand filter · left = anything smaller than 0.1 mm · safe = not yet

### Step 5 · A pinch of chlorine · insight

**Title:** 1 part per million keeps water safe

**Scene:** The table goes. Left: a 1-litre jug (`glass` beaker, x 170, base y 340, w 150, h 200, clear water), labelled "1 litre = 1,000,000 mg". Middle: a chlorine molecule (`molecule` preset "chlorine", ball mode, x 400, y 190) with `text` "about 1 mg of chlorine" and "= 1 part per million" (tone result). Right: a germ (`circle`, tone teal, x 640, y 190) crossed out by two `segment`s (tone error), labelled "germs killed".

**Body:**

The last stage kills germs. A tiny amount of chlorine is added: about <b>1 milligram in every litre</b>, which is 1 part per million, because a litre of water has a mass of 1,000,000 mg. Some stays dissolved in the pipes, keeping the water safe all the way to your tap.

Chlorine gas is poisonous, so the works handles it in sealed equipment. At 1 part per million in water it is safe to drink, though you may notice a faint swimming-pool smell.

**Callout (tip):** At home, boiling water hard for at least a minute also kills germs; so do chlorine tablets and UV filters. None of these removes dissolved salts.

**Changes:** `− the table` · `+ a litre of water, a chlorine molecule and a crossed-out germ`

**Metrics:** stage = chlorine · left = harmless minerals · safe = yes, once tested

### Step 6 · Test the water · explore

**Title:** Is there anything dissolved in it?

**Scene:** Everything goes. Left: a test tube (`glass` tube, x 200, base y 360, w 50, h 200) of the chosen water after adding dilute nitric acid and silver nitrate solution; its label names the sample. Right: `text` the result (tone result), the ionic equation $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$ and what it means. A `toggle` switches between:

- **Distilled water:** stays clear; "no change: nothing dissolved".
- **Tap water:** slightly cloudy (thin white layer); "slightly cloudy: a little chloride".
- **Sea water:** thick white solid; "thick white solid: lots of chloride (salt)".

**Body:**

Treatment works test samples many times a day. One test looks for chloride ions: add a few drops of dilute nitric acid, then silver nitrate solution. Chloride ions make a <b>white solid</b>, silver chloride. Switch between the samples.

Distilled water stays clear: nothing is dissolved. Tap water goes slightly cloudy: a little chloride from minerals in the ground, which is harmless. Sea water turns thick white: it is full of salt, far too much to drink.

Silver nitrate stains skin and nitric acid is corrosive: goggles, gloves and a few drops only.

**Callout (insight):** A test for pure water: it boils at exactly 100 °C and freezes at 0 °C at normal air pressure. Anything dissolved in it raises the boiling point.

**Changes:** `− the jug, chlorine and germ` · `+ a test tube with silver nitrate` · `+ switch: distilled, tap, sea water`

**Metrics:** stage = testing · left = nothing · safe = yes (tap: a little chloride · yes; sea: lots of salt · no: too salty)

**Interaction:** `toggle`: "Distilled water", "Tap water", "Sea water". The tube, the result text and the metrics update.

### Step 7 · Salt water everywhere · insight

**Title:** Only a little of Earth's water is fresh

**Scene:** The tube goes. A long bar (`rect` x 100–700, y 160–210, tone blue) for all the Earth's water, with a thin end piece (15 units, x 685–700, tone teal) for fresh water. Labels: "salt water: 97.5 %" above the bar, "fresh water: 2.5 %" below its end. Below: `text` "1 kg of sea water: about 35 g of dissolved salts", "→ removed by reverse osmosis or distillation" (tone result).

**Body:**

Only about <b>2.5 %</b> of the Earth's water is fresh, and most of that is frozen in ice or deep underground. The rest is salt water in the seas.

Sea water holds about 35 g of dissolved salts in every kilogram. A sand filter can't touch them. So cities such as Chennai run desalination plants that use <b>reverse osmosis</b>: water is pushed through a membrane with holes so tiny that the salt particles are left behind.

**Callout (concept):** Distillation removes salt too: boil the water and condense the steam. It works well but uses a lot of energy, so saving fresh water matters.

**Changes:** `− the test tube` · `+ a bar of all the Earth's water` · `+ the salt in sea water`

**Metrics:** stage = desalination · left = salt removed · safe = yes, once tested

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bar goes. The four stage boxes from step 3 return (same ids), all finished, with "what each removes" under them (`text`): "rubbish", "mud (alum)", "fine bits", "germs". Bottom: `text` "clear is not the same as safe: treat, then test" (tone result).

**Body:**

- Clear water can still hold <b>dissolved substances</b> and <b>germs</b>: you can't tell it is safe by looking.
- A treatment works uses <b>screens</b> (rubbish), <b>settling with alum</b> (mud), a <b>sand filter</b> (fine bits) and <b>chlorine</b> (germs).
- A filter only stops pieces bigger than its gaps; dissolved salt passes through.
- About 1 mg of chlorine per litre (1 ppm) kills germs safely.
- Chloride ions give a white solid with acidified silver nitrate; pure water boils at 100 °C.
- Salt is removed from sea water by distillation or reverse osmosis.

**Callout (next):** Next module: the mole. You will learn to count atoms by weighing them, so you can work out exactly how much of each substance a reaction needs.

**Changes:** `− the bar` · `+ the four stages and what each removes`

**Metrics:** stage = all four · left = harmless minerals · safe = yes, once tested

## Recap

- Clear water is not always safe: dissolved substances and germs are invisible.
- Treatment: screens remove rubbish; alum clumps mud so it settles; sand filters catch fine bits; chlorine kills germs.
- A filter stops only what is bigger than its gaps; dissolved substances pass through.
- Chlorine at about 1 mg per litre (1 ppm) keeps water free of germs.
- Test for chloride: dilute nitric acid and silver nitrate give a white solid, $\ce{Ag+ + Cl- -> AgCl}$.
- Distillation or reverse osmosis can turn sea water into fresh water.

## Practice

1. Why is alum added to muddy water at a treatment works? — **Answer:** it makes tiny clay particles clump together, so they sink and can be removed — _Why:_ single clay particles are about 0.002 mm, too small for the sand filter to catch.
2. Why is chlorine needed after the sand filter? — **Answer:** to kill germs that pass through the filter — _Why:_ bacteria are about 0.001 mm, 100 times smaller than the gaps between sand grains.
3. Can a sand filter turn sea water into drinking water? — **Answer:** no — _Why:_ the salt is dissolved, so it passes through; it needs distillation or reverse osmosis.
4. A water sample gives a white solid with dilute nitric acid and silver nitrate. Which ion is in the water? — **Answer:** chloride, $\ce{Cl-}$ — _Why:_ $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$; silver chloride is the white solid.
5. A village tank holds 200 litres of water. How much chlorine is needed to give 1 mg per litre? — **Answer:** 200 mg — _Why:_ 200 L × 1 mg/L = 200 mg, which is only 0.2 g.

## Visuals needed

- `glass` (beaker, tube): river, tap and well water; the sample after each stage; the silver nitrate test with a white solid (`solid`, white).
- `circle`s in a `rect`: a zoomed-in view of clear water with dissolved particles and germs.
- `rect`, `segment`, `text`: four stage boxes with arrows; the bar of the Earth's water.
- `panel`: what each stage does.
- `table`: sizes against the gaps in sand.
- `molecule` (chlorine preset, ball mode), `circle`, `segment`: a chlorine molecule and a crossed-out germ.

## Next up

`counting-by-weighing`: the next module starts counting atoms by weighing them, the key to working out exactly how much of each substance a reaction needs.
