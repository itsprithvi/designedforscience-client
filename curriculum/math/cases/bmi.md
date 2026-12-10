---
id: bmi
module: cases
category: health
uses: [squares-cubes-and-roots, substitution]
title: Why BMI divides by height squared
summary: BMI is weight divided by height times height. Work it out, see why the height is squared, and learn what the number can't tell you.
level: intermediate
minutes: 6
requires: []
---

# Why BMI divides by height squared

## Why this matters

Doctors' charts and health apps show a number called BMI. It comes from a short formula: weight ÷ height². Squaring the height is not an accident: it is what makes the number fair between short and tall adults. Knowing the maths also shows what BMI can't see, so you can read it calmly.

## Metrics (HUD)

| key    | label  | meaning                        |
| ------ | ------ | ------------------------------ |
| weight | Weight | body weight in kilograms       |
| height | Height | height in metres               |
| bmi    | BMI    | weight ÷ height², in kg per m² |

## Storyboard

Person drawn as a `counter` person icon about 2r tall, r = 80 × height in metres, standing on a floor at y 400 next to a height `segment`.

### Step 1 · The number on the chart · problem

**Title:** Where does BMI come from?

**Scene:** Arjun (`counter` person, blue) on a bathroom scale (`rect`) showing "70 kg", next to a height marker "1.75 m". Right: `text` "BMI = weight ÷ height²" and "BMI = ?".

**Body:**

Arjun is an adult. He weighs <b>70 kg</b> and is <b>1.75 m</b> tall. His doctor's chart shows his <b>BMI</b>, short for body mass index.

The formula is $\text{BMI} = \text{weight} \div \text{height}^2$, with weight in kilograms and height in metres. What is Arjun's BMI? And why square the height?

**Changes:** `+ Arjun, scale and height marker` · `+ formula` · `+ BMI = ?`

**Metrics:** weight = 70 kg · height = 1.75 m · bmi = ?

### Step 2 · Substitute · predict

**Title:** Put Arjun's numbers in

**Scene:** As step 1, with a `panel`: "BMI $= 70 \div 1.75^2 = ?$". After the reveal it adds "$1.75^2 = 1.75 \times 1.75 = 3.0625$" and "$70 \div 3.0625 \approx 22.9$".

**Body:**

To <b>substitute</b> means to put numbers in place of the words in a formula. Weight is 70 and height is 1.75, so BMI $= 70 \div 1.75^2$.

**Interaction:** `predict` "What is Arjun's BMI?"

- "40" — hint: "That is 70 ÷ 1.75. The height has to be squared first."
- "20" — hint: "That is 70 ÷ (1.75 × 2). Squaring means 1.75 × 1.75, not 1.75 × 2."
- "about 22.9" ✓
- "about 0.0023" — hint: "That uses the height in centimetres, 175. BMI uses metres."

**After the reveal:** "First square the height: $1.75 \times 1.75 = 3.0625$. Then divide: $70 \div 3.0625 \approx$ <b>22.9</b>. Its unit is kilograms per square metre, kg/m², though people usually leave it off."

**Callout (warn):** Square the height first, and use metres. 70 ÷ 1.75 × 1.75 gives back 70, because the calculator divides and then multiplies.

**Changes:** `+ panel` · `~ (after the reveal) the working and BMI = 22.9`

**Metrics:** weight = 70 kg · height = 1.75 m · bmi = ? (after the reveal: 22.9)

Check: 1.75² = 3.0625; 70 ÷ 3.0625 = 22.857; 70 ÷ 1.75 = 40; 70 ÷ 3.5 = 20; 70 ÷ 175² = 0.00229.

### Step 3 · Why squared? · derive

**Title:** How does weight grow with height?

**Scene:** Three figures on one floor. "start" (small person) · "taller only" (the same person stretched to twice the height, `scaleY` 2) labelled "weight × 2" · "bigger every way" (twice as tall, wide and deep) labelled "weight × 8". Above them: "real adults: in between, about × 4 = 2 × 2".

**Body:**

Taller people are heavier, even with the same build, so weight alone isn't fair. How much heavier? If a body got <b>taller only</b>, twice the height would mean twice the weight. If it grew <b>every way</b>, taller, wider and deeper, it would be $2 \times 2 \times 2 = 8$ times the weight: height <b>cubed</b>.

Real adults are in between. In the 1830s the Belgian scientist Adolphe Quetelet measured many adults and found that weight grows roughly like height × height. So dividing by <b>height squared</b> cancels most of the height effect.

**Callout (insight):** Squaring is a rough fit to real people, not a law of nature. That is one reason BMI is only a rough number.

**Changes:** `− scale, marker and panel` · `+ three figures` · `+ labels × 2, × 8, about × 4`

**Metrics:** weight = 70 kg · height = 1.75 m · bmi = 22.9

### Step 4 · Tall and short · explore

**Title:** Same build, different heights

**Scene:** One person whose height follows the slider, with a height marker. Right: a `table` (Height, Weight, weight ÷ height, weight ÷ height²).

**Body:**

Here are adults of the same build as Arjun, at different heights, following Quetelet's pattern: weight $\approx 22.9 \times \text{height}^2$.

Slide the height. <b>Weight ÷ height</b> climbs from 34.3 to 43.4, which would call taller people "heavier" for being tall. <b>Weight ÷ height²</b> stays at 22.9 for all of them.

**Interaction:** `slider` height 1.50–1.90 m, step 0.05, start 1.75. Person, table and metrics update.

**Changes:** `− three figures` · `+ one person and table` · `+ slider`

**Metrics:** weight = 51.4–82.5 kg · height = 1.50–1.90 m · bmi = 22.9

Check (weight = 22.857 × h², weight ÷ h, weight ÷ h²): 1.50: 51.4, 34.3, 22.9 · 1.60: 58.5, 36.6, 22.9 · 1.75: 70.0, 40.0, 22.9 · 1.80: 74.1, 41.1, 22.9 · 1.90: 82.5, 43.4, 22.9.

### Step 5 · Reading the number · insight

**Title:** What the bands mean

**Scene:** A coloured bar from 15 to 35: under 18.5 "underweight" (blue), 18.5–25 "healthy" (green), 25–30 "overweight" (accent), 30 and over "obesity" (error). An arrow at 22.9: "Arjun". Below: "Indian guidelines for adults: overweight from 23, obesity from 25".

**Body:**

For adults, the World Health Organization uses these bands: below 18.5, 18.5 to 25, 25 to 30, and 30 or more. Arjun's 22.9 sits in the middle band.

Studies found that many South Asian adults face health risks at lower BMIs, so Indian guidelines start "overweight" at 23 and "obesity" at 25.

**Callout (tip):** BMI is a rough screening number, not a verdict on anyone's body. It tells a doctor where to look more closely, nothing more.

**Changes:** `− person and table` · `+ band bar` · `+ Arjun's arrow` · `+ Indian cut-offs`

**Metrics:** weight = 70 kg · height = 1.75 m · bmi = 22.9

### Step 6 · What it can't see · insight

**Title:** Muscle, children, and more

**Scene:** A strong athlete (larger person icon, accent) labelled "1.80 m, 100 kg". `text` "$100 \div 1.80^2 \approx 30.9$". The band bar (smaller, on the right) with an arrow at 30.9: "athlete".

**Body:**

A rugby player or a wrestler, 1.80 m and 100 kg, has BMI $100 \div 1.80^2 \approx 30.9$: in the "obesity" band. But most of that weight is <b>muscle</b>, which is heavier than fat for its size. BMI only sees weight and height.

Children and teenagers are still growing, so doctors compare their BMI with charts for their age instead of these bands.

**Callout (warn):** BMI can't tell muscle from fat, or see where fat sits, or how fit someone is. A doctor uses it with other checks, never on its own.

**Changes:** `− Arjun's arrow and Indian cut-offs` · `+ athlete` · `+ arrow at 30.9`

**Metrics:** weight = 100 kg · height = 1.80 m · bmi = 30.9

Check: 1.80² = 3.24; 100 ÷ 3.24 = 30.86.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Arjun with "70 kg", "1.75 m" and "$70 \div 1.75^2 \approx 22.9$".

**Body:**

<ul class="takeaways"><li>BMI = weight (kg) ÷ height (m)²: square the height first.</li><li>Arjun: $70 \div 1.75^2 = 70 \div 3.0625 \approx 22.9$.</li><li>Height is squared because adult weight grows roughly like height × height.</li><li>It is a rough screening number: it can't see muscle, and children use age charts.</li></ul>

**Callout (next):** Maths used: squares and square roots, and substitution.

**Changes:** `− athlete and bar` · `+ Arjun with his working`

**Metrics:** weight = 70 kg · height = 1.75 m · bmi = 22.9

## Visuals needed

- People as `counter` person icons sized by height (`scaleY` for the stretched figure); scale and height marker from `rect`, `segment` and `text`.
- `table` for the slider readout; `panel` for the working.
- Band bar from coloured `rect`s with `text` labels and a `segment` arrow.
