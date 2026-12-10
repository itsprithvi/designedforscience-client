---
id: hydroelectric-dam
module: cases
category: energy
uses: [potential-energy, power, efficiency]
title: Power from falling water
summary: A dam turns the energy of falling water into electricity. Work out how much power one cubic metre a second brings, and how much of it reaches the wires.
level: beginner
minutes: 6
requires: []
---

# Power from falling water

## Why this matters

About a sixth of the world's electricity comes from water falling through dams. How much power a dam makes comes down to three ideas from the course: lifted things store $E_p = mgh$, power is energy per second, and no machine is 100% efficient.

## Metrics (HUD)

| key  | label       | meaning                                     |
| ---- | ----------- | ------------------------------------------- |
| h    | Height      | how far the water falls to the turbine      |
| m    | Each second | mass of water going through every second    |
| Pin  | Power in    | energy the falling water brings each second |
| Pout | Electricity | electrical power out of the generator       |

Checked with python3: weight of 1000 kg $= 1000 \times 9.8 = 9800$ N; $E_p = 1000 \times 9.8 \times 100 = 980\,000$ J every second, so $P = 980$ kW. At 90%: $0.90 \times 980 = 882$ kW out, $980 - 882 = 98$ kW heat. A month: $882 \times 24 \times 30 = 635\,040$ kWh, $\div 300 = 2117$ homes (about 2,100). Slider $h = 10 \dots 200$ m in steps of 10: power in $9.8h$ kW (98 … 1960), electricity $8.82h$ kW (88.2 … 1764); 110 m gives 970.2 kW, 120 m gives 1058.4 kW, the first above 1000 kW. Homes (rounded to 100): 10 m → 200, 100 m → 2,100, 200 m → 4,200. Three Gorges about 22,500 MW $\div 0.882$ MW $= 25\,510$ times.

## Storyboard

Model for the whole case: 1 m³ of water (1000 kg) goes through every second; it falls $h$ from the lake's surface to the turbine; $g = 9.8$ m/s². The turbine and generator together are about 90% efficient (typical for a large hydro plant). Left half of the stage throughout: a dam seen from the side: a lake `polygon` (`blue`), a trapezoid dam wall (`polygon`, muted), a thick pipe `segment` through the dam's foot to a turbine house (`rect` with a `circle`), an outflow arrow, a ground line at y 400, labels "lake", "dam", "turbine" under it, and "1 m³ of water (1000 kg) every second" at the top left. A dashed line at the lake's level and a two-headed arrow "$h$ = 100 m" show the height (1.3 scene units per metre).

### Step 1 · A dam · problem

**Title:** How much electricity does the falling water make?

**Scene:** The dam with $h$ = 100 m. Right: a `panel` "What we know": "water falls $h$ = 100 m", "flow: 1 m³ = 1000 kg every second", "machines: about 90% efficient", "electrical power: ?" (highlighted).

**Body:**

A dam holds back a lake. Water runs down a pipe and spins a <b>turbine</b> (a wheel with blades) joined to a generator. Here the water falls 100 m, and 1 m³ of it, 1000 kg, goes through every second.

How much electrical power comes out?

**Changes:** `+ the dam, lake and turbine` · `+ what we know`

**Metrics:** h = 100 m · m = 1000 kg · Pin = ? · Pout = ?

### Step 2 · Power in · predict

**Title:** What does the water bring?

**Scene:** Under the panel: "power in: ? kW" (tone `unknown`); after the reveal "power in: 980 kW" (tone `result`).

**Body:**

Every second, 1000 kg of water drops 100 m on its way to the turbine. Take $g = 9.8$ m/s².

**Interaction:** `predict`

- Question: "How much power does the falling water bring to the turbine?"
- "100 kW: 1000 kg × 100 m" — hint: "Mass × height is not energy. Lifting or dropping something takes a force equal to its weight, $mg$, so you need $g$ = 9.8 m/s² too."
- "980 W" — hint: "980 J is what one kilogram gives up: $1 \times 9.8 \times 100$. But 1000 kg fall every second."
- "It depends on how the pipe bends" — hint: "$E_p = mgh$ only asks how far the water drops, not the path it takes on the way."
- "980 kW" ✓

**After the reveal:** "<b>980 kW</b>: 1000 kg falling 100 m gives up 980,000 J, and that happens every second. The next step works it through."

**Changes:** `+ the power in` · `~ (after you answer) its value`

**Metrics:** h = 100 m · m = 1000 kg · Pin = ? (after the reveal: 980 kW) · Pout = ?

### Step 3 · Energy each second · derive

**Title:** From height to power

**Scene:** − what we know. Right: a `panel` "Each second": "mass each second: 1000 kg", "weight: $1000 \times 9.8 = 9800$ N", "$E_p = mgh = 9800 \times 100$", "$E_p = 980\,000$ J every second", "$P = 980\,000 \text{ J} \div 1 \text{ s} = 980$ kW" (highlighted). Under it "units: J ÷ s = W" (muted).

**Body:**

Each cubic metre of water has a weight of $mg = 1000 \times 9.8 = 9800$ N. Falling 100 m, it gives up $E_p = mgh = 1000 \times 9.8 \times 100 = 980\,000$ J.

A new cubic metre falls every second. Power is energy per second: $P = E \div t = 980\,000 \text{ J} \div 1 \text{ s} =$ <b>980,000 W = 980 kW</b>.

**Callout (warn):** Don’t add the water’s speed at the bottom as extra energy. The water speeds up because its potential energy turns into kinetic energy: it is the same 980,000 J, counted once.

**Changes:** `− what we know` · `+ the power worked out`

**Metrics:** h = 100 m · m = 1000 kg · Pin = 980 kW · Pout = ?

### Step 4 · 90% efficient · derive

**Title:** What reaches the wires

**Scene:** Right: a `panel` "Turbine and generator": "power in: 980 kW", "efficiency: 90% $= 0.90$", "electricity: $0.90 \times 980 = 882$ kW" (highlighted), "heat: $980 - 882 = 98$ kW". Under it three bars on one scale: "power in: 980 kW" (`accent`), "electricity: 882 kW" (`result`), "heat: 98 kW" (`muted`).

**Body:**

Large water turbines and generators are some of the most efficient machines there are: about <b>90%</b> (a typical figure). Useful out = efficiency × total in: $0.90 \times 980 =$ <b>882 kW</b> of electricity.

The other 98 kW heats the turbine, the generator and the water, through friction and swirling water.

**Callout (insight):** Running all day for 30 days, 882 kW makes $882 \times 24 \times 30 = 635\,040$ kWh: enough for about 2,100 homes that each use 300 units a month.

**Changes:** `~ the working` · `+ bars: in, electricity, heat`

**Metrics:** h = 100 m · m = 1000 kg · Pin = 980 kW · Pout = 882 kW

### Step 5 · Raise the dam · explore

**Title:** Change the height of the fall

**Scene:** − the working. The lake's surface and the dam's top move with $h$. Right: two bars on one scale (0 to about 2000 kW): "power in: 980 kW" (`accent`) and "electricity: 882 kW" (`result`), with a dashed mark at "1000 kW" on the electricity bar. Under them "enough for about 2,100 homes" and "(each using 300 units a month)" (muted).

**Body:**

Drag the slider to change how far the water falls. The flow stays at 1000 kg every second.

Each second the water brings $mgh$, so the power grows in step with $h$: double the height, double the power. What height first gives more than 1000 kW of electricity?

**Interaction:** `slider` height from 10 to 200 m (step 10), start 100. The dam, both bars, the homes and the metrics update: power in $9.8h$ kW, electricity $8.82h$ kW, homes $8.82h \times 720 \div 300$ rounded to 100. The answer is 120 m (1058.4 kW).

**Changes:** `− the working` · `+ height you choose` · `+ bars: power in, electricity`

**Metrics:** h = live · m = 1000 kg · Pin = live · Pout = live

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The dam at 100 m. Right: a `panel` "Power from a dam": "power in $= mgh$ every second", "electricity = efficiency × power in", "more height or more flow: more power".

**Body:**

- Water falling a height $h$ gives up $E_p = mgh$: 1000 kg falling 100 m gives 980,000 J.
- With 1000 kg every second, that is $P = E \div t$ = 980 kW.
- At 90% efficiency, 882 kW reaches the wires; 98 kW heats the machines and the water.
- The power grows in step with the height and with the flow: 120 m is the first height on the slider above 1000 kW.
- Physics used: potential energy; power; efficiency.

**Callout (insight):** Big dams pass hundreds of cubic metres every second. China’s Three Gorges Dam can make about 22,500 MW, over 25,000 times this example.

**Changes:** `− the bars` · `+ the rules`

**Metrics:** h = 100 m · m = 1000 kg · Pin = 980 kW · Pout = 882 kW

## Visuals needed

- Dam: lake and wall `polygon`s whose top follows $h$, pipe `segment`, turbine house `rect` + `circle`, outflow arrow; height as a two-headed `segment` with a dashed level line.
- Bars on fixed scales: `rect`s with `text` labels.
