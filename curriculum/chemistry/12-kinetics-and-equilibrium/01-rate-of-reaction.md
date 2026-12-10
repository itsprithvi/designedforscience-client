---
id: rate-of-reaction
module: 12-kinetics-and-equilibrium
title: 'How fast? Measuring the rate'
summary: Drop marble chips into acid and it fizzes, fast at first and then slower and slower. Learn to measure how fast a reaction goes, at any moment.
level: intermediate
minutes: 9
requires: [signs-of-a-reaction, concentration]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# How fast? Measuring the rate

## Why this matters

Some reactions are over in a flash (a sparkler), some take years (a rusting gate). Chemists, cooks and drug makers all need to know how fast a reaction goes, and whether it speeds up or slows down. This lesson turns "how fast" into a number you can measure and read off a graph.

## Goals

1. Follow a reaction by measuring the gas it gives off over time (ticks at step 2)
2. Work out an average rate as change in amount ÷ time (ticks at step 4)
3. Find the rate at one instant from the slope of a tangent (ticks at step 5)
4. Explain why a reaction slows down as it goes (ticks at step 6)

## Misconceptions this lesson fixes

- **A reaction speeds up once it gets going** → the first 20 s make half of all the gas; every later chunk makes less (step 3).
- **A reaction goes at one steady speed** → the points would lie on a straight line, but the curve bends over (step 3).
- **The higher the graph, the faster the reaction** → the rate is the slope, not the height; at 120 s the curve is highest but almost flat (step 6).

## Metrics (HUD)

| key  | label         | meaning                                 |
| ---- | ------------- | --------------------------------------- |
| t    | Time          | time since the chips went in            |
| vol  | Gas collected | volume of carbon dioxide in the syringe |
| rate | Rate          | how fast the gas is being made          |

Checked values (python3): 0.25 g of $\ce{CaCO3}$ ($M = 40.1 + 12.0 + 3 \times 16.0 = 100.1$ g/mol) is 0.0025 mol, giving 0.0025 mol $\ce{CO2}$ = 0.0025 × 24 000 = 60 cm³ at RTP, mass 0.0025 × 44.0 = 0.11 g. Equation balances: Ca 1, C 1, O 3, H 2, Cl 2 on each side. Model curve $V = 60(1 - 0.5^{t/20})$: 0, 30.0, 45.0, 52.5, 56.3, 58.1, 59.1 cm³ at 0, 20, …, 120 s. Gains per 20 s: 30, 15, 7.5, 3.75 (3.8), 1.9, 0.9. Tangent slopes $60 \ln 2/20 \times 0.5^{t/20}$: 2.08 (2.1), 1.04 (1.0), 0.52, 0.26, 0.13, 0.065, 0.032 cm³/s. Averages: 30 ÷ 20 = 1.5; 60 ÷ 120 = 0.5; (45.0 − 30.0) ÷ 20 = 0.75 cm³/s. Thiosulfate equation balances: Na 2, S 2, O 3, H 2, Cl 2.

## Storyboard

### Step 1 · Fizzing marble · problem

**Title:** How fast is this reaction going?

**Scene:** Left: a conical flask (`glass` conical, base (110, 330)) with blue acid, grey chips at the bottom, bubbles and a bung; label "marble chips + acid". A delivery tube (`polygon`, open) runs up and across to a gas syringe built from `rect`s (barrel x 200–400, y 135–165, grey gas, plunger head, rod and thumb pad `segment`s), scale 0, 20, 40, 60 under it, "gas syringe" above. `text` "reaction under way" at the top, the equation $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$ at the bottom. Right: empty `axes` (x 480–760, y 80–350; time 0–120 s, volume 0–70 cm³) and "How fast? Steady?" in the middle.

**Body:**

Drop a few marble chips into hydrochloric acid and they fizz. The bubbles are carbon dioxide gas. A tube carries the gas into a <b>gas syringe</b>, which pushes out as it fills.

At first the fizzing is furious. Later it is gentle. How can you put a number on <b>how fast</b> a reaction is going? And is it the same speed all the way through?

**Callout (concept):** Marble is calcium carbonate, $\ce{CaCO3}$. Safe in class: dilute acid, a few small chips, and goggles on.

**Changes:** `+ flask of marble chips and acid` · `+ gas syringe` · `+ empty graph of gas against time`

**Metrics:** t = ? · vol = ? · rate = ?

### Step 2 · Watch the gas · explore

**Title:** Read the syringe every 20 seconds

**Scene:** As step 1; the top text becomes "$t = 0$ s". A slider sets the time 0–120 s in 20 s steps: the plunger moves out to the volume, bubbles thin out, and the graph `plot` draws the curve with a dot every 20 s up to that time.

**Body:**

Drag the time slider. Every 20 seconds you read the syringe and plot a point. The flask holds 0.25 g of marble, so in the end it makes <b>60 cm³</b> of gas.

Watch the gaps between the points. The curve climbs steeply at first, then <b>bends over</b> and goes flat when the marble is used up.

**Callout (tip):** 60 cm³ of $\ce{CO2}$ at room temperature and pressure (RTP, 24 dm³/mol) is $60 \div 24\,000 = 0.0025$ mol, made from 0.0025 mol $= 0.25$ g of $\ce{CaCO3}$.

**Changes:** `~ graph fills in as time passes` · `~ syringe plunger moves out` · `+ time slider`

**Metrics:** t = 0 s · vol = 0.0 cm³ · rate = ? (live: 20 s 30.0; 40 s 45.0; 60 s 52.5; 80 s 56.3; 100 s 58.1; 120 s 59.1 cm³)

**Interaction:** `slider`: time 0–120 s, step 20. Plunger, bubbles, curve and metrics update.

### Step 3 · Which 20 seconds? · predict

**Title:** When is the gas made fastest?

**Scene:** Flask and syringe go. Left: a `panel` "Gas made in each 20 seconds" with six lines "0–20 s: ? cm³ of gas" … "100–120 s: ? cm³ of gas". Right: the full curve. After the reveal the panel fills in (30, 15, 7.5, 3.8, 1.9, 0.9) with the first line highlighted, and orange rise `segment`s on the graph for the first four chunks, the first three labelled +30, +15, +7.5.

**Body:**

Split the two minutes into 20-second chunks. In which chunk does the syringe gain the most gas?

After the reveal:

The first 20 s make 30 cm³, half of all the gas. The next 20 s make only 15 cm³, then 7.5 cm³, and so on.

The reaction is <b>fastest at the start</b> and slows down all the way through.

**Changes:** `− flask and syringe` · `+ table of gas made in each 20 s` · `~ (after you answer) the gains fill in`

**Metrics:** t = 0–120 s · vol = 60.0 cm³ in all · rate = ? (after the reveal: fastest at the start)

**Interaction:** `predict`: "The most gas is made in…" (a) "the first 20 seconds" ✔ (b) "the last 20 seconds, once the reaction gets going" — hint: "Look at the end of the curve: it is nearly flat. From 100 s to 120 s only about 1 cm³ is made." (c) "every 20 seconds makes the same amount" — hint: "Then the points would lie on a straight line. This curve bends over."

### Step 4 · Average rate · derive

**Title:** Rate is change divided by time

**Scene:** The table goes. On the graph: an orange run (0–20 s, "20 s") and rise (0–30 cm³, "30 cm³") with a dashed chord. Left: `panel` "Average rate": "rate = change in amount ÷ time taken" (as a fraction), "first 20 s: 30 cm³ ÷ 20 s = 1.5 cm³/s" (highlighted), "whole reaction: 60 cm³ ÷ 120 s = 0.5 cm³/s", "in solution: change in concentration ÷ time", "units: $\pu{mol dm-3 s-1}$ (mol/L per second)".

**Body:**

Speed is distance ÷ time. A reaction’s <b>rate</b> works the same way: how much changes, divided by the time it takes.

In the first 20 s, 30 cm³ of gas appears, so the average rate is $30 \div 20 = 1.5$ cm³/s. Over the whole 120 s it is only $60 \div 120 = 0.5$ cm³/s.

For a solution, measure the change in concentration instead. Then the rate is in mol/dm³ per second, written $\pu{mol dm-3 s-1}$.

**Callout (concept):** You can measure a reactant disappearing or a product appearing. Both tell you the rate.

**Changes:** `− table` · `+ rise and run for the first 20 s` · `+ working`

**Metrics:** t = 0–20 s · vol = 30.0 cm³ · rate = 1.5 cm³/s

### Step 5 · Rate at an instant · explore

**Title:** The slope of the tangent

**Scene:** Rise and run go. An orange tangent `line` touches the curve at the chosen time. Left: `panel` "Rate at one instant": "at $t$ = 0 s the volume is 0.0 cm³", "draw the tangent: the line that", "touches the curve at that moment", "its slope = 2.1 cm³/s" (highlighted), "= the rate at that instant". A slider moves the time 0–100 s.

**Body:**

An average hides the details: the reaction is faster at the start of those 20 s than at the end. To get the rate at <b>one moment</b>, draw a tangent, the straight line that touches the curve there.

The slope of the tangent is the rate at that instant. Drag the slider and watch the tangent flatten as the reaction slows.

**Callout (tip):** Slope = rise ÷ run, read off any two points on the tangent line. At $t = 0$ the slope is about 2.1 cm³/s.

**Changes:** `− rise and run` · `+ tangent line` · `+ slider: time`

**Metrics:** t = 0 s · vol = 0.0 cm³ · rate = 2.1 cm³/s (live: 20 s 1.0; 40 s 0.52; 60 s 0.26; 80 s 0.13; 100 s 0.065 cm³/s)

**Interaction:** `slider`: time 0–100 s, step 20. Tangent, panel and metrics update.

### Step 6 · Why it slows · insight

**Title:** Fewer reactant particles, slower reaction

**Scene:** Panel goes. Left: two `particleBox`es, "start" (4 grey marble particles, 20 red acid particles) and "after 60 s" (4 grey, 5 red); key "red: acid particles grey: marble" and "fewer acid particles → slower". Right: the curve with tangents at 0 s and 60 s.

**Body:**

Every bit of gas uses up some marble and some acid. As the reactants are used up, there are <b>fewer particles left</b> to react, so the reaction slows down.

When the 0.25 g of marble is all gone, the rate is zero. The curve goes flat at 60 cm³.

**Callout (warn):** The rate is the <b>slope</b> of the graph, not its height. At 120 s the curve is at its highest, but it is almost flat: the reaction has nearly stopped.

**Changes:** `− working and slider` · `+ particles at the start and after 60 s` · `~ tangents at 0 s and 60 s`

**Metrics:** t = 0 s → 60 s · vol = 0 → 52.5 cm³ · rate = 2.1 → 0.26 cm³/s

### Step 7 · Other ways to measure · technique

**Title:** Three ways to follow a reaction

**Scene:** Graph and particles go. Left: the method picture; right: `panel` "How to follow it". A toggle picks:

- **Gas volume:** flask and gas syringe; "measure: volume of gas". Panel: "Collect the gas in a gas syringe.", "Read the volume every 10 or 20 s.", "Graph: volume against time.", "Steep line = fast reaction."
- **Mass loss:** flask with a cotton-wool plug on a balance reading "149.89 g"; "measure: mass lost". Panel: "Stand the flask on a balance.", "$\ce{CO2}$ escapes: the mass falls.", "Here it falls by 0.11 g in all.", "Cotton wool keeps acid spray in."
- **Cloudiness:** flask of pale yellow liquid on paper marked with a cross; "measure: time for the cross to vanish", and the equation $\ce{Na2S2O3 + 2HCl -> 2NaCl + S + SO2 + H2O}$ along the bottom. Panel: "Sodium thiosulfate + acid.", "Tiny bits of sulfur cloud it.", "Time until the cross vanishes.", "Shorter time = faster reaction."

**Body:**

You can follow a reaction by measuring anything that changes steadily as it goes. Switch between three common methods.

Gas volume and mass loss work when a gas is given off. A cloudy or coloured product can be timed by eye or with a light meter.

**Callout (tip):** The sulfur method gives off a little sulfur dioxide, which irritates the lungs: use small amounts in a well-aired lab, with goggles.

**Changes:** `− graph and particles` · `+ method picture and steps` · `+ switch: three methods`

**Metrics:** t = every few seconds · vol = volume (mass; cloudiness) · rate = change ÷ time

**Interaction:** `toggle`: "Gas volume", "Mass loss", "Cloudiness". Picture, panel and metrics update.

### Step 8 · Your turn · technique

**Title:** The average rate from 20 s to 40 s

**Scene:** The curve returns with an orange run and rise from 20 s to 40 s. Left: `panel` "Your turn": "at 20 s: 30.0 cm³; at 40 s: 45.0 cm³", "average rate from 20 s to 40 s = ?". After the answer: "gas made: 45.0 − 30.0 = 15.0 cm³", "time: 40 − 20 = 20 s", "rate = 15.0 ÷ 20 = 0.75 cm³/s" (highlighted).

**Body:**

Back to the marble chips. At 20 s the syringe reads 30.0 cm³; at 40 s it reads 45.0 cm³. What is the average rate between them, in cm³/s?

After the reveal:

Gas made: $45.0 - 30.0 = 15.0$ cm³, in $40 - 20 = 20$ s. Average rate $= 15.0 \div 20 = $ <b>0.75 cm³/s</b>, half the rate of the first 20 s.

**Changes:** `− methods` · `+ graph with 20–40 s marked` · `~ (after you answer) the working fills in`

**Metrics:** t = 20–40 s · vol = 30.0 → 45.0 cm³ · rate = ? (after: 0.75 cm³/s)

**Interaction:** `input`: "Average rate = … cm³/s", answer 0.75 (tolerance 0.01). Hints: 2.25 → "That is the total volume at 40 s divided by 20 s. Use only the gas made between 20 s and 40 s."; 1.5 → "That is the rate for the first 20 s. Use the readings at 20 s and 40 s."; 1.125 → "Divide by the 20 s between the readings, not by 40 s."; other → "Subtract the two volumes, then divide by the time between them (20 s)."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The curve with the tangent at the start; left: `panel` "Rules" with the five rules below.

**Body:**

- The <b>rate</b> of a reaction is how much changes ÷ the time it takes.
- Follow a reaction by measuring something that changes: gas volume, mass or cloudiness.
- Average rate covers a stretch of time; the <b>slope of the tangent</b> gives the rate at one instant.
- Rate is the slope of the graph, not its height.
- Reactions are fastest at the start and slow down as the reactants are used up.

**Callout (next):** Next: why do particles react at all? Collision theory: they must hit, hit hard enough, and hit the right way round.

**Changes:** `− working` · `+ rules` · `+ tangent at the start`

**Metrics:** t = 0–120 s · vol = 60.0 cm³ · rate = 2.1 cm³/s at the start

## Recap

- Rate = change in amount ÷ time taken (cm³/s, g/s or mol dm⁻³ s⁻¹).
- Follow a reaction by gas volume, mass loss or cloudiness.
- Average rate is over a stretch of time; instantaneous rate is the slope of the tangent.
- Rate is the slope, not the height, of an amount–time graph.
- Reactions slow down as reactants are used up.

## Practice

1. A reaction makes 40 cm³ of gas in 20 s. What is the average rate? — **Answer:** 2 cm³/s — _Why:_ 40 ÷ 20 = 2.
2. A flask loses 0.24 g of mass in 60 s. What is the average rate of mass loss? — **Answer:** 0.004 g/s — _Why:_ 0.24 ÷ 60 = 0.004.
3. On a gas–time graph, where is the reaction fastest? — **Answer:** where the curve is steepest, usually at the start — _Why:_ the rate is the slope.
4. The concentration of an acid falls from 1.00 to 0.80 mol/dm³ in 50 s. What is the average rate? — **Answer:** 0.004 mol dm⁻³ s⁻¹ — _Why:_ (1.00 − 0.80) ÷ 50 = 0.20 ÷ 50 = 0.004.
5. 0.50 g of marble ($\ce{CaCO3}$, 100.1 g/mol) reacts with excess acid. What volume of $\ce{CO2}$ is made at RTP, and why does the curve go flat? — **Answer:** 120 cm³; it goes flat when the marble is used up — _Why:_ 0.50 ÷ 100.1 = 0.0050 mol, × 24 000 cm³ = 120 cm³; with no marble left the rate is zero.

## Visuals needed

- `glass` conical with liquid, chips (`solid`), bubbles and a bung.
- Gas syringe (no kit entity): `rect` barrel, gas and plunger head, `segment` rod and thumb pad, `text` scale.
- `axes` + `plot` (curve with dots), `line` for tangents, `segment` for rise and run.
- `particleBox` with two kinds for the reactant particles.
- `panel` for working; balance and paper cross built from `rect` and `text`.

## Next up

`collision-theory`: why fewer particles means a slower reaction: reactions happen when particles collide hard enough and the right way round.
