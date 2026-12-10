---
id: energy-resources
module: 03-energy
title: 'Energy resources: from the Sun to your socket'
summary: You plug in your phone. Follow its energy back through wires, turbines and coal, all the way to the Sun, and find out which resources will never run out.
level: beginner
minutes: 9
requires: [efficiency]
curricula: [CBSE 10, ICSE 10, IGCSE]
---

# Energy resources: from the Sun to your socket

## Why this matters

Every time you charge a phone or switch on a fan, energy arrives through a socket. It doesn't start there. Following it backwards explains power stations, why coal will run out, why the wind won't, and why almost every chain ends at the Sun.

## Goals

1. Explain how most power stations turn a store of energy into an electric current (ticks at step 3)
2. Trace energy resources back to the Sun, and name the ones that don't come from it (ticks at step 4)
3. Use efficiency to see how much of a fuel's energy is wasted (ticks at step 5)
4. Sort resources into renewable and non-renewable, and compare them (ticks at step 7)

## Misconceptions this lesson fixes

- **Electricity comes from the socket (or the wires)** → the socket is only the end of a chain that starts in coal, water, wind, uranium or sunlight (steps 1–3).
- **Coal and oil have nothing to do with the Sun** → they are the remains of plants that grew in sunlight millions of years ago (step 4).
- **Burning fuel turns all its energy into electricity** → a coal power station turns only about 35% of it into electricity (step 5).
- **Nuclear is renewable because it doesn't burn anything** → uranium is mined and not replaced (step 6).
- **Renewable means you can have as much as you like, whenever you like** → solar gives nothing at night and wind stops in still air (step 7).
- **If energy is never used up, resources can't run out** → the energy is still there, but spread out as heat that we can't collect again (step 5).

## Metrics (HUD)

| key   | label      | meaning                                      |
| ----- | ---------- | -------------------------------------------- |
| res   | Resource   | the energy resource we are following         |
| store | Store      | the energy store it starts in                |
| renew | Renewable? | does nature replace it as fast as we use it? |
| eff   | Efficiency | useful energy out ÷ energy in × 100%         |

Checked numbers (round, for illustration, not measured data): coal power station about 35% efficient, so of 1000 J in the coal, $1000 \times 0.35 = 350$ J leaves as electrical energy and $1000 - 350 = 650$ J goes to thermal stores; $350 \div 1000 \times 100\% = 35\%$. From coal to a phone battery: power station about 35%, wires about 92%, charger about 85%, so $0.35 \times 0.92 \times 0.85 = 0.27$, about a quarter. Phone battery takes in about 50,000 J (about 14 Wh, a typical phone); coal needed $50{,}000 \times 4 = 200{,}000$ J; wasted $200{,}000 - 50{,}000 = 150{,}000$ J. Practice: gas station $900 \div 2000 = 45\%$, wasted 1100 J; solar panel $50 \times 0.2 = 10$ J each second, $50{,}000 \div 10 = 5000$ s, about 83 minutes. No national statistics are used; India's mix is described only in words (most electricity from coal, solar and wind growing fast).

## Storyboard

### Step 1 · Plug it in · problem

**Title:** Where does the energy in your socket come from?

**Scene:** On the right, a wall socket (`polygon` square, x 640–740, y 170–270, with three `circle` holes) and a cable (`segment`) down to a phone (`polygon` rect, x 665–715, y 330–420). To its left, a chain of three `card`s, each "?" (tone `unknown`), at x 110, 290 and 470, joined by arrows (`segment`) pointing right towards the socket. At the top: `text` "Where does this energy come from?" (tone `unknown`).

**Body:**

You plug your phone in, and energy flows into its battery. But the socket doesn't make energy: it is the end of a long chain.

Where does that chain start? Behind the wall are wires. The wires lead to a power station, many kilometres away. And the power station gets its energy from…?

**Changes:** `+ socket, cable and phone` · `+ a chain of unknowns`

**Metrics:** res = ? · store = ? · renew = ? · eff = ?

### Step 2 · The power station · insight

**Title:** Most power stations spin a turbine

**Scene:** The socket and phone go. Six `card`s in a snake, joined by arrows with short labels. Top row, left to right: "Coal: chemical store" → "burns" → "Boiler: hot steam" → "pushes" → "Turbine: kinetic store". An arrow down: "turns". Bottom row, right to left: "Generator: current" → "current" → "Wires and pylons" → "current" → "Your socket".

**Body:**

In a coal power station, coal burns and boils water. The steam rushes through a <b>turbine</b>, a wheel of blades, and makes it spin. The turbine turns a <b>generator</b>, which makes an electric current. Wires carry the current to your home.

Follow the stores you met at the start of this module: <b>chemical</b> in the coal, <b>thermal</b> in the steam, <b>kinetic</b> in the turbine, then carried away by an electric current.

**Changes:** `− socket and phone` · `+ the chain inside a coal power station`

**Metrics:** res = Coal · store = Chemical · renew = ? · eff = ?

### Step 3 · Other stations · explore

**Title:** Different starts, same ending

**Scene:** The same snake. A `toggle` changes the first two cards and the arrows after them; the turbine, generator, wires and socket stay. A caption under the snake: "turbine → generator → wires: the same every time".

- **Coal:** "Coal: chemical store" → "burns" → "Boiler: hot steam" → "pushes".
- **Nuclear:** "Uranium: nuclear store" → "atoms split" → "Reactor: hot steam" → "pushes".
- **Hydro:** "Dam: gravitational" → "falls" → "Rushing water: kinetic" → "pushes".
- **Wind:** "Wind: kinetic store" → "blows" → "Big blades catch it" → "turn".

**Body:**

Switch between four kinds of power station. Each starts with a different store, but almost all of them end the same way: something <b>spins a turbine</b>, the turbine turns a generator, and wires carry the current away.

Solar panels are the odd one out. They have no turbine: sunlight falling on them makes an electric current directly.

**Changes:** `+ toggle: coal, nuclear, hydro, wind` · `+ caption: the same ending`

**Metrics:** res = Coal · store = Chemical · renew = ? · eff = ? (live: nuclear → Uranium, Nuclear; hydro → Water in a dam, Gravitational; wind → Wind, Kinetic)

**Interaction:** `toggle`: "Coal" (starts here), "Nuclear", "Hydro", "Wind". The first two cards, their arrows and the res and store metrics update.

### Step 4 · Back to the Sun · predict

**Title:** Which one did not get its energy from the Sun?

**Scene:** The snake goes. On the left the Sun (`circle`, r 60, tone `accent`, filled) with "the Sun" under it. On the right four `card`s: "Coal", "Hydro", "Wind", "Nuclear". After the answer: arrows (`segment`, tone `accent`) from the Sun to the first three, and their cards grow a reason: "Coal: plants grew in sunlight", "Hydro: sunshine lifts water up", "Wind: sunshine warms air unevenly"; the Nuclear card turns tone `error`: "Nuclear: made in old stars".

**Body:**

Keep following the chains backwards. Three of these four resources got their energy from the Sun. Which one did not?

After the reveal:

<b>Nuclear.</b> Uranium was made in exploding stars long before the Earth formed. The other three lead back to the Sun.

Coal formed from plants that grew in sunlight millions of years ago. The Sun lifts water into the sky (it evaporates, then falls as rain on hills) and that fills the dams. And the Sun warms land and sea unevenly, which makes the air move: wind.

**Changes:** `− the power station chain` · `+ the Sun and four resources` · `~ (after you answer) + arrows from the Sun`

**Metrics:** res = ? · store = ? · renew = ? · eff = ?

**Interaction:** `predict`: "Which one did NOT get its energy from the Sun?" Choices: (a) "Coal: it comes out of the ground" (b) "Hydro: water runs downhill by itself" (c) "Wind" (d) "Nuclear" ✔. Hint for (a): "Coal is made from plants that lived millions of years ago. Where did those plants get their energy?" Hint for (b): "Water only runs downhill after something has lifted it up. What carries water up into the sky?" Hint for (c): "Wind blows because some places are warmer than others. What warms them?"

### Step 5 · Where coal goes · derive

**Title:** Only about a third becomes electricity

**Scene:** The Sun and cards go. A Sankey-style energy arrow (`polygon`s), 100 units wide for 1000 J: "1000 J in the coal" enters on the left (x 60–300). At x 300 it splits: a 35-unit band goes straight on to the right, "350 J electrical: useful"; a 65-unit band bends down, "650 J thermal: wasted" / "(hot gases, cooling towers)". On the right a `panel` "Efficiency": "useful ÷ total × 100%", "$\dfrac{350\ \text{J}}{1000\ \text{J}} \times 100\% = 35\%$".

**Body:**

Burning fuel to boil water wastes a lot. In a typical coal power station, for every 1000 J of energy in the coal, only about 350 J leaves as electrical energy. The other 650 J heats the air and the water in the cooling towers.

Efficiency is useful energy out ÷ energy in × 100%: $\dfrac{350\ \text{J}}{1000\ \text{J}} \times 100\% = 35\%$. Joules cancel, leaving a percentage.

The 650 J is not destroyed. But it is <b>spread out</b> as warm air and water, and nobody can collect it again. That is why a resource can run out even though energy never does.

**Callout (concept):** These are round numbers for a typical station. Newer stations do a little better; none come close to 100%.

**Changes:** `− the Sun and cards` · `+ energy arrow: 1000 J in, 350 J out` · `+ efficiency working`

**Metrics:** res = Coal · store = Chemical · renew = ? · eff = 35%

### Step 6 · Will it run out? · explore

**Title:** Renewable or not?

**Scene:** The energy arrow and panel go. Eight `card`s in two rows: "Coal", "Wind", "Natural gas", "Solar" / "Biofuel", "Uranium (nuclear)", "Hydro", "Oil". Under them a `text` "Renewable = ?" (tone `unknown`). A tapped renewable card turns tone `result` with a ✓. When all four are found, the others turn `muted` and the text becomes "Renewable: nature replaces it as fast as we use it" (tone `result`).

**Body:**

A <b>renewable</b> resource is one that nature replaces as fast as we use it. Sunshine comes back every morning; rain refills the dams; new crops grow every year.

A <b>non-renewable</b> resource took millions of years to form, or can't be made again at all. Once we use it, it's gone. Tap every renewable resource.

**Changes:** `− energy arrow` · `+ eight resource cards` · `~ cards light up as you tap`

**Metrics:** res = ? · store = ? · renew = ? · eff = ? (when all four are found: renew = 4 of 8)

**Interaction:** `tap` (many): "Tap every renewable resource". Answer: Wind, Solar, Biofuel, Hydro. Hint for Coal, Natural gas or Oil: "These formed from living things over millions of years. We burn them far faster than they form." Hint for Uranium: "Nuclear power burns nothing, but uranium is dug out of the ground and isn't replaced." Each correct tap turns its card green; finding all four reveals the definition.

### Step 7 · Compare them · insight

**Title:** Every resource has a catch

**Scene:** The cards go. A `table` "Resource | Renewable? | Burns fuel? | Works any time?": Coal | no | yes | yes; Natural gas | no | yes | yes; Nuclear | no | no | yes; Hydro | yes | no | if it rains; Wind | yes | no | only when windy; Solar | yes | no | only in daylight; Biofuel | yes | yes | yes.

**Body:**

Burning coal, gas and biofuel gives out carbon dioxide, which warms the planet; with biofuel, new crops take some of it back in. Coal and gas will run out. Solar and wind never run out, but they come and go with the weather and the time of day.

In India, most electricity still comes from burning coal, while solar and wind are growing fast. Every country uses a <b>mix</b>, so that something is always working.

**Callout (warn):** Renewable doesn't mean problem-free. Solar panels give nothing at night, wind turbines stop in still air, and big dams flood valleys. Non-renewable doesn't mean useless: it is often there exactly when we need it.

**Changes:** `− resource cards` · `+ comparison table`

**Metrics:** res = ? · store = ? · renew = 4 of 7 · eff = ?

### Step 8 · Phone from coal · predict

**Title:** How much coal energy charges your phone?

**Scene:** The table goes. A row of `card`s joined by arrows: "Coal: ? J" (tone `unknown`) → "Power station" → "Wires" → "Charger" → "Battery: 50,000 J" (tone `result`). Short arrows (`segment`, tone `muted`) point down from the power station, wires and charger to `text` "wasted as heat on the way". Above: `text` "About $\tfrac14$ of the coal's energy reaches the battery". After the answer: the first card becomes "Coal: 200,000 J" and the heat text becomes "150,000 J wasted as heat on the way".

**Body:**

A full charge puts about 50,000 J into your phone's battery. Suppose the electricity comes from coal. The power station, the wires and the charger each waste some, so only about a quarter of the coal's energy reaches the battery.

How much energy did the coal have to give out?

After the reveal:

<b>200,000 J.</b> A quarter of it is 50,000 J, so the whole is $4 \times 50{,}000\ \text{J} = 200{,}000\ \text{J}$. The other 150,000 J warmed the power station, the wires and the charger. That is roughly 10 g of coal for one charge.

**Changes:** `− table` · `+ chain from coal to your phone` · `~ (after you answer) coal card filled in`

**Metrics:** res = Coal · store = Chemical · renew = No · eff = about 25%

**Interaction:** `input`: "Energy from the coal: … J". Answer 200000, tolerance 0. Hint for 12500: "You took a quarter of 50,000 J. But 50,000 J is the quarter that arrived. What is the whole?" Hint for 50000: "That is what reaches the battery. The coal had to give out more, because most is wasted." Hint for 150000: "That is the part that was wasted. Add the 50,000 J that reached the battery." Any other answer: "50,000 J is a quarter of the coal's energy. Multiply by 4 to get the whole."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The chain goes. The Sun on the left again, beside a `panel` of rules.

**Body:**

- Most power stations use a store of energy to <b>spin a turbine</b>, which turns a generator; solar panels make a current directly.
- Coal, oil, gas, wind, hydro, biofuel and food all trace back to the <b>Sun</b>. Nuclear does not.
- Burning fuel is wasteful: a coal station is only about 35% efficient.
- <b>Renewable</b> resources are replaced by nature; non-renewable ones run out.
- Every resource has a catch, so countries use a mix.

**Callout (next):** Next: much of our energy ends up in thermal stores. What is that, really? Look inside solids, liquids and gases at their jiggling particles.

**Changes:** `− the chain` · `+ the Sun` · `+ recap card`

**Metrics:** res = ? · store = ? · renew = ? · eff = ?

## Recap

- Power stations: a store of energy spins a turbine, which turns a generator; solar panels skip the turbine.
- Almost every resource traces back to the Sun; nuclear (and geothermal and tidal) do not.
- Burning fuel wastes most of its energy as heat: about 35% efficient for coal.
- Renewable: replaced by nature as fast as we use it (solar, wind, hydro, biofuel).
- Non-renewable: coal, oil, natural gas, uranium. Every resource has a catch, so we use a mix.

## Practice

1. Which store does each start in? (a) coal, (b) water behind a dam, (c) wind, (d) uranium. — **Answer:** (a) chemical, (b) gravitational, (c) kinetic, (d) nuclear — _Why:_ fuel → chemical, high water → gravitational, moving air → kinetic, atoms' centres → nuclear.
2. Renewable or not: natural gas, solar, sugarcane biofuel, uranium? — **Answer:** no, yes, yes, no — _Why:_ gas and uranium are not replaced; sunshine returns every day and sugarcane regrows every year.
3. Trace the energy in a wind turbine's electricity back to the Sun. — **Answer:** Sun → warms land and sea unevenly → air moves (wind, kinetic store) → spins the turbine → generator → electric current — _Why:_ wind is air moving from cooler places towards warmer ones, so its energy came from sunshine.
4. A gas power station takes in 2000 J from gas and gives out 900 J of electrical energy. What is its efficiency, and how much is wasted? — **Answer:** 45%, 1100 J — _Why:_ 900 ÷ 2000 × 100% = 45%; 2000 J − 900 J = 1100 J goes to thermal stores.
5. A small solar panel receives 50 J of sunlight each second and is 20% efficient. How long does it take to put 50,000 J into a phone battery (ignore other losses)? — **Answer:** 5000 s, about 83 minutes — _Why:_ 20% of 50 J is 10 J each second; 50,000 J ÷ 10 J = 5000 s, and 5000 ÷ 60 ≈ 83 minutes.

## Visuals needed

- Socket and phone: `polygon` rects, `circle` holes, a `segment` cable.
- Energy chain: `card`s joined by labelled `segment` arrows, in a snake; first two cards switch with a toggle.
- The Sun: a filled `circle` with arrows to resource cards.
- Sankey-style energy arrow (new, would suit a future kit as `sankey`): bands whose width follows the energy, splitting into useful and wasted, with a curved band; until then `polygon`s with arrowheads.
- Tap cards: eight `card`s that change tone when tapped.
- `table`: comparison of resources. `panel`: efficiency working; recap.

## Next up

`particle-model`: much of the energy we use ends up spread out in thermal stores; next you look inside matter to see what solids, liquids and gases are made of.
