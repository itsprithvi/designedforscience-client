---
id: everyday-salts
module: 05-acids-bases-salts
title: Baking soda, washing soda and plaster of Paris
summary: Three white powders from the kitchen, the laundry and the hospital. Why does one make dhokla rise, one clean clothes and one set as hard as stone?
level: beginner
minutes: 9
requires: [making-salts]
curricula: [CBSE 10, ICSE 10, TN 10]
---

# Baking soda, washing soda and plaster of Paris

## Why this matters

Baking soda, washing soda and plaster of Paris all look like plain white powder. Yet one makes dhokla and cakes fluffy, one softens hard water and cleans clothes, and one sets hard around a broken arm. Each job comes from one small piece of chemistry, and two of them depend on water hidden inside the crystals.

## Goals

1. Say why baking soda gives off carbon dioxide when heated or mixed with an acid (ticks at step 2)
2. Explain why too much baking soda makes a cake taste bitter (ticks at step 4)
3. Describe water of crystallisation and read a formula such as $\ce{CuSO4.5H2O}$ (ticks at step 5)
4. Explain how plaster of Paris is made from gypsum and why it sets (ticks at step 6)
5. Match everyday salts to their uses (ticks at step 7)

## Misconceptions this lesson fixes

- **Baking soda turns completely into gas when it is heated** → only part of it does; sodium carbonate stays behind and tastes bitter (step 3).
- **Dry crystals contain no water** → many crystals have water molecules locked into their pattern; heat drives them out (step 5).
- **Plaster of Paris sets by drying out** → it sets by taking water in, turning back into gypsum (step 6).

## Metrics (HUD)

| key     | label    | meaning                          |
| ------- | -------- | -------------------------------- |
| salt    | Salt     | the everyday salt in the picture |
| formula | Formula  | its chemical formula             |
| use     | Used for | the job it does                  |

Checked (atoms and charge each side, python3): $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$ Na 2/2, H 2/2, C 2/2, O 6/6. $\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$ Na 1/1, H 2/2, C 1/1, O 3/3, charge +1 = +1. $\ce{CuSO4.5H2O -> CuSO4 + 5H2O}$ Cu 1/1, S 1/1, O 9/9, H 10/10. $\ce{CaSO4.2H2O -> CaSO4.1/2H2O + 3/2H2O}$ Ca 1/1, S 1/1, O 6/6, H 4/4 (and the reverse when it sets). $\ce{Ca^2+ + CO3^2- -> CaCO3}$ Ca 1/1, C 1/1, O 3/3, charge 0 = 0. Gypsum to plaster: water per $\ce{CaSO4}$ falls from 2 to ½, so 2 − ½ = 1½ leave; in the model, 2 $\ce{CaSO4}$ hold 4 waters as gypsum and 1 as plaster, so 3 leave. Heating temperature 373 K (100 °C), as in NCERT. pH of baking soda water about 8 (as in `ph-scale`). Practice 5: 100 × 1½ = 150.

## Storyboard

### Step 1 · Three white powders · problem

**Title:** Three white powders, three very different jobs

**Scene:** Three jars (`glass` jar, base y 300, x 150, 400, 650, 110 × 130) each holding white powder (`solid` 0.5, light grey), labelled "baking soda", "washing soda" and "plaster of Paris". Under them (`text`, y 345): "in the kitchen", "in the laundry", "in a hospital". Bottom: `text` "Why does each do a different job?" (tone `unknown`).

**Body:**

Here are three white powders. <b>Baking soda</b> makes dhokla and cakes rise. <b>Washing soda</b> cleans clothes and softens hard water. <b>Plaster of Paris</b>, mixed with water, sets as hard as stone around a broken arm.

All three are salts, the kind of compound you learned to make last lesson. They look alike, so why do they behave so differently?

**Callout (concept):** Never taste a powder to find out what it is. These three are common, but many white powders are harmful.

**Changes:** `+ three jars of white powder` · `+ where each is used`

**Metrics:** salt = ? · formula = ? · use = ?

### Step 2 · What makes it fizz? · explore

**Title:** Baking soda gives off carbon dioxide

**Scene:** The jars go. Left: a test tube (`glass` tube, base (200, 325), 60 × 200) holding baking soda and, for the chosen case, water or bubbles; a spirit lamp (`burner` lamp, base (200, 420)) under it only when heated. Right: a `panel` (x 400, y 60, w 370) titled "What happens": "Bubbles: …", "Gas: …", "Why: …" (highlighted). Below it, a word equation (`text`, size 18, y 290). A `toggle` picks the case:

- **In cold water:** clear liquid, no bubbles. "Bubbles: none", "Gas: none", "Why: no acid, and not hot". Word equation: "baking soda + cold water → no gas".
- **Heated:** dry powder, the lamp lit, bubbles of gas leaving. "Bubbles: lots", "Gas: carbon dioxide", "Why: heat breaks it up". Word equation: "baking soda + heat → carbon dioxide + ?".
- **Baking powder in water:** liquid full of bubbles. "Bubbles: lots", "Gas: carbon dioxide", "Why: an acid reacts with it". Word equation: "baking soda + acid → salt + water + carbon dioxide".

**Body:**

Baking soda is <b>sodium hydrogencarbonate</b>, $\ce{NaHCO3}$, also called sodium bicarbonate. Switch between the three cases. In cold water nothing fizzes. Heat it, or mix it with an acid, and it gives off <b>carbon dioxide</b>.

In a dhokla batter or a cake, the bubbles of carbon dioxide get trapped and grow in the heat of cooking. That is what makes it light and fluffy. <b>Baking powder</b> is baking soda mixed with a dry acid, such as tartaric acid.

**Callout (tip):** This is the acid + carbonate reaction from two lessons ago. A hydrogencarbonate reacts the same way as a carbonate.

**Changes:** `− jars` · `+ test tube of baking soda` · `+ what happens` · `+ switch: cold water, heated, baking powder`

**Metrics:** salt = baking soda · formula = $\ce{NaHCO3}$ · use = making things rise

**Interaction:** `toggle`: "In cold water", "Heated", "Baking powder in water". The tube, the lamp, the bubbles, the panel and the word equation change.

### Step 3 · The bitter cake · predict

**Title:** A cake made with baking soda and no acid tastes…

**Scene:** The tube, lamp and panel go. Two cake slices (`polygon` wedges, tone `given`) at x 230 and 570, labelled "baking soda only" and "baking powder (soda + acid)". Above each a "?" (tone `unknown`). After the reveal, the labels under them read "bitter, soapy: sodium carbonate left" (tone `error`) and "not bitter: the acid used up the soda" (tone `result`).

**Body:**

Someone bakes a cake with baking soda but forgets any acid, like curd or lemon juice. The oven heat still makes it rise. How will it taste?

After the reveal:

<b>Bitter and soapy.</b> Heat breaks up only part of the baking soda into gas. The rest of its atoms stay behind as <b>sodium carbonate</b>, a stronger base, and bases taste bitter.

Baking powder avoids this. Its acid reacts with the soda, so what is left is a harmless salt and water, not a base.

**Changes:** `− tube, lamp and panel` · `+ two cake slices` · `~ (after you answer) how each tastes`

**Metrics:** salt = baking soda · formula = $\ce{NaHCO3}$ · use = making things rise

**Interaction:** `predict`: "The cake with baking soda and no acid tastes…" Choices: (a) "the same: all the soda escapes as gas" (b) "sour" (c) "bitter and soapy" ✔. Hint for (a): "Only part of it becomes gas. Atoms can't vanish: where does the sodium go?" Hint for (b): "Sour tastes come from acids. There is no acid here, and what is left is a base."

### Step 4 · Where the atoms go · derive

**Title:** Count the atoms: sodium carbonate must be left

**Scene:** The cakes go. Top: $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$ (`text`, size 26, y 60). Left: a `table` (x 40, y 120, columns 110, 100, 100) "Atom" / "Left" / "Right": Na 2 2, H 2 2, C 2 2, O 6 6. Right: a `panel` (x 420, y 120, w 350) titled "In the oven": "$\ce{CO2}$ gas: makes the bubbles", "$\ce{H2O}$: escapes as steam", "$\ce{Na2CO3}$: stays in the cake" (highlighted). Bottom: `text` "baking soda water: pH about 8; sodium carbonate: more alkaline" (size 17, y 390).

**Body:**

Write the reaction as an equation and count. Two $\ce{NaHCO3}$ hold 2 Na, 2 H, 2 C and 6 O. Carbon dioxide and steam carry away only some of them. The <b>sodium can't escape</b>, so it stays as sodium carbonate, $\ce{Na2CO3}$.

Sodium carbonate is a stronger base than baking soda, so a cake full of it tastes bitter. The same reaction is used in some fire extinguishers: the carbon dioxide smothers a small fire.

**Callout (concept):** With an acid instead, every sodium ends up in a neutral salt: $\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$. This is also how baking soda works as an <b>antacid</b>.

**Changes:** `− cake slices` · `+ the balanced equation` · `+ atom count` · `+ where each product goes`

**Metrics:** salt = baking soda · formula = $\ce{NaHCO3}$ · use = baking, antacids

### Step 5 · Water in crystals · insight

**Title:** Some crystals have water locked inside

**Scene:** The equation, table and panel go. Left: a test tube of blue crystals (`glass` tube, base (130, 330), 60 × 180, `solid` blue) labelled "$\ce{CuSO4.5H2O}$" and "blue"; right of it a tube of white powder (`glass` tube, base (330, 330)) labelled "$\ce{CuSO4}$" and "white", with water droplets (`counter`, r 6, tone `teal`) near its mouth. An arrow over the top (`segment`, x 175 → 285, y 160) labelled "heat"; an arrow under it (x 285 → 175, y 250) labelled "add water". Right: a `panel` (x 430, y 90, w 340) titled "Water of crystallisation": "copper sulfate: $\ce{CuSO4.5H2O}$", "washing soda: $\ce{Na2CO3.10H2O}$", "gypsum: $\ce{CaSO4.2H2O}$".

**Body:**

Heat the blue copper sulfate crystals from last lesson in a dry test tube. They turn into a <b>white powder</b>, and drops of water appear at the cool top of the tube. Add a few drops of water back and the powder turns blue again and gets hot.

The water was part of the crystal: five water molecules for each $\ce{CuSO4}$, written $\ce{CuSO4.5H2O}$. This is called <b>water of crystallisation</b>. Washing soda crystals hold ten: $\ce{Na2CO3.10H2O}$.

**Callout (warn):** "Water of crystallisation" doesn't mean the crystals are wet. They feel completely dry: each water molecule is locked into the crystal pattern, and the dot in the formula counts them.

**Changes:** `− equation, table and panel` · `+ blue crystals and white powder` · `+ heat and add water arrows` · `+ three formulas with water`

**Metrics:** salt = washing soda · formula = $\ce{Na2CO3.10H2O}$ · use = cleaning, softening water

### Step 6 · Plaster of Paris · explore

**Title:** Plaster of Paris sets by taking water back

**Scene:** The tubes go. Left: a model of 2 $\ce{CaSO4}$ units (rounded `polygon` pills, tone `muted`, labelled $\ce{CaSO4}$, at (130, 270) and (290, 270)) with water molecules (`counter`, r 20, tone `teal`, "$\ce{H2O}$"). Right: a `panel` (x 420, y 60, w 350) titled "In the model": "Water per $\ce{CaSO4}$: …", "Name: …", "Feels: …" (highlighted). Bottom: the equation (`text`, size 20, y 395). A `toggle` picks the stage:

- **Gypsum:** 4 waters packed beside the pills (y 190). "Water per $\ce{CaSO4}$: 2", "Name: gypsum", "Feels: soft rock". Equation: $\ce{CaSO4.2H2O}$ (gypsum).
- **Heated to 373 K:** 1 water stays (x 210, y 190); 3 float up out of the solid (y 90, faded), labelled "steam". "Water per $\ce{CaSO4}$: ½", "Name: plaster of Paris", "Feels: fine white powder". Equation: $\ce{CaSO4.2H2O -> CaSO4.1/2H2O + 3/2H2O}$.
- **Mixed with water:** all 4 waters back beside the pills, and a box (`rect`, tone `accent`) round the whole group labelled "a hard solid". "Water per $\ce{CaSO4}$: 2", "Name: gypsum again", "Feels: sets hard". Equation: $\ce{CaSO4.1/2H2O + 3/2H2O -> CaSO4.2H2O}$.

**Body:**

Gypsum is a soft rock, calcium sulfate with two water molecules each: $\ce{CaSO4.2H2O}$. Switch between the stages. Heat it to 373 K (100 °C) and it loses most of its water, becoming the fine powder <b>plaster of Paris</b>, $\ce{CaSO4.1/2H2O}$: half a water for each $\ce{CaSO4}$, or one for every two.

Mix the powder with water and it takes the water back in. The crystals of gypsum grow and lock together into a <b>hard solid</b>. So plaster sets by gaining water, not by drying out.

**Callout (tip):** Keep plaster of Paris in an airtight tin. Damp air slowly gives it water, and it sets into a useless lump.

**Changes:** `− tubes and panel` · `+ model: two CaSO₄ and their water` · `+ switch: gypsum, heated, mixed with water`

**Metrics:** salt = gypsum · formula = $\ce{CaSO4.2H2O}$ · use = making plaster (live, heated or mixed with water: plaster of Paris · $\ce{CaSO4.1/2H2O}$ · casts, statues)

**Interaction:** `toggle`: "Gypsum", "Heated to 373 K", "Mixed with water". The water molecules, the box, the panel, the equation and the metrics change.

### Step 7 · Salts at home · insight

**Title:** Everyday salts and their jobs

**Scene:** The model goes. A `table` (x 20, y 40, columns 190, 210, 360, row height 50): "Salt" / "Formula" / "Used for": "common salt" / $\ce{NaCl}$ / "food; making sodium hydroxide and chlorine"; "baking soda" / $\ce{NaHCO3}$ / "baking, antacids, fire extinguishers"; "washing soda" / $\ce{Na2CO3.10H2O}$ / "cleaning, softening hard water, glass"; "plaster of Paris" / $\ce{CaSO4.1/2H2O}$ / "casts for broken bones, statues"; "bleaching powder" / $\ce{CaOCl2}$ / "killing germs in drinking water". Below: $\ce{Ca^2+ + CO3^2- -> CaCO3}$ (`text`, size 22, y 385).

**Body:**

Common salt is the starting point for many others: passing electricity through salt water makes sodium hydroxide and chlorine, and chlorine makes bleaching powder. Salt is also the raw material for baking soda and washing soda. Bleaching powder kills germs in drinking water.

Hard water holds calcium ions, $\ce{Ca^2+}$, which stop soap from lathering. Washing soda's carbonate ions join them to make solid calcium carbonate, so the calcium can't spoil the soap any more. The water is <b>softened</b>.

**Callout (concept):** Washing soda and bleaching powder are irritants. Wear gloves when using them, and keep them away from children.

**Changes:** `− model and toggle` · `+ table of everyday salts` · `+ how washing soda softens water`

**Metrics:** salt = washing soda · formula = $\ce{Na2CO3.10H2O}$ · use = softening hard water

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The three jars from step 1 (same ids), now labelled with their formulas under them (`text`, y 345): $\ce{NaHCO3}$, $\ce{Na2CO3.10H2O}$, $\ce{CaSO4.1/2H2O}$. Above them (`text`, y 70): "gives off $\ce{CO2}$", "softens water", "sets with water".

**Body:**

- <b>Baking soda</b>, $\ce{NaHCO3}$, gives off carbon dioxide when heated or mixed with an acid; that makes cakes and dhokla rise.
- Heated alone it leaves bitter sodium carbonate; baking powder adds an acid to stop this.
- <b>Water of crystallisation</b> is water locked into a crystal: $\ce{CuSO4.5H2O}$, $\ce{Na2CO3.10H2O}$.
- <b>Washing soda</b> softens hard water by turning calcium ions into calcium carbonate.
- Heating gypsum to 373 K makes <b>plaster of Paris</b>, $\ce{CaSO4.1/2H2O}$; with water it sets back into hard gypsum.

**Callout (next):** Next: titration, the careful way to find exactly how much alkali an acid needs.

**Changes:** `− table` · `+ the three jars, with formulas and jobs`

**Metrics:** salt = all three · formula = see the jars · use = rise, clean, set

## Recap

- Baking soda ($\ce{NaHCO3}$) gives off $\ce{CO2}$ when heated ($\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$) or mixed with an acid.
- Baking powder = baking soda + a dry acid, so no bitter sodium carbonate is left.
- Water of crystallisation: water molecules locked inside a crystal, counted after the dot.
- Washing soda ($\ce{Na2CO3.10H2O}$) cleans and softens hard water.
- Plaster of Paris ($\ce{CaSO4.1/2H2O}$) is made by heating gypsum to 373 K and sets by taking water back.

## Practice

1. Write the formula of washing soda. How many water molecules does each unit hold? — **Answer:** $\ce{Na2CO3.10H2O}$; 10 — _Why:_ the number after the dot counts the water of crystallisation.
2. Why does baking powder contain tartaric acid as well as baking soda? — **Answer:** the acid reacts with the baking soda, giving carbon dioxide without leaving bitter sodium carbonate — _Why:_ acid + hydrogencarbonate → salt + water + carbon dioxide.
3. Balance: $\ce{NaHCO3 -> Na2CO3 + H2O + CO2}$. — **Answer:** $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$ — _Why:_ two Na on the right need two $\ce{NaHCO3}$; then H 2, C 2 and O 6 balance too.
4. Why must plaster of Paris be stored in a moisture-proof container? — **Answer:** water from damp air turns it back into gypsum, so it sets into a lump — _Why:_ $\ce{CaSO4.1/2H2O + 3/2H2O -> CaSO4.2H2O}$.
5. A sample of gypsum holds 100 units of $\ce{CaSO4.2H2O}$. How many water molecules leave when it all becomes plaster of Paris? — **Answer:** 150 — _Why:_ each unit goes from 2 waters to ½, losing 1½; 100 × 1½ = 150.

## Visuals needed

- `glass`: jars of white powder; a test tube of baking soda with bubbles; tubes of blue crystals and white powder (`solid` + `solidColor`).
- `burner` (lamp): under the tube when it is heated.
- Cake slice (new): a wedge `polygon`, tone `given`.
- Ion pill (as in `making-salts`): a rounded eight-sided `polygon` labelled $\ce{CaSO4}$; water molecules as `counter`s (tone `teal`), keeping ids so they float off and come back.
- `table`: atom count, everyday salts; `panel`: what happens, where the products go, water of crystallisation, the gypsum model.

## Next up

`titration`: find exactly how much alkali neutralises an acid, drop by drop, using a burette and an indicator.
