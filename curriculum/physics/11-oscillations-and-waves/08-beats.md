---
id: beats
module: 11-oscillations-and-waves
title: 'Beats: two close notes'
summary: Tune a guitar against a tuning fork and the sound goes wah, wah, wah. Two notes that are almost the same drift in and out of step, and counting the wahs tells you how far out of tune you are.
level: intermediate
minutes: 9
requires: [superposition]
curricula: [CBSE 11, ISC 11, TN 11]
---

# Beats: two close notes

## Why this matters

Asha is tuning her guitar. She strikes a 440 Hz tuning fork and plucks her A string at the same time. Instead of one steady note she hears a throb: loud, soft, loud, soft, four times every second. As she turns the peg the throb slows down, and when it stops, the string is in tune. Where does the throb come from, and why does it count the difference between the two notes?

## Goals

1. Find out what two close notes sound like together: one note that swells and fades (ticks at step 2)
2. See the two waves drift in and out of step, so the combined wave grows and shrinks (ticks at step 3)
3. Show that the number of beats each second is the difference of the frequencies: $f_\text{beat} = f_2 - f_1$ (ticks at step 4)
4. Use beats to tune an instrument and to find an unknown frequency (ticks at step 6)

## Misconceptions this lesson fixes

- **Two notes played together are always heard as two separate notes, or as one new note at their sum** → two close notes give one note in between, which gets louder and softer (step 2).
- **The beat is a third, very low note** → 4 Hz is far below the lowest note you can hear (20 Hz); a beat is a change in loudness, not a note (step 2).
- **The beat frequency is half the difference, because the formula has $\cos(2\pi \cdot 2t)$** → the loudness peaks at both $+2A$ and $-2A$, twice in each cycle of that cosine, so there are $f_2 - f_1$ beats each second (step 4).
- **More beats means the unknown note is higher** → beats only tell you the difference; you need a second clue, like loading the fork with wax, to know which side it is on (step 6).

## Metrics (HUD)

| key | label          | meaning                                           |
| --- | -------------- | ------------------------------------------------- |
| f1  | Note 1         | frequency of the first note (the tuning fork), Hz |
| f2  | Note 2         | frequency of the second note, Hz                  |
| fb  | Beat frequency | how many times a second the loudness peaks, Hz    |

Checked values (python3). Fork $f_1 = 440$ Hz, string $f_2 = 444$ Hz, each wave of amplitude $A$. Beat frequency $444 - 440 = 4$ Hz, beat period $1 \div 4 = 0.25$ s; the note heard is $(440 + 444) \div 2 = 442$ Hz. Sum: $A\sin(2\pi \cdot 440t) + A\sin(2\pi \cdot 444t) = 2A\cos(2\pi \cdot 2t)\sin(2\pi \cdot 442t)$. Step 3: phase difference $= 360° \times 4 \times t$; at $t = k/32$ s ($k = 0 \dots 8$): $t$ = 0, 0.031, 0.063, 0.094, 0.125, 0.156, 0.188, 0.219, 0.25 s; φ = 0°, 45°, 90°, … 360°; amplitude $2A|\cos(\varphi/2)|$ = 2.0, 1.85, 1.41, 0.77, 0, 0.77, 1.41, 1.85, 2.0 A. Each close-up is 10 ms long: 4.4 cycles of the fork, and the phase difference drifts only 14° across it. In 1 s: fork 440 cycles, string 444 cycles, 4 more. Step 5: $f_2$ = 434 to 446 Hz, beats $|f_2 - 440|$ = 6 down to 0 and up to 6; note heard $(440 + f_2) \div 2$: 437 to 443 Hz. Step 6: fork A 256 Hz, 3 beats a second: B is 253 or 259 Hz; wax lowers B; with 5 beats B must have been 253 Hz (now 251 Hz, $256 - 251 = 5$); had it been 259 Hz, waxing it towards 256 Hz would have given fewer beats. Practice: $516 - 512 = 4$; $6 \div 2 = 3$ Hz, $300 \pm 3$ = 297 or 303 Hz; $(440 + 446) \div 2 = 443$ Hz, $446 - 440 = 6$; $440 - 5 = 435$ Hz, tightened to 438 Hz ($440 - 438 = 2$); $333 - 330 = 3$, $1 \div 3 = 0.33$ s.

## Storyboard

### Step 1 · Tuning a guitar · problem

**Title:** Why does the sound throb?

**Scene:** A tuning fork on the left (`segment` handle, two `rect` prongs, tone `blue`) at x 150, labelled "tuning fork: 440 Hz" under it. On the right a guitar string (`segment`, accent, thick, between two dark `rect` pegs, x 520–720, y 130), labelled "A string: 444 Hz" under it. Between them a "+" (`text`). Below, a row of five words that grow and shrink in size: "loud", "soft", "loud", "soft", "loud" (`text`, sizes 30, 16, 30, 16, 30, y 290). Bottom: "How often does it throb, and why?" (tone `unknown`).

**Body:**

Asha strikes a <b>440 Hz</b> tuning fork and plucks her guitar's A string, which is a little sharp at <b>444 Hz</b>. She expects two notes, or one steady chord.

Instead she hears one note that throbs: loud, soft, loud, soft, over and over. Where does the throb come from, and what sets how fast it is?

**Callout (concept):** A tuning fork is a U-shaped piece of steel that rings at one exact frequency. Musicians use one to check a note.

**Changes:** `+ tuning fork, 440 Hz` · `+ guitar string, 444 Hz` · `+ the throb` · `+ the question`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = ?

### Step 2 · What do you hear? · predict

**Title:** Two close notes together

**Scene:** The fork and string stay. The loud/soft words go. Under them: "440 Hz + 444 Hz = ?" (tone `unknown`). After the reveal: a loudness strip (frame x 100–700, y 270–350, 0 to 1 s): the outline of the combined wave, two curves $\pm 2|\cos(2\pi \cdot 2t)|$ (`plot`, accent), pinching to zero at 0.125, 0.375, 0.625 and 0.875 s, labelled "loudness over 1 s" at the top left. Time labels under it: "0", "0.5 s", "1 s". Below: "one note, about 442 Hz, loud 4 times a second" (tone `result`).

**Body:**

The fork plays 440 Hz and the string plays 444 Hz, both at the same time and equally loud. What do you hear?

After the reveal:

You hear <b>one note, about 442 Hz</b>, halfway between the two. Its loudness swells and fades <b>4 times a second</b>. Each swell is called a <b>beat</b>.

**Callout (warn):** The beat is not a note. A 4 Hz note would be far too low to hear: your ears start at about 20 Hz. What you hear is a 442 Hz note getting louder and softer 4 times a second.

**Changes:** `− the loud and soft words` · `+ the sum to predict` · `~ (after you answer) + the loudness over 1 s`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = ? (after the answer: fb = 4 Hz)

**Interaction:** `predict`: "Played together, 440 Hz and 444 Hz sound like…" Choices: (a) "two separate notes, 440 Hz and 444 Hz" (b) "one higher note, 884 Hz" (c) "one note, about 442 Hz, that swells and fades" ✔ (d) "a very low 4 Hz hum". Hint for (a): "The two are so close that your ear can't pull them apart. Remember superposition: the air carries one wave, the sum." Hint for (b): "Waves add their displacements, not their frequencies. Adding two waves near 440 Hz still gives a wave near 440 Hz." Hint for (d): "Your ears can't hear anything as low as 4 Hz. Something else happens 4 times a second."

### Step 3 · In step, out of step · explore

**Title:** The two waves drift apart and back

**Scene:** The fork, string and strip go. Three graphs stacked on the left, each a 10 ms close-up around the moment $t$ (frames x 140–560): "440 Hz" (y 30–90, tone `blue`), "444 Hz" (y 105–165, tone `teal`), "sum" (y 180–300, tone `accent`, on the same scale, so twice as tall). Names on the left at x 80. Under them a small loudness strip for one beat (frame x 140–560, y 330–400, 0 to 0.25 s, outline curves, accent) with a dot (`counter`, ink) at the moment $t$, labelled "loudness" at the left. Right column (x 670): "t = 0.000 s", "phase difference: 0°", "sum: 2.00 A" and a word "in step: loud" (tone `result`). The slider moves $t$.

**Body:**

Zoom in on 10 ms of each wave. At $t = 0$ both waves start in step: crest on crest, so the sum is twice as big, <b>loud</b>.

Now drag time on. The 444 Hz wave is slightly faster, so it creeps ahead of the 440 Hz wave. At $t = 0.125$ s it is half a cycle ahead: crest on trough, the sum is nearly flat, <b>quiet</b>. At 0.25 s it is a whole cycle ahead, in step again: loud.

**Callout (concept):** This is the superposition from before: amplitude $2A\cos(\varphi/2)$ for a phase difference $\varphi$. The only new thing is that $\varphi$ keeps growing, so the sound keeps going from loud to quiet and back.

**Changes:** `− fork, string and strip` · `+ two close-up waves and their sum` · `+ one-beat loudness strip` · `+ time slider`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = 4 Hz

**Interaction:** `slider`: time $t$, 0 to 0.25 s in steps of 1/32 s (shown as 0.000, 0.031, 0.063, 0.094, 0.125, 0.156, 0.188, 0.219, 0.250 s; starts at 0). The close-ups, the dot, the readouts and the word update. Phase difference 0°, 45°, … 360°; sum 2.00, 1.85, 1.41, 0.77, 0.00, 0.77, 1.41, 1.85, 2.00 A. Words: "in step: loud" (0 and 0.25 s), "half a cycle apart: quiet" (0.125 s), otherwise "drifting".

### Step 4 · Counting the beats · derive

**Title:** Why 4 beats a second?

**Scene:** The close-ups go. The 1 s loudness strip (frame x 100–700, y 50–150) returns, with five dots (`counter`, tone `result`) on its top edge at 0, 0.25, 0.5, 0.75 and 1 s, and time labels under it at y 172. Below: a `panel` titled "Count the cycles in 1 s" (x 100, w 600): "string: 444 cycles; fork: 440 cycles", "the string gains $444 - 440 = 4$ cycles", "each cycle gained: in step once more, a loud moment", "$f_\text{beat} = f_2 - f_1 = 4$ Hz".

**Body:**

In one second the string vibrates 444 times and the fork 440 times. So the string <b>gains 4 whole cycles</b> on the fork. Each time it gains one more cycle, the two are back in step, crest on crest: a loud moment.

So the number of beats each second is the difference: $f_\text{beat} = f_2 - f_1$. The time from one beat to the next is $1 \div 4 = 0.25$ s.

With the trig identity for $\sin P + \sin Q$: $A\sin(2\pi \cdot 440t) + A\sin(2\pi \cdot 444t) = 2A\cos(2\pi \cdot 2t)\,\sin(2\pi \cdot 442t)$. That is a <b>442 Hz note</b> whose size, $2A\cos(2\pi \cdot 2t)$, changes slowly.

**Callout (warn):** The size curve $\cos(2\pi \cdot 2t)$ repeats only 2 times a second, so it is tempting to say 2 beats. But the sound is loud at both $+2A$ and $-2A$, twice in every cycle of that curve. That makes $2 \times 2 = 4$ beats a second.

**Changes:** `− the close-ups` · `+ the 1 s strip with its loud moments` · `+ the cycle count`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = 4 Hz

### Step 5 · Turn the peg · explore

**Title:** Tuning by ear

**Scene:** The panel goes. The 1 s strip stays, its outline and loud-moment dots following $f_2$ (at 440 Hz the outline is two flat lines with no dots). Below: `text` "$f_\text{beat} = 444 - 440 = 4$ Hz" (for $f_2$ below 440: "$f_\text{beat} = 440 - 436 = 4$ Hz"), "you hear about 442 Hz", and "4 loud moments every second" (tone `result`; at 440 Hz: "in tune: no beats, one steady note"). The slider sets the string's frequency $f_2$.

**Body:**

Asha turns the peg, and the string's frequency changes. Drag it and watch the beats.

The closer $f_2$ gets to 440 Hz, the <b>slower the beats</b>. At exactly 440 Hz they stop: the string is in tune. Too far past 440 Hz and they speed up again. The beat frequency is always the gap, whichever note is higher: $f_\text{beat} = |f_1 - f_2|$.

**Callout (tip):** Beats are easy to count only when the two notes are close, up to about 10 beats a second. Much further apart, the throb turns into a rough buzz, and then into two separate notes.

**Changes:** `− the panel` · `+ string-frequency slider` · `~ the strip follows the slider`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = 4 Hz (live: 434 → 6 Hz; 437 → 3 Hz; 440 → 0 Hz; 442 → 2 Hz; 446 → 6 Hz)

**Interaction:** `slider`: string frequency $f_2$, 434 to 446 Hz in steps of 1 Hz (starts at 444). The strip, the dots, the readouts and the metrics update.

### Step 6 · The waxed fork · predict

**Title:** Which side of 256 Hz?

**Scene:** The strip and readouts go. Two tuning forks: A on the left (x 160, tone `blue`, "A: 256 Hz") and B (x 400, tone `teal`, "B: ? Hz"), with "together: 3 beats a second" under them. On B's prong, a small blob of wax (`counter`, tone `muted`) labelled "wax", and "with wax on B: 5 beats a second". After the reveal: a `panel` (x 445, w 330) titled "Find B": "B: $256 - 3 = 253$ or $256 + 3 = 259$ Hz", "wax makes B vibrate more slowly", "259 Hz → lower → closer: fewer beats", "253 Hz → lower → further: more beats" (highlighted), "so B = 253 Hz". B's label becomes "B: 253 Hz" (tone `result`).

**Body:**

In a school lab, fork A is marked 256 Hz. Fork B has lost its label. Sounded together they give <b>3 beats a second</b>, so B is either 253 Hz or 259 Hz.

Then you stick a little wax on one of B's prongs. Extra mass makes a fork vibrate more slowly, so its frequency drops. Now you count <b>5 beats a second</b>. What was B?

After the reveal:

<b>B was 253 Hz.</b> Lowering 253 Hz moves it further from 256 Hz, so the beats speed up: with wax it is 251 Hz, and $256 - 251 = 5$.

If B had been 259 Hz, the wax would have moved it towards 256 Hz, and the beats would have slowed down.

**Changes:** `− the strip` · `+ forks A and B` · `+ the wax` · `~ (after you answer) + the working`

**Metrics:** f1 = 256 Hz · f2 = ? · fb = 3 Hz (after the answer: f2 = 253 Hz)

**Interaction:** `predict`: "Before the wax, fork B was…" Choices: (a) "259 Hz: more beats means a higher note" (b) "253 Hz" ✔ (c) "you still can't tell: beats only give the difference". Hint for (a): "The wax lowered B. If B started at 259 Hz, did lowering it move it closer to 256 Hz or further away?" Hint for (c): "On its own, a beat count only gives the gap. But the wax is a second clue: it tells you which way B moved, and whether the gap grew."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The 1 s loudness strip on the left (frame x 40–380, y 140–240) with its five loud-moment dots, beside a `panel` of rules (x 420, w 350).

**Body:**

- Two notes of close frequency played together give <b>one note</b> halfway between, which swells and fades.
- The waves drift in and out of step: in step is loud, half a cycle apart is quiet.
- The number of beats each second is the difference: $f_\text{beat} = |f_1 - f_2|$.
- The sum is $2A\cos\left(2\pi\frac{f_2 - f_1}{2}t\right)\sin\left(2\pi\frac{f_1 + f_2}{2}t\right)$.
- Musicians tune by ear until the beats stop; a second clue, like wax, tells you which note is higher.

**Callout (next):** Next: a siren rushing past changes pitch, even though the siren itself never changes. The Doppler effect.

**Changes:** `− the forks` · `+ the strip` · `+ recap card`

**Metrics:** f1 = 440 Hz · f2 = 444 Hz · fb = 4 Hz

## Recap

- Two waves of close frequencies $f_1$ and $f_2$ superpose into one note at $\frac{f_1 + f_2}{2}$ whose amplitude rises and falls.
- Beat frequency: $f_\text{beat} = |f_1 - f_2|$; beat period $1/f_\text{beat}$.
- Loud when the waves are in step, quiet when they are half a cycle apart.
- Beats vanish when the two frequencies are equal: tuning by ear.
- Loading a fork with wax lowers its frequency; if the beats speed up, it was the lower note.

## Practice

1. Two tuning forks of 512 Hz and 516 Hz are struck together. How many beats do you hear each second? — **Answer:** 4 — _Why:_ $f_\text{beat} = 516 - 512 = 4$ Hz.
2. A 300 Hz fork and an unknown fork give 6 beats in 2 s. What could the unknown frequency be? — **Answer:** 297 Hz or 303 Hz — _Why:_ $f_\text{beat} = 6 \div 2 = 3$ Hz, so the unknown is $300 \pm 3$ Hz.
3. Notes of 440 Hz and 446 Hz are played together. What pitch do you hear, and how many beats a second? — **Answer:** about 443 Hz, 6 beats a second — _Why:_ the note is halfway, $(440 + 446) \div 2 = 443$ Hz; the beats are $446 - 440 = 6$ Hz.
4. A guitar string gives 5 beats a second with a 440 Hz fork. Tightening the string a little (which raises its frequency) slows the beats to 2 a second. What was the string's frequency at first? — **Answer:** 435 Hz — _Why:_ it was 435 or 445 Hz; raising 445 Hz would move it away and speed the beats up, so it was 435 Hz, now 438 Hz ($440 - 438 = 2$).
5. Two flutes play 330 Hz and 333 Hz. How long is it from one loud moment to the next? — **Answer:** about 0.33 s — _Why:_ $f_\text{beat} = 333 - 330 = 3$ Hz, so the beat period is $1 \div 3 = 0.33$ s.

## Visuals needed

- `wave` (for kit `physics-2d`): close-ups of two waves and their sum, and the outline (envelope) of a beating wave over a longer time. Until the kit exists: `plot`s on `Frame`s; the outline is two `plot`s, $\pm 2|\cos(\pi \Delta f\, t)|$.
- Tuning fork (new): a U shape on a handle. Until the kit exists: two `rect` prongs, a `rect` base and a `segment` handle.
- Guitar string: a thick accent `segment` between two dark `rect` pegs.
- Loud-moment dots: small `counter`s on the outline; wax blob: a `counter`.
- `panel`: counting the cycles; finding the waxed fork; recap rules.

## Next up

`doppler-effect`: here two sources with different frequencies made the loudness change; next, one source with one frequency sounds higher or lower just because it is moving.
