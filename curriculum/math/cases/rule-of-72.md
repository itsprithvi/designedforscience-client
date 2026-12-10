---
id: rule-of-72
module: cases
category: money
uses: [simple-and-compound-interest, logarithms]
title: When will my money double?
summary: Savings at 8% a year double in about 9 years. See why, and the quick "rule of 72" that tells you without a calculator.
level: beginner
minutes: 6
requires: []
---

# When will my money double?

## Why this matters

Banks, prices and populations all grow by a percentage each year. "How long until it doubles?" is the question people really care about. A quick trick, the **rule of 72**, answers it in your head, and logarithms show why it works.

## Metrics (HUD)

| key   | label           | meaning                 |
| ----- | --------------- | ----------------------- |
| rate  | Rate            | growth per year         |
| years | Years to double | the exact doubling time |
| rule  | 72 ÷ rate       | the rule-of-72 estimate |

## Storyboard

### Step 1 · Double it · problem

**Title:** When will ₹10,000 become ₹20,000?

**Scene:** A stack of 10 gold coins (`counter` style coin, squashed flat with `scaleY`) at left, labelled "₹10,000 now". A faint dashed stack of 20 coins at right, labelled "₹20,000". An arrow (`jump`-like `segment`) between them: "8% a year", and "after ? years" in the unknown tone.

**Body:**

You put ₹10,000 in a savings account that pays <b>8% interest</b> a year. Interest is money the bank adds for keeping your money. Each year it is added on, so the next year you earn interest on it too. This is called <b>compound interest</b>.

How many years until you have ₹20,000, double what you started with?

**Changes:** `+ stack of 10 coins` · `+ faint stack of 20 coins` · `+ arrow "8% a year"` · `+ "after ? years"`

**Metrics:** rate = 8% · years = ? · rule = ?

### Step 2 · Your guess · predict

**Title:** Make a guess

**Scene:** Same as step 1. After the reveal, "after ? years" becomes "after about 9 years".

**Body:**

8% of ₹10,000 is ₹800. How long does it take to double?

**After the reveal:**

It takes <b>about 9 years</b>. That is faster than 12.5 years, because each year's interest also earns interest. Let's watch it grow.

**Changes:** `~ (after the reveal) "? years" → "about 9 years"`

**Metrics:** rate = 8% · years = ? · rule = ? (after the reveal: years = about 9)

**Interaction:** `predict`: "₹10,000 at 8% a year doubles in…" Choices: **about 9 years** (correct) · 12.5 years — hint: "100 ÷ 8 = 12.5 assumes you earn the same ₹800 every year. But the interest also earns interest." · about 5 years — hint: "The first year adds only ₹800. Even growing a little each year, five years is not enough to add ₹10,000."

### Step 3 · Year by year · explore

**Title:** Multiply by 1.08 every year

**Scene:** A bar `chart` (x 100, y 80, w 600, h 290) of the savings at the end of years 0 to 10, in ₹ thousand, axis 0 to 24. A dashed line at 20 labelled "double: ₹20,000". Bars 0 and 9 carry their amounts: "₹10,000" and "₹19,990". Bar 9 is highlighted.

**Body:**

Keeping 100% and adding 8% gives 108%, so each year you multiply by <b>1.08</b>. ₹10,000 → ₹10,800 → ₹11,664 → ₹12,597 and so on.

After 9 years you have ₹19,990, almost exactly double. The bars grow faster each year, because each 8% is taken from a bigger amount.

**Callout (warn):** 8% a year for 9 years is not 9 × 8 = 72% more. With compound interest it is about 100% more, because the interest earns interest too.

**Changes:** `− coin stacks` · `+ chart of years 0–10` · `+ dashed "double" line`

**Metrics:** rate = 8% · years = about 9 · rule = ?

### Step 4 · Using logs · derive

**Title:** 1.08 to the what is 2?

**Scene:** A `panel` (x 160, y 70, w 480) of the working: "after $t$ years: $10000 \times 1.08^t$", "double: $10000 \times 1.08^t = 20000$", "divide by 10000: $1.08^t = 2$", "$t = \log_{1.08} 2$", "$t = \log 2 \div \log 1.08 \approx 9.006$". The last line highlighted.

**Body:**

After $t$ years you have $10000 \times 1.08^t$. You want that to be 20,000. Divide both sides by 10,000: $1.08^t = 2$.

So the question is "1.08 to the what is 2?" That is a <b>logarithm</b>: $t = \log_{1.08} 2$. A calculator gives log 2 ÷ log 1.08 ≈ <b>9.006</b> years.

**Callout (insight):** The ₹10,000 dropped out. ₹100 or ₹1 lakh at 8% a year both double in about 9 years.

**Changes:** `− chart` · `+ panel of working`

**Metrics:** rate = 8% · years = 9.006 · rule = ?

### Step 5 · The shortcut · technique

**Title:** The rule of 72

**Scene:** A big line at the top: "years to double ≈ 72 ÷ rate". Below, a `table` (x 130, y 150): columns "rate", "72 ÷ rate", "exact"; rows 2% → 36 → 35.0; 4% → 18 → 17.7; 6% → 12 → 11.9; 8% → 9 → 9.0; 12% → 6 → 6.1. The 8% row highlighted.

**Body:**

There is a shortcut you can do in your head: <b>years to double ≈ 72 ÷ rate</b>. At 8%, 72 ÷ 8 = 9 years. The exact answer was 9.006.

Why 72? For everyday rates, it lands very close to the exact log answer, as the table shows. And 72 divides neatly by 2, 3, 4, 6, 8, 9 and 12.

**Callout (tip):** Use the rate as a plain number: 72 ÷ 8, not 72 ÷ 0.08.

**Changes:** `− panel` · `+ rule` · `+ table`

**Metrics:** rate = 8% · years = 9.006 · rule = 9

### Step 6 · Any rate · explore

**Title:** Try other rates

**Scene:** `axes` (x 90, y 70, w 420, h 290; years 0–40, ₹ thousand 0–80) with the savings curve $10 \times (1 + r)^t$ (`plot`). Dashed lines at 20, 40 and 80 ("×2", "×4", "×8"), with dots where the curve crosses them. A `panel` at right: the rate, the exact doubling time and 72 ÷ rate.

**Body:**

Move the slider to change the rate. Watch where the curve doubles, doubles again, and doubles a third time.

Each doubling takes the same number of years. At 8%: ×2 after about 9 years, ×4 after 18, ×8 after 27.

**Callout (insight):** The rule works for anything that grows by a steady percentage. If prices rise about 6% a year, they double in about 72 ÷ 6 = 12 years.

**Changes:** `− table` · `+ growth curve and doubling lines` · `+ panel`

**Metrics:** rate, years and rule follow the slider (start: 8% · 9.0 · 9).

**Interaction:** `slider` "rate (% a year)" 1–20, step 1, starts at 8. The curve, the dots and the panel update.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The rule in big type: "years to double ≈ 72 ÷ rate", with "72 ÷ 8 = 9" below and the coin stacks: 10 coins → 20 coins.

**Body:**

<ul class="takeaways"><li>Compound growth multiplies: 8% a year means × 1.08 each year.</li><li>The exact doubling time solves $1.08^t = 2$: $t = \log_{1.08} 2 \approx 9.006$ years.</li><li>Rule of 72: years to double ≈ 72 ÷ rate. It works for any steady percentage growth.</li><li>9 years at 8% is about 100% more, not 72% more.</li></ul>

<b>Maths used:</b> simple and compound interest (× 1.08 every year) and logarithms ("1.08 to the what is 2?").

**Changes:** `− graph` · `+ coin stacks and the rule`

**Metrics:** rate = 8% · years = 9.006 · rule = 9

## Visuals needed

- `counter` style coin squashed with `scaleY` and stacked, as piles of savings.
- `chart` with `marks`, `highlight` and a dashed `segment` for the doubling line.
- `plot` on `axes` for $10 \times (1+r)^t$, with `dots` at the doubling points (only those inside the frame).
