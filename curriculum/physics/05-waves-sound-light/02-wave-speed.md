---
id: wave-speed
module: 05-waves-sound-light
title: 'Wavelength, frequency and v = fλ'
summary: A boat bobs at anchor as waves roll past to the beach. Count the crests and time them, and you can say how fast the sea is moving.
level: beginner
minutes: 8
requires: [what-is-a-wave, speed]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Wavelength, frequency and v = fλ

## Why this matters

A fishing boat bobs at anchor off the beach. The crests of the waves are 20 m apart, and one passes the boat every 4 s. Nobody can hold a speedometer to a wave, yet those two numbers tell you exactly how fast the waves are rolling in. The same rule works for sound, light and radio.

## Goals

1. Measure the wavelength of a wave, crest to crest (ticks at step 2)
2. Find the period and frequency of a wave, in hertz (ticks at step 3)
3. Show why wave speed = frequency × wavelength (ticks at step 5)
4. Use $v = f\lambda$ to find a speed, a wavelength or a frequency (ticks at step 7)

## Misconceptions this lesson fixes

- **Shaking faster makes the wave travel faster** → the crests get closer together, but each one still moves 1 m every second (step 4).
- **The wavelength is from a crest to the next trough** → that is only half a wave; a wavelength is crest to crest (step 2).
- **Frequency and period are the same thing** → period is seconds for one wave, frequency is waves in one second (step 3).

## Metrics (HUD)

| key    | label        | meaning                                    |
| ------ | ------------ | ------------------------------------------ |
| lambda | Wavelength λ | distance from one crest to the next        |
| T      | Period T     | time for one whole wave to pass a point    |
| f      | Frequency f  | how many waves pass a point in each second |
| v      | Wave speed v | how far a crest travels in each second     |

Rope model (steps 2–6, 8), the rope from `what-is-a-wave`, checked with python3: height $y = 0.2\sin\!\big(2\pi(x/\lambda - ft)\big)$ m with $v = 1$ m/s, so $\lambda = 1/f$. Start: $f = 0.5$ Hz, $\lambda = 2$ m, $T = 2$ s (the same rope as last lesson: $y = 0.2\sin(2\pi(x/2 - t/2))$). Crests at $x = 0.5 + t + 2k$ m; the ribbon at 1.5 m is at the top at $t = 1$ s and $t = 3$ s, so 2 crests pass it in 4 s: $f = 2 \div 4 = 0.5$ Hz, $T = 1 \div 0.5 = 2$ s. Slider in step 6: 0.25 Hz → 4 m, 0.5 Hz → 2 m, 1 Hz → 1 m, 2 Hz → 0.5 m; $f\lambda = 1$ m/s every time. Sea (steps 1, 7): $\lambda = 20$ m, $T = 4$ s, $f = 1 \div 4 = 0.25$ Hz, $v = 0.25 \times 20 = 5$ m/s $= 5 \times 3.6 = 18$ km/h. Practice: $4 \times 0.5 = 2$; $3 \div 6 = 0.5$; $50 \div 10 = 5$ s, $1 \div 5 = 0.2$ Hz; $343 \div 686 = 0.5$ m; $5 \times 3 = 15$ cm/s, $60 \div 15 = 4$ s.

## Storyboard

### Step 1 · Waves at the beach · problem

**Title:** How fast are the waves rolling in?

**Scene:** A side view of the sea: water (`polygon`, blue, x 40–700, surface at y 250, bottom y 360) whose top edge is a wave with crests 160 units apart (8 units per metre, so 20 m), drawn taller than real and flattening out at the shore. A sandy beach (`polygon`, teal) slopes up on the right. A small boat (hull `polygon`, mast `segment`, sail `polygon`) rides a crest at x 200, with a dashed anchor line down to the sea bed. A double arrow between two crests above the water: "20 m". An arrow over the sea: "waves travel this way →". Under the water: "anchored boat: a crest passes it every 4 s". At the top: "How fast are the waves moving?" (tone `unknown`).

**Body:**

A fishing boat is anchored off the beach. Waves roll past it towards the shore. The crests are <b>20 m apart</b>, and a crest passes the boat <b>every 4 s</b>.

You can't run beside a wave with a stopwatch. So how fast are the waves moving towards the beach?

**Changes:** `+ the sea, the beach and an anchored boat` · `+ crests 20 m apart` · `+ a crest every 4 s`

**Metrics:** lambda = ? · T = ? · f = ? · v = ?

### Step 2 · Crest to crest · insight

**Title:** Wavelength: how far apart the crests are

**Scene:** The sea goes. The rope from the last lesson at 0 s (`plot` on a frame x 80–720 for 0 to 4 m, 160 units per metre, dashed rest line at y 246), with the hand at the left. Crests at 0.5 m and 2.5 m, troughs at 1.5 m and 3.5 m. A double arrow above the crests, from 0.5 m to 2.5 m: "wavelength λ = 2 m" (tone `result`). A double arrow under the troughs, from 1.5 m to 3.5 m: "trough to trough: also 2 m" (tone `muted`). At the bottom: "λ is the Greek letter lambda."

**Body:**

Here is the rope from the last lesson. Its crests are 2 m apart. The distance from one crest to the next is called the <b>wavelength</b>, written λ (the Greek letter "lambda").

You can measure it between any two matching points: trough to trough gives 2 m too. Wavelength is a distance, so it is measured in metres.

**Callout (warn):** A crest to the next trough is only half a wave. Here that is 1 m. A wavelength is one whole wave: crest to crest, 2 m.

**Changes:** `− the sea` · `+ the rope` · `+ wavelength arrow, crest to crest`

**Metrics:** lambda = 2 m · T = ? · f = ? · v = 1 m/s

### Step 3 · How often? · explore

**Title:** Period and frequency: how often a crest comes

**Scene:** The wavelength arrows go. The rope with the red ribbon tied at 1.5 m (`counter`, r 9) and its dashed up-and-down path, labelled "ribbon". A clock at the top: "t = 0 s". Under the rope a readout: "crests that have passed the ribbon: 0". The slider changes the time. At 1 s and 3 s a crest is at the ribbon, which is at the top of its path.

**Body:**

Now watch one place on the rope: the red ribbon. Drag the time slider from 0 s to 4 s and count the crests that pass it.

A crest passes every <b>2 s</b>, so the ribbon makes one full up-and-down in 2 s. That time is the <b>period</b>, $T = 2$ s. In 4 s, 2 crests pass: that is 0.5 waves each second. Waves per second is the <b>frequency</b>, $f = 0.5$ Hz.

**Callout (concept):** Frequency is measured in hertz (Hz): 1 Hz means one wave each second. Period and frequency are opposites: $f = \tfrac{1}{T}$. A period of 2 s means $\tfrac12$ a wave each second.

**Changes:** `− wavelength arrows` · `+ red ribbon on the rope` · `+ time slider and crest count`

**Metrics:** lambda = 2 m · T = 2 s · f = 0.5 Hz · v = 1 m/s

**Interaction:** `slider`: time, 0–4 s in steps of 0.25 s (starts at 0 s). The rope, hand, ribbon, clock and crest count update live (0 crests before 1 s, 1 crest from 1 s, 2 crests from 3 s).

### Step 4 · Shake it faster · predict

**Title:** What happens if you shake twice as often?

**Scene:** The rope at 0 s with the hand, without the ribbon or slider. A label above the hand: "2 shakes every 4 s" becomes, in the question, "shake twice as often?" (tone `unknown`). After the reveal: the hand shakes once every second; the new rope (f = 1 Hz) is drawn solid, the old one stays as a faint ghost (alpha 0.35). A double arrow between two new crests: "λ = 1 m". Under the rope: "each crest still moves 1 m every second".

**Body:**

Shake your end of the rope twice as often: one shake every second instead of one every 2 s. The frequency doubles, from 0.5 Hz to 1 Hz.

After the reveal:

The crests come <b>twice as close together</b>: 1 m apart instead of 2 m. But each crest still moves along at 1 m every second. Your hand sets the frequency. The rope sets the speed.

**Callout (warn):** Shaking faster does not make the wave travel faster. The speed depends on the rope (how tight it is and how heavy it is), not on your hand. Faster shaking only packs the crests closer.

**Changes:** `~ the question` · `~ (after you answer) the rope at 1 Hz, with the old rope faint`

**Metrics:** lambda = ? · T = ? · f = 1 Hz · v = ? (after the reveal: lambda = 1 m · T = 1 s · v = 1 m/s)

**Interaction:** `predict`: "If you shake twice as often, the waves…" Choices: (a) "travel twice as fast" (b) "get crests half as far apart" ✔ (c) "get twice as tall" (d) "don't change at all". Hint for (a): "Watch one crest. Each crest still moves 1 m every second, however fast you shake." Hint for (c): "The height is how far you move your hand up and down. You didn't change that, only how often." Hint for (d): "Twice as many crests leave your hand each second. They can't all fit at the old spacing."

### Step 5 · One wave, one period · derive

**Title:** Why wave speed = frequency × wavelength

**Scene:** The rope shrinks to the left (frame x 50–410 for 0 to 4 m), back at 0.5 Hz, at t = 2 s, with the hand. One crest is marked twice: a faint ghost arrow where it was at 0 s (0.5 m) and a solid arrow where it is at 2 s (2.5 m), with an arrow between: "moved λ = 2 m in T = 2 s". Under the rope: "After one period T, / each crest has moved on one λ." On the right a `panel` titled "Speed = distance ÷ time": "In time $T$, a crest moves $\lambda$", "$v = \lambda \div T$", "$= 2\ \text{m} \div 2\ \text{s} = 1\ \text{m/s}$", "$\tfrac{1}{T} = f$, so $v = f\lambda$", "$0.5\ \text{Hz} \times 2\ \text{m} = 1\ \text{m/s}$".

**Body:**

Follow one crest for one period. In that time the hand makes one whole wave, and the crest moves forward to where the next crest was: <b>one wavelength</b>.

So the wave travels λ in a time T. Speed is distance ÷ time, so $v = \lambda \div T$. Dividing by T is the same as multiplying by $\tfrac{1}{T}$, which is the frequency. That gives the <b>wave equation</b>: $v = f\lambda$.

**Callout (tip):** The units work too: Hz × m means "per second" × metres, which is m/s. Turn the equation round when you need to: $\lambda = v \div f$ and $f = v \div \lambda$.

**Changes:** `~ rope moves left, back at 0.5 Hz` · `+ one crest followed for one period` · `+ the working`

**Metrics:** lambda = 2 m · T = 2 s · f = 0.5 Hz · v = 1 m/s

### Step 6 · Change the frequency · explore

**Title:** Higher frequency, shorter wavelength

**Scene:** The panel goes and the rope fills the stage again (x 80–720), at 0 s, with the hand. A double arrow between two neighbouring crests labelled with the wavelength (at 0.25 Hz only one crest fits, so the arrow spans the whole 4 m rope: "λ = 4 m: one whole wave"). Under the rope: "v = f × λ: 0.5 Hz × 2 m = 1 m/s". The slider changes the frequency; the rope, the arrow and the readout update.

**Body:**

Now you choose the frequency. Drag the slider and watch the wavelength change.

Double the frequency and the wavelength halves. Halve it and the wavelength doubles. Multiply them and you always get the same answer: <b>1 m/s</b>, the speed of waves on this rope.

**Callout (insight):** For waves of one kind, in one material, the speed stays the same. So frequency and wavelength go opposite ways: when one goes up, the other goes down.

**Changes:** `− panel` · `+ frequency slider` · `~ wavelength arrow and readout`

**Metrics:** lambda = 2 m · T = 2 s · f = 0.5 Hz · v = 1 m/s (live: 0.25 Hz → 4 m, 4 s; 1 Hz → 1 m, 1 s; 2 Hz → 0.5 m, 0.5 s)

**Interaction:** `slider`: frequency, 0.25, 0.5, 1 or 2 Hz (starts at 0.5 Hz). The rope, the wavelength arrow, the readout and the metrics update: 0.25 Hz → 4 m, 0.5 Hz → 2 m, 1 Hz → 1 m, 2 Hz → 0.5 m.

### Step 7 · Back to the beach · technique

**Title:** The waves roll in at 5 m/s

**Scene:** The rope goes and the sea from step 1 comes back, with the boat, the "20 m" arrow and the label under the water. The question and the travel arrow go; in their place, top right, a `panel` titled "Use $v = f\lambda$": "A crest every 4 s: $f = 1 \div 4\ \text{s} = 0.25$ Hz", "$v = f\lambda = 0.25\ \text{Hz} \times 20\ \text{m}$", "$v = 5\ \text{m/s}$, about 18 km/h".

**Body:**

Back to the boat. A crest passes every 4 s, so the period is 4 s and the frequency is $\tfrac14$ of a wave each second: 0.25 Hz. The wavelength is 20 m.

So $v = f\lambda = 0.25 \times 20 =$ <b>5 m/s</b>. That's 18 km/h, about as fast as a bicycle.

**Callout (tip):** This works for every wave. Sound travels at about 343 m/s in air, so a note of 343 Hz has a wavelength of 343 ÷ 343 = 1 m.

**Changes:** `− rope and slider` · `+ the sea and the boat again` · `+ the working`

**Metrics:** lambda = 20 m · T = 4 s · f = 0.25 Hz · v = 5 m/s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The rope at 0.5 Hz with the wavelength arrow "λ = 2 m", and under it the big equation "$v = f\lambda$".

**Body:**

- <b>Wavelength</b> λ: the distance from one crest to the next, in metres.
- <b>Period</b> T: the time for one whole wave to pass, in seconds.
- <b>Frequency</b> f: waves passing each second, in hertz. $f = \tfrac{1}{T}$.
- In one period a wave moves one wavelength, so <b>$v = f\lambda$</b>.
- The material sets the speed. Shaking faster only shortens the wavelength.

**Callout (next):** Next: sound. What is wiggling when a sound wave passes, and how fast does it go?

**Changes:** `− the sea and the panel` · `+ the rope and the equation`

**Metrics:** lambda = 2 m · T = 2 s · f = 0.5 Hz · v = 1 m/s

## Recap

- Wavelength λ = distance from one crest to the next (m).
- Period T = time for one wave to pass (s); frequency f = waves per second (Hz); $f = 1/T$.
- Wave speed $v = f\lambda$, because in one period a wave moves one wavelength.
- The material sets the wave speed; a higher frequency means a shorter wavelength.

## Practice

1. A wave has a frequency of 4 Hz and a wavelength of 0.5 m. How fast does it travel? — **Answer:** 2 m/s — _Why:_ $v = f\lambda = 4\ \text{Hz} \times 0.5\ \text{m} = 2$ m/s.
2. A wave on a slinky travels at 3 m/s. Its frequency is 6 Hz. What is its wavelength? — **Answer:** 0.5 m — _Why:_ $\lambda = v \div f = 3 \div 6 = 0.5$ m.
3. A boat bobs up and down 10 times in 50 s. What are the period and frequency of the waves? — **Answer:** $T = 5$ s, $f = 0.2$ Hz — _Why:_ one bob takes 50 s ÷ 10 = 5 s, and $f = 1 \div 5 = 0.2$ Hz.
4. Sound travels at 343 m/s in air. A sitar string plays a note of 686 Hz. What is the wavelength of that sound in air? — **Answer:** 0.5 m — _Why:_ $\lambda = v \div f = 343 \div 686 = 0.5$ m.
5. In a ripple tank, a dipper makes 5 ripples every second and the ripples are 3 cm apart. How long does a ripple take to cross the 60 cm tank? — **Answer:** 4 s — _Why:_ $v = f\lambda = 5 \times 3 = 15$ cm/s, and time = distance ÷ speed = 60 ÷ 15 = 4 s.

## Visuals needed

- `wave` (planned for `physics-2d`): a transverse wave on a rope with a chosen frequency and wavelength at a given time, a marked bit, crest markers. Until the kit exists: `plot` on a `Frame` (the same frame and rope as `what-is-a-wave`), `counter` for the ribbon.
- `sea` (new): side view of water whose surface is a wave train that flattens at a sloping beach, with an anchored boat. Until the kit exists: one `polygon` for the water, a `polygon` beach, and a boat from `polygon`s and a `segment`.
- `panel`: the derivation of $v = f\lambda$, and the beach working.

## Next up

`sound`: sound is a longitudinal wave in the air; you'll see what wiggles, why it needs air, and use $v = f\lambda$ at 343 m/s.
