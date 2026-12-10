---
id: second-law
module: 10-thermodynamics
title: The second law, refrigerators and heat pumps
summary: A fridge pulls heat out of cold food and pushes it into a warm kitchen, uphill. Find out what it pays to do that, why a heat pump gives more heat than the electricity it uses, and why no engine can beat Carnot's.
level: intermediate
minutes: 10
requires: [heat-engines]
curricula: [CBSE 11, ISC 11, TN 11]
---

# The second law, refrigerators and heat pumps

## Why this matters

Put your hand near the back of a fridge: it is warm. The fridge takes heat out of food at 4 °C and gives it to a kitchen at 27 °C, from cold to hot, the opposite of the way heat flows on its own. This lesson shows the price it pays (work, from electricity), why a heat pump can give a room three times more heat than the electricity it uses, and the law of nature that sets the limits on every fridge and every engine.

## Goals

1. Explain how a fridge moves heat from cold to hot by running an engine backwards (ticks at step 2)
2. Use $Q_H = Q_C + W$ and the coefficient of performance, $\text{COP} = Q_C \div W$ (ticks at step 4)
3. Find the best possible COP of a fridge, $T_C \div (T_H - T_C)$, and see how it falls as the inside gets colder (ticks at step 6)
4. State the second law in Clausius's and Kelvin's words, and use it to show that no engine beats Carnot's (ticks at step 8)

## Misconceptions this lesson fixes

- **Heat can never go from cold to hot** → it can, but only if something does work to push it; on its own it never does (steps 2 and 7).
- **A machine can't give out more energy than you put in, so a heat pump gives at most 1000 W from 1000 W** → it gives about 3000 W: 1000 W of electricity plus 2000 W taken from the outside air (step 3).
- **Cold air has no heat in it** → air at 5 °C is at 278 K; its particles still carry lots of energy (step 3).
- **A COP of 3 means the machine is 300% efficient and breaks energy conservation** → a fridge moves heat; it doesn't make it, and $Q_H = Q_C + W$ still holds (step 4).
- **A cleverer engine could beat Carnot's** → paired with a Carnot fridge it would move heat from cold to hot on its own (step 8).

## Metrics (HUD)

| key   | label     | meaning                                                            |
| ----- | --------- | ------------------------------------------------------------------ |
| QC    | Cold side | heat taken from (fridge) or given to (engine) the cold side, $Q_C$ |
| W     | Work      | work put in (fridge) or got out (engine), $W$                      |
| QH    | Hot side  | heat given to (fridge) or taken from (engine) the hot side, $Q_H$  |
| score | η or COP  | efficiency of an engine, or COP of a fridge or heat pump           |

Checked values (python3). Kelvin = °C + 273: 4 °C = 277 K, 27 °C = 300 K, 5 °C = 278 K, 20 °C = 293 K, −18 °C = 255 K.
Kitchen fridge, every second: $Q_C = 300$ J, $W = 100$ J, $Q_H = 300 + 100 = 400$ J; COP $= 300 \div 100 = 3$.
Carnot engine between 600 K and 300 K (from `heat-engines`): $Q_H = 100$ J, $W = 50$ J, $Q_C = 50$ J, η = 50%. Run backwards: $W = 50$ J in, $Q_C = 50$ J from the cold side, $Q_H = 100$ J to the hot side; fridge COP $= 50 \div 50 = 1 = 300 \div (600 - 300)$; heat-pump COP $= 100 \div 50 = 2 = 600 \div 300$.
Heat pump: 1000 W of electricity, COP 3: $Q_H = 3000$ W, $Q_C = 3000 - 1000 = 2000$ W.
Best fridge COP $= T_C \div (T_H - T_C)$ (from $Q_C \div Q_H = T_C \div T_H$ and $W = Q_H - Q_C$): 277 K in a 300 K kitchen: $277 \div 23 = 12.04$ (about 12); to take out 100 J: $W = 100 \div 12.04 = 8.3$ J, $Q_H = 108.3$ J. Slider, kitchen 300 K (COP; work to take out 100 J; heat out of the back): 240 K → 4.0, 25.0 J, 125.0 J; 250 K → 5.0, 20.0 J, 120.0 J; 260 K → 6.5, 15.4 J, 115.4 J; 270 K → 9.0, 11.1 J, 111.1 J; 280 K → 14.0, 7.1 J, 107.1 J; 290 K → 29.0, 3.4 J, 103.4 J.
Super engine (60%) between 600 K and 300 K: $Q_H = 100$ J, $W = 60$ J, $Q_C = 40$ J. Carnot fridge (COP 1) run by 60 J: 60 J from cold, 120 J to hot. Hot side: $-100 + 120 = +20$ J; cold side: $+40 - 60 = -20$ J; work left: $60 - 60 = 0$ J.
Freezer at 255 K in a 300 K kitchen: best COP $= 255 \div 45 = 5.67$; to take out 100 J: $W = 100 \div 5.667 = 17.6$ J, $Q_H = 117.6$ J. Wrong inputs: $300 \div 45 = 6.67$ (heat-pump COP); $45 \div 255 = 0.18$; $-18 \div 45 = -0.4$ (°C); $255 \div 300 = 0.85$.

## Storyboard

### Step 1 · A warm fridge · problem

**Title:** How does a fridge push heat uphill?

**Scene:** Left: a fridge (`rect`, x 60–280, y 60–400) with a freezer shelf (`segment`, y 150) labelled "freezer" and the label "inside: 4 °C (277 K)" (tone `blue`). Three food items (`counter`s, tone `accent`) at y 300. Inside, a fat arrow (`polygon`, tone `blue`, 30 units wide) from the food to the back, labelled "300 J from the food". At the back a zigzag grille (open `polygon`, tone `error`, x 292–312) with a fat arrow (`polygon`, tone `error`, 40 units wide) out to the kitchen, labelled "400 J to the kitchen". A plug wire (`segment`, arrow into the fridge, tone `accent`) labelled "100 J electricity". Right: "kitchen: 27 °C (300 K)" (tone `error`) and `text` "Heat leaves the cold food / and goes to the warm kitchen. / How is that allowed?" (last line tone `unknown`).

**Body:**

Feel the back of a fridge: it is warm. Every second, this fridge takes 300 J of heat out of food at 4 °C. It gives 400 J of heat to the kitchen at 27 °C, and uses 100 J of electricity.

On its own, heat flows only from hot to cold. Here it goes from cold food to a warmer kitchen. <b>How can a fridge make heat flow uphill?</b>

**Callout (concept):** "Hot side" and "cold side" mean the same as for an engine: here the kitchen is the hot side and the inside of the fridge is the cold side.

**Changes:** `+ fridge with food inside` · `+ heat arrows: 300 J in from the food, 400 J out to the kitchen` · `+ 100 J of electricity` · `+ the question`

**Metrics:** QC = 300 J · W = 100 J · QH = 400 J · score = ?

### Step 2 · Run it backwards · explore

**Title:** An engine run backwards is a fridge

**Scene:** The fridge goes. Left: the engine diagram from `heat-engines`: a hot box (`rect`, tone `error`, x 40–300, y 40–100) "hot side: 600 K"; a machine (`circle`, r 45, centre (170, 220)); a cold box (`rect`, tone `blue`, x 40–300, y 340–400) "cold side: 300 K". Three fat arrows (`polygon`) whose widths show the energies: $Q_H$ = 100 J, $W$ = 50 J, $Q_C$ = 50 J. Right: a `panel` (x 420, y 70, w 350). A `toggle` picks the direction:

- **Engine:** the circle reads "engine"; $Q_H$ points down from the hot box into the engine, $W$ points out to the right, $Q_C$ points down into the cold box. Panel "Carnot engine": "Heat in from the hot side: 100 J", "Work out: 50 J", "Heat out to the cold side: 50 J", "$\eta = 50 \div 100 = 50\%$" (highlighted).
- **Fridge:** the circle reads "fridge"; every arrow turns round: $Q_C$ points up out of the cold box, $W$ points in from the right, $Q_H$ points up into the hot box. Panel "Run backwards": "Work in: 50 J", "Heat from the cold side: 50 J", "Heat to the hot side: 100 J", "Heat moved from cold to hot" (highlighted).

**Body:**

Here is Carnot's engine from the last lesson, between 600 K and 300 K. Switch it to run backwards. Every stroke reverses, so every arrow turns round: you put 50 J of work in, it takes 50 J of heat from the cold side, and <b>it gives 100 J to the hot side</b>.

That is how a fridge works. Its gas expands and gets colder than the food, so heat flows into it. Then a pump squeezes the gas until it is hotter than the kitchen, so heat flows out at the back.

**Callout (insight):** Heat still flows from hot to cold at each step. The work squeezes the gas so that it is colder than the food on one side and hotter than the kitchen on the other.

**Changes:** `− fridge` · `+ engine diagram, Carnot's engine from the last lesson` · `+ a switch: engine or fridge`

**Metrics:** QC = 50 J · W = 50 J · QH = 100 J · score = η = 50% (live: fridge → QC = 50 J · W = 50 J · QH = 100 J · score = COP = 1)

**Interaction:** `toggle`: "Engine" (starts here), "Fridge". The circle's name, the arrow directions and the panel change.

### Step 3 · A heat pump · predict

**Title:** Heater or heat pump?

**Scene:** The diagram goes. Two framed cards (`rect`, x 40–380 and x 420–760, y 60–330). Left card "electric heater": a heater (`rect`, tone `error`, with three glowing bars `segment`s), "room: 20 °C", a plug wire (`segment`) labelled "1000 W electricity", a fat arrow (`polygon`, tone `error`, 20 units wide) into the room labelled "1000 W of heat". Right card "heat pump": an outdoor unit (`rect` with a fan `circle`), "outside: 5 °C" (tone `blue`), "room: 20 °C", a plug wire labelled "1000 W electricity", and a fat arrow into the room labelled "? W of heat" (tone `unknown`). Bottom: `text` "Same 1000 W of electricity. Which gives more heat?". After the reveal: the heat-pump arrow grows to 36 units wide, labelled "3000 W of heat" (tone `error`), and a blue fat arrow from the outside air into the unit appears, labelled "2000 W".

**Body:**

In a cold place, say Shimla in winter, you can warm a room two ways. An electric heater turns 1000 W of electricity into 1000 W of heat. A heat pump is a fridge turned round: its cold side is the outside air and its hot side is your room.

It uses the same 1000 W of electricity. How much heat does it give the room?

After the reveal:

<b>About 3000 W.</b> A typical heat pump uses its 1000 W of electricity to pull 2000 W of heat out of the cold outside air. It gives the room both: $2000 + 1000 = 3000$ W.

Air at 5 °C still holds plenty of energy: it is 278 K, far above absolute zero. The heat pump moves some of it uphill into the room.

**Changes:** `− engine diagram` · `+ electric heater and heat pump, side by side` · `~ (after you answer) 3000 W of heat, 2000 W from outside`

**Metrics:** QC = ? · W = 1000 W · QH = ? · score = ? (after the reveal: QC = 2000 W · QH = 3000 W · score = COP = 3)

**Interaction:** `predict`: "With 1000 W of electricity, the heat pump gives the room…" Choices: (a) "less than 1000 W: machines always waste some energy" (b) "exactly 1000 W: energy is conserved" (c) "more than 1000 W: it adds heat taken from the outside air" ✔ (d) "no heat at all: the outside air is colder, so it has none to give". Hint for (a): "A heat pump does not turn electricity into heat. It moves heat from somewhere. Where from?" Hint for (b): "Energy is conserved, but the electricity is not the only energy coming in. The outdoor unit takes heat from the air too." Hint for (d): "Air at 5 °C is at 278 K. Its particles still move fast and carry lots of energy."

### Step 4 · Measuring a fridge · derive

**Title:** Coefficient of performance

**Scene:** The cards go. The machine diagram returns, running as a fridge, with the kitchen fridge's numbers: hot box "kitchen: 300 K", cold box "inside: 277 K", circle "fridge", arrows $Q_C$ = 300 J up from the cold box, $W$ = 100 J in from the right, $Q_H$ = 400 J up into the hot box. Right: a `panel` (x 420, y 70, w 350) "Fridge and heat pump": "$Q_H = Q_C + W$", "$400 = 300 + 100$ J", "Fridge: $\text{COP} = Q_C \div W$", "$= 300 \div 100 = 3$" (highlighted), "Heat pump: $\text{COP} = Q_H \div W$", "$= 3000 \div 1000 = 3$".

**Body:**

Energy is still conserved: everything that goes into the hot side came from the cold side or from the work, so <b>$Q_H = Q_C + W$</b>. For the kitchen fridge, $400 = 300 + 100$ J.

A fridge's job is to take heat out, so its score is the heat taken out per joule of work: the coefficient of performance, $\text{COP} = Q_C \div W = 300 \div 100 = 3$. A heat pump's job is to give heat to the room, so for it, $\text{COP} = Q_H \div W$.

**Callout (warn):** An efficiency can never be above 100%, but a COP of 3 or more is normal. A fridge moves heat; it doesn't make it, so no energy is created.

**Changes:** `− heater and heat pump` · `+ the machine as a fridge, with the kitchen fridge's numbers` · `+ COP worked out`

**Metrics:** QC = 300 J · W = 100 J · QH = 400 J · score = COP = 3

### Step 5 · The best fridge · derive

**Title:** The best possible fridge

**Scene:** Same diagram, now for a perfect (Carnot) fridge taking 100 J out of the 277 K inside each time: arrows $Q_C$ = 100 J, $W$ = 8.3 J (a thin arrow), $Q_H$ = 108.3 J. The panel becomes "Carnot run backwards": "$Q_C \div Q_H = T_C \div T_H$", "$W = Q_H - Q_C$", "$\text{COP} = T_C \div (T_H - T_C)$" (highlighted), "$= 277 \div 23 = 12$".

**Body:**

The best fridge is Carnot's engine run backwards. It still swaps heat only at the two temperatures, so, as in the last lesson, $Q_C \div Q_H = T_C \div T_H$, in kelvin.

Its COP is $Q_C \div W = Q_C \div (Q_H - Q_C)$. Divide the top and bottom by $Q_H$ and swap in the temperatures: <b>$\text{COP} = T_C \div (T_H - T_C)$</b>. For food at 277 K in a 300 K kitchen, $277 \div 23 = 12$.

**Callout (insight):** A real fridge manages about 3, a quarter of the best. Its gas has to get colder than the food and hotter than the kitchen for heat to flow fast, and that widens the gap.

**Changes:** `~ the arrows: now the best possible fridge` · `+ best COP worked out`

**Metrics:** QC = 100 J · W = 8.3 J · QH = 108.3 J · score = COP = 12

### Step 6 · Colder inside · explore

**Title:** The colder the inside, the harder the work

**Scene:** Same diagram and panel, with a slider for the inside temperature $T_C$; the kitchen stays at 300 K. The cold box reads "inside: … K"; the arrows show taking 100 J out: $W = 100 \div \text{COP}$, $Q_H = 100 + W$. Panel "Best possible fridge": "$\text{COP} = T_C \div (T_H - T_C)$", "$= 270 \div 30$", "$= 9$" (highlighted), "To take out 100 J: 11.1 J of work".

**Body:**

Drag the slider to make the inside colder. The gap $T_H - T_C$ grows, the COP falls, and each joule taken out costs more work. At 290 K the best fridge needs only 3.4 J of work per 100 J. At 240 K it needs 25 J.

That is why a freezer uses more electricity than the fridge part. At $T_C = 0$ K the COP would be 0: <b>no fridge can reach absolute zero</b>.

**Callout (tip):** Keep a fridge away from the cooker and out of the sun. A hotter kitchen also widens the gap, and the fridge has to work harder.

**Changes:** `+ a slider for the inside temperature` · `~ the arrows and panel follow it`

**Metrics:** QC = 100 J · W = 11.1 J · QH = 111.1 J · score = COP = 9 (live: 240 K → 25.0 J, 125.0 J, COP 4; 250 K → 20.0 J, 120.0 J, COP 5; 260 K → 15.4 J, 115.4 J, COP 6.5; 280 K → 7.1 J, 107.1 J, COP 14; 290 K → 3.4 J, 103.4 J, COP 29)

**Interaction:** `slider`: inside temperature $T_C$, 240–290 K in steps of 10 K (starts at 270 K). The cold box label, arrow widths and labels, panel and metrics update live.

### Step 7 · The second law · insight

**Title:** Two ways to say the second law

**Scene:** The diagram goes. Two framed cards (`rect`, x 40–380 and x 420–760, y 50–310), each with a small diagram and the word "impossible" (tone `error`). Left card "Clausius": a hot box and a cold box (`rect`s) with a machine `circle` between them, and fat arrows carrying heat from the cold box up through the machine into the hot box, with no work arrow. Right card "Kelvin": a hot box, an engine `circle`, a fat arrow of 100 J of heat in and a fat arrow of 100 J of work out (tone `result`), and `text` "no cold side". Under the cards: "Heat never flows from cold to hot on its own." and "No engine turns all its heat into work."

**Body:**

Everything so far comes from one law of nature, the <b>second law of thermodynamics</b>. Rudolf Clausius said it like this: heat cannot flow from a colder thing to a hotter one unless something else changes, such as work being done. A fridge needs its electricity.

Lord Kelvin said it another way: no engine working in a loop can turn all the heat it takes in into work. Some must go to a cold side. These are two ways of saying the same law: a machine that broke one could be used to break the other.

**Callout (concept):** The first law says you can't get more energy out than goes in. The second law says which way energy can flow, and how much heat can become work.

**Changes:** `− machine diagram and slider` · `+ two impossible machines` · `+ the two statements of the second law`

**Metrics:** QC = 0 J · W = 100 J · QH = 100 J · score = impossible

### Step 8 · Nobody beats Carnot · prove

**Title:** Why no engine can beat Carnot's

**Scene:** The cards go. A shared hot box (`rect`, tone `error`, x 40–440, y 40–100) "hot side: 600 K" and cold box (`rect`, tone `blue`, x 40–440, y 340–400) "cold side: 300 K". Between them, left: a "super engine" (`circle`, r 45, centre (130, 220)) with fat arrows 100 J down from the hot box, 60 J of work across to the right, 40 J down to the cold box. Right: a Carnot "fridge" (`circle`, r 45, centre (350, 220)), driven by the 60 J, with fat arrows 60 J up from the cold box and 120 J up into the hot box. Right: a `panel` (x 470, y 60, w 300) "Add it up": "Super engine, 60%:", "100 J in, 60 J work, 40 J out", "Carnot fridge, given 60 J:", "60 J from cold, 120 J to hot", "Hot side: $-100 + 120 = +20$ J", "Cold side: $+40 - 60 = -20$ J", "Work left over: 0 J", "20 J moved from cold to hot!" (highlighted).

**Body:**

Suppose someone builds a super engine between 600 K and 300 K that is 60% efficient, better than Carnot's 50%. Let its 60 J of work drive Carnot's engine backwards, as a fridge between the same two sides.

Add it up. The hot side gives 100 J and gets 120 J back. The cold side gets 40 J and gives 60 J. No work is left over. Together, the machines move <b>20 J from cold to hot with nothing else changing</b>. Clausius's law forbids that, so the super engine can't exist.

**Callout (insight):** The same argument shows that every perfect (reversible) engine between two temperatures has the same efficiency, $1 - T_C \div T_H$, whatever gas or machinery it uses.

**Changes:** `− the two cards` · `+ a super engine driving a Carnot fridge` · `+ the energy added up`

**Metrics:** QC = 20 J · W = 0 J · QH = 20 J · score = impossible

### Step 9 · The freezer · technique

**Title:** How good can a freezer be?

**Scene:** The pair goes. The machine diagram returns as a fridge: hot box "kitchen: 300 K", cold box "freezer: 255 K", arrows for taking 100 J out, labelled "$Q_C$ = 100 J", "$W$ = ?", "$Q_H$ = ?". Right: a `panel` (x 420, y 70, w 350) "Freezer": "Freezer: −18 °C = 255 K", "Kitchen: 27 °C = 300 K", "Best $\text{COP} = T_C \div (T_H - T_C)$", "= ?". After the answer the last line reads "$= 255 \div 45 = 5.7$" (highlighted) and the arrows read $W$ = 17.6 J, $Q_H$ = 117.6 J.

**Body:**

A freezer keeps ice cream at −18 °C in a kitchen at 27 °C. What is the best COP it could have? Change to kelvin first.

After the reveal:

<b>About 5.7.</b> $255 \div (300 - 255) = 255 \div 45 = 5.7$. Even a perfect freezer needs 17.6 J of work for every 100 J it takes out.

Compare the fridge part at 277 K: best COP 12. The freezer is further below the kitchen's temperature, so it has to work harder.

**Callout (warn):** Always use kelvin. In °C you would get $-18 \div 45 = -0.4$, which makes no sense for a COP.

**Changes:** `− the super engine and the fridge` · `+ the freezer` · `~ (after you answer) best COP 5.7`

**Metrics:** QC = 100 J · W = ? · QH = ? · score = ? (after the answer: W = 17.6 J · QH = 117.6 J · score = COP = 5.7)

**Interaction:** `input`: "Best COP of the freezer: …". Answer 5.67, tolerance 0.05. Hint for 6.67: "That is $T_H \div (T_H - T_C)$, the heat pump's COP. A freezer counts the heat it takes out of the cold side, so use $T_C$ on top." Hint for 0.18: "That is upside down. Put $T_C$ on top: $255 \div 45$." Hint for −0.4: "Those are °C. Use kelvin: 255 K and 300 K." Hint for 0.85: "That is $T_C \div T_H$. Divide $T_C$ by the gap, $T_H - T_C$." Any other answer: "Work out $255 \div (300 - 255)$."

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The machine diagram as the kitchen fridge (as in step 4) on the left, beside a `panel` of rules (x 400, w 370).

**Body:**

- A fridge or heat pump is a heat engine run <b>backwards</b>: work pushes heat from a cold side to a hot side.
- Energy is conserved: <b>$Q_H = Q_C + W$</b>.
- Fridge: $\text{COP} = Q_C \div W$. Heat pump: $\text{COP} = Q_H \div W$. A COP above 1 is normal: the machine moves heat; it doesn't make it.
- Best fridge: $\text{COP} = T_C \div (T_H - T_C)$, in kelvin. The colder the inside, the more work each joule costs.
- <b>Second law:</b> heat never flows from cold to hot on its own (Clausius), and no engine turns all its heat into work (Kelvin). So no engine beats Carnot's.

**Callout (next):** Next: why is the second law true? Counting the ways particles can share energy explains it, with a quantity called entropy.

**Changes:** `− freezer` · `+ the kitchen fridge` · `+ recap card`

**Metrics:** QC = 300 J · W = 100 J · QH = 400 J · score = COP = 3

## Recap

- A fridge or heat pump is a heat engine run backwards: work moves heat from cold to hot.
- $Q_H = Q_C + W$.
- Fridge: $\text{COP} = Q_C \div W$; heat pump: $\text{COP} = Q_H \div W$.
- Best fridge COP $= T_C \div (T_H - T_C)$, in kelvin.
- Second law (Clausius): heat never flows from cold to hot on its own. (Kelvin): no engine in a loop turns all its heat into work.
- Because of the second law, no engine between two temperatures beats Carnot's $1 - T_C \div T_H$.

## Practice

1. A fridge takes 600 J of heat out of its inside using 200 J of work. How much heat comes out of the back, and what is its COP? — **Answer:** 800 J; COP 3 — _Why:_ $Q_H = 600 + 200 = 800$ J; $\text{COP} = 600 \div 200 = 3$.
2. A heat pump has a COP of 4 and uses 500 W of electricity. How much heat does it give the house, and how much does it take from outside? — **Answer:** 2000 W; 1500 W — _Why:_ $Q_H = 4 \times 500 = 2000$ W; $Q_C = 2000 - 500 = 1500$ W.
3. What is the best possible COP of a fridge with its inside at 270 K in a room at 300 K? — **Answer:** 9 — _Why:_ $270 \div (300 - 270) = 270 \div 30 = 9$.
4. An inventor says her engine works between 500 K and 300 K, takes in 1000 J of heat and does 500 J of work each loop. Could it be true? — **Answer:** No — _Why:_ the best possible is $1 - 300 \div 500 = 40\%$, so at most 400 J of work; 50% would break the second law.
5. An air conditioner takes 3500 W of heat out of a room and has a COP of 3.5. How much electricity does it use, and how much heat does it blow out outside? — **Answer:** 1000 W; 4500 W — _Why:_ $W = 3500 \div 3.5 = 1000$ W; $Q_H = 3500 + 1000 = 4500$ W.

## Visuals needed

- Fridge (for kit `physics-2d`): a cabinet with a freezer shelf, food, a zigzag grille at the back and a plug. Until then: `rect`, `segment`, `counter`, open `polygon`.
- Engine / fridge diagram (as in `heat-engines`): hot box, machine circle, cold box, and fat `polygon` arrows whose widths show $Q_H$, $W$ and $Q_C$; the arrows turn round when the machine runs as a fridge (same ids, swapped ends).
- Heater and heat pump cards: `rect`, `circle` (fan), `segment` (bars, plug wires), fat arrows.
- Two machines sharing one hot box and one cold box (super engine driving a fridge).
- `panel`: engine and fridge facts, COP working, best COP, the energy added up, rules.

## Next up

`entropy`: the second law comes from counting: heat flows from hot to cold because spread-out energy has far more ways to be arranged.
