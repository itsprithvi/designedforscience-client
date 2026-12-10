---
id: screen-size
module: cases
category: tech
uses: [ratios, pythagoras-theorem, similar-triangles]
title: What "55-inch TV" really measures
summary: A TV's size is one slanted line. Find its width and height, and see why 65 inches is so much more than 55.
level: intermediate
minutes: 6
requires: []
---

# What "55-inch TV" really measures

## Why this matters

Shops sell TVs, laptops and phones by one number: "55-inch", "15.6-inch", "6.1-inch". That number is not the width. It is the slanted line from one corner to the opposite corner. A ratio and Pythagoras turn it into the real width and height, and show why a slightly bigger number gives a lot more picture.

## Metrics (HUD)

| key    | label    | meaning                            |
| ------ | -------- | ---------------------------------- |
| diag   | Diagonal | corner-to-corner length, in inches |
| width  | Width    | width of the picture, in inches    |
| height | Height   | height of the picture, in inches   |
| area   | Area     | picture area, in square inches     |

## Storyboard

1 inch = 2.54 cm. Scale 7 scene units per inch in steps 1–3, 5 per inch in steps 4–6. TV screens are 16:9 (diagonal of a 16 × 9 rectangle = √337 ≈ 18.358).

### Step 1 · The 55-inch TV · problem

**Title:** How wide is a 55-inch TV?

**Scene:** A living room: a long low cabinet `rect` (accent, y 365–410), a TV standing on it (black bezel `rect`, blue screen `rect` 336 × 189 centred at x 310, neck and foot `rect`s), a `counter` lamp to the right. A `segment` along the screen's diagonal, arrows at both ends, labelled "55 inches" (accent). "width = ?" above the screen and "height = ?" to its left (unknown). Right: `text` "1 inch = 2.54 cm".

**Body:**

TVs are sold by one number. This one is a <b>55-inch</b> TV. An inch is an old unit of length still used for screens: 1 inch = 2.54 cm.

But the 55 inches is not the width. It is the slanted line from one corner of the picture to the opposite corner, called the <b>diagonal</b>. So how wide and how tall is the picture?

**Changes:** `+ cabinet, TV and lamp` · `+ 55-inch diagonal` · `+ width = ?, height = ?`

**Metrics:** diag = 55 in · width = ? · height = ? · area = ?

### Step 2 · 16 by 9 · explore

**Title:** The shape is fixed: 16 by 9

**Scene:** As step 1, with a `grid` of 9 rows × 16 columns laid over the screen (cell 21). "16" under the screen, "9" beside it (accent). The diagonal stays.

**Body:**

Almost every TV picture has the same shape. For every <b>16</b> steps across, it goes <b>9</b> steps up. We write this ratio as <b>16 : 9</b>, read "16 to 9".

Cover the screen with squares and you get 16 columns and 9 rows. The squares are the same on any 16 : 9 TV. Only their size changes.

**Callout (concept):** A ratio compares two amounts. 16 : 9 says the width is 16 parts when the height is 9 of the same parts.

**Changes:** `+ 16 × 9 grid of squares` · `+ labels 16 and 9` · `− width = ?, height = ?`

**Metrics:** diag = 55 in · width = 16 parts · height = 9 parts · area = ?

### Step 3 · Pythagoras · derive

**Title:** How long is the diagonal in squares?

**Scene:** The grid stays; the diagonal now reads "55 = 18.36 squares". The lower-right half of the screen is shaded as a right triangle (legs 16 and 9 squares, diagonal as hypotenuse), with a right-angle mark. Right: a `panel` with the working.

**Body:**

The width, the height and the diagonal make a <b>right triangle</b>. Pythagoras says the diagonal is $\sqrt{16^2 + 9^2} = \sqrt{337} \approx 18.36$ squares.

Those 18.36 squares make 55 inches, so one square is $55 \div 18.36 \approx 3.0$ inches. The width is 16 squares, about <b>47.9 inches</b> (121.8 cm), and the height is 9 squares, about <b>27.0 inches</b> (68.5 cm).

**Callout (insight):** The diagonal alone does not fix the size: you need the shape too. An old, squarer 4 : 3 TV with a 55-inch diagonal is 44 inches wide and 33 inches tall.

**Panel:** "$d^2 = 16^2 + 9^2 = 256 + 81 = 337$" · "$d = \sqrt{337} \approx 18.36$ squares" · "1 square $= 55 \div 18.36 \approx 2.996$ in" · "width $= 16 \times 2.996 \approx 47.9$ in" · "height $= 9 \times 2.996 \approx 27.0$ in"

**Changes:** `+ right triangle` · `+ panel` · `~ width, height filled in`

**Metrics:** diag = 55 in · width = 47.9 in · height = 27.0 in · area = ?

Check: √337 = 18.358; 55 ÷ 18.358 = 2.996; 16 × 2.996 = 47.94; 9 × 2.996 = 26.96; × 2.54 → 121.8 cm, 68.5 cm. 4 : 3 has diagonal 5 parts: 55 ÷ 5 = 11 → 44 × 33.

### Step 4 · 55 or 65? · predict

**Title:** How much more picture is 65 inches?

**Scene:** Two TVs side by side on one long cabinet: the 55-inch (left, 240 × 135) and the 65-inch (right, 283 × 159), each with its diagonal labelled. "area = ?" under each. After the reveal, a dashed copy of the 55-inch screen sits inside the 65-inch one, lined up at the bottom-left corner.

**Body:**

The shop also has a 65-inch TV. Its diagonal is 10 inches longer, which is about 18% more than 55 inches.

**Interaction:** `predict` "Compared with the 55-inch, the 65-inch has…"

- "about 18% more picture" — hint: "18% is the diagonal. The picture grows wider and taller at the same time."
- "about 40% more picture" ✓
- "twice as much picture" — hint: "Twice the picture needs a diagonal about 1.41 times as long: around 78 inches."
- "almost the same: it is only 10 inches" — hint: "10 inches on the diagonal stretches both the width and the height."

**After the reveal:** "The 55-inch picture is about 47.9 × 27.0, roughly <b>1,290 square inches</b>. The 65-inch is about 56.7 × 31.9, roughly <b>1,805 square inches</b>. That is about <b>1.40 times</b> as much: 40% more picture."

**Changes:** `+ second TV, 65 inches` · `+ area = ? under each` · `~ (after the reveal) the 55-inch outline sits inside the 65-inch`

**Metrics:** diag = 65 in · width = 56.7 in · height = 31.9 in · area = ? (after the reveal: 1,805 sq in)

Check: 65 ÷ 18.358 = 3.541; × 16 = 56.651, × 9 = 31.87; area 1805.3. 55-inch area 47.94 × 26.96 = 1292.6. 1805.3 ÷ 1292.6 = 1.397. 55 × √2 = 77.8.

### Step 5 · Try any size · explore

**Title:** Slide the screen size

**Scene:** One TV on the cabinet, its bottom edge fixed, 5 units per inch, with a dashed outline of the 55-inch screen for comparison, labelled "dashed outline: 55-inch". Right: a `table` (Diagonal, Width, Height, Area, vs 55-inch) that updates.

**Body:**

Slide through the sizes shops really sell. Watch the last row of the table: how many 55-inch pictures fit in this one.

A 75-inch TV sounds a little bigger than a 55-inch. It has about <b>1.86 times</b> the picture.

**Interaction:** `slider` diagonal 32 – 85 inches, snaps 32, 43, 50, 55, 65, 75, 85, start 65. TV, table and metrics update.

**Changes:** `− 55-inch TV` · `+ dashed 55-inch outline` · `+ table` · `+ slider`

**Metrics:** diag = 32–85 in · width · height · area (65 in: 56.7 in · 31.9 in · 1,805 sq in)

Check (width × height, area, area ÷ 1292.6): 32: 27.9 × 15.7, 438, 0.34 · 43: 37.5 × 21.1, 790, 0.61 · 50: 43.6 × 24.5, 1068, 0.83 · 55: 47.9 × 27.0, 1293, 1.00 · 65: 56.7 × 31.9, 1805, 1.40 · 75: 65.4 × 36.8, 2404, 1.86 · 85: 74.1 × 41.7, 3087, 2.39.

### Step 6 · Why the square · derive

**Title:** Scale the lengths, square the area

**Scene:** The 55-inch and the 65-inch screens side by side, both with their 16 × 9 grid of squares. Each square of the 65-inch is 1.18 times as wide and 1.18 times as tall. A `panel` with the working.

**Body:**

The two screens are the <b>same shape</b>, like similar triangles: every length of the 65-inch is $65 \div 55 \approx 1.18$ times the 55-inch length.

Both have 16 × 9 = 144 squares. Each square is 1.18 times wider <b>and</b> 1.18 times taller, so it holds $1.18 \times 1.18 \approx 1.40$ times as much. Scale lengths by $k$ and areas scale by $k^2$.

**Callout (warn):** Don't compare screens by the diagonal alone. 18% longer on the diagonal means about 40% more picture, because the area grows by the square of the scale.

**Panel:** "lengths: $65 \div 55 \approx 1.18$" · "area: $1.18 \times 1.18 \approx 1.40$" · "exactly: $(65 \div 55)^2 = 1.397$"

**Changes:** `− slider and table` · `+ two gridded screens` · `+ panel`

**Metrics:** diag = 65 in · width = 56.7 in · height = 31.9 in · area = 1,805 sq in

Check: 65 ÷ 55 = 1.1818; 1.1818² = 1.3967.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The 65-inch TV on the cabinet with its diagonal, width and height labelled: 65, 56.7 and 31.9 inches.

**Body:**

<ul class="takeaways"><li>A screen's size is its diagonal, corner to corner.</li><li>The 16 : 9 shape plus Pythagoras gives the width and height: a 55-inch TV is about 47.9 × 27.0 inches.</li><li>Same shape, lengths × k → area × k². A 65-inch has about 1.40 times the picture of a 55-inch.</li></ul>

**Callout (next):** Maths used: ratios, Pythagoras' theorem and similar triangles.

**Changes:** `− grids and panel` · `+ one labelled TV`

**Metrics:** diag = 65 in · width = 56.7 in · height = 31.9 in · area = 1,805 sq in

## Visuals needed

- TV built from `rect` (bezel, screen), `polygon` (stand), a cabinet `rect` and a `counter` lamp.
- `grid` laid over the screen for the 16 × 9 squares; `segment` with arrows for the diagonal.
- `table` for the slider readout; `panel` for the working.
