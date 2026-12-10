---
id: sound
module: 05-waves-sound-light
title: 'Sound: a pressure wave in the air'
summary: Ring a temple bell and a friend far away hears it a moment later. Does air rush from the bell to her ear? Zoom in on the air and watch what really travels.
level: beginner
minutes: 8
requires: [wave-speed, particle-model]
curricula: [CBSE 8, CBSE 9, ICSE 9, TN 8, IGCSE]
---

# Sound: a pressure wave in the air

## Why this matters

Ring a temple bell and your friend, 343 m away down the street, hears it about 1 s later. Something crossed that gap. It can't be a wind blowing from the bell, because she feels no wind. Seeing what really travels explains why there is no sound in space, why whales can hear each other across an ocean, and how fast sound goes.

## Goals

1. Say that every sound starts with something vibrating (ticks at step 2)
2. Describe sound as a longitudinal wave of compressions and rarefactions in the air (ticks at step 4)
3. Explain why sound needs a material to travel through (ticks at step 5)
4. Compare the speed of sound in air, water and steel, and work it out from a measurement (ticks at step 7)

## Misconceptions this lesson fixes

- **Sound is air flowing from the source to your ear** → each air particle only moves back and forth; the bunches travel on (steps 3–4).
- **Sound can travel through empty space** → pump the air out of a jar and the bell goes silent, though you still see it ringing (step 5).
- **Sound travels slowest through solids, because they are harder to get through** → it is fastest in solids: about 6000 m/s in steel, 343 m/s in air (step 6).
- **Sound arrives at the same moment you see what made it** → light arrives almost at once; sound takes 1 s for every 343 m (step 7).

## Metrics (HUD)

| key    | label           | meaning                                 |
| ------ | --------------- | --------------------------------------- |
| vib    | What vibrates   | the thing that is moving back and forth |
| medium | Travels through | the material that carries the sound     |
| speed  | Speed of sound  | how far the sound travels each second   |

Checked values (python3): bell 343 m away, heard after 343 ÷ 343 = 1.0 s. Air particles in steps 3–4 (slowed down a lot): each layer moves $12\sin\!\big(2\pi(t - d/200)\big)$ scene units once the wave reaches it, where $d$ is its distance from the bell's rim in scene units; the wave front is at $d = 200t$, so the bunches move 200 units each second and are 200 units apart (one wavelength). At $t = 3$ s, compressions at $d = 200$ and 400 (scene x 310 and 510), rarefactions at $d = 100$, 300 and 500 (x 210, 410, 610). Speeds (standard values, to 2 significant figures for water and steel): air 343 m/s at 20 °C, water about 1500 m/s, steel about 6000 m/s; time to cross 1 km: 1000 ÷ 343 = 2.92 s (2.9 s), 1000 ÷ 1500 = 0.67 s, 1000 ÷ 6000 = 0.17 s. Cracker: 686 m ÷ 2.0 s = 343 m/s; light takes $686 \div (3.00 \times 10^8) = 2.3 \times 10^{-6}$ s. Tuning fork 256 Hz: $\lambda = 343 \div 256 = 1.34$ m. Practice: 343 × 3 = 1029 m; 1500 × 0.2 = 300 m; 343 ÷ 512 = 0.67 m; railing 100 m: steel 100 ÷ 6000 = 0.017 s, air 100 ÷ 343 = 0.29 s, gap 0.27 s.

## Storyboard

### Step 1 · A temple bell · problem

**Title:** What travels from the bell to your ear?

**Scene:** A temple bell (`polygon`, given tone) hanging from a beam on the left (x 110), with its clapper. Faint dashed sound arcs (`arc`) spread out to the right. Meera (`counter`, style `person`, labelled "Meera") stands on the right (x 700). A double arrow between them at the bottom: "343 m". Next to Meera: "hears it 1 s later". At the top: "What travels from the bell to Meera's ear?" (tone `unknown`).

**Body:**

Ring a temple bell. Meera is 343 m down the street. About <b>1 s</b> later, she hears it.

Something has crossed the gap between the bell and her ear. She feels no wind from the bell. So what travelled, and how?

**Changes:** `+ temple bell, ringing` · `+ Meera, 343 m away` · `+ the question`

**Metrics:** vib = ? · medium = ? · speed = ?

### Step 2 · Feel the buzz · explore

**Title:** Every sound starts with a vibration

**Scene:** Meera, the distance and the question go; the bell moves to the middle-left (x 220). A `toggle` picks:

- **Ringing:** faint ghost copies of the bell (alpha 0.35), a little wider and a little narrower, show its rim vibrating; small red double arrows at the rim; dashed sound arcs spread out to the right. Label: "the rim vibrates: sound".
- **Hand on the bell:** a hand (`polygon`) touches the rim; no ghosts, no arcs. Label: "the rim is still: silence".

On the right, a list (`text`): "Every sound starts with a vibration:", "bell → its metal rim", "tabla → the drum skin", "sitar → a string", "your voice → your vocal cords".

**Body:**

Touch a ringing bell and you feel it buzzing. Hold it still and the sound stops at once. Switch between the two.

The rim of the bell is <b>vibrating</b>: moving back and forth very fast, hundreds of times each second. Every sound starts like this. A drum skin, a guitar string and the vocal cords in your throat all vibrate.

**Callout (tip):** Put your fingers on your throat and hum. The buzz you feel is your vocal cords vibrating.

**Changes:** `− Meera and the distance` · `+ switch: ringing or held` · `+ list of sound makers`

**Metrics:** vib = the bell's rim · medium = ? · speed = ? (held: vib = nothing)

**Interaction:** `toggle`: "Ringing", "Hand on the bell". The ghosts, the arrows, the sound arcs, the hand, the label and the metrics swap.

### Step 3 · Zoom into the air · explore

**Title:** The air passes on each push

**Scene:** The bell and the list go. A zoomed-in, slowed-down view: the bell's rim is a tall bar (`rect`, x about 100, y 135–285) on the left. To its right, rows of air particles (`counter`, r 4, blue): 6 rows of 40, 15 units apart. One particle in the top row (x 250) is red, with a red back-and-forth double arrow above it, centred on its home spot. At the top: "slowed down a lot: t = 0 s". At the bottom: "Each particle moves back and forth. The bunches move on." The slider changes the time: the rim moves right and left once each second, and the bunches it makes travel to the right, 200 units each second.

**Body:**

Zoom right in on the air and slow everything down. The particles of air, which you met in the particle model, are shown as dots. Drag the time slider.

Each time the rim moves right, it <b>squashes</b> the air next to it. Those particles push on their neighbours, which push on theirs. When the rim moves back, the air spreads out again. The bunches travel away from the bell, but the red particle only moves back and forth around its home.

**Callout (warn):** Sound is not air blowing from the bell to your ear. Each bit of air stays close to home. What travels is the push, and the energy it carries.

**Changes:** `− the bell and the list` · `+ zoom: the rim and the air particles` · `+ time slider`

**Metrics:** vib = the bell, then the air · medium = air · speed = ?

**Interaction:** `slider`: time, 0–3 s in steps of 0.25 s (starts at 0 s). The rim, every particle and the clock update live. At 0 s all the air is evenly spread; by 3 s the bunches fill the stage.

### Step 4 · Squashed and stretched · insight

**Title:** Compressions and rarefactions

**Scene:** The air at t = 3 s, still. Labels above the particles at x 310 and 510: "compression"; below the particles at x 410 and 610: "rarefaction". A double arrow above, from 310 to 510: "wavelength λ: compression to compression". Under the particles, a pressure graph (`plot`, x 110–750) that peaks under each compression and dips under each rarefaction, with a dashed line for normal air pressure and the label "air pressure". The graph stops at the front of the wave (x 710): beyond it the air has not been disturbed yet.

**Body:**

Where the particles are squashed together is a <b>compression</b>: the air pressure there is a little higher than normal. Where they are spread out is a <b>rarefaction</b>: the pressure is a little lower.

The particles move back and forth along the way the sound travels, like the slinky in the first lesson. So sound is a <b>longitudinal wave</b>: a travelling pattern of high and low pressure.

**Callout (insight):** Draw the pressure and you get a curve with crests and troughs. So sound has a wavelength (compression to compression) and a frequency (compressions arriving each second), and $v = f\lambda$ works for it.

**Changes:** `~ slider goes, the air stays at 3 s` · `+ compression and rarefaction labels` · `+ pressure graph`

**Metrics:** vib = the bell, then the air · medium = air · speed = ?

### Step 5 · The bell in a jar · predict

**Title:** What if there is no air?

**Scene:** The air goes. A glass bell jar (`polygon` outline, dome, muted) on a base plate. Inside, an electric bell (a `circle` gong with a small hammer `segment`) and about 20 air particles (`counter`, r 5). A pipe runs from the base to a vacuum pump (`rect`, labelled "pump") on the right. Dashed sound arcs leave the jar. At the top: "Pump the air out. What do you hear?" (tone `unknown`). After the reveal: only 3 particles are left in the jar, the arcs outside are gone, the hammer still shows ghost copies (alpha 0.35) as it hits the gong, and the labels read "you still see the hammer hitting" and "almost silent".

**Body:**

Put an electric bell inside a glass jar and switch it on. You hear it ringing. Now a pump slowly sucks the air out of the jar.

After the reveal:

The ringing <b>fades away</b> until you can hardly hear it, even though you can still see the hammer hitting the bell. With no particles to push on, the vibration has nothing to pass along. Sound needs a material, called a <b>medium</b>, to travel through.

**Callout (warn):** Space is silent. Between the planets there is almost no air at all, so the loud explosions in space films could never be heard. Astronauts talk by radio, which is a kind of light and needs no air.

**Changes:** `− the zoomed air` · `+ bell inside a glass jar, pump` · `~ (after you answer) the air is pumped out`

**Metrics:** vib = the bell · medium = air · speed = ? (after the reveal: medium = needs a material: no sound in empty space)

**Interaction:** `predict`: "As the air is pumped out, the ringing…" Choices: (a) "gets louder, because nothing is in the way" (b) "stays the same: sound goes through anything" (c) "fades away to almost nothing" ✔ (d) "turns into a higher note". Hint for (a): "The air isn't in the way. It is what carries the sound. Who passes on the push if it's gone?" Hint for (b): "Sound is particles pushing on particles. With no particles there is nothing to push." Hint for (d): "The bell still vibrates the same number of times each second. The question is whether anything carries it to you."

### Step 6 · Air, water or steel · explore

**Title:** Sound is fastest in solids

**Scene:** The jar goes. A strip at the top (`rect`, x 60–740, y 70–110) labelled "1 km of air". On the left, a zoom circle (`circle`, centre (170, 250), r 80) showing the particles of the chosen material. On the right: "speed: 343 m/s" and "time to cross 1 km: 2.9 s". At the bottom, a time bar (`segment`, thick) on a `numberLine` from 0 s to 3 s, its length the time to cross 1 km. A `toggle` picks the material:

- **Air:** 8 particles far apart; strip blue and faint; 343 m/s; 2.9 s.
- **Water:** about 19 particles touching, jumbled; strip blue; about 1500 m/s; 0.67 s.
- **Steel:** 25 particles in neat rows, nearly touching; strip grey; about 6000 m/s; 0.17 s.

**Body:**

Sound can travel through water and through solids too. Whales hear each other across an ocean, and you can hear a train coming through the rails. Switch between air, water and steel.

The closer and more tightly held the particles are, the faster each push is passed on. Sound crosses 1 km of air in about 3 s, but 1 km of steel in less than <b>a fifth of a second</b>.

**Callout (warn):** Sound is not slowed down by solids because they are "harder to get through". It is the other way round: about 343 m/s in air, about 1500 m/s in water and about 6000 m/s in steel.

**Changes:** `− the jar` · `+ switch: air, water or steel` · `+ particles, speed and time bar`

**Metrics:** vib = the bell · medium = air · speed = 343 m/s (water: about 1500 m/s; steel: about 6000 m/s)

**Interaction:** `toggle`: "Air", "Water", "Steel". The strip, the particles, the speed, the time and the time bar update.

### Step 7 · Clock the bang · derive

**Title:** Measuring the speed of sound

**Scene:** The strip, the zoom and the bar go. At the top left a cracker's flash (`polygon` star, given tone) at x 100; on the right a watcher (`counter`, style `person`) at x 700; a double arrow between them: "686 m". Two arrows from the flash to the watcher: "light: about 0.000 002 s" and, dashed, "sound: 2.0 s". Below, a `panel` titled "Speed = distance ÷ time": "$v = 686\ \text{m} \div 2.0\ \text{s} = 343\ \text{m/s}$", "Meera's bell: $343\ \text{m} \div 343\ \text{m/s} = 1\ \text{s}$", "A 256 Hz tuning fork: $\lambda = v \div f$", "$= 343 \div 256 = 1.34\ \text{m}$".

**Body:**

On Diwali, a cracker goes off 686 m away. You see the flash at once: light is so fast it takes about 0.000 002 s. The bang arrives <b>2.0 s later</b>. So sound covers 686 m in 2.0 s: 686 ÷ 2.0 = 343 m/s.

That is why Meera heard the bell 1 s late. And now $v = f\lambda$ works for sound: a tuning fork vibrating 256 times a second makes sound waves 343 ÷ 256 = 1.34 m long.

**Callout (concept):** Sound travels at about 343 m/s in air at 20 °C. It is a little slower in cold air and faster in warm air, but 343 m/s is the value to use.

**Changes:** `− the materials` · `+ flash, watcher and 686 m` · `+ the working`

**Metrics:** vib = the cracker, then the air · medium = air · speed = 343 m/s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The air particles at t = 3 s with the "compression" and "rarefaction" labels come back, and under them the line "Sound: a pressure wave that needs a material."

**Body:**

- Every sound starts with something <b>vibrating</b>.
- The vibration squashes and stretches the air: <b>compressions</b> and <b>rarefactions</b> travel outward.
- Sound is a <b>longitudinal</b> wave. Each particle only moves back and forth.
- Sound needs a <b>medium</b>. There is no sound in empty space.
- Speed: about 343 m/s in air, 1500 m/s in water, 6000 m/s in steel.

**Callout (next):** Next: what makes a sound high or low, loud or soft, and how an echo can tell you how far away a cliff is.

**Changes:** `− flash and panel` · `+ the air pattern and the rule`

**Metrics:** vib = the bell, then the air · medium = air, water or a solid · speed = 343 m/s in air

## Recap

- Sound is made by vibrations.
- Sound is a longitudinal wave of compressions (high pressure) and rarefactions (low pressure).
- The air particles move back and forth; the energy travels on.
- Sound needs a medium; it can't cross empty space.
- Speed of sound: about 343 m/s in air, 1500 m/s in water, 6000 m/s in steel.

## Practice

1. You see lightning and hear its thunder 3 s later. How far away was the lightning? — **Answer:** about 1029 m, roughly 1 km — _Why:_ the light arrives almost at once, so distance = 343 m/s × 3 s = 1029 m.
2. A diver taps a rock underwater. Another diver hears it 0.2 s later. Sound travels at about 1500 m/s in water. How far apart are they? — **Answer:** 300 m — _Why:_ distance = speed × time = 1500 × 0.2 = 300 m.
3. A tuning fork vibrates 512 times a second. What is the wavelength of its sound in air? — **Answer:** about 0.67 m — _Why:_ $\lambda = v \div f = 343 \div 512 = 0.67$ m.
4. Why can't astronauts on a spacewalk hear each other shout, even if they are 1 m apart? — **Answer:** there is no air between them — _Why:_ sound is passed on by particles pushing particles; empty space has no particles to carry it.
5. Riya taps one end of a 100 m steel railing. Arjun, at the other end with his ear near the railing, hears two taps. Explain why, and find the time between them. — **Answer:** one tap comes through the steel, one through the air; about 0.27 s apart — _Why:_ steel: 100 ÷ 6000 = 0.017 s; air: 100 ÷ 343 = 0.29 s; 0.29 − 0.017 ≈ 0.27 s.

## Visuals needed

- `particles` (planned for `physics-2d`): rows of air particles that move back and forth to show a longitudinal wave with compressions and rarefactions, driven by a time value; packed particles for liquids and solids. Until the kit exists: `counter`s positioned by the lesson code.
- `bell` (new): a temple bell with clapper, ghost copies for vibration, and a small electric bell for the bell jar. Until the kit exists: `polygon`s, `circle` and `segment`.
- Bell jar and pump: `polygon` dome, `rect` pump, `segment` pipe.
- `arc`: sound spreading out.
- `plot`: the pressure graph under the particles.
- `numberLine` + thick `segment`: time to cross 1 km.
- `panel`: speed from the cracker, and wavelength of a tuning fork.

## Next up

`pitch-loudness-echo`: a faster vibration gives a higher note, a bigger one a louder sound, and a sound bounced back from a cliff tells you how far away it is.
