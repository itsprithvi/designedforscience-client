---
id: check-digits
module: cases
category: tech
uses: [divisibility-rules, multiplication-as-repeated-addition, column-addition-and-subtraction]
title: The last digit that catches typos
summary: Type one digit of a card number wrong and the website knows at once. Here is the little sum that catches you.
level: beginner
minutes: 6
requires: []
---

# The last digit that catches typos

## Why this matters

Type your card number into a shopping website with one digit wrong, and it says "invalid card number" before it has asked the bank anything. The last digit of the number is a <b>check digit</b>: a few doublings and one addition tell whether the number hangs together. The same check guards the IMEI number of every mobile phone.

## Metrics (HUD)

| key     | label       | meaning                                      |
| ------- | ----------- | -------------------------------------------- |
| check   | Check digit | the last digit of the number                 |
| total   | Total       | the sum after doubling                       |
| verdict | Result      | valid if the total ends in 0 (divides by 10) |

## Storyboard

The number is 7992739871 with check digit 3: 79927398713. Digits are cards in a row on a bank card (x 96–676, y 190). Doubled digits (2nd, 4th, … counting left from the check digit) are positions 2, 4, 6, 8, 10 from the left: 9, 2, 3, 8, 1.

### Step 1 · The card number · problem

**Title:** How does the website know?

**Scene:** A bank card (`rect`, blue tint) with a chip (`rect`, given) and the word "DEBIT". Eleven digit `card`s: 7 9 9 2 7 3 9 8 7 1 | 3, the last one in the result tone with "check digit" under it. Below the card: `text` "valid, or a typo?" (unknown).

**Body:**

Real card numbers have 16 digits. We will use a shorter one, 7992739871 followed by a <b>3</b>; the check works the same way.

That last 3 is the <b>check digit</b>. It is not part of your account number. It is worked out from the other digits, so that a typing slip shows up at once. How?

**Changes:** `+ bank card` · `+ 11 digits, check digit highlighted` · `+ question`

**Metrics:** check = 3 · total = ? · verdict = ?

### Step 2 · Double every second · technique

**Title:** Step 1: double every second digit

**Scene:** "×2" tags above the 2nd, 4th, 6th, 8th and 10th digits (accent). Below the card, a second row of `card`s with each digit's new value: 7 9 9 4 7 6 9 7 7 2 3, the doubled ones in the accent tone. A note: "18 → 1 + 8 = 9, 16 → 1 + 6 = 7".

**Body:**

Start at the check digit and move left. Leave the check digit alone, <b>double</b> the next digit, leave the next, double the next, and so on.

If doubling gives a two-digit number, add its two digits: 9 × 2 = 18 becomes 1 + 8 = <b>9</b>, and 8 × 2 = 16 becomes 1 + 6 = <b>7</b>. The others stay as they are.

**Changes:** `+ ×2 tags` · `+ row of new values` · `+ note on two-digit results`

**Metrics:** check = 3 · total = ? · verdict = ?

### Step 3 · Add them up · derive

**Title:** Step 2: does the total end in 0?

**Scene:** The note is replaced by the sum `text` "7 + 9 + 9 + 4 + 7 + 6 + 9 + 7 + 7 + 2 + 3 = 70" and "70 ends in 0 ✓" (result).

**Body:**

Add all the new values: $7 + 9 + 9 + 4 + 7 + 6 + 9 + 7 + 7 + 2 + 3 = 70$.

A number divides exactly by 10 when it <b>ends in 0</b>. 70 does, so the number passes. The check digit 3 was chosen to make this happen: any other last digit would give a total that doesn't end in 0.

**Callout (concept):** This is the <b>Luhn check</b>, named after Hans Peter Luhn, who invented it at IBM in the 1950s. Bank cards and phone IMEI numbers use it.

**Changes:** `− note` · `+ sum = 70` · `+ "ends in 0 ✓"`

**Metrics:** check = 3 · total = 70 · verdict = valid ✓

Check: doubled 9→18→9, 2→4, 3→6, 8→16→7, 1→2 (sum 28); others 7, 9, 7, 9, 7, 3 (sum 42); 28 + 42 = 70. With check digit c the total is 67 + c, which ends in 0 only for c = 3.

### Step 4 · One slip · predict

**Title:** One digit typed wrong

**Scene:** The 6th digit changes from 3 to 8 (error tone). The new-values row shows "?" in every box; the sum reads "total = ?".

**Body:**

You type the number in a hurry and hit <b>8</b> instead of 3 in the sixth place: 79927<b>8</b>98713.

**Interaction:** `predict` "Will the check catch this slip?"

- "Yes: the total will not end in 0" ✓
- "No: changing one digit is too small to notice" — hint: "Any change to one digit changes the total. Is a change of 1 to 9 enough to leave a number ending in 0?"
- "Only if the slip is in the check digit itself" — hint: "Every digit goes into the total, so every digit is checked."

**After the reveal:** "The 8 is a doubled digit: 8 × 2 = 16 → 7, where the 3 gave 6. The total becomes <b>71</b>. It doesn't end in 0, so the website says "invalid card number" at once."

**Changes:** `~ 6th digit 3 → 8` · `~ (after the reveal) its new value 6 → 7, total 70 → 71`

**Metrics:** check = 3 · total = ? · verdict = ? (after the reveal: 71 · caught ✗)

Check: 70 − 6 + 7 = 71.

### Step 5 · Why one slip shows · prove

**Title:** Doubling never mixes two digits up

**Scene:** The card moves up. A `table` of what each digit becomes when doubled: 0→0, 1→2, 2→4, 3→6, 4→8, 5→1, 6→3, 7→5, 8→7, 9→9. The bottom row has ten different numbers.

**Body:**

Look at the bottom row: <b>all ten digits give different values</b>. So a slip in a doubled place always changes the total, and so does a slip in a plain place.

The change is between 1 and 9, never 10. If the total ended in 0 before, it can't end in 0 after. <b>Every single wrong digit is caught.</b>

**Callout (insight):** Swapping two neighbouring digits is caught too, because one of them is doubled and the other isn't. The one swap it misses is 09 ↔ 90.

**Changes:** `− value row and sum` · `+ doubling table`

**Metrics:** check = 3 · total = 71 · verdict = caught ✗

Check: 0 9 → 0 + 9 = 9 and 9 0 → 9 + 0 = 9 whichever of the two is doubled, so 09 ↔ 90 leaves the total the same.

### Step 6 · Try some typos · explore

**Title:** What gets caught?

**Scene:** The card with its digits (changed digits in the error tone), the new-values row, the sum and a verdict: "valid ✓" (result), "caught ✗" or "missed!" (error).

**Body:**

Pick a typing mistake and watch the total.

**Interaction:** `toggle`: "Typed right" (79927398713, total 70, valid ✓) · "One digit wrong" (79927898713, total 71, caught ✗) · "Neighbours swapped" (79927389713, total 71, caught ✗) · "Two slips" (19527398713, total 60: it passes, so the slips are missed). Start: Typed right.

**Callout (warn):** A check digit only catches slips. Two slips can cancel out, as in the last example, and anyone can make up a number that passes. The bank still checks that the card is real.

**Changes:** `+ toggle` · `~ digits, values, total and verdict follow the choice`

**Metrics:** check = 3 · total = 70 / 71 / 71 / 60 · verdict = valid ✓ / caught ✗ / caught ✗ / missed!

Check: one wrong: 3 → 8 in a doubled place, 6 → 7: 71. Swapped 9 and 8 (places 7 and 8): 9 plain → 8 plain (−1), 8 doubled 7 → 9 doubled 9 (+2): 71. Two slips: 7 → 1 (place 1, plain, −6) and 9 → 5 (place 3, plain, −4): 60.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The card with 79927398713 and "valid ✓", and the sum = 70.

**Body:**

<ul class="takeaways"><li>The last digit of a card number is a check digit, made from the others.</li><li>Double every second digit from the right (add the digits of 10 or more), add everything up.</li><li>A valid number's total ends in 0: it divides by 10.</li><li>Any single wrong digit is always caught; two slips can cancel.</li></ul>

**Callout (next):** Maths used: divisibility rules, multiplication and column addition.

**Changes:** `− toggle` · `~ typed right again`

**Metrics:** check = 3 · total = 70 · verdict = valid ✓

## Visuals needed

- Bank card from `rect` (card, chip) and `text`; each digit a `card` so it can take its own tone.
- A second row of `card`s for the doubled values; `table` for the doubling table.
