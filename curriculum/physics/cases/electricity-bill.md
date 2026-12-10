---
id: electricity-bill
module: cases
category: home
uses: [electrical-power, power]
title: What your electricity bill is counting
summary: Your bill charges for “units”. Find out what a unit is, why a 1.5 kW air conditioner can add ₹2,520 to a month’s bill, and what an LED bulb saves.
level: beginner
minutes: 6
requires: []
---

# What your electricity bill is counting

## Why this matters

Every home gets an electricity bill, and it counts “units”. Knowing that a unit is a kilowatt-hour, and that units = power × hours, tells you which appliances really cost money and what a cheaper bulb saves.

## Metrics (HUD)

| key   | label         | meaning                        |
| ----- | ------------- | ------------------------------ |
| P     | Power         | the appliance’s power rating   |
| h     | Running time  | how long it runs each day      |
| units | Units a month | energy used in 30 days, in kWh |
| cost  | Cost a month  | units × ₹7 (a typical rate)    |

## Storyboard

Model for the whole case: one rate of ₹7 a unit (typical; real bills often have slabs and a fixed charge), months of 30 days, appliances running at their full rated power. The air conditioner is a `rect` with `segment` vents and blue arrows of cold air; the bill is a `panel`; a bulb is a filled glow `circle`, an outline `circle` and a `rect` cap; monthly units are horizontal `rect` bars, 37 scene units per kWh.

### Step 1 · The summer bill · problem

**Title:** Why did the bill jump?

**Scene:** Left: the AC, “air conditioner: 1.5 kW”, cold-air arrows, “runs 8 hours a night”. Right: `panel` “Electricity bill”: “AC this month: ? units”, “rate: ₹7 a unit (typical)”, “AC adds: ₹ ?”. Bottom: “What is a “unit”, and how many?” (tone `unknown`).

**Body:**

In summer, Ravi’s family runs a <b>1.5 kW</b> air conditioner for 8 hours every night. The next bill is much bigger than usual.

The bill doesn’t charge for watts or hours. It charges for <b>units</b>. What is a unit, and how many did the AC use in 30 days?

**Changes:** `+ air conditioner, 1.5 kW` · `+ the bill: ? units`

**Metrics:** P = 1.5 kW · h = 8 h a night · units = ? · cost = ?

### Step 2 · One unit · insight

**Title:** A unit is a kilowatt-hour

**Scene:** − the AC and bill. “1 unit = 1 kWh” at the top. Left: `panel` “One unit”: “1 kW for 1 hour”, “$= 1000$ J/s $\times 3600$ s”, “$= 3{,}600{,}000$ J”. Right: `table` “appliance | one unit takes”: 10 W LED 100 hours; 1 kW iron 1 hour; 1.5 kW AC 40 minutes. Bottom: “units = power in kW × hours”.

**Body:**

Power is energy per second: 1 W is 1 joule every second. A joule is tiny, so electricity meters count a bigger amount of energy: the <b>kilowatt-hour</b> (kWh), which bills call a <b>unit</b>.

One unit is the energy used by 1 kW running for 1 hour: $1000 \times 3600 = 3{,}600{,}000$ J. A small LED takes 100 hours to use one unit; the AC takes only 40 minutes.

**Changes:** `− the AC and bill` · `+ what one unit is` · `+ table: time to use one unit`

**Metrics:** P = 1.5 kW · h = 8 h a night · units = ? · cost = ?

### Step 3 · Your guess · predict

**Title:** How many units in a month?

**Scene:** As step 1.

**Body:**

The AC uses 1.5 kW. It runs 8 hours a night, every night, for 30 nights.

**Interaction:** `predict`

- Question: "How many units does the AC use in the month?"
- "12 units" — hint: "That is one night: 1.5 kW × 8 h. The bill covers 30 nights."
- "360 units" ✓
- "360,000 units" — hint: "That uses watts: 1500 × 8 × 30. A unit is a kilowatt-hour, so use 1.5 kW."
- "45 units" — hint: "1.5 × 30 leaves out the hours. Each night it runs for 8 hours, not 1."

**After the reveal:** "<b>360 units</b>: 12 a night for 30 nights. At a typical ₹7 a unit, the AC adds <b>₹2,520</b> to the bill." The bill fills in: “AC this month: 360 units”, “AC adds: ₹2,520”; the bottom line becomes “12 units a night, for 30 nights”.

**Changes:** `− the unit table` · `+ the AC and bill again` · `~ (after you answer) the bill fills in`

**Metrics:** P = 1.5 kW · h = 8 h a night · units = ? · cost = ? (after the reveal: 360 kWh · ₹2,520)

### Step 4 · Work it out · derive

**Title:** Power × hours × days

**Scene:** − the AC. Left: `panel` “Energy = power × time”: “a night: $1.5 \times 8 = 12$ kWh”, “a month: $12 \times 30 = 360$ kWh”, “360 kWh = 360 units”, “cost: 360 × ₹7 = ₹2,520”. Right: the filled bill. Bottom: “kW: how fast. kWh: how much.”

**Body:**

Energy = power × time. In kilowatts and hours: $1.5\ \text{kW} \times 8\ \text{h} = 12$ kWh each night. Over 30 nights, $12 \times 30 = 360$ kWh, so <b>360 units</b>.

Each unit costs about ₹7 (a typical rate), so the AC adds 360 × ₹7 = <b>₹2,520</b>.

**Callout (warn):** Kilowatts and kilowatt-hours are different things. A 1.5 kW AC doesn’t use 1.5 units: it uses 1.5 units <b>every hour</b> it runs. Power (kW) is how fast energy is used; units (kWh) are how much.

**Changes:** `− the AC` · `+ the working` · `~ the bill`

**Metrics:** P = 1.5 kW · h = 8 h a night · units = 360 kWh · cost = ₹2,520

### Step 5 · Bulb or LED · explore

**Title:** Swap a bulb

**Scene:** Left: the bulb (bigger glow for the filament bulb) and its name. Right: `panel` “6 hours a day”: “power: 60 W = 0.06 kW”, “a day: $0.06 \times 6 = 0.36$ kWh”, “a month: $0.36 \times 30 = 10.8$ kWh”, “cost: 10.8 × ₹7 = ₹75.60” (LED: 0.01 kW, 0.06 kWh, 1.8 kWh, ₹12.60). Bottom: two bars “filament 10.8 kWh” and “LED 1.8 kWh”; the chosen one is solid, the other faint.

**Body:**

Smaller appliances add up the same way. Switch between an old <b>60 W filament bulb</b> and a <b>10 W LED</b> that gives about the same light, both on for 6 hours a day.

The filament bulb uses 10.8 units a month; the LED only 1.8. Most of the filament bulb’s energy comes out as heat, not light.

**Callout (tip):** Swapping six old bulbs for LEDs saves 6 × 9 = 54 units a month: about ₹378 at ₹7 a unit.

**Interaction:** `toggle` bulb: “60 W filament” (start) / “10 W LED”. The bulb, panel, bars and metrics update.

**Changes:** `− the AC and bill` · `+ a bulb and its working` · `+ bulb switch`

**Metrics:** P = 60 W / 10 W · h = 6 h a day · units = 10.8 kWh / 1.8 kWh · cost = ₹75.60 / ₹12.60

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The AC and the filled bill; “units = kW × hours” at the bottom.

**Body:**

- Power is energy per second: 1 W = 1 J/s.
- One unit on the bill is 1 kWh: 1 kW for 1 hour, 3.6 million joules.
- Units = power in kW × hours: the 1.5 kW AC, 8 hours a night for 30 nights, uses 360 units, about ₹2,520.
- A 10 W LED uses a sixth of a 60 W bulb’s energy: 1.8 units a month instead of 10.8.
- Physics used: electrical power; power.

**Callout (insight):** To cut a bill, look at power × hours. Appliances that heat or cool, such as ACs, geysers and irons, use far more units than lights, fans and chargers.

**Changes:** `− the bulb` · `+ the AC and its bill` · `+ the rule`

**Metrics:** P = 1.5 kW · h = 8 h a night · units = 360 kWh · cost = ₹2,520

## Visuals needed

- AC, bill, bulbs and bars from math-2d `rect`, `segment`, `circle` and `panel`.

## Numbers (checked with python3)

- 1 kWh = 1000 × 3600 = 3,600,000 J. One unit: 10 W × 100 h; 1 kW × 1 h; 1.5 kW × 40 min.
- AC: 1.5 × 8 = 12 kWh a night; × 30 = 360 kWh; × ₹7 = ₹2,520. Wrong answers: 12, 1500 × 8 × 30 = 360,000, 1.5 × 30 = 45.
- Bulbs, 6 h × 30 days: 0.06 × 180 = 10.8 kWh (₹75.60); 0.01 × 180 = 1.8 kWh (₹12.60); six bulbs save 6 × 9 = 54 units = ₹378.
