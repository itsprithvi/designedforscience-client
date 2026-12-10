---
id: secret-messages
module: cases
category: tech
uses: [division-as-sharing, exponents, laws-of-exponents]
title: Agreeing a secret in public
summary: Two people agree a secret number while a listener reads every message. A clock and the laws of powers make it work.
level: beginner
minutes: 7
requires: []
---

# Agreeing a secret in public

## Why this matters

Every message you send online passes through computers that other people run. Yet your browser and your messaging apps set up secret codes with strangers' computers in plain view. The trick is a clock that wraps around, and one law of powers: $(a^m)^n = (a^n)^m$.

## Metrics (HUD)

| key    | label         | meaning                                 |
| ------ | ------------- | --------------------------------------- |
| asha   | Asha sends    | the number Asha sends in public         |
| ben    | Ben sends     | the number Ben sends in public          |
| secret | Shared secret | the number both end up with, never sent |

## Storyboard

Clock arithmetic with 23 places, numbers 0 to 22: a number lands on its remainder after dividing by 23. Base 5. Powers of 5 on this clock, for powers 1 to 22: 5, 2, 10, 4, 20, 8, 17, 16, 11, 9, 22, 18, 21, 13, 19, 3, 15, 6, 7, 12, 14, 1.

### Step 1 · Talking in public · problem

**Title:** Can you agree a secret while someone listens?

**Scene:** Asha (`counter` person, blue) on the left, Ben (person, teal) on the right, joined by a dashed `segment` labelled "public line". Eve (person, error tone) below the middle, labelled "Eve (reads everything)". Above the line: `text` "secret = ?".

**Body:**

Asha is in Pune and Ben is in London. Every message between them passes through computers that anyone could read. Call the listener <b>Eve</b>: she copies every message.

Asha and Ben want to agree a <b>secret number</b> to lock their chats with. They have never met. Can they agree one in public, so that Eve still can't work it out?

**Changes:** `+ Asha, Ben and Eve` · `+ public line` · `+ secret = ?`

**Metrics:** asha = ? · ben = ? · secret = ?

### Step 2 · A 23-hour clock · technique

**Title:** A clock that wraps around

**Scene:** The people fade out. A clock face: 23 `dot`s round a circle, numbered 0 to 22. A hand points at 2. Centre: "25 → 2". Right: "25 ÷ 23 = 1 remainder 2".

**Body:**

Picture a clock with 23 places, numbered 0 to 22. Counting past 22 takes you back to 0, like a normal clock going past 12.

So 25 on this clock lands on <b>2</b>. You can find the place without counting: divide by 23 and keep the <b>remainder</b>. 25 ÷ 23 = 1 remainder 2.

**Callout (tip):** A remainder is what is left over after sharing into equal groups. Here it is always 0 to 22.

**Changes:** `− people` · `+ 23-place clock` · `+ hand at 2`

**Metrics:** asha = ? · ben = ? · secret = ?

### Step 3 · Powers on the clock · explore

**Title:** Powers of 5 jump around

**Scene:** The clock. The hand points at the current power of 5; earlier powers are marked (accent). Centre: "$5^n$ → place". Right: the last place, × 5, and the new remainder.

**Body:**

Now work out powers of 5 on the clock: $5^1, 5^2, 5^3, \dots$ Each time, multiply the last place by 5 and keep the remainder after dividing by 23.

Slide the power up. The places <b>jump around with no pattern</b>: 5, 2, 10, 4, 20, 8, … Given only the place, it's hard to tell which power landed there.

**Interaction:** `slider` power n = 1–22, start 1. The hand, the marks, the centre and the right-hand working update.

**Changes:** `+ slider` · `~ hand follows the power` · `+ marks on earlier places`

**Metrics:** asha = ? · ben = ? · secret = ?

Check: 1 × 5 = 5; 5 × 5 = 25 → 2; 2 × 5 = 10; 10 × 5 = 50 → 4; 4 × 5 = 20; 20 × 5 = 100 → 8 (100 − 92); and so on to 5²² → 1. All 22 places 1 to 22 are hit once.

### Step 4 · Public and private · technique

**Title:** Each keeps a private power

**Scene:** The clock goes; the people return. A card "public: clock 23, base 5" at the top. A private card above each person: "Asha's secret: 6", "Ben's secret: 15" (accent). On the line, the cards "8" (from Asha) and "19" (from Ben). Under the line: "Eve sees: 23, 5, 8, 19".

**Body:**

Asha and Ben agree in public: clock 23, base 5. Then each picks a <b>private</b> power and tells no one. Asha picks 6, Ben picks 15.

Asha works out $5^6$ on the clock: <b>8</b>, and sends it. Ben works out $5^{15}$: <b>19</b>, and sends it. Eve sees 23, 5, 8 and 19, but never 6 or 15.

**Changes:** `− clock` · `+ people, public card and private cards` · `+ messages 8 and 19`

**Metrics:** asha = 8 · ben = 19 · secret = ?

Check: 5⁶ = 15,625 = 679 × 23 + 8; 5¹⁵ → 19 (from the list of powers).

### Step 5 · Mixing in · predict

**Title:** Each uses the other's number

**Scene:** As step 4. Under Asha: "$19^6$ → 2" (result). Under Ben: "$8^{15}$ → ?" (unknown). After the reveal it reads "$8^{15}$ → 2".

**Body:**

Asha takes Ben's 19 and raises it to <b>her</b> private power, 6, on the clock. She gets 2.

Ben takes Asha's 8 and raises it to <b>his</b> private power, 15.

**Interaction:** `predict` "What does Ben get?"

- "2, the same as Asha" ✓
- "19" — hint: "19 is what Ben sent. Now he works with Asha's 8 and his own 15."
- "14, from 8 × 19 on the clock" — hint: "Multiplying the two public numbers is something Eve could do too. It can't be the secret."
- "Some other number: they used different numbers" — hint: "They did. But both really worked out 5 to some power, twice. Which power?"

**After the reveal:** "Ben gets <b>2</b> too. Asha and Ben now share the secret number 2, and it never travelled along the line."

**Changes:** `+ Asha's result 2` · `+ Ben's result ?` · `~ (after the reveal) Ben's result → 2`

**Metrics:** asha = 8 · ben = 19 · secret = ? (after the reveal: 2)

Check: 19⁶ = 47,045,881 → 2; 8¹⁵ → 2 (step by step on the clock); 8 × 19 = 152 = 6 × 23 + 14 → 14.

### Step 6 · Why they match · derive

**Title:** The same power, worked out twice

**Scene:** A `panel` with two columns of working, Asha's and Ben's, meeting at $5^{90}$ → 2.

**Body:**

Asha's 19 is $5^{15}$, so she worked out $(5^{15})^6$. A power of a power <b>multiplies the exponents</b>: that is $5^{15 \times 6} = 5^{90}$.

Ben's 8 is $5^6$, so he worked out $(5^6)^{15} = 5^{6 \times 15} = 5^{90}$. Same number! On the clock it doesn't matter whether you wrap after every step or only at the end, so both land on the same place, 2.

**Panel:** "Asha: $19^6 = (5^{15})^6 = 5^{15 \times 6} = 5^{90}$" · "Ben: $8^{15} = (5^{6})^{15} = 5^{6 \times 15} = 5^{90}$" · "$15 \times 6 = 6 \times 15 = 90$" · "$5^{90}$ on the 23-clock → 2"

**Changes:** `− people` · `+ panel of working`

**Metrics:** asha = 8 · ben = 19 · secret = 2

Check: pow(5, 90, 23) = 2.

### Step 7 · What Eve faces · insight

**Title:** Eve's only way in: try every power

**Scene:** The people return, with Eve at the bottom left. A `tileRow` of Eve's tries: $5^1$ → 5, $5^2$ → 2, … $5^8$ → 16; the sixth tile, $5^6$ → 8, is ringed (found) and the two after it fade. `text` "Eve hunts for the power that gives 8".

**Body:**

To find the secret, Eve needs a private power: which power of 5 lands on 8? There is no pattern to follow back, so she must try $5^1, 5^2, 5^3, \dots$ one by one.

On this tiny clock she finds 6 after six tries. Real systems use a clock with <b>more than 600 digits</b>. Trying the powers one by one would take every computer on Earth far longer than the age of the universe.

**Callout (warn):** Small numbers are only for learning. With a 23-place clock Eve cracks the secret in seconds. The method is only safe when the clock is enormous.

**Changes:** `− panel` · `+ people again` · `+ Eve's row of tries`

**Metrics:** asha = 8 · ben = 19 · secret = 2

Check: powers 1–8: 5, 2, 10, 4, 20, 8, 17, 16.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** As step 5 after the reveal: both people with the shared secret 2.

**Body:**

<ul class="takeaways"><li>On a clock of 23, a number lands on its remainder after dividing by 23.</li><li>Each person keeps a private power and sends 5 to that power, in public.</li><li>Each raises the other's number to their own power: $(5^{15})^6 = (5^6)^{15} = 5^{90}$, so both get the same secret.</li><li>The listener would have to try power after power, which is hopeless on a huge clock.</li></ul>

This is the Diffie–Hellman key exchange, published in 1976. Bigger, cleverer versions of it set up the padlock in your browser and in messaging apps.

**Callout (next):** Maths used: division with remainders, exponents and the laws of exponents.

**Changes:** `− Eve's tries` · `+ shared secret 2 on both sides`

**Metrics:** asha = 8 · ben = 19 · secret = 2

## Visuals needed

- People as `counter` person icons; the public line as a dashed `segment`; messages and private numbers as `card`s.
- A 23-place clock from 23 `dot`s and `text` numbers round a circle, with a `segment` hand.
- `panel` for the working; `tileRow` for Eve's tries.
