---
id: solar-panel-roof
module: cases
category: energy
uses: [power, efficiency, electrical-power]
title: How many solar panels does a home need?
summary: Sunlight pours about 1000 W onto every square metre of a roof. Work out how much of it a panel turns into electricity, and how many panels cover a home's monthly units.
level: beginner
minutes: 6
requires: []
---

# How many solar panels does a home need?

## Why this matters

More and more roofs carry dark blue solar panels. Before buying them, a family wants to know: how many do we need? Three ideas from the course answer it: power is energy per second, no machine is 100% efficient, and the bill counts kilowatt-hours.

## Metrics (HUD)

| key | label       | meaning                                          |
| --- | ----------- | ------------------------------------------------ |
| pp  | One panel   | electrical power from one panel in full sunlight |
| n   | Panels      | how many panels are on the roof                  |
| P   | Total power | electrical power from all the panels in full sun |
| E   | Per month   | electrical energy the panels make in 30 days     |

Checked with python3: sunlight on one 2 m² panel $1000 \times 2 = 2000$ W; at 20%, $0.20 \times 2000 = 400$ W out, 1600 W heats the panel. Per day: $400 \text{ W} \times 5 \text{ h} = 2000$ Wh $= 2$ kWh; per month $2 \times 30 = 60$ kWh. Home: $300 \div 30 = 10$ kWh a day, $10 \div 2 = 5$ panels, $5 \times 400 = 2000$ W $= 2$ kW, roof area $5 \times 2 = 10$ m². Slider: $n$ panels make $60n$ kWh a month ($n = 1 \dots 10$: 60 … 600). Current at noon: $2000 \div 230 = 8.70$ A. Bill: $300 \times ₹7 = ₹2{,}100$. Trap: $400 \text{ W} \times 12 \text{ h} \times 30 = 144$ kWh per panel, $300 \div 144 = 2.1$ panels. Day curve (step 4): $1000 \sin^3(\pi(t - 6)/12)$ W/m² from 6 to 18 h; its area is $1000 \times 12 \times \frac{4}{3\pi} = 5093$ Wh/m², about 5 full-sun hours.

## Storyboard

Model for the whole case: typical values for a sunny place. Full sunlight on a panel is about 1000 W per m²; a panel is 2 m² and 20% efficient; over a day the panel collects about as much as 5 hours of full sun. Ignore the small losses in the wires and in the inverter (the box that turns the panels' output into 230 V mains). Left half of the stage throughout: a house (walls `rect`, a door, a ground line at y 380) with a trapezoid roof (`polygon`), ten panel slots on the roof in two rows of five (dashed outlines when empty, filled `blue` when a panel is there), and the Sun (`circle`, `accent`) at the top right of the house with two ray arrows towards the roof. "sunlight: about 1000 W per m²" at the top left.

### Step 1 · Panels on a roof · problem

**Title:** How many panels does this home need?

**Scene:** The house, all ten slots empty (dashed), "? panels" above the roof (tone `unknown`). Right: a `panel` "What we know": "home uses 300 kWh a month", "sunlight: about 1000 W per m²", "one panel: 2 m², 20% efficient", "panels needed: ?" (highlighted).

**Body:**

This home uses about <b>300 units a month</b>. One unit is one kilowatt-hour (kWh), so that is 10 kWh a day.

Each solar panel is about 2 m² and turns about 20% of the sunlight on it into electricity. How many panels does the roof need?

**Changes:** `+ a house with an empty roof` · `+ what we know`

**Metrics:** pp = ? · n = ? · P = ? · E = ?

### Step 2 · One panel · predict

**Title:** What does one panel give?

**Scene:** One slot filled with a panel. Under the "What we know" panel: "one panel in full sun: ? W" (tone `unknown`). After the reveal it reads "one panel in full sun: 400 W" (tone `result`).

**Body:**

Full sunlight brings about 1000 W to every square metre. One panel covers 2 m² and is 20% efficient.

**Interaction:** `predict`

- Question: "How much electrical power does one panel give in full sun?"
- "2000 W: all the sunlight that lands on it" — hint: "That is the sunlight going in. A panel is only about 20% efficient, so most of it never becomes electricity."
- "1000 W: sunlight is 1000 W" — hint: "1000 W lands on each square metre. The panel is 2 m², and only 20% of the light becomes electricity."
- "200 W: 20% of 1000 W" — hint: "Close! But 1000 W is for one square metre, and the panel covers 2 m²."
- "400 W" ✓

**After the reveal:** "<b>400 W</b>: 20% of the 2000 W of sunlight on the panel. The next step follows the rest."

**Changes:** `+ one panel` · `~ (after you answer) its power`

**Metrics:** pp = ? (after the reveal: 400 W) · n = 1 · P = ? · E = ?

### Step 3 · Useful out · derive

**Title:** Where the sunlight goes

**Scene:** − the "What we know" panel. Right: a `panel` "One panel in full sun": "sunlight in: $1000 \times 2 = 2000$ W", "efficiency: 20% $= 0.20$", "useful out: $0.20 \times 2000 = 400$ W" (highlighted), "wasted: $2000 - 400 = 1600$ W". Under it three bars on one scale: "sunlight in: 2000 W" (`accent`), "electricity: 400 W" (`result`), "heats the panel: 1600 W" (`muted`).

**Body:**

The sunlight brings $1000 \times 2 = 2000$ W to the panel. Efficiency is useful out ÷ total in, so useful out = efficiency × total in: $0.20 \times 2000 =$ <b>400 W</b> of electricity.

The other 1600 W is not lost: it warms the panel and the air around it. That is why panels feel hot on a sunny day.

**Callout (concept):** $400 + 1600 = 2000$ W: energy in equals energy out. Efficiency only says how much of it is useful.

**Changes:** `− what we know` · `+ the panel's power worked out` · `+ bars: in, useful, wasted`

**Metrics:** pp = 400 W · n = 1 · P = 400 W · E = ?

### Step 4 · Hours of sun · derive

**Title:** From watts to units

**Scene:** − the panel and bars. Right: `axes` "time of day (h)" from 6 to 18 against "sunlight (W per m²)" from 0 to 1000; a curve rising from zero at 6 h to 1000 at noon and back to zero at 18 h (`accent`). A dashed rectangle from 9.5 h to 14.5 h at 1000 W per m², labelled "5 full-sun hours: same area". Under the graph a `panel` "One panel": "a day: $400 \text{ W} \times 5 \text{ h} = 2$ kWh", "a month: $2 \times 30 = 60$ kWh" (highlighted).

**Body:**

The Sun is only near full strength around noon. Over a whole day, a panel collects about as much as <b>5 hours of full sun</b> (a typical figure for sunny places, much of India included).

Energy = power × time: $400 \text{ W} \times 5 \text{ h} = 2000$ Wh $= 2$ kWh a day. In 30 days, one panel makes $2 \times 30 = 60$ kWh: 60 units.

**Callout (warn):** Daylight lasts about 12 hours, but don't multiply by 12. That gives $400 \times 12 \times 30 = 144$ kWh a month, more than twice the truth. Morning and evening sunlight is weak and slanted, and some days are cloudy.

**Changes:** `− bars` · `+ sunlight through the day` · `+ one panel's energy a day and a month`

**Metrics:** pp = 400 W · n = 1 · P = 400 W · E = 60 kWh

### Step 5 · Fill the roof · explore

**Title:** Add panels until the home is covered

**Scene:** − the graph. The roof shows the chosen number of panels (the rest dashed). Right: two bars on one scale (0 to 600 kWh): "panels make: 60 kWh a month" (`result`, grows) and "home uses: 300 kWh a month" (`given`, fixed), with a dashed line at 300 kWh. Under them "1 panel × 400 W = 0.4 kW" and "covers 20% of the home's units".

**Body:**

Drag the slider to put panels on the roof. Each one adds 400 W in full sun and 60 kWh a month.

Find the smallest number of panels that makes as many units as the home uses.

**Interaction:** `slider` panels from 1 to 10 (step 1), start 2. The roof, both readouts and the green bar update: energy $= 60n$ kWh, power $= 0.4n$ kW, covers $60n \div 300$ (at 5 panels "covers all of the home's units", then "all covered, 60 kWh spare" … "300 kWh spare" at 10).

**Changes:** `− graph` · `+ panels you choose` · `+ bars: panels make, home uses`

**Metrics:** pp = 400 W · n = live · P = live · E = live

### Step 6 · Five panels · derive

**Title:** Five panels: 2 kW

**Scene:** The roof with 5 panels (the bottom row). Right: a `panel` "The home's roof": "needed a day: $300 \div 30 = 10$ kWh", "one panel a day: 2 kWh", "panels: $10 \div 2 = 5$" (highlighted), "$5 \times 400$ W $= 2000$ W $= 2$ kW", "roof area: $5 \times 2 = 10$ m²", "at noon: $I = 2000 \div 230 \approx 8.7$ A".

**Body:**

The home needs 10 kWh a day and one panel makes 2 kWh, so it needs $10 \div 2 =$ <b>5 panels</b>: 2 kW of panels on 10 m² of roof.

At noon the inverter sends 2000 W into the home's 230 V wiring. From $P = V \times I$, the current is $2000 \div 230 \approx 8.7$ A: about the same as a geyser draws.

**Callout (insight):** Those 300 units would cost about ₹2,100 a month at a typical ₹7 a unit. In practice installers add a little extra for losses and cloudy weeks.

**Changes:** `− slider and bars` · `+ the count worked out` · `+ the current at noon`

**Metrics:** pp = 400 W · n = 5 · P = 2 kW · E = 300 kWh

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The house with 5 panels. Right: a `panel` "Sizing solar panels": "power = sunlight × area × efficiency", "energy = power × full-sun hours", "panels = units needed ÷ units/panel".

**Body:**

- One 2 m² panel at 20%: $0.20 \times 2000 = 400$ W in full sun; the rest heats the panel.
- Energy = power × time: about 5 full-sun hours a day gives 2 kWh, or 60 kWh a month.
- 300 units a month ÷ 60 = 5 panels = 2 kW, sending about 8.7 A at 230 V at noon.
- Use full-sun hours, not hours of daylight.
- Physics used: power; efficiency; electrical power.

**Callout (insight):** In a cloudier place with 3 full-sun hours a day, each panel makes only 36 kWh a month, and the same home needs 9 panels.

**Changes:** `− the working` · `+ the sizing rules`

**Metrics:** pp = 400 W · n = 5 · P = 2 kW · E = 300 kWh

## Visuals needed

- House: walls and door `rect`s, roof a trapezoid `polygon`, ground `segment`; panels: four-cornered `polygon`s on the roof (dashed when empty); Sun: filled `circle` with ray `segment`s.
- Bars on fixed scales: `rect`s with `text` labels; sunlight through the day: `axes` + `plot` with a dashed `polygon` on the frame.
