---
id: pure-substances-and-mixtures
module: 00-matter
title: Pure substances and mixtures
summary: The bottle says “100% pure mineral water”, but a chemist says it isn’t pure at all. Zoom in on the particles to see who is right.
level: beginner
minutes: 8
requires: [solids-liquids-gases]
curricula: [CBSE 9, ICSE 7, TN 7, IGCSE]
---

# Pure substances and mixtures

## Why this matters

Shops sell “100% pure” mineral water, ghee and honey. Yet a chemist would call every one of them a mixture. The word “pure” means something exact in chemistry, and once you can see it in the particles, you can test any liquid for it with a glass slide or a thermometer.

## Goals

1. Tell a pure substance from a mixture by the kinds of particle in it (ticks at step 2)
2. Test a liquid for dissolved substances by drying a drop (ticks at step 3)
3. Explain why a pure substance boils at one fixed temperature and a mixture doesn’t (ticks at step 4)
4. Sort everyday stuff into pure substances and mixtures (ticks at step 5)
5. Tell mixtures that are the same all through from mixtures that are not (ticks at step 6)

## Misconceptions this lesson fixes

- **Clear, clean-looking water is pure** → mineral water looks exactly like distilled water but leaves a white ring when a drop dries (steps 2 and 3).
- **“Pure” means natural, or nothing added** → honey straight from the hive is a mixture of several sugars and water (step 7).
- **Every liquid boils at one fixed temperature** → salt water starts boiling above 100 °C and keeps getting hotter as it boils (step 4).

## Metrics (HUD)

| key     | label             | meaning                              |
| ------- | ----------------- | ------------------------------------ |
| kinds   | Kinds of particle | how many different kinds of particle |
| verdict | Pure or mixture?  | what a chemist calls it              |
| test    | Purity test       | how you can check for purity         |

Checked values (python3): honey, roughly by mass: fructose 38% + glucose 31% + water 17% + other sugars and more 14% = 100%. Air in the particle picture: 24 grey + 6 red out of 30 = 80% : 20%, close to the real 78% nitrogen and 21% oxygen (plus about 1% argon and others). Boiling salt water (10 g of salt in 100 g of water), using the boiling-point rise $2 \times 0.512 \times \frac{10 \div 58.5}{0.100} = 1.75$ °C: starts at about 101.75 ≈ 102 °C; when half the water has boiled off the salt is twice as crowded, so the rise doubles to 3.5 °C, about 103.5 °C. Pure water boils at 100 °C at sea level (1 atm); ethanol boils at 78 °C (practice 3).

## Storyboard

### Step 1 · Pure? · problem

**Title:** Which of these is pure?

**Scene:** Three `glass` beakers in a row (bases at (130, 330), (320, 330), (510, 330); 110 × 130), each about 70% full: clear blue water labelled "mineral water", clear blue water labelled "distilled water", and white milk labelled "fresh milk". Above the first and last, a `card` like a shop label: "“100% pure”" and "“pure cow’s milk”". Right: a big "?" (tone `unknown`) at (690, 250). Bottom: `text` "Which one would a chemist call pure?"

**Body:**

A bottle of mineral water says “100% pure”. A milk packet says “pure cow’s milk”. A third glass holds <b>distilled water</b>: water that has been boiled into steam and cooled back into a liquid.

All three look clean. Which of them would a chemist call <b>pure</b>?

**Callout (concept):** In this lesson “pure” has an exact meaning. By the end you will be able to test for it.

**Changes:** `+ mineral water, distilled water and milk` · `+ two shop labels` · `+ the question`

**Metrics:** kinds = ? · verdict = ? · test = ?

### Step 2 · One kind or more · explore

**Title:** Pure means one kind of particle

**Scene:** The beakers and labels go. Left: a container (`polygon`, open top, x 60–420, y 80–360) holding 30 particles (`counter`s, r 13) that keep their ids. Right: three lines of `text` (centred on x 600): the name, what is inside, and the verdict (tone `result`). A toggle switches "Distilled water" / "Mineral water" / "Air":

- **Distilled water:** 30 blue water particles, touching and jumbled in the bottom of the container. "Distilled water" / "1 kind: water particles" / "a pure substance".
- **Mineral water:** the same, but 5 of the particles are orange, dissolved minerals. "Mineral water" / "water + dissolved minerals" / "a mixture".
- **Air:** the particles spread out through the whole container: 24 grey (nitrogen) and 6 red (oxygen). "Air" / "nitrogen, oxygen and more" / "a mixture".

**Body:**

Switch between the three. Distilled water contains only water particles, all exactly the same. Stuff made of <b>only one kind of particle</b> is a <b>pure substance</b>.

Mineral water also has particles of minerals (such as calcium and magnesium salts) dissolved in it. Air has nitrogen, oxygen and a little of other gases. Two or more kinds of particle, mingled but not joined, make a <b>mixture</b>.

**Callout (tip):** The minerals in mineral water are good for you. “Mixture” doesn’t mean bad or dirty; it only means more than one substance.

**Changes:** `− beakers and labels` · `+ a container of particles` · `+ switch: distilled water, mineral water or air`

**Metrics:** kinds = 1 (mineral water: 2 or more; air: 2 or more) · verdict = pure (mineral water: mixture; air: mixture) · test = ?

**Interaction:** `toggle`: "Distilled water" / "Mineral water" / "Air". The particles change colour or spread out; the text and the `kinds` and `verdict` metrics update.

### Step 3 · Dry a drop · predict

**Title:** What is left when a drop dries?

**Scene:** The particles go. Two glass slides (`rect`, pale blue, 260 × 70) side by side at y 210–280 (x 80–340 and 460–720), each with a blue drop (`circle`, filled, r 24) in the middle; labels under them "mineral water" and "distilled water". Top: `text` "Leave both drops in the sun to dry". After the reveal: both drops dry up; the left slide shows a ring of tiny white crystals (`counter`s, r 4, tone `muted`, around a faint `circle`) labelled "a white ring of minerals" (tone `result`), the right slide is bare, labelled "nothing left".

**Body:**

Put a drop of mineral water and a drop of distilled water on two clean glass slides. Leave them in the sun until the water has gone. What will you see?

After the reveal:

The mineral water leaves a <b>faint white ring</b>; the distilled water leaves nothing. Only the water particles escape into the air. The mineral particles can’t, so they stay on the glass.

That is a quick test for a pure liquid: <b>dry a drop and look for anything left behind</b>.

**Callout (warn):** Looking clear is not the same as being pure. Dissolved particles are far too small to see, so salty water, sugary water and mineral water all look exactly like pure water.

**Changes:** `− the particles` · `+ a drop of each water on a glass slide` · `~ (after you answer) the drops dry: a white ring on one slide`

**Metrics:** kinds = 1 or more · verdict = ? · test = ? (after the reveal: test = dry a drop)

**Interaction:** `predict`: "When the two drops dry…" Choices: (a) "both slides are clean: water is water" (b) "mineral water leaves a white ring; distilled water leaves nothing" ✔ (c) "both leave a white ring" (d) "distilled water leaves a ring, because it was boiled". Hint for (a): "Mineral water has other particles in it besides water. Can they fly off into the air too?" Hint for (c): "Distilled water has only water particles, and every one of them escapes into the air." Hint for (d): "Boiling turned it to steam and back, and left its minerals behind in the pot. Nothing else is in it."

### Step 4 · Boiling point · derive

**Title:** A pure substance boils at one fixed temperature

**Scene:** The slides go. Left: a graph, zoomed in near 100 °C, drawn on hand-made axes (x 80–440, y 80–340): temperature 96–106 °C up, heating time across. Two curves (`polygon`, open): distilled water (tone `blue`) climbs to 100 °C and stays flat; salt water (tone `accent`) climbs to about 102 °C and then keeps creeping up to about 103.5 °C. Labels "salt water" above its curve and "distilled water" under its line. Right: a `panel` (x 465, w 310) titled "Boiling", with lines "Distilled: 100 °C, steady", "Salt water: about 102 °C", "… and still rising", "Pure: one fixed temperature" (highlighted), "Mixture: a range".

**Body:**

Heat distilled water at sea level. It boils at 100 °C, and <b>stays at exactly 100 °C</b> until it has all boiled away. Every particle is the same, so as some leave, what is left is still the same pure water.

Now boil salt water (10 g of salt in 100 g of water). It starts boiling at about 102 °C. As water particles leave, the salt particles stay behind and get more crowded, so the mixture keeps changing and its temperature <b>keeps creeping up</b>.

**Callout (insight):** That is why chemists check purity with a thermometer. A pure substance melts and boils at one fixed temperature; a mixture melts and boils over a range of temperatures.

**Changes:** `− slides` · `+ boiling graph for distilled water and salt water` · `+ boiling panel`

**Metrics:** kinds = 1 or more · verdict = ? · test = boils at one temperature

### Step 5 · Sort them · explore

**Title:** Which of these are mixtures?

**Scene:** The graph and panel go. Six `card`s (200 × 64) in two rows (centres x 160, 400, 640; y 150 and 270): "distilled water", "air", "milk", "table sugar", "sea water", "24-carat gold". Top: `text` "Tap every mixture". Tapped cards are highlighted. After the reveal: the three mixtures turn green (tone `result`) and `text` at the bottom reads "Mixtures: two or more substances mingled together".

**Body:**

Tap every <b>mixture</b>. For each one, ask: if I could zoom in, would every particle be the same kind?

After the reveal:

Milk is mostly water, with fat, sugar and proteins mixed in. Sea water is water with salt and other substances dissolved in it. Air is several gases. Sugar, distilled water and 24-carat gold each have one kind of particle.

**Changes:** `− graph and panel` · `+ six substances to sort` · `~ cards light up as you tap them`

**Metrics:** kinds = 1 or more · verdict = ? (after the reveal: air, milk, sea water) · test = dry a drop; boiling point

**Interaction:** `tap` (many): the six cards; answer: "air", "milk", "sea water". Hint for "distilled water": "Distilled water is made of water particles only." Hint for "table sugar": "Every grain is made of the same sugar particles." Hint for "24-carat gold": "24-carat gold is gold with nothing else in it: one kind of particle."

### Step 6 · Two kinds of mixture · insight

**Title:** Some mixtures are the same all through

**Scene:** The cards go. Two windows (`rect`, 320 × 220) side by side (x 50–370 and 430–750, y 90–310), each full of blue water particles (`counter`, r 11). Left: 6 orange salt particles scattered evenly among them; caption "salt water: the same all through" and under it "also: air, sharbat". Right: a clump of 7 big sand grains (`counter`, r 16, tone `given`) sitting together at the bottom; caption "sand in water: lumps you can see" and under it "also: khichdi, muddy water".

**Body:**

In salt water, the salt particles spread out evenly. Every spoonful is <b>the same all through</b>, and you can’t see the salt. This kind of mixture is called <b>uniform</b>, or homogeneous.

In sand and water, the sand stays in grains you can see, and the bottom is different from the top. This kind is <b>not uniform</b>, or heterogeneous.

**Callout (concept):** A uniform mixture of a solid in a liquid, like salt water, is called a solution. The next lesson is all about them.

**Changes:** `− the cards` · `+ salt water and sand in water, as particles` · `+ captions`

**Metrics:** kinds = 2 or more · verdict = mixture · test = dry a drop; boiling point

### Step 7 · “Pure” on a label · insight

**Title:** “100% pure honey” is a mixture

**Scene:** The windows go. Left: a `glass` jar (base (150, 380), 120 × 170) of golden honey with a `card` "“100% pure honey”" (190 × 44) above it at (150, 150). Right: title `text` "What honey is made of" (540, 70) and four horizontal bars (`rect`, 10 units per %, from x 330) with a label above each: "fructose (a sugar): 38%" (accent), "glucose (another sugar): 31%" (accent), "water: 17%" (blue), "other sugars and more: 14%" (muted).

**Body:**

To a shop, “pure honey” means <b>nothing has been added</b>: no syrup, no water. That is a useful promise.

To a chemist, honey is still a <b>mixture</b>: mostly two different sugars and water, with small amounts of many other substances. The same goes for “pure” ghee and “pure” orange juice.

**Callout (warn):** “Pure” on a label means nothing added. “Pure” in chemistry means only one substance. Something natural, straight from a cow or a hive, is almost always a mixture.

**Changes:** `− the two windows` · `+ a jar of “pure” honey` · `+ what honey is made of`

**Metrics:** kinds = many · verdict = mixture · test = dry a drop; boiling point

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The honey goes. Two containers of particles side by side (x 40–400 and 420–780): left, distilled water (all blue), caption "Pure: one kind of particle"; right, mineral water (blue with orange), caption "Mixture: two or more kinds".

**Body:**

- A <b>pure substance</b> has only one kind of particle: distilled water, sugar, gold.
- A <b>mixture</b> has two or more substances mingled together: air, milk, sea water, honey.
- Tests for purity: a dried drop leaves nothing behind, and a pure substance boils and melts at <b>one fixed temperature</b>.
- Mixtures can be uniform (the same all through, like salt water) or not uniform (like sand in water).

**Callout (next):** Next: what really happens when salt or sugar dissolves, and why does it stop?

**Changes:** `− honey` · `+ a pure substance and a mixture side by side`

**Metrics:** kinds = 1 or more · verdict = pure or mixture · test = dry a drop; boiling point

## Recap

- A pure substance has only one kind of particle.
- A mixture has two or more substances mingled, not joined.
- A dried drop of a pure liquid leaves nothing behind.
- A pure substance boils and melts at one fixed temperature; a mixture over a range.
- Mixtures can be uniform (homogeneous) or not (heterogeneous).
- “Pure” on a label means nothing added, not one substance.

## Practice

1. Is orange juice a pure substance or a mixture? — **Answer:** a mixture — _Why:_ it is water with sugars, acids, colours and bits of fruit in it: many kinds of particle.
2. A drop of tap water dries on a black plate and leaves a pale mark. What does that tell you? — **Answer:** tap water is a mixture: it has substances dissolved in it — _Why:_ only the water particles escape into the air; whatever else was dissolved stays on the plate.
3. One liquid boils at exactly 78 °C and stays there. Another starts boiling at 82 °C and creeps up to 90 °C. Which one is pure? — **Answer:** the first — _Why:_ a pure substance boils at one fixed temperature; a mixture keeps changing as one part boils off, so its temperature rises.
4. Is sharbat (sugar dissolved in water with lemon) uniform or not uniform? — **Answer:** uniform (homogeneous) — _Why:_ the sugar spreads evenly, so every sip is the same and you can’t see the sugar.
5. A jar says “100% pure ghee”. A friend says that means ghee is a pure substance. Explain who is right. — **Answer:** the jar means nothing has been added, but ghee is still a mixture — _Why:_ ghee is made of many different fat particles (and a little water), so a chemist calls it a mixture; it has no single melting point, it softens over a range of temperatures.

## Visuals needed

- `glass`: three beakers (mineral water, distilled water, milk), a jar of honey.
- `counter`: 30 particles with fixed ids that change colour (water, minerals) and spread out (air); salt and sand particles in two windows; tiny white crystals in a ring.
- `card`: shop labels and the six substances to tap.
- `polygon`: the open container, the two boiling curves, hand-made axes from `segment`s; `rect`: slides, windows, honey bars.
- `panel`: boiling comparison.

## Next up

`solutions-and-solubility`: a closer look at the uniform mixture made when a solid dissolves in a liquid, and why there is a limit to how much will dissolve.
