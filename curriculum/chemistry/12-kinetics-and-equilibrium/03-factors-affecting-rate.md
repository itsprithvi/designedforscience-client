---
id: factors-affecting-rate
module: 12-kinetics-and-equilibrium
title: 'Heat, crush, concentrate: speeding reactions up'
summary: Powder the marble, strengthen the acid or warm it up, and the fizzing speeds up. Use collision theory to see exactly why each one works, and why heat works best.
level: intermediate
minutes: 9
requires: [collision-theory]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Heat, crush, concentrate: speeding reactions up

## Why this matters

A fridge keeps milk fresh by slowing reactions down; a pressure cooker cooks dal faster by heating it above 100 °C; flour mills must keep fine dust away from flames. All of these come from the same few rules about collisions. This lesson explains each one, and shows why temperature has such a big effect.

## Goals

1. Explain why a higher concentration (or pressure) speeds a reaction up (ticks at step 2)
2. Work out how cutting a solid up increases its surface area (ticks at step 3)
3. Explain why a small rise in temperature has a big effect on rate (ticks at step 5)
4. Use the rule of thumb that the rate about doubles for every 10 °C (ticks at step 7)

## Misconceptions this lesson fixes

- **Heating speeds a reaction up only because particles collide more often** → a 10 °C rise speeds particles up by about 2 %, yet the rate about doubles (step 4).
- **The rate goes up by the same percentage as the temperature** → 20 → 30 °C is not "50 % hotter"; what counts is how many collisions beat $E_a$ (step 4).
- **A faster reaction makes more product** → hot and cold curves both end at 60 cm³ (step 6).

## Metrics (HUD)

| key  | label         | meaning                           |
| ---- | ------------- | --------------------------------- |
| c    | Concentration | acid concentration                |
| area | Surface area  | total surface of the marble       |
| T    | Temperature   | temperature of the mixture        |
| rate | Rate          | rate compared with the normal mix |

Checked values (python3): surface area of a 2 cm cube = 6 × 2 × 2 = 24 cm²; 8 cubes of 1 cm = 8 × 6 × 1 = 48 cm²; 64 cubes of 0.5 cm = 64 × 6 × 0.25 = 96 cm². Temperature, $E_a$ = 50 kJ/mol, $R$ = 8.31 J/(mol K): fraction of collisions ≥ $E_a$ ∝ $e^{-E_a/RT}$; ratio to 20 °C (293 K): 30 °C 1.97, 40 °C 3.71, 50 °C 6.73. Mean speed ∝ $\sqrt T$: $\sqrt{303/293}$ = 1.017 (+1.7 %), $\sqrt{313/293}$ = 1.034 (+3.4 %), $\sqrt{323/293}$ = 1.050 (+5.0 %). The energy-distribution curves use $f(E) \propto \sqrt E\,e^{-E/kT}$ with $E_a$ drawn at 3 kT (20 °C) so the tail is visible. Gas curves: $60(1-0.5^{t/20})$ at 20 °C and $60(1-0.5^{t/10})$ at 30 °C, both → 60 cm³. Rule of thumb: 80 s ÷ 2 ÷ 2 = 20 s.

## Storyboard

### Step 1 · Three changes · problem

**Title:** Why do these all fizz faster?

**Scene:** Four small conical flasks (`glass`, 100 × 120, bases at x 115, 305, 495, 685, y 270) of acid with marble, bubbles stronger in the last three. Under each: "chips, 20 °C / 1 mol/dm³ acid", "powder, 20 °C / 1 mol/dm³ acid", "chips, 20 °C / 2 mol/dm³ acid", "chips, 40 °C / 1 mol/dm³ acid". Above: "normal", then "faster" (green) three times. Bottom: "Three different changes, all faster. Why?"

**Body:**

Four flasks of marble and hydrochloric acid. The first is the normal mix. In the others you change <b>one thing</b>: powder instead of chips, acid twice as strong, or acid at 40 °C.

All three fizz faster than the first. Three very different changes. Collision theory explains every one of them.

**Callout (concept):** Recall: a reaction needs collisions, with energy at least $E_a$, the right way round.

**Changes:** `+ four flasks, one change in each` · `+ the question`

**Metrics:** c = ? · area = ? · T = ? · rate = ?

### Step 2 · Concentration · explore

**Title:** More particles, more collisions

**Scene:** Flasks go. Left: a `particleBox` (x 60–390, y 70–330) of red acid particles flying about (gas layout with motion lines) above a grey `rect` "marble surface"; key "red: acid particles". Right: `panel` "Concentration": "acid: 1 mol/dm³", "12 acid particles in the box", "hits on the marble: × 1", "rate: × 1" (highlighted). Slider: 0.5, 1 or 2 mol/dm³ → 6, 12 or 24 particles, × 0.5, × 1, × 2.

**Body:**

Concentration is how many particles are packed into each dm³. Drag the slider to change the acid’s concentration and watch the box.

Twice the concentration puts <b>twice as many</b> acid particles next to the marble, so twice as many hit it each second. Each hit has the same chance of working, so the rate doubles.

**Callout (tip):** For gases, raising the pressure squeezes the same particles into less space. That raises the concentration, with the same effect.

**Changes:** `− flasks` · `+ box of acid particles above the marble` · `+ slider: concentration`

**Metrics:** c = 1 mol/dm³ · area = — · T = 20 °C · rate = × 1 (live: 0.5 → × 0.5; 2 → × 2)

**Interaction:** `slider`: acid concentration, stops 0.5, 1, 2 mol/dm³. Particles, panel and metrics update.

### Step 3 · Surface area · derive

**Title:** Cut it up: more surface to hit

**Scene:** Box goes. Left: the front view of the marble as grey squares in a 200 × 200 area: one square, then 2 × 2, then 4 × 4 (gaps between); caption "front view: 1 cube" / "8 cubes (one layer shown)" / "64 cubes (one layer shown)". Right: `panel` "Same 2 cm cube of marble, cut up": "1 cube, side 2 cm", "each face: 2 × 2 cm²", "faces: 1 × 6 = 6", "surface area: 24 cm²" (highlighted), "same mass, rate × 1". A toggle picks 1, 8 or 64 cubes (side 1 cm: 48 faces, 48 cm², × 2; side 0.5 cm: 384 faces, 96 cm², × 4).

**Body:**

Acid can only hit the particles on the <b>outside</b> of a solid. Those inside are hidden. Cut the same marble into smaller pieces and switch between them.

A 2 cm cube has 6 faces of 4 cm²: 24 cm². Cut it into 8 cubes of 1 cm: $8 \times 6 = 48$ faces of 1 cm², so 48 cm². Cut again: 96 cm². Each cut <b>doubles</b> the surface, so it doubles the collisions.

**Callout (insight):** This is why powders react so fast, and why a sugar cube dissolves slower than loose sugar.

**Changes:** `− particle box` · `+ the marble cut into cubes` · `+ switch: how many pieces`

**Metrics:** c = 1 mol/dm³ · area = 24 cm² · T = 20 °C · rate = × 1 (8 cubes: 48 cm², × 2; 64 cubes: 96 cm², × 4)

**Interaction:** `toggle`: "1 cube", "8 cubes", "64 cubes". Squares split, panel and metrics update.

### Step 4 · A little warmer · predict

**Title:** Warm the acid by 10 °C

**Scene:** Cubes go. Left: `axes` "collision energy" / "number of collisions" (no numbers). A dashed grey curve (20 °C) and a blue curve (30 °C) of collision energies, an orange dashed line marked $E_a$, and the area under the blue curve beyond $E_a$ shaded orange. Key: "dashed: 20 °C blue: now shaded: hard enough". Right: `panel` "Compared with 20 °C": "temperature: 30 °C", "particle speed: +1.7 %", "hard-enough hits: ?", "(for $E_a$ = 50 kJ/mol)". After the reveal the third line reads "× 1.97" (highlighted).

**Body:**

Warm the acid from 20 °C to 30 °C. On the absolute (kelvin) scale that is only 293 K to 303 K, so the particles move about <b>2 % faster</b>. How much faster is the reaction?

After the reveal:

<b>About twice as fast.</b> The particles barely speed up, but the number of collisions with energy over $E_a$ almost doubles.

The graph shows why. Its shaded tail is the hard-enough collisions. Warming the acid stretches the curve to the right, and the tail grows much more than the rest.

**Changes:** `− cubes` · `+ graph of collision energies at 20 °C and 30 °C` · `~ (after you answer) the rate fills in`

**Metrics:** c = 1 mol/dm³ · area = — · T = 30 °C · rate = ? (after: × 1.97)

**Interaction:** `predict`: "From 20 °C to 30 °C, the rate goes up by about…" (a) "2 %, the same as the particle speed" — hint: "Faster particles do collide a little more often. But look at the shaded tail: the hard-enough collisions grow far more." (b) "10 %, the same as the 10 °C rise" — hint: "Rates don’t follow the °C numbers. What matters is how many collisions get over $E_a$." (c) "about double" ✔

### Step 5 · Hotter collisions · explore

**Title:** Heat makes more hits hard enough

**Scene:** As step 4, now with a temperature slider (20–50 °C, step 10). The blue curve flattens and shifts right, the shaded tail grows, and the panel shows the speed rise and the hard-enough ratio: 20 °C +0 %, × 1; 30 °C +1.7 %, × 1.97; 40 °C +3.4 %, × 3.71; 50 °C +5.0 %, × 6.73.

**Body:**

This graph shows how many collisions have each energy. Most are gentle; a few are very hard. Only the shaded tail, beyond $E_a$, can react. Drag the temperature up.

The curve flattens and stretches to the right. The particles speed up only a little, but the tail grows fast: from 20 °C to 50 °C the hard-enough hits go up almost <b>7 times</b>.

**Callout (tip):** The graph is drawn for a smaller $E_a$ so you can see the tail. For $E_a$ = 50 kJ/mol the real tail is far thinner, but it grows by the numbers in the card.

**Changes:** `~ the card shows the rate` · `+ slider: temperature`

**Metrics:** c = 1 mol/dm³ · area = — · T = 20 °C · rate = × 1 (live as listed above)

**Interaction:** `slider`: temperature 20–50 °C, step 10. Curve, tail, panel and metrics update.

### Step 6 · Faster, not more · insight

**Title:** Heat makes it faster, not bigger

**Scene:** Energy graph goes. Left: `axes` time 0–120 s, volume of $\ce{CO2}$ 0–70 cm³ with two curves: 20 °C (blue) and 30 °C (red, twice as steep), both levelling at 60 cm³. Right: "Hotter: steeper at the start", "Both end at 60 cm³", "same marble, same gas" (green).

**Body:**

Here is the gas from 0.25 g of marble at 20 °C and at 30 °C. The hot curve is about twice as steep at the start.

But both curves level off at the <b>same 60 cm³</b>. The amount of gas depends on how much marble there is. Temperature, concentration and surface area change only how <b>fast</b> you get there.

**Callout (warn):** Speeding a reaction up does not make more product. A faster reaction finishes sooner with the same amount.

**Changes:** `− energy graph` · `+ gas curves at 20 °C and 30 °C`

**Metrics:** c = 1 mol/dm³ · area = — · T = 20 °C vs 30 °C · rate = × 2, same 60 cm³

### Step 7 · Your turn · technique

**Title:** Twice as fast every 10 °C

**Scene:** Curves go. Left: `panel` "Your turn": "20 °C: 80 s", "rate doubles every 10 °C", "40 °C: ? s". Right: a flask with "40 °C: ? s". After the answer: "20 °C: 80 s", "30 °C: rate × 2, so 80 ÷ 2 = 40 s", "40 °C: rate × 2 again, so 40 ÷ 2 = 20 s", "answer: 20 s (rate × 4)" (highlighted); the flask label becomes "40 °C: 20 s".

**Body:**

Many reactions near room temperature roughly double their rate for every 10 °C rise. A reaction takes 80 s at 20 °C. About how long does it take at 40 °C?

After the reveal:

From 20 °C to 40 °C is two 10 °C rises, so the rate doubles twice: × 4. The time is $80 \div 4 = $ <b>20 s</b>.

**Callout (tip):** The rule of thumb is only rough. It depends on $E_a$: reactions with a higher $E_a$ speed up even more.

**Changes:** `− gas curves` · `+ working` · `~ (after you answer) the working fills in`

**Metrics:** c = 1 mol/dm³ · area = — · T = 20 → 40 °C · rate = ? (after: × 4)

**Interaction:** `input`: "Time at 40 °C = … s", answer 20 (tolerance 0.5). Hints: 40 → "That is 30 °C. From 30 °C to 40 °C the rate doubles again."; 160 or 320 → "Faster means a shorter time: divide, don’t multiply."; 60 → "Doubling the rate halves the time each time: 80 → 40 → ?"; other → "Count the 10 °C rises from 20 °C to 40 °C. Each one halves the time."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A wide `panel` "Rules": "Concentration up (or gas pressure up): more collisions each second", "Smaller pieces: more surface, more collisions each second", "Temperature up: a bit more collisions, many more hard enough", "Rule of thumb: rate about doubles for every 10 °C", "Faster, not more: the amount of product stays the same".

**Body:**

- <b>Concentration</b> (or pressure, for gases): more particles in the same space, more collisions each second.
- <b>Surface area</b>: smaller pieces expose more particles, so more collisions each second.
- <b>Temperature</b>: a few more collisions, and many more of them hard enough to beat $E_a$.
- Rule of thumb: the rate roughly doubles for every 10 °C rise.
- These change how fast, not how much product you get.

**Callout (next):** Next: a catalyst speeds a reaction up without being used up. It lowers the hill itself.

**Changes:** `− working` · `+ rules`

**Metrics:** c = higher → faster · area = larger → faster · T = hotter → much faster · rate = × 2 per 10 °C

## Recap

- Higher concentration or gas pressure → more frequent collisions → faster.
- Larger surface area (smaller pieces) → more frequent collisions → faster.
- Higher temperature → slightly more collisions and far more with energy ≥ $E_a$ → much faster.
- Many reactions roughly double in rate for each 10 °C rise.
- None of these change how much product forms.

## Practice

1. Why does magnesium powder react faster with acid than a magnesium ribbon of the same mass? — **Answer:** the powder has a much larger surface area — _Why:_ more magnesium atoms are exposed, so there are more collisions each second.
2. A 3 cm cube is cut into 27 cubes of 1 cm. What happens to the surface area? — **Answer:** it goes from 54 cm² to 162 cm² (× 3) — _Why:_ 6 × 9 = 54; 27 × 6 × 1 = 162.
3. The acid concentration is halved. What happens to the number of acid–marble collisions per second? — **Answer:** it halves — _Why:_ half as many acid particles in each dm³ next to the marble.
4. Why does milk stay fresh longer in a fridge at 5 °C than on a table at 25 °C? — **Answer:** the reactions that spoil it are much slower — _Why:_ at a lower temperature far fewer collisions have energy ≥ $E_a$; by the rule of thumb, 20 °C cooler is about 4 times slower.
5. A reaction takes 120 s at 25 °C. Using the rule of thumb, about how long does it take at 55 °C? — **Answer:** 15 s — _Why:_ three 10 °C rises → rate × 2 × 2 × 2 = × 8, so 120 ÷ 8 = 15 s.

## Visuals needed

- `glass` conical flasks (small) with bubbles and solid.
- `particleBox` (heat 2, motion arrows) above a `rect` marble surface; `n` changes with concentration.
- `rect` squares for the cut-up cube (front view).
- `axes`, `plot` and a framed `polygon` (shaded tail) for the energy distribution; `segment` for $E_a$.
- `axes` + two `plot`s for hot and cold gas curves; `panel` for working.

## Next up

`catalysts`: instead of giving particles more energy, a catalyst lowers the hill, so more collisions get over it at the same temperature.
