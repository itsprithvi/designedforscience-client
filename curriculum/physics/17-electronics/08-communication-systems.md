---
id: communication-systems
module: 17-electronics
title: Signals, modulation and communication
summary: A cricket commentary reaches a radio 500 km away in under 2 milliseconds. Find out how a voice rides a radio wave, and why digital signals beat noise.
level: advanced
minutes: 11
requires: [electromagnetic-waves, logic-gates]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Signals, modulation and communication

## Why this matters

A commentator's voice in Kolkata reaches a radio in Patna almost instantly, and your phone carries your voice across the world as 1s and 0s. Both depend on three ideas: a fast carrier wave that suits a small antenna, modulation to put the message on it, and digital signals that survive noise.

## Goals

1. Name the parts of a communication system (ticks at step 2)
2. Explain why signals need a high-frequency carrier, using λ = c/f (ticks at step 4)
3. Tell AM from FM (ticks at step 5)
4. Explain how a digital signal is made and why it resists noise (ticks at step 7)
5. Work out how far a tower's signal reaches (ticks at step 8)

## Misconceptions this lesson fixes

- **Any piece of wire works as an antenna** → an antenna must be about a quarter of a wavelength long; a 3 kHz voice signal would need one 25 km tall (steps 3–4).
- **Radio sends the sound itself** → the voice changes a carrier wave (AM or FM), and the receiver reads the changes back out (step 5).
- **Digital is better because its signal is stronger or faster** → it wins because two widely spaced levels survive noise (step 7).
- **A taller tower reaches proportionally farther** → range grows only as $\sqrt{h}$: 4 times as tall reaches twice as far (step 8).

## Metrics (HUD)

| key | label         | meaning                                           |
| --- | ------------- | ------------------------------------------------- |
| f   | Frequency     | frequency of the signal or carrier being sent     |
| lam | Wavelength    | its wavelength, $\lambda = c/f$                   |
| ant | Antenna (λ/4) | the antenna length it needs, about a quarter of λ |

Constants and checks (python): $c = 3.00 \times 10^8$ m/s; speed of sound 343 m/s. 500 km: sound $500\,000 \div 343 = 1458$ s $= 24.3$ min ("24 minutes"); radio $500\,000 \div 3.00 \times 10^8 = 1.67 \times 10^{-3}$ s ("1.7 ms", "under 2 milliseconds"). $\lambda = c/f$ and antenna $\lambda/4$: 3 kHz → 100 km, 25 km ($25 \div 8.849 = 2.8$ Everests, "almost 3"); 1 MHz → 300 m, 75 m (25 storeys × 3 m); 100 MHz → 3 m, 75 cm; 1.8 GHz → 16.7 cm, 4.17 cm ("4.2 cm"). $1.8\ \text{GHz} \div 3\ \text{kHz} = 600\,000$. Ruler: $\log_{10}$ of the antenna length, from 1 cm to 100 km. Samples of $3.4 + 3.2\sin(2\pi t/8)$ at $t = 0 \ldots 7$: 3.4, 5.66, 6.6, 5.66, 3.4, 1.14, 0.2, 1.14 → levels 3, 6, 7, 6, 3, 1, 0, 1 → 011, 110, 111, 110, 011, 001, 000, 001. $2^3 = 8$, $2^8 = 256$; $8000 \times 8 = 64\,000$ bits/s. Noise: music amplitude 2 V, so noise of 0.2–0.8 V is 10–40%; pulses 0 V / 5 V with noise ≤ 0.8 V stay below 0.8 V or above 4.2 V, always on the right side of 2.5 V. Range $d = \sqrt{2Rh}$, $R = 6.4 \times 10^6$ m: 25 m → 17.9 km, 50 m → 25.3 km, 100 m → 35.8 km, 200 m → 50.6 km, 300 m → 62.0 km (keeping $h^2$ changes these by under 0.001%).

## Storyboard

### Step 1 · A voice far away · problem

**Title:** Live from 500 km away

**Scene:** Top: `text` "How does a voice ride on a radio wave?" (tone `unknown`). Left: a commentator (`counter` style person, tone `accent`, (90, 180)) with three sound arcs (open `polygon`s, fading) and "commentator, Kolkata". A dashed `segment` (x 200–600) labelled "about 500 km". Right: a radio (`rect` with a speaker `counter` and an aerial `segment`) and "your radio, Patna". Below: a `table` "wave | time to travel 500 km": "sound, 343 m/s | 24 minutes", "radio, $3.00 \times 10^8$ m/s | 1.7 ms".

**Body:**

A commentator in Kolkata describes the last over of a cricket match. In Patna, about 500 km away, you hear every word on the radio, with no delay you can notice.

Sound in air would take 24 minutes to travel that far, and would fade out long before. The voice must travel some other way. <b>How does a voice ride on a radio wave?</b>

**Callout (concept):** A radio wave is an electromagnetic wave, like light. It crosses 500 km in $500\,000 \div (3.00 \times 10^8) = 0.0017$ s.

**Changes:** `+ commentator and radio, 500 km apart` · `+ table of travel times` · `+ the question`

**Metrics:** f = ? · lam = ? · ant = ?

### Step 2 · The chain · insight

**Title:** Every link has the same parts

**Scene:** Everything goes. Five blocks (`rect`s, 124 × 70, y 160–230) in a row joined by arrows: "message" ("microphone" above it), "transmitter", "channel" (tone `teal`), "receiver", "user". Under each, two muted lines: "your voice / or music", "puts it on / a radio wave", "air, cable or / optical fibre", "takes it back / off the wave", "a speaker turns / it into sound". A red arrow points up into the channel from "noise gets added here".

**Body:**

Every communication system, from radio to a phone call to Wi-Fi, has the same chain. A microphone turns your voice into an electrical signal: the <b>message</b>. The <b>transmitter</b> sends it out, the <b>channel</b> (air, a cable or an optical fibre) carries it, and the <b>receiver</b> picks it up and turns it back.

On the way, the channel adds <b>noise</b>: random, unwanted signals, like the hiss between radio stations. A good system has to beat it.

**Callout (concept):** A transducer changes energy from one form to another: a microphone turns sound into an electrical signal, and a loudspeaker does the reverse.

**Changes:** `− commentator, radio and table` · `+ five blocks: message, transmitter, channel, receiver, user` · `+ noise arrow`

**Metrics:** f = ? · lam = ? · ant = ?

### Step 3 · An antenna for a voice · predict

**Title:** Why not send the voice itself?

**Scene:** Blocks go. Left: the voice signal (`plot`, 3 cycles, tone `accent`) labelled "voice signal: 3 kHz" and "from the microphone", with an arrow to an antenna: a tall dashed `segment` at x 470 (tone `unknown`) standing on the ground with a small person beside it, a big "?" for its height, and "antenna ≈ ¼ of a wavelength" above. Right: `panel` "Wavelength": "$\lambda = c \div f$", "antenna = ?". After the reveal the antenna turns solid green with "25 km", the panel shows "$\lambda = c \div f$", "$= 3.00 \times 10^8 \div 3000$", "$= 100\,000$ m", "antenna = 25 km", and under it "almost 3 × the height / of Mount Everest".

**Body:**

Why not send the voice signal straight out as a radio wave? An antenna works well only if it is about a <b>quarter of a wavelength</b> long. The signal from a microphone vibrates about 3000 times a second: 3 kHz.

How long would its antenna have to be?

After the reveal:

<b>About 25 km.</b> The wavelength is $\lambda = c/f = (3.00 \times 10^8\ \text{m/s}) \div (3000\ \text{Hz}) = 100\,000$ m, or 100 km, and a quarter of that is 25 km: almost three times as tall as Mount Everest.

**Callout (warn):** Any old wire is not a good antenna. One much shorter than a quarter wavelength sends out almost nothing at that frequency.

**Changes:** `− the chain` · `+ the voice signal and an antenna of unknown height` · `~ (after you answer) the working and the height appear`

**Metrics:** f = 3 kHz · lam = ? · ant = ? (after the answer: lam = 100 km · ant = 25 km)

**Interaction:** `predict`: "A 3 kHz signal needs an antenna about…" Choices: (a) "4 cm long, like the one inside a phone" (b) "75 m tall, like a radio mast" (c) "25 km tall" ✔ (d) "any length: an antenna only needs to be metal". Hint for (a): "A phone sends waves of about 1.8 GHz, 600 000 times higher in frequency, so its waves are far shorter." Hint for (b): "That suits AM radio waves of about 1 MHz. Work out the wavelength of a 3 kHz wave with $\lambda = c/f$." Hint for (d): "A wire much shorter than a quarter wavelength sends out almost nothing. Its length has to suit the wave."

### Step 4 · Faster carriers · explore

**Title:** Higher frequency, shorter antenna

**Scene:** Voice signal and mast go. Top: `panel` (x 190–610) titled with the signal. Below: a ruler of lengths (`segment` with ticks, y 330), each tick 10 times the last: "1 cm", "10 cm", "1 m", "10 m", "100 m", "1 km", "10 km", "100 km", and under it "antenna length (each step is 10 times longer)". A green arrow (`segment`) points down at the antenna length, with the length above it. Panels:

- **Voice 3 kHz:** "$\lambda = c/f = 100$ km", "antenna $\approx \lambda/4 = 25$ km", "almost 3 × Mount Everest: impossible".
- **AM 1 MHz:** "$\lambda = c/f = 300$ m", "antenna $\approx \lambda/4 = 75$ m", "a mast as tall as a 25-storey building".
- **FM 100 MHz:** "$\lambda = c/f = 3$ m", "antenna $\approx \lambda/4 = 75$ cm", "about the length of your arm".
- **Phone 1.8 GHz:** "$\lambda = c/f = 16.7$ cm", "antenna $\approx \lambda/4 = 4.2$ cm", "small enough to fit inside the phone".

**Body:**

The wavelength is $\lambda = c/f$, so <b>a higher frequency means a shorter wave</b>, and a shorter antenna. Switch between the four.

Each step on the ruler is 10 times longer than the one before. Going from 3 kHz to 1.8 GHz makes the frequency 600 000 times higher, so the antenna shrinks from 25 km to 4.2 cm.

**Callout (insight):** This is why your phone, your FM radio and Wi-Fi all use very high frequencies: their antennas fit in your hand.

**Changes:** `− voice signal and mast` · `+ a ruler of lengths, each step 10 times longer` · `+ frequency switch`

**Metrics:** f = 1 MHz · lam = 300 m · ant = 75 m (voice: 3 kHz, 100 km, 25 km; FM: 100 MHz, 3 m, 75 cm; phone: 1.8 GHz, 16.7 cm, 4.2 cm)

**Interaction:** `toggle`: "Voice 3 kHz", "AM 1 MHz", "FM 100 MHz", "Phone 1.8 GHz" (starts on AM 1 MHz). The arrow, the panel and the metrics update.

### Step 5 · AM and FM · explore

**Title:** Riding on a carrier

**Scene:** Ruler goes. Left: a wave (`plot` on a frame x 60–500, y 70–340, with a grey baseline and "time →"). Right: `panel`. Under the wave: "Not to scale: a real carrier is hundreds of times faster." The carrier is drawn with 20 cycles to the message's 2.

- **Message:** a slow sine (tone `accent`). Panel "The message": "your voice as a signal:", "slow, about 3 kHz,", "too slow to send alone".
- **Carrier:** a fast, steady sine (tone `blue`). Panel "The carrier": "a fast, steady wave", "that suits a short", "antenna: here 1 MHz".
- **AM:** the carrier with its height $1 + 0.6 \times$ message, and the message as a dashed outline above and below. Panel "AM: amplitude modulation": "the carrier's height", "follows the message", "(dashed outline)".
- **FM:** the carrier, full height, packed tighter where the message is high. Panel "FM: frequency modulation": "the carrier's spacing", "follows the message:", "tight where it is high".

**Body:**

The trick is to use a fast wave, the <b>carrier</b>, that suits a short antenna, and to let the slow voice signal change it. This is called <b>modulation</b>.

Switch between the four. In <b>AM</b> (amplitude modulation) the voice changes the height of the carrier. In <b>FM</b> (frequency modulation) it changes how tightly the waves are packed. The receiver reads those changes back out: <b>demodulation</b>.

**Callout (insight):** FM sounds cleaner than AM. Noise mostly changes a wave's height, and an FM receiver ignores the height.

**Changes:** `− ruler` · `+ the message, the carrier, and the two ways to combine them` · `+ switch`

**Metrics:** f = 3 kHz · lam = 100 km · ant = 25 km (carrier and AM: 1 MHz, 300 m, 75 m; FM: 100 MHz, 3 m, 75 cm)

**Interaction:** `toggle`: "Message", "Carrier", "AM", "FM" (starts on Message). The wave, the outline, the panel and the metrics update.

### Step 6 · Voice to binary · derive

**Title:** Turning a voice into numbers

**Scene:** The wave goes. Left: a frame (x 120–490, y 60–340) with 8 level lines (dashed `segment`s) labelled in binary at the left, "000" to "111", under the heading "level in binary"; the voice signal (`plot`, tone `accent`) wanders across them. The slider adds samples at $t = 0, 1, \ldots, 7$: a blue stem and dot (`segment`, `counter`) at the rounded level, and the 3-bit code under it: 011, 110, 111, 110, 011, 001, 000, 001. Right: `panel` "Sampling a voice": "samples taken: n", "3 bits → $2^3 = 8$ levels", "phone: 8 bits → $2^8 = 256$", "8000 samples each second", "$8000 \times 8 = 64\,000$ bits/s".

**Body:**

Phones send numbers instead. Measure the signal at regular moments (<b>sampling</b>), and round each sample to the nearest of 8 levels. Write each level in binary with 3 bits, 0s and 1s: level 6 is 110, because $6 = 4 + 2$.

Drag the slider to take the samples. A phone call takes 8000 samples each second and uses 8 bits for each, giving $2^8 = 256$ levels. That is $8000 \times 8 = 64\,000$ bits every second, all sent as pulses.

**Callout (concept):** In binary, each place is worth twice the one to its right: 4s, 2s and 1s. So 110 means $4 + 2 + 0 = 6$, and 111 is the top level, 7.

**Changes:** `− waves` · `+ the voice signal against 8 levels` · `+ samples slider`

**Metrics:** f = 1.8 GHz · lam = 16.7 cm · ant = 4.2 cm (a phone's carrier)

**Interaction:** `slider`: samples taken, 0–8 (starts at 0). The stems, dots, codes and the panel's count update live.

### Step 7 · Noise · insight

**Title:** Why digital beats noise

**Scene:** Sampling picture goes. Top: "music: a smooth signal", a sine of height 2 V around 2.5 V (`plot`, tone `accent`) over its clean copy (dashed, muted). Bottom: "digital pulses: 0 V or 5 V" for the bits 011110111 (`plot`, tone `blue`), a dashed red line at "2.5 V", and below, "read:" with each bit the receiver reads (tone `result`). Noise (fixed pseudo-random wiggles, size set by the slider) is added to both. Right: `panel` "Noise: up to 0.4 V": "music wobbles by 20%", "pulses read: 9 of 9 right", "clean pulses sent on".

**Body:**

Every channel adds noise. Drag the slider to add more. The smooth music signal (top) gets fuzzy, and the receiver can't tell which wiggles were in the music and which came from the noise.

The digital pulses (bottom) get fuzzy too, but the receiver asks each one a single question: <b>above or below 2.5 V?</b> Every pulse still reads correctly, so the receiver can send on clean new pulses.

**Callout (warn):** Digital doesn't win because its signal is stronger or faster. It wins because two widely spaced levels survive noise that would spoil a smooth signal.

**Changes:** `− sampling picture` · `+ a smooth signal and digital pulses` · `+ noise slider`

**Metrics:** f = 1.8 GHz · lam = 16.7 cm · ant = 4.2 cm

**Interaction:** `slider`: noise, 0–0.8 V in steps of 0.2 V (starts at 0). Both signals and the panel update live (wobble 0%, 10%, 20%, 30%, 40%; always 9 of 9 read right).

### Step 8 · How far it reaches · derive

**Title:** How far can a tower reach?

**Scene:** Signals go. The Earth's surface as an arc (open `polygon`, tone `teal`, top at (120, 300)), "Earth's surface". A tower (`rect`, tone `accent`) on top at x 120, height exaggerated (0.5 scene units per metre), labelled "h = 100 m". A dashed green `segment` from the tower top grazes the arc ("line of sight"), and the ground it covers is a thick green arc labelled "d = 35.8 km". "picture not to scale" at the bottom right. Right: `panel` "Tower 100 m tall": "$(R + h)^2 = R^2 + d^2$", "$d^2 = 2Rh + h^2 \approx 2Rh$", "$d = \sqrt{2 \times 6.4 \times 10^6 \times 100}$ m", "$d \approx 35.8$ km" (highlighted).

**Body:**

FM radio and TV waves (about 100 MHz) travel in straight lines, so a receiver must be able to "see" the top of the tower. The Earth's curve hides everything beyond the line that just grazes the ground.

The grazing line meets the Earth's radius at a right angle, so Pythagoras gives $(R + h)^2 = R^2 + d^2$. The tiny $h^2$ can be dropped, leaving $d = \sqrt{2Rh}$. Drag the height: <b>4 times as tall reaches only twice as far</b>.

**Callout (insight):** AM waves (about 1 MHz) go much farther. They follow the Earth's curve, and at night they also bounce off the ionosphere, a charged layer high in the air. That is how the commentary reaches Patna.

**Changes:** `− signals` · `+ the curved Earth, a tower and its line of sight` · `+ height slider`

**Metrics:** f = 100 MHz · lam = 3 m · ant = 75 cm

**Interaction:** `slider`: tower height, stops at 25, 50, 100, 200, 300 m (starts at 100 m). The tower, the line of sight, the covered ground and the panel update: 17.9, 25.3, 35.8, 50.6, 62.0 km.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: three small signals stacked: AM ("AM: height follows the message"), FM ("FM: spacing follows the message") and digital pulses ("Digital: 1s and 0s beat noise"). Right: `panel` "Rules": "source → transmitter → channel → receiver", "antenna ≈ λ/4, with $\lambda = c/f$", "so voices ride on fast carriers", "AM: height; FM: frequency", "digital: sample, write in binary", "tower range: $d = \sqrt{2Rh}$".

**Body:**

- Every system has a message, a <b>transmitter</b>, a <b>channel</b> that adds noise, and a <b>receiver</b>.
- An antenna must be about $\lambda/4$ long, with $\lambda = c/f$, so voices ride on fast <b>carrier</b> waves.
- <b>AM</b> changes the carrier's height; <b>FM</b> changes its frequency.
- <b>Digital</b>: sample the signal, write each sample in binary and send 1s and 0s; they survive noise.
- A tower of height $h$ reaches about $d = \sqrt{2Rh}$.

**Callout (next):** Next: the last module. Radio waves and light travel at $c$, and that speed turns out to be the same for everyone, however fast they move.

**Changes:** `− tower` · `+ AM, FM and digital signals` · `+ recap card`

**Metrics:** f = 100 MHz · lam = 3 m · ant = 75 cm

## Recap

- Message → transmitter → channel (adds noise) → receiver.
- Antenna ≈ λ/4 and λ = c/f, so messages ride on high-frequency carriers.
- AM varies the carrier's amplitude; FM varies its frequency.
- Digital: sample, code in binary, send pulses; they survive noise.
- Line-of-sight range from a tower: $d = \sqrt{2Rh}$.

## Practice

1. What is the wavelength of a 600 kHz AM radio station? — **Answer:** 500 m — _Why:_ $\lambda = c/f = 3.00 \times 10^8 \div (6.00 \times 10^5) = 500$ m.
2. About how long should the antenna be for 100 MHz FM radio? — **Answer:** about 75 cm — _Why:_ $\lambda = 3.00 \times 10^8 \div 10^8 = 3$ m, and a quarter of 3 m is 0.75 m.
3. Which kind of modulation changes the height of the carrier, and which changes its frequency? — **Answer:** AM changes the height; FM changes the frequency — _Why:_ AM is amplitude modulation and FM is frequency modulation.
4. A sample is rounded to level 5 out of 8 levels (0 to 7). Write it in 3-bit binary. How many levels do 4 bits give? — **Answer:** 101; 16 levels — _Why:_ $5 = 4 + 0 + 1$, so 101; $2^4 = 16$.
5. A TV tower is 225 m tall. Taking $R = 6.4 \times 10^6$ m, how far away can its signal be received in a straight line? How tall would it need to be to reach twice as far? — **Answer:** about 54 km; 4 times as tall, 900 m — _Why:_ $d = \sqrt{2 \times 6.4 \times 10^6 \times 225} = \sqrt{2.88 \times 10^9} = 5.37 \times 10^4$ m $\approx 54$ km; $d \propto \sqrt{h}$, so doubling $d$ needs $4h = 900$ m.

## Visuals needed

- `wave` (planned for `physics-2d`): message, carrier, AM and FM waves, digital pulses and noisy versions, drawn as `plot`s on frames without axes.
- `antenna` / radio / tower: `segment`s and `rect`s, with a person `counter` for scale.
- A ruler of powers of ten built from `segment` ticks and `text`.
- Sampling picture: level lines, stems and dots (`segment`, `counter`), binary codes as `text`.
- The curved Earth as an open `polygon` arc, a tangent `segment` and a thick covered arc.
- `table` for travel times; block diagram from `rect`s and arrow `segment`s; `panel`s for working and rules.

## Next up

`frames-of-reference`: the last module begins by asking who is really moving, the question that leads to Einstein's relativity and the strange fact that the speed of light is the same for everyone.
