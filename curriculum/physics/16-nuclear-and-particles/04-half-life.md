---
id: half-life
module: 16-nuclear-and-particles
title: Half-life and the decay law
summary: Charcoal from an ancient fire still holds a little carbon-14. How much is left tells you, to within a few decades, how many thousand years ago the fire went out.
level: advanced
minutes: 10
requires: [radioactivity]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Half-life and the decay law

## Why this matters

Archaeologists dig up charcoal from an ancient cooking fire. It holds only a quarter of the carbon-14 that fresh wood has. Nobody wrote down a date, yet you can work out how long ago the wood stopped growing. The same idea tells a hospital how long a patient given radioactive iodine should keep away from small children, and how long nuclear waste must be stored.

## Goals

1. Predict that a radioactive sample halves, then halves again, instead of running out (ticks at step 2)
2. See that each nucleus decays at a random moment, yet a large sample halves in a fixed time (ticks at step 3)
3. Use $N = N_0\,(\tfrac12)^{t/T_{1/2}} = N_0\,e^{-\lambda t}$ and $T_{1/2} = 0.693/\lambda$ (ticks at step 4)
4. Use activity $A = \lambda N$, in becquerels (ticks at step 6)
5. Find an age from the fraction left, with half-lives and with logarithms (ticks at step 8)

## Misconceptions this lesson fixes

- **After two half-lives everything has decayed** → after one half-life half is left, after two a quarter: 800,000 → 400,000 → 200,000 (step 2).
- **The nuclei left are the "strong" ones that won't decay** → each surviving nucleus has exactly the same chance as before; the sample keeps halving (steps 2 and 3).
- **You can tell which nucleus will decay next** → the grid shows decays at random places; only the total is predictable (step 3).
- **Half-life is half the time the sample lasts** → it never all goes; the curve gets closer and closer to zero (step 4).
- **Heating or crushing a sample changes its half-life** → decay happens inside the nucleus; each isotope has its own fixed half-life (step 5).

## Metrics (HUD)

| key  | label         | meaning                                                 |
| ---- | ------------- | ------------------------------------------------------- |
| t    | Time          | time since the start (or since the tree died)           |
| left | Left          | share of the original nuclei not yet decayed            |
| half | Half-life     | $T_{1/2}$: time for half of the nuclei to decay         |
| lam  | Decay const λ | $\lambda$: chance per unit time that one nucleus decays |

Constants and checks (python3), $\ln 2 = 0.693$. Iodine-131: $T_{1/2} = 8.0$ days (measured 8.02). $\lambda = 0.693 / 8.0 = 0.0866$ per day, "0.087 per day"; chance of one nucleus decaying in one day $1 - 2^{-1/8} = 0.083$, "about 8%". Halving from 100: 0 d 100, 8 d 50, 16 d 25, 24 d 12.5, 32 d 6.25. Predict: 800,000 → 400,000 → 200,000 (16 days). Grid: 100 nuclei with decay times drawn at random with $T_{1/2} = 8$ days (seeded, rounded to 0.1 day; listed in the lesson code); nuclei left at 8, 16, 24, 32 days: 49, 25, 12, 6 (expected 50, 25, 12.5, 6.25). Activity: $\lambda = 0.693 / (8.0 \times 86\,400\ \text{s}) = 1.0 \times 10^{-6}$ per second; a 400 MBq capsule holds $N = A/\lambda = 4 \times 10^8 / 1.0 \times 10^{-6} = 4.0 \times 10^{14}$ nuclei, mass $4.0 \times 10^{14} / 6.02 \times 10^{23} \times 131$ g $= 8.7 \times 10^{-8}$ g $= 0.087$ μg ("less than a tenth of a microgram"); 400 → 200 → 100 → 50 → 25 MBq at 0, 8, 16, 24, 32 days. Other half-lives: cobalt-60 5.3 years (5.27), $\lambda = 0.13$ per year; carbon-14 5730 years, $\lambda = 0.693 / 5730 = 1.21 \times 10^{-4}$ per year; uranium-238 4.5 billion years, $\lambda = 1.5 \times 10^{-10}$ per year. Charcoal with a quarter left: 2 half-lives $= 2 \times 5730 = 11\,460$ years. Logs: $t = T_{1/2} \times \ln(N_0/N) / \ln 2$: 90% → 871 y; 80% → 1845; 70% → 2949; 60% → 4223; 50% → 5730; 40% → 7575; 30% → 9953 ("about 9,950"); 20% → 13,305; 10% → 19,035. 50,000 years: $2^{-50000/5730} = 0.0024$, "less than 0.3%". Practice: 80 mg, 24 days = 3 half-lives, 10 mg; 1200 → 600 → 300 Bq in 10 h, $T_{1/2} = 5$ h; $0.693 / 5.27 = 0.131$ per year; $1/2^5 = 1/32 = 3.1\%$; 60% left: $5730 \times \ln(1/0.6)/0.693 = 4223$ years, "about 4,200".

## Storyboard

### Step 1 · Old charcoal · problem

**Title:** How old is this charcoal?

**Scene:** Left: a fresh log (`rect`, x 60–260, y 150–210, tone `teal`, fill 0.5) labelled "fresh wood" and "carbon-14: 100%". Under it: a lump of charcoal (`polygon`, about x 90–230, y 270–330, tone `ink`, fill 0.8) labelled "charcoal from an ancient fire" and "carbon-14: 25%". Right: a `panel` (x 400, y 140, w 360): "carbon-14 left: $\tfrac14$ of fresh wood", "age: ? years" (the "?" line highlighted).

**Body:**

Archaeologists dig up charcoal from a cooking fire in an ancient settlement. Measured in a lab, it holds only <b>a quarter of the carbon-14</b> that the same mass of fresh wood holds.

Carbon-14 is radioactive. It slowly turns into nitrogen-14 by beta decay. Nobody wrote down when this fire burned. <b>How many years ago did that wood stop growing?</b>

**Callout (concept):** While a tree is alive it keeps taking in carbon-14 from the air, so its share stays steady. When it dies the topping-up stops, and the carbon-14 starts to run down.

**Changes:** `+ fresh wood and ancient charcoal` · `+ the question panel`

**Metrics:** t = ? · left = 25% · half = ? · lam = ?

### Step 2 · What's left? · predict

**Title:** After two half-lives, how many are left?

**Scene:** The wood and charcoal go. Three jars in a row (`rect`s, x 80–220, 330–470, 580–720, y 170–330, tone `muted`) labelled under them "0 days", "8 days", "16 days". Inside, a level of green fill (`rect`, tone `teal`): full in the first, half in the second; the third is empty with a "?" (tone `unknown`). Labels above: "800,000", "400,000", "?". After the reveal the third jar fills to a quarter, labelled "200,000" (tone `result`).

**Body:**

A hospital uses <b>iodine-131</b>, a beta emitter, to treat an overactive thyroid gland. A sample starts with 800,000 iodine-131 nuclei. After 8 days, 400,000 are left. That time, for half the nuclei to decay, is the <b>half-life</b>, $T_{1/2}$.

How many will be left after 16 days?

After the reveal:

<b>200,000.</b> In the second 8 days, half of what is left decays: half of 400,000. The sample doesn't run out; it <b>halves again</b>, and again, every 8 days.

**Changes:** `− wood and charcoal` · `+ three jars of iodine-131 nuclei` · `~ (after you answer) the third jar fills to a quarter`

**Metrics:** t = 16 days · left = ? · half = 8.0 days · lam = ? (after the answer: left = 25%)

**Interaction:** `predict`: "After 16 days, the sample has…" Choices: (a) "none: 400,000 went in 8 days, so the other 400,000 go in the next 8" (b) "200,000: half of what was left" ✔ (c) "400,000 still: the ones left are the strong ones that won't decay". Hint for (a): "Fewer nuclei are left to decay in the second 8 days, so fewer decay. Each one has the same chance as before." Hint for (c): "A nucleus has no memory. A survivor is just as likely to decay in the next 8 days as any nucleus was at the start."

### Step 3 · Random, yet regular · explore

**Title:** Watch 100 nuclei decay

**Scene:** The jars go. Left: a 10 × 10 grid of `counter`s (r 11, 27 apart, x 60–303, y 100–343): undecayed iodine-131 (tone `accent`), decayed ones turn faint grey (tone `muted`, opacity 0.35). Legend under it: "● iodine-131" (accent) and "● decayed: now xenon-131" (muted). Right: `axes` (x 430–750, y 80–340): time 0–32 days across (ticks every 8), nuclei left 0–100 up (ticks every 25). A dashed curve $100\,(\tfrac12)^{t/8}$ (tone `muted`) and the real count as a staircase (tone `accent`) up to the slider's time, with a `point` at its end.

**Body:**

Drag the slider to run time forward. Every nucleus has the same small chance of decaying each day, about 8%. <b>You can't tell which one will go next</b>: they blink out at random all over the grid.

Yet the total is regular. After 8 days about half are left (here 49), after 16 days about a quarter (25), after 24 days about an eighth (12). With millions of nuclei, the count follows the smooth curve almost exactly.

**Callout (tip):** Each decayed iodine-131 nucleus has become xenon-131: a beta decay, so $Z$ goes from 53 to 54.

**Changes:** `− jars` · `+ grid of 100 nuclei` · `+ graph of nuclei left` · `+ time slider`

**Metrics:** t = 8 days · left = 49 of 100 · half = 8.0 days · lam = ? (live: 0 d → 100; 4 d → 68; 16 d → 25; 24 d → 12; 32 d → 6)

**Interaction:** `slider`: time, 0–32 days in steps of 1 (starts at 8). The grid, the staircase and its point, and the metrics update.

### Step 4 · The decay law · derive

**Title:** Same fraction in equal times

**Scene:** The grid and slider go. Left: a `panel` (x 30, y 60, w 380) titled "The decay law": "Each nucleus: chance $\lambda$ per unit time", "Decays per second $= \lambda N$", "$N = N_0\,(\tfrac12)^{t/T_{1/2}} = N_0\,e^{-\lambda t}$" (highlighted), "Half when $e^{-\lambda T_{1/2}} = \tfrac12$:", "$T_{1/2} = \dfrac{\ln 2}{\lambda} = \dfrac{0.693}{\lambda}$". Right: the axes keep the smooth curve (tone `accent`) for the full 32 days with `point`s and guides at (8, 50), (16, 25), (24, 12.5), labelled "50", "25", "12.5".

**Body:**

Each nucleus has the same chance $\lambda$ of decaying in each second, called the <b>decay constant</b>. So the number decaying per second is $\lambda N$: twice as many nuclei, twice as many decays. As $N$ falls, the decays slow down.

Losing the same fraction in equal times gives the exponential curve you met with a capacitor emptying: $N = N_0\,e^{-\lambda t}$. It halves every $T_{1/2} = 0.693/\lambda$. For iodine-131, $\lambda = 0.693 \div 8.0$ days $= 0.087$ per day.

**Callout (warn):** A half-life is not half the time the sample lasts. After 2 half-lives a quarter is left, after 3 an eighth, after 10 about a thousandth. The curve gets closer and closer to zero but never quite reaches it.

**Changes:** `− grid and slider` · `+ panel: the decay law` · `~ graph: smooth curve with halving points`

**Metrics:** t = 8 days · left = 50% · half = 8.0 days · lam = 0.087 per day

### Step 5 · Many clocks · explore

**Title:** Same curve, very different times

**Scene:** The panel goes. Centre: `axes` (x 120–700, y 90–340), "% left" 0–100 up; across, time from 0 to 4 half-lives with tick labels in the chosen isotope's units: iodine-131 "days" 0, 8, 16, 24, 32; cobalt-60 "years" 0, 5.3, 10.6, 15.9, 21.2; carbon-14 "years" 0, 5730, 11460, 17190, 22920; uranium-238 "billion years" 0, 4.5, 9, 13.5, 18. The curve (tone `accent`) and halving points at 50, 25, 12.5, 6.25%. A `text` above the graph names the isotope and its use: "iodine-131: thyroid treatment", "cobalt-60: cancer therapy", "carbon-14: dating", "uranium-238: dating rocks".

**Body:**

Use the toggle to pick an isotope. Every one follows the <b>same curve</b>: half left after one half-life, a quarter after two. Only the time on the axis changes.

Half-lives range from a fraction of a second to billions of years. Iodine-131 lasts days, cobalt-60 years, carbon-14 thousands of years, and uranium-238 has been decaying since the Earth formed and is only about half gone.

**Callout (insight):** Heating, crushing or burning a sample doesn't change its half-life. Decay happens inside the nucleus, out of reach of chemistry, so each isotope keeps time like a clock.

**Changes:** `− the decay-law panel` · `~ graph: time in half-lives of the chosen isotope` · `+ isotope toggle`

**Metrics:** t = 8 days · left = 50% · half = 8.0 days · lam = 0.087 per day (live: cobalt-60 → t = 5.3 years, half = 5.3 years, lam = 0.13 per year; carbon-14 → 5730 years, $1.21 \times 10^{-4}$ per year; uranium-238 → 4.5 billion years, $1.5 \times 10^{-10}$ per year)

**Interaction:** `toggle`: iodine-131 / cobalt-60 / carbon-14 / uranium-238 (starts on iodine-131). The axis labels, the caption and the metrics update.

### Step 6 · Activity · insight

**Title:** Counting decays: activity

**Scene:** The toggle goes. Left: a `panel` (x 30, y 60, w 400) titled "Activity": "$A$ = decays per second, in becquerels", "$A = \lambda N$", "$\lambda = 0.693 \div (8.0 \times 86\,400\ \text{s}) = 1.0 \times 10^{-6}$ /s", "400 MBq: $N = 4.0 \times 10^{14}$ nuclei", "That is only 0.087 μg of iodine" (highlighted). Right: `axes` (x 520–750, y 90–340), time 0–32 days, activity 0–400 MBq (ticks every 100), with the curve (tone `accent`) and points at 400, 200, 100, 50, 25 MBq.

**Body:**

A Geiger counter clicks once for each radiation it catches, so what we measure is the <b>activity</b>: decays per second. Its unit is the <b>becquerel</b>: 1 Bq = 1 decay per second. Since $A = \lambda N$, the activity halves whenever $N$ halves.

A patient might swallow an iodine-131 capsule of 400 MBq, 400 million decays every second. That is $4.0 \times 10^{14}$ nuclei, yet less than a tenth of a microgram. After 8 days it is down to 200 MBq, after 16 days 100 MBq.

**Callout (tip):** That is why the patient is asked to keep away from small children and pregnant women for some days: the activity has to fall by several half-lives.

**Changes:** `− toggle and isotope graph` · `+ panel: activity` · `+ graph of activity against time`

**Metrics:** t = 8 days · left = 50% · half = 8.0 days · lam = $1.0 \times 10^{-6}$ per second

### Step 7 · Date the charcoal · technique

**Title:** Back to the charcoal

**Scene:** The activity panel and graph go. Left: the charcoal from step 1 (smaller, x 60–180, y 150–200) labelled "25% left". Right: `axes` (x 330–750, y 80–330): time 0–23,000 years (ticks every 5730), "% left" 0–100, the carbon-14 curve (tone `accent`), a dashed horizontal line at 25% (tone `muted`) and a `point` "?" on the curve where they meet. Below the charcoal: a `panel` (x 30, y 240, w 260) "$100\% \to 50\% \to 25\%$", "age $= ?$". After the reveal: the point moves to (11460, 25) with guides, and the panel's second line becomes "$2 \times 5730 = 11\,460$ years" (highlighted).

**Body:**

Carbon-14 has a half-life of 5730 years. The charcoal has a quarter of the carbon-14 that fresh wood has.

How many years ago did the tree die?

After the reveal:

<b>About 11,460 years.</b> One half-life takes it from 100% to 50%, a second from 50% to 25%: $2 \times 5730 = 11\,460$ years. The fire burned more than eleven thousand years ago.

**Changes:** `− activity panel and graph` · `+ the charcoal` · `+ carbon-14 curve with a 25% line` · `~ (after you answer) the age fills in`

**Metrics:** t = ? · left = 25% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year (after the answer: t = 11,460 years)

**Interaction:** `input`: "Age of the charcoal, in years: …" Answer 11460, tolerance 100. Hint for 5730: "One half-life leaves a half, not a quarter. How many halvings take 100% to 25%?" Hint for 2865: "That's half a half-life. A quarter left means two whole half-lives have passed." Hint for 17190: "Three half-lives would leave an eighth. A quarter needs two." Hint for 22920: "Four half-lives would leave a sixteenth. A quarter needs two." Other: "Count the halvings from 100% to 25%, then multiply by 5730 years."

### Step 8 · Any fraction · technique

**Title:** Ages from any fraction, with logarithms

**Scene:** The charcoal goes. Left: a `panel` (x 30, y 60, w 360) titled "Age from the fraction left": "$\dfrac{N}{N_0} = e^{-\lambda t}$", "$t = \dfrac{\ln(N_0/N)}{\lambda} = T_{1/2} \times \dfrac{\ln(N_0/N)}{\ln 2}$", and two live lines, e.g. "30% left: $t = 5730 \times \dfrac{\ln(1/0.3)}{0.693}$" and "$= 9{,}953$ years" (highlighted). Right: the carbon-14 graph with the horizontal line at the chosen % and the `point` on the curve with guides, labelled with the age.

**Body:**

Most samples don't have a neat quarter left. Take logarithms of the decay law: if $N/N_0 = e^{-\lambda t}$, then $t = \ln(N_0/N)/\lambda$. Drag the slider to choose how much carbon-14 is left.

With 30% left, $t = 5730 \times \ln(1/0.3) \div 0.693 \approx 9950$ years. Check against the graph: 30% is between one half-life (50%) and two (25%), and so is 9950 years.

**Callout (tip):** After about 50,000 years less than 0.3% of the carbon-14 is left, too little to measure well. That is the limit of carbon dating; older rocks are dated with longer-lived isotopes like uranium-238.

**Changes:** `− the charcoal` · `+ panel: the log formula` · `+ slider for the fraction left`

**Metrics:** t = 9953 years · left = 30% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year (live: 10% → 19,035; 20% → 13,305; 40% → 7575; 50% → 5730; 60% → 4223; 70% → 2949; 80% → 1845; 90% → 871 years)

**Interaction:** `slider`: carbon-14 left, 10% to 90% in steps of 10 (starts at 30). The line, the point, the age and the metrics update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The slider goes. Left: the carbon-14 curve on smaller axes (x 60–330, y 100–330) with halving points. Right: `panel` "Rules" (x 400, y 60, w 370): "Each nucleus decays at random", "Half-life: time for half to decay", "$N = N_0\,e^{-\lambda t}$, $T_{1/2} = 0.693/\lambda$", "Activity $A = \lambda N$ (Bq)", "$t = T_{1/2} \times \ln(N_0/N) / \ln 2$".

**Body:**

<ul class="takeaways"><li>You can't say when one nucleus will decay, but a large sample <b>halves in a fixed time</b>, its half-life $T_{1/2}$.</li><li>After $n$ half-lives, $(\tfrac12)^n$ is left: a half, a quarter, an eighth… It never quite reaches zero.</li><li>Decay law: $N = N_0\,e^{-\lambda t}$, with decay constant $\lambda$ and $T_{1/2} = 0.693/\lambda$.</li><li><b>Activity</b> $A = \lambda N$ is measured in becquerels (decays per second); it halves with $N$.</li><li>Each isotope has its own half-life, from seconds to billions of years; heat and chemistry don't change it.</li><li>Age from the fraction left: $t = T_{1/2} \times \ln(N_0/N) / \ln 2$. Carbon-14 dates things up to about 50,000 years old.</li></ul>

**Callout (next):** Next: where does the energy of decay come from? From mass itself, through $E = mc^2$.

**Changes:** `− the log panel and slider` · `+ small carbon-14 graph` · `+ recap card`

**Metrics:** t = 11,460 years · left = 25% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

## Recap

- Decay is random for each nucleus; a large sample halves every half-life $T_{1/2}$.
- $N = N_0\,(\tfrac12)^{t/T_{1/2}} = N_0\,e^{-\lambda t}$; $T_{1/2} = \ln 2/\lambda = 0.693/\lambda$.
- Activity $A = \lambda N$, in becquerels (1 Bq = 1 decay per second); $A = A_0\,e^{-\lambda t}$.
- After $n$ half-lives, $1/2^n$ is left.
- Age: $t = \ln(N_0/N)/\lambda$. Carbon-14 ($T_{1/2} = 5730$ years) dates once-living things up to about 50,000 years.

## Practice

1. A hospital has 80 mg of iodine-131 (half-life 8.0 days). How much is left after 24 days? — **Answer:** 10 mg — _Why:_ 24 days is 3 half-lives: $80 \to 40 \to 20 \to 10$ mg.
2. The activity of a sample falls from 1200 Bq to 300 Bq in 10 hours. What is its half-life? — **Answer:** 5 hours — _Why:_ $1200 \to 600 \to 300$ is two halvings in 10 hours, so each takes 5 hours.
3. Cobalt-60 has a half-life of 5.27 years. Find its decay constant. — **Answer:** about 0.13 per year — _Why:_ $\lambda = 0.693 \div 5.27 = 0.131$ per year.
4. What fraction of a sample is left after 5 half-lives? — **Answer:** $\tfrac{1}{32}$, about 3.1% — _Why:_ $(\tfrac12)^5 = \tfrac{1}{32} = 0.031$.
5. A wooden tool has 60% of the carbon-14 of fresh wood. How old is it? — **Answer:** about 4,200 years — _Why:_ $t = 5730 \times \ln(1/0.6) \div 0.693 = 5730 \times 0.511 \div 0.693 = 4223$ years. Check: 60% is more than 50%, so it is younger than one half-life.

## Visuals needed

- `log`/`charcoal`: a `rect` log and a `polygon` lump, labelled with their carbon-14 share.
- `jar`: a `rect` outline with a `rect` fill whose height shows the share of nuclei left.
- `grid` of 100 `counter`s that fade one by one at fixed (seeded random) decay times, so the slider shows the same decays every time.
- `axes` + `plot` + `point`: nuclei left against time, with a dashed expected curve and a staircase of the real count; curves with halving points (`guides`); activity in MBq; the carbon-14 curve with a horizontal line at the fraction left.
- `panel`: question, decay law, activity, dating working, log formula, recap rules.

## Next up

`mass-energy`: the energy carried off by alpha, beta and gamma comes from a tiny loss of mass, $E = mc^2$.
