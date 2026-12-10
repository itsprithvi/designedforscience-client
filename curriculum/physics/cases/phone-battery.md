---
id: phone-battery
module: cases
category: tech
uses: [electrical-power, current, voltage]
title: What 5000 mAh really means
summary: Phone boxes boast about milliamp-hours. Find out what that number counts, how much energy is really in the battery, and the fastest a 20 W charger could ever fill it.
level: beginner
minutes: 6
requires: []
---

# What 5000 mAh really means

## Why this matters

Every phone advert quotes the battery in mAh, and every charger in watts. The two numbers don't measure the same thing. Three ideas from the course turn them into energy and time: current is charge per second, voltage is energy per coulomb, and power is energy per second.

## Metrics (HUD)

| key | label           | meaning                                          |
| --- | --------------- | ------------------------------------------------ |
| Q   | Charge          | charge the full battery can deliver, in coulombs |
| E   | Energy          | energy stored in the full battery                |
| P   | Charger         | power of the charger                             |
| t   | Shortest charge | least possible time to fill the battery          |

Checked with python3: 5000 mAh $= 5$ A × 1 h $= 5 \times 3600 = 18\,000$ C (also 500 mA × 10 h and 250 mA × 20 h). $E = 3.85 \times 18\,000 = 69\,300$ J $= 19.25$ Wh ($3.85 \text{ V} \times 5 \text{ Ah}$; $69\,300 \div 3600 = 19.25$). Battery B: $7.7 \times 4 = 30.8$ Wh. 20 W: $69\,300 \div 20 = 3465$ s $= 57.75$ min (at least 58 min); $I = 20 \div 3.85 = 5.19$ A, $5 \div 5.19 = 0.9625$ h. At 85% reaching the battery: $57.75 \div 0.85 = 67.9$ min. Slider (W → time, current at 3.85 V): 5 → 231 min = 3 h 51 min, 1.3 A; 10 → 1 h 56 min, 2.6 A; 18 → 1 h 4 min, 4.7 A; 20 → 58 min, 5.2 A; 25 → 46 min, 6.5 A; 33 → 35 min, 8.6 A; 45 → 26 min, 11.7 A. About 1 W average use: $19.25 \div 1 = 19.25$ h.

## Storyboard

Model for the whole case: the battery's voltage is taken as its typical middle value, 3.85 V, all the time; for the shortest time, all the charger's power goes into the battery. Left part of the stage throughout: a phone (body and screen `rect`s) with a full battery icon on its screen (shell, cap and green fill `rect`s), joined by a cable (open `polygon`) to a charger (`rect` with "20 W" inside), and "battery: 5000 mAh, 3.85 V" under the phone. The right part (x 430–770) holds the working.

### Step 1 · A phone battery · problem

**Title:** What do the numbers on a phone battery mean?

**Scene:** The phone and charger. Right: a `panel` "What we know": "battery: 5000 mAh", "battery voltage: 3.85 V", "charger: 20 W", "energy stored: ?" (highlighted), "shortest charge: ?".

**Body:**

A phone’s box says its battery is <b>5000 mAh</b> and 3.85 V. Its charger says 20 W.

What does 5000 mAh count? How much energy is in the battery, and what is the shortest time the charger could fill it in?

**Changes:** `+ a phone and its charger` · `+ what we know`

**Metrics:** Q = ? · E = ? · P = 20 W · t = ?

### Step 2 · Which holds more? · predict

**Title:** Bigger number, more energy?

**Scene:** − what we know. Right: two battery icons, "A: 5000 mAh, 3.85 V" ("a phone battery", muted) and "B: 4000 mAh, 7.7 V" ("a two-cell tablet battery", muted). Under them "Which stores more energy?" (tone `unknown`); after the reveal "A: $3.85 \times 5 = 19.25$ Wh" and "B: $7.7 \times 4 = 30.8$ Wh" (tone `result`).

**Body:**

Here are two batteries. A has the bigger mAh number; B has the bigger voltage.

**Interaction:** `predict`

- Question: "Which battery stores more energy?"
- "A: 5000 mAh is more than 4000 mAh" — hint: "mAh counts charge, not energy. Each coulomb from B carries twice the energy, because B has twice the voltage."
- "They are about the same: mAh tells you the size" — hint: "mAh says how much charge can flow, and voltage says how much energy each coulomb carries. You need both."
- "You can’t tell without the charger" — hint: "The charger only sets how fast the battery fills. What it holds depends on its charge and its voltage."
- "B" ✓

**After the reveal:** "<b>B</b>, by a lot: about 31 Wh against about 19 Wh. Voltage is the energy each coulomb carries, so the energy depends on the charge and the voltage together. The next two steps show how."

**Changes:** `− what we know` · `+ two batteries` · `~ (after you answer) their energy`

**Metrics:** Q = ? · E = ? · P = 20 W · t = ?

### Step 3 · mAh is charge · derive

**Title:** Milliamp-hours count charge

**Scene:** − the two batteries. Right: a `panel` "Charge in the battery": "5000 mAh = 5000 mA for 1 h", "= 5 A for 3600 s", "$Q = I \times t = 5 \times 3600$", "$Q = 18\,000$ C" (highlighted). Under it "the same charge:" (muted) and "500 mA for 10 h, or 250 mA for 20 h".

**Body:**

<b>mAh</b> means milliamp-hours: current × time. 5000 mAh is the charge that flows if 5000 mA (5 A) runs for 1 hour, or 500 mA for 10 hours.

From the current lesson, $Q = I \times t$: $Q = 5 \text{ A} \times 3600 \text{ s} =$ <b>18,000 C</b>. Amps × seconds gives coulombs, so one amp-hour is 3600 C.

**Callout (concept):** “Milli” means a thousandth: 1 mA = 0.001 A, so 5000 mA = 5 A.

**Changes:** `− the two batteries` · `+ the charge worked out`

**Metrics:** Q = 18,000 C · E = ? · P = 20 W · t = ?

### Step 4 · Energy = V × Q · derive

**Title:** Voltage turns charge into energy

**Scene:** Right: a `panel` "Energy in the battery": "$E = V \times Q$", "$= 3.85 \text{ V} \times 18\,000 \text{ C}$", "$= 69\,300$ J" (highlighted), "$69\,300 \div 3600 = 19.25$ Wh". Under it "or, in one go:" (muted) and "$3.85 \text{ V} \times 5 \text{ Ah} = 19.25$ Wh".

**Body:**

Voltage is energy for each coulomb: 3.85 V means each coulomb carries 3.85 J. So $E = V \times Q = 3.85 \times 18\,000 =$ <b>69,300 J</b>.

Phone makers write this in watt-hours (Wh): $3.85 \text{ V} \times 5 \text{ Ah} = 19.25$ Wh, which is $69\,300 \div 3600$. Battery B holds $7.7 \times 4 = 30.8$ Wh.

**Callout (insight):** A battery’s voltage is a little higher when it is full and lower when it is nearly empty. 3.85 V is a typical middle value.

**Changes:** `~ the working: energy instead of charge`

**Metrics:** Q = 18,000 C · E = 19.25 Wh · P = 20 W · t = ?

### Step 5 · Pick a charger · explore

**Title:** More watts, less time

**Scene:** − the working. The charger shows the chosen power. Right: "charger: 20 W", "shortest time: 58 min" (`result`) with a bar whose length is the time (231 min fills 300 units), "$t = 19.25 \text{ Wh} \div 20 \text{ W}$", then "current into the battery:" (muted) and "$I = 20 \div 3.85 \approx 5.2$ A".

**Body:**

Drag the slider to pick a charger. Power is energy per second, so the shortest time is energy ÷ power: $t = E \div P$.

An old 5 W charger needs almost 4 hours. Double the power and the time halves.

**Interaction:** `slider` charger power snapping to 5, 10, 18, 20, 25, 33, 45 W, start 20. The charger label, the time, its bar, the current and the metrics update (values in the checked numbers above).

**Changes:** `− the working` · `+ charger you choose` · `+ the shortest time`

**Metrics:** Q = 18,000 C · E = 19.25 Wh · P = live · t = live

### Step 6 · At least 58 minutes · derive

**Title:** Why it takes longer in practice

**Scene:** − slider; the charger is 20 W again. Right: a `panel` "With the 20 W charger": "$t = E \div P = 69\,300 \div 20$", "$t \approx 3465$ s $\approx 58$ min" (highlighted), "check: $I = 20 \div 3.85 \approx 5.2$ A", "$t = 5 \text{ Ah} \div 5.2 \text{ A} \approx 0.96$ h". Under it "if 85% reaches the battery: 68 min" (muted).

**Body:**

With the 20 W charger: $t = E \div P = 69\,300 \text{ J} \div 20 \text{ W} \approx 3465$ s, about <b>58 minutes</b>. Check with current: $I = P \div V = 20 \div 3.85 \approx 5.2$ A, and $5 \text{ Ah} \div 5.2 \text{ A} \approx 0.96$ h, the same.

Real phones take longer. Some energy heats the charger, the cable and the battery, and near full the phone slows the charging to protect the battery.

**Callout (warn):** 58 minutes is the least it could ever take, not the real time. If only about 85% of the energy reaches the battery (a typical figure), the minimum is already 68 minutes, before any slowing near full.

**Changes:** `− slider` · `+ the time worked out two ways`

**Metrics:** Q = 18,000 C · E = 19.25 Wh · P = 20 W · t = ≥ 58 min

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The phone and 20 W charger. Right: a `panel` "Reading a battery": "charge: $Q = I \times t$ (mAh)", "energy: $E = V \times Q$ (Wh)", "shortest charge: $t = E \div P$".

**Body:**

- mAh counts charge: 5000 mAh = 5 A for 1 hour = 18,000 C.
- Energy = voltage × charge: $3.85 \times 18\,000 = 69\,300$ J = 19.25 Wh.
- Compare batteries by Wh, not mAh: the voltage matters too.
- Shortest charge = energy ÷ charger power: 19.25 Wh ÷ 20 W ≈ 58 min, and longer in practice.
- Physics used: electrical power; current; voltage.

**Callout (insight):** If the phone uses about 1 W on average (a typical mix of screen time and standby), 19.25 Wh lasts about 19 hours.

**Changes:** `− the working` · `+ the rules`

**Metrics:** Q = 18,000 C · E = 19.25 Wh · P = 20 W · t = ≥ 58 min

## Visuals needed

- Phone: body and screen `rect`s; battery icon: shell, cap and fill `rect`s; cable: open `polygon`; charger: `rect` with its power as `text`.
- Time bar: a `rect` on a fixed scale.
