---
id: visual-division
module: 01-number-sense
title: Long division as grouping
summary: Share base-10 blocks fairly, biggest first, and every line of long division suddenly makes sense.
level: beginner
minutes: 9
requires: [visual-multiplication, division-as-sharing]
curricula:
  [
    CBSE 4,
    CBSE 5,
    ICSE 5,
    Cambridge Primary 5,
    Cambridge Primary 6,
    Common Core 4.NBT.6,
    Common Core 5.NBT.6,
    Common Core 6.NS.2
  ]
---

# Long division as grouping

## Why this matters

Three friends win ₹745 and want to share it fairly. How much does each friend get, and is anything left over? Long division answers this, but in class it often looks like a list of strange moves: "bring down", "carry the remainder". In this lesson every move becomes something you can see with blocks.

## Goals

1. Share a big number one place value at a time, biggest first (ticks at step 2)
2. Explain why a leftover hundred becomes ten tens (ticks at step 3)
3. Read each line of written long division as a block move, including zeros and remainders (ticks at step 8)
4. Divide by a bigger number by taking out groups (ticks at step 9)

## Misconceptions this lesson fixes

- **"Bring down" is a rule with no meaning** → it is the leftover blocks being exchanged and joined with the next place (step 7).
- **Skipping a zero: 612 ÷ 3 = 24** → when a place cannot be shared, each group gets 0 of it, and that 0 must be written (step 8).
- **A remainder can be any size** → a remainder is always smaller than the number you divide by, or you could share again (step 6).

## Metrics (HUD)

| key   | label     | meaning                                    |
| ----- | --------- | ------------------------------------------ |
| each  | Each gets | the amount in each group so far            |
| left  | Left over | blocks not yet shared                      |
| check | Check     | groups × each + left over (must equal 745) |

## Storyboard

### Step 1 · The question · problem

**Title:** How do three friends share ₹745 fairly?

**Scene:** A pile of base-10 `block`s on the left: 7 flats (100), 4 rods (10), 5 units (1). Three empty `group` rings on the right, labelled "Friend 1", "Friend 2", "Friend 3". `text` q at the top: "745 ÷ 3 = ?" (tone unknown).

**Body:**

Three friends have ₹745 to share equally. Think of it as 7 hundreds, 4 tens and 5 ones, shown here as blocks.

Each friend must get the same amount. How much is that?

**Changes:** `+ 7 flats, 4 rods, 5 units` · `+ three empty groups` · `+ question 745 ÷ 3 = ?`

**Metrics:** each = ? · left = 745 · check = ?

### Step 2 · Hundreds first · explore

**Title:** Share the biggest blocks first

**Scene:** The 7 flats move into the rings, one at a time round-robin: each ring gets 2 flats. 1 flat stays in the pile (highlighted). `panel` line 1: "7 hundreds ÷ 3 = 2 hundreds each, 1 hundred left".

**Body:**

Start with the biggest blocks, the hundreds. Deal them out one at a time, like cards.

Each friend gets <b>2 hundreds</b>. That uses 6 of them, so 1 hundred is left. It cannot go to one friend without being unfair.

**Changes:** `~ 6 flats move into the groups (2 each)` · `+ panel line 1`

**Metrics:** each = 200 · left = 145 · check = ?

### Step 3 · Exchange · derive

**Title:** Break the leftover hundred into tens

**Scene:** The leftover flat splits apart into 10 rods (animation: the flat slices along its lines). These 10 rods join the 4 rods already in the pile: a `text` tag "14 tens". `panel` line 2: "1 hundred = 10 tens; 10 + 4 = 14 tens".

**Body:**

One hundred is the same amount as <b>ten tens</b>. Swapping it for 10 rods changes nothing about how much there is.

Now the pile has $10 + 4 = 14$ tens. Tens are smaller pieces, so they can be shared.

**Callout (insight):** This swap is the whole secret of long division. It is the same exchange as borrowing in subtraction.

**Changes:** `~ 1 flat → 10 rods` · `+ tag "14 tens"` · `+ panel line 2`

**Metrics:** each = 200 · left = 145 · check = ?

### Step 4 · Share the tens · predict

**Title:** How many tens does each friend get?

**Scene:** The 14 rods sit in the pile. On reveal they are dealt into the rings: 4 each, 2 left in the pile. `panel` line 3: "14 tens ÷ 3 = 4 tens each, 2 tens left".

**Body:**

Share the 14 tens among 3 friends. $3 \times 4 = 12$, and $3 \times 5 = 15$ is too many.

So each friend gets <b>4 tens</b>, and $14 - 12 = 2$ tens are left.

**Changes:** `~ 12 rods move into the groups (4 each)` · `+ panel line 3`

**Metrics:** each = 240 · left = 25 · check = ?

**Interaction:** `predict`: "14 tens shared among 3. How many tens each, and how many left?" Choices: 4 each, 2 left · 5 each, 0 left · 3 each, 5 left. Correct: 4 each, 2 left. Hints: "5 each, 0 left" → "5 tens for 3 friends needs 15 tens. You only have 14." · "3 each, 5 left" → "5 tens left is enough to give each friend one more."

### Step 5 · Exchange again · explore

**Title:** Tens become ones, then share

**Scene:** The 2 leftover rods split into 20 units, joining the 5 units: tag "25 ones". Then the 25 units are dealt: 8 into each ring, 1 unit left in the pile. `panel` lines 4–5: "2 tens = 20 ones; 20 + 5 = 25 ones" and "25 ÷ 3 = 8 each, 1 left".

**Body:**

Do the same move again. The 2 leftover tens become 20 ones, and with the 5 ones that makes 25 ones.

Deal them out: <b>8 ones each</b> uses 24, and 1 one is left over.

**Changes:** `~ 2 rods → 20 units` · `~ 24 units move into the groups (8 each)` · `+ panel lines 4–5`

**Metrics:** each = 248 · left = 1 · check = ?

### Step 6 · The remainder · insight

**Title:** What is left is the remainder

**Scene:** Each ring now shows 2 flats, 4 rods, 8 units, labelled "248". One unit sits alone, labelled "remainder 1". `text` q becomes "745 ÷ 3 = 248 remainder 1" (tone result). `panel` line 6: "3 × 248 + 1 = 744 + 1 = 745 ✓".

**Body:**

Each friend gets <b>₹248</b>, and ₹1 is left. The amount left after fair sharing is the <b>remainder</b>.

Check it by multiplying back: $3 \times 248 = 744$, and $744 + 1 = 745$. Nothing was lost.

**Callout (tip):** The remainder must be smaller than the number of groups. If 3 or more were left, you could give everyone one more.

**Changes:** `~ groups labelled 248` · `~ question shows the answer` · `+ panel check line`

**Metrics:** each = 248 · left = 1 · check = 745

### Step 7 · The written method · technique

**Title:** Long division is a record of the blocks

**Scene:** Blocks shrink to the left. `panel` grows into the long division layout, each line colour-linked to a block move:
"3 ) 745 → 248" ·
"−6 (3 × 2 hundreds) → 1 hundred left" ·
"14 (1 hundred = 10 tens, + 4 tens)" ·
"−12 (3 × 4 tens) → 2 tens left" ·
"25 (2 tens = 20 ones, + 5 ones)" ·
"−24 (3 × 8 ones) → 1 left".

**Body:**

Here is the written method next to the blocks. Each line is one move you already made.

"Bring down the 4" means: the 1 leftover hundred became 10 tens, and you <b>join them with the 4 tens</b> already there. That is why the next number is 14.

**Changes:** `~ panel shows the full long division layout`

**Metrics:** each = 248 · left = 1 · check = 745

### Step 8 · The missing zero · insight

**Title:** When a place can't be shared

**Scene:** New problem replaces the old one. Blocks: 6 flats, 1 rod, 2 units, three rings. Flats dealt: 2 each. The single rod sits in the pile; each ring shows an empty tens slot with a "0" tag. The rod then splits into 10 units, joining 2 units: 12 ones, dealt 4 each. `text`: "612 ÷ 3 = 204" (tone result) and, crossed out, "24 ✗" (tone error).

**Body:**

Try $612 \div 3$. Each friend gets 2 hundreds. Then there is only 1 ten, which cannot be shared among 3.

So each friend gets <b>0 tens</b>. The ten becomes 10 ones, making 12 ones, so each gets 4. The answer is 2 hundreds, 0 tens, 4 ones: <b>204</b>.

**Callout (warn):** Never skip a place. If a place gives 0 each, write the 0. Writing 24 would mean each friend got only ₹24.

**Changes:** `~ new problem 612 ÷ 3` · `+ empty tens slots tagged 0` · `+ wrong answer 24 crossed out`

**Metrics:** each = 204 · left = 0 · check = 612

### Step 9 · Bigger divisors · technique

**Title:** Take out groups you can count

**Scene:** New problem: `text` "156 ÷ 12 = ?". 156 shown as 1 flat, 5 rods, 6 units. A `group` ring sized for 12 is stamped out 10 times at once (labelled "10 groups of 12 = 120"), leaving 36. Then 3 more rings ("3 groups of 12 = 36"). `panel`: "156 − 120 = 36", "36 − 36 = 0", "10 + 3 = 13 groups".

**Body:**

Division also asks: <b>how many groups of 12</b> fit in 156? Dealing to 12 friends would be slow, so take out big chunks you know.

Ten groups of 12 is 120. That leaves 36, which is 3 more groups. So $156 \div 12 = 10 + 3 = 13$.

**Callout (concept):** Sharing (how many in each group) and grouping (how many groups) give the same answer: $12 \times 13 = 156$.

**Changes:** `~ new problem 156 ÷ 12` · `+ 10 groups, then 3 groups` · `~ panel shows the chunks`

**Metrics:** each = 13 · left = 0 · check = 156

**Interaction:** `slider`: chunk size (1, 2, 5 or 10 groups at a time). The scene shows how many chunks it takes to empty 156; the total groups always ends at 13.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 745 ÷ 3 layout and the three rings of 248 side by side; leftover unit labelled "remainder 1".

**Body:**

- Share the biggest place first, then move to the next place.
- A leftover hundred becomes 10 tens; a leftover ten becomes 10 ones. "Bring down" means join them.
- If a place gives 0 each, write the 0.
- The remainder is always smaller than the number you divide by.
- Check by multiplying back: groups × each + remainder = the start.

**Callout (next):** Next: when a sum has +, −, × and ÷ all together, which do you do first?

**Changes:** `~ summary view`

**Metrics:** each = 248 · left = 1 · check = 745

## Recap

- Share the biggest place first.
- Leftovers are exchanged for 10 of the next smaller block and joined with what is there.
- A place that can't be shared gives 0 each, and the 0 is written.
- Remainder < the number you divide by.
- For big divisors, take out groups in chunks you know (10 groups, 5 groups…).
- Check: divisor × answer + remainder = the number you started with.

## Practice

1. $84 \div 4$ — **Answer:** 21 — _Why:_ 8 tens ÷ 4 = 2 tens each; 4 ones ÷ 4 = 1 each.
2. $936 \div 4$ — **Answer:** 234 — _Why:_ 9 hundreds → 2 each, 1 left; 13 tens → 3 each, 1 left; 16 ones → 4 each.
3. $5432 \div 6$ — **Answer:** 905 remainder 2 — _Why:_ 5 thousands can't be shared among 6, so they become 50 hundreds; 54 hundreds → 9 each, 0 left; 3 tens → 0 each; 32 ones → 5 each, 2 left; $6 \times 905 + 2 = 5432$.
4. Use chunks to find $864 \div 24$. — **Answer:** 36 — _Why:_ 30 groups of 24 = 720; $864 - 720 = 144$ = 6 groups; $30 + 6 = 36$.
5. A shop packs 1000 sweets into boxes of 7. How many full boxes, and how many sweets are left? — **Answer:** 142 boxes, 6 left — _Why:_ in chunks, 100 boxes use 700, 40 more use 280 and 2 more use 14: 142 boxes use $700 + 280 + 14 = 994$. $1000 - 994 = 6$, which is less than 7.

## Visuals needed

- `block`: flats, rods and units that can be dealt into groups one at a time; a flat splits into 10 rods and a rod into 10 units (exchange animation).
- `group`: rings that hold blocks, with a label and an optional empty place slot tagged "0".
- `panel`: long division layout with each line colour-linked to a block move.
- `text`: tones unknown / result / error; strikethrough for a wrong answer.

## Next up

`order-of-operations`: now that you can do all four operations, you'll see which one goes first when they appear together.
