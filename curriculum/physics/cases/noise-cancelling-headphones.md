---
id: noise-cancelling-headphones
module: cases
category: tech
uses: [superposition, wave-speed]
title: Silence made from sound
summary: Noise-cancelling headphones fight a hum by playing more sound. Find out what they must play, how precisely it must be timed, and why voices still get through.
level: intermediate
minutes: 6
requires: []
---

# Silence made from sound

## Why this matters

On a plane or a bus, a low engine hum never stops. Noise-cancelling headphones make it vanish, not by blocking it but by adding a second sound. Two ideas from the course explain how: waves that meet add up, and a wave's speed, frequency and wavelength are tied together by $v = f\lambda$.

## Metrics (HUD)

| key   | label        | meaning                                                           |
| ----- | ------------ | ----------------------------------------------------------------- |
| lam   | Wavelength λ | wavelength of the hum in air                                      |
| T     | Period $T$   | time for one cycle of the hum                                     |
| delay | Delay        | how far the anti-noise lags behind the hum                        |
| amp   | You hear     | amplitude of hum + anti-noise, as a multiple of the hum's own $A$ |

Checked with python3: sound in air 343 m/s; hum 100 Hz (a typical engine or air-conditioner drone): $\lambda = 343 \div 100 = 3.43$ m, $T = 1 \div 100 = 0.01$ s $= 10$ ms, half a period 5 ms (half a wavelength 1.715 m). Anti-noise = the hum delayed by $d$: phase difference $\varphi = 360° \times d \div 10$ ms; amplitude of the sum $2A|\cos(\varphi/2)|$: $d = 0 \to 2.0A$, 1 → 1.90A, 2.5 → 1.41A, 4 → 0.62A, 5 → 0, 6 → 0.62A, 8 → 1.62A, 10 → 2.0A. Late by 0.1 ms (sound moves $343 \times 0.0001 = 3.4$ cm): left over $2A\sin(180° \times f \times 0.0001)$: 100 Hz ($\lambda$ 3.43 m) 0.063A (6%); 500 Hz (0.69 m) 0.31A (31%); 2000 Hz (0.17 m) 1.18A (118%).

## Storyboard

Stage throughout: three graphs stacked on the left on the same scale (each x 130–530, time 0 to 20 ms, two periods of the hum; heights −2.2A to +2.2A): "hum" (tone `accent`), "anti-noise" (tone `blue`), "you hear" (tone `result`), with names to their left and dashed rest lines; time labels "0, 5, 10, 15, 20 ms" under the bottom graph. The right column (x 570–780) holds the headphone picture, the working or readouts. Model: the hum is one steady note; the anti-noise has the same frequency and amplitude, and only its timing changes.

### Step 1 · A steady hum · problem

**Title:** How can sound cancel sound?

**Scene:** The hum graph. The anti-noise graph is a dashed rest line with "?" (tone `unknown`); the "you hear" graph shows "?" too. Right: a headphone cup (`rect`) with its cushion, a microphone (`counter`, tone `given`) on the outside labelled "microphone", a speaker (small `polygon`) inside labelled "speaker inside", "ear" beyond the cushion, and an arrow "hum" coming in from the left. Above: "hum: about 100 Hz".

**Body:**

A plane's engines fill the cabin with a low hum, about <b>100 Hz</b>. Noise-cancelling headphones have a microphone outside each cup that listens to the hum, and the speaker inside plays an extra sound, the <b>anti-noise</b>.

Your ear gets hum + anti-noise. What must the speaker play so that the two add up to silence?

**Changes:** `+ the hum` · `+ headphone cup: microphone and speaker` · `+ anti-noise: ?`

**Metrics:** lam = ? · T = ? · delay = ? · amp = ?

### Step 2 · What to play · predict

**Title:** What should the speaker play?

**Scene:** As step 1. After the reveal: the anti-noise graph shows the hum turned upside down (crest where the hum has a trough), and the "you hear" graph is flat, labelled "silence" (tone `result`).

**Body:**

Remember superposition: where two waves meet, their displacements add, $y = y_1 + y_2$.

**Interaction:** `predict`

- Question: "To cancel the hum, the speaker should play…"
- "The same hum, in step with it" — hint: "In step, crest meets crest: the waves add to twice the amplitude. The hum gets louder."
- "A different, higher note" — hint: "A different frequency drifts in and out of step with the hum, so it can't cancel it all the time. You'd hear both."
- "The same hum, upside down: a crest where the hum has a trough" ✓
- "Nothing: the cushions block it" — hint: "Soft cushions block high sounds well, but a low hum has a long wavelength and gets through them. That's why the speaker is needed."

**After the reveal:** "<b>The same hum, upside down.</b> Crest meets trough everywhere, so $y_1 + y_2 = 0$: silence at your ear."

**Changes:** `~ (after you answer) the anti-noise and what you hear`

**Metrics:** lam = ? · T = ? · delay = ? · amp = ? (after the reveal: amp = 0 × A)

### Step 3 · Half a period · derive

**Title:** Flipped means delayed by half a period

**Scene:** − headphone picture. Graphs: hum; anti-noise = the hum delayed by 5 ms, with a double arrow "5 ms" between a crest of the hum and the matching crest of the anti-noise; you hear: flat. Right: a `panel` "The hum": "$\lambda = \dfrac{v}{f} = \dfrac{343}{100} = 3.43$ m", "$T = \dfrac{1}{f} = \dfrac{1}{100}$ s $= 10$ ms", "delay $= \dfrac{T}{2} = 5$ ms" (highlighted).

**Body:**

A steady wave turned upside down looks the same as the wave <b>delayed by half a period</b>. For the hum, $T = \frac{1}{f} = \frac{1}{100}$ s $= 10$ ms, so the anti-noise must lag by 5 ms.

In air, $\lambda = \frac{v}{f} = \frac{343}{100} = 3.43$ m. Half a period is half a wavelength, 1.7 m: crest meets trough.

**Callout (concept):** Phase difference $\varphi = 360° \times \frac{5}{10} = 180°$: in the superposition lesson, that is exactly when two equal waves cancel.

**Changes:** `− headphone picture` · `+ the 5 ms delay` · `+ λ and T worked out`

**Metrics:** lam = 3.43 m · T = 10 ms · delay = 5 ms · amp = 0 × A

### Step 4 · Get the timing · explore

**Title:** Change the delay

**Scene:** Graphs as step 3 with the chosen delay; the anti-noise slides along and the "you hear" graph follows. Right: readouts "delay: 2.5 ms", "$\varphi$ = 90°", "you hear: 1.41 × A" and a word: "louder than the hum" (above 1A), "quieter" (below 1A), "silence" (0).

**Body:**

Drag the slider to change how late the anti-noise is. At 5 ms it cancels the hum completely.

A wrong delay is worse than no anti-noise: at 2.5 ms the sum is 1.41 times the hum, and at 0 or 10 ms it is twice the hum.

**Interaction:** `slider` delay from 0 to 10 ms (step 0.5), start 2.5. The anti-noise graph, the sum, the readouts and the metrics update: $\varphi = 36° \times d$, amplitude $2A|\cos(\varphi/2)|$.

**Changes:** `− panel` · `+ a delay you choose` · `+ readouts`

**Metrics:** lam = 3.43 m · T = 10 ms · delay = live · amp = live

### Step 5 · Why voices get in · insight

**Title:** Why voices still get through

**Scene:** − graphs and slider. A `table` (header row): "Sound | Wavelength | Left over"; rows "hum, 100 Hz | 3.43 m | 6%", "500 Hz | 0.69 m | 31%", "voice, 2000 Hz | 0.17 m | 118%" (the last row highlighted, tone `error`). Above: "If the anti-noise is 0.1 ms late (sound moves 3.4 cm)".

**Body:**

Real electronics are never perfectly on time. Suppose the anti-noise is just 0.1 ms late. In that time sound moves only 3.4 cm: <b>tiny next to a 3.43 m wavelength</b>, so 94% of the hum still cancels.

A high voice note at 2000 Hz has a wavelength of only 17 cm. Now 3.4 cm is a fifth of a wavelength, and the "anti-noise" adds up to more than the sound itself.

**Callout (warn):** Noise-cancelling works on steady, low sounds. Voices and sudden noises get through; the cushions block high sounds instead, and real headphones only cancel the low notes.

**Changes:** `− graphs` · `+ what is left over at three frequencies`

**Metrics:** lam = 3.43 m · T = 10 ms · delay = 5.1 ms · amp = 0.06 × A

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The three graphs with the anti-noise at 5 ms and the sum flat. Right: a `panel` "Anti-noise": "$y = y_1 + y_2$", "$T = \dfrac{1}{f}$, $\lambda = \dfrac{v}{f}$", "delay $= \dfrac{T}{2}$".

**Body:**

- Waves that meet add: $y = y_1 + y_2$. The hum plus its upside-down copy is silence.
- Upside down = delayed by half a period: 100 Hz has $T = 10$ ms, so 5 ms.
- $\lambda = 343 \div 100 = 3.43$ m: a small timing error is a tiny part of a long wave, so low hums cancel well.
- Short waves (voices) don't cancel; the cushions block them.
- Physics used: superposition; wave speed.

**Callout (insight):** Engineers use the same trick in some cars, where speakers cancel the low drone of the engine and road.

**Changes:** `− table` · `+ graphs and rules`

**Metrics:** lam = 3.43 m · T = 10 ms · delay = 5 ms · amp = 0 × A

## Visuals needed

- Graphs: `plot`s on three Frames with dashed rest-line `segment`s and `text` names; delay marker: two-headed `segment`.
- Headphone cup: `rect` cup and cushion, `counter` microphone, small `polygon` speaker, `segment` arrow.
