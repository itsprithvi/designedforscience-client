---
id: electromagnetic-spectrum
module: 05-waves-sound-light
title: 'The electromagnetic spectrum: radio to gamma'
summary: A thermometer placed where there is no colour at all warms up the most. Follow that clue to a whole family of invisible light, from radio waves to gamma rays.
level: beginner
minutes: 9
requires: [wave-speed, dispersion-and-colour]
curricula: [ICSE 10, IGCSE, CBSE 12]
---

# The electromagnetic spectrum: radio to gamma

## Why this matters

Your phone, the TV remote, a microwave oven, a hospital X-ray and sunlight all seem to have nothing in common. In fact they are the same kind of wave, with different wavelengths. It started with a puzzle: a thermometer placed past the red end of a rainbow of colours, where nothing seemed to be, warmed up the most.

## Goals

1. Find invisible light past the red end of the spectrum: infrared (ticks at step 2)
2. Name the seven parts of the electromagnetic spectrum in order (ticks at step 3)
3. Use $c = f\lambda$ to link wavelength and frequency (ticks at step 4)
4. Tell radio waves apart from sound waves (ticks at step 6)
5. Give a use and a danger for each part of the spectrum (ticks at step 7)

## Misconceptions this lesson fixes

- **Where there is no colour there is no light and no energy** → the thermometer past red warms up the most (step 2).
- **X-rays and radio waves are a different kind of thing from light** → they are the same wave with a different wavelength (step 3).
- **Shorter waves travel faster** → every kind travels at $3.00 \times 10^8$ m/s in empty space; shorter waves only come more often (step 4).
- **Radio waves are sound waves** → radio waves cross empty space at the speed of light; a radio turns them into sound (step 6).
- **All radiation is equally harmful** → only the high-frequency end (ultraviolet, X-rays, gamma rays) can damage cells (step 7).

## Metrics (HUD)

| key   | label          | meaning                                        |
| ----- | -------------- | ---------------------------------------------- |
| kind  | Kind of wave   | which part of the spectrum                     |
| speed | Speed in space | how fast it travels through empty space        |
| wl    | Wavelength λ   | distance from one crest to the next            |
| freq  | Frequency f    | how many waves pass each second, in hertz (Hz) |

Checked with python3, with $c = 3.00 \times 10^8$ m/s and $f = c \div \lambda$. Slider examples: FM radio 3 m → $1.0 \times 10^8$ Hz (100 MHz); satellite TV 2.5 cm → $3 \times 10^8 \div 0.025 = 1.2 \times 10^{10}$ Hz; TV remote 940 nm → $3.19 \times 10^{14}$ ($3.2 \times 10^{14}$) Hz; green 550 nm → $5.45 \times 10^{14}$ ($5.5 \times 10^{14}$) Hz; sunburn ultraviolet 300 nm → $1.0 \times 10^{15}$ Hz; X-ray 0.1 nm → $3.0 \times 10^{18}$ Hz; gamma 0.001 nm → $3.0 \times 10^{20}$ Hz. FM 98.3 MHz: $3.00 \times 10^8 \div 98.3 \times 10^6 = 3.052$ m (3.05 m); check $98.3 \times 10^6 \times 3.05 = 2.998 \times 10^8$. Oven 2.45 GHz: $3.00 \times 10^8 \div 2.45 \times 10^9 = 0.1224$ m = 12.2 cm. Radio vs sound: $3.00 \times 10^8 \div 343 = 874\,636$ (about 875 000 times faster). Moon 384 000 km ÷ 300 000 km/s = 1.28 s; at 343 m/s: $384\,000\,000 \div 343 = 1\,119\,534$ s = 12.96 days (about 13 days). Practice: $3.00 \times 10^8 \div 91.1 \times 10^6 = 3.293$ m; $3.00 \times 10^8 \div 550 \times 10^{-9} = 5.45 \times 10^{14}$ Hz.

## Storyboard

### Step 1 · Past the red end · problem

**Title:** Is there anything past the red?

**Scene:** A strip of colours on a wall (`rect`s, x 120–480, y 280–330), violet on the left to red on the right (60 units each; tones `unknown`, `blue`, `result`, `given`, `accent`, `error`). Past the red end, a dark patch (`rect`, dashed outline, x 480–680) with "no colour" inside. Labels under the strip: "violet" (left end) and "red" (right end). Three thermometers (`rect` tube, `counter` bulb, `rect` red column) stand with their bulbs in the strip: in blue (x 210), in red (x 450) and past red (x 530), all reading the same; labels under them "in blue", "in red", "past red". Top text: "Which thermometer warms up the most?" (tone `unknown`).

**Body:**

In 1800 the astronomer William Herschel spread sunlight into its colours with a prism. He put thermometers in the colours to measure how much each one warmed them.

As a check, he put one more thermometer just past the red end, where there was no colour at all. <b>Which thermometer warms up the most?</b>

**Changes:** `+ strip of colours on a wall` · `+ dark patch past red` · `+ three thermometers`

**Metrics:** kind = ? · speed = ? · wl = ? · freq = ?

### Step 2 · Which one warms most? · predict

**Title:** Which thermometer warms up the most?

**Scene:** As step 1. After the reveal: the red columns rise: a little in blue, more in red, most past red. Labels above them: "a little", "more", "the most" (the last tone `error`). The words in the dark patch become "infrared" (tone `error`).

**Body:**

The sunlight falls on the wall for a few minutes. Which thermometer rises the most?

After the reveal:

The thermometer <b>past red</b> warms the most. Something you can't see is falling there and carrying energy: light whose waves are longer than red's. It is called <b>infrared</b>, meaning "below red". Your eyes can't see it, but your skin feels it as warmth.

**Callout (insight):** You have met infrared before: it is the warmth you feel from a fire or a cup of tea without touching it.

**Changes:** `~ the question` · `~ (after you answer) the thermometers rise` · `~ (after you answer) the dark patch is named infrared`

**Metrics:** kind = ? · speed = ? · wl = ? · freq = ? (after the reveal: kind = infrared, past red)

**Interaction:** `predict`: "Which thermometer warms up the most?" Choices: (a) "the one in blue" (b) "the one in red" (c) "the one past red, where you see no colour" ✔ (d) "none of them: they all stay the same". Hint for (a): "Blue light warms it a little, but red warms it more. And one thermometer rises even more than that." Hint for (b): "Red warms it more than blue does. But one rises even more, where you see no colour at all." Hint for (d): "Light carries energy, like the sunshine that warms you on a winter morning. The thermometers soak it up and warm."

### Step 3 · The whole family · explore

**Title:** Seven kinds of light, one family

**Scene:** The wall goes. Across the top, a strip of seven bands (`rect`s, x 50–750, y 90–140, 100 units each) with names under them: "radio", "microwaves", "infrared", "visible", "ultraviolet", "X-rays", "gamma". The visible band is filled with the six colours; the chosen band is shaded. Under the strip, at the left "← longer waves, lower frequency" and at the right "shorter waves, higher frequency →". Below, a wave (`polygon`, open) from x 60 to 740 whose drawn wavelength shrinks from radio to gamma, with the note "drawn wavelengths not to scale". At the bottom: the example ("infrared: TV remote") and "λ = 940 nm, f = 3.2 × 10¹⁴ Hz".

**Body:**

Infrared is not alone. Past violet there is <b>ultraviolet</b>, "beyond violet". With radio waves, microwaves, X-rays and gamma rays they make one family: the <b>electromagnetic spectrum</b>. Drag the slider through it.

They are all the same kind of wave as light. Only the wavelength changes: radio waves can be metres long, gamma rays smaller than an atom. A nanometre (nm) is a billionth of a metre, $10^{-9}$ m.

**Callout (concept):** Visible light, from 400 nm (violet) to 700 nm (red), is a tiny slice of the family: the only part your eyes can see.

**Changes:** `− wall and thermometers` · `+ the seven kinds in a strip` · `+ a wave that shortens` · `+ slider`

**Metrics:** kind = infrared · speed = ? · wl = 940 nm · freq = $3.2 \times 10^{14}$ Hz (live: radio 3 m, $1.0 \times 10^8$ Hz · microwaves 2.5 cm, $1.2 \times 10^{10}$ Hz · infrared 940 nm, $3.2 \times 10^{14}$ Hz · visible 550 nm, $5.5 \times 10^{14}$ Hz · ultraviolet 300 nm, $1.0 \times 10^{15}$ Hz · X-rays 0.1 nm, $3.0 \times 10^{18}$ Hz · gamma 0.001 nm, $3.0 \times 10^{20}$ Hz)

**Interaction:** `slider`: kind, 0 (radio) to 6 (gamma) in steps of 1, starting at 2 (infrared). The shaded band, the wave's colour and wavelength, the example and the metrics update. Examples: radio "FM radio", microwaves "satellite TV dish", infrared "TV remote", visible "green light", ultraviolet "sunburn", X-rays "bone X-ray", gamma "radioactive atoms".

### Step 4 · Same speed for all · derive

**Title:** Why shorter waves come more often

**Scene:** The wave and the example go; the strip stays with radio shaded. Below it, a `panel` (x 160, w 480) titled "Use $c = f\lambda$": "FM station: $f = 98.3$ MHz $= 98.3 \times 10^6$ Hz", "$\lambda = c \div f$", "$= 3.00 \times 10^8 \div 98.3 \times 10^6$", "$\lambda = 3.05$ m".

**Body:**

Every kind in the family travels through empty space at the same speed, the speed of light: $c = 3.00 \times 10^8$ m/s, or 300 000 km/s. So the wave equation $v = f\lambda$ becomes <b>$c = f\lambda$</b>.

The speed is fixed, so a shorter wavelength must come with a higher frequency. Halve the wavelength and twice as many waves pass each second. For a radio station at 98.3 MHz (1 MHz, a megahertz, is a million hertz), each wave is 3.05 m long.

**Callout (tip):** Check it: $98.3 \times 10^6\ \text{Hz} \times 3.05\ \text{m} = 3.00 \times 10^8$ m/s. Hz × m is "per second" × metres: m/s.

**Changes:** `− the wave and the example` · `+ worked example for an FM station`

**Metrics:** kind = radio · speed = $3.00 \times 10^8$ m/s · wl = 3.05 m · freq = 98.3 MHz

### Step 5 · A microwave oven · technique

**Title:** How long are the waves in a microwave oven?

**Scene:** The strip stays with microwaves shaded. Below, left: a microwave oven (`rect` body x 70–370, y 210–390, a door window `rect` with a short wave drawn inside, a control column with two knobs). Right: a `panel` (x 410, w 360) titled "Your turn": "$f = 2.45$ GHz $= 2.45 \times 10^9$ Hz", "$\lambda = c \div f$", "$\lambda = ?$". After the answer the last line becomes "$= 3.00 \times 10^8 \div 2.45 \times 10^9$" and a new line "$\lambda = 0.122$ m $= 12.2$ cm".

**Body:**

A microwave oven fills its box with microwaves at 2.45 GHz. One gigahertz (GHz) is a thousand million hertz, $10^9$ Hz. Use $\lambda = c \div f$ to find the wavelength.

After the answer:

$\lambda = 3.00 \times 10^8 \div 2.45 \times 10^9 = 0.122$ m, about <b>12 cm</b>: roughly the width of your hand. The oven's metal walls and the mesh in the door keep the waves inside.

**Changes:** `− FM working` · `+ microwave oven` · `+ your-turn panel`

**Metrics:** kind = microwaves · speed = $3.00 \times 10^8$ m/s · wl = ? · freq = $2.45 \times 10^9$ Hz (after the answer: wl = 12.2 cm)

**Interaction:** `input`: "The waves in the oven are … cm long." Answer 12.24, tolerance 0.3 (12, 12.2 and 12.24 are accepted). Hint for 0.12 or 0.122: "That is in metres. There are 100 cm in a metre." Hint for 1.22 or 122: "Check the powers of ten: $10^8 \div 10^9 = 10^{-1}$, so the answer in metres is about 0.1." Any other answer: "Work out $3.00 \times 10^8 \div (2.45 \times 10^9)$ to get metres, then multiply by 100 for centimetres."

### Step 6 · Radio is not sound · insight

**Title:** Radio waves are not sound waves

**Scene:** The strip and the oven go. Two lanes. Top (y 130): a loudspeaker (`polygon`) with a sound wave drawn as bunched and spread lines (`segment`s, x 150–520) and on the right "sound: 343 m/s" and "needs air". Bottom (y 290): a radio mast (`polygon` with cross bars) with a radio wave (`polygon`, open, sine) from x 150 to 520 and on the right "radio: $3.00 \times 10^8$ m/s" and "crosses empty space". At the bottom: "Moon to Earth: radio 1.28 s · sound never".

**Body:**

Radio waves are part of the light family, not sound. A radio set catches them, and its loudspeaker turns the message they carry into sound.

Sound needs air and moves at 343 m/s. Radio waves need nothing and move at $3.00 \times 10^8$ m/s, about 875 000 times faster. Radio signals from the Moon, 384 000 km away, reach Earth in 1.28 s. That is how India talked to Chandrayaan-3.

**Callout (warn):** Radio waves are not a kind of sound. You can't hear them, and they cross empty space, where sound can't go at all.

**Changes:** `− strip and oven` · `+ sound lane` · `+ radio lane`

**Metrics:** kind = radio, not sound · speed = $3.00 \times 10^8$ m/s (sound: 343 m/s) · wl = 3.05 m · freq = 98.3 MHz

### Step 7 · Uses and dangers · insight

**Title:** What each kind is used for, and when to take care

**Scene:** The lanes go. A `table` (x 25, columns 140, 320, 290): "Kind | Used for | Take care"; rows: "Radio | FM radio, TV, walkie-talkies | safe at everyday strengths", "Microwaves | ovens, Wi-Fi, phones, satellite TV | heats water, so it can burn", "Infrared | TV remotes, heaters, night cameras | too much burns the skin", "Visible | seeing, cameras, optical fibres | very bright light hurts eyes", "Ultraviolet | checking banknotes, killing germs | sunburn, eye damage", "X-rays | bone pictures, airport bag checks | damages cells: small doses", "Gamma rays | cancer treatment, sterilising | damages cells: lead shields". Under the table: "higher frequency → more energy to one tiny spot".

**Body:**

Each part of the family has its uses. The higher the frequency, the more energy the wave can deliver to one tiny spot.

Radio waves, microwaves, infrared and visible light can warm things, but they can't break up the molecules in your cells. <b>Ultraviolet, X-rays and gamma rays can.</b> That is why you wear sunscreen, and why the person taking your X-ray steps behind a screen.

**Callout (tip):** Sunscreen blocks ultraviolet. Window glass blocks much of it too, which is why you rarely get sunburnt indoors.

**Changes:** `− lanes` · `+ table of uses and dangers`

**Metrics:** kind = all seven · speed = $3.00 \times 10^8$ m/s · wl = metres (radio) to under 0.01 nm (gamma) · freq = low (radio) to high (gamma)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The strip of seven bands with the two arrows under it, and below in large type "$c = f\lambda$" and "every kind: $c = 3.00 \times 10^8$ m/s in empty space".

**Body:**

- Past red is invisible <b>infrared</b>; past violet is <b>ultraviolet</b>.
- The <b>electromagnetic spectrum</b>, longest waves first: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.
- All travel through empty space at $c = 3.00 \times 10^8$ m/s, so <b>$c = f\lambda$</b>: shorter waves have higher frequencies.
- Radio waves are not sound: they need no air and travel about 875 000 times faster.
- Ultraviolet, X-rays and gamma rays can damage cells; the lower frequencies can only warm.

**Callout (next):** Next module: electricity and magnetism. Later you will find out what is waving in an electromagnetic wave.

**Changes:** `− table` · `+ the strip and the rule`

**Metrics:** kind = radio to gamma · speed = $3.00 \times 10^8$ m/s · wl = metres to under 0.01 nm · freq = $c \div \lambda$

## Recap

- Infrared lies past red and ultraviolet past violet; both are invisible.
- The electromagnetic spectrum: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.
- All travel at $c = 3.00 \times 10^8$ m/s in empty space and obey $c = f\lambda$.
- Radio waves are electromagnetic, not sound.
- High-frequency waves (UV, X-rays, gamma) can damage cells.

## Practice

1. Put these in order, longest wavelength first: X-rays, radio waves, visible light, microwaves. — **Answer:** radio waves, microwaves, visible light, X-rays — _Why:_ that is their order along the spectrum, from long waves to short.
2. An FM station broadcasts at 91.1 MHz. What is the wavelength of its radio waves? — **Answer:** 3.29 m — _Why:_ $\lambda = c \div f = 3.00 \times 10^8 \div 91.1 \times 10^6 = 3.29$ m.
3. Green light has a wavelength of 550 nm. What is its frequency? — **Answer:** $5.45 \times 10^{14}$ Hz — _Why:_ $f = c \div \lambda = 3.00 \times 10^8 \div 550 \times 10^{-9} = 5.45 \times 10^{14}$ Hz.
4. Which part of the spectrum is used by (a) a TV remote, (b) a hospital picture of a broken bone, and (c) which part gives you sunburn? — **Answer:** (a) infrared, (b) X-rays, (c) ultraviolet — _Why:_ remotes flash infrared, X-rays pass through flesh but not bone, and ultraviolet damages skin cells.
5. Mission control sends a radio command to a rover on the Moon, 384 000 km away. How long does it take to arrive? If sound could travel through space at 343 m/s, how long would a shouted command take? — **Answer:** 1.28 s by radio; about 13 days for sound — _Why:_ 384 000 km ÷ 300 000 km/s = 1.28 s; 384 000 000 m ÷ 343 m/s = 1 119 534 s, and ÷ 86 400 s per day = 13.0 days (in fact sound can't cross empty space at all).

## Visuals needed

- Spectrum strip (new): seven labelled bands in order, the visible band filled with the six colours, one band shaded. Until the kit exists: `rect`s and `text`.
- `wave` (planned for `physics-2d`): a sine wave whose drawn wavelength changes, coloured by kind. Until the kit exists: an open `polygon` sampled along the wave.
- `thermometer` (planned for `physics-2d`): tube, bulb and liquid column that rises. Until the kit exists: `rect`s and a `counter` bulb.
- Microwave oven, loudspeaker and radio mast: simple `rect`s and `polygon`s.
- `table`: uses and dangers of each kind.

## Next up

`electric-charge`: the next module starts with electric charge; much later, `electromagnetic-waves` shows that every wave in this spectrum is a ripple of electric and magnetic fields.
