---
id: carbon-dating
module: cases
category: planet
uses: [nuclear-half-life, radioactivity]
title: How old is this bone?
summary: An animal bone lies in a cave beside stone tools. Its carbon gives only 1.75 carbon-14 clicks a minute. Count the halvings to find when the animal died, and see why one speck of modern carbon spoils the answer.
level: advanced
minutes: 7
requires: []
---

# How old is this bone?

## Why this matters

Stone tools can't be carbon dated: stone was never alive. But a bone lying beside them can. The half-life lesson dated a Harappan hearth with logarithms; this bone is three times as old, and it shows two things a dating lab worries about: picking the right part of the sample, and keeping modern carbon out.

## Metrics (HUD)

| key    | label      | meaning                                                      |
| ------ | ---------- | ------------------------------------------------------------ |
| rate   | Count rate | carbon-14 decays each minute from 1 g of the sample's carbon |
| left   | C-14 left  | share of the carbon-14 a living thing has                    |
| halves | Half-lives | half-lives since the animal died                             |
| age    | Age        | years since the animal died                                  |

## Storyboard

Model for the whole case, as in the half-life lesson: carbon-14 half-life 5730 years; carbon in a living thing gives about 14 decays per minute per gram. The bone's count, 1.75 per minute per gram, is an example value (an eighth of 14). We assume the air held the same share of carbon-14 then as now; step 6 says how labs correct for this.

### Step 1 · Bone and stone tools · problem

**Title:** How long ago did this animal die?

**Scene:** Left: a bone (a shaft `rect` with four round knobs, `circle`s), labelled “animal bone” and “found beside stone tools”; below it two flint tools (grey `polygon`s), labelled “stone tools: never alive”. Right: a `panel` “What the lab measured”: “living carbon: 14 per minute per g”, “the bone's carbon: 1.75 per minute per g”, “carbon-14 half-life: 5730 years”, “age of the bone: ?” (highlighted). Under it: “How long ago did the animal die?” (tone `unknown`).

**Body:**

In a cave, archaeologists dig up an animal bone lying beside stone tools. Nobody wrote down when the people were there. The stone can't tell us: it was never alive.

The bone can. Carbon from a living thing gives about <b>14 carbon-14 decays per minute</b> from each gram. The bone's carbon gives only <b>1.75</b>. How long ago did the animal die?

**Callout (concept):** Whatever age the bone has, the tools lying in the same layer are about as old. Dating the bone dates the people who used the tools.

**Changes:** `+ a bone and two stone tools` · `+ what the lab measured`

**Metrics:** rate = 1.75 per min · left = ? · halves = ? · age = ?

### Step 2 · The clock in the bone · insight

**Title:** Collagen holds the clock

**Scene:** − the tools and the panel. Top: “$\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$”, caption “carbon-14 gives out a beta electron and becomes nitrogen-14”. Left: the bone, labelled “bone = mineral + collagen”. Right: a `panel` “What the lab dates”: “collagen: the protein in bone”, “its carbon came from the animal's food”, “at death: no more new carbon-14”, “wash in dilute acid: the mineral dissolves” (highlighted), “collagen is left to count”.

**Body:**

Carbon-14 is a beta emitter: each nucleus that decays turns into nitrogen-14 (radioactivity lesson). A living animal keeps topping its carbon-14 up from the plants it eats. When it dies, the top-ups stop and <b>the clock starts</b>.

Bone is mostly a hard mineral plus <b>collagen</b>, a protein. The lab dates the collagen, whose carbon all came from the animal's food. Washing the bone in dilute acid dissolves the mineral and leaves the collagen.

**Callout (insight):** The mineral holds a little carbonate, and over thousands of years it can swap carbon with groundwater. Collagen keeps the carbon the animal built it from.

**Changes:** `− the stone tools and the panel` · `+ beta decay of carbon-14` · `+ what the lab dates`

**Metrics:** rate = 1.75 per min · left = ? · halves = ? · age = starts at death

### Step 3 · Your guess · predict

**Title:** An eighth left: how many years?

**Scene:** − the equation and the panel. Left: the bone, labelled “1.75 per minute per g”. Right: a `panel` “The bone”: “living: 14 per minute per g”, “bone: 1.75 per minute per g”, “$1.75 \div 14 = 1/8$ left”, “age: ?” (highlighted). After the reveal the last line becomes “age: 17,190 years”.

**Body:**

The bone's count is an eighth of a living thing's: $1.75 \div 14 = 1/8$. So an eighth of its carbon-14 is left.

**Interaction:** `predict`

- Question: "How long ago did the animal die?"
- "About 10,030 years: it loses 7 per minute every 5730 years, so 12.25 per minute takes 10,030 years" — hint: "That treats the decay as a straight line, as if it would reach zero at 11,460 years. Each half-life removes half of what is left, so it never reaches zero."
- "About 720 years: an eighth of a half-life" — hint: "An eighth of the carbon-14 is left, not an eighth of the time. One half-life only takes it down to a half."
- "17,190 years" ✓
- "45,840 years: an eighth means 8 half-lives" — hint: "Eight half-lives leave 1/256. Count the halvings: 1 → 1/2 → 1/4 → 1/8."

**After the reveal:** "<b>About 17,190 years.</b> Halving three times takes 1 to 1/2 to 1/4 to 1/8, so three half-lives have passed: $3 \times 5730 = 17\,190$ years." The panel's last line shows “age: 17,190 years” (tone `result`).

**Changes:** `− the equation` · `+ the bone's share` · `~ (after you answer) the age`

**Metrics:** rate = 1.75 per min · left = 12.5% · halves = ? · age = ? (after the reveal: halves = 3 · age = 17,190 years)

### Step 4 · Three halvings · derive

**Title:** Count the halvings, then check with logs

**Scene:** − the bone and its panel. Left: a `panel` “Three halvings”: “$14 \to 7$: one half-life”, “$7 \to 3.5$: two half-lives”, “$3.5 \to 1.75$: three half-lives”, “age $= 3 \times 5730 = 17\,190$ years” (highlighted), “check: $t = 5730 \times \ln 8 \div 0.693$”, “$= 5730 \times 2.079 \div 0.693 \approx 17\,190$”. Right: `axes`, years 0–22,920 (ticks every 5730) across, count per minute per g 0–14 (ticks every 3.5) up; the curve $14 \times (1/2)^{t/5730}$ with dots at each halving, and a `point` “the bone” at (17,190, 1.75) with dashed guides.

**Body:**

The count went $14 \to 7 \to 3.5 \to 1.75$: three halvings, so <b>three half-lives</b>. The animal died $3 \times 5730 = 17\,190$ years ago, towards the end of the last Ice Age.

The log formula from the half-life lesson agrees: $t = 5730 \times \ln(14/1.75) \div 0.693 = 5730 \times \ln 8 \div 0.693$. Since $\ln 8 = 3 \times 0.693$, that is exactly 3 half-lives.

**Callout (tip):** Halvings work when the fraction left is a half, a quarter or an eighth. For any other count, such as the hearth's 8.1, use the log formula.

**Changes:** `− the bone` · `+ the three halvings` · `+ graph with the bone's count`

**Metrics:** rate = 1.75 per min · left = 12.5% · halves = 3 · age = 17,190 years

### Step 5 · A speck of today · explore

**Title:** Mix in some modern carbon

**Scene:** − the halvings panel; the graph stays. Left: a live `panel` “Modern carbon mixed in”: “modern carbon: 1%”, “count: 1.87 per minute per g”, “looks: 16,630 years old”, “true age: 17,190 years”, “error: 560 years too young” (highlighted). Graph: the true point “true” (tone `result`) at (17,190, 1.75) and a second point “lab” (tone `error`) at the apparent age and count. Key below the panel: green dot “true age”, red dot “what the lab would get”.

**Body:**

Roots, glue, dust and fingers all carry <b>modern carbon</b>, with the full 14 decays per minute per gram. Drag the slider to mix a little into the bone's carbon.

Each 1% of modern carbon adds $0.01 \times 14 = 0.14$ to the count, a big jump next to 1.75. With 1% mixed in, the bone looks about 560 years too young; with 10%, about 4,390 years.

**Interaction:** `slider` modern carbon, 0 to 10%, step 1, start 1. Count $= 0.99 \times 1.75 + 0.01 \times 14$ (for 1%), age $= 5730 \times \ln(14/\text{count}) \div 0.693$, rounded to 10 years.

| modern carbon | 0      | 1      | 2      | 3      | 5      | 10     |
| ------------- | ------ | ------ | ------ | ------ | ------ | ------ |
| count         | 1.75   | 1.87   | 1.99   | 2.12   | 2.36   | 2.98   |
| looks (years) | 17,190 | 16,630 | 16,110 | 15,610 | 14,710 | 12,800 |
| too young by  | 0      | 560    | 1,080  | 1,580  | 2,480  | 4,390  |

**Callout (warn):** An old sample has so little carbon-14 that a speck of modern carbon swamps it, and the error always makes the sample look <b>younger</b>. Labs clean samples with acid and alkali washes and pick out the collagen before they count.

**Changes:** `− the halvings` · `+ slider: modern carbon` · `+ the lab's answer on the graph`

**Metrics:** rate = live · left = live · halves = live · age = live

### Step 6 · Too few clicks · insight

**Title:** Count the atoms, not the clicks

**Scene:** − the panel, graph and slider. Top: a `table` “half-lives | years | count per min per g | C-14 left”: 0 | 0 | 14 | 100%; 1 | 5730 | 7 | 50%; 2 | 11,460 | 3.5 | 25%; 3 | 17,190 | 1.75 | 12.5% (highlighted); 8.7 | 50,000 | 0.03 | 0.24%. Below: “1 g of the bone's carbon: $7.5 \times 10^{9}$ carbon-14 atoms, only 1.75 decays a minute” and “an accelerator counts the carbon-14 atoms themselves: about 1 mg of carbon is enough” (tone `muted`).

**Body:**

Each gram of the bone's carbon still holds about <b>7.5 billion</b> carbon-14 atoms, yet only 1.75 of them decay each minute. Waiting for clicks needs grams of carbon and days of counting.

Most labs now use an accelerator mass spectrometer, which sorts atoms by mass and <b>counts the carbon-14 atoms</b> directly. About a milligram of carbon is enough (a typical amount). After about 50,000 years even that fails: only 0.24% is left.

**Callout (insight):** Labs also correct for the air's carbon-14 changing a little over time. They check against tree rings and other records of known age, and quote the age with a range, such as 17,190 ± 80 years.

**Changes:** `− the graph and slider` · `+ table of halvings` · `+ counting atoms`

**Metrics:** rate = 1.75 per min · left = 12.5% · halves = 3 · age = 17,190 years

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Left: the bone, labelled “about 17,190 years”, and the two stone tools. Right: a `panel` “The bone clock”: “alive: 14 per minute per g”, “dead: halves every 5730 years”, “1.75 = an eighth: 3 half-lives”, “age $= 3 \times 5730 = 17\,190$ years”, “modern carbon makes it look younger”.

**Body:**

- Carbon-14 decays by beta emission into nitrogen-14; the clock starts when the animal dies.
- Labs date the bone's collagen, whose carbon came from the animal's food.
- 14 → 7 → 3.5 → 1.75 is three halvings: $3 \times 5730 = 17\,190$ years.
- A little modern carbon makes an old sample look much younger, so samples are cleaned first.
- Chemistry used: half-life and carbon dating; radioactive decay.

**Callout (insight):** The bone dates the stone tools beside it: people were in that cave about 17,000 years ago.

**Changes:** `− the table` · `+ the bone and the tools` · `+ the rules`

**Metrics:** rate = 1.75 per min · left = 12.5% · halves = 3 · age = 17,190 years

## Visuals needed

- Bone: a `rect` shaft with four `circle` knobs. Stone tools: grey `polygon`s.
- Graph: `axes`, `plot` (with dots at halvings), `point`s with guides.
- Halvings table: math-2d `table`.

## Numbers (checked with python3)

- Count $14 \times (1/2)^{t/5730}$: 0 → 14; 5730 → 7; 11,460 → 3.5; 17,190 → 1.75; 22,920 → 0.875.
- $1.75 / 14 = 0.125 = 1/8$; $\ln 8 = 2.079$; $5730 \times 2.079 / 0.693 = 17\,194 \approx 17\,190$ (exactly $3 \times 5730$ with $\ln 2$ unrounded).
- Wrong answers: straight line, 7 per minute lost per 5730 years: $12.25 / 7 \times 5730 = 10\,027.5 \approx 10\,030$; $5730 / 8 = 716 \approx 720$; $8 \times 5730 = 45\,840$ (leaves $1/256$).
- Contamination with modern fraction $f$: count $= (1 - f) \times 1.75 + 14 f$; age $= 5730 \log_2(14/\text{count})$, rounded to 10: 0% 17,190; 1% 1.87, 16,630 (560 too young); 2% 1.99, 16,110 (1,080); 3% 2.12, 15,610 (1,580); 4% 2.24, 15,150 (2,040); 5% 2.36, 14,710 (2,480); 6% 2.48, 14,290 (2,900); 7% 2.61, 13,890 (3,300); 8% 2.73, 13,510 (3,680); 9% 2.85, 13,150 (4,040); 10% 2.98, 12,800 (4,390).
- 1 g carbon: $6.02 \times 10^{23} / 12 \times 1.2 \times 10^{-12} = 6.0 \times 10^{10}$ carbon-14 atoms when alive; an eighth $= 7.5 \times 10^{9}$; $\lambda N = 2.3 \times 10^{-10} \times 7.5 \times 10^{9} = 1.7$ per minute. 50,000 years: $0.5^{50\,000/5730} = 0.24\%$, $14 \times 0.0024 = 0.03$ per minute; $50\,000 / 5730 = 8.7$ half-lives.
- Beta decay balances: tops $14 = 14 + 0$, bottoms $6 = 7 + (-1)$.
