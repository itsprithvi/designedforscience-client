---
id: standing-waves
module: 11-oscillations-and-waves
title: 'Standing waves: strings and pipes'
summary: Pluck a guitar string and it plays one clear note, never a muddle of every note. Two waves running opposite ways lock into a pattern that stands still, and only a few patterns fit.
level: intermediate
minutes: 10
requires: [superposition, pitch-loudness-echo]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Standing waves: strings and pipes

## Why this matters

A guitar string 60 cm long, plucked anywhere, plays 220 Hz. Press nothing, pluck harder or softer, and the note stays the same. A bansuri (bamboo flute) of the right length plays its note too. Why does each string or pipe pick its own notes out of all the frequencies there are? The answer is a wave that seems to stand still.

## Goals

1. See that two equal waves running opposite ways add up to a standing wave with nodes and antinodes (ticks at step 2)
2. Show from $y = 2A\sin kx\cos\omega t$ that nodes are half a wavelength apart (ticks at step 3)
3. Find the harmonics of a string fixed at both ends: $f_n = n\frac{v}{2L}$ (ticks at step 5)
4. Find the notes of a pipe open at both ends and of a pipe closed at one end (ticks at step 8)

## Misconceptions this lesson fixes

- **A standing wave is a wave that doesn't move** → it is two travelling waves passing through each other; the pattern stands still, the string does not (step 2).
- **One whole wavelength fits on the string for its lowest note** → the ends are nodes, and the longest wave that fits has half a wavelength on the string, $\lambda = 2L$ (step 4).
- **The sound in the air has the same wavelength as the wave on the string** → only the frequency carries over; in air the 220 Hz note is 1.56 m long, not 1.20 m (step 5).
- **Closing one end of a pipe makes its note higher, because there is less room** → the closed end is a node, a quarter wave fills the pipe, and the note drops an octave (step 7).

## Metrics (HUD)

| key | label      | meaning                                                         |
| --- | ---------- | --------------------------------------------------------------- |
| n   | Harmonic   | which standing-wave pattern: 1st (fundamental), 2nd, 3rd…       |
| lam | Wavelength | wavelength of the standing wave on the string or in the pipe, m |
| f   | Frequency  | frequency of the note, Hz                                       |

Checked values (python3). String: $L = 0.60$ m, waves travel along it at $v = 264$ m/s. Harmonics $\lambda_n = 2L/n$: 1.20, 0.60, 0.40, 0.30, 0.24 m; $f_n = v/\lambda_n = 220n$: 220, 440, 660, 880, 1100 Hz. Steps 2–3 show the 3rd harmonic: $\lambda = 0.40$ m, nodes at 0, 0.20, 0.40, 0.60 m, $f = 264 \div 0.40 = 660$ Hz; each travelling wave has half the standing wave's biggest swing. Sound in air at 220 Hz: $343 \div 220 = 1.56$ m (1.559). Pipe $L = 0.50$ m, sound 343 m/s, end correction ignored. Open both ends: $\lambda_1 = 2L = 1.00$ m, $f = 343, 686, 1029$ Hz. Closed at one end: $\lambda_1 = 4L = 2.00$ m, $f_1 = 343 \div 2.00 = 171.5$ Hz; then 3rd and 5th harmonics, $\lambda = 4L/3 = 0.667$ m and $4L/5 = 0.40$ m: 514.5 and 857.5 Hz. Practice: $2 \times 0.25 = 0.50$ m; $2 \times 0.80 = 1.60$ m, $320 \div 1.60 = 200$ Hz, $3 \times 200 = 600$ Hz; closed pipe $\lambda = 343 \div 343 = 1.00$ m, $L = 1.00 \div 4 = 0.25$ m, next note $3 \times 343 = 1029$ Hz; fret: $264 \div (2 \times 0.45) = 293.3$ Hz.

## Storyboard

### Step 1 · A guitar string · problem

**Title:** Why does a string play only certain notes?

**Scene:** A guitar string (`plot`, accent, thick) stretched across the stage from a nut (`rect`, dark, x 92–100) to a bridge (`rect`, dark, x 700–708), at y 200. It is drawn as a blurred swing: two faint curves of one hump, up and down. Under it a ruler (`segment`, y 320, x 100–700) with ticks at 0, 0.20, 0.40, 0.60 m. Above: `text` "60 cm, plucked: always 220 Hz". Below the ruler: `text` "Why this note, and not any other?" and a big "$f = \ ?$" (tone `unknown`).

**Body:**

A guitar string is 60 cm long and fixed at both ends. Pluck it gently or hard, near the middle or near the end: it always plays the same note, <b>220 Hz</b>.

A wave on the string could, it seems, have any frequency. So why does this string choose 220 Hz? And why can it also play 440 Hz and 660 Hz, but nothing in between?

**Callout (concept):** Waves run along this string at 264 m/s. That speed is set by how tight the string is and how heavy each metre of it is.

**Changes:** `+ string between nut and bridge` · `+ ruler` · `+ the question`

**Metrics:** n = ? · lam = ? · f = ?

### Step 2 · Two waves meet · explore

**Title:** Two waves running opposite ways

**Scene:** The string moves down (frame y 200–340) and the question goes. Above it, a second frame (y 50–150) shows two thin waves: one going right (`plot`, blue, "wave going right →") and one going left (`plot`, teal, "← wave going left"), each half as tall as the string's biggest swing, wavelength 0.40 m. The string below (accent, labelled "added together: the string") is their sum. Dots (`counter`, ink) mark the four points that never move, at 0, 0.20, 0.40 and 0.60 m. Bottom: `text` readout of the time, e.g. "time: 0 of a period" or "time: 2/8 of a period: the string is flat". The slider moves time.

**Body:**

A pluck sends waves both ways along the string. They bounce off the fixed ends and run back, so there are always <b>two waves going opposite ways</b>. As you saw with superposition, where they overlap the string's displacement is their sum.

Drag time forward. The two waves slide past each other, but their sum doesn't travel. Some points <b>never move</b>: these are <b>nodes</b>. Halfway between, the string swings the most: these are <b>antinodes</b>.

**Callout (concept):** This is a <b>standing wave</b>. The pattern stands still, but the string doesn't: each bit swings up and down, and energy still runs both ways inside it.

**Changes:** `− the question` · `+ the two travelling waves` · `~ the string is now their sum` · `+ time slider`

**Metrics:** n = ? · lam = ? · f = ?

**Interaction:** `slider`: time, 0 to 8 eighths of a period, in steps of 1 (starts at 0). Both waves, the sum and the readout update. At 0 and 8 the string has its full shape; at 2 and 6 the two waves cancel everywhere and the string is flat ("the string is flat"); at 4 it is the full shape upside down. The node dots never move.

### Step 3 · Where the nodes are · derive

**Title:** Why the nodes stay still

**Scene:** The two thin waves go. The string (frame y 80–210) is shown at five moments (`plot`s at 0, 1/8, 2/8, 3/8 and 4/8 of a period; the middle three faint). The curves at 0 and 4/8 are the outer edges, the envelope. Node dots labelled "N" under them and antinodes labelled "A" above. A double arrow (`segment`, both ends) between the nodes at 0.20 m and 0.40 m, labelled "$\lambda/2 = 0.20$ m". Below: a `panel` titled "Add the two waves" (x 100, w 600): "$A\sin(kx - \omega t) + A\sin(kx + \omega t) = 2A\sin kx\,\cos\omega t$", "Nodes: $\sin kx = 0$, so $kx = 0, \pi, 2\pi, \dots$", "$x = 0, \lambda/2, \lambda, \dots$ (since $k = 2\pi/\lambda$)".

**Body:**

Add the two travelling waves with the identity $\sin P + \sin Q = 2\sin\frac{P+Q}{2}\cos\frac{P-Q}{2}$. The sum is $y = 2A\sin kx\,\cos\omega t$.

Read it in two parts. $2A\sin kx$ is the <b>size of the swing</b> at each place $x$: it doesn't change with time. $\cos\omega t$ makes every point swing up and down together, in step.

Where $\sin kx = 0$, the swing is always zero: a node. That happens every half wavelength. So <b>nodes are $\lambda/2$ apart</b>, with antinodes halfway between.

**Callout (insight):** Here $\lambda = 0.40$ m, so the nodes are 0.20 m apart. Three loops fill the 0.60 m string, and $f = v/\lambda = 264 \div 0.40 = 660$ Hz.

**Changes:** `− the two travelling waves` · `+ the string at five moments, inside its envelope` · `+ node and antinode labels` · `+ the working`

**Metrics:** n = ? · lam = 0.40 m · f = 660 Hz

### Step 4 · The longest wave · predict

**Title:** What is the lowest note?

**Scene:** The panel and envelope go. The bare string (y 200) sits between the nut and the bridge, with the ruler under it. `text` "Both ends are fixed: both must be nodes." and "Longest wavelength that fits: ?" (tone `unknown`). After the reveal: the string swings as one loop (envelope `plot`s, accent), with "N" at each end and "A" in the middle, a double arrow over the string labelled "$L = \lambda/2$", and `text` "$\lambda = 2L = 1.20$ m, $f = 264 \div 1.20 = 220$ Hz" (tone `result`).

**Body:**

The ends of the string are tied down, so they can't move. Whatever standing wave forms, <b>both ends must be nodes</b>.

What is the longest wavelength that can stand on this 0.60 m string?

After the reveal:

The fewest nodes you can have is two, one at each end, with one loop between them. Nodes are half a wavelength apart, so the string holds <b>half a wave</b>: $L = \lambda/2$.

So $\lambda = 2L = 1.20$ m and $f = v/\lambda = 264 \div 1.20 = 220$ Hz. That is the note you heard. It is called the <b>fundamental</b>, or first harmonic.

**Changes:** `− panel and envelope` · `+ the "both ends are nodes" rule` · `~ (after you answer) + the one-loop pattern`

**Metrics:** n = ? · lam = ? · f = ? (after the answer: n = 1st (fundamental) · lam = 1.20 m · f = 220 Hz)

**Interaction:** `predict`: "The longest wavelength on the 0.60 m string is…" Choices: (a) "0.60 m: one whole wave fits on the string" (b) "1.20 m: half a wave fits on the string" ✔ (c) "any length at all: it depends on the pluck" (d) "0.30 m: a quarter of the string". Hint for (a): "Draw one whole wave between two nodes: there is a third node in the middle. Can you fit a longer wave with only the two end nodes?" Hint for (c): "Most wavelengths would need the string to move at a fixed end. Which ones put a node at both ends?" Hint for (d): "That wave fits, but it isn't the longest. Try fewer loops."

### Step 5 · More loops · explore

**Title:** Harmonics: 1, 2, 3… loops

**Scene:** The string shows $n$ loops (envelope `plot`s, accent), with node dots (`counter`, ink) at every node. Above: `text` "$n$ loops: $\lambda = \frac{2L}{n}$". Below the ruler: `text` readouts "$\lambda = 2 \times 0.60 \div 1 = 1.20$ m" and "$f = 264 \div 1.20 = 220$ Hz". The slider sets $n$.

**Body:**

The string can also hold 2, 3, 4… loops, as long as there is a node at each end. With $n$ loops, $L = n\frac{\lambda}{2}$, so $\lambda = \frac{2L}{n}$.

Then $f = \frac{v}{\lambda} = n\frac{v}{2L}$. Every allowed note is a <b>whole-number multiple of the fundamental</b>: 220, 440, 660, 880 Hz… These are the <b>harmonics</b>. Notes in between can't stand on the string, so they die away.

**Callout (warn):** The 220 Hz wave on the string is 1.20 m long, but the sound it makes in the air is not. The air is pushed 220 times a second, so the frequency carries over. Sound moves at 343 m/s, so in air $\lambda = 343 \div 220 = 1.56$ m.

**Changes:** `− the question` · `+ harmonic slider` · `+ wavelength and frequency working`

**Metrics:** n = 1st (fundamental) · lam = 1.20 m · f = 220 Hz (live: 2nd → 0.60 m, 440 Hz; 3rd → 0.40 m, 660 Hz; 4th → 0.30 m, 880 Hz; 5th → 0.24 m, 1100 Hz)

**Interaction:** `slider`: number of loops $n$, 1 to 5 in steps of 1 (starts at 1). The pattern, node dots, readouts and metrics update.

### Step 6 · Air in a pipe · insight

**Title:** A standing wave of air

**Scene:** The string and ruler go. A pipe 0.50 m long (two `segment`s, y 170 and 250, x 150–650, 1000 units per metre), open at both ends, labelled "open" at each end. Inside, the air's swing is drawn as two curves (`plot`, blue): biggest at both ends, zero in the middle. "A" at each end and "N" in the middle. A double arrow above the pipe labelled "$L = 0.50$ m $= \lambda/2$". Below: `text` "$\lambda = 2L = 1.00$ m" and "$f = 343 \div 1.00 = 343$ Hz" (tone `result`).

**Body:**

Blow across a bansuri and the air inside it vibrates. Sound waves run up and down the pipe, reflect at the ends, and make a standing wave of <b>air moving back and forth</b> along the pipe.

At an open end the air is free to move, so an open end is an <b>antinode</b>. The simplest pattern has an antinode at each end and a node in the middle: half a wave again. For a 0.50 m pipe, $\lambda = 1.00$ m and $f = 343$ Hz.

**Callout (concept):** The curves show how far the air moves along the pipe, drawn sideways so you can see them. Sound is a longitudinal wave: the air really moves along the pipe. We also ignore a small "end correction" at each open end.

**Changes:** `− string and ruler` · `+ pipe open at both ends` · `+ the air's standing wave`

**Metrics:** n = 1st (fundamental) · lam = 1.00 m · f = 343 Hz

### Step 7 · Close one end · predict

**Title:** Block one end of the pipe

**Scene:** The open pipe moves up (y 70–130) with its pattern and "343 Hz". A second pipe of the same length below (y 230–290) has its left end closed (`segment`, thick, ink) and is labelled "closed" and "open". Under it: "lowest note: ?" (tone `unknown`). After the reveal: the closed pipe shows its pattern (`plot`, blue): zero at the closed end, biggest at the open end, "N" and "A" labels, a double arrow labelled "$L = \lambda/4$", and `text` "$\lambda = 4L = 2.00$ m, $f = 343 \div 2.00 = 171.5$ Hz" (tone `result`).

**Body:**

Now block one end of the same 0.50 m pipe with your finger. At the closed end the air is pressed against the wall and <b>can't move</b>. What happens to the lowest note?

After the reveal:

The closed end must be a node and the open end an antinode. From a node to the next antinode is only <b>a quarter of a wave</b>, so $L = \lambda/4$.

So $\lambda = 4L = 2.00$ m and $f = 343 \div 2.00 = 171.5$ Hz: half the frequency, <b>an octave lower</b>. Blowing across a bottle uses this: it is a pipe closed at one end.

**Changes:** `~ open pipe moves up` · `+ closed pipe of the same length` · `~ (after you answer) + its pattern and note`

**Metrics:** n = 1st (fundamental) · lam = ? · f = ? (after the answer: lam = 2.00 m · f = 171.5 Hz)

**Interaction:** `predict`: "With one end closed, the lowest note is…" Choices: (a) "higher, 686 Hz: there is less room for the air to move" (b) "the same, 343 Hz: the pipe is the same length" (c) "lower, 171.5 Hz: only a quarter wave fits" ✔ (d) "no note: a closed pipe can't sound". Hint for (a): "The air still fills the whole pipe. Where must the nodes and antinodes be now?" Hint for (b): "The ends have changed: one is now a node. How much of a wave fits between a node and an antinode?" Hint for (d): "Air can still swing in and out at the open end, so a standing wave can form."

### Step 8 · Open or closed · explore

**Title:** Which harmonics each pipe plays

**Scene:** Three pipes stacked (y 60–120, 180–240, 300–360, x 120–520), showing the first three patterns of the chosen pipe, with each one's note in `text` on the right (x 640): open: "343 Hz", "686 Hz", "1029 Hz"; closed: "171.5 Hz", "514.5 Hz", "857.5 Hz". Labels on the left: "1st", "2nd", "3rd" (open) or "1st", "3rd", "5th" (closed). Bottom: `text` "open: every whole number × 343 Hz" or "closed: only odd numbers × 171.5 Hz". The toggle picks the pipe.

**Body:**

Switch between the pipes. An open pipe, like a string, can hold 1, 2, 3… half-waves, so it plays <b>every harmonic</b>: 343, 686, 1029 Hz…

A closed pipe needs a node at one end and an antinode at the other. That only works with 1, 3, 5… quarter-waves, so it plays <b>only the odd harmonics</b>: 171.5, 514.5, 857.5 Hz. That is one reason a clarinet sounds so different from a flute.

**Callout (tip):** A real note mixes the fundamental with some of its harmonics. The mix gives each instrument its own sound, called its timbre or quality, even when they play the same note.

**Changes:** `− the predict` · `+ three patterns for each pipe` · `+ open / closed switch`

**Metrics:** n = 1st, 2nd, 3rd · lam = 1.00, 0.50, 0.33 m · f = 343, 686, 1029 Hz (closed: n = 1st, 3rd, 5th · lam = 2.00, 0.67, 0.40 m · f = 171.5, 514.5, 857.5 Hz)

**Interaction:** `toggle`: "Open both ends", "Closed at one end". The three patterns, their labels, notes, the bottom line and the metrics change.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The string in its 3rd harmonic with node dots on the left (x 60–380), beside a `panel` of rules (x 420, w 350).

**Body:**

- Two equal waves running opposite ways make a <b>standing wave</b>: $y = 2A\sin kx\cos\omega t$.
- <b>Nodes</b> never move; antinodes swing most. Nodes are $\lambda/2$ apart.
- A string fixed at both ends: nodes at the ends, $\lambda = 2L/n$, $f_n = n\frac{v}{2L}$.
- A pipe open at both ends: antinodes at the ends, every harmonic, $f_n = n\frac{v}{2L}$.
- A pipe closed at one end: $\lambda_1 = 4L$, an octave lower, odd harmonics only.

**Callout (next):** Next: two notes that are almost the same make the sound swell and fade. Beats.

**Changes:** `− pipes` · `+ string` · `+ recap card`

**Metrics:** n = 3rd · lam = 0.40 m · f = 660 Hz

## Recap

- A standing wave is two equal travelling waves going opposite ways: $y = 2A\sin kx\cos\omega t$.
- Nodes (no motion) are $\lambda/2$ apart; antinodes are halfway between.
- String fixed at both ends, or pipe open at both ends: $L = n\lambda/2$, $f_n = nv/2L$, all harmonics.
- Pipe closed at one end: $L = n\lambda/4$ with $n$ odd, $f_n = nv/4L$, odd harmonics only.
- The frequency of a string's note carries into the air; the wavelength does not.

## Practice

1. On a vibrating string, two neighbouring nodes are 25 cm apart. What is the wavelength? — **Answer:** 0.50 m — _Why:_ nodes are half a wavelength apart, so $\lambda = 2 \times 0.25 = 0.50$ m.
2. A sitar string is 0.80 m long and waves travel along it at 320 m/s. Find its fundamental frequency. — **Answer:** 200 Hz — _Why:_ $\lambda = 2L = 1.60$ m; $f = 320 \div 1.60 = 200$ Hz.
3. For the same string, what is the frequency of the 3rd harmonic, and how many loops does it show? — **Answer:** 600 Hz, 3 loops — _Why:_ $f_3 = 3 \times 200 = 600$ Hz; the $n$th harmonic has $n$ loops.
4. Blowing across a narrow bottle (closed at the bottom) gives a lowest note of 343 Hz. How long is the air column, and what is the next note it can play? — **Answer:** 0.25 m; 1029 Hz — _Why:_ $\lambda = 343 \div 343 = 1.00$ m and $L = \lambda/4 = 0.25$ m; a closed pipe has only odd harmonics, so the next is $3 \times 343 = 1029$ Hz.
5. A guitarist presses the 0.60 m string from this lesson against a fret, so only 0.45 m of it can vibrate. Waves still travel at 264 m/s. What note does it play now? — **Answer:** about 293 Hz — _Why:_ $\lambda = 2 \times 0.45 = 0.90$ m; $f = 264 \div 0.90 = 293.3$ Hz. A shorter string gives a higher note.

## Visuals needed

- `wave` (for kit `physics-2d`): a string's displacement at a moment, and two travelling waves with their sum. Until the kit exists: `plot`s on a `Frame` (0–0.60 m across).
- Standing-wave envelope: two dashed `plot`s, $\pm 2A\sin kx$, with faint `plot`s for snapshots at several moments.
- Nut and bridge: dark `rect`s; node dots: small `counter`s; "N" / "A" labels: `text`.
- Pipe: two `segment`s for the walls, a thick `segment` for a closed end; the air's swing as two `plot`s inside it.
- `panel`: adding the two waves; recap rules.

## Next up

`beats`: here two waves going opposite ways at the same frequency gave a pattern fixed in space; next, two waves with slightly different frequencies give a pattern in time, a sound that swells and fades.
