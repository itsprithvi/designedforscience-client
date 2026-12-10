---
id: what-is-energy
module: 03-energy
title: 'Energy: stores and transfers'
summary: A skater rolls down a ramp and up the other side. Follow her energy from store to store and find the one number that never changes.
level: beginner
minutes: 9
requires: [what-is-physics]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE]
---

# Energy: stores and transfers

## Why this matters

People say a battery is "out of energy" or a child is "full of energy", but what is energy, and where does it go? Physics treats energy as an amount you can track, like money moving between accounts. Once you can follow it from store to store, you can explain skate ramps, bicycles, phones and the Sun with one idea.

## Goals

1. Name the main energy stores and give an example of each (ticks at step 3)
2. Follow energy moving between stores as something happens (ticks at step 4)
3. Use the rule that the total energy stays the same (ticks at step 5)
4. Name the four ways energy moves: force, electric current, heating, radiation (ticks at step 7)

## Misconceptions this lesson fixes

- **Energy gets used up** → on a smooth ramp the skater climbs back to exactly 2 m; on a real ramp the "lost" energy is in the thermal store, and the total stays 980 J (steps 2 and 6).
- **Going faster at the bottom means she can go higher than she started** → her speed came from her height, so it can only buy back the same height (step 2).
- **Energy is a substance or a force** → it is an amount, measured in joules, that moves between stores (step 3).
- **When something stops, its energy has vanished** → after 10 crossings all 980 J is in thermal stores (step 6).

## Metrics (HUD)

| key   | label         | meaning                                     |
| ----- | ------------- | ------------------------------------------- |
| grav  | Gravitational | energy in the gravitational store, in J     |
| kin   | Kinetic       | energy in the kinetic store, in J           |
| therm | Thermal       | energy moved to thermal stores so far, in J |
| total | Total         | the three added up                          |

Model: skater and board 50 kg, ramp 2 m high, $g = 9.8\ \text{m/s}^2$. The formulas are not shown to learners; they come in later lessons. Gravitational store $= 50 \times 9.8 \times h = 490h$ J: 2 m → 980 J, 1 m → 490 J. With no friction, kinetic $= 980 - 490h$ J and speed $= \sqrt{2 \times 9.8 \times (2 - h)}$: 1 m → 4.43 m/s (4.4), 0 m → 6.26 m/s (6.3). Real ramp: 98 J (one tenth of 980 J) goes to thermal stores on each crossing, so after $n$ crossings the highest point is $(980 - 98n)/490 = 2 - 0.2n$ m: 1 → 1.8 m, 3 → 1.4 m, 5 → 1.0 m, 10 → 0 m. Apple: $0.1 \times 9.8 \times 1 = 0.98$ J, about 1 J. Cyclist: 6000 J − 5400 J = 600 J.

## Storyboard

### Step 1 · A skater lets go · problem

**Title:** Where does her speed come from?

**Scene:** On the left, a U-shaped skate ramp (`polygon`, x 40–400, curved surface from a top edge at y 140 down to y 380 and back up), with a dashed line across its top labelled "2 m" and "0 m" under its lowest point. A skater (`counter`, style `person`) stands still on the top left edge. On the right: `text` "Where does her speed" / "come from?" and a big "?" (tone `unknown`).

**Body:**

A skater stands at the top of a ramp 2 m high. She lets go. A second later she is zooming across the bottom, then rolling up the other side.

Nobody pushed her. So where did her speed come from? And why do skaters always slow down and stop in the end?

**Changes:** `+ skate ramp, 2 m high` · `+ skater at the top` · `+ the question`

**Metrics:** grav = ? · kin = ? · therm = ? · total = ?

### Step 2 · How high? · predict

**Title:** How high up the other side?

**Scene:** As step 1; the question on the right becomes "No friction, no air" (muted). Over the right edge of the ramp: `text` "how high?" (tone `unknown`). After the answer: a faint skater (alpha 0.4) appears on the right top edge, at 2 m, with "2 m ✓" (tone `result`).

**Body:**

Imagine a perfect ramp: nothing rubs, and there is no air to push back. The skater lets go from 2 m. How high does she get up the other side?

After the reveal:

<b>Exactly 2 m.</b> On a perfect ramp she rolls up to the height she started from, stops for a moment, and rolls back, again and again.

Height turned into speed, then speed turned back into height. Something was kept all the way through. Physics calls it <b>energy</b>.

**Changes:** `~ question → "No friction, no air"` · `+ "how high?" over the right edge` · `~ (after you answer) + faint skater at 2 m on the right`

**Metrics:** grav = ? · kin = ? · therm = ? · total = ?

**Interaction:** `predict`: "On a perfect ramp, she gets up the other side to…" Choices: (a) "less than 2 m: her energy gets used up on the way" (b) "exactly 2 m, where she started" ✔ (c) "more than 2 m: she's going so fast at the bottom" (d) "nowhere: she stops at the bottom". Hint for (a): "On a perfect ramp nothing rubs or pushes back, so nothing takes her energy away." Hint for (c): "Her speed at the bottom came from her height. It can buy back the same height, but not more." Hint for (d): "Nothing at the bottom pushes against her, so nothing stops her there."

### Step 3 · Energy stores · insight

**Title:** Energy is kept in stores

**Scene:** The "how high?" and the faint skater go; the skater stays on the top left. On the right a `panel` titled "Energy stores": "Kinetic: moving things", "Gravitational: things lifted up", "Elastic: stretched or squashed", "Chemical: food, fuel, batteries", "Thermal: warm things", "Nuclear: the centres of atoms". Under it: `text` "At the top: 980 J" (tone `result`).

**Body:**

<b>Energy</b> is an amount that physics keeps track of. You can't see it, but you can measure it. It is held in different <b>stores</b>, and it moves from store to store when things happen.

At the top, the skater's energy is in her <b>gravitational store</b>, because she is high up. Anything moving has energy in its <b>kinetic store</b>. Energy is measured in <b>joules</b> (J).

**Callout (concept):** Lifting a 100 g apple up 1 m puts about 1 J into its gravitational store. The skater and her board (50 kg) at the top of the 2 m ramp have 980 J.

**Changes:** `− "how high?"` · `+ list of energy stores` · `+ "At the top: 980 J"`

**Metrics:** grav = 980 J · kin = 0 J · therm = ? · total = ?

### Step 4 · Roll down · explore

**Title:** From one store to another

**Scene:** The list goes. On the right, three labelled bars (outline `polygon` 320 wide, x 440–760, with a filled `polygon` inside, 320 units = 980 J): "Gravitational" (blue), "Kinetic" (accent), "Thermal" (muted, empty here), each with its value in joules at the right end; below them "Total: 980 J". Above the ramp a readout `text`: "height 1 m · speed 4.4 m/s". The slider moves the skater down the left side of the ramp.

**Body:**

Drag the slider to roll the skater down. Watch the bars.

As she drops, energy moves from her gravitational store to her kinetic store: less height, more speed. Add the bars at any point and you always get <b>980 J</b>.

**Callout (concept):** Our model ignores friction and air for now. Step 6 puts them back.

**Changes:** `− list of stores` · `+ energy bars and total` · `+ height slider`

**Metrics:** grav = 490 J · kin = 490 J · therm = 0 J · total = 980 J (live: 2 m → 980 J / 0 J, speed 0 m/s; 0 m → 0 J / 980 J, speed 6.3 m/s)

**Interaction:** `slider`: "Skater's height (m)", 0 to 2 in steps of 0.1, starts at 1. The skater, the bars, the readout and the metrics update live.

### Step 5 · The trade · derive

**Title:** Every metre down moves 490 J

**Scene:** The bars and slider go. On the ramp, the skater at 1 m (labelled "1 m") with faint copies (alpha 0.35) at 2 m and 0 m, where the ramp's own "2 m" and "0 m" labels are. On the right a `table`: "Height | Gravitational | Kinetic | Total", rows "2 m | 980 J | 0 J | 980 J", "1 m | 490 J | 490 J | 980 J", "0 m | 0 J | 980 J | 980 J". Under it: `text` "Each 1 m down moves 490 J" / "from gravitational to kinetic."

**Body:**

Put three moments in a table. At 2 m, all 980 J is gravitational. At 1 m, it is split: 490 J and 490 J. At the bottom, all 980 J is kinetic.

Each metre she drops moves the same 490 J out of one store and into the other. Nothing is added and nothing is lost, so the total can't change: $490\ \text{J} + 490\ \text{J} = 980\ \text{J}$. Joules plus joules gives joules.

That is why she climbs back to exactly 2 m: at 2 m, all 980 J is back in the gravitational store.

**Callout (insight):** Every experiment ever done agrees: energy is never made from nothing and never destroyed. It only moves between stores. A later lesson tests this rule in detail.

**Changes:** `− bars and slider` · `+ faint skaters at 2 m and 0 m` · `+ table of the three moments`

**Metrics:** grav = 490 J · kin = 490 J · therm = 0 J · total = 980 J

### Step 6 · A real ramp · explore

**Title:** Where does the "lost" energy go?

**Scene:** The table and faint skaters go; the three bars and the total come back. A `toggle` picks a moment in a real ride, and the skater is drawn at her highest point for that crossing, with a readout above the ramp ("highest point: 1.8 m"):

- **Start:** top left, 2 m. Bars 980 J / 0 J / 0 J.
- **After 1 crossing:** right side, 1.8 m. 882 J / 0 J / 98 J.
- **After 5:** right side, 1.0 m. 490 J / 0 J / 490 J.
- **After 10:** stopped at the bottom, 0 m. 0 J / 0 J / 980 J.

**Body:**

On a real ramp the wheels rub and the air pushes back. Each time she crosses, about 98 J goes into the <b>thermal stores</b> of the wheels, the ramp and the air: they get a tiny bit warmer. (Some is carried off as sound, which ends up warming the air too.)

Switch through her ride. She reaches 1.8 m, then lower each time, and finally stops at the bottom. The thermal bar grows, and the total stays 980 J.

**Callout (warn):** Energy is never used up. When something "runs out of energy", the energy has moved, usually into thermal stores, spread out so thinly that it is hard to use again.

**Changes:** `− table` · `+ thermal store fills` · `+ four moments to switch between`

**Metrics:** grav = 882 J · kin = 0 J · therm = 98 J · total = 980 J (live: start 980 / 0 / 0; after 5: 490 / 0 / 490; after 10: 0 / 0 / 980)

**Interaction:** `toggle`: "Start", "After 1 crossing" (starts here), "After 5", "After 10". The skater, the readout, the bars and the metrics update.

### Step 7 · How energy moves · insight

**Title:** Four ways energy moves

**Scene:** The ramp and bars go. Four rows, each a `card` (store it starts in) → arrow (`segment`, labelled with the way it moves) → `card` (store it ends in):

- "Gravitational: skater high" → "by a force (Earth's pull)" → "Kinetic: skater fast"
- "Chemical: battery" → "by an electric current" → "Kinetic: toy car moving"
- "Thermal: hot cup of chai" → "by heating" → "Thermal: your hands"
- "Nuclear: the Sun" → "by radiation (light)" → "Thermal: the ground"

**Body:**

Energy moves from store to store in four ways: by a <b>force</b>, by an <b>electric current</b>, by <b>heating</b>, and by <b>radiation</b> such as light.

For the skater, Earth's pull (a force) moved energy from her gravitational store to her kinetic store. Each row shows one way energy can move.

**Callout (tip):** To describe anything that happens, say three things: which store the energy starts in, how it moves, and which store it ends in.

**Changes:** `− ramp and bars` · `+ four transfers, store → way → store`

**Metrics:** grav = 0 J · kin = 0 J · therm = 980 J · total = 980 J

### Step 8 · Down a hill · predict

**Title:** A bicycle rolling downhill

**Scene:** The rows go. On the left a hill (`polygon`): a flat top at y 150, a straight slope down to a flat bottom at y 380. A faint bicycle and rider (two `circle` wheels, `segment` frame, `counter` rider; alpha 0.35) on the top, and a solid one at the bottom, with "top: 6000 J" and "bottom" labels. On the right, the three bars on a 6000 J scale: "Gravitational 0 J", "Kinetic 5400 J", "Thermal ? J" (empty, tone `unknown`), and "Total: 6000 J". After the answer: the thermal bar fills to 600 J (32 units) and reads "600 J".

**Body:**

At the top of a hill, a cyclist and her bicycle have 6000 J in their gravitational store. She rolls down without pedalling. At the bottom, her kinetic store has 5400 J. How much energy went into thermal stores on the way?

After the reveal:

<b>600 J.</b> The total is still 6000 J, so $6000\ \text{J} - 5400\ \text{J} = 600\ \text{J}$ went into the thermal stores of the tyres, the road and the air.

**Changes:** `− transfer rows` · `+ hill with a cyclist` · `~ bars rescaled to 6000 J` · `~ (after you answer) thermal bar fills`

**Metrics:** grav = 0 J · kin = 5400 J · therm = ? · total = 6000 J (after the answer: therm = 600 J)

**Interaction:** `input`: "Energy moved to thermal stores: … J". Answer 600, tolerance 0. Hint for 11400: "You added the two. The total stays 6000 J, so take away what is in the kinetic store." Hint for 5400: "5400 J is in the kinetic store. How much of the 6000 J is missing from it?" Hint for 6000: "6000 J is the total. Most of it is in the kinetic store." Any other answer: "The total stays the same: start with 6000 J and take away the 5400 J in the kinetic store."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The hill goes. The skater on top of the ramp again, as in step 1, beside a `panel` of rules.

**Body:**

- <b>Energy</b> is measured in joules (J). It is held in <b>stores</b>: kinetic, gravitational, elastic, chemical, thermal, nuclear.
- When something happens, energy <b>moves</b> from one store to another.
- It moves by a force, an electric current, heating, or radiation.
- The <b>total</b> stays the same: energy is never made or used up.
- "Lost" energy usually ends up spread out in thermal stores.

**Callout (next):** Next: when a force moves something, it moves energy. How much? That amount is called work.

**Changes:** `− hill and bars` · `+ ramp and skater` · `+ recap card`

**Metrics:** grav = 980 J · kin = 0 J · therm = 0 J · total = 980 J

## Recap

- Energy: an amount measured in joules (J), kept in stores.
- Stores: kinetic, gravitational, elastic, chemical, thermal, nuclear.
- Ways it moves: by a force, an electric current, heating, radiation.
- The total never changes; energy only moves between stores.
- Wasted energy ends up spread out in thermal stores.

## Practice

1. Name the store: (a) a stretched rubber band, (b) a moving bus, (c) a hot cup of chai, (d) a phone battery. — **Answer:** (a) elastic, (b) kinetic, (c) thermal, (d) chemical — _Why:_ stretched → elastic, moving → kinetic, hot → thermal, battery → chemical.
2. A ball has 20 J in its gravitational store at the top of a drop. Ignoring air, how much is in its kinetic store just before it lands? — **Answer:** 20 J — _Why:_ all of the gravitational energy moves to the kinetic store, and the total stays 20 J.
3. A toy car's battery gives out 50 J. The car's kinetic store gains 15 J. Where did the rest go, and how much was it? — **Answer:** 35 J, into thermal stores (and a little sound) — _Why:_ 50 J − 15 J = 35 J; it warms the motor, the wheels and the air.
4. An electric kettle boils water. How does the energy arrive, and which store does it end up in? — **Answer:** by an electric current; mostly the thermal store of the water — _Why:_ the current carries energy to the heating element, which heats the water (a little also warms the kettle and the air).
5. A skater at 2 m has 980 J. On a real ramp, 98 J goes into thermal stores on each crossing. How high does she get after 3 crossings? — **Answer:** 1.4 m — _Why:_ 980 J − 3 × 98 J = 686 J is left; each metre of height holds 490 J, so 686 ÷ 490 = 1.4 m.

## Visuals needed

- `surface` (future kit `physics-2d`): a U-shaped skate ramp and a hill with a flat top and bottom. Until the kit exists: `polygon`.
- `body` (future kit): skater (`counter`, style `person`) placed on the ramp curve at a given height; bicycle from `circle` wheels, `segment` frame and a `counter` rider.
- Energy bars (new, would suit the kit): labelled horizontal bars for each store on a shared scale, with a total. Until then: outline and filled `polygon` rectangles + `text`.
- `table`: heights and the energy in each store.
- `card` + `segment` arrows: store → way → store transfer rows.
- `panel`: energy stores list; recap.

## Next up

`work`: forces move energy between stores; next you measure how much, as force × distance.
