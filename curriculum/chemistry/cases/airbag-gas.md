---
id: airbag-gas
module: cases
category: tech
uses: [molar-gas-volume, reacting-masses]
title: How an airbag fills in 30 milliseconds
summary: A few grams of solid become a bag full of gas faster than you can blink. Count the moles and see how much nitrogen one reaction makes.
level: intermediate
minutes: 6
requires: []
---

# How an airbag fills in 30 milliseconds

## Why this matters

An airbag holds no gas until the crash: a reaction makes it, in milliseconds, from a solid. Reacting masses and the molar gas volume tell you how much gas a given mass of solid can make, and how much solid fills a bag. This case explains the chemistry only; sodium azide is highly toxic and is sealed inside the unit at the factory.

## Metrics (HUD)

| key | label        | meaning                    |
| --- | ------------ | -------------------------- |
| m   | Sodium azide | mass of $\ce{NaN3}$        |
| n2  | Nitrogen     | moles of $\ce{N2}$ made    |
| V   | Gas volume   | volume of $\ce{N2}$ at RTP |

## Storyboard

Numbers (checked with python3): $M(\ce{NaN3}) = 23.0 + 3 \times 14.0 = 65.0$ g/mol. $\ce{2NaN3 -> 2Na + 3N2}$ (Na 2 = 2, N 6 = 6). 65 g (a round example amount) $= 1.00$ mol → 1.50 mol $\ce{N2}$ → $\times 24 = 36$ dm³ at RTP. A driver's bag holds about 60 dm³ (a typical figure): $60 \div 24 = 2.5$ mol $\ce{N2}$, $\times \tfrac{2}{3} = 1.67$ mol $\ce{NaN3}$, $\times 65.0 = 108$ g. Wrong ratios: 1 : 1 gives $2.5 \times 65 = 163$ g; 3 : 2 upside down gives $3.75 \times 65 = 244$ g. Slider 0–130 g: 130 g gives 72 dm³. Fill time about 30 ms and blink 100–400 ms are typical figures. The bag is drawn as a circle whose area is in proportion to the gas volume.

### Step 1 · A crash · problem

**Title:** Where does an airbag’s gas come from?

**Scene:** A steering wheel (`circle`, `rect` hub, `segment` column), "steering wheel, bag folded inside". Right: `panel` "What we know": "sodium azide, $\ce{NaN3}$: 65 g", "molar mass: 65.0 g/mol", "fills in about 30 ms", "nitrogen made: ? dm³" (highlighted).

**Body:**

In a crash, a sensor in the car fires a small electric igniter in the steering wheel. About 30 milliseconds later (a typical figure) a nylon bag is full of gas, before your head reaches the wheel.

There is no gas cylinder. The gas is made by a chemical reaction from a solid. In many airbags that solid was <b>sodium azide</b>, $\ce{NaN3}$. <b>How much gas can 65 g of it make?</b>

**Callout (concept):** A millisecond is a thousandth of a second. A blink takes about 100 to 400 milliseconds, so the bag fills several times faster than you can blink.

**Changes:** `+ a steering wheel` · `+ what we know and what we want`

**Metrics:** m = 65 g · n2 = ? · V = ?

### Step 2 · Your guess · predict

**Title:** How much gas from 65 g of solid?

**Scene:** − the wheel. A small grey block "65 g of $\ce{NaN3}$" → a dashed bag outline with "? dm³" and "how much nitrogen?" (tone `unknown`); "a solid the size" / "of a few sugar cubes" (muted). After the reveal the bag fills (blue, 36 dm³ to scale), "36 dm³", "nitrogen gas at RTP".

**Body:**

Heated by the igniter, sodium azide breaks apart in a flash into sodium and <b>nitrogen gas</b>, $\ce{N2}$, the same gas that makes up most of the air.

65 g of sodium azide is a lump about the size of a few sugar cubes. Roughly how much nitrogen does it make, at room temperature and pressure?

**Interaction:** `predict` "65 g of sodium azide makes about…"

- "a few cm³: about the size of the lump" — hint: "In a gas the molecules are far apart. One mole of any gas fills 24 dm³ at room temperature, thousands of times the space of a solid."
- "24 dm³: one mole of solid, one mole of gas" — hint: "Close, but count the molecules in the equation. Two units of azide make three molecules of nitrogen."
- "about 36 dm³" ✓
- "65 dm³: a litre for every gram" — hint: "Grams don’t turn into litres directly. Go through moles: mass to moles, the ratio, then moles to volume."

**After the reveal:** "<b>About 36 dm³</b>, a big bag full. A gas is mostly empty space: every mole of it fills 24 dm³ at room temperature and pressure, whatever the gas."

**Changes:** `− the wheel` · `+ the solid` · `+ a bag of unknown size` · `~ (after you answer) the bag fills`

**Metrics:** m = 65 g · n2 = ? · V = ? (after the reveal: 1.50 mol, 36 dm³)

### Step 3 · Two give three · derive

**Title:** Two units of azide make three nitrogen molecules

**Scene:** − solid and bag. Top: "$\ce{2NaN3 -> 2Na + 3N2}$". Row: two grey `counter`s "2 $\ce{NaN3}$" → two orange "2 Na" + three nitrogen `molecule`s "3 $\ce{N2}$"; "2 units → 3 $\ce{N2}$" (green). `panel` "Sodium azide to nitrogen": "$M(\ce{NaN3}) = 23.0 + 3 \times 14.0 = 65.0$ g/mol", "$65 \div 65.0 = 1.00$ mol of $\ce{NaN3}$", "ratio 2 : 3, so $1.00 \times \tfrac{3}{2} = 1.50$ mol of $\ce{N2}$", "$1.50 \times 24 = 36$ dm³ at RTP" (highlighted).

**Body:**

The equation is $\ce{2NaN3 -> 2Na + 3N2}$. Check it: 2 sodium atoms on each side, and $2 \times 3 = 6$ nitrogen atoms on the left, $3 \times 2 = 6$ on the right.

Mass to moles: $65 \div 65.0 = 1.00$ mol of $\ce{NaN3}$. The ratio is 2 : 3, so $1.00 \times \tfrac{3}{2} = 1.50$ mol of $\ce{N2}$. Moles to volume: $1.50 \times 24 = 36$ dm³ at RTP.

**Callout (warn):** The trap is the mole ratio. One mole of azide does not give one mole of gas: each $\ce{N3}$ group holds three nitrogen atoms, enough for one and a half $\ce{N2}$ molecules. Using 1 : 1 gives 24 dm³, a third too little.

**Changes:** `− the solid and the bag` · `+ the equation in units` · `+ the working`

**Metrics:** m = 65 g · n2 = 1.50 mol · V = 36 dm³

### Step 4 · Fill the bag · explore

**Title:** More azide, more gas

**Scene:** − units and working. The wheel with the bag (area in proportion to volume) for the chosen mass; a dashed green circle for a 60 dm³ bag, "dashed: a driver’s bag, about 60 dm³". `panel` "Sodium azide to nitrogen": "mass: 65 g", "$65 \div 65.0 = 1.00$ mol $\ce{NaN3}$", "$\times \tfrac{3}{2} = 1.50$ mol $\ce{N2}$", "$\times 24 = 36$ dm³ at RTP".

**Body:**

Drag the slider to change the mass of sodium azide, from 0 to 130 g. Watch the bag grow. The dashed circle is a typical driver’s bag, about 60 dm³.

The gas grows in step with the mass: double the azide, double the nitrogen. Too little azide and the bag stays soft.

**Interaction:** `slider` Sodium azide (g), 0–130, step 5, start 65. The bag, the panel and the metrics update: $V = m \div 65.0 \times \tfrac{3}{2} \times 24$.

**Changes:** `− the units and the working` · `+ the bag, for a mass you choose` · `+ a full-size bag (dashed)`

**Metrics:** m = live · n2 = live · V = live

### Step 5 · A full-size bag · technique

**Title:** How much azide fills a 60 dm³ bag?

**Scene:** − slider. The wheel with an empty bag and the dashed 60 dm³ outline, "a driver’s bag: about 60 dm³". `panel` "Work backwards": "$60 \div 24 = ?$ mol $\ce{N2}$", "mol $\ce{NaN3}$ = ?", "mass = ? g". After the answer: the bag fills to the dashed line; panel "$60 \div 24 = 2.5$ mol $\ce{N2}$", "$2.5 \times \tfrac{2}{3} = 1.67$ mol $\ce{NaN3}$", "$1.67 \times 65.0 = 108$ g" (highlighted).

**Body:**

Now run the steps backwards. A driver’s bag holds about 60 dm³ (a typical size). How much sodium azide is needed to fill it at room temperature and pressure?

Volume to moles of $\ce{N2}$, then the ratio, then moles to mass.

**Interaction:** `input` "Sodium azide needed: … g". Answer 108, tolerance 2. Hint for 163: "That uses a 1 : 1 ratio. Three $\ce{N2}$ come from only two units of azide, so multiply 2.5 mol by $\tfrac{2}{3}$." Hint for 244: "The ratio is upside down. Fewer azide units than $\ce{N2}$ molecules are needed: multiply by $\tfrac{2}{3}$, not $\tfrac{3}{2}$." Hint for 2.5 or 1.67: "Those are moles. Multiply moles of $\ce{NaN3}$ by 65.0 g/mol to get grams." Any other: "Start with $60 \div 24$ mol of $\ce{N2}$, multiply by $\tfrac{2}{3}$, then by 65.0 g/mol."

**After the answer:** "<b>About 108 g.</b> $60 \div 24 = 2.5$ mol of $\ce{N2}$. Two azide units give three $\ce{N2}$, so $2.5 \times \tfrac{2}{3} = 1.67$ mol of $\ce{NaN3}$, and $1.67 \times 65.0 = 108$ g."

**Changes:** `− the slider` · `+ an empty bag to fill` · `+ working backwards` · `~ (after you answer) the bag fills`

**Metrics:** m = ? · n2 = 2.5 mol · V = 60 dm³ (after the answer: m = 108 g)

### Step 6 · What is left · insight

**Title:** What happens to the sodium?

**Scene:** − the working. The full bag, "nitrogen fills the bag". `panel` "Where everything goes": "nitrogen: fills the bag, harmless", "sodium: locked into glass", "sodium azide: toxic, sealed in", "newer bags: other gas makers".

**Body:**

The reaction also makes sodium metal, which reacts with the moisture in your breath and skin. So the gas unit holds other chemicals that lock the sodium away in a <b>harmless glassy solid</b>, in the same instant.

Sodium azide itself is <b>highly toxic</b>, so it is sealed inside the unit at the factory. Most newer airbags use other, less toxic solids that also turn into nitrogen-rich gas, but the mole counting is the same.

**Callout (insight):** The bag has small vent holes. As you press into it, gas escapes, so it catches you softly instead of bouncing you back.

**Changes:** `− the working` · `+ what happens to each product`

**Metrics:** m = 108 g · n2 = 2.5 mol · V = 60 dm³

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The wheel with a 36 dm³ bag, "65 g of azide: 36 dm³". `panel` "Rules": "$\ce{2NaN3 -> 2Na + 3N2}$", "2 units of azide give 3 $\ce{N2}$", "65 g = 1.00 mol → 1.50 mol $\ce{N2}$", "1.50 × 24 = 36 dm³ at RTP", "60 dm³ bag: about 108 g".

**Body:**

- An airbag’s gas is made in milliseconds by a reaction, not stored in a cylinder.
- $\ce{2NaN3 -> 2Na + 3N2}$: two units of sodium azide give three molecules of nitrogen.
- 65 g is 1.00 mol, which gives 1.50 mol of $\ce{N2}$: 36 dm³ at RTP.
- A 60 dm³ bag needs about 108 g. Watch the 2 : 3 ratio.
- Chemistry used: molar gas volume; reacting masses.

**Callout (insight):** A solid turns into a gas that fills thousands of times its own volume. That huge change is what makes the bag so fast.

**Changes:** `− what happens to each product` · `+ the rules`

**Metrics:** m = 65 g · n2 = 1.50 mol · V = 36 dm³

## Visuals needed

- Steering wheel: `circle`, `rect`, `segment`; bag: filled `circle` (radius ∝ √volume, same id); units: `counter`s and the kit's nitrogen `molecule`.
