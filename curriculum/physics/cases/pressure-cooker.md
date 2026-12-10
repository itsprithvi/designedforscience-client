---
id: pressure-cooker
module: cases
category: home
uses: [gas-pressure-and-volume, latent-heat]
title: How a pressure cooker cooks faster
summary: Boiling water in a pan is stuck at 100 °C. Seal the lid, trap the steam, and the water boils at about 120 °C. Here is how the whistle sets the temperature.
level: beginner
minutes: 6
requires: []
---

# How a pressure cooker cooks faster

## Why this matters

In many kitchens the pressure cooker's whistle is the sound of dinner. It cooks dal, rice and beans in a fraction of the time an open pan takes, on the same flame. Two ideas from the course explain it: boiling uses latent heat, and trapped gas pushes harder.

## Metrics (HUD)

| key | label         | meaning                              |
| --- | ------------- | ------------------------------------ |
| p   | Pressure      | the pressure on the water            |
| T   | Boiling point | the temperature at which water boils |

## Storyboard

Pictures: an open pan or a pressure cooker on a flame, drawn from `rect`s and `polygon`s (pot tone `muted`, water tone `blue`, flame triangles tone `accent`); the cooker has a lid, a handle and a whistle (`rect`, tone `error`) on top. A thermometer beside each pot: a `rect` tube with a `counter` bulb and a liquid column (tone `error`), 4 scene units per °C, ticks at 100 and 120 °C, its reading above it. Boiling points at each pressure are measured values for water.

### Step 1 · Pan or cooker · problem

**Title:** Why does dal cook faster in a pressure cooker?

**Scene:** Left: an open pan of water on a flame, steam rising, thermometer at "100 °C", "open pan" below. Right: a pressure cooker on the same flame, thermometer reading "? °C" (tone `unknown`), "pressure cooker" below.

**Body:**

Dal takes far longer to cook in an open pan than in a pressure cooker, even on the same flame. In the pan, the water boils at <b>100 °C</b>.

Inside the sealed cooker the water boils too. How hot is it in there, and why does that cook food faster?

**Changes:** `+ open pan at 100 °C` · `+ pressure cooker at ? °C`

**Metrics:** p = ? · T = ?

### Step 2 · Stuck at 100 °C · insight

**Title:** A bigger flame doesn't make boiling water hotter

**Scene:** − the cooker. The pan (left) with a taller flame and more steam; its thermometer still at "100 °C". `panel` (right, title "Open pan"): "water warms up to 100 °C", "then the temperature stops rising", "the flame's energy turns water into steam", "1 kg of steam: $2\,260\,000$ J".

**Body:**

Heat a pan of water and its temperature climbs until it boils. Then it stops rising, as on the flat part of the heating curve. The flame's energy now pulls water particles apart into steam: <b>latent heat</b>.

Each kilogram of steam takes about 2 260 000 J. Turn the flame up and you make steam faster, but the water stays at 100 °C.

**Callout (warn):** In an open pan, a bigger flame means more steam, not hotter water. Boiling water at normal air pressure stays at about 100 °C however hard you heat it.

**Changes:** `− cooker` · `~ bigger flame, more steam` · `+ panel: where the energy goes`

**Metrics:** p = 101 kPa · T = 100 °C

### Step 3 · Your guess · predict

**Title:** How hot inside the cooker?

**Scene:** As step 1.

**Body:**

The cooker's lid seals in the steam. Only when the whistle lifts can any escape.

**Interaction:** `predict`

- Question: "When the cooker whistles, how hot is the boiling water inside?"
- "100 °C: boiling water is always 100 °C" — hint: "100 °C is the boiling point at normal air pressure, about 101 kPa. The sealed lid traps the steam and raises the pressure."
- "About 120 °C" ✓
- "About 200 °C: double the pressure, double the temperature" — hint: "Pressure and boiling point do not grow in step. Doubling the pressure raises the boiling point by about 20 °C."
- "As hot as the flame: hundreds of degrees" — hint: "While there is water inside, it keeps boiling. Boiling uses up the extra energy, so the temperature stays at the boiling point."

**After the reveal:** "<b>About 120 °C</b>. The trapped steam roughly doubles the pressure, and at that pressure water boils 20 °C hotter." The cooker's thermometer rises to "120 °C" (tone `result`).

**Changes:** `~ (after you answer) the cooker's thermometer`

**Metrics:** p = ? · T = ? (after the reveal: T = 120 °C)

### Step 4 · The whistle · derive

**Title:** The whistle sets the pressure

**Scene:** Left: the cooker, with steam particles (`counter`s) in the space above the water and labels "whistle: 100 g" and "vent: 3.5 mm across". Right: `panel` (title "How much pressure?"): "whistle: $W = 0.1 \times 9.8 = 0.98$ N", "vent: $A \approx 9.6 \times 10^{-6}$ m²", "extra $p = \dfrac{F}{A} = \dfrac{0.98}{9.6 \times 10^{-6}}$", "$\approx 102\,000$ Pa $\approx 100$ kPa", "inside: $101 + 100 \approx 200$ kPa", "measured: water boils at about 120 °C".

**Body:**

A steam bubble can only grow inside water if its particles push out as hard as the water is pushed in. With more pressure on top, they need more energy: a <b>higher temperature</b>.

A typical whistle, about 100 g, sits on a vent about 3.5 mm across. It lifts when the steam pushes harder than its weight: about 100 kPa extra, so about 200 kPa inside. Measured, water boils there at about 120 °C.

**Callout (concept):** The steam is a gas trapped in a fixed space. As more water boils, more particles hit the walls, harder and more often: the pressure rises until the whistle lifts.

**Changes:** `− pan` · `+ steam particles` · `+ the whistle's pressure worked out`

**Metrics:** p = 200 kPa · T = 120 °C

### Step 5 · Change the pressure · explore

**Title:** Boiling point and pressure

**Scene:** Left: graph (`axes`, pressure 50–200 kPa, boiling point 80–125 °C) with the measured curve (`plot`) and a `point` that follows the slider. Right: a thermometer at the boiling point, "… kPa" and "boils at … °C" beside it, and a line saying where you would find that pressure.

**Body:**

Drag the pressure. In Leh, a town about 3,500 m up in the mountains, the air pressure is about 66 kPa: water boils at about 88 °C, and dal takes even longer.

At sea level, 101 kPa gives 100 °C. In the cooker, about 200 kPa gives about 120 °C.

**Interaction:** `slider` pressure, 60 to 200 kPa, step 1, start 101. The point, the thermometer, the labels and the metrics update. Boiling points come from measured data for water (an Antoine-equation fit), rounded to whole degrees.

**Callout (tip):** That is why many families in hill towns use a pressure cooker for almost everything: it gives back the heat the thin air takes away.

**Changes:** `− cooker and panel` · `+ boiling point graph` · `+ thermometer`

**Metrics:** p = live · T = live

### Step 6 · Wait before opening · insight

**Title:** Why you never force the lid open

**Scene:** Left: the cooker with the lid lifted and steam bursting out (dashed `segment`s, tone `error`). Right: `panel` (title "Open it at 120 °C"): "pressure falls to 101 kPa", "1 kg cools 20 °C: $4200 \times 20 = 84\,000$ J", "boils $84\,000 \div 2\,260\,000 \approx 0.037$ kg", "37 g of steam: about 60 litres".

**Body:**

The water inside is at about 120 °C, kept from boiling only by the pressure. Open the lid and the pressure drops to 101 kPa: the water is suddenly 20 °C above its boiling point.

Each kilogram gives out $4200 \times 20 = 84\,000$ J as it drops to 100 °C. That boils about 37 g into steam at once: about <b>60 litres</b>, carrying hot dal with it.

**Callout (warn):** Let the cooker cool, or let the steam out through the whistle, before opening it. Steam burns are worse than boiling water: the steam gives its latent heat to your skin too.

**Changes:** `− graph` · `+ cooker with the lid off` · `+ the burst of steam worked out`

**Metrics:** p = 101 kPa · T = 100 °C

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The cooker on its flame with the thermometer at 120 °C, and a `panel` (title "Rules"): "open pan: 101 kPa → 100 °C", "cooker: about 200 kPa → about 120 °C", "more pressure → higher boiling point".

**Body:**

- Boiling water stays at its boiling point: extra heat becomes latent heat in the steam.
- The sealed lid traps steam, so the pressure inside rises (gas pressure).
- The whistle lets steam out at about 100 kPa extra: about 200 kPa inside.
- At 200 kPa water boils at about 120 °C, so food cooks much faster.
- Physics used: gas pressure and volume; latent heat.

**Callout (insight):** Hospitals clean their tools the same way: an autoclave holds steam at about 121 °C, hot enough to kill germs that survive boiling.

**Changes:** `− lid off` · `+ cooker at 120 °C` · `+ rules`

**Metrics:** p = 200 kPa · T = 120 °C

## Visuals needed

- Pan, cooker, whistle, flames: `rect`s and `polygon`s; steam: dashed `segment`s and small `counter`s; thermometer: `rect` tube, `counter` bulb, `rect` column.
- Boiling-point curve: `axes`, `plot` and `point` on one frame.
