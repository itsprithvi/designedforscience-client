---
id: thermal-equilibrium
module: 10-thermodynamics
title: Thermal equilibrium and the zeroth law
summary: Put a can of hot water inside a beaker of cold water. Where do the two temperatures end up, and why does a thermometer work at all?
level: intermediate
minutes: 9
requires: [temperature, internal-energy-and-heat]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Thermal equilibrium and the zeroth law

## Why this matters

Your tea goes cold, your drink with ice goes warm, and a thermometer under your tongue slowly climbs and stops. All three are the same thing: energy flowing from hot to cold until the temperatures match. That end state is called thermal equilibrium, and it is the reason a thermometer can measure anything at all.

## Goals

1. Predict that two things in contact end at the same temperature (ticks at step 2)
2. Watch energy flow from hot to cold and slow down as the gap closes (ticks at step 3)
3. Work out the final temperature from "energy lost = energy gained" (ticks at step 4)
4. State the zeroth law and explain why a thermometer works (ticks at step 6)

## Misconceptions this lesson fixes

- **"Cold" flows into warm things** → nothing called cold flows; energy flows from the hot can into the cold water (steps 2–3).
- **The flow stops when both hold the same energy** → it stops when the temperatures are equal; the 300 g of water then holds three times the energy of the 100 g (steps 2 and 5).
- **When the temperatures match, the particles stop passing energy** → they still pass energy both ways, in equal amounts (step 5).
- **A metal spoon in a room is colder than a wooden one** → both are at room temperature; metal only feels colder because it takes energy from your hand faster (step 7).

## Metrics (HUD)

| key    | label  | meaning                                          |
| ------ | ------ | ------------------------------------------------ |
| time   | Time   | minutes since the can was put in the beaker      |
| can    | Can    | temperature of the 100 g of hot water in the can |
| beaker | Beaker | temperature of the 300 g of cold water around it |

Model (computed in code, not shown to learners): the beaker is insulated, so no energy reaches the room. The gap between the temperatures shrinks as $60\,e^{-t/1.5}$ °C ($t$ in minutes), the can is $35 + 45\,e^{-t/1.5}$ and the beaker $35 - 15\,e^{-t/1.5}$, so energy lost by the can always equals energy gained by the beaker. Checked values: 0 min → 80.0 / 20.0 °C; 1 min → 58.1 / 27.3; 2 min → 46.9 / 31.0; 4 min → 38.1 / 34.0; 8 min → 35.2 / 34.9; 20 min → 35.0 / 35.0 (used from step 4 on). Final temperature $(100 \times 80 + 300 \times 20) / 400 = 35$ °C. Energy check: $100 \times 45 \times 4.2 = 300 \times 15 \times 4.2 = 18\,900$ J.

## Storyboard

### Step 1 · Hot can, cold water · problem

**Title:** Where do the two temperatures end up?

**Scene:** Left: an insulated beaker (`polygon`, open U shape, thick walls, x 60–360, y 160–400) of cold water (`polygon`, blue, fill) with a metal can (`polygon`, x 190–310, y 210–390) of hot water (red fill) standing in it. Two thermometers (tube `polygon`, bulb `counter`, liquid column `segment`): one in the beaker water at x 110, one in the can at x 270, each with a reading above it: "20 °C" (blue) and "80 °C" (red). Labels under the beaker: "beaker: 300 g of water" and "can: 100 g of water". Right: `text` "Leave them for a while." / "Where do the two" / "temperatures end up?" and a big "? °C" (tone `unknown`).

**Body:**

A metal can holds 100 g of hot water at 80 °C. You stand it in a beaker of 300 g of cold water at 20 °C. The beaker is wrapped up well, so the room takes no energy from it.

Leave them alone for a few minutes. <b>Where do the two temperatures end up?</b>

**Callout (concept):** Temperature tells you how hot something is. Heat is energy that moves because of a temperature difference.

**Changes:** `+ beaker of cold water` · `+ can of hot water` · `+ two thermometers` · `+ the question`

**Metrics:** time = 0 min · can = 80 °C · beaker = 20 °C

### Step 2 · Your guess · predict

**Title:** What happens if you wait?

**Scene:** As step 1, with the question replaced by `text` "After a long wait…". After the reveal both thermometer columns move to the same height, both readings read "35 °C", and a `text` "Both: 35 °C" (tone `result`) appears on the right.

**Body:**

Think about what the energy does. Which of these is true after a long wait?

After the reveal:

Energy flows out of the hot can into the cold water. The can cools and the water around it warms, until <b>both are at the same temperature</b>. Here that is 35 °C, somewhere between 20 °C and 80 °C.

Then the flow stops. Step 4 shows why it is 35 °C and not 50 °C.

**Changes:** `~ the question` · `~ (after you answer) both thermometers → 35 °C`

**Metrics:** time = 0 min · can = 80 °C · beaker = 20 °C (after the answer: can = 35 °C · beaker = 35 °C)

**Interaction:** `predict`: "After a long wait…" Choices: (a) "both end at the same temperature, somewhere between 20 °C and 80 °C" ✔ (b) "the can cools to 20 °C, and the beaker water stays at 20 °C" (c) "energy flows until both hold the same amount of energy" (d) "cold flows from the beaker into the can until it runs out". Hint for (b): "The energy that leaves the can has to go somewhere. It goes into the beaker water, so that water must warm up." Hint for (c): "The flow stops when the temperatures match, not the energies. There is three times as much water in the beaker." Hint for (d): "Nothing called cold flows. Cold only means less energy. Energy flows from the hot can into the cold water."

### Step 3 · Watch it settle · explore

**Title:** Energy flows from hot to cold

**Scene:** The beaker and can stay on the left, with a red arrow (`segment`, arrow) on each side of the can pointing out into the beaker water: its thickness follows the temperature gap (thick at the start, gone when the gap is under 0.5 °C), with a label "energy" over the left one. Right: `axes` (x 450–760, y 60–360): time 0–8 min across, temperature 0–100 °C up. Two `plot` curves drawn from 0 up to the slider time: the can (red, falling from 80) and the beaker (blue, rising from 20), each ending in a `point`. A dashed `segment` at 35 °C. Thermometer columns and readings follow the slider.

**Body:**

Drag the time slider. The can cools and the beaker water warms. Energy flows <b>from hot to cold</b>, through the wall of the can.

Watch the arrows. When the temperature gap is big, the energy flows fast. As the gap shrinks, the flow slows, so the curves level off. By 8 min the gap is only 0.3 °C.

**Callout (tip):** The can falls 45 °C but the beaker rises only 15 °C. The same energy is shared out among three times as much water.

**Changes:** `+ energy arrows` · `+ graph of both temperatures against time` · `+ time slider`

**Metrics:** time = 0 min · can = 80 °C · beaker = 20 °C (live: 1 min → 58.1 / 27.3 °C; 2 min → 46.9 / 31.0 °C; 4 min → 38.1 / 34.0 °C; 8 min → 35.2 / 34.9 °C)

**Interaction:** `slider`: time, 0–8 min in steps of 0.5 min (starts at 0). The curves, points, thermometers, arrows and metrics update live.

### Step 4 · Why 35 °C? · derive

**Title:** Energy lost = energy gained

**Scene:** The beaker and can at 35 °C, arrows gone. The graph goes. Right: a `panel` titled "Share the energy" (x 420, w 340) with lines: "Can: $100\ \text{g}$ falls $80 - 35 = 45\ ^\circ\text{C}$", "Lost: $100 \times 45 \times 4.2 = 18\,900\ \text{J}$", "Beaker: $300\ \text{g}$ rises $35 - 20 = 15\ ^\circ\text{C}$", "Gained: $300 \times 15 \times 4.2 = 18\,900\ \text{J}$", "Lost = gained ✓". Under it a `text` "$100 \times 45 = 300 \times 15$".

**Body:**

Warming 1 g of water by 1 °C always takes about <b>4.2 J</b> of energy (J is the joule, the unit of energy). Cooling 1 g of water by 1 °C gives the same 4.2 J back.

The beaker is wrapped, so every joule the can loses goes into the beaker water. The can loses 18 900 J and the beaker gains 18 900 J. <b>Energy lost = energy gained.</b>

That is why the end is 35 °C: 100 g falling 45 °C balances 300 g rising 15 °C. Three times the water moves one third as far.

**Callout (insight):** Try 50 °C: the can would lose 100 × 30 × 4.2 = 12 600 J, but the beaker would need 300 × 30 × 4.2 = 37 800 J. The energy doesn't balance, so 50 °C is wrong.

**Changes:** `− graph` · `− energy arrows` · `+ energy working`

**Metrics:** time = 20 min · can = 35 °C · beaker = 35 °C

### Step 5 · Still busy inside · insight

**Title:** What thermal equilibrium means

**Scene:** The beaker and can shrink to the left (x 40–260). Right: a close-up of the can wall (`segment`, thick, vertical at x 560, y 90–330). Water particles (`counter`s) on each side, beaker side (blue) and can side (red), each with a short velocity arrow (`segment`, arrow) of similar length. Two arrows (`segment`, arrow) across the wall, one each way, both the same thickness, labelled "energy" (top, left to right) and "energy" (bottom, right to left). Under the close-up: `text` "Both sides at 35 °C: equal flow both ways".

**Body:**

When the temperatures match, the particles have not stopped. They still jiggle and bump into the wall, and they still pass energy across it. But now <b>as much energy goes each way</b>, so nothing changes overall.

Two things in contact that no longer change each other's temperature are in <b>thermal equilibrium</b>. They are at the same temperature.

**Callout (warn):** Equilibrium means equal temperatures, not equal energy. At 35 °C the 300 g of beaker water holds three times as much internal energy as the 100 g in the can.

**Changes:** `~ beaker shrinks to the left` · `+ close-up of the can wall` · `+ energy arrows both ways`

**Metrics:** time = 20 min · can = 35 °C · beaker = 35 °C

### Step 6 · The zeroth law · explore

**Title:** Why a thermometer works

**Scene:** The beaker and close-up go. Left: a copper block A (`polygon`, accent) at x 90–210, y 280–370 on a table (`segment`, y 370). Middle: a glass of water B (`polygon`, open U, blue water) at x 320–440. One thermometer C (tube, bulb, column) that moves; its reading `text` is above it. Right: a `panel` titled "Zeroth law" with lines "C reads A: 35 °C", "C reads B: 35 °C", "So A and B are at the same temperature". A `toggle` picks the case:

- **C touches A:** the thermometer stands on A, reads "35 °C"; panel highlights line 1.
- **C touches B:** the thermometer stands in B, reads "35 °C"; panel highlights line 2.
- **A goes into B:** the thermometer stays in B; A sits inside the glass, under the water; `text` "No energy flows: nothing changes" (tone `result`); panel highlights line 3.

**Body:**

Thermometer C touches block A and settles at 35 °C. Then it touches the water B and also settles at 35 °C. Now drop A into B. What happens?

Nothing. No energy flows, because they are already at the same temperature. This is the <b>zeroth law of thermodynamics</b>: if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.

**Callout (concept):** That is how a thermometer works. It shares energy with you until it reaches equilibrium with you, then it shows its own temperature, which is now yours.

**Changes:** `− beaker and close-up` · `+ block A, water B, thermometer C` · `+ three cases to switch between`

**Metrics:** time = 20 min · can = 35 °C · beaker = 35 °C (unchanged from step 5)

**Interaction:** `toggle`: "C touches A", "C touches B", "A goes into B". The thermometer, block and panel update as above.

### Step 7 · Two spoons · predict

**Title:** Which spoon is colder?

**Scene:** A table (`segment`, y 330, x 60–520). A metal spoon (grey `polygon`: oval bowl and handle) and a wooden spoon (accent `polygon`) lie on it, labelled "metal" and "wood". A room thermometer on the right wall (x 640) reads "20 °C". After the reveal: each spoon gets a `text` "20 °C" (tone `result`), and an arrow from a fingertip `counter` into each spoon: a thick one for metal labelled "fast", a thin one for wood labelled "slow".

**Body:**

A metal spoon and a wooden spoon have been on the table all night, in a room at 20 °C. In the morning you touch them. The metal feels much colder. Which spoon is colder?

After the reveal:

<b>Neither.</b> Both have been in the room all night, so both are in thermal equilibrium with the air: both are at 20 °C.

Metal feels colder because it carries energy away from your 33 °C fingertip much faster than wood does. Your skin feels how fast it loses energy, not the spoon's temperature.

**Callout (insight):** Your skin is a poor thermometer. A real thermometer waits until it reaches equilibrium, then reads its own temperature.

**Changes:** `+ metal and wooden spoons` · `+ room thermometer` · `~ (after you answer) both spoons → 20 °C, with energy arrows from a fingertip`

**Metrics:** time = 20 min · can = 35 °C · beaker = 35 °C

**Interaction:** `predict`: "Which spoon is colder?" Choices: (a) "the metal spoon: it feels colder" (b) "the wooden spoon: wood stays cool" (c) "neither: both are at 20 °C" ✔. Hint for (a): "Feeling cold is about how fast your hand loses energy. Both spoons sat in the same room all night." Hint for (b): "Both spoons sat in the same 20 °C air all night. What does that do to their temperatures?"

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The beaker and can at 35 °C on the left (as step 4, without the panel), beside a `panel` of rules.

**Body:**

- Energy flows <b>from hot to cold</b>. Nothing called "cold" flows.
- The flow is fast when the temperature gap is big and slows as the gap closes.
- It stops at <b>thermal equilibrium</b>: equal temperatures, not equal energies.
- With no energy lost to the room, <b>energy lost = energy gained</b>. 100 g at 80 °C and 300 g at 20 °C end at 35 °C.
- <b>Zeroth law:</b> if A and B are each in equilibrium with C, they are in equilibrium with each other. That is why thermometers work.

**Callout (next):** Next: a gas in a box. How are its pressure, volume and temperature linked?

**Changes:** `− spoons` · `+ beaker at 35 °C` · `+ recap card`

**Metrics:** time = 20 min · can = 35 °C · beaker = 35 °C

## Recap

- Heat flows from a hotter object to a colder one, until their temperatures are equal.
- Thermal equilibrium: no net energy flow; same temperature (energies can differ).
- Insulated mixing: energy lost by the hot part = energy gained by the cold part.
- Zeroth law: two objects each in equilibrium with a third are in equilibrium with each other.
- A thermometer reads its own temperature, after it reaches equilibrium with what it touches.

## Practice

1. 200 g of water at 90 °C is mixed with 200 g of water at 30 °C in an insulated flask. What is the final temperature? — **Answer:** 60 °C — _Why:_ equal masses share the change equally: 90 − 60 = 60 − 30 = 30 °C.
2. 100 g of water at 70 °C is mixed with 400 g of water at 20 °C, with no energy lost. What is the final temperature? — **Answer:** 30 °C — _Why:_ $100 \times (70 - T) = 400 \times (T - 20)$ gives $500T = 15\,000$, so $T = 30$ °C.
3. A doctor tells you to keep a thermometer under your tongue for a minute before reading it. Why wait? — **Answer:** so it reaches thermal equilibrium with your mouth — _Why:_ until it does, energy is still flowing into it and its reading is still rising.
4. Block A is in thermal equilibrium with thermometer C, and so is block B. You put A and B in contact. What happens? — **Answer:** no net energy flows — _Why:_ by the zeroth law, A and B are at the same temperature.
5. You have 300 g of tea at 80 °C. How much water at 20 °C must you add to make it 60 °C? (Treat the tea as water and lose no energy.) — **Answer:** 150 g — _Why:_ the tea loses $300 \times 20 \times 4.2 = 25\,200$ J; each gram of cold water gains $40 \times 4.2 = 168$ J; $25\,200 \div 168 = 150$ g.

## Visuals needed

- `thermometer` (for kit `physics-2d`): a tube, a bulb and a liquid column whose height follows the temperature, with a reading above. Until the kit exists: `polygon` (tube), `counter` (bulb), thick `segment` (column), `text` (reading).
- Beaker and can: open `polygon` U shapes with water as filled `polygon`s.
- `axes` + `plot` + `point`: two temperature curves drawn up to the slider time.
- `particles` (for kit `physics-2d`): water particles on each side of a wall, with velocity arrows. Until the kit exists: `counter`s and arrow `segment`s.
- Spoons: `polygon` outlines (oval bowl plus handle).
- `panel`: energy working; zeroth law; recap rules.

## Next up

`ideal-gas-equation`: temperature is now a measured, shared quantity; next you link it to the pressure and volume of a gas in $PV = nRT$.
