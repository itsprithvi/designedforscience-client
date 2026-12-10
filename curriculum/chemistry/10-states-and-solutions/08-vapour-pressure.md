---
id: vapour-pressure
module: 10-states-and-solutions
title: "Vapour pressure and Raoult's law"
summary: Put a glass of water and a glass of sugar water under one sealed dome, and the water slowly moves from one glass into the other. The push of escaping molecules explains why.
level: intermediate
minutes: 9
requires: [kinetic-theory, concentration]
curricula: [CBSE 12, ISC 12, TN HSC 1]
---

# Vapour pressure and Raoult's law

## Why this matters

Molecules escape from the surface of every liquid. In a closed space they build up a pressure, the vapour pressure, which decides when a liquid boils: why dal cooks faster in a pressure cooker and why water boils below 100 °C in Leh. A dissolved solid lowers that pressure by a predictable amount, Raoult's law, which is the key to the next two lessons.

## Goals

1. Explain vapour pressure as a balance between evaporating and condensing (ticks at step 2)
2. Explain boiling: vapour pressure equals the outside pressure (ticks at step 3)
3. Use Raoult's law, $p = x_{water} \, p^\circ$, for a solution of a solid (ticks at step 5)
4. Explain why water moves into the sugar glass under a dome (ticks at step 7)

## Misconceptions this lesson fixes

- **In a closed jar a liquid keeps evaporating until it is all gone** → evaporating and condensing reach a balance, and the vapour pressure stops rising (step 2).
- **Water always boils at 100 °C** → it boils when its vapour pressure equals the outside pressure: about 88 °C in Leh and 120 °C in a pressure cooker (step 3).
- **A dissolved solid adds its own push, so the vapour pressure rises** → the solid does not evaporate and takes up places at the surface, so the vapour pressure falls (step 4).

## Metrics (HUD)

| key | label           | meaning                                 |
| --- | --------------- | --------------------------------------- |
| p   | Vapour pressure | pressure of the vapour when it balances |
| x   | Water's share   | mole fraction of water in the liquid    |
| T   | Boils at        | temperature at which the water boils    |

Checked values (python3, Antoine equation for water). Vapour pressure of water: 0 °C 0.61, 20 °C 2.3 (as in partial pressures), 25 °C 3.2, 40 °C 7.4, 60 °C 19.9, 80 °C 47.3, 90 °C 70.0, 100 °C 101.3, 120 °C 198 kPa. Boiling at 101 kPa: 100 °C; at 66 kPa (Leh): 88.5 °C, "about 88 °C"; at 200 kPa (pressure cooker): 120.3 °C, "about 120 °C". Closed jar at 20 °C: vapour 0, 1.2, 1.8, 2.2, 2.3 kPa; 10 particles stand for 2.3 kPa. Surface model: 9 water of 10, $0.9 \times 3.2 = 2.88$ kPa. Glucose (180 g/mol) in 342 g of water ($342 \div 18.0 = 19.0$ mol) at 25 °C: $n = 0, 0.5, 1, 1.5, 2$ mol → $x = 1, 0.974, 0.950, 0.927, 0.905$ → $p = 3.20, 3.12, 3.04, 2.97, 2.90$ kPa. Practice: 19.9 kPa; 90 °C; 2.88 kPa; $0.95 \times 101.3 = 96.2$ kPa; $0.5 \times 180 = 90$ g, $171 \div 18.0 = 9.5$ mol, $x = 0.95$, 3.04 kPa.

## Storyboard

### Step 1 · Water that moves · problem

**Title:** Why does water creep into the sugar glass?

**Scene:** Left: a glass dome (`polygon`, half an ellipse, centre (230, 360), 190 wide each side, 250 high) on a base line (`segment`). Inside: two beakers (`glass`, beaker, bases (150, 360) and (310, 360), w 90, h 110, liquid `blue`), labelled "pure water" and "sugar water"; the left is now low (fill 0.3), the right high (fill 0.85). A dashed line (`segment`, tone `muted`) across both marks where they started, at the same level. Right: a `panel` (x 470, y 110, w 300) titled "Under the dome": "day 1: same level in both", "a week later: left low,", "and right high", "why that way? ?".

**Body:**

Put a glass of pure water and a glass of sugar water side by side under a sealed glass dome, at the same level. Nothing touches them, and the room stays at 25 °C.

A week later the pure water has gone down and the sugar water has gone <b>up</b>. Water has moved from one glass to the other through the air. Why that way?

**Callout (concept):** Water molecules can travel through the air as a gas, called water vapour, and turn back into liquid somewhere else.

**Changes:** `+ a sealed dome over two glasses` · `+ the starting level` · `+ the question`

**Metrics:** p = ? · x = ? · T = ?

### Step 2 · A closed jar · explore

**Title:** Escaping and returning molecules

**Scene:** The dome and panel go. Left: a closed jar (`rect`, x 80–380, y 80–400) with water at the bottom (`rect`, tone `blue`, y 300–400, holding liquid particles, `particleBox` heat 1, no outline) and vapour above (`particleBox`, heat 2, no outline, y 90–290, the number of particles set by the time). Two arrows (`segment`): "evaporating" up (tone `accent`, always the same length) and "condensing" down (tone `blue`, longer as the vapour grows). Right: a `panel` (x 430, y 110, w 340) titled "Water at 20 °C": "time: … min", "vapour pressure: … kPa" (highlighted), "escaping: steady", "returning: …". A slider sets the time.

**Body:**

Seal some water in a jar. Fast molecules at the surface escape into the space above, at a steady rate. As vapour builds up, more and more of its molecules hit the water and are caught again.

Slide the time. Soon the molecules return as fast as they escape, and the vapour stops building up. Its pressure is now the <b>vapour pressure</b>: 2.3 kPa for water at 20 °C.

**Callout (concept):** Vapour pressure is the pressure of a vapour in balance with its liquid in a closed space. It depends only on the liquid and the temperature, not on how much liquid there is.

**Changes:** `− the dome` · `+ a closed jar of water` · `+ slider for the time`

**Metrics:** p = 0 kPa (live: 0, 1.2, 1.8, 2.2, 2.3 kPa) · x = 1 (pure water) · T = ?

**Interaction:** `slider`: time, 0 to 4 minutes (starts at 0). The vapour particles, the condensing arrow, the card and the metrics update live.

### Step 3 · When water boils · explore

**Title:** Boiling: the vapour pushes as hard as the air

**Scene:** The jar goes. Left: `axes` (x 90–450: temperature 0–120 °C; y 70–360: 0–220 kPa) with the vapour pressure curve of water (`plot`, tone `blue`, labelled "water"). A dashed line (`segment`, tone `accent`) across at the outside pressure, and a dot (`point`, tone `result`) where it meets the curve, with a dashed drop to the temperature axis. Right: a `panel` (x 480, y 110, w 290) titled with the place: "outside pressure: … kPa", "water boils at: … °C" (highlighted). A toggle picks the place.

**Body:**

Heating makes molecules escape faster, so the vapour pressure rises steeply: 2.3 kPa at 20 °C, 19.9 kPa at 60 °C, 101 kPa at 100 °C. When it matches the air pushing down on the water, bubbles of vapour can form inside the liquid: the water <b>boils</b>.

In Leh the air pushes only 66 kPa, so water boils at about 88 °C and dal takes longer to cook. A pressure cooker traps steam at about 200 kPa, so the water inside boils at about 120 °C and food cooks faster.

**Callout (warn):** Water does not always boil at 100 °C. It boils when its vapour pressure equals the outside pressure; 100 °C is the answer only at sea level.

**Changes:** `− the jar` · `+ the vapour pressure curve of water` · `+ switch: Mumbai, Leh, pressure cooker`

**Metrics:** p = 101 kPa · x = 1 · T = 100 °C (Leh: p = 66 kPa, T = about 88 °C; pressure cooker: p = 200 kPa, T = about 120 °C)

**Interaction:** `toggle`: "Mumbai (sea level)" (starts here), "Leh", "Pressure cooker". The dashed line, the dot, the card and the metrics change.

### Step 4 · Add sugar · predict

**Title:** Does dissolved sugar change the vapour pressure?

**Scene:** The graph goes. Two close-ups of a liquid surface (`rect` boxes, x 60–360 and x 440–740, y 110–340), each with the liquid below (three rows of 10 particles, `counter`, tone `blue`, r 11) and vapour above (`particleBox`, heat 2, no outline). Left, "pure water": 10 vapour particles, labelled "3.2 kPa at 25 °C". Right, "sugar water": one surface particle and one below are sugar (`counter`, tone `accent`, r 14); the vapour is hidden and the label reads "? kPa" (tone `unknown`). After the reveal: the right vapour shows 9 particles and the label becomes "$0.9 \times 3.2 = 2.88$ kPa" (tone `result`).

**Body:**

Dissolve sugar in water at 25 °C. Sugar molecules don't evaporate. Now 1 place in 10 at the surface holds a sugar molecule. What happens to the vapour pressure?

After the reveal:

It falls. Only water molecules can escape, and now only 9 of every 10 surface places hold one, so molecules escape <b>9/10 as fast</b>. The balance comes at 9/10 of the vapour: $0.9 \times 3.2 = 2.88$ kPa.

**Changes:** `− the boiling graph` · `+ close-ups of pure water and sugar water` · `~ (after you answer) the sugar water's vapour`

**Metrics:** p = 3.2 kPa and ? · x = 0.9 · T = ? (after the reveal: p = 3.2 and 2.88 kPa)

**Interaction:** `predict`: "Sugar is dissolved in water at 25 °C, so 1 surface place in 10 holds a sugar molecule. The vapour pressure…" Choices: (a) "rises: the sugar adds its own push" (b) "stays at 3.2 kPa: sugar doesn't evaporate, so nothing changes" (c) "falls" ✔ (d) "drops to zero: the sugar seals the surface". Hint for (a): "Sugar molecules are too strongly held to escape, so they add no vapour." Hint for (b): "Sugar doesn't escape itself, but it takes up places where water molecules could have escaped." Hint for (d): "9 of every 10 surface places still hold water, and those molecules still escape."

### Step 5 · Raoult's law · derive

**Title:** The vapour pressure follows water's share

**Scene:** The close-ups go. Left: `axes` (x 90–450: water's mole fraction 0–1; y 70–360: 0–3.5 kPa) with a straight line (`plot`, tone `blue`) from (0, 0) to (1, 3.2) and a dot at (0.9, 2.88). Right: a `panel` (x 480, y 80, w 290) titled "Raoult's law": "escaping ∝ $x_{water}$", "returning ∝ $p$", "balance: $p = x_{water} \, p^\circ$" (highlighted), "$x_{water} = n_{water} \div n_{total}$", "$p^\circ$: pure water, 3.2 kPa".

**Body:**

The rate of escape is proportional to water's share of the molecules, its <b>mole fraction</b> $x_{water}$. The rate of return is proportional to the vapour pressure. Balance them and you get <b>Raoult's law</b>: $p = x_{water} \, p^\circ$, where $p^\circ$ is the vapour pressure of pure water.

With $x_{water} = 0.9$ at 25 °C, $p = 0.9 \times 3.2 = 2.88$ kPa. The graph is a straight line through zero.

**Callout (tip):** Mole fraction is a share of the moles: $x_{water} = n_{water} \div (n_{water} + n_{solute})$. You met it in Dalton's law of partial pressures.

**Changes:** `− the close-ups` · `+ the Raoult line` · `+ the reasoning`

**Metrics:** p = 2.88 kPa · x = 0.90 · T = ?

### Step 6 · More glucose · explore

**Title:** Glucose in 342 g of water

**Scene:** The axes zoom in to $x_{water}$ 0.8–1 and 2.0–3.5 kPa; the Raoult line stays, with a dot (`point`, tone `result`) at the chosen amount. Right: a `panel` (x 480, y 80, w 290) titled "Glucose solution, 25 °C": "glucose: … mol (… g)", "water: 342 g = 19.0 mol", "$x_{water}$ = 19.0 ÷ (19.0 + …) = …", "$p$ = … × 3.2 = … kPa" (highlighted). A slider sets the moles of glucose.

**Body:**

Work it out for a real solution. 342 g of water is $342 \div 18.0 = 19.0$ mol. Add 1 mol of glucose (180 g): $x_{water} = 19.0 \div 20.0 = 0.95$, so $p = 0.95 \times 3.2 = $ <b>3.04 kPa</b>.

Slide the glucose from 0 to 2 mol. Each extra mole takes a bigger share of the molecules, and the vapour pressure falls to 2.90 kPa.

**Callout (warn):** Use moles, not grams, and use water's share, not the solute's. 180 g of glucose sounds like a lot, but it is only 1 mol against 19 mol of water.

**Changes:** `~ the axes zoom in` · `+ a dot for the chosen solution` · `+ slider for the glucose`

**Metrics:** p = 3.04 kPa · x = 0.950 · T = ? (live: 0 mol → 3.20, 1.000; 0.5 → 3.12, 0.974; 1.5 → 2.97, 0.927; 2 → 2.90, 0.905)

**Interaction:** `slider`: glucose, 0 to 2 mol in steps of 0.5 (starts at 1). The dot, the card and the metrics update live.

### Step 7 · The dome again · insight

**Title:** The vapour feeds the sugar glass

**Scene:** The graph goes. The dome returns, both glasses back at the starting level. Arrows (`segment`, tone `accent`): up from the pure water, across under the dome, down into the sugar water. Labels under the glasses: "pure: 3.20 kPa" and "sugar: 3.04 kPa". Right: a `panel` (x 450, y 110, w 320) titled "Under the dome": "pure water balances at 3.20 kPa", "sugar water balances at 3.04 kPa", "in between: pure glass loses", "and sugar glass gains", "water moves to the sugar glass" (highlighted).

**Body:**

Say the sugar glass holds 1 mol of glucose in 342 g of water. The pure water is in balance at 3.20 kPa, the sugar water at only 3.04 kPa. The air under the dome can't be both.

At a pressure in between, the pure water keeps evaporating and the sugar water keeps <b>catching more than it loses</b>. Molecule by molecule, the water moves into the sugar glass.

**Callout (concept):** The sugar water gets more dilute as it gains water, but it never reaches pure water's 3.20 kPa, so the transfer only stops when the pure glass is empty.

**Changes:** `− the Raoult graph` · `+ the dome with vapour arrows` · `+ the explanation`

**Metrics:** p = 3.20 and 3.04 kPa · x = 1 and 0.95 · T = ?

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The dome stays on the left. Right: a `panel` (x 450, y 90, w 320): "vapour pressure: in balance", "boils: $p$ = outside pressure", "Raoult: $p = x_{water} \, p^\circ$", "a solute lowers $p$".

**Body:**

- In a closed space, a liquid's <b>vapour pressure</b> is reached when molecules return as fast as they escape.
- It rises with temperature; a liquid boils when it equals the outside pressure.
- <b>Raoult's law:</b> $p = x_{water} \, p^\circ$; a dissolved solid lowers the vapour pressure.
- Use mole fractions, and the solvent's share.

**Callout (next):** Next in this module: colligative properties, how this lower vapour pressure raises boiling points and lowers freezing points.

**Changes:** `− the explanation` · `+ the rules`

**Metrics:** p = $x_{water} \, p^\circ$ · x = $n_{water} \div n_{total}$ · T = where $p$ = outside pressure

## Recap

- Vapour pressure: the pressure of a vapour in balance with its liquid in a closed space.
- It rises with temperature; boiling happens when it equals the outside pressure.
- Raoult's law: $p = x_{solvent} \, p^\circ$.
- A non-volatile solute lowers the vapour pressure by taking a share of the surface.

## Practice

1. Water's vapour pressure at 60 °C is 19.9 kPa. Water is sealed in a jar at 60 °C and left. What is the pressure of the water vapour in the jar once it stops changing? — **Answer:** 19.9 kPa — _Why:_ that is what vapour pressure means; it does not depend on how much water there is, as long as some liquid is left.
2. Water's vapour pressure is 70 kPa at 90 °C. At what temperature does water boil where the air pressure is 70 kPa? — **Answer:** 90 °C — _Why:_ water boils when its vapour pressure equals the outside pressure.
3. A solution has $x_{water} = 0.90$. Pure water's vapour pressure is 3.2 kPa at 25 °C. Find the solution's vapour pressure. — **Answer:** 2.88 kPa — _Why:_ $0.90 \times 3.2 = 2.88$ kPa.
4. A sugar solution has $x_{water} = 0.95$. At 100 °C pure water's vapour pressure is 101.3 kPa. What is the solution's, and does it boil at 100 °C at sea level? — **Answer:** 96.2 kPa; no, it needs a higher temperature — _Why:_ $0.95 \times 101.3 = 96.2$ kPa, less than the 101 kPa of the air.
5. 90 g of glucose ($M$ = 180 g/mol) is dissolved in 171 g of water. Find the vapour pressure at 25 °C (pure water 3.2 kPa). — **Answer:** 3.04 kPa — _Why:_ glucose $90 \div 180 = 0.5$ mol, water $171 \div 18.0 = 9.5$ mol; $x_{water} = 9.5 \div 10.0 = 0.95$; $0.95 \times 3.2 = 3.04$ kPa.

## Visuals needed

- `polygon` dome over two `glass` beakers; arrow `segment`s for the vapour moving.
- `rect` jar with `particleBox`es for liquid and vapour; arrows whose length follows the slider.
- `axes` + `plot`: water's vapour pressure curve (0–120 °C) with a dashed outside-pressure line; the Raoult line, full and zoomed.
- `rect` close-ups of a surface with `counter` particles (sugar in a different tone) and `particleBox` vapour.
- `panel`: dome observation, jar values, boiling places, Raoult reasoning, glucose working.

## Next up

`colligative-properties`: a lower vapour pressure means a higher boiling point and a lower freezing point, set by the number of dissolved particles.
