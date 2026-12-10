---
id: ambulance-siren
module: cases
category: transport
uses: [doppler-effect, wave-speed]
title: Why a passing siren drops in pitch
summary: An ambulance’s siren sounds higher as it races towards you and lower as it drives away, yet the siren never changes. Work out the two notes, and use them to find the ambulance’s speed.
level: intermediate
minutes: 6
requires: []
---

# Why a passing siren drops in pitch

## Why this matters

Everyone has heard the “eee–ooo” of a siren going past. The siren plays one steady note the whole time; what changes is the spacing of the sound waves in the air. The same idea lets you work out how fast the ambulance was going from the two notes alone, and it is how speed guns and weather radar work.

## Metrics (HUD)

| key  | label           | meaning                                      |
| ---- | --------------- | -------------------------------------------- |
| vs   | Ambulance speed | how fast the ambulance drives along the road |
| hi   | Coming          | the note you hear while it comes towards you |
| lo   | Going           | the note you hear after it has passed        |
| drop | Drop            | coming − going                               |

## Storyboard

Model for the whole case: still air, sound at 343 m/s (20 °C), the siren at 700 Hz, the ambulance at a steady 25 m/s (90 km/h), the listener standing still. We use the note heard while the ambulance is still far off (coming almost straight at you) and after it is far past. The ambulance is drawn as in the doppler-effect lesson (rect body and cab, red “+”, circle wheels, a counter siren light). Crests in the air along the road are short vertical blue `segment`s, 150 scene units per metre, measured from the siren light; they keep their ids (cA1–cA4 ahead, cB1–cB4 behind) so they slide when the speed changes.

### Step 1 · The passing siren · problem

**Title:** Why does the siren’s note drop?

**Scene:** “siren: 700 Hz, all the time” at the top. Road (`segment`, tone `muted`) at y 330; the ambulance at x 200 with a blue arrow “25 m/s (90 km/h)”, “paramedics hear 700 Hz” under it. You (`counter` person) at x 620. “while it comes: ? Hz” and “after it passes: ? Hz” (tone `unknown`); “What do you hear?” at the bottom.

**Body:**

An ambulance races along the road at <b>25 m/s</b> (90 km/h). Its siren sends out a steady <b>700 Hz</b>: the paramedics inside hear that note all the time.

You stand at the roadside. As it comes towards you the siren sounds high, and the moment it passes, the note drops. What notes do you hear?

**Changes:** `+ road and ambulance` · `+ you, at the roadside` · `+ the two notes: ? Hz`

**Metrics:** vs = 25 m/s · hi = ? · lo = ? · drop = ?

### Step 2 · Your guess · predict

**Title:** How much higher?

**Scene:** As step 1.

**Body:**

Take sound to travel through still air at <b>343 m/s</b>, as at 20 °C. The ambulance keeps a steady 25 m/s towards you.

**Interaction:** `predict`

- Question: "While the ambulance comes towards you, what note do you hear?"
- "700 Hz: it only gets louder" — hint: "Loudness does change, but so does the note: listen to a real siren go past. The motion changes how often the crests reach you."
- "725 Hz: 700 plus the 25 m/s" — hint: "A speed in m/s and a frequency in Hz are different things, so they can’t be added. What matters is how much the motion squashes the waves."
- "About 755 Hz" ✓
- "1400 Hz: twice as high" — hint: "That would need the crests squashed to half their spacing. The ambulance would have to drive at half the speed of sound, about 170 m/s."

**After the reveal:** "<b>About 755 Hz</b> while it comes, then about 652 Hz after it passes: a drop of about 103 Hz. The next steps show where those numbers come from." The two notes fill in (tone `result`) and the bottom line becomes “a drop of about 103 Hz”.

**Changes:** `~ (after you answer) the two notes`

**Metrics:** vs = 25 m/s · hi = ? · lo = ? · drop = ? (after the reveal: 755 Hz · 652 Hz · 103 Hz)

### Step 3 · Squashed crests · insight

**Title:** The crests bunch up in front

**Scene:** − the roadside. “ambulance at 25 m/s →, siren 700 Hz” at the top; road at y 300, the ambulance at x 400. Four crests ahead, 0.454 m apart, and four behind, 0.526 m apart, with a two-headed arrow and label on the first gap each side. A listener at each end. Under the road: “behind: crests 0.526 m apart” / “you hear ? Hz” and “ahead: crests 0.454 m apart” / “you hear ? Hz” (tone `unknown`).

**Body:**

Standing still, the siren sends a crest every $\tfrac{1}{700}$ s, and each one races off at 343 m/s. So the crests are $343 \div 700 = 0.490$ m apart: that is the <b>wavelength</b>.

Moving, the ambulance <b>chases its own crests</b>. Between one crest and the next it drives $25 \div 700 = 0.036$ m forward. Ahead, the crests are only 0.454 m apart. Behind, they are stretched to 0.526 m.

**Changes:** `− the roadside` · `+ crests in the air, ahead and behind` · `+ the two gaps`

**Metrics:** vs = 25 m/s · hi = ? · lo = ? · drop = ?

### Step 4 · Work it out · derive

**Title:** Closer crests, higher note

**Scene:** − the crests. `panel` (left, title “Gap, then note”): “at rest: $\lambda = \dfrac{343}{700} = 0.490$ m”, “ahead: $\lambda = \dfrac{343 - 25}{700} = 0.454$ m”, “behind: $\lambda = \dfrac{343 + 25}{700} = 0.526$ m”, “coming: $700 \times \dfrac{343}{318} = 755$ Hz”, “going: $700 \times \dfrac{343}{368} = 652$ Hz”. Right: `table` (ahead / behind × gap / you hear), and “closer crests: higher note”.

**Body:**

Sound still travels at 343 m/s, so the note you hear is $f = v \div \lambda$, as in the wave-speed lesson. Ahead: $343 \div 0.454 \approx 755$ Hz. Behind: $343 \div 0.526 \approx 652$ Hz.

In one line: coming, $f\,\dfrac{v}{v - v_s} = 700 \times \dfrac{343}{318} = 755$ Hz; going, $700 \times \dfrac{343}{368} = 652$ Hz.

**Callout (warn):** The crests ahead do not travel faster: sound always moves through the air at 343 m/s. The siren doesn’t change either. Only the <b>spacing</b> of the crests changes, and closer crests arrive more often: a higher note.

**Changes:** `− the crests` · `+ the working` · `+ table of both notes`

**Metrics:** vs = 25 m/s · hi = 755 Hz · lo = 652 Hz · drop = 103 Hz

### Step 5 · Faster or slower · explore

**Title:** Drag the speed

**Scene:** The step 3 crests again, with the notes filled in.

**Body:**

Drag the slider. Standing still, the crests are 0.490 m apart all round and everyone hears 700 Hz.

The faster the ambulance, the more it squashes the crests ahead and stretches them behind, so the <b>bigger the drop</b>. At 40 m/s (144 km/h, a fast train) the note falls from 792 Hz to 627 Hz.

**Interaction:** `slider` ambulance speed, 0 to 40 m/s, step 5, start 25. Crests, gap labels, both notes and the metrics update: gap $= (343 \mp v_s) \div 700$, note $= 343 \div$ gap.

| speed   | 0   | 10  | 25  | 40  |
| ------- | --- | --- | --- | --- |
| coming  | 700 | 721 | 755 | 792 |
| going   | 700 | 680 | 652 | 627 |
| drop Hz | 0   | 41  | 103 | 165 |

**Changes:** `− the working` · `+ crests again` · `+ speed slider`

**Metrics:** vs = live · hi = live · lo = live · drop = live

### Step 6 · Hear the speed · insight

**Title:** The drop tells you the speed

**Scene:** − slider and crests. You (`counter` person) on the left with “coming: 755 Hz” and “going: 652 Hz”; “speed ≈ 25 m/s = 90 km/h” (tone `result`) below. `panel` (right, title “From the two notes”): “ratio: $755 \div 652 = 1.158$”, “$\dfrac{343 + v_s}{343 - v_s} = 1.158$”, “$1.158 \times (343 - v_s) = 343 + v_s$”, “$v_s = \dfrac{0.158 \times 343}{2.158} \approx 25$ m/s”.

**Body:**

Work backwards. You hear 755 Hz, then 652 Hz. Coming the note is $f\dfrac{v}{v - v_s}$ and going it is $f\dfrac{v}{v + v_s}$, so their ratio is $\dfrac{v + v_s}{v - v_s}$: the siren’s own note cancels.

Solve it and you get $v_s \approx 25$ m/s. <b>The size of the drop gives the speed</b>, even if you don’t know the siren’s note.

**Callout (tip):** Police speed guns use the same idea with radio waves: they bounce waves off a car and measure how much the frequency has changed.

**Changes:** `− slider and crests` · `+ the two notes you heard` · `+ working back to the speed`

**Metrics:** vs = 25 m/s · hi = 755 Hz · lo = 652 Hz · drop = 103 Hz

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The crests at 25 m/s with both notes.

**Body:**

- The siren always sends 700 Hz, and sound always travels at 343 m/s.
- A moving siren squashes the crests ahead (0.454 m) and stretches them behind (0.526 m).
- Note heard $= v \div \lambda$: about 755 Hz coming, 652 Hz going.
- Faster ambulance, bigger drop; the drop gives its speed.
- Physics used: the Doppler effect; wave speed.

**Callout (insight):** Doppler weather radar uses the same effect to measure how fast rain is moving, and some bats use it to track flying insects.

**Changes:** `− the working` · `+ crests at 25 m/s`

**Metrics:** vs = 25 m/s · hi = 755 Hz · lo = 652 Hz · drop = 103 Hz

## Visuals needed

- Ambulance from math-2d `rect`, `circle`, `counter` and `text`, as in the doppler-effect lesson; crests as vertical `segment`s.

## Numbers (checked with python3)

- $\lambda_0 = 343 / 700 = 0.490$ m; the ambulance moves $25 / 700 = 0.0357$ m per period.
- Ahead $318/700 = 0.4543$ m → $700 \times 343/318 = 755.0$ Hz; behind $368/700 = 0.5257$ m → $652.4$ Hz; drop 102.6 Hz.
- 40 m/s: 792.4 and 626.9 Hz. Half the speed of sound: 171.5 m/s.
- $755/652 = 1.158$; $v_s = 343 \times 0.158 / 2.158 = 25.1$ m/s.
