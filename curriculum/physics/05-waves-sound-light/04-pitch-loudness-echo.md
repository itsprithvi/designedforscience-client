---
id: pitch-loudness-echo
module: 05-waves-sound-light
title: 'Pitch, loudness and echoes'
summary: Shout at a cliff in the hills and your voice comes back 2 s later. What makes a sound high or low, loud or soft, and how far away is that cliff?
level: beginner
minutes: 9
requires: [sound]
curricula: [CBSE 8, CBSE 9, ICSE 10, TN 8, IGCSE]
---

# Pitch, loudness and echoes

## Why this matters

On a hill walk near Ooty you shout "Hello!" at a rock face across the valley. Two seconds later the hills shout it back. Your echo has the same voice, only softer. Knowing what changes a sound, and how long it takes to come back, lets you measure a valley with your voice, and lets ships measure the sea floor.

## Goals

1. Link pitch to frequency: a faster vibration gives a higher note (ticks at step 2)
2. Link loudness to amplitude: a bigger vibration gives a louder sound (ticks at step 3)
3. Use an echo to find a distance: $d = v \times t \div 2$ (ticks at step 5)
4. Name the range of human hearing, infrasound and ultrasound (ticks at step 7)

## Misconceptions this lesson fixes

- **A louder sound has a higher pitch** → loudness is the height of the wave, pitch is how close together the waves are (step 4).
- **The echo's time gives the distance to the cliff** → the sound goes there and back, so halve it (step 5).
- **Every wall gives an echo** → closer than about 17 m, the echo returns within 0.1 s and blurs into the sound (step 6).
- **If it can't be heard, it isn't sound** → ultrasound and infrasound are sound waves outside human hearing (step 7).

## Metrics (HUD)

| key | label                | meaning                                       |
| --- | -------------------- | --------------------------------------------- |
| f   | Frequency (pitch)    | vibrations each second, which set the pitch   |
| A   | Amplitude (loudness) | how big the vibration is, which sets loudness |
| d   | Distance by echo     | how far away the reflecting surface is        |

Checked values (python3), speed of sound 343 m/s in air: pitch slider $\lambda = 343 \div f$: 100 Hz → 3.43 m, 200 → 1.72 (1.715), 300 → 1.14, 400 → 0.86 (0.8575), 500 → 0.69, 600 → 0.57, 700 → 0.49, 800 → 0.43 m; waves in the 10 ms window = $f \times 0.01$ s: 1 to 8. Cliff: echo after 2 s, sound travels 343 × 2 = 686 m there and back, so $d = 686 \div 2 = 343$ m. Wall slider, echo time $2d \div 343$: 5 m → 0.029 s, 10 → 0.058, 15 → 0.087, 20 → 0.117, 25 → 0.146, 30 → 0.175, 35 → 0.204, 40 → 0.233, 45 → 0.262, 50 → 0.292 s; shortest distance for a 0.1 s echo: 343 × 0.1 ÷ 2 = 17.15 m (about 17 m). Hearing range 20 Hz to 20 000 Hz; on a scale where each step is 10 times the frequency, 20 Hz sits at 1.30 steps and 20 000 Hz at 4.30. Sonar: 1500 m/s × 1.2 s = 1800 m there and back, depth 900 m. Practice: 343 ÷ 440 = 0.78 m; 343 × 0.5 ÷ 2 = 85.75 m; 1500 × 3 ÷ 2 = 2250 m; 343 ÷ 25 000 = 0.0137 m; 343 + 514.5 = 857.5 m.

## Storyboard

### Step 1 · Shout at a cliff · problem

**Title:** How far away is the cliff?

**Scene:** A hillside: flat ground (`segment`, y 330) and a tall rock face (`polygon`, muted) on the right (x 630–780). A walker (`counter`, style `person`) at x 110 with "Hello!" above, and dashed sound arcs (`arc`) leaving to the right. In the middle: "your echo comes back 2 s later". Under the ground, a double arrow from the walker to the cliff: "d = ?". At the top: "How far away is the cliff?" (tone `unknown`).

**Body:**

You stand on a hillside and shout "Hello!" at a rock face across the valley. Exactly <b>2 s</b> later, you hear "Hello!" come back. That returning sound is an <b>echo</b>.

It sounds like your voice, but softer. How far away is the cliff? And what makes one sound different from another?

**Changes:** `+ walker and cliff` · `+ shout and echo after 2 s` · `+ the question`

**Metrics:** f = ? · A = ? · d = ?

### Step 2 · High and low · explore

**Title:** Pitch is set by frequency

**Scene:** The hillside goes. A microphone screen (`rect`, x 90–710, y 100–290) with a dashed middle line, titled above "microphone: air pressure over 10 ms" (10 ms is 0.01 s). On it, a pressure trace (`plot`, time 0–10 ms across) with the chosen number of waves. Under the screen: "0 ms" and "10 ms" at the ends, the pitch in words ("low pitch: a deep sound", "middle pitch" or "high pitch: a shrill sound"), and "wavelength in air: λ = 343 ÷ 100 = 3.43 m". The slider changes the frequency.

**Body:**

A microphone turns sound into a graph: up for a compression, down for a rarefaction. Drag the slider to make the source vibrate more or fewer times each second.

More vibrations each second means more waves squeezed into the same 10 ms, and you hear a <b>higher pitch</b>. Fewer means a lower, deeper note. Pitch is how your ear hears <b>frequency</b>.

**Callout (tip):** Higher frequency also means shorter waves, because $\lambda = v \div f$ and sound always moves at 343 m/s in air. A deep 100 Hz hum has waves 3.43 m long.

**Changes:** `− hillside` · `+ microphone screen and trace` · `+ frequency slider`

**Metrics:** f = 100 Hz · A = ? · d = ? (live: 100–800 Hz)

**Interaction:** `slider`: frequency, 100–800 Hz in steps of 100 (starts at 100 Hz). The trace (1 to 8 waves), the pitch words, the wavelength line and the metric update: 100 → 3.43 m, 200 → 1.72 m, 300 → 1.14 m, 400 → 0.86 m, 500 → 0.69 m, 600 → 0.57 m, 700 → 0.49 m, 800 → 0.43 m. Up to 200 Hz: "low pitch"; 300–500 Hz: "middle pitch"; from 600 Hz: "high pitch".

### Step 3 · Soft and loud · explore

**Title:** Loudness is set by amplitude

**Scene:** The same screen at 300 Hz (3 waves). A `toggle` picks how hard the source vibrates: **Whisper** (small waves), **Talk** (medium), **Shout** (big). A double arrow from the middle line up to a crest, labelled "amplitude". Under the screen: "same frequency, same pitch: 300 Hz" and "heights not to scale".

**Body:**

Now keep the frequency the same and change how hard the source vibrates. Switch between a whisper, talking and a shout.

The waves keep the same spacing, so the pitch stays the same. But they get taller. A bigger <b>amplitude</b> means bigger squashes and stretches in the air, which carry more energy. You hear that as a <b>louder</b> sound.

**Callout (concept):** Loudness is measured in decibels (dB). A whisper is about 30 dB and talking about 60 dB. Sounds above about 85 dB, heard for hours, can damage your hearing.

**Changes:** `− frequency slider` · `+ switch: whisper, talk, shout` · `+ amplitude arrow`

**Metrics:** f = 300 Hz · A = small · d = ? (talk: medium; shout: big)

**Interaction:** `toggle`: "Whisper", "Talk", "Shout". The trace height, the amplitude arrow and the metric change; the spacing does not.

### Step 4 · Which is higher? · predict

**Title:** Taller waves, or closer waves?

**Scene:** Two smaller screens, one above the other, labelled "A" and "B" on the left. A: big waves, 2 in the window (200 Hz). B: small waves, 6 in the window (600 Hz). At the top: "Which sound has the higher pitch?" (tone `unknown`). After the reveal: the top line becomes "B has the higher pitch" (tone `result`); under A: "louder (taller), lower pitch (fewer waves)"; under B: "softer (shorter), higher pitch (more waves)".

**Body:**

Here are the microphone graphs of two sounds. A has tall waves. B has short waves, packed closer together.

After the reveal:

<b>B</b> is higher. B fits 6 waves into the window and A only 2, so B has three times the frequency. A is <b>louder</b>, because its waves are taller, but it is the lower note.

**Callout (warn):** Loud is not the same as high. A conch shell (shankh) is very loud but deep. A tiny bell can be soft but high. Height of the wave is loudness. Closeness of the waves is pitch.

**Changes:** `− toggle and single screen` · `+ two sounds, A and B` · `~ (after you answer) labels for each`

**Metrics:** f = ? · A = ? · d = ? (after the reveal: f = A 200 Hz, B 600 Hz · A = A is bigger)

**Interaction:** `predict`: "Which sound has the higher pitch?" Choices: (a) "A: its waves are taller" (b) "B: its waves are closer together" ✔ (c) "they have the same pitch" (d) "you can't tell from a graph". Hint for (a): "Taller waves mean a bigger vibration: that's loudness. Pitch is about how many waves fit in the time." Hint for (c): "Count the waves in each window. Do they match?" Hint for (d): "The graph shows how many vibrations happen in 10 ms. That number is the frequency."

### Step 5 · There and back · derive

**Title:** Echo distance: halve the trip

**Scene:** The screens go; the hillside from step 1 comes back without the arcs. An arrow from the walker to the cliff: "there: d" (tone `accent`), and a dashed arrow back: "back: d". At the top a `panel` titled "Echo: there and back": "Sound goes there and back: $2d$", "$2d = v \times t = 343 \times 2 = 686$ m", "$d = 686 \div 2 = 343$ m". The arrow under the ground now reads "d = 343 m".

**Body:**

An echo is sound that has bounced off a hard surface and come back: it is <b>reflected</b>. In the 2 s, your shout went to the cliff and back again. So it travelled <b>twice</b> the distance to the cliff.

In 2 s, sound covers 343 × 2 = 686 m. Half of that is the distance to the cliff: 343 m. As a rule: $d = v \times t \div 2$.

**Callout (warn):** Don't forget to halve. The 686 m is the whole trip, there and back. The echo is also softer than your shout, because some of the energy spreads out and is soaked up on the way. Its pitch stays the same.

**Changes:** `− the two screens` · `+ hillside with there-and-back arrows` · `+ the working`

**Metrics:** f = same as the shout · A = smaller than the shout · d = 343 m

### Step 6 · How close is too close? · explore

**Title:** Why a small room has no echo

**Scene:** The cliff and panel go. A walker (x 70) claps ("clap!") in front of a wall (`rect`, x from 160 to 700 as the distance goes from 5 m to 50 m, 12 units per metre). Arrows go to the wall and back. Under the ground: "d = 20 m". At the top: "the echo comes back after 0.117 s". At the bottom, the verdict: "longer than 0.1 s: you hear a separate echo" (tone `result`) or "shorter than 0.1 s: it blurs into your clap" (tone `error`). The slider moves the wall.

**Body:**

Your ear keeps hold of each sound for about <b>0.1 s</b>. An echo that returns sooner than that runs into the sound you made, and you can't hear it separately. Drag the wall closer and farther.

In 0.1 s sound travels 34.3 m, there and back. So the wall must be at least half that away: <b>about 17 m</b>. That's why you hear echoes in a big empty hall or a well, but not in your bedroom.

**Callout (concept):** In a big hall, sound bounces off many walls, one after another, and the echoes run together into a long boom. This is called reverberation. Curtains, carpets and soft seats soak up sound to stop it.

**Changes:** `− cliff and panel` · `+ wall that moves` · `+ distance slider and verdict`

**Metrics:** f = same as the clap · A = smaller than the clap · d = 20 m (live: 5–50 m)

**Interaction:** `slider`: distance to the wall, 5–50 m in steps of 5 (starts at 20 m). The wall, the arrows, the distance label, the echo time and the verdict update: 5 m → 0.029 s, 10 m → 0.058 s, 15 m → 0.087 s (blurs); 20 m → 0.117 s … 50 m → 0.292 s (separate echo).

### Step 7 · Beyond your ears · insight

**Title:** Infrasound, hearing and ultrasound

**Scene:** The wall goes. A frequency scale (`numberLine`, x 100–700) where each step is 10 times the last: "1 Hz", "10 Hz", "100 Hz", "1000 Hz", "10 000 Hz", "100 000 Hz". Above it, three thick bands (`segment`): "infrasound" (1–20 Hz, muted), "you can hear" (20–20 000 Hz, tone `result`), "ultrasound" (above 20 000 Hz, blue). The ends of the hearing band are labelled "20 Hz" and "20 000 Hz". Under the scale: "elephants, earthquakes", "voices, music", "bats, dolphins, scans". Title at the top: "Frequencies you can hear", and under it "each step along the line is 10 times the frequency".

**Body:**

Young people can hear from about <b>20 Hz to 20 000 Hz</b>. As you get older, the top end comes down.

Sound below 20 Hz is <b>infrasound</b>: elephants rumble to each other with it, and earthquakes make it. Sound above 20 000 Hz is <b>ultrasound</b>: bats and dolphins use it, and doctors use it to see a baby before it is born. You can't hear either, but they are still sound waves.

**Changes:** `− wall and slider` · `+ frequency scale` · `+ infrasound, hearing and ultrasound bands`

**Metrics:** f = you hear 20–20 000 Hz · A = any · d = —

### Step 8 · Echoes at sea · technique

**Title:** Sonar: measuring the sea with echoes

**Scene:** The scale goes. A side view of the sea: water (`rect`, blue, y 120–390), a sea bed (`polygon`, given tone) along the bottom, and a ship (hull `polygon`, cabin `rect`) on the surface at x 80–230. A solid arrow from the ship down to the sea bed and a dashed arrow back up, with the labels "pulse down" and "echo back: 1.2 s". On the right a `panel` titled "Depth by echo": "ultrasound in water: 1500 m/s", "there and back: $1500 \times 1.2 = 1800$ m", "depth $= 1800 \div 2 = 900$ m".

**Body:**

Ships find the depth of the sea with <b>sonar</b>. A device under the ship sends a short pulse of ultrasound down. The pulse bounces off the sea bed, and the ship times the echo.

Sound travels about 1500 m/s in sea water. An echo after 1.2 s means a trip of 1800 m, there and back, so the sea is <b>900 m deep</b>. Bats find insects the same way, and ultrasound scanners use echoes from inside your body.

**Changes:** `− frequency scale` · `+ ship, sea and sea bed` · `+ pulse, echo and working`

**Metrics:** f = above 20 000 Hz (ultrasound) · A = small, but enough · d = 900 m (to the sea bed)

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The microphone screen at 300 Hz (talking), with the amplitude arrow, and under it "Pitch ↔ frequency · Loudness ↔ amplitude · Echo: $d = vt \div 2$".

**Body:**

- <b>Pitch</b> is set by frequency: more vibrations each second, higher note.
- <b>Loudness</b> is set by amplitude: bigger vibrations, louder sound, more energy.
- Loud is not high: the two are separate.
- An <b>echo</b> is reflected sound. It goes there and back, so $d = v \times t \div 2$.
- You hear 20 Hz to 20 000 Hz. Below is infrasound, above is ultrasound.

**Callout (next):** Next: light bounces too. Reflection and how a plane mirror makes an image.

**Changes:** `− the sea` · `+ one sound with its pitch and loudness` · `+ the rules`

**Metrics:** f = sets the pitch · A = sets the loudness · d = v × t ÷ 2

## Recap

- Pitch depends on frequency; a higher frequency gives a higher pitch.
- Loudness depends on amplitude; a bigger amplitude gives a louder sound.
- An echo is a reflected sound: distance = speed × time ÷ 2.
- An echo is heard separately only if the surface is at least about 17 m away.
- Human hearing: about 20 Hz to 20 000 Hz; infrasound is below, ultrasound above.

## Practice

1. One guitar string vibrates 440 times a second and another 220 times. Which note is higher? What is the wavelength of the 440 Hz note in air? — **Answer:** the 440 Hz note; about 0.78 m — _Why:_ more vibrations each second give a higher pitch; $\lambda = 343 \div 440 = 0.78$ m.
2. You clap in front of a tall building and hear the echo 0.5 s later. How far away is the building? — **Answer:** about 86 m — _Why:_ $d = v \times t \div 2 = 343 \times 0.5 \div 2 = 85.75$ m.
3. A ship's sonar pulse comes back from the sea bed after 3 s. Sound travels at 1500 m/s in sea water. How deep is the sea? — **Answer:** 2250 m — _Why:_ $1500 \times 3 = 4500$ m there and back; $4500 \div 2 = 2250$ m.
4. A dog whistle makes sound at 25 000 Hz. Why can a dog hear it but you can't? — **Answer:** it is ultrasound, above the 20 000 Hz top of human hearing — _Why:_ dogs can hear higher frequencies than people; the sound wave is still there, about 343 ÷ 25 000 = 0.014 m (1.4 cm) long.
5. Kabir stands between two cliffs and claps once. He hears one echo after 2 s and another after 3 s. How far apart are the cliffs? — **Answer:** 857.5 m — _Why:_ near cliff: $343 \times 2 \div 2 = 343$ m; far cliff: $343 \times 3 \div 2 = 514.5$ m; he is between them, so $343 + 514.5 = 857.5$ m.

## Visuals needed

- `scope` (new): a microphone screen showing pressure against time for a chosen frequency and amplitude. Until the kit exists: a `rect` screen with a `plot` on a `Frame` (time 0–10 ms).
- `cliff` / `wall`: a rock face and a movable wall from `polygon` and `rect`; sound arcs from `arc`; there-and-back arrows from `segment`.
- `numberLine` with custom labels used as a log scale (1 Hz to 100 000 Hz), thick `segment` bands.
- Ship and sea for sonar: `rect` water, `polygon` sea bed and hull.
- `panel`: echo distance, sonar depth.

## Next up

`reflection`: an echo is sound bouncing back; next you see how light bounces off a mirror, and why your reflection seems to stand behind the glass.
