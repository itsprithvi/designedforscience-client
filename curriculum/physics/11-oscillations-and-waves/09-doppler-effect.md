---
id: doppler-effect
module: 11-oscillations-and-waves
title: 'The Doppler effect: the passing siren'
summary: An ambulance races past and its siren drops from a high "eee" to a low "ooo", yet the siren never changes its note. Watch the waves bunch up in front of it and spread out behind it.
level: intermediate
minutes: 10
requires: [travelling-waves, relative-velocity]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# The Doppler effect: the passing siren

## Why this matters

You are waiting to cross a busy road when an ambulance rushes past at 90 km/h. As it comes, its siren sounds high; the moment it passes, the note drops and stays low. The paramedics inside hear the same note all the time. The same effect lets the police measure a car's speed, lets doctors watch blood flow with ultrasound, and told astronomers that the universe is expanding.

## Goals

1. Predict what you hear as a siren comes towards you and then goes away (ticks at step 2)
2. See why the waves bunch up in front of a moving source and spread out behind it (ticks at step 3)
3. Show that a source moving towards you gives $f' = f\frac{v}{v - v_s}$ (ticks at step 4)
4. Follow the note you hear as a siren drives past you (ticks at step 5)
5. Find the note heard by a listener who moves towards or away from a source (ticks at step 6)

## Misconceptions this lesson fixes

- **The note keeps rising as the siren gets closer** → at a steady speed the note is steady and high while it comes, then drops quickly as it passes (step 2, step 5).
- **The siren changes its note, or the pitch changes because the sound gets louder** → the siren always plays 700 Hz; only the spacing of the waves in the air changes (step 3).
- **The waves ahead travel faster, so the note is higher** → sound always moves through still air at 343 m/s; the waves ahead are closer together, not faster (step 3).
- **A moving listener hears exactly the same change as a moving source at the same speed** → for sound they differ: 751 Hz against 755 Hz at 25 m/s (step 6).

## Metrics (HUD)

| key | label       | meaning                                     |
| --- | ----------- | ------------------------------------------- |
| vs  | Siren speed | speed of the source through the air, m/s    |
| vo  | Your speed  | speed of the listener through the air, m/s  |
| f   | You hear    | the frequency that reaches the listener, Hz |

Checked values (python3). Speed of sound $v = 343$ m/s in still air, siren $f = 700$ Hz, ambulance $v_s = 25$ m/s (90 km/h). At rest: $\lambda = 343 \div 700 = 0.49$ m; one period $T = 1 \div 700$ s. In one period the siren moves $25 \div 700 = 0.036$ m (0.0357). Ahead: $\lambda' = (343 - 25) \div 700 = 0.454$ m, $f' = 700 \times 343 \div 318 = 755.0$ Hz. Behind: $\lambda' = 368 \div 700 = 0.526$ m, $f' = 700 \times 343 \div 368 = 652.4$ Hz (shown as 652 Hz). Check: $343 \div 0.454 = 755.5$, $343 \div 0.526 = 652.1$. Step 3 speeds: 0 → 0.490 m, 700 Hz both ways; 25 → 0.454 / 0.526 m, 755 / 652 Hz; 50 → 0.419 / 0.561 m, 819 / 611 Hz; 100 → 0.347 / 0.633 m, 988 / 542 Hz; 150 → 0.276 / 0.704 m, 1244 / 487 Hz. Rings drawn 36 units apart at rest (73.5 units per metre), so the siren moves $36 \times v_s \div 343$ units per period: 0, 2.6, 5.2, 10.5, 15.7. Step 5: you stand 10 m from the road; with the ambulance $x$ m along the road from the point nearest you, only the part of its velocity towards you counts: $v_s\cos\theta$ with $\cos\theta = -x/\sqrt{x^2 + 10^2}$; $f' = 700 \times 343 \div (343 - 25\cos\theta)$: −100 m → 754.7 Hz, −50 → 753.9, −20 → 748.8, −10 → 738.0, 0 → 700.0, +10 → 665.7, +20 → 657.2, +50 → 653.3, +100 → 652.7 Hz (we ignore the time the sound takes to reach you). Moving listener at 25 m/s: towards $700 \times 368 \div 343 = 751.0$ Hz, away $700 \times 318 \div 343 = 649.0$ Hz. Practice: $500 \times 343 \div 323 = 531.0$ Hz; $500 \times 343 \div 363 = 472.5$ Hz; $(343 - 20) \div 500 = 0.646$ m; $343 \times 348 \div 343 = 348$ Hz; $750 \div 650 = (343 + v_s) \div (343 - v_s)$ gives $v_s = 343 \times 100 \div 1400 = 24.5$ m/s, and $f = 750 \times 318.5 \div 343 = 696.4$ Hz.

## Storyboard

### Step 1 · The passing siren · problem

**Title:** Why does the siren's note drop?

**Scene:** A road seen from the side: the ground (`segment`, muted, thick, y 320). An ambulance (`rect` body with a red "+" in `text`, a `rect` cab, two `circle` wheels, a `counter` light on top, tone `error`) at x 220, driving right, with an arrow "25 m/s" (tone `blue`) above it. You (`counter`, style `person`) stand at the roadside at x 620, labelled "you". At the top: "siren: 700 Hz, all the time". Above the road: "while it comes: ? Hz" (left) and "after it passes: ? Hz" (right), tone `unknown`. Bottom: "What do you hear, and why?" (tone `unknown`).

**Body:**

You wait at the side of a road. An ambulance races towards you at <b>25 m/s</b> (90 km/h), its siren sounding a steady <b>700 Hz</b>. As it comes, the siren sounds high. The moment it passes you, the note drops.

The siren itself never changes: the paramedics inside hear 700 Hz all the time. So what do you hear, and why is it different?

**Callout (concept):** We take the air to be still, and sound to travel through it at 343 m/s, as at 20 °C.

**Changes:** `+ road and ambulance` · `+ you, at the roadside` · `+ the questions`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = ?

### Step 2 · Coming and going · predict

**Title:** What does the siren sound like?

**Scene:** Same road and ambulance. After the reveal: the two `text`s become "while it comes: 755 Hz" and "after it passes: 652 Hz" (tone `result`), and the bottom line becomes "a steady high note, then a steady low note" (tone `result`).

**Body:**

The ambulance keeps a steady 25 m/s. While it drives towards you, and then away from you, what do you hear?

After the reveal:

While it comes, you hear a <b>steady higher note</b>, about 755 Hz. It does not keep rising. As it passes, the note falls quickly, and as it drives away you hear a <b>steady lower note</b>, about 652 Hz.

This change of frequency, caused by motion, is called the <b>Doppler effect</b>, after Christian Doppler, who first explained it in 1842.

**Changes:** `~ (after you answer) the two notes and the answer`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = ? (after the answer: f = 755 Hz, then 652 Hz)

**Interaction:** `predict`: "As the ambulance comes and then goes, you hear…" Choices: (a) "700 Hz all the time: it only gets louder, then softer" (b) "a note that rises higher and higher as it gets closer" (c) "a steady higher note while it comes, then a steady lower note as it goes" ✔ (d) "a lower note while it comes, because the sound has further to travel". Hint for (a): "Listen to a real siren go past: the note drops. Something about the motion changes the frequency, not only the loudness." Hint for (b): "The ambulance keeps the same speed, so whatever it does to the note stays the same until it passes." Hint for (d): "How far the sound travels changes how long it takes to arrive, not how often the crests arrive."

### Step 3 · Bunched-up waves · explore

**Title:** The waves bunch up in front

**Scene:** The road goes. A top view: the siren (`counter`, tone `error`) at (300, 215). Four rings (`circle`s, tone `blue`), the crests it sent out 1, 2, 3 and 4 periods ago, each centred where the siren was when it sent that crest: radii 36, 72, 108, 144. A listener behind (`counter`, person, x 45, "behind") and one ahead (x 490, "ahead"). At the top: "siren moving right at 25 m/s →". Under the rings: "each ring is one crest, sent out every 1/700 s". Right: a `panel` titled "What each listener hears" (x 530, w 245): "ahead: $\lambda$ = 0.454 m", "ahead: $f$ = 755 Hz", "behind: $\lambda$ = 0.526 m", "behind: $f$ = 652 Hz". Under it: "ahead: squashed, higher" and "behind: stretched, lower" (tone `result`). The slider sets the siren's speed.

**Body:**

Each ring is one crest of the siren's sound, spreading out at 343 m/s from the place where the siren was when it sent it. Drag the speed.

When the siren stands still, the rings share one centre and the crests are 0.49 m apart everywhere. When it moves, it <b>chases its own waves</b> in front and runs away from them behind. Ahead, the crests are squashed closer together: a shorter wavelength, so a <b>higher note</b>. Behind, they are stretched: a lower note.

**Callout (warn):** The siren never changes: it always sends out 700 crests a second, and each crest travels at 343 m/s. Only the spacing of the crests in the air changes. The note is higher ahead because the crests are closer together, not because they move faster, and not because the sound is louder.

**Changes:** `− road and ambulance` · `+ the rings from the moving siren` · `+ the two listeners` · `+ speed slider`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = 755 Hz ahead, 652 Hz behind (live: 0 → 700 Hz both; 50 → 819, 611 Hz; 100 → 988, 542 Hz; 150 → 1244, 487 Hz)

**Interaction:** `slider`: siren speed $v_s$, 0 to 150 m/s, stopping at 0, 25, 50, 100 and 150 m/s (starts at 25). The rings, the panel, the words and the metrics update. At 0: "siren standing still" and "the same all round: 700 Hz". Faster than a real ambulance, so the squashing is easy to see.

### Step 4 · How much higher? · derive

**Title:** Working out the new frequency

**Scene:** The rings go. A strip of air, to scale (900 units per metre), x 50–500: the siren (`counter`, tone `error`) at x 82 with a faint copy (`counter`, opacity 0.35) at x 50 where it was one period ago. A crest (`segment`, vertical, tone `blue`) at x 491, labelled "first crest", and another at x 82, "next crest". At the top: "in one period $T$, the time between two crests:". Three double arrows: x 50–491, "$vT = 0.490$ m"; x 50–82, "$v_sT = 0.036$ m"; x 82–491, "$\lambda' = (v - v_s)T = 0.454$ m" (tone `result`). Right: a `panel` titled "The new frequency" (x 520, w 255): "$\lambda' = \frac{v - v_s}{f}$", "$f' = \frac{v}{\lambda'} = f\frac{v}{v - v_s}$", "ahead: $700 \times \frac{343}{318} = 755$ Hz", "behind: $700 \times \frac{343}{368} = 652$ Hz". Bottom: "closer crests ahead: a higher note".

**Body:**

Follow one period, $T = \frac{1}{f}$. The first crest moves ahead a distance $vT$. Meanwhile the siren moves after it a distance $v_sT$, and then sends out the next crest. So the gap between the two crests is $\lambda' = (v - v_s)T = \frac{v - v_s}{f}$.

Sound still moves at $v$, so the crests reach you at a frequency $f' = \frac{v}{\lambda'} = f\frac{v}{v - v_s}$. Behind the siren the gap is $(v + v_s)T$, so $f' = f\frac{v}{v + v_s}$.

**Callout (insight):** The ambulance moves only 3.6 cm in each period, but the crests are only 49 cm apart, so that is a 7% squash: 755 Hz instead of 700 Hz. Your ear easily hears that as a different note.

**Changes:** `− the rings` · `+ one period, drawn to scale` · `+ the working`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = 755 Hz ahead, 652 Hz behind

### Step 5 · It drives past · explore

**Title:** The note as it passes you

**Scene:** A top view: the road (two `segment`s, y 75 and 115) and a small ambulance on it (`rect`s, light `counter`), at $x$ m along the road (3 units per metre, x 100–700). You (`counter`, person) at (400, 150), 10 m from the road, labelled "you". A dashed `segment` from the ambulance to you. Left: "ambulance: 50 m before you"; right: "you hear 754 Hz" (tone `result`). Below, a graph (frame x 100–700, y 200–370, −100 to +100 m across, 620 to 780 Hz up): the note you hear (`plot`, accent), a dot (`counter`, ink) at the ambulance's place, dashed levels at 755, 700 and 652 Hz labelled on the left, and under it "coming", "passing you", "gone past". The slider moves the ambulance.

**Body:**

Now drive the ambulance past you. Only the part of its velocity <b>towards you</b> squashes the waves you hear.

Far away it comes almost straight at you: a steady 755 Hz. Close to you it is moving sideways, so less of its speed is towards you, and the note falls fast: <b>700 Hz exactly as it passes</b>. Then it drives away, and the note settles at 652 Hz.

**Callout (tip):** The nearer you stand to the road, the faster the note drops as it passes. We ignore the short time the sound takes to reach you.

**Changes:** `− the strip of air and the working` · `+ road seen from above` · `+ graph of the note you hear` · `+ position slider`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = 754 Hz (live: −100 m → 755 Hz; −20 m → 749 Hz; −10 m → 738 Hz; 0 → 700 Hz; +10 m → 666 Hz; +20 m → 657 Hz; +100 m → 653 Hz)

**Interaction:** `slider`: ambulance position $x$, −100 to +100 m in steps of 10 m (starts at −50). The ambulance, the dashed line, the dot, the readouts and the metric update. Left word: "ambulance: 50 m before you", "ambulance: level with you" or "ambulance: 30 m past you".

### Step 6 · You move instead · insight

**Title:** Riding towards a siren

**Scene:** A factory siren standing still (`counter`, tone `error`, at (170, 215)) with four rings round it, all with the same centre (`circle`s, blue, radii 36–144). You on a scooter (`counter`, person) at (420, 215), labelled "you, on a scooter", with an arrow "25 m/s" pointing towards the siren (or away). At the top: "a factory siren stands still: 700 Hz". Right: a `panel` (x 500, w 270) titled "Riding towards it" or "Riding away": towards: "$\lambda$ is still 0.49 m", "you meet crests more often", "$f' = f\frac{v + v_o}{v}$", "$= 700 \times \frac{368}{343} = 751$ Hz"; away: "…more slowly", "$f' = f\frac{v - v_o}{v}$", "$= 700 \times \frac{318}{343} = 649$ Hz". Bottom: "you hear 751 Hz" (tone `result`). The toggle picks the direction.

**Body:**

Now the siren stands still and <b>you</b> ride a scooter at 25 m/s. The rings are evenly spaced, 0.49 m apart, so the wavelength is not squashed.

But riding towards the siren, you run into the crests. Relative to you they come at $v + v_o = 343 + 25 = 368$ m/s, so you meet more of them each second: $f' = f\frac{v + v_o}{v} = 751$ Hz. Riding away, they catch you more slowly: 649 Hz.

**Callout (insight):** At the same 25 m/s, a moving siren gives 755 Hz but a moving listener gives 751 Hz. For sound they are not quite the same, because the waves travel through the air, and what counts is how each one moves through it.

**Changes:** `− the road and graph` · `+ a siren standing still` · `+ you, moving` · `+ towards / away switch`

**Metrics:** vs = 0 m/s · vo = 25 m/s · f = 751 Hz (away: 649 Hz)

**Interaction:** `toggle`: "Towards the siren", "Away from the siren". The arrow, the panel, the bottom line and the metric change.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The rings of a siren moving right at 100 m/s on the left (siren at x 230), beside a `panel` of rules (x 400, w 370).

**Body:**

- A source moving through the air <b>squashes the waves ahead</b> of it and stretches them behind. Its own frequency never changes.
- Source moving towards you: $f' = f\frac{v}{v - v_s}$; away: $f' = f\frac{v}{v + v_s}$.
- You moving towards the source: $f' = f\frac{v + v_o}{v}$; away: $f' = f\frac{v - v_o}{v}$.
- Coming closer: higher note. Going away: lower note. At a steady speed each note stays steady.
- Only the part of the velocity along the line to the listener counts.

**Callout (next):** Next module: electric fields and circuits. Much later, the Doppler effect for light shows that distant galaxies are rushing away from us.

**Changes:** `− the scooter` · `+ the moving siren's rings` · `+ recap card`

**Metrics:** vs = 25 m/s · vo = 0 m/s · f = 755 Hz ahead, 652 Hz behind

## Recap

- Doppler effect: the frequency you receive changes when the source or you move through the medium.
- Moving source: $\lambda' = (v \mp v_s)/f$, so $f' = f\frac{v}{v \mp v_s}$ (− towards, + away).
- Moving listener: the wavelength is unchanged, but crests are met at a different rate: $f' = f\frac{v \pm v_o}{v}$ (+ towards, − away).
- Both together: $f' = f\frac{v + v_o}{v - v_s}$, with speeds counted positive when the two move towards each other.
- Uses: speed guns and radar, ultrasound scans of blood flow, and the redshift of galaxies.

## Practice

1. A train's horn plays 500 Hz. The train comes towards you at 20 m/s. What frequency do you hear? (Speed of sound 343 m/s.) — **Answer:** about 531 Hz — _Why:_ $f' = 500 \times \frac{343}{343 - 20} = 500 \times \frac{343}{323} = 531.0$ Hz.
2. The same train goes away from you at 20 m/s. What do you hear now? — **Answer:** about 472 Hz — _Why:_ $f' = 500 \times \frac{343}{363} = 472.5$ Hz.
3. How far apart are the crests of the horn's sound in front of the train in question 1? — **Answer:** 0.646 m — _Why:_ $\lambda' = (v - v_s) \div f = 323 \div 500 = 0.646$ m (at rest it would be $343 \div 500 = 0.686$ m).
4. You cycle at 5 m/s towards a temple bell ringing at 343 Hz. What frequency do you hear? — **Answer:** 348 Hz — _Why:_ $f' = 343 \times \frac{343 + 5}{343} = 348$ Hz.
5. A police car's siren sounds 750 Hz as it comes towards you and 650 Hz as it goes away. How fast is it going, and what note does the siren really play? — **Answer:** 24.5 m/s; about 696 Hz — _Why:_ $\frac{750}{650} = \frac{343 + v_s}{343 - v_s}$, so $v_s = 343 \times \frac{750 - 650}{750 + 650} = 24.5$ m/s; then $f = 750 \times \frac{343 - 24.5}{343} = 696.4$ Hz.

## Visuals needed

- Ambulance (new): side view from `rect`s (body, cab), `circle` wheels, a `counter` light and a red "+" `text`; a small top-view version.
- `wave` rings (for kit `physics-2d`): crests spreading from a moving source, each centred where the source was. Until the kit exists: `circle`s.
- One period to scale: `counter`s for the siren and its faint earlier place, vertical `segment`s for crests, double-arrow `segment`s with `text` labels.
- `plot`: the note heard against the ambulance's position, with dashed levels and a moving dot.
- `panel`: listener readouts; the working; moving listener; recap rules.

## Next up

`coulombs-law`: the next module starts on electric forces. Much later, `expanding-universe` uses the Doppler effect for light to show that the universe is expanding.
