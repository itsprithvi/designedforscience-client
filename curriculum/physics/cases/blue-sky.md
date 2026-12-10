---
id: blue-sky
module: cases
category: nature
uses: [electromagnetic-spectrum, wave-speed]
title: Why the sky is blue and sunsets are red
summary: The same white sunlight makes a blue sky at noon and a red Sun at sunset. Find the one rule about wavelength that explains both.
level: beginner
minutes: 6
requires: []
---

# Why the sky is blue and sunsets are red

## Why this matters

Everyone has asked it as a child. The answer uses two ideas from the course: each colour of light is a wave with its own wavelength, and $c = f\lambda$ links wavelength and frequency. Add one measured rule about how tiny air molecules scatter light, and both the blue sky and the red sunset follow.

## Metrics (HUD)

| key  | label      | meaning                                         |
| ---- | ---------- | ----------------------------------------------- |
| lam  | Wavelength | wavelength of the colour being looked at        |
| f    | Frequency  | its frequency, from $f = c \div \lambda$        |
| scat | Scattered  | how strongly air scatters it, compared with red |

## Storyboard

Model: sunlight is a mix of colours; air molecules are far smaller than a light wave and scatter light as $1 \div \lambda^4$ (Rayleigh scattering, stated as a measured rule). Typical wavelengths: red 700 nm, orange 600 nm, yellow 580 nm, green 530 nm, blue 450 nm, violet 400 nm. $c = 3.00 \times 10^8$ m/s. Waves are drawn as open `polygon`s at 0.5 scene units per nanometre.

### Step 1 · Blue sky, red Sun · problem

**Title:** Why is the sky blue, and the sunset red?

**Scene:** Two skies side by side (`rect`s with ground strips): "Noon" (tone `blue`, Sun `counter` tone `given` high up) and "Sunset" (tone `accent`, Sun tone `error` low). Under them "blue sky: why?" and "red Sun: why?" (tone `unknown`).

**Body:**

At noon the sky is <b>blue</b>. At sunset the same Sun looks orange-red and the sky near it glows red.

It is the same white sunlight shining through the same air. So where does the blue come from, and where does it go at sunset?

**Changes:** `+ the sky at noon` · `+ the sky at sunset`

**Metrics:** lam = ? · f = ? · scat = ?

### Step 2 · Colours are waves · derive

**Title:** Each colour is a different wavelength

**Scene:** − the skies. A blue wave "blue: λ = 450 nm" above a red wave "red: λ = 700 nm" (same scale). `panel` (title "$f = c \div \lambda$"): "blue: $f = 3.00 \times 10^8 \div 450 \times 10^{-9} = 6.67 \times 10^{14}$ Hz", "red: … $= 4.29 \times 10^{14}$ Hz".

**Body:**

Visible light is one part of the <b>electromagnetic spectrum</b>. White sunlight is a mix of colours, and each colour is a wave with its own wavelength $\lambda$, the distance from one crest to the next.

Blue light has a wavelength of about 450 nm (a nanometre is a billionth of a metre), red about 700 nm. All travel at $c$, so from $c = f\lambda$, the shorter blue waves come more often: they have the higher frequency.

**Callout (concept):** Here 1 nm is drawn as half a scene unit, so both waves are hugely magnified. Their sizes compare correctly.

**Changes:** `− the skies` · `+ a blue wave and a red wave` · `+ their frequencies`

**Metrics:** lam = 450 nm vs 700 nm · f = 6.67 vs 4.29 × 10¹⁴ Hz · scat = ?

### Step 3 · Your guess · predict

**Title:** Which colour does the air throw sideways most?

**Scene:** − waves. A beam "sunlight: all colours" hits an "air molecule" (`counter`, tone `teal`) and "carries on"; six dashed arrows leave the molecule, with "which colour most?" (tone `unknown`). After the reveal: each arrow becomes a long blue arrow beside a short red one (5.9 times shorter), the beam that carries on turns `accent`, "carries on: less blue", and "blue: 5.9 × red".

**Body:**

Air is mostly tiny molecules of nitrogen and oxygen, far smaller than any light wave. When sunlight hits one, a little of it is <b>scattered</b>: sent off in all directions.

**Interaction:** `predict`

- Question: "Which colour do air molecules scatter the most?"
- "Red: its bigger waves hit more air" — hint: "A longer wave is not a bigger target here. Molecules are far smaller than any light wave, and they respond most to the waves that wiggle fastest."
- "All colours the same" — hint: "Then the scattered light would be as white as sunlight, and the sky would look white, not blue."
- "Blue: its waves are shorter" ✓
- "None: the sky reflects the blue sea" — hint: "The sky is just as blue over a desert. Air itself sends the blue to you."

**After the reveal:** "<b>Blue</b>, the shorter wave. Tiny molecules scatter short waves far more strongly than long ones: blue about 5.9 times as much as red. That scattered blue reaches your eyes from every part of the sky."

**Changes:** `− waves` · `+ sunlight hitting an air molecule` · `~ (after you answer) the scattered light`

**Metrics:** lam = ? · f = ? · scat = ? (after the reveal: lam = 450 nm · scat = 5.9 × red)

### Step 4 · One over λ⁴ · derive

**Title:** Half the wavelength, 16 times the scattering

**Scene:** − molecule. `chart` of scattering compared with red for 700, 600, 580, 530, 450 and 400 nm (1, 1.9, 2.1, 3.0, 5.9, 9.4), each bar in its colour, "wavelength (nm)" under it. `panel` (title "$(700 \div 450)^4$"): "$700 \div 450 = 1.556$", "$1.556^2 = 2.42$", "$2.42^2 = 5.86$", "blue: about 5.9× red".

**Body:**

Experiments (first explained by Lord Rayleigh in 1871) show that scattering by tiny molecules grows as $1 \div \lambda^4$. Halve the wavelength and the scattering goes up $2^4 = 16$ times.

Blue against red: $700 \div 450 = 1.556$. Multiply it by itself four times: $1.556^4 \approx 5.86$. So blue is scattered about <b>5.9 times</b> as much as red.

**Callout (warn):** The sky is not blue because it reflects the sea. It is blue over deserts and snowfields too. If anything, the sea looks blue partly because it reflects the sky.

**Changes:** `− molecule` · `+ scattering for six colours` · `+ the sum for blue`

**Metrics:** lam = 450 nm · f = 6.67 × 10¹⁴ Hz · scat = 5.86 × red

### Step 5 · Pick a colour · explore

**Title:** Shorter waves scatter far more

**Scene:** − six colours. Left: the red wave "red, 700 nm" and a wave of the chosen wavelength in its colour, with "$f = c \div \lambda = …$". Right: a two-bar `chart`, red (1) against the chosen wavelength $(700 \div \lambda)^4$.

**Body:**

Drag the wavelength from violet (400 nm) to red (700 nm). Watch the frequency and the scattering compared with red.

Violet scatters even more than blue, 9.4 times red. The sky still looks blue, because sunlight has less violet than blue in it, and our eyes are less sensitive to violet.

**Interaction:** `slider` Wavelength (nm), 400–700, step 10, start 450. The wave, its colour, the bar and the metrics update: $f = c \div \lambda$, scattering $(700 \div \lambda)^4$.

**Changes:** `− six colours` · `+ a wavelength you choose, against red`

**Metrics:** lam = live · f = live · scat = live

### Step 6 · Sunset · insight

**Title:** At sunset, the blue is scattered away

**Scene:** − slider. The Earth's surface and the dashed "top of the air" as `arc`s of circles centred below the stage; you (`counter` person) on top. A short vertical ray "noon: short path through air"; a long horizontal ray from the right, yellow turning red, "sunset: about 38 times as much air", with two blue arrows leaving it, "blue scattered away". Note: "air drawn far thicker than real".

**Body:**

At noon, sunlight crosses the air on a short path. At sunset it skims along the ground through about <b>38 times as much air</b> (a standard figure for the Sun on the horizon).

All along that long path, blue keeps being scattered out sideways. By the time the light reaches you, mostly orange and red are left. The blue lights up someone else’s afternoon sky.

**Callout (insight):** Dust and smoke in the air make sunsets even redder: they scatter away still more of the shorter waves.

**Changes:** `− slider` · `+ the short noon path and the long sunset path`

**Metrics:** lam = 700 nm · f = 4.29 × 10¹⁴ Hz · scat = 1 × red

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The two skies of step 1, now labelled "blue scattered all over the sky" (tone `blue`) and "blue scattered away on the way" (tone `error`).

**Body:**

- Each colour of light is a wave: blue about 450 nm, red about 700 nm. From $c = f\lambda$, blue has the higher frequency.
- Air molecules scatter light as $1 \div \lambda^4$: blue about 5.9 times as much as red.
- Scattered blue comes at you from all over the sky: a blue sky.
- At sunset the long path through the air scatters the blue away, leaving red.
- Physics used: the electromagnetic spectrum; wave speed $v = f\lambda$.

**Callout (insight):** On the Moon there is no air to scatter light, so the sky is black even in full sunshine.

**Changes:** `− the paths` · `+ both skies, explained`

**Metrics:** lam = 450 vs 700 nm · f = 6.67 vs 4.29 × 10¹⁴ Hz · scat = 5.9 × red

## Visuals needed

- Waves: open `polygon`s; scattering: arrowed `segment`s from a small `counter`; bars: `chart` with `catTones`; Earth and air: large `arc`s.
