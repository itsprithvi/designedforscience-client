---
id: superposition
module: 11-oscillations-and-waves
title: Superposition and interference
summary: Two speakers play the same note, yet some seats in the hall are strangely quiet. Watch waves pass through each other and add up, and find out how sound plus sound can make silence.
level: intermediate
minutes: 10
requires: [travelling-waves]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Superposition and interference

## Why this matters

At a school function two loudspeakers play the same steady note. Walk along the front row and the sound swells and fades: loud, quiet, loud. Both speakers are on the whole time. The reason is the simplest rule in all of wave physics: when waves meet, they add. It explains noise-cancelling headphones, the colours of soap bubbles and, in the next lessons, the notes of a guitar and the throb of beats.

## Goals

1. See that two pulses pass through each other, and their heights add where they overlap (ticks at step 2)
2. Explain why an up pulse and a down pulse cancel for an instant without losing energy (ticks at step 3)
3. Find the amplitude of two equal waves added with a phase difference (ticks at step 4)
4. Turn a path difference into a phase difference: $\varphi = 2\pi\Delta/\lambda$ (ticks at step 5)
5. Predict loud and quiet places: $\Delta = n\lambda$ is loud, $\Delta = (n + \tfrac12)\lambda$ is quiet (ticks at step 6)

## Misconceptions this lesson fixes

- **Two waves that meet bounce off each other, or the bigger one wins** → they pass straight through each other and come out unchanged (step 2).
- **When waves cancel, the energy is destroyed** → the rope is flat for an instant but moving fast; the energy is all in the motion, and the pulses carry on (step 3).
- **Two speakers are always louder than one** → where a crest from one meets a trough from the other, they cancel and it is quiet (step 6).
- **Any path difference makes it quieter** → a path difference of a whole wavelength puts the waves back in step, so it is loud again (step 5).

## Metrics (HUD)

| key   | label              | meaning                                                                                                      |
| ----- | ------------------ | ------------------------------------------------------------------------------------------------------------ |
| delta | Path difference Δ  | how much further one wave has travelled than the other, m                                                    |
| phi   | Phase difference φ | how far apart the two waves are in their cycles, degrees                                                     |
| amp   | Biggest height     | biggest displacement of the combined wave (cm), or in the hall, as a multiple of one speaker's amplitude $A$ |

Pulses (steps 2–3), checked with python3: an 8 m rope; each pulse is a smooth bump $H\cos^2(\pi u/1.6)$ for $|u| < 0.8$ m (1.6 m wide), moving at 1 m/s. Pulse 1 ($H = 3$ cm) starts centred at 1.5 m going right; pulse 2 ($H = 2$ cm) starts at 6.5 m going left. They are exactly on top of each other at 4 m at $t = 2.5$ s: biggest height $3 + 2 = 5.0$ cm; at 2.25 s and 2.75 s, 3.95 cm (shown as 4.0 cm); at 0–2 s and 3–5 s, 3.0 cm; at 5 s they have swapped places (centres 6.5 m and 1.5 m). Step 3: $+3$ cm and $-3$ cm pulses, at 2.5 s the rope is flat everywhere (0 cm); the left half of the overlap is moving down, the right half up. Two waves (step 4): $y_1 = 2\sin kx$, $y_2 = 2\sin(kx - \varphi)$ cm; combined amplitude $2 \times 2|\cos(\varphi/2)|$: 0° → 4.0 cm, 30° → 3.86, 60° → 3.46, 90° → 2.83, 120° → 2.0, 150° → 1.04, 180° → 0, then back up to 4.0 at 360°. At the dashed line ($kx = 90°$): $y_1 = 2$, $y_2 = 2\cos\varphi$. Sound: $\lambda = 343 \div 343 = 1.00$ m. Step 5: S₁ is 3 m from P; S₂ is $3 - \Delta$ m: $\Delta = 0$ → 0°, loud; 0.5 m → 180°, quiet; 1 m → 360°, loud. Hall (steps 1, 6, 7): speakers 3 m apart, front row 9 m away; a seat $y$ m right of the centre is $d_1 = \sqrt{81 + (y - 1.5)^2}$ from S₂ and $d_2 = \sqrt{81 + (y + 1.5)^2}$ from S₁, $\Delta = d_2 - d_1$, combined amplitude $2A|\cos(\pi\Delta/\lambda)|$. Loud at 0 m (Δ = 0), quiet at 1.54 m (Δ = 0.50), loud at 3.22 m (Δ = 1.00), quiet at 5.25 m (exactly: offsets 3.75 m and 6.75 m, $d_1 = 9.75$ m, $d_2 = 11.25$ m, Δ = 1.50 m, φ = 540°), loud at 8.11 m (Δ = 2.00). Practice: $4 - 1 = 3$ cm; $5 + 5 = 10$ mm, $5 - 5 = 0$; $\lambda = 343/686 = 0.5$ m, $\Delta = 1.0$ m $= 2\lambda$; $2 \times 3 \times \cos 60° = 3$ cm; $T = 1/200 = 5$ ms, half is 2.5 ms.

## Storyboard

### Step 1 · Two speakers · problem

**Title:** How can sound plus sound make quiet?

**Scene:** A top view of a hall (32 units per metre). Two loudspeakers (`rect`, dark, 24 × 20) at (352, 78) and (448, 78), labelled "S₁" and "S₂" beside them, with a double arrow above: "3 m apart". A front row (`segment`, muted) at y 366 from x 144 to 656 (8 m each side of the centre), labelled "front row" at the left. A double arrow at x 720 from the speakers' level to the row: "9 m". Three listeners (`counter`s) on the row at 0, 1.54 m and 3.22 m right of the centre, labelled under them "loud", "quiet", "loud". At the left, level with the top of the hall: "Both speakers play the same note." and "Why is it quiet here?" (tone `unknown`).

**Body:**

At a school function, two loudspeakers 3 m apart play the same steady note. You walk along the front row, 9 m away. The sound is <b>loud, then quiet, then loud again</b>.

Both speakers are on the whole time. How can two sounds together be quieter than one?

**Callout (concept):** We ignore echoes from the walls, and that sound gets a little weaker with distance. Real halls are messier, but the pattern is real.

**Changes:** `+ two speakers, 3 m apart` · `+ the front row, 9 m away` · `+ loud and quiet seats` · `+ the question`

**Metrics:** delta = ? · phi = ? · amp = ?

### Step 2 · Two pulses meet · explore

**Title:** Waves pass through each other

**Scene:** The hall goes. An 8 m rope (`plot` on a frame x 80–720 for 0 to 8 m; heights from −6 to +6 cm over y 130–330), dashed rest line at y 230. Pulse 1, 3 cm high, starts at 1.5 m with an arrow under it pointing right (tone `accent`); pulse 2, 2 cm high, starts at 6.5 m with an arrow pointing left (tone `blue`). A label above each pulse: "3 cm", "2 cm". When they overlap, one label "3 + 2 = 5 cm" (tone `result`). A clock at the top: "$t$ = 0 s". The time slider moves both.

**Body:**

Two people flick the ends of a long rope at the same moment. A 3 cm bump runs right and a 2 cm bump runs left. Drag the time and watch them meet.

They <b>pass straight through each other</b>. While they overlap, the rope's height is the two heights added: $3 + 2 = 5$ cm when they are exactly on top of each other. Afterwards each bump carries on, the same size and shape as before.

**Callout (concept):** This is the <b>principle of superposition</b>: where waves overlap, the total displacement is the sum of the separate displacements, $y = y_1 + y_2$, at every point.

**Changes:** `− the hall` · `+ rope with two pulses` · `+ time slider`

**Metrics:** delta = ? · phi = ? · amp = 3.0 cm (live: 2.25 s → 4.0 cm; 2.5 s → 5.0 cm; 2.75 s → 4.0 cm; other times 3.0 cm)

**Interaction:** `slider`: time, 0–5 s in steps of 0.25 s (starts at 0). The rope, the labels, the clock and the metric update.

### Step 3 · Up meets down · predict

**Title:** An up pulse meets a down pulse

**Scene:** The same rope at $t = 1.5$ s, with pulse 1 now 3 cm up (at 3 m, going right) and pulse 2 now 3 cm down (at 5 m, going left); labels "+3 cm" and "−3 cm". After the reveal: the rope at $t = 2.5$ s, flat; faint dashed ghosts of the two pulses (alpha 0.35) showing where each would be alone; two short arrows on the rope, down on the left of 4 m and up on the right, labelled "moving". Under the rope: "flat, but moving" (tone `result`).

**Body:**

Now one bump is 3 cm up and the other is 3 cm down, the same shape. At the moment they are exactly on top of each other, what does the rope look like, and what happens next?

After the reveal:

<b>The rope is flat for an instant, and then both pulses carry on.</b> At every point, $+y$ and $-y$ add to zero, so there is no shape. But the rope is still moving: the left part is going down and the right part is going up.

A moment later the pulses appear again and move apart, unchanged.

**Callout (warn):** Cancelling does not destroy energy. When the rope is flat, all the energy is in its motion (kinetic energy) instead of in its stretched shape. Superposition moves energy around; it never deletes it.

**Changes:** `~ pulse 2 is now upside down` · `− time slider` · `~ (after you answer) the rope at the moment of overlap, with motion arrows`

**Metrics:** delta = ? · phi = ? · amp = 3.0 cm (after the reveal: amp = 0 cm)

**Interaction:** `predict`: "At the moment they overlap exactly, the rope…" Choices: (a) "is flat for an instant, then both pulses carry on" ✔ (b) "is flat, and the pulses are gone for good" (c) "has a 6 cm bump" (d) "sends both pulses bouncing back". Hint for (b): "Flat doesn't mean still. Every bit of the rope is moving, so the energy is still there and the pulses come back out." Hint for (c): "The heights have signs: $+3$ and $-3$ add to 0, not 6." Hint for (d): "In the last step the pulses went straight through each other. A down pulse behaves the same way."

### Step 4 · Two whole waves · explore

**Title:** Add two waves with a phase difference

**Scene:** The rope goes. Three graphs stacked on the left, all on the same scale (each x 140–540, two wavelengths; heights −4.5 to +4.5 cm): "wave 1" (y 30–130, tone `accent`), "wave 2" (y 150–250, tone `blue`), "sum" (y 290–390, tone `result`), names at the left. A dashed vertical line through all three at a quarter wavelength, with a dot on each curve. Right: readouts "φ = 90°", "at the dashed line: $2.0 + 0.0 = 2.0$ cm", "amplitude of the sum: 2.83 cm" and a word "partly adds" (tone `result`). The slider changes wave 2's phase difference.

**Body:**

Two waves of the same wavelength, each 2 cm high, travel on the same rope. Wave 2 is shifted along by a <b>phase difference</b> $\varphi$, as in the last lesson. The sum is found point by point: add the two heights on each vertical line.

Drag $\varphi$. At 0° crest meets crest: the sum is 4 cm high, <b>constructive interference</b>. At 180° crest meets trough: the sum is flat, <b>destructive interference</b>. In between, the sum has an amplitude in between.

**Callout (tip):** Adding two sines gives one sine of the same wavelength, with amplitude $2A\cos(\varphi/2)$ (from the trig identity for $\sin P + \sin Q$). With $A = 2$ cm: 4.0 cm at 0°, 2.83 cm at 90°, 0 at 180°.

**Changes:** `− rope and pulses` · `+ wave 1, wave 2 and their sum` · `+ phase slider`

**Metrics:** delta = ? · phi = 90° · amp = 2.83 cm (live: 0° → 4.0 cm; 60° → 3.46 cm; 120° → 2.0 cm; 180° → 0 cm; 270° → 2.83 cm; 360° → 4.0 cm)

**Interaction:** `slider`: phase difference $\varphi$, 0–360° in steps of 30° (starts at 90°). Wave 2, the sum, the dots and the readouts update. The words: "adds fully" at 0° and 360°, "cancels" at 180°, otherwise "partly adds".

### Step 5 · Path difference · derive

**Title:** Why the extra distance matters

**Scene:** The graphs go. Two horizontal tracks (frames x 60–480 for 0 to 3 m, 140 units per metre). Track 1 (y 80–170): speaker S₁ (`polygon`, small trapezoid) at 0 m and its sound wave (`plot`, tone `accent`) all the way to a dashed vertical line "P" at 3 m. Track 2 (y 230–320): speaker S₂ at $\Delta$ m, its wave (tone `blue`) from there to P. Each wave leaves its speaker at a crest. Labels under the tracks: "S₁ to P: 3 m" and "S₂ to P: 2.5 m". A dot on each wave at P. Right: a `panel` titled "Path → phase" (x 510, w 260): "$\lambda = 343 \div 343 = 1.00$ m", "$\Delta = 3 - 2.5 = 0.5$ m", "$\varphi = 2\pi\frac{\Delta}{\lambda} = 180°$", "crest meets trough: quiet". The toggle picks $\Delta$.

**Body:**

The speakers are joined to the same amplifier, so they push out crests at the same moments. The note is 343 Hz, so $\lambda = 343 \div 343 = 1.00$ m. What matters is how far each wave travels to reach you.

The wave from S₁ travels an extra distance $\Delta$, the <b>path difference</b>. Every extra wavelength is one more full cycle behind, so $\varphi = 2\pi\frac{\Delta}{\lambda}$. Try $\Delta = 0.5$ m: half a wavelength, 180°, crest meets trough, quiet. Try $\Delta = 1$ m: a whole cycle behind, so the waves are <b>back in step</b>, loud.

**Callout (insight):** Loud where $\Delta = 0, \lambda, 2\lambda, \ldots$ (a whole number of wavelengths, $n\lambda$). Quiet where $\Delta = \tfrac12\lambda, 1\tfrac12\lambda, \ldots$, that is $(n + \tfrac12)\lambda$. This only works because the two speakers play the same frequency and stay in step.

**Changes:** `− the three graphs` · `+ two speakers and their waves to P` · `+ path → phase working` · `+ Δ toggle`

**Metrics:** delta = 0.5 m · phi = 180° · amp = 0 × A (live: 0 → 0°, 2.0 × A; 1 m → 360°, 2.0 × A)

**Interaction:** `toggle`: path difference Δ = "0", "½λ = 0.5 m", "λ = 1 m" (starts at ½λ). Track 2's speaker and wave, the labels, the panel and the metrics update: 0 → "S₂ to P: 3 m", 0°, "crest meets crest: loud"; 0.5 m → 2.5 m, 180°, "crest meets trough: quiet"; 1 m → 2 m, 360°, "crest meets crest: loud".

### Step 6 · Back to the hall · predict

**Title:** Loud or quiet at this seat?

**Scene:** The hall from step 1, without the three listeners and the question. One listener P (`counter`, tone `accent`, labelled "P") on the row 5.25 m right of the centre. Two dashed lines from the speakers to P, labelled "11.25 m" (from S₁) and "9.75 m" (from S₂). Top left: "343 Hz, so λ = 1.00 m". After the reveal: a `panel` (x 24, w 290) "$\Delta = 11.25 - 9.75 = 1.50$ m", "$\Delta = 1.5\lambda$: crest meets trough", "$\varphi = 2\pi \times 1.5 = 540°$", "quiet" (highlighted).

**Body:**

Back in the hall, with the same 343 Hz note. You sit at P: 9.75 m from S₂ and 11.25 m from S₁. Will it be loud or quiet?

After the reveal:

<b>Quiet.</b> The path difference is $11.25 - 9.75 = 1.50$ m, one and a half wavelengths. The wave from S₁ arrives one and a half cycles behind, so its crests land on the troughs from S₂, and the two cancel.

**Changes:** `− the tracks and panel` · `+ the hall again, with seat P` · `+ the two distances` · `~ (after you answer) + the working`

**Metrics:** delta = ? · phi = ? · amp = ? (after the reveal: delta = 1.50 m · phi = 540° · amp = 0 × A)

**Interaction:** `predict`: "At P the note is…" Choices: (a) "loud: two speakers are always louder than one" (b) "quiet" ✔ (c) "loud: 1.5 m is a whole number of metres". Hint for (a): "Find the path difference and compare it with λ = 1 m. Does a crest meet a crest, or a trough?" Hint for (c): "What matters is how many wavelengths: 1.5 m is 1½ wavelengths, so the waves end up opposite."

### Step 7 · Walk the row · explore

**Title:** The pattern of loud and quiet

**Scene:** The hall, with P movable along the right half of the row, and the dashed paths following it. Under the row, a strip graph (`plot`, frame x 144–656, y 386–426, from −8 to +8 m) of the combined amplitude $2A|\cos(\pi\Delta/\lambda)|$ along the whole row, labelled "amplitude" at the left, with a dot under P. Top left: a `panel` (x 24, w 290): "S₁P = 9.12 m, S₂P = 9.12 m", "$\Delta = 0.00$ m $= 0\lambda$", "$\varphi = 0°$", "amplitude $2.0A$: loud". The slider moves P.

**Body:**

Now walk along the row yourself. Watch the two distances, the path difference and the amplitude.

Straight in front of the middle, both paths are equal: loud. Move right and $\Delta$ grows steadily: 0.5 m (quiet, at 1.54 m), 1 m (loud, at 3.22 m), 1.5 m (quiet, at 5.25 m)… This pattern of loud and quiet is called an <b>interference pattern</b>.

**Callout (insight):** Noise-cancelling headphones use destructive interference on purpose: a microphone hears the hum of an aeroplane, and the speaker plays the same wave upside down (180° out of phase), so the two cancel at your ear.

**Changes:** `− the working` · `+ amplitude strip under the row` · `~ P moves with the slider`

**Metrics:** delta = 0.00 m · phi = 0° · amp = 2.0 × A (live: 1.5 m → 0.49 m, 175°, 0.08 × A; 3.25 m → 1.01 m, 363°, 2.0 × A; 5.25 m → 1.50 m, 540°, 0 × A; 8 m → 1.98 m, 714°, 2.0 × A)

**Interaction:** `slider`: P's distance from the centre of the row, 0–8 m in steps of 0.25 m (starts at 0). P, the paths, the dot on the strip, the panel and the metrics update; the word says "loud" (amplitude 1.8A or more), "quiet" (0.4A or less) or "in between".

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The hall with P at the centre, the amplitude strip under the row, and a `panel` of rules at the top left.

**Body:**

- <b>Superposition</b>: where waves overlap, displacements add, $y = y_1 + y_2$. Then each wave carries on unchanged.
- Crest on crest: <b>constructive interference</b>, a bigger wave. Crest on trough: <b>destructive interference</b>, they cancel.
- Two equal waves with phase difference $\varphi$ add to amplitude $2A\cos(\varphi/2)$.
- A path difference $\Delta$ gives a phase difference $\varphi = 2\pi\Delta/\lambda$.
- Loud where $\Delta = n\lambda$; quiet where $\Delta = (n + \tfrac12)\lambda$. Cancelling moves energy around; it never destroys it.

**Callout (next):** Next: two identical waves travelling in opposite directions on a string add up to a wave that doesn't travel at all: a standing wave.

**Changes:** `− the moving seat` · `+ recap card`

**Metrics:** delta = 0.00 m · phi = 0° · amp = 2.0 × A

## Recap

- Principle of superposition: $y = y_1 + y_2$; waves pass through each other unchanged.
- Constructive interference at phase difference $0, 2\pi, \ldots$; destructive at $\pi, 3\pi, \ldots$; resultant amplitude $2A|\cos(\varphi/2)|$ for two equal waves.
- Phase difference from path difference: $\varphi = 2\pi\Delta/\lambda$.
- Coherent sources in step: maxima at $\Delta = n\lambda$, minima at $\Delta = (n + \tfrac12)\lambda$.
- Energy is redistributed, not destroyed.

## Practice

1. A 4 cm up pulse and a 1 cm down pulse meet on a rope. How high is the rope where they overlap exactly? — **Answer:** 3 cm up — _Why:_ $y = (+4) + (-1) = +3$ cm.
2. Two waves, each of amplitude 5 mm, meet in phase. What is the resulting amplitude? And in antiphase? — **Answer:** 10 mm; 0 mm — _Why:_ in phase crests add, $5 + 5 = 10$ mm; in antiphase crest meets trough, $5 - 5 = 0$.
3. Two speakers in step play a 686 Hz note. You are 4.0 m from one and 5.0 m from the other. Loud or quiet? (Speed of sound 343 m/s.) — **Answer:** loud — _Why:_ $\lambda = 343 \div 686 = 0.5$ m; $\Delta = 1.0$ m $= 2\lambda$, a whole number of wavelengths.
4. Two waves of amplitude 3 cm meet with a phase difference of 120°. What is the amplitude of their sum? — **Answer:** 3 cm — _Why:_ $2A\cos(\varphi/2) = 2 \times 3 \times \cos 60° = 3$ cm.
5. A noise-cancelling headphone must cancel a steady 200 Hz hum by playing the same wave delayed in time. What is the shortest delay that works? — **Answer:** 2.5 ms — _Why:_ cancelling needs a 180° shift, half a period; $T = 1 \div 200 = 0.005$ s $= 5$ ms, so half is 2.5 ms.

## Visuals needed

- `wave` (for kit `physics-2d`): a rope with pulses that pass through each other (sum drawn, ghosts optional); sine waves with a phase shift; a wave drawn from a source to a point. Until the kit exists: `plot` on a `Frame` (curve sampled from the sum), dashed ghost `plot`s with alpha.
- `speaker` (new): a small loudspeaker. Until the kit exists: a `rect` (top view) or a trapezoid `polygon` (side view).
- `hall` (top view): speakers, the front row as a `segment`, listeners as `counter`s, dashed path `segment`s with distance labels.
- `plot`: an amplitude strip along the row, $2A|\cos(\pi\Delta/\lambda)|$, with a dot for the listener.
- `panel`: path → phase working, the hall working, recap rules.

## Next up

`standing-waves`: two equal waves travelling in opposite directions superpose into a standing wave, the pattern behind every guitar string and flute.
