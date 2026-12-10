---
id: medicine-half-life
module: cases
category: health
uses: [exponents, exponential-and-log-graphs]
title: How long does a dose last?
summary: Your body clears caffeine and medicines by halves, not in equal chunks. Follow a morning coffee through the day.
level: intermediate
minutes: 6
requires: []
---

# How long does a dose last?

## Why this matters

Coffee at breakfast can still keep you awake at bedtime. Medicines say "every 6 hours" or "once a day" for a similar reason. The body removes a fixed <b>fraction</b> of what is left in each stretch of time, not a fixed amount, and powers of ½ describe exactly that.

## Metrics (HUD)

| key    | label         | meaning                                |
| ------ | ------------- | -------------------------------------- |
| hours  | Time          | hours since the 8 am coffee, and clock |
| halves | Half-lives    | number of 5-hour halvings so far       |
| amount | Caffeine left | caffeine still in the body, in mg      |

## Storyboard

Graph: `axes` x 0–30 hours after 8 am (step 5), y 0–220 mg (step 50), frame x 80–720, y 60–360. Caffeine half-life taken as about 5 hours (typical for a healthy adult; it varies from about 3 to 7). Amount = 200 × (½)^(t ÷ 5).

### Step 1 · Morning coffee · problem

**Title:** How much is left at bedtime?

**Scene:** Two coffee cups (`counter` cup) at the top left with "about 200 mg caffeine". The graph axes. A `dot` at (0 h, 200 mg) labelled "8 am". At 15 h, a dashed line up from the axis and "11 pm: ? mg".

**Body:**

Priya drinks two cups of coffee at 8 am: about <b>200 mg</b> of caffeine, the substance in coffee and tea that keeps you alert.

Her body slowly clears it out. She goes to bed at <b>11 pm</b>, 15 hours later. How much caffeine is still in her body then?

**Changes:** `+ cups` · `+ graph axes` · `+ 200 mg at 8 am` · `+ "11 pm: ? mg"`

**Metrics:** hours = 0 h (8 am) · halves = 0 · amount = 200 mg

### Step 2 · Half-life · technique

**Title:** Every 5 hours, half is gone

**Scene:** Dots at (5, 100) "1 pm" and (10, 50) "6 pm", joined by a dashed "staircase": 5 hours along, then an arrow down by half, labelled "× ½".

**Body:**

For caffeine, about every <b>5 hours</b> the body clears half of whatever is there. This time is called the <b>half-life</b>.

So 200 mg at 8 am becomes <b>100 mg</b> at 1 pm, and half of that, <b>50 mg</b>, at 6 pm. Each 5 hours multiplies the amount by ½.

**Callout (concept):** Half-life: the time it takes for half of a substance to go. It is about 5 hours for caffeine in a healthy adult, but it can be 3 to 7 hours or more.

**Changes:** `+ dots at 1 pm and 6 pm` · `+ × ½ steps`

**Metrics:** hours = 10 h (6 pm) · halves = 2 · amount = 50 mg

### Step 3 · Bedtime · predict

**Title:** What is left at 11 pm?

**Scene:** As step 2, with "11 pm: ? mg" at 15 hours. After the reveal a dot at (15, 25) and a third × ½ step.

**Body:**

11 pm is 15 hours after the coffee: three half-lives.

**Interaction:** `predict` "How much caffeine is left at 11 pm?"

- "0 mg: it's all gone" — hint: "That assumes 100 mg goes every 5 hours. But each 5 hours removes half of what is left, and half of 50 is 25."
- "50 mg" — hint: "50 mg is at 6 pm, after two half-lives. 11 pm is one more."
- "about 67 mg, a third of 200" — hint: "Three half-lives don't make a third. Each one halves again."
- "25 mg" ✓

**After the reveal:** "200 → 100 → 50 → <b>25 mg</b>. An eighth of the coffee's caffeine is still there at bedtime, about as much as in a cup of tea."

**Callout (warn):** The trap is thinking the same amount leaves every 5 hours. 100 mg goes in the first 5 hours, then only 50, then 25: always half of what is left.

**Changes:** `+ "11 pm: ? mg"` · `~ (after the reveal) dot at 25 mg and a third × ½ step`

**Metrics:** hours = 15 h (11 pm) · halves = 3 · amount = ? (after the reveal: 25 mg)

Check: 200 × ½ × ½ × ½ = 25. A cup of tea has very roughly 20–50 mg of caffeine.

### Step 4 · Powers of a half · derive

**Title:** Halving again and again is a power

**Scene:** The four dots (0, 200), (5, 100), (10, 50), (15, 25) with the smooth curve 200 × (½)^(t ÷ 5) drawn through them. Right: a `panel` with the working.

**Body:**

Halving 3 times is multiplying by ½ three times: $\frac12 \times \frac12 \times \frac12 = \left(\frac12\right)^3 = \frac18$. After $n$ half-lives, the amount is $200 \times \left(\frac12\right)^n$.

Between the 5-hour marks the body keeps clearing caffeine smoothly, so the amounts lie on a curve. A curve like this, where each equal step in time multiplies by the same number, is an <b>exponential decay</b> curve.

**Panel:** "after $n$ half-lives: $200 \times (\tfrac12)^n$" · "$n = 15 \div 5 = 3$" · "$200 \times (\tfrac12)^3 = 200 \div 8 = 25$ mg"

**Changes:** `− × ½ steps` · `+ decay curve` · `+ panel`

**Metrics:** hours = 15 h (11 pm) · halves = 3 · amount = 25 mg

### Step 5 · Through the day · explore

**Title:** Follow the caffeine hour by hour

**Scene:** The curve, with a dot that follows the slider and dashed guide lines to both axes. Top right: the clock time and amount.

**Body:**

Slide through the day and the night. The amount falls <b>fast at first, then slowly</b>: each 5 hours removes half of what is left, and what is left keeps shrinking.

At 8 am the next day, 24 hours on, about 7 mg remains. It never quite reaches zero, but soon it is far too little to notice.

**Interaction:** `slider` hours after the coffee 0–30, step 1, start 0. Dot, guides, clock and metrics update.

**Changes:** `− panel and fixed dots` · `+ moving dot and guides` · `+ slider`

**Metrics:** hours = 0–30 h · halves = t ÷ 5 · amount = 200 × (½)^(t ÷ 5) mg (0 h: 200 · 5 h: 100 · 7 h: 75.8 · 15 h: 25 · 24 h: 7.2 · 30 h: 3.1)

Check: 200 × 0.5^(7/5) = 75.8; 200 × 0.5^(24/5) = 7.18; 200 × 0.5^6 = 3.125.

### Step 6 · Medicines too · insight

**Title:** Why medicine labels say "every few hours"

**Scene:** The curve with the dots at 0, 5, 10, 15, 20 and 25 hours: 200, 100, 50, 25, 12.5 and 6.25 mg. A `table` of the halvings.

**Body:**

After 5 half-lives, $\left(\frac12\right)^5 = \frac{1}{32}$ is left: about <b>3%</b>, here about 6 mg. Doctors often treat a medicine as mostly gone after about 5 half-lives.

Medicines are cleared by halves too, each with its own half-life. That is why a label says how often to take a dose: often enough to keep working, spaced enough not to pile up.

**Callout (tip):** Half-lives differ from person to person and from medicine to medicine. The doctor or the medicine label decides the dose and the timing, never a calculation like this one.

**Changes:** `− moving dot` · `+ dots every 5 hours to 25 h` · `+ table`

**Metrics:** hours = 25 h (9 am next day) · halves = 5 · amount = 6.25 mg

Check: 200 ÷ 32 = 6.25; 1 ÷ 32 = 3.1%.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The curve with the dots at 0, 5, 10 and 15 hours, and "11 pm: 25 mg".

**Body:**

<ul class="takeaways"><li>Half-life: the time for half of a substance to go; about 5 hours for caffeine.</li><li>After $n$ half-lives, the amount is (start) × $\left(\frac12\right)^n$: 200 → 100 → 50 → 25 mg.</li><li>The same fraction goes in each half-life, not the same amount, so it never quite reaches zero.</li></ul>

**Callout (next):** Maths used: exponents and exponential graphs.

**Changes:** `− table` · `+ 11 pm label`

**Metrics:** hours = 15 h (11 pm) · halves = 3 · amount = 25 mg

## Visuals needed

- `axes` with `plot` for the decay curve and its dots; `segment`s for dashed guides and the × ½ staircase.
- `counter` cups; `panel` and `table` for the working.
