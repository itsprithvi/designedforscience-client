---
id: conduction-convection-radiation
module: 04-heat-and-matter
title: Conduction, convection and radiation
summary: Why does a steel spoon in hot tea burn your fingers while a wooden one stays cool? Meet the three ways heat travels, and the flask that stops all three.
level: beginner
minutes: 9
requires: [internal-energy-and-heat]
curricula: [CBSE 7, ICSE 7, TN 7, IGCSE, CBSE 11]
---

# Conduction, convection and radiation

## Why this matters

Leave a steel spoon and a wooden spoon in hot tea: a minute later the steel handle is too hot to hold, the wooden one is still cool. Warm air rises off the top of the cup, and your hand feels warmth beside it without touching it. Heat escapes in three different ways, and a vacuum flask blocks all three.

## Goals

1. Explain conduction as particles passing energy to their neighbours, and name good conductors and insulators (ticks at step 3)
2. Explain convection currents using density, in water and in air (ticks at step 5)
3. Explain why radiation needs no material, and which surfaces absorb or reflect it best (ticks at step 7)
4. Explain how a vacuum flask stops all three (ticks at step 8)

## Misconceptions this lesson fixes

- **Metal things are colder than wooden things in the same room** → both benches are at 10 °C; steel only feels colder because it carries heat away from your hand faster (step 3).
- **Cold flows into things** → only heat moves, always from hotter to colder; "feels cold" means heat is leaving you fast (step 3).
- **Heat rises** → it is warm fluid that rises, because it is less dense; heat itself moves down and sideways too, by conduction and radiation (steps 4 and 6).
- **Heat always needs something to travel through** → sunlight crosses 150 million km of almost empty space by radiation (step 6).

## Metrics (HUD)

| key     | label      | meaning                                 |
| ------- | ---------- | --------------------------------------- |
| way     | Way        | conduction, convection or radiation     |
| carrier | Carried by | what actually moves the energy          |
| needs   | Needs      | what must be there for this way to work |

Checked values (python3): thermal conductivity (W/(m·K)) of wood about 0.15, stainless steel 16, copper 400, air 0.025; steel ÷ wood = 107 (about 100 times), copper ÷ wood = 2667 (about 2700 times), wood ÷ air = 6. Water: 1 L at 20 °C has a mass of 998.2 g (998 g), at 80 °C 971.8 g (972 g); difference 26.4 g (26 g), so warm water takes about 2.7 % more space. Sun to Earth 150 million km at 300 000 km/s: 150 000 000 ÷ 300 000 = 500 s = 8 min 20 s (with 1.496 × 10⁸ km and 2.998 × 10⁵ km/s: 499 s). Fraction of sunlight absorbed: matt black paint about 95 %, white paint about 25 %, polished aluminium about 10 %. Moon 384 000 km ÷ 300 000 km/s = 1.28 s.

## Storyboard

### Step 1 · Two spoons in tea · problem

**Title:** How does heat get out of a cup of tea?

**Scene:** A cup of hot tea (`polygon` cup, tone `ink`; tea surface tone `accent`) in the middle, bottom at y 330, with three wavy steam lines above it. A steel spoon (`polygon`, tone `muted`) leans out of the cup to the left, a wooden spoon (`polygon`, tone `accent`) to the right. Labels: "steel spoon:" / "too hot to hold" under the left handle, "wooden spoon:" / "still cool" under the right handle. Three dashed arrows (`segment`, tone `unknown`), each with "?": along the steel handle, up from the steam, and sideways from the cup wall towards a hand (`counter` style circle, tone `teal`) labelled "warm, not touching". At the bottom: `text` "Same tea. Three ways out. Which?" (tone `unknown`).

**Body:**

You leave a steel spoon and a wooden spoon in a cup of hot tea. After a minute, the steel handle is too hot to hold. The wooden one is still cool.

Heat escapes in other ways too. Warm air rises from the top, and your hand feels warmth beside the cup without touching it. Heat moves from hot to cold in <b>three different ways</b>. What are they?

**Callout (concept):** Heat is energy moving from a hotter thing to a colder one.

**Changes:** `+ cup of tea with two spoons` · `+ three ways out, each marked ?` · `+ the question`

**Metrics:** way = ? · carrier = ? · needs = ?

### Step 2 · Pass the jiggle on · explore

**Title:** Conduction: particles pass the jiggle along

**Scene:** The cup goes. Zoom into a spoon handle: a long rod (x 150–690, y 190–270) holding 2 rows of 14 particles (`counter`, r 13). On the left, the rod's end dips into a block of tea (`rect`, tone `accent`, x 40–150) labelled "hot tea"; on the right, "your fingers" (`text`). Each particle is coloured by how hot it is: hot (tone `error`, with a small double-headed jiggle arrow above it), warm (tone `accent`) or cool (tone `blue`). Above the rod: the material name. Below the rod: "after the same 1 minute (sketch)", the caption "compared with wood: ___", and a key (hot, warm, cool). A `toggle` picks the material:

- **Wood:** 1 column hot, 1 warm, the rest cool. Caption "1 × (the slowest)".
- **Steel:** 6 columns hot, 4 warm, 4 cool. Caption "about 100 ×".
- **Copper:** 11 columns hot, 3 warm, none cool. Caption "about 2700 ×".

**Body:**

Zoom in on the spoon handle. The particles in the tea end jiggle hard. Each one bumps into its neighbour, which starts jiggling harder too, and so on along the handle. Passing energy along from particle to particle like this is called <b>conduction</b>.

Switch materials. Steel conducts heat about 100 times as well as wood, and copper about 2700 times. Metals are fast because they also contain electrons, tiny particles that roam freely through the metal and carry energy with them.

**Callout (concept):** A material that lets heat through quickly is a good conductor (metals). One that slows heat down is an insulator: wood, plastic, wool and air.

**Changes:** `− the cup` · `+ a rod of particles from hot tea to your fingers` · `+ switch: wood, steel, copper`

**Metrics:** way = conduction · carrier = particles bumping their neighbours · needs = a material, touching

**Interaction:** `toggle`: "Wood" (starts here), "Steel", "Copper". The particle colours, jiggle arrows, material name and caption update to the values above.

### Step 3 · The cold bench · predict

**Title:** Which bench is colder?

**Scene:** The rod goes. Two benches stand on a ground line (y 330): a steel bench (`polygon`, tone `muted`) on the left, centred x 210, and a wooden bench (`polygon`, tone `accent`) on the right, centred x 590. Labels above: "steel bench", "wooden bench". A hand (`counter`, r 22, tone `teal`) rests on each seat. Under each bench: "outside all night". At the top: `text` "Both spent the night outside at 10 °C". After the reveal: a thermometer reading under each bench, "10 °C" (tone `result`); an arrow from each hand down into the seat (tone `error`), thick (width 9) into the steel, thin (width 2) into the wood, labelled "heat leaves fast" and "heat leaves slowly".

**Body:**

A steel bench and a wooden bench have been outside all night at 10 °C. You put a hand on each. The steel feels much colder. Why?

After the reveal:

Both benches are at <b>the same temperature</b>, 10 °C. Your hand is about 37 °C, so heat flows out of it into both.

Steel is a good conductor: it carries heat away from your skin fast, so your skin cools quickly. Wood is an insulator: heat leaves slowly, and your skin stays warm. Your hand senses heat leaving it, not the temperature of the bench.

**Callout (warn):** Cold does not flow. Only heat moves, always from the hotter thing to the colder one. Something "feels cold" when heat is leaving you fast.

**Changes:** `− the rod` · `+ a steel bench and a wooden bench, a hand on each` · `~ (after you answer) both read 10 °C; heat arrows from each hand`

**Metrics:** way = conduction · carrier = particles bumping their neighbours · needs = a material, touching

**Interaction:** `predict`: "Both benches spent the night at 10 °C. The steel feels colder because…" Choices: (a) "the steel is at a lower temperature" (b) "steel lets the cold flow into your hand" (c) "steel carries heat out of your hand faster" ✔ (d) "wood makes a little heat of its own". Hint for (a): "Both sat in the same air all night. A thermometer reads 10 °C on each." Hint for (b): "Cold is not a thing that moves. Heat moves, from your warm hand into the bench." Hint for (d): "Wood makes no heat. It is at 10 °C too, like the air around it."

### Step 4 · Why warm water rises · derive

**Title:** Warm water is lighter, litre for litre

**Scene:** The benches go. Left: a pot of water (`rect` tone `blue`, x 90–370, y 160–360) on a gas flame (three `polygon` flames, tone `error`, under the middle, y 365–395). Inside: warm particles (`counter`, r 9, tone `error`) spread out in a column above the flame; cool particles (tone `blue`) closer together near the two side walls. Four curved convection arrows (`arc` with arrow, tone `accent`): up the middle, out along the top, down the sides, back along the bottom. Right: a `panel` (x 420, w 350) titled "1 litre of water": "at 20 °C: 998 g", "at 80 °C: 972 g", "Warm litre: 26 g lighter", "Less dense, so it floats up" (highlighted).

**Body:**

Heat a pot of water from below. The water at the bottom warms first. Its particles jiggle harder and push a little farther apart, so the same mass takes up more space.

A litre of water at 80 °C has a mass of 972 g; a litre at 20 °C has 998 g. Warm water is <b>less dense</b> (density is mass per volume), so it floats up, like a cork in water. Cooler, denser water sinks to take its place.

**Callout (insight):** This loop of rising warm fluid and sinking cool fluid is a convection current. Convection only happens in fluids, liquids and gases, because their particles can flow. The warm water carries its energy with it.

**Changes:** `− the benches` · `+ a pot of water on a flame, with a convection loop` · `+ density working`

**Metrics:** way = convection · carrier = warm fluid flowing · needs = a liquid or gas

### Step 5 · Breezes, ACs, heaters · explore

**Title:** Convection moves the air in rooms and along coasts

**Scene:** The pot and panel go. One picture at a time, chosen by a `toggle`; a caption at the bottom.

- **Sea breeze:** a ground line at y 330: sand on the left (`rect`, tone `accent`, x 60–400), sea on the right (`rect`, tone `blue`, x 400–740). The Sun (`circle`, filled, tone `accent`) top-left. Four arrows (tone `accent`) make a loop: up over the sand, across towards the sea up high, down over the sea, and back across low over the water onto the land, labelled "sea breeze". Labels "sand heats fast" and "sea stays cooler" sit inside the sand and the sea; "warm air rises" beside the up arrow. Caption "Daytime: warm air rises over the land."
- **Air conditioner:** a room (`rect`, x 150–650, y 70–380) with an AC unit (`rect`, tone `blue`) high on the right wall. Arrows (tone `blue`): from the AC down the right side, across the floor, up the left wall, back along the ceiling. Label "cold air sinks". Caption "AC high: cold air falls through the room."
- **Heater:** the same room with a heater (`rect`, tone `error`) on the floor at the left. Arrows (tone `error`): up the left wall, across the ceiling, down the right wall, back along the floor. Label "warm air rises". Caption "Heater low: warm air rises through the room."

**Body:**

Air is a fluid too, so it makes convection currents. Switch between the three pictures.

By day, sand heats up faster than the sea. Warm air rises over the land, and cooler air from the sea flows in to take its place: a <b>sea breeze</b>. An air conditioner goes <b>high</b> on the wall because cold air sinks and falls through the room. A heater goes <b>low</b> because warm air rises up through the room.

**Callout (tip):** At night the land cools faster than the sea, so the loop turns round and the breeze blows from the land out to sea.

**Changes:** `− the pot` · `+ switch: sea breeze, air conditioner, heater`

**Metrics:** way = convection · carrier = warm or cold air flowing · needs = a liquid or gas

**Interaction:** `toggle`: "Sea breeze" (starts here), "Air conditioner", "Heater". The picture, arrows and caption change.

### Step 6 · Across empty space · insight

**Title:** Radiation needs no particles at all

**Scene:** The room goes. Left: the Sun (`circle`, filled, tone `accent`, centre (130, 210), r 70) labelled "the Sun". Right: Earth (`circle`, filled, tone `blue`, centre (690, 210), r 30) labelled "Earth". Between them, three wavy rays (open `polygon` zigzags, tone `accent`) ending in arrowheads at Earth. Above the rays: "150 million km of almost empty space"; below: "no particles to bump, no fluid to flow". At the bottom: a `panel` (x 220, w 360) "$150\,000\,000 \div 300\,000 = 500$ s", "= 8 minutes 20 seconds".

**Body:**

Between the Sun and Earth lies 150 million km of almost empty space. There are no particles to bump into each other and no fluid to flow. Yet sunlight warms your face.

The energy travels as <b>radiation</b>: waves of light and infrared, a kind of light your eyes cannot see but your skin feels as warmth. Radiation needs no material at all. It crosses space at 300 000 km/s, so sunlight takes about 8 minutes 20 seconds to reach us.

**Callout (concept):** Everything warm gives off infrared. That is the warmth you feel beside a cup of tea, a fire or another person, without touching them.

**Changes:** `− the room` · `+ the Sun and Earth with rays between` · `+ travel-time working`

**Metrics:** way = radiation · carrier = light and infrared waves · needs = nothing, works in empty space

### Step 7 · Black, white, shiny · explore

**Title:** Dark surfaces soak up radiation; shiny ones bounce it back

**Scene:** The Sun and Earth go. Top-left: a small Sun (`circle`, filled, tone `accent`, r 40). Five parallel ray arrows (tone `accent`) come down from it onto a can of water (`rect`, x 300–440, y 200–370) standing on the ground (y 370). Left of the can, its name ("matt black can"). Right: a `panel` (x 560, w 210) with the result for the chosen can, and under it a key: "absorbed", "reflected". Below the can: a bar (`rect`s, x 220–520, y 395–420) split into "absorbed" (tone `error`) and "reflected" (tone `muted`) parts. A `toggle` picks the can's surface:

- **Matt black:** can filled solid dark (tone `muted`, full fill, so it stays dark in both themes). Bar 95 % absorbed. One short reflected arrow bouncing off. Panel "Matt black": "absorbs about 95 %", "reflects about 5 %", "warms up fastest".
- **White:** can outline, no fill. Bar 25 % absorbed. Three reflected arrows. Panel "White": "absorbs about 25 %", "reflects about 75 %", "stays cooler".
- **Shiny silver:** can tone `muted`, light fill. Bar 10 % absorbed. Four reflected arrows. Panel "Shiny silver": "absorbs about 10 %", "reflects about 90 %", "stays coolest".

**Body:**

Leave three cans of water in the sun: one matt black, one white, one shiny silver. Switch between them.

A dark, dull surface <b>absorbs</b> (soaks up) most of the radiation that falls on it, so it warms up fast. White and shiny surfaces <b>reflect</b> (bounce back) most of it. That is why white clothes feel cooler in summer, and why solar water heaters have black panels.

**Callout (tip):** Dark, dull surfaces are also the best at giving off radiation, and shiny ones the worst. So a shiny teapot keeps tea hot longer than a black one.

**Changes:** `− the Sun and Earth` · `+ a can of water in sunlight` · `+ switch: matt black, white, shiny silver`

**Metrics:** way = radiation · carrier = light and infrared waves · needs = nothing, works in empty space

**Interaction:** `toggle`: "Matt black" (starts here), "White", "Shiny silver". The can, the reflected arrows, the bar and the panel update to the values above.

### Step 8 · The vacuum flask · insight

**Title:** A flask that blocks all three

**Scene:** The can goes. Left: a cut-through vacuum flask (x 80–290, y 80–410): outer case (`rect`, tone `ink`), a double-walled bottle inside (two `polygon` walls, tone `muted`, thick, the shiny surfaces), a white gap between them labelled "vacuum", hot tea inside (`rect`, tone `accent`), a stopper on top (`rect`, tone `teal`). Leader lines (`segment`, muted) from each part to labels on the right of the flask (x 325): "stopper", "shiny walls", "vacuum gap". Right: a `panel` (x 450, w 320) titled "What each part stops": "Stopper: convection out of the top", "Vacuum: conduction and convection", "Shiny walls: radiation".

**Body:**

A vacuum flask keeps tea hot for hours by blocking all three ways at once.

Its bottle has two walls with a <b>vacuum</b> between them: a gap with the air pumped out. With no particles there, heat cannot conduct or convect across it. The walls are shiny, so radiation is reflected back. The stopper stops warm air rising out of the top.

**Callout (insight):** The same flask keeps a cold drink cold. It slows heat moving in as well as heat moving out.

**Changes:** `− the can` · `+ a cut-through vacuum flask with labels` · `+ what each part stops`

**Metrics:** way = all three, blocked · carrier = nothing gets through easily · needs = vacuum, shiny walls, stopper

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The flask goes. Three `panel`s side by side (x 20, 280, 540; w 240; y 110): "Conduction": "particles bump", "needs a material", "metals conduct best"; "Convection": "warm fluid rises", "needs liquid or gas", "sea breeze, AC, heater"; "Radiation": "light and infrared", "needs nothing at all", "dark absorbs most". At the bottom: `text` "Heat always moves from hotter to colder."

**Body:**

- <b>Conduction:</b> jiggling particles pass energy to their neighbours. Metals are good conductors; wood, plastic, wool and air are insulators.
- <b>Convection:</b> warm fluid is less dense, so it rises and cool fluid sinks, making a current. Only in liquids and gases.
- <b>Radiation:</b> light and infrared waves carry energy, even across empty space. Dark, dull surfaces absorb and give off the most; shiny ones reflect.
- Cold never flows: heat moves from hotter to colder. A vacuum flask blocks all three ways.

**Callout (next):** Next: squeeze a gas into a smaller space or heat it up, and its pressure changes. How, and by how much?

**Changes:** `− the flask` · `+ the three ways side by side`

**Metrics:** way = conduction, convection, radiation · carrier = particles, flowing fluid, waves · needs = material, fluid, nothing

## Recap

- Heat moves from hotter to colder in three ways: conduction, convection and radiation.
- Conduction: particles pass energy to their neighbours; metals conduct well, wood, plastic, wool and air are insulators.
- Convection: warm fluid is less dense, rises, and cool fluid sinks in its place; it needs a liquid or a gas.
- Radiation: light and infrared waves need no material; dark, dull surfaces absorb and emit best, shiny ones reflect.
- A vacuum flask stops conduction and convection with a vacuum, and radiation with shiny walls.

## Practice

1. Why do cooking pans have metal bodies but plastic or wooden handles? — **Answer:** metal conducts heat into the food fast; plastic and wood are insulators, so the handle stays cool — _Why:_ conduction is fast through metals and slow through insulators.
2. Should a room heater go near the floor or near the ceiling? — **Answer:** near the floor — _Why:_ warm air is less dense and rises, so a convection current carries the heat up and through the whole room.
3. How does energy from the Sun reach Earth, and why can't it be conduction or convection? — **Answer:** by radiation — _Why:_ space between them is almost empty, so there are no particles to bump or fluid to flow; radiation needs no material.
4. Light travels 300 000 km every second. The Moon is about 384 000 km away. How long does moonlight take to reach you? — **Answer:** about 1.28 s — _Why:_ 384 000 ÷ 300 000 = 1.28 s.
5. A woollen sweater keeps you warm in winter. Does the wool make heat? Explain. — **Answer:** no — _Why:_ wool traps lots of air, a very poor conductor (about 6 times worse than wood), and the trapped air can't flow away in convection currents, so heat leaves your body slowly.

## Visuals needed

- `particles` (planned for `physics-2d`): rows of particles coloured by temperature (hot, warm, cool), with jiggle arrows for hot ones. Until the kit exists: `counter`s and `segment`s.
- `beaker` / pot on a flame (new, for `physics-2d`): a container of liquid over a flame, with a convection loop. Until then: `rect`, `polygon` flames, `arc` arrows.
- `thermos` (new): a cut-through vacuum flask with double walls, vacuum gap and stopper. Until then: `rect` and `polygon` pieces with leader `segment`s.
- Wavy radiation rays (new, part of `physics-2d` `ray`): until then, open `polygon` zigzags with `segment` arrowheads.
- `panel`: density working, can results, what each part of the flask stops, the recap cards.

## Next up

`gas-pressure-and-volume`: particles in a gas hit the walls of their container; next you see how squeezing or heating a gas changes that push.
