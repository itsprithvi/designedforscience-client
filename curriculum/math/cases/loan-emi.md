---
id: loan-emi
module: cases
category: money
uses: [simple-and-compound-interest, geometric-progressions]
title: Where does a loan EMI come from?
summary: Borrow ₹5,00,000 at 9% a year for 5 years and you pay ₹10,379 a month. See exactly where that number comes from.
level: advanced
minutes: 7
requires: []
---

# Where does a loan EMI come from?

## Why this matters

Many families borrow for a car, a home or studies, and pay it back as an **EMI**, the same amount every month. The bank's number can look like magic. It comes from two ideas in this course: interest that compounds, and adding up a geometric progression. This case explains how it works; it is not advice on whether to borrow.

## Metrics (HUD)

| key      | label          | meaning                               |
| -------- | -------------- | ------------------------------------- |
| emi      | EMI            | the equal monthly payment             |
| interest | Interest       | the interest part of this month's EMI |
| balance  | Still owed     | what is left of the loan              |
| total    | Total interest | all the interest paid over the loan   |

## Storyboard

### Step 1 · The loan · problem

**Title:** How much do you pay each month?

**Scene:** A bank at left (`polygon` roof and building, three pillars). A family (two `counter` persons) at right. Top arrow bank → family: "₹5,00,000 now". Bottom arrow family → bank: "₹ ? every month". Below, a `grid` of 5 rows × 12 cells, labelled "60 monthly payments" and "5 years".

**Body:**

A family borrows ₹5,00,000 (5 lakh rupees) from a bank to buy a car. The bank charges <b>interest</b> of 9% a year: extra money for lending.

They will pay it back in <b>equal monthly payments</b> over 5 years, which is 60 months. Each payment is called an <b>EMI</b>, short for "equated monthly instalment". How big is each EMI?

**Changes:** `+ bank` · `+ family` · `+ two arrows` · `+ grid of 60 months`

**Metrics:** emi = ? · interest = ? · balance = ₹5,00,000 · total = ?

### Step 2 · Monthly interest · explore

**Title:** 9% a year is 0.75% a month

**Scene:** Top line: "9% a year ÷ 12 = 0.75% a month". A long blue `bar` "owed in month 1: ₹5,00,000". Under it: "0.0075 × 5,00,000 = ₹3,750". At the bottom, the EMI as two joined bars: red "interest ₹3,750" and green "the rest pays off the loan", with "EMI = ?" above.

**Body:**

Banks work out interest every month. 9% a year shared over 12 months is 9 ÷ 12 = <b>0.75% a month</b>, or 0.0075 as a decimal.

In month 1 the family owes ₹5,00,000. That month's interest is 0.0075 × 5,00,000 = <b>₹3,750</b>. Each EMI pays the month's interest first. The rest pays off part of the loan.

**Changes:** `− bank, family and grid` · `+ monthly rate` · `+ loan bar` · `+ EMI split into interest and the rest`

**Metrics:** emi = ? · interest = ₹3,750 · balance = ₹5,00,000 · total = ?

### Step 3 · Your guess · predict

**Title:** Guess the EMI

**Scene:** Three `card`s: "₹8,333", "₹12,083", "₹10,379". After the reveal: ₹10,379 turns green; the other two are crossed, with captions "forgets the interest" and "too much interest"; the right one reads "the real EMI".

**Body:**

Here are three numbers people often get for the EMI. Which one is right?

**After the reveal:**

The EMI is <b>₹10,379</b>. It is more than ₹8,333 because of interest. It is less than ₹12,083 because the amount owed keeps shrinking, so the interest does too. The next steps show where ₹10,379 comes from.

**Changes:** `− bars` · `+ three cards` · `~ (after the reveal) right card green, others crossed`

**Metrics:** emi = ? · interest = ₹3,750 · balance = ₹5,00,000 · total = ? (after the reveal: emi = ₹10,379)

**Interaction:** `predict`: "The EMI is…" Choices: **₹10,379** (correct) · ₹8,333 — hint: "That is ₹5,00,000 ÷ 60. It pays back the loan but forgets the interest." · ₹12,083 — hint: "That charges 9% a year on the full ₹5,00,000 for all 5 years. But each EMI pays off some of the loan, so later months charge interest on less."

### Step 4 · Month by month · explore

**Title:** Watch the loan shrink

**Scene:** `axes` (x 80, y 70, w 380, h 260; months 0–60, ₹ lakh 0–5) with the amount still owed as a `plot`, and a dot at the chosen month. At right, the EMI as two joined bars (red interest, green part that pays off the loan), with both amounts written below and the amount still owed.

**Body:**

Move the slider through the 60 months. The EMI stays ₹10,379 every month, but how it splits changes.

In month 1, ₹3,750 is interest and ₹6,629 pays off the loan. By month 60, only ₹77 is interest. As the amount owed shrinks, so does the interest on it.

**Callout (warn):** Halfway through the time is not halfway paid. After month 30, the family still owes about ₹2,77,903, more than half the loan, because early EMIs are mostly interest.

**Changes:** `− cards` · `+ graph of what is still owed` · `+ EMI split for the chosen month`

**Metrics:** emi = ₹10,379 · interest and balance follow the slider (month 1: ₹3,750 · ₹4,93,371) · total = ?

**Interaction:** `slider` "month" 1–60, step 1, starts at 1. The dot, the split bar and the amounts update.

### Step 5 · Grow to the end · derive

**Title:** Let every rupee grow to the end

**Scene:** Top: `card` "₹5,00,000" at month 0, an arrow to a `card` "₹7,82,841" at month 60, labelled "$\times 1.0075^{60}$". Bottom: payment cards "P" at months 1, 2, 3, …, 59, 60, each with its growth factor above ("$\times 1.0075^{59}$", "$\times 1.0075^{58}$", "$\times 1.0075^{57}$", "…", "$\times 1.0075$", "$\times 1$") and an arrow to a `card` "sum" at the end.

**Body:**

Here is a fair way to compare money paid at different times. Imagine every amount keeps growing at 0.75% a month until the end of month 60.

Unpaid, the loan would grow to $500000 \times 1.0075^{60} \approx$ ₹7,82,841. Call the EMI $P$. The first EMI grows for 59 months, the next for 58, and the last one not at all. To clear the loan, the grown EMIs must add up to the grown loan.

**Changes:** `− graph` · `+ the loan growing to month 60` · `+ six EMI cards with growth factors`

**Metrics:** emi = ? · interest = ₹3,750 · balance = ₹5,00,000 · total = ?

### Step 6 · A geometric series · derive

**Title:** Add up a geometric progression

**Scene:** A `panel` (x 130, y 40, w 540) of the working: "$S = P + 1.0075P + \dots + 1.0075^{59}P$", "$S = P \times \dfrac{1.0075^{60} - 1}{0.0075}$", "$S \approx 75.424 \times P$", "$75.424 \times P = 782841$", "$P \approx 782841 \div 75.424 \approx 10379$". The last line highlighted.

**Body:**

Add the grown EMIs: $P + 1.0075P + 1.0075^2P + \dots + 1.0075^{59}P$. Each term is 1.0075 times the one before, so this is a <b>geometric progression</b> (GP) with 60 terms.

The GP sum gives $P \times \dfrac{1.0075^{60} - 1}{0.0075} \approx 75.424 \times P$. Set it equal to the grown loan: $75.424 \times P = 782841$. So $P \approx$ <b>₹10,379</b>.

**Callout (concept):** EMI $= \dfrac{L \times r \times (1+r)^n}{(1+r)^n - 1}$, where $L$ is the loan, $r$ the monthly rate and $n$ the number of months.

**Changes:** `− timeline` · `+ panel of working`

**Metrics:** emi = ₹10,379 · interest = ₹3,750 · balance = ₹5,00,000 · total = ?

### Step 7 · Longer loans · explore

**Title:** Smaller EMI, more interest

**Scene:** A grouped bar `chart` (x 100, y 100, w 420, h 260, ₹ lakh 0–6) for 3, 5, 10 and 20 years: a blue bar for the loan (5 lakh) and a red bar for the total interest; the chosen length highlighted. A `panel` at right: EMI, months, total paid and interest for the chosen length.

**Body:**

Switch the length of the loan. A longer loan gives a smaller EMI, because the ₹5,00,000 is spread over more months. But interest is charged for longer too.

Over 5 years, the family pays 60 × ₹10,379.18 ≈ ₹6,22,751 in all, so ₹1,22,751 is interest. Over 20 years, the EMI drops to ₹4,499, but the interest grows to about ₹5,79,671, more than the loan itself.

**Callout (tip):** Lenders usually show the rate, the EMI and the total amount payable before you sign. This case shows how those numbers are linked; it is not advice on whether to borrow.

**Changes:** `− panel of working` · `+ chart of loan and interest` · `+ panel for the chosen length`

**Metrics:** 3 years: ₹15,900 · total = ₹72,395. 5 years: ₹10,379 · ₹1,22,751. 10 years: ₹6,334 · ₹2,60,055. 20 years: ₹4,499 · ₹5,79,671. (interest = ₹3,750 and balance = ₹5,00,000 throughout: month 1.)

**Interaction:** `toggle` "3 years" / "5 years" / "10 years" / "20 years", starts at 5 years. The highlighted bars and the panel update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The 60-month `grid`, every cell shaded, with "60 × ₹10,379.18 ≈ ₹6,22,751" under it and the EMI formula above.

**Body:**

<ul class="takeaways"><li>9% a year is 0.75% a month. Each EMI pays that month's interest first, then pays off some of the loan.</li><li>Early EMIs are mostly interest; later ones mostly pay off the loan.</li><li>Grow everything to the end: the EMIs form a geometric progression whose sum must match the grown loan.</li><li>₹5,00,000 at 9% for 5 years: EMI ₹10,379, total interest ₹1,22,751. Longer loans: smaller EMI, more interest.</li></ul>

<b>Maths used:</b> simple and compound interest (interest on what is owed, month after month) and geometric progressions (the sum of the grown EMIs).

**Changes:** `− chart` · `+ grid of 60 paid months` · `+ formula`

**Metrics:** emi = ₹10,379 · interest = ₹77 · balance = ₹0 · total = ₹1,22,751

## Visuals needed

- `polygon` bank building (roof, body, pillars from `segment`s); `counter` style person for the family.
- `grid` 5 × 12 as a calendar of 60 monthly payments.
- Two joined `bar`s (red interest, green paying off) as an EMI split.
- `card`s and arrows (`segment` with `arrow: 'end'`) as a money timeline.
- `chart` with two series (loan, interest), `legend` and `highlight`.
