---
id: hydraulic-car-lift
module: cases
category: transport
uses: [pascals-law, pressure]
title: Lifting a car with one hand
summary: A mechanic raises a car by pumping a small handle. Find out how a 100 N push holds up a 10,000 N car, and what the catch is.
level: intermediate
minutes: 6
requires: []
---

# Lifting a car with one hand

## Why this matters

Every garage has a jack that lets one person lift a car. It looks like getting something for nothing. Pressure and Pascal’s law show how it works, and the energy check shows the catch: you push a long way for a small lift.

## Metrics (HUD)

| key  | label        | meaning                                 |
| ---- | ------------ | --------------------------------------- |
| F1   | Your push    | the force on the small piston           |
| P    | Oil pressure | the extra pressure in the oil           |
| F2   | Lift force   | the force the big piston pushes up with |
| rise | Car rises    | how far the car has gone up             |

## Storyboard

Model for the whole case: a jack with a small piston of radius 2 cm and a big piston of radius 20 cm, joined by a pipe full of oil; a small car of about 1020 kg (weight 10,000 N); ignore friction in the seals and the weight of the pistons. The jack is drawn as in the pascals-law lesson but mirrored: the big cylinder on the left (centre x 160), the small pump cylinder on the right (x 300–320), open `polygon` walls, blue oil `rect`s, piston `rect`s, a rod and platform, and a car (`rect` body, `polygon` cabin, two `circle` wheels). Ids are stable, so the car slides up in step 4. 3 scene units per cm of rise (the pistons are drawn wider than to scale).

### Step 1 · One hand, one car · problem

**Title:** How can one hand lift a car?

**Scene:** The jack with the car on the platform, “car: 10,000 N” above it. A push arrow on the small piston, “your push: ? N” (tone `unknown`). Under the pistons: “big piston / radius 20 cm”, “small piston / radius 2 cm”. Right: “One hand lifts a car?” and a `table` “car’s weight | 10,000 N”, “your push | ?”.

**Body:**

A small car of about 1020 kg weighs <b>10,000 N</b>. A mechanic lifts it with a hydraulic jack: two pistons joined by a pipe full of oil.

The small piston has a radius of 2 cm; the big one under the car has a radius of 20 cm. <b>How hard must the mechanic push</b> on the small piston to hold the car up?

**Changes:** `+ jack with a car on top` · `+ the two piston sizes` · `+ your push: ? N`

**Metrics:** F1 = ? · P = ? · F2 = 10,000 N · rise = 0 cm

### Step 2 · Your guess · predict

**Title:** How hard do you push?

**Scene:** As step 1.

**Body:**

The big piston’s radius is <b>10 times</b> the small one’s. Pressure you add to the oil reaches every part of it equally: that is Pascal’s law.

**Interaction:** `predict`

- Question: "How hard must you push to hold up the 10,000 N car?"
- "10,000 N: oil can’t make a force bigger" — hint: "Oil passes on pressure, not force. The same pressure on a bigger area gives a bigger force."
- "1000 N: ten times the radius, ten times the force" — hint: "The force depends on the area, and the area of a circle grows with the radius squared."
- "100 N" ✓
- "10 N" — hint: "That needs an area 1000 times bigger: a big piston of radius about 63 cm."

**After the reveal:** "<b>About 100 N</b>: the weight of a 10 kg bag of rice. Ten times the radius gives a hundred times the force. The next step shows why." The push label and the table fill in with 100 N; the question becomes “yes: one hand, 100 N”.

**Changes:** `~ (after you answer) your push: 100 N`

**Metrics:** F1 = ? · P = ? · F2 = 10,000 N · rise = 0 cm (after the reveal: F1 = 100 N)

### Step 3 · Work it out · derive

**Title:** Same pressure, 100 times the area

**Scene:** − the question and table. `panel` (right, title “Pressure in, pressure out”): “$A_1 = \pi \times 2^2 = 12.6\ \text{cm}^2$”, “$P = 100 \div 0.00126 \approx 80{,}000$ Pa”, “$A_2 = \pi \times 20^2 = 1257\ \text{cm}^2$”, “$F_2 = 80{,}000 \times 0.1257 \approx 10{,}000$ N”, “area × 100, so force × 100”.

**Body:**

Your 100 N on the small piston’s 12.6 cm² makes a pressure $P = F \div A$ of about <b>80,000 Pa</b> (80 kPa) in the oil.

By Pascal’s law the same 80 kPa pushes on the big piston. Its area is $\pi \times 20^2 = 1257$ cm², 100 times bigger, so it pushes up with 100 times the force: <b>10,000 N</b>.

**Callout (insight):** 80 kPa is less than the air pressure in a car tyre (about 220 kPa, a typical figure). The jack doesn’t need a huge pressure, only a big area for it to push on.

**Changes:** `− the question` · `+ the working`

**Metrics:** F1 = 100 N · P = 80 kPa · F2 = 10,000 N · rise = 0 cm

### Step 4 · Pump it up · explore

**Title:** How far do you push?

**Scene:** The jack; the car rises 3 scene units per cm. `panel` (right, title “Pump the handle”): “pumps: n”, “hand: $n \times 5$ cm = … m”, “car: $n \times 0.5$ mm = … cm”, “work in: $100 \times$ … = … J”, “work out: $10{,}000 \times$ … = … J”.

**Body:**

The jack is pumped: each push moves the small piston down <b>5 cm</b>, and a valve lets it refill with oil from a tank as it comes back up. Drag the number of pumps.

The oil pushed out of the small cylinder is spread over an area 100 times bigger, so the car rises only <b>0.5 mm</b> each pump. To raise it 10 cm takes 200 pumps: 10 m of pushing.

**Callout (warn):** A jack multiplies force, not energy. Work = force × distance: 100 N × 10 m = 1000 J in, 10,000 N × 0.1 m = 1000 J out. A hundred times the force means a hundred times less distance.

**Interaction:** `slider` pumps, 0 to 200, step 20, start 100. The car, the panel and the “Car rises” metric update: hand $= 0.05n$ m, car $= 0.05n$ cm, work $= 5n$ J in and out (100 pumps: 5 m, 5 cm, 500 J).

**Changes:** `− the working` · `+ pump slider` · `~ the car rises`

**Metrics:** F1 = 100 N · P = 80 kPa · F2 = 10,000 N · rise = live

### Step 5 · Hands off · insight

**Title:** Why the car stays up

**Scene:** The car 10 cm up, “your push: 0 N” (tone `muted`). A red `circle` where the pump cylinder meets the pipe, “one-way valve”. `panel` (title “Holding”): “valve shut: oil trapped”, “pressure stays 80 kPa”, “big piston: 10,000 N up”.

**Body:**

Between pumps the mechanic lets go, yet the car doesn’t sink. A <b>one-way valve</b> lets oil into the big cylinder but not back out.

With the valve shut, the trapped oil stays at 80 kPa and keeps pushing up on the big piston with 10,000 N. To lower the car, the mechanic opens a release valve and the oil flows back to the tank.

**Callout (tip):** Seals can leak, so a jack is for lifting, not for holding. Never work under a car held up only by a jack: put strong stands under it first.

**Changes:** `− slider` · `+ the one-way valve` · `~ car held 10 cm up`

**Metrics:** F1 = 0 N · P = 80 kPa · F2 = 10,000 N · rise = 10 cm

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The jack with the car 10 cm up and a `panel` “Rules”: “$P = F \div A$: 80 kPa”, “same pressure everywhere”, “area × 100: force × 100”, “distance ÷ 100: same energy”.

**Body:**

- Pressure = force ÷ area: 100 N on 12.6 cm² is about 80 kPa.
- Pascal’s law: that pressure reaches the big piston unchanged.
- Radius × 10 means area × 100, so 100 N holds up 10,000 N.
- The catch: the small piston moves 100 times further than the car rises.
- Physics used: Pascal’s law; pressure.

**Callout (insight):** Car brakes, dentist’s chairs, diggers and aeroplane flaps all use the same trick: a small push on a small piston, a big force on a big one.

**Changes:** `− valve` · `+ recap card`

**Metrics:** F1 = 100 N · P = 80 kPa · F2 = 10,000 N · rise = 10 cm

## Visuals needed

- The jack from math-2d `polygon`, `rect`, `segment` and `circle`, as in the pascals-law lesson (mirrored).

## Numbers (checked with python3)

- $A_1 = \pi \times 2^2 = 12.57$ cm², $A_2 = \pi \times 20^2 = 1256.6$ cm², ratio 100.
- $P = 100 / 0.0012566 = 79{,}577$ Pa ≈ 80 kPa; $79{,}577 \times 0.12566 = 10{,}000$ N.
- 10,000 N ÷ 9.8 = 1020 kg; 100 N is the weight of about 10 kg.
- Ratio 1000 needs radius $2\sqrt{1000} = 63$ cm.
- 200 pumps × 5 cm = 10 m; car 10 m ÷ 100 = 10 cm; 100 × 10 = 10,000 × 0.1 = 1000 J.
