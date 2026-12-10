---
id: mass-and-weight
module: 02-forces
title: Mass and weight are not the same
summary: An astronaut is far lighter on the Moon, yet there is exactly as much of her. Find out what changes, what doesn't, and why your bathroom scale would be wrong there.
level: beginner
minutes: 9
requires: [newtons-second-law, free-fall]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Mass and weight are not the same

## Why this matters

People say "I weigh 50 kg", but on the Moon the same person could jump about six times higher, with no less of them there. Mass and weight are two different things, with different units. Getting them straight explains why the Moon feels "lighter", why a balance and a spring scale can disagree, and why everything falls at the same rate.

## Goals

1. Say what mass is, and why it is the same everywhere (ticks at step 2)
2. Find weight with $W = m \times g$ (ticks at step 3)
3. Work out a weight on the Moon (ticks at step 4)
4. Explain why a balance and a spring scale disagree on the Moon (ticks at step 6)
5. Use kilograms for mass and newtons for weight (ticks at step 7)

## Misconceptions this lesson fixes

- **Mass and weight are the same thing** → on the Moon her mass stays 60 kg while her weight drops from 588 N to 96 N (steps 4–5).
- **There is no gravity on the Moon** → the Moon pulls with 1.6 N on every kilogram; with no gravity she would float away (step 4).
- **Weight is measured in kilograms** → weight is a force, so it is in newtons; scales marked in kg only work where $g = 9.8$ m/s² (steps 6–7).
- **Heavy things fall faster** → twice the mass has twice the weight but is twice as hard to speed up, so both fall at 9.8 m/s² (step 3).

## Metrics (HUD)

| key | label  | meaning                                             |
| --- | ------ | --------------------------------------------------- |
| m   | Mass   | how much matter, in kg; the same everywhere         |
| g   | g      | the pull of gravity on each kg, in m/s² (or N/kg)   |
| W   | Weight | the pull of gravity on the whole object, in newtons |

Checked numbers (python3). Astronaut 60 kg: Earth $60 \times 9.8 = 588$ N, Moon $60 \times 1.6 = 96$ N, Mars $60 \times 3.7 = 222$ N; $96 \div 588 = 0.163$, about one sixth; $9.8 \div 1.6 = 6.1$, so a jump about six times higher. Push on a 60 kg cart: $60 \div 60 = 1$ m/s² on Earth and Moon. Falling balls: 1 kg weighs 9.8 N, 2 kg weighs 19.6 N; $9.8 \div 1 = 19.6 \div 2 = 9.8$ m/s². Rice 2 kg: Earth $2 \times 9.8 = 19.6$ N, Moon $2 \times 1.6 = 3.2$ N; a spring scale marked in kg reads $3.2 \div 9.8 = 0.33$ kg on the Moon. 50 kg person: $50 \times 9.8 = 490$ N. Arrow scale: 0.3 scene units per newton for the astronaut (588 N = 176 units, 222 N = 67, 96 N = 29), 5 per newton for the falling balls (9.8 N = 49 units). Spring stretch: 5 units per newton (19.6 N = 98 units, 3.2 N = 16).

## Storyboard

### Step 1 · Lighter on the Moon · problem

**Title:** Is she lighter on the Moon?

**Scene:** The stage is split by a dashed line (x 400). Left: a small blue Earth (`circle`) with `text` "Earth", a ground line (tone `teal`, y 260) and an astronaut (`counter`, style `person`, r 28) standing on it, "60 kg" under her. Right: a small grey Moon (`circle`) with "Moon", a grey ground line and the same astronaut, with "mass ?" and "weight ?" under her (tone `unknown`). At the top: `text` "What changes on the Moon?" (tone `unknown`).

**Body:**

An astronaut has a mass of 60 kg on Earth. She flies to the Moon, where she can jump about six times higher than at home.

Is there less of her on the Moon? What is her <b>mass</b> there, and what is her <b>weight</b>? To answer, you need to see that these are two different things.

**Changes:** `+ astronaut on Earth and on the Moon` · `+ the question`

**Metrics:** m = 60 kg · g = ? · W = ?

### Step 2 · Mass stays · insight

**Title:** Mass: how much stuff, how hard to speed up

**Scene:** The question goes. Each astronaut stands on a small wheeled board (`rect` + two `circle` wheels). On each, a push arrow (accent) 60 units long to the right, "60 N", and under each `text` "a = 1 m/s²". The Moon side's "mass ?" becomes "60 kg".

**Body:**

<b>Mass</b> is the amount of matter in something, measured in kilograms (kg). It is also the $m$ in $F = m \times a$: how hard the object is to speed up.

Give her the same 60 N push on smooth wheels, on Earth or on the Moon: $a = 60 \div 60 = 1$ m/s² both times. She is exactly as hard to get moving. Her mass goes wherever she goes: <b>60 kg everywhere</b>.

**Changes:** `− the question` · `+ a 60 N push on each` · `~ Moon: mass 60 kg`

**Metrics:** m = 60 kg · g = ? · W = ?

### Step 3 · Where W = mg comes from · derive

**Title:** Weight is gravity's pull: $W = m \times g$

**Scene:** The two places go. Two balls fall side by side (`counter`s, "1 kg" r 20 and "2 kg" r 26), with weight arrows straight down: 49 units "9.8 N" and 98 units "19.6 N" (5 units per newton). Under them: `text` "both fall at 9.8 m/s²". On the right, a `panel` titled "Why W = mg": "Falling: the only force is $W$", "Free fall: $a = g = 9.8\ \text{m/s}^2$", "$F = m \times a$ becomes $W = m \times g$", "1 kg: $1 \times 9.8 = 9.8$ N", "her: $60 \times 9.8 = 588$ N".

**Body:**

<b>Weight</b> is the pull of gravity on an object. It is a force, so it is measured in newtons (N).

In free fall, the only force on a stone is its weight, and every object falls with $a = g = 9.8$ m/s². Put that into $F = m \times a$: <b>$W = m \times g$</b>. A 1 kg mass weighs 9.8 N, and the astronaut weighs $60 \times 9.8 = 588$ N on Earth.

This is why heavy things don't fall faster. Twice the mass has twice the weight, but it is also twice as hard to speed up: $19.6 \div 2 = 9.8$ m/s², the same as $9.8 \div 1$.

**Callout (concept):** So $g$ has two meanings that are really one: the acceleration of a falling object, 9.8 m/s², and the pull on every kilogram, 9.8 N/kg. The units are the same: N/kg = (kg × m/s²) ÷ kg = m/s².

**Changes:** `− Earth and Moon` · `+ two falling balls with weight arrows` · `+ the derivation`

**Metrics:** m = 60 kg · g = 9.8 m/s² · W = 588 N

### Step 4 · On the Moon · predict

**Title:** Her mass and weight on the Moon

**Scene:** The balls go. Earth and Moon side by side again. On Earth, a weight arrow (tone `result`) from her centre straight down, 176 units, "588 N" (0.3 units per newton). On the Moon, `text` "g = 1.6 m/s²" under the Moon and "mass ?", "weight ?" under her. After the answer: "60 kg" and a weight arrow 29 units long, "96 N".

**Body:**

The Moon is much smaller than Earth, so it pulls less hard: on the Moon, $g = 1.6$ m/s². What are the astronaut's mass and weight there?

After the reveal:

Her mass is still <b>60 kg</b>: the same amount of her. Her weight is $W = 60 \times 1.6 = $ <b>96 N</b>, about one sixth of the 588 N she weighs on Earth.

The same legs push off with the same force, but the Moon pulls her back far less. That is why she can jump about six times higher.

**Callout (warn):** The Moon does have gravity, only weaker. It has no air, but air has nothing to do with gravity. With no gravity at all, she would float off at the first step.

**Changes:** `− falling balls` · `+ Earth and Moon with her weight arrow` · `~ (after you answer) + her weight on the Moon`

**Metrics:** m = 60 kg · g = 1.6 m/s² · W = ? (after the answer: 96 N)

**Interaction:** `predict`: "On the Moon, her mass and weight are…" Choices: (a) "mass 60 kg, weight 96 N" ✔ (b) "mass 10 kg, weight 96 N" (c) "mass 60 kg, weight 588 N" (d) "mass 0 kg, weight 0 N: there's no gravity on the Moon". Hint for (b): "None of her has gone anywhere. The same amount of matter means the same mass. Only the pull on it changes." Hint for (c): "Weight is the pull of gravity, and the Moon pulls less hard than Earth. Use W = m × g with g = 1.6 m/s²." Hint for (d): "The Moon does pull: that's why astronauts land back on it after every jump. And she is still all there, so her mass can't be 0."

### Step 5 · Planet hopping · explore

**Title:** Same mass, different weight

**Scene:** One astronaut in the middle-left, on the ground of the chosen place, with her weight arrow (0.3 units per newton) and its label. On the right, a `panel` titled with the place: "$g$ = 9.8 m/s²", "$W = 60 \times 9.8 = 588$ N", "mass: 60 kg". A `toggle` picks the place. In deep space: no ground, no arrow, she floats, and the panel reads "$g$ ≈ 0", "$W$ ≈ 0 N", "mass: 60 kg".

**Body:**

Take her on a trip. Her mass is 60 kg everywhere. Her weight depends on how hard the place she stands on pulls: <b>$W = m \times g$</b>, with a different $g$ in each place.

Far out in space, a long way from any planet or star, there is almost nothing to pull her. Her weight is almost 0, but her mass is still 60 kg.

**Callout (insight):** Floating in deep space, she is still hard to push: a 60 N push still gives her only 1 m/s². Weight can vanish; mass can't.

**Changes:** `− the side-by-side view` · `+ one astronaut` · `+ choice of place`

**Metrics:** m = 60 kg · g = 9.8 m/s² · W = 588 N (live: Moon 1.6 m/s², 96 N; Mars 3.7 m/s², 222 N; deep space ≈ 0 m/s², ≈ 0 N)

**Interaction:** `toggle`: "Earth" (starts here), "Moon", "Mars", "Deep space". The ground, the weight arrow, its label, the panel and the metrics update.

### Step 6 · Balance or spring? · explore

**Title:** A balance and a spring scale on the Moon

**Scene:** The astronaut goes. Left: a two-pan `balance` with a 2 kg bag of rice (one cube, tone `teal`, "rice 2 kg") on one pan and two 1 kg masses ("2 × 1 kg") on the other; level. Under it: `text` "balance: compares masses". Right: a spring scale hanging from a bar (zigzag `polygon` spring) with a bag (`rect`, "2 kg") on its hook. The spring stretches 5 units per newton; the reading beside it says "19.6 N" on Earth. Under it: `text` "spring scale: measures the pull". At the top: `text` "On Earth" or "On the Moon". A `toggle` switches between them. On the Moon, the balance stays level and the spring stretches only 16 units: "3.2 N".

**Body:**

Switch between Earth and the Moon. A <b>balance</b> compares the weight of the rice with the weight of known masses. On the Moon both sides get lighter by the same amount, so it stays level: still 2 kg. A balance measures <b>mass</b>.

A <b>spring scale</b> measures the pull itself. On the Moon the pull is smaller, so the spring stretches less: 3.2 N instead of 19.6 N. A spring scale measures <b>weight</b>.

**Callout (tip):** A spring scale marked in kilograms would read about 0.33 kg for the 2 kg bag on the Moon ($3.2 \div 9.8$). Its kg marks are only right where $g = 9.8$ m/s².

**Changes:** `− astronaut` · `+ balance and spring scale with 2 kg of rice` · `+ Earth / Moon switch`

**Metrics:** m = 2 kg · g = 9.8 m/s² · W = 19.6 N (live: Moon 1.6 m/s², 3.2 N)

**Interaction:** `toggle`: "On Earth" (starts here), "On the Moon". The heading, the spring's stretch, its reading and the metrics update; the balance stays level.

### Step 7 · Kilograms or newtons · insight

**Title:** "I weigh 50 kg": what it really means

**Scene:** The instruments go. On the left, a `table` with columns "", "Mass", "Weight": "What it is" · "amount of matter" · "pull of gravity"; "Unit" · "kilogram (kg)" · "newton (N)"; "Measured by" · "a balance" · "a spring scale"; "On the Moon" · "the same" · "about 6 times less". On the right, a person (`counter`, style `person`) standing on a bathroom scale (`rect`) whose display reads "50 kg", with muted `text` under it: "feels a push of 490 N" and "shows 490 ÷ 9.8 = 50 kg".

**Body:**

In everyday speech, "weight" usually means mass. A bathroom scale feels how hard you push down on it, in newtons, then divides by 9.8 and shows kilograms.

So "I weigh 50 kg" means <b>my mass is 50 kg</b>. In physics, your weight is $50 \times 9.8 = 490$ N.

**Callout (warn):** Weight is a force, so it is always in newtons. Mass is in kilograms. If you write "weight = 50 kg" in a physics answer, the unit tells you that you mean mass.

**Changes:** `− balance and spring scale` · `+ mass vs weight table` · `+ bathroom scale`

**Metrics:** m = 50 kg · g = 9.8 m/s² · W = 490 N

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The mass vs weight table stays at the top. Below it, a `panel` titled "Rules": "$W = m \times g$", "Earth: $g = 9.8$ m/s² Moon: $g = 1.6$ m/s²", "Mass in kg, weight in N".

**Body:**

- <b>Mass</b> is the amount of matter, in kg. It is the same everywhere.
- <b>Weight</b> is the pull of gravity, a force in newtons: $W = m \times g$.
- On Earth $g = 9.8$ m/s², so 1 kg weighs 9.8 N. On the Moon $g = 1.6$ m/s².
- A balance measures mass; a spring scale measures weight.
- Heavy and light objects fall together: twice the weight, but twice the mass to speed up.

**Callout (next):** Next: why does a box slide to a stop, and why do heavy boxes grip the floor harder? Friction.

**Changes:** `− bathroom scale` · `+ recap card`

**Metrics:** m = 60 kg · g = 9.8 m/s² · W = 588 N

## Recap

- Mass: amount of matter, in kg, the same everywhere.
- Weight: gravity's pull, in N, $W = m \times g$.
- $g = 9.8$ m/s² (9.8 N/kg) on Earth, 1.6 m/s² on the Moon.
- Balance → mass; spring scale → weight.

## Practice

1. What is the weight of a 5 kg bag of flour on Earth? — **Answer:** 49 N — _Why:_ $W = m \times g = 5 \times 9.8 = 49$ N.
2. A child of mass 30 kg goes to the Moon ($g = 1.6$ m/s²). What are her mass and weight there? — **Answer:** 30 kg and 48 N — _Why:_ mass doesn't change; $W = 30 \times 1.6 = 48$ N.
3. A spring scale on Earth reads 98 N for a bag. What is the bag's mass? — **Answer:** 10 kg — _Why:_ $m = W \div g = 98 \div 9.8 = 10$ kg.
4. On Mars, $g = 3.7$ m/s². What does a 50 kg robot weigh on Mars, and on Earth? — **Answer:** 185 N on Mars, 490 N on Earth — _Why:_ $50 \times 3.7 = 185$ N and $50 \times 9.8 = 490$ N.
5. On a new planet, a spring scale reads 7.4 N for a 2 kg mass. What is $g$ there, and what would a balance say the mass is? — **Answer:** $g = 3.7$ m/s² (like Mars); the balance still says 2 kg — _Why:_ $g = W \div m = 7.4 \div 2 = 3.7$; a balance compares masses, which don't change.

## Visuals needed

- `body` (future kit `physics-2d`): astronaut, falling balls, bag of rice, wheeled board. Until then: `counter` (style `person`, plain balls) and `rect`s.
- `force` (future kit): weight arrows from the object's centre straight down, 0.3 units per newton for the astronaut and 5 per newton for the balls. Until then: `segment` with `arrow: 'end'` + `text`.
- `spring` (future kit): a coil that stretches by a set amount per newton. Until then: an open zigzag `polygon`.
- `surface` (future kit): Earth, Moon and Mars ground. Until then: coloured `segment`s.
- `balance`: two pans, level, with cubes for the masses.
- `table`: mass vs weight. `panel`: the derivation of $W = mg$, place readings, recap.

## Next up

`friction`: you know an object's weight; next you see how the floor's grip on it, friction, depends on how hard it presses down.
