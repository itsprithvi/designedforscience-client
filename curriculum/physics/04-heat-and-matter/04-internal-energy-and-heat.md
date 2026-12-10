---
id: internal-energy-and-heat
module: 04-heat-and-matter
title: Heat is energy on the move
summary: Your chai goes cold and a glass of ice water goes warm. Follow the energy, and find out why a warm bath holds more of it than a cup of steaming tea.
level: beginner
minutes: 8
requires: [temperature, what-is-energy]
curricula: [CBSE 7, ICSE 9, TN 9, IGCSE]
---

# Heat is energy on the move

## Why this matters

Leave a cup of hot chai on the table and a couple of hours later it is at room temperature. Leave a glass of ice water there and it warms up. People say "the heat escaped" and "the cold got out", but only one of those is close to true. Once you see what heat really is, both make sense, and so does a surprise: a warm bath holds far more energy than a cup of steaming tea.

## Goals

1. Describe internal energy as the kinetic and potential energy of an object's particles (ticks at step 2)
2. Explain heat as energy that moves from hotter to colder until the temperatures are equal (ticks at step 5)
3. Tell temperature, internal energy and heat apart (ticks at step 7)

## Misconceptions this lesson fixes

- **"Cold" flows into things** → nothing called cold moves; energy flows from the warm room into the ice-cold glass (step 4).
- **Heat flows from the thing with more energy** → heat flows from the higher temperature to the lower one: from the tea into a bathtub, even though the bathtub holds far more energy (step 6).
- **Hotter means more energy** → a 40 °C bathtub holds far more internal energy than a 90 °C cup of tea, because it has 500 times as many particles (step 6).
- **Objects contain heat** → objects contain internal energy; heat is the name for energy while it is moving (step 7).

## Metrics (HUD)

| key  | label      | meaning                                     |
| ---- | ---------- | ------------------------------------------- |
| hot  | Hotter     | the hotter thing and its temperature        |
| cold | Colder     | the colder thing and its temperature        |
| flow | Heat flows | which way energy moves, from hotter to cold |

Checked values (python3). Chai: 200 g of water (we treat chai as water), cooling in a room at 25 °C; model $T = 25 + 65\,e^{-t/15}$ °C ($t$ in minutes), computed in code and not shown to learners. Rounded temperatures: 0 min → 90 °C; 5 → 72; 10 → 58; 15 → 49; 20 → 42; 25 → 37; 30 → 34; 35 → 31; 40 → 30; 45 → 28; 50 → 27; 55 → 27; 60 → 26. Heat given to the room so far $= 0.2 \times 4200 \times (90 - T) = 840 \times (90 - T)$ J, from the rounded temperature: 5 min → 15 120 J, 20 min → 40 320 J, 60 min → 53 760 J; all the way to 25 °C → 54 600 J (about 55 000 J). Tea vs bathtub, energy given out cooling to a 20 °C room: tea 200 g at 90 °C → $0.2 \times 4200 \times 70 = 58\,800$ J; bathtub 100 kg at 40 °C → $100 \times 4200 \times 20 = 8\,400\,000$ J, which is 142.9 times as much (over 140 times); mass ratio $100 \div 0.2 = 500$. The formula $Q = mc\Delta T$ is not shown here; it is the next lesson. Bar scale in step 6: 440 units = 8 400 000 J, so the tea's bar is 3 units long.

## Storyboard

### Step 1 · Chai goes cold · problem

**Title:** Where does the chai's energy go?

**Scene:** A table top (`segment`, x 60–480, y 380). On it, a cup of chai (`polygon` cup x 150–270, y 250–380, with a handle; chai inside, tone `accent`) with a thermometer standing in it (tube `rect`, liquid column `segment`, bulb `counter`; 0–100 °C scale) reading "90 °C" (red) above the tube; labelled "chai" under the cup. At x 410 a second thermometer in the room air reading "25 °C" (blue), labelled "room". On the right: `text` "Two hours later:" / "chai 25 °C" / "Where did its energy go?" and a big "?" (tone `unknown`).

**Body:**

You pour a cup of chai at 90 °C and forget it on the table. The room is at 25 °C. A couple of hours later the chai is at 25 °C too.

The hot chai had energy in its thermal store. <b>Where did that energy go?</b> And why did the chai stop cooling at 25 °C, not at 0 °C?

**Changes:** `+ table with a cup of chai at 90 °C` · `+ room thermometer at 25 °C` · `+ the question`

**Metrics:** hot = ? · cold = ? · flow = ?

### Step 2 · Inside the chai · insight

**Title:** Internal energy: the energy of the particles

**Scene:** The room thermometer and the question go; the cup and its thermometer stay. A small dashed square (`rect`) on the chai, with two dashed zoom lines (`segment`) to a magnifier `circle` (centre (590, 150), r 105). Inside: a model of 7 particles (`counter`, tone `accent`): one in the middle and six around it, joined by zigzag springs (`polygon`, open) to show the pulls between them, and a short motion arrow (`segment`) on each outer particle. Below the magnifier, a `panel` (x 400, y 280, w 370) titled "Internal energy": "Kinetic: particles moving, jiggling", "Potential: pulls between particles", "Internal = kinetic + potential" (highlighted).

**Body:**

Zoom in on the chai. Its particles are never still: they jiggle and jostle all the time, so they have <b>kinetic energy</b>. They also pull on each other, like tiny springs, so they store <b>potential energy</b> too.

Add up the kinetic and potential energy of every particle and you get the chai's <b>internal energy</b>. It is what Module 03 called the thermal store.

**Callout (concept):** Temperature tells you how fast the particles are moving on average. Hotter chai means faster particles.

**Changes:** `− room thermometer and question` · `+ magnifier on the chai` · `+ particles with springs and motion arrows` · `+ panel: internal energy`

**Metrics:** hot = chai 90 °C · cold = ? · flow = ?

### Step 3 · Watch it cool · explore

**Title:** The chai cools until it matches the room

**Scene:** The magnifier and panel go. The table, the cup with its thermometer and the room thermometer (x 410, "25 °C") come back as in step 1. Three heat arrows (`segment`, tone `error`) lead out of the cup into the room; their thickness follows the temperature gap. Right: a graph (`axes`, x 540–760, y 60–300; time 0–60 min, temperature 20–100 °C) with a dashed line at 25 °C labelled "room" and the chai's temperature drawn up to the chosen time (`plot`) with a dot at its end. Under the graph: `text` "Heat given to the room: 0 J". A slider sets the time.

**Body:**

Drag the time slider. Energy flows out of the chai into the cooler air around it. As the chai loses internal energy, its particles slow down and its temperature falls.

Watch the gap between the two thermometers. A big gap makes a fast flow; a small gap makes a slow one. When the chai reaches 25 °C, the flow stops: <b>the temperatures are equal</b>.

**Callout (insight):** The room hardly warms up. Its air, walls and furniture are so big that 55 000 J raises their temperature by only a tiny amount.

**Changes:** `− magnifier` · `+ room thermometer` · `+ heat arrows` · `+ graph of the chai's temperature` · `+ time slider`

**Metrics:** hot = chai 90 °C · cold = room 25 °C · flow = chai → room (live: 5 min → chai 72 °C, 15 120 J given; 20 min → 42 °C, 40 320 J; 60 min → 26 °C, 53 760 J)

**Interaction:** `slider`: "Time (min)", 0 to 60 in steps of 5, starts at 0. The chai's thermometer, the heat arrows (thinner as the gap closes), the graph, the "heat given" text and the metrics update.

### Step 4 · Ice-cold glass · predict

**Title:** Which way does the energy move?

**Scene:** The cup, its arrows and the graph go; the table stays. A tall glass of lemonade (`polygon`, x 160–250, y 220–380, tone `teal`) with two ice cubes (`rect`) and a thermometer in it reading "5 °C" (blue), labelled "glass". The room thermometer (x 410) now reads "30 °C" (red). Right: `text` "Room 30 °C, glass 5 °C." / "Which way does" / "energy move?" After the reveal: two heat arrows point from the room into the glass, one from each side, and the right-hand text becomes "Heat flows in:" / "room → glass" (tone `result`).

**Body:**

A glass of lemonade with ice is at 5 °C. The room is at 30 °C, a hot afternoon. In an hour the lemonade is warm. What moved, and which way?

After the reveal:

<b>Energy flowed from the warm room into the cold glass.</b> The room's air particles are moving faster, and they pass energy to the slower particles of the glass.

Energy always flows from the hotter thing to the colder thing. The glass warms up until it reaches 30 °C, like the room.

**Callout (warn):** There is no such thing as "cold" flowing. Cold only means less internal energy. Hold an ice cube and your hand feels cold because energy is flowing out of your hand into the ice.

**Changes:** `− chai, arrows and graph` · `+ glass of lemonade at 5 °C` · `~ room thermometer → 30 °C` · `~ (after you answer) + heat arrows into the glass`

**Metrics:** hot = room 30 °C · cold = glass 5 °C · flow = ? (after the reveal: room → glass)

**Interaction:** `predict`: "As the lemonade warms up, what moves?" Choices: (a) "Cold flows out of the glass into the room" (b) "Energy flows from the room into the glass" ✔ (c) "Energy flows out of the glass into the room" (d) "Nothing moves: drinks warm up on their own". Hint for (a): "Cold isn't a thing that moves. Something moves into the glass and makes it warmer. What could it be?" Hint for (c): "If the glass lost energy, it would get colder, not warmer." Hint for (d): "Its temperature rises, so its internal energy grows. That energy has to come from somewhere."

### Step 5 · Why hot to cold? · derive

**Title:** Heat is energy moving because of a temperature difference

**Scene:** The glass and table go. Two blocks touching side by side (`rect`, x 40–240 and 240–440, y 130–310), each with 9 particles (`counter`, r 12) in a 3 × 3 pattern. Left block labelled "Hot" / "fast particles", particles red (`error`) with long motion arrows; right block "Cold" / "slow particles", particles blue with short arrows. At the shared wall, a hot particle's arrow points straight at a cold particle. Under the blocks: `text` "bump at the wall", and an arrow (`segment`) labelled "heat", pointing from the hot block to the cold one. Right: a `panel` (x 470, w 300) titled "At the wall": "A fast particle bumps a slow one", "The fast one slows down", "The slow one speeds up", "Energy passes hot → cold", "Same temperature: no net flow" (highlighted).

**Body:**

Where two things touch, their particles bump into each other. When a fast particle hits a slow one, the fast one usually slows down and the slow one speeds up. Energy passes <b>from the hotter side to the colder side</b>.

When the temperatures are equal, particles still bump, but as much energy passes each way as the other. The flow stops.

Energy that moves because of a temperature difference is called <b>heat</b>. Like all energy, it is measured in joules (J).

**Callout (concept):** The chai gave about 55 000 J of heat to the room. The next lesson shows how to work out numbers like this.

**Changes:** `− glass and table` · `+ hot and cold blocks touching` · `+ particles bumping at the wall` · `+ panel: why heat flows hot to cold`

**Metrics:** hot = fast particles · cold = slow particles · flow = hot → cold

### Step 6 · Tea or bathtub? · predict

**Title:** Which holds more internal energy?

**Scene:** The blocks and panel go. Left: a small cup of tea (`polygon`, x 70–150, y 310–380) with a thermometer reading "90 °C" (red), labelled "Tea: 200 g, 90 °C". Right: a bathtub (`polygon`, x 300–740, y 250–380, on two feet) of water (blue) with a thermometer reading "40 °C", labelled "Bath water: 100 kg, 40 °C". A floor line (`segment`) under both. At the top: `text` "Which holds more internal energy?" (tone `unknown`). After the reveal: the question goes and two bars appear (outline `rect` 440 wide, x 170–610, with a filled `rect` inside) under the heading "Energy each gives out cooling to 20 °C": "Tea" 58 800 J (a 3-unit sliver) and "Bath" 8 400 000 J (full). The thermometers are shorter here (cup x 100, bath x 680) to leave room for the bars.

**Body:**

A cup of tea, 200 g at 90 °C. A bathtub of warm water, 100 kg at 40 °C. Which one holds more internal energy?

After the reveal:

<b>The bathtub, by far.</b> Each tea particle moves faster, but the bathtub has 500 times as many particles. Left to cool to a 20 °C room, the tea gives out 58 800 J; the bath gives out 8 400 000 J, over 140 times as much.

Yet if you poured the tea into the bath, heat would flow from the tea into the bath water. <b>Temperature</b>, not the amount of energy, decides which way heat flows.

**Changes:** `− blocks and panel` · `+ cup of tea at 90 °C` · `+ bathtub at 40 °C` · `~ (after you answer) + energy bars`

**Metrics:** hot = tea 90 °C · cold = bath 40 °C · flow = ? (after the reveal: tea → bath, if they touch)

**Interaction:** `predict`: "Which holds more internal energy?" Choices: (a) "The tea: it is much hotter" (b) "The bathtub" ✔ (c) "Both the same: they are both water" (d) "Neither: only boiling water has internal energy". Hint for (a): "Hotter means each particle moves faster on average. But how many particles does each one have?" Hint for (c): "Same stuff, but very different amounts and temperatures. Count the particles: 100 kg is 500 times 200 g." Hint for (d): "Every particle is always moving, so everything has internal energy, even ice."

### Step 7 · Three different ideas · insight

**Title:** Temperature, internal energy, heat

**Scene:** The cup, the bathtub and the bars go. A `table` (x 80, y 90, columns 190 / 360 / 90, header row): "Idea | What it means | Unit"; "Temperature | how fast the particles move, on average | °C"; "Internal energy | all the energy of all the particles | J"; "Heat | energy moving from hotter to colder | J". Under it: `text` "Tea: higher temperature." / "Bath: more internal energy." (tone `result`).

**Body:**

These three words are easy to mix up. <b>Temperature</b> is about each particle: how fast they move on average. It does not depend on how much stuff there is.

<b>Internal energy</b> is the total for all the particles, so more stuff holds more. <b>Heat</b> is energy on the move, flowing from a higher temperature to a lower one.

**Callout (warn):** Objects don't contain heat. They contain internal energy. "Heat" is the name for energy only while it is moving from a hotter thing to a colder one, like "rain" is water only while it is falling.

**Changes:** `− cup, bathtub and bars` · `+ table: temperature, internal energy, heat`

**Metrics:** hot = tea 90 °C · cold = bath 40 °C · flow = tea → bath

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. The cup of chai on the table at 25 °C, with the room thermometer at 25 °C, and no heat arrows; label "equal: no flow". On the right, a `panel` (x 470, w 300) titled "Rules": "Internal = kinetic + potential", "Heat: energy on the move", "Always hotter → colder", "Stops when temperatures match", "Measured in joules (J)".

**Body:**

- A thing's <b>internal energy</b> is the kinetic and potential energy of all its particles: Module 03's thermal store.
- <b>Temperature</b> tells you how fast its particles move on average.
- <b>Heat</b> is energy that moves because of a temperature difference, measured in joules.
- Heat always flows from <b>hotter to colder</b>, until the temperatures are equal.
- More stuff holds more internal energy: a warm bath holds far more than a hot cup of tea.

**Callout (next):** Next: why does the same sunshine make beach sand too hot to walk on, while the sea stays cool?

**Changes:** `− table` · `+ chai and room, both at 25 °C` · `+ rules panel`

**Metrics:** hot = chai 25 °C · cold = room 25 °C · flow = none: equal

## Recap

- Internal energy: the kinetic plus potential energy of all of an object's particles.
- Temperature: how fast the particles move on average; it doesn't depend on the amount of stuff.
- Heat: energy moving because of a temperature difference, measured in joules (J).
- Heat flows from hotter to colder and stops when the temperatures are equal.
- "Cold" never flows; objects hold internal energy, not heat.

## Practice

1. You hold an ice cube in your hand. Which way does heat flow? — **Answer:** from your hand into the ice — _Why:_ your hand is hotter, and heat always flows from hotter to colder.
2. A steel spoon stands in a bowl of hot dal and gets hot. What happened to the spoon's particles and to its internal energy? — **Answer:** its particles move faster, and its internal energy went up — _Why:_ heat flowed from the hotter dal into the colder spoon.
3. You pour two cups of water, each at 60 °C, into one jug. What is the temperature in the jug, and how does its internal energy compare with one cup's? — **Answer:** 60 °C, with twice the internal energy of one cup — _Why:_ temperature doesn't depend on the amount; internal energy is the total for all the particles.
4. An iron block and a wooden block have both been in the same room all night, at 22 °C. You put them side by side. Does heat flow between them? — **Answer:** no — _Why:_ they are at the same temperature, so as much energy passes each way as the other.
5. A cup of chai (200 g) gives the room 54 600 J as it cools from 90 °C to 25 °C. How much heat would a 400 g mug of the same chai give out cooling the same way, and which way would it flow? — **Answer:** 109 200 J, from the chai to the room — _Why:_ twice the chai has twice as many particles, so it gives out $2 \times 54\,600\ \text{J} = 109\,200$ J; heat flows from the hotter chai to the cooler room.

## Visuals needed

- `thermometer` (planned for `physics-2d`): tube, bulb and liquid column on a 0–100 °C scale with the reading above. Until the kit exists: `rect` tube, `segment` column, `counter` bulb, `text` reading.
- Cup, glass, bathtub (new, would suit the kit as `vessel`): outline with a liquid fill and optional handle or feet. Until then: `polygon`s.
- Heat arrow (would suit the kit): an arrow whose thickness follows the temperature gap. Until then: `segment` with `arrow: 'end'` and a varying `width`.
- `circle` + dashed `segment`s: the magnifier; particles as `counter`s, springs as open zigzag `polygon`s, motion arrows as `segment`s.
- `axes` + `plot`: the chai's cooling curve with a dashed room line.
- Energy bars: outline and filled `rect`s with `text`.
- `table`: temperature, internal energy, heat. `panel`: internal energy, the reason heat flows, the rules.

## Next up

`specific-heat`: heat is energy on the move; next you work out how much heat it takes to warm something, and why sand warms five times as fast as water.
