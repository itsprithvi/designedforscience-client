---
id: pizza-size
module: cases
category: world
uses: [area-of-a-circle, squares-cubes-and-roots]
title: One big pizza or two small ones?
summary: Two 8-inch pizzas sound like more than one 12-inch. The area of a circle says otherwise.
level: intermediate
minutes: 6
requires: []
---

# One big pizza or two small ones?

## Why this matters

Pizza menus list sizes by how wide the pizza is, but you eat its whole surface. Because area grows with the radius squared, a slightly wider pizza holds a lot more. Once you see it, you will read every menu differently.

## Metrics (HUD)

| key   | label      | meaning                                 |
| ----- | ---------- | --------------------------------------- |
| one   | One pizza  | area of the single big pizza            |
| two   | Two pizzas | area of the two smaller pizzas together |
| extra | Difference | one pizza's area minus the two together |

## Storyboard

Pizzas are drawn to scale (15 units per inch unless a step says otherwise): a crust (`pie`, 1 part, tone `accent`), the topping cut into 8 slices (`pie`, tone `given`) and pepperoni (`counter`s, tone `error`).

### Step 1 · Pizza deal · problem

**Title:** One big pizza or two small ones?

**Scene:** Left: one 12-inch pizza at (210, 200), r 90, labelled "12 inches across". Right: two 8-inch pizzas at (500, 200) and (660, 200), r 60, labelled "8 inches across, each". A dashed `segment` across each pizza through its centre. Top: `text` "same price" over both deals.

**Body:**

A pizza shop sells one <b>12-inch</b> pizza or two <b>8-inch</b> pizzas for the same price. Which deal gives you more pizza?

Pizza sizes are sold in <b>inches</b>, even in India. An inch is 2.54 cm, so 12 inches is about 30 cm and 8 inches is about 20 cm. The size is the <b>diameter</b>: the distance straight across, through the centre.

**Changes:** `+ one 12-inch pizza` · `+ two 8-inch pizzas`

**Metrics:** one = ? · two = ? · extra = ?

### Step 2 · Your guess · predict

**Title:** Which is more pizza?

**Scene:** As step 1, with `text` "8 + 8 = 16 inches" under the two small pizzas.

**Body:**

The two small pizzas measure 8 + 8 = 16 inches across in total. The big one is only 12. But you eat the top of the pizza, not its width.

**Interaction:** `predict`

- Question: "Which deal gives more pizza to eat?"
- "Two 8-inch pizzas" — hint: "Adding widths compares lengths. Pizza is a surface: compare areas."
- "One 12-inch pizza" ✓
- "They are the same" — hint: "Work out each area with $\pi r^2$ and compare."

**After the reveal:** "The <b>one 12-inch pizza</b> wins. Let's check with areas."

**Changes:** `+ 8 + 8 = 16 inches`

**Metrics:** one = ? · two = ? · extra = ?

### Step 3 · Areas · derive

**Title:** Area = π r²

**Scene:** The same pizzas. A radius `segment` on each, with "r = 6" and "r = 4" above the pizzas. Under each deal, its area: "113.1 sq in" and "2 × 50.3 = 100.5 sq in".

**Body:**

The area of a circle is $\pi r^2$, where $r$ is the <b>radius</b>, half the diameter. The 12-inch pizza has $r = 6$, so its area is $\pi \times 6^2 \approx 113.1$ square inches (about 730 cm²).

Each 8-inch pizza has $r = 4$: $\pi \times 4^2 \approx 50.3$ square inches. Two make about 100.5. The big pizza is $36\pi$ against $32\pi$: <b>one-eighth more pizza</b>.

**Callout (warn):** Compare areas, not diameters. The two small pizzas are 16 inches across together, yet they hold less than one 12-inch pizza.

**Changes:** `+ radii` · `+ areas`

**Metrics:** one = 113.1 sq in · two = 100.5 sq in · extra = +12.6 sq in

### Step 4 · Grow the pizza · explore

**Title:** When does one pizza match two?

**Scene:** The single pizza at (200, 215) grows and shrinks with the slider (8 to 18 inches). A dashed `circle` on it, r = 11.3 inches, marks "same as two 8-inch". The two 8-inch pizzas stay at (520, 215) and (680, 215). A `text` verdict: "one pizza wins" (tone `result`), "two pizzas win" (tone `error`) or "about the same".

**Body:**

Drag the slider to change the size of the single pizza. The two 8-inch pizzas stay the same.

The dashed ring shows the size where one pizza holds as much as the two small ones. It is about <b>11.3 inches</b>, not 16.

**Interaction:** `slider` single pizza diameter, 8 to 18 inches, step 0.5, start 12. The pizza, the verdict and the metrics update.

**Changes:** `~ single pizza follows the slider` · `+ dashed equal-area ring`

**Metrics:** one = live · two = 100.5 sq in · extra = live

### Step 5 · The √2 rule · derive

**Title:** Two pizzas in one

**Scene:** Scale 10 units per inch. Left: an 18-inch pizza at (120, 220), r 90, and two 12-inch pizzas at (290, 220) and (420, 220), r 60, with their areas under them. Right: `panel` (x 500, w 270): "one big = two small", "$\pi R^2 = 2 \times \pi r^2$", "$R^2 = 2r^2$", "$R = \sqrt{2} \times r \approx 1.41\,r$", "$1.41 \times 8 \approx 11.3$ inches", "$1.41 \times 12 \approx 17$ inches".

**Body:**

For one pizza of radius $R$ to match two of radius $r$: $\pi R^2 = 2 \times \pi r^2$. Divide both sides by π: $R^2 = 2r^2$. Take the square root of both sides: $R = \sqrt{2} \times r \approx 1.41 \times r$.

So one pizza about 1.41 times as wide matches two. Two 12-inch pizzas match one 17-inch. An <b>18-inch</b> pizza (254.5 sq in) beats two 12-inch pizzas (226.2 sq in).

**Changes:** `~ pizzas: one 18-inch and two 12-inch` · `+ panel`

**Metrics:** one = 254.5 sq in · two = 226.2 sq in · extra = +28.3 sq in

### Step 6 · Twice as wide · insight

**Title:** Twice as wide, four times the pizza

**Scene:** Scale 12 units per inch. Left: a 16-inch pizza at (210, 210), r 96, labelled "16 inches: 201.1 sq in". Right: four 8-inch pizzas in a 2 × 2 block (centres (510, 150), (630, 150), (510, 270), (630, 270), r 48), labelled "4 × 50.3 = 201.1 sq in".

**Body:**

A 16-inch pizza is twice as wide as an 8-inch one. Its area is $\pi \times 8^2 \approx 201.1$ square inches: <b>four times</b> the 8-inch pizza's 50.3.

Doubling the radius multiplies the area by $2 \times 2 = 4$, because the radius is squared.

**Callout (tip):** To compare deals, divide each price by its area. The one with fewer rupees (or dollars) per square inch gives more pizza for your money.

**Changes:** `~ one 16-inch pizza` · `~ four 8-inch pizzas`

**Metrics:** one = 201.1 sq in · two = — · extra = ×4

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The step 3 scene at scale 12, with the areas "113.1" and "100.5 sq in".

**Body:**

- Pizza size is the diameter; the amount you eat is the area, $\pi r^2$.
- One 12-inch (113.1 sq in) beats two 8-inch (100.5 sq in).
- One pizza matches two when it is $\sqrt{2} \approx 1.41$ times as wide.
- Twice as wide means four times the pizza.
- Maths used: area of a circle; squares and roots.

**Callout (insight):** The same rule works for anything round: a wider pipe carries far more water, and a wider plate holds far more food.

**Changes:** `+ summary`

**Metrics:** one = 113.1 sq in · two = 100.5 sq in · extra = +12.6 sq in

## Visuals needed

- A pizza built from two `pie`s (crust and 8 slices) and `counter` pepperoni.
