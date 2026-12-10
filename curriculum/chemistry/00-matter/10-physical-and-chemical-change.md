---
id: physical-and-chemical-change
module: 00-matter
title: Physical and chemical changes
summary: A burning candle melts, turns to vapour and burns, all at once. Only one of those makes a new substance. Learn the one test that always tells them apart.
level: beginner
minutes: 8
requires: [changes-of-state, pure-substances-and-mixtures]
curricula: [CBSE 7, ICSE 7, TN 7, IGCSE]
---

# Physical and chemical changes

## Why this matters

Watch a candle: wax melts into a pool, climbs the wick, and disappears in the flame. Some of those changes can be undone and one can’t. Sorting changes into physical and chemical is how chemists decide whether anything new has been made, and the test is not “can I undo it?”.

## Goals

1. Define physical and chemical changes by what happens to the particles (ticks at step 2)
2. Explain why a change that is hard to undo can still be physical (ticks at step 3)
3. Use new properties as proof that a new substance was made (ticks at step 4)
4. Sort everyday changes into physical and chemical (ticks at step 5)
5. Find both kinds of change in a burning candle (ticks at step 6)

## Misconceptions this lesson fixes

- **If you can’t undo it, it must be chemical** → a smashed bottle can’t be put back together, but every piece is still glass (step 3).
- **Melting wax and burning wax are the same thing** → melted wax sets back into wax; burnt wax has become carbon dioxide and water (steps 2 and 6).
- **A change is chemical whenever it looks dramatic** → only a new substance with new properties makes it chemical (step 4).

## Metrics (HUD)

| key    | label          | meaning                                    |
| ------ | -------------- | ------------------------------------------ |
| newSub | New substance? | did the change make a new substance?       |
| kind   | Kind of change | physical or chemical                       |
| undo   | Easy to undo?  | can you easily get the starting stuff back |

Checked (python3): $\ce{2Mg + O2 -> 2MgO}$: left 2 Mg, 2 O; right 2 × (1 Mg + 1 O) = 2 Mg, 2 O. Candle wax is a mixture of long chains of carbon and hydrogen atoms; burning it in plenty of air gives carbon dioxide and water. Tap step: 3 of 6 changes are chemical (frying an egg, burning paper, a banana ripening).

## Storyboard

### Step 1 · A candle · problem

**Title:** Which parts of a burning candle make something new?

**Scene:** Left: a lit candle (`burner`, candle, base (230, 400), drawn 2.2 times bigger, big flame). Three labels on the right (`text`, x 330, left-aligned), each with an arrow (`segment`) to its part of the candle: "1. solid wax melts" (to the top of the candle), "2. liquid wax turns to vapour" (to the wick), "3. wax vapour burns" (to the flame). Bottom: `text` "Which of these make a new substance?" and a "?" (tone `unknown`) at (700, 250).

**Body:**

Light a candle and watch closely. The top of the candle melts into a little pool. The liquid wax creeps up the wick and turns into a gas, wax vapour. The vapour burns in the flame, and slowly the candle gets shorter.

Three changes are happening at once. <b>Which of them make a new substance?</b>

**Callout (concept):** In the first lesson of this module you saw that melting moves particles and burning makes new ones. Now you will learn to tell the two apart for any change.

**Changes:** `+ a burning candle` · `+ three changes, labelled`

**Metrics:** newSub = ? · kind = ? · undo = ?

### Step 2 · Same or new · explore

**Title:** Same particles, or new ones?

**Scene:** The candle goes. A toggle switches "Melting wax" / "Burning wax". Top: `text` with the verdict.

- **Melting wax:** left, a `particleBox` (x 60–320, y 110–330) of yellow wax particles (tone `given`) in a solid block; an arrow (`segment`, x 350–450, y 220) labelled "heat"; right, the same box (x 480–740) with the particles jumbled as a liquid. Captions "solid wax" and "liquid wax". Verdict: "Same wax particles, only moved: a physical change" (tone `blue`).
- **Burning wax:** left, one wax particle (a skeletal `molecule`, a zigzag chain) and two oxygen particles (`molecule`, ball); the arrow labelled "burns"; right, two carbon dioxide and two water particles (`molecule`, ball). Captions "wax + oxygen" and "carbon dioxide + water". Verdict: "New particles: a chemical change" (tone `error`).

**Body:**

Switch between the two. When wax melts, the <b>same wax particles</b> only move out of their fixed places. No new substance is made: this is a <b>physical change</b>. Cool it, and you have solid wax again.

When wax burns, its atoms <b>swap partners</b> with oxygen from the air and build new particles: carbon dioxide and water. A change that makes a new substance is a <b>chemical change</b>, also called a chemical reaction.

**Callout (insight):** Wax particles are long chains of carbon and hydrogen atoms. Drawn here, the chain is shortened and its hydrogen atoms are left out.

**Changes:** `− the candle` · `+ wax as particles, before and after` · `+ switch: melting or burning`

**Metrics:** newSub = no (burning: yes) · kind = physical (burning: chemical) · undo = yes (burning: no)

**Interaction:** `toggle`: "Melting wax" / "Burning wax". The pictures, captions, verdict and all three metrics change.

### Step 3 · Smashed · predict

**Title:** A smashed bottle can’t be fixed. Is it chemical?

**Scene:** The particles go. Left: a glass bottle (`polygon`, tone `teal`) at x 150–250. An arrow (`segment`, x 300–420, y 260) labelled "dropped". Right: seven glass pieces (`polygon`s, tone `teal`) scattered on the floor around (580, 340), with a "?" (tone `unknown`) above them. After the reveal: the "?" goes and `text` "every piece is still glass" (tone `result`) appears above the pieces, with "a physical change" under it.

**Body:**

A glass bottle slips and smashes into pieces. Nobody can put it back together the way it was. What kind of change is that?

After the reveal:

It is a <b>physical change</b>. Each piece is still glass: just as hard, just as clear, made of exactly the same particles. Nothing new was made; the glass was only broken up.

Cutting vegetables, tearing paper and grinding spices into powder are physical changes for the same reason.

**Callout (warn):** “Can I undo it?” is only a clue, not the test. Some physical changes are hard to undo, like smashing a bottle. The real test is always: was a new substance made?

**Changes:** `− the particles` · `+ a bottle and its broken pieces` · `~ (after you answer) still glass`

**Metrics:** newSub = ? · kind = ? · undo = no (after the reveal: newSub = no · kind = physical)

**Interaction:** `predict`: "Smashing a glass bottle is…" Choices: (a) "a chemical change, because it can’t be undone" (b) "a physical change, because the pieces are still glass" ✔ (c) "a chemical change, because the bottle is destroyed" (d) "not a change at all". Hint for (a): "Look at the pieces: are they a new substance, or the same glass in smaller bits?" Hint for (c): "The bottle’s shape is gone, but is its substance? Each piece is still glass." Hint for (d): "Its shape changed a lot. The question is whether the substance changed."

### Step 4 · Proof · prove

**Title:** New properties prove a new substance

**Scene:** The bottle and pieces go. Top: a strip of magnesium ribbon (`rect`, grey, x 120–270, y 150) labelled "magnesium ribbon"; an arrow (`segment`, x 290–390) labelled "burns"; a heap of white powder (`polygon`) at x 430–510, labelled "white ash". Under them the equation $\ce{2Mg + O2 -> 2MgO}$ (`text`, (400, 250)). Bottom: a `table` (x 125, y 290; columns 150, 200, 200): header "", "magnesium", "white ash"; rows "looks" / "shiny grey metal" / "white powder", "bend it" / "it bends" / "it crumbles", "electricity" / "carries it" / "doesn’t".

**Body:**

A teacher holds a strip of magnesium ribbon in tongs and lights it. It burns with a dazzling white light and leaves a <b>white powder</b>.

Compare them. The metal is shiny, bends and carries electricity. The powder is white, crumbles and doesn’t carry electricity. <b>New properties mean a new substance</b>: magnesium has joined with oxygen from the air to make magnesium oxide. Count the atoms: 2 magnesium and 2 oxygen on each side of the arrow.

**Callout (tip):** Never look straight at burning magnesium: the light is bright enough to hurt your eyes. It is a demonstration for a teacher, with tongs and a heatproof mat.

**Changes:** `− bottle and pieces` · `+ magnesium burning to white ash` · `+ the equation` · `+ property table`

**Metrics:** newSub = yes · kind = chemical · undo = no

### Step 5 · Sort them · explore

**Title:** Which changes are chemical?

**Scene:** The magnesium, equation and table go. Six `card`s (210 × 64) in two rows (centres x 160, 400, 640; y 150 and 270): "melting ghee", "frying an egg", "crumpling paper", "burning paper", "a banana ripening", "making ice lollies". Top: `text` "Tap every chemical change". Tapped cards are highlighted. After the reveal: the three chemical changes turn green (tone `result`) and `text` at the bottom reads "Chemical: a new substance with new properties".

**Body:**

Tap every <b>chemical change</b>. For each one, ask: is there a new substance, with new properties, at the end?

After the reveal:

A fried egg turns white and firm, with a new taste. Burnt paper becomes ash and smoke. A ripe banana is sweet and soft because its starch has become sugars. Melted ghee, crumpled paper and ice lollies are the same substances in a new shape or state.

**Changes:** `− magnesium, equation and table` · `+ six everyday changes` · `~ cards light up as you tap them`

**Metrics:** newSub = ? · kind = ? · undo = ? (after the reveal: newSub = egg, paper, banana · kind = chemical · undo = no)

**Interaction:** `tap` (many): the six cards; answer: "frying an egg", "burning paper", "a banana ripening". Hint for "melting ghee": "Let it cool and it sets back into ghee: the same substance." Hint for "crumpling paper": "Crumpled paper is still paper. Only its shape changed." Hint for "making ice lollies": "Freezing only fixes the particles in place. A lolly melts back into the same juice."

### Step 6 · Back to the candle · insight

**Title:** A candle: two physical changes, one chemical

**Scene:** The cards go. The candle from step 1 returns. The three labels come back, each now with a tag after it: "1. solid wax melts: physical" (tone `blue`), "2. liquid wax turns to vapour: physical" (tone `blue`), "3. wax vapour burns: chemical" (tone `error`). Bottom: `text` "Only burning makes new substances: carbon dioxide and water".

**Body:**

Now you can answer the candle question. Melting is a change of state, and so is liquid wax turning to vapour: <b>physical changes</b>. The wax particles are the same, only moved.

Burning is the <b>chemical change</b>: wax vapour and oxygen become carbon dioxide and water vapour, invisible gases that drift away. That is why the candle gets shorter.

**Callout (tip):** Hold a cold, dry glass a safe distance above a candle flame and it mists up: some of the water made by the burning wax condenses on it.

**Changes:** `− the cards` · `+ the candle again` · `~ each change is tagged physical or chemical`

**Metrics:** newSub = burning only · kind = both · undo = melting: yes; burning: no

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The candle goes. Two `card`s side by side (x 220 and 580, y 110, 280 × 60): "Physical change" (tone `blue`) and "Chemical change" (tone `error`), each with three lines of `text` under it: "same particles, moved" / "no new substance" / "melting, dissolving, smashing"; and "atoms swap partners" / "a new substance" / "burning, cooking, rusting". Bottom: $\ce{2Mg + O2 -> 2MgO}$.

**Body:**

- A <b>physical change</b> makes no new substance: the same particles are only moved, as in melting, dissolving, boiling or breaking.
- A <b>chemical change</b> (a chemical reaction) makes a new substance: atoms swap partners to build new particles.
- New properties, such as a new colour, feel or behaviour, prove that a new substance was made.
- “Can I undo it?” is a clue, not the test: a smashed bottle is still glass.

**Callout (next):** Next module: the substances that can’t be broken down into anything simpler, the elements.

**Changes:** `− the candle` · `+ physical and chemical changes side by side`

**Metrics:** newSub = chemical only · kind = physical or chemical · undo = a clue, not the test

## Recap

- Physical change: no new substance; the same particles are moved.
- Chemical change: a new substance; atoms swap partners.
- New properties prove a new substance.
- Being hard to undo doesn’t make a change chemical.
- A candle shows both: melting and vaporising are physical, burning is chemical.

## Practice

1. Is dissolving sugar in tea a physical or chemical change? — **Answer:** physical — _Why:_ the sugar particles only spread out between the water particles; evaporate the water and the sugar is left.
2. Bread turns brown and crisp in a toaster. Physical or chemical? — **Answer:** chemical — _Why:_ toast has a new colour, taste and smell: new substances have been made.
3. Grinding pepper into powder can’t be undone. Is it a chemical change? — **Answer:** no, it is physical — _Why:_ the powder is still pepper, only in smaller pieces; no new substance was made.
4. When magnesium burns, $\ce{2Mg + O2 -> 2MgO}$. How many oxygen atoms are on each side? — **Answer:** 2 — _Why:_ $\ce{O2}$ has 2 oxygen atoms; 2 $\ce{MgO}$ has 2 × 1 = 2.
5. An iron nail left in rain gets a brown, flaky coating that crumbles off. Is rusting physical or chemical? Give one piece of evidence. — **Answer:** chemical — _Why:_ the rust is a new substance with new properties: it is brown, flaky and crumbly, while iron is grey, hard and strong.

## Visuals needed

- `burner`: a candle, scaled up 2.2 times, with arrows and labels for its three changes.
- `particleBox`: solid and liquid wax (tone `given`).
- `molecule`: a skeletal zigzag chain for wax, oxygen, carbon dioxide and water in ball mode.
- `polygon`: a glass bottle and its pieces; a heap of white ash; `rect` magnesium ribbon.
- `table`: properties of magnesium and its ash; `card`: changes to tap and the recap headings.

## Next up

`elements-and-symbols`: with mixtures, pure substances and chemical changes in hand, meet the substances no chemical change can split: the elements.
