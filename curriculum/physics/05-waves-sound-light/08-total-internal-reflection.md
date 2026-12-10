---
id: total-internal-reflection
module: 05-waves-sound-light
title: Total internal reflection and optical fibres
summary: Your messages travel as light through glass threads under the sea, round every bend. How does light, which goes in straight lines, follow a curve?
level: beginner
minutes: 9
requires: [refraction]
curricula: [ICSE 10, TN 10, IGCSE]
---

# Total internal reflection and optical fibres

## Why this matters

The internet reaches your phone through cables on the sea floor, and inside them light carries every message along threads of glass. The threads curve, yet the light doesn't leak out of the sides. The same trick lets doctors look inside your stomach and makes a diamond sparkle.

## Goals

1. See that light leaving glass bends away from the normal, and past a certain angle can't get out at all (ticks at step 3)
2. Find the critical angle from $\sin c = \frac{1}{n}$ (ticks at step 4)
3. Say when total internal reflection can happen: from a slower material into a faster one, beyond the critical angle (ticks at step 5)
4. Explain how an optical fibre carries light round bends (ticks at step 6)

## Misconceptions this lesson fixes

- **Light can always get out of glass; tilt it more and it bends more** → past 42° none of it gets out (steps 2–3).
- **At the surface some light always escapes** → beyond the critical angle all of it reflects; nothing is lost (step 3).
- **Total internal reflection can happen when light goes from air into glass** → light entering a slower material always gets in (step 5).
- **A fibre can be bent any amount** → on a sharp bend the light meets the wall below the critical angle and leaks out (step 6).

## Metrics (HUD)

| key     | label          | meaning                                                    |
| ------- | -------------- | ---------------------------------------------------------- |
| inside  | Angle inside   | angle between the beam and the normal, inside the glass    |
| outside | Angle outside  | angle between the escaping beam and the normal, in the air |
| crit    | Critical angle | the biggest inside angle at which light can still get out  |

Checked with python3, glass $n = 1.5$: air angle $= \sin^{-1}(1.5 \sin i)$. $i = 10° \to 15.1°$, $20° \to 30.9°$, $30° \to 48.6°$ (49°), $40° \to 74.6°$, $41° \to 79.8°$ (80°), $42°$ and above: $1.5 \sin i > 1$, no beam out ($50°$: $1.149$). Critical angles $c = \sin^{-1}(1/n)$: glass 41.8°, water ($n = 1.33$) 48.8°, diamond ($n = 2.42$) 24.4°. Water at 45°: $\sin^{-1}(1.33 \times 0.707) = 70.1°$. Light in glass: $3.00 \times 10^8 / 1.5 = 2.0 \times 10^8$ m/s; 1000 km takes $10^6 / (2.0 \times 10^8) = 0.005$ s. Fibre (step 6): band 40 units wide, beam launched 8° to the axis; gentle bend (radius 200) hits the walls at 82°, 62°, 62°, 77° (smallest 62°); sharp bend (radius 30) hits at 82°, then 32° and escapes (traced in python3 with the bend drawn as 0.5° facets; finer facets give the same whole-degree angles).

## Storyboard

### Step 1 · A thread of glass · problem

**Title:** How does light follow a bend?

**Scene:** A glass fibre drawn as a pale blue band (`polygon`, fill 0.2, 40 units wide, labelled "glass fibre (drawn much wider than real)"): it enters from the left at y 130, curves down round a gentle bend (radius 200) and leaves through the bottom of the stage at x 510. A torch (dark `rect`, labelled "torch") at the left end with a short red arrow "light in". At the far end a yellow glow (`counter`, accent) labelled "light out?". Across the top: "Light goes in straight lines. How does it get round the bend?" (tone `unknown`).

**Body:**

The internet reaches your phone through cables on the sea floor, linking Chennai and Mumbai to the rest of the world. Inside each cable are <b>optical fibres</b>: threads of very pure glass, thinner than a hair. Your messages travel along them as flashes of light.

Light travels in straight lines. Yet the fibre curves, and the light still comes out at the far end. <b>How does light follow a bend?</b>

**Changes:** `+ glass fibre with a bend` · `+ light going in at one end` · `+ "light out?" at the other`

**Metrics:** inside = ? · outside = ? · crit = ?

### Step 2 · Glass to air · predict

**Title:** What happens if you tilt the beam more?

**Scene:** The fibre goes. A half-round glass block (`polygon`, blue, fill 0.2, labelled "glass") with its flat face upright at x 420; centre C (420, 230), radius 170; "air" on the right. A dashed normal (horizontal `segment` through C, labelled "normal"). A red beam (`segment`, error tone) travels through the glass from the curved side straight to C, at 30° to the normal (angle mark "30°"). It leaves into the air bent away from the normal at 49° (angle mark "49°"). A faint reflected beam (alpha 0.35) goes back into the glass. At the top right: "What happens at 50°?" (tone `unknown`). After the reveal: the beam inside tilts to 50°, the beam in the air disappears and the reflected beam is bright, labelled "all reflected".

**Body:**

Shine a thin beam through a half-round glass block, aimed at the middle of its flat face. The beam meets the flat face at 30° to the <b>normal</b>, the line at right angles to the surface.

It leaves into the air bent <b>away from the normal</b>, at 49°, because light speeds up as it leaves glass. A faint part also reflects back into the glass. Now tilt the beam to 50° inside the glass. What happens?

After the reveal:

No light comes out at all. <b>All of it reflects back into the glass</b>, as if the flat face were a perfect mirror.

This is <b>total internal reflection</b>: total because all the light reflects, internal because it happens inside the glass.

**Changes:** `− fibre` · `+ half-round glass block with a beam` · `~ (after you answer) the beam tilts to 50° and all of it reflects`

**Metrics:** inside = 30° · outside = 49° · crit = ? (after the reveal: inside = 50° · outside = none: all reflected)

**Interaction:** `predict`: "At 50° to the normal inside the glass, the beam…" Choices: (a) "gets out into the air, bent even more, at about 80°" (b) "gets out along the surface, at 90°" (c) "reflects back into the glass, all of it" ✔ (d) "goes straight out without bending". Hint for (a): "A small tilt inside makes a big tilt outside. The beam outside reaches 90°, skimming the surface, long before 50° inside." Hint for (b): "The beam skims the surface at one inside angle only, a little under 42°. Tilt it more and it can't bend any further and still get out." Hint for (d): "Light bends whenever it crosses into a different material at a slant. The bigger the slant, the more it bends."

### Step 3 · Tilt the beam · explore

**Title:** Turn the beam slowly

**Scene:** As step 2 at 30°, with a slider for the angle inside the glass (0°–60°). The beam in the air, both angle marks and the brightness of the reflected beam follow it. A readout at the bottom right: "inside 30° → outside 49°". From 42° on, the beam in the air disappears, the reflected beam turns bright and the readout says "inside 45° → no light gets out".

**Body:**

Drag the slider to tilt the beam inside the glass. At 0° it goes straight out. As you tilt it, the beam in the air bends further from the normal, and it tilts <b>faster than the beam inside</b>.

At 41° inside, the beam outside is already at 80°, almost skimming the surface. At 42° and beyond, none gets out: the reflected beam is suddenly bright.

**Callout (tip):** A little light always reflects from glass, which is why you see a faint reflection in a window. Total internal reflection is different: all of the light reflects, so none is lost.

**Changes:** `+ angle slider` · `+ readout`

**Metrics:** inside = 30° · outside = 49° · crit = ? (live: 0° → 0°; 41° → 80°; 42° to 60° → none: all reflected)

**Interaction:** `slider`: angle inside the glass, 0°–60° in steps of 1° (starts at 30°). The beams, angle marks, readout and metrics update live.

### Step 4 · The critical angle · derive

**Title:** Where the beam can bend no further

**Scene:** The slider goes. The beam inside sits at 41.8°; the beam outside lies along the flat face (straight up from C), labelled "skims the surface (90°)"; angle mark "c" inside. On the right a `panel` "Critical angle of glass" with four lines: "$\sin(\text{outside}) = n \times \sin(\text{inside})$", "$\sin 90^\circ = 1.50 \times \sin c$", "$\sin c = \dfrac{1}{1.50} = 0.667$", "$c = 41.8^\circ$" (highlighted).

**Body:**

The beam in the air can bend at most to 90°, lying along the surface. The inside angle that makes this happen is the <b>critical angle</b>, $c$.

Snell's law, $\frac{\sin i}{\sin r} = n$, works backwards too, with the angle in air still on top. For light leaving glass ($n = 1.50$): $\sin(\text{outside}) = n \times \sin(\text{inside})$. Since $\sin 90^\circ = 1$, the critical angle has $\sin c = \frac{1}{1.50}$, so $c = 41.8°$.

At 50° inside, Snell's law asks for $\sin(\text{outside}) = 1.50 \times 0.766 = 1.15$. No angle has a sine bigger than 1, so there is no way out: all the light reflects.

**Callout (concept):** In short: $\sin c = \frac{1}{n}$. The bigger the refractive index, the smaller the critical angle.

**Changes:** `− slider` · `~ beam at the critical angle, skimming the surface` · `+ the working`

**Metrics:** inside = 41.8° · outside = 90° · crit = 41.8°

### Step 5 · Water, glass, diamond · explore

**Title:** Same beam, three materials

**Scene:** The panel goes. The block and beam from step 3, with the beam fixed at 45° inside. A `toggle` changes the material, and the block's label with it: **Water** (critical angle 49°): the beam gets out at 70°, with a faint reflection. **Glass** (42°) and **Diamond** (24°): no beam in the air; the reflected beam is bright, labelled "all reflected". A readout on the right: "critical angle 49°: 45° is less, so light gets out" or "critical angle 42°: 45° is more, so all of it reflects".

**Body:**

Keep the beam at 45° and change what the block is made of. In water the critical angle is 49°, so a 45° beam still gets out, bent to 70°. In glass (42°) and diamond (24°) it is trapped.

Diamond's tiny critical angle traps light inside a cut stone. It reflects round and round and only escapes through the top faces. That is why diamonds sparkle.

**Callout (warn):** Total internal reflection only happens when light tries to leave a material where it is slower (glass, water) for one where it is faster (air). Light going from air into glass always gets in, bending towards the normal.

**Changes:** `− panel` · `+ material switch: water, glass, diamond` · `~ beam fixed at 45°`

**Metrics:** inside = 45° · outside = none: all reflected · crit = 41.8° (water: outside = 70° · crit = 48.8°; diamond: outside = none: all reflected · crit = 24.4°)

**Interaction:** `toggle`: "Water", "Glass", "Diamond" (starts on Glass). The block label, the beams, the readout and the metrics switch.

### Step 6 · Inside a fibre · explore

**Title:** Bouncing round the bend

**Scene:** The block goes. The fibre from step 1. A red beam enters at the left end, tilted 8°, and reflects off the walls (small dots mark each reflection) until it leaves at the far end, which glows. A `toggle`: **Gentle bend** (radius 200) and **Sharp bend** (radius 30, the fibre turns tightly at x 310). On the sharp bend the beam meets the outer wall at 32°, less than 42°, and most of it escapes (a red beam out of the side, labelled "light leaks out"); the far end is dark. Readout on the right, two lines: "smallest angle at a wall: 62°" / "more than 42°: all reflects", or "angle at the wall: 32°" / "less than 42°: light escapes".

**Body:**

Light inside a fibre meets the wall at a big angle, more than the critical angle. So every time, <b>all of it reflects</b> and none leaks out. Reflection after reflection, it follows the fibre round gentle bends.

Now bend the fibre sharply. On the tight curve, the light meets the outer wall at only 32°, less than 42°, and escapes. That is why fibre cables must never be kinked.

**Callout (tip):** A real fibre is a glass core inside a coat of slightly different glass, the cladding. The light reflects where the two glasses meet, so scratches and dirt on the outside don't let it leak.

**Changes:** `− block` · `+ fibre with a beam reflecting inside` · `+ switch: gentle or sharp bend`

**Metrics:** inside = 62° (smallest) · outside = none: all reflected · crit = 41.8° (sharp bend: inside = 32° · outside = light escapes)

**Interaction:** `toggle`: "Gentle bend", "Sharp bend". The fibre, the beam, the readout and the metrics switch.

### Step 7 · Light pipes · insight

**Title:** Where total internal reflection is used

**Scene:** The fibre goes. A `table` (two columns, header row): "Use | How it works"; rows "Internet cables | light reflects along glass fibres for thousands of km", "Endoscope | fibres carry light into your stomach and the picture back out", "Binoculars | light meets a prism face at 45°, more than 42°: all of it reflects", "Diamond | trapped light sparkles out of the top faces". Under it: "In glass, light travels at $2.00 \times 10^8$ m/s: 1000 km in 0.005 s".

**Body:**

Doctors use bundles of fibres in an <b>endoscope</b>: some carry light down into your stomach, and others carry the picture back up. Binoculars use glass prisms instead of mirrors. The light meets the inside face at 45°, more than 42°, so all of it reflects and the picture stays bright.

In glass, light travels at $\frac{3.00 \times 10^8}{1.50} = 2.00 \times 10^8$ m/s. A message crosses 1000 km of fibre in 0.005 s, five thousandths of a second.

**Changes:** `− fibre` · `+ table of uses` · `+ speed of light in a fibre`

**Metrics:** inside = 45° (prism) · outside = none: all reflected · crit = 41.8°

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The fibre with the gentle bend and its beam from step 6, and under it the line "Beyond the critical angle, all the light reflects."

**Body:**

- Light leaving glass or water for air bends <b>away from the normal</b>.
- Beyond the <b>critical angle</b> it can't get out: <b>all</b> of it reflects. That is total internal reflection.
- $\sin c = \frac{1}{n}$: glass 42°, water 49°, diamond 24°.
- It only happens going from a slower material to a faster one (glass → air), never air → glass.
- Optical fibres trap light by total internal reflection, even round gentle bends.

**Callout (next):** Next: lenses, curved pieces of glass that bend light to make pictures.

**Changes:** `− table` · `+ the fibre and the rule`

**Metrics:** inside = 62° (smallest) · outside = none: all reflected · crit = 41.8°

## Recap

- Light going from glass or water into air bends away from the normal.
- At the critical angle the escaping beam skims the surface (90°); beyond it, all the light reflects.
- $\sin c = \frac{1}{n}$; glass ($n = 1.50$) 41.8°, water 48.8°, diamond 24.4°.
- Total internal reflection needs light going from a slower to a faster material, at more than the critical angle.
- Optical fibres, endoscopes, binocular prisms and diamonds all use it.

## Practice

1. Light inside water meets the surface at (a) 30° and (b) 60° to the normal. The critical angle of water is 49°. Which beam gets out into the air? — **Answer:** (a) gets out; (b) is totally internally reflected — _Why:_ 30° is less than 49°, so it refracts out; 60° is more than 49°, so all of it reflects.
2. A plastic has a refractive index of 1.6. What is its critical angle? — **Answer:** about 39° — _Why:_ $\sin c = \frac{1}{1.6} = 0.625$, and $\sin^{-1} 0.625 = 38.7°$.
3. Can total internal reflection happen when light goes from air into water? — **Answer:** no — _Why:_ light entering a slower material bends towards the normal, so there is always a way in; total internal reflection needs light leaving a slower material for a faster one.
4. In a periscope, a glass prism ($c = 42°$) turns light through 90°. The light meets the long face at 45°. Why does the prism reflect all the light? — **Answer:** 45° is more than the critical angle of 42°, so the light is totally internally reflected — _Why:_ beyond the critical angle no light can get out, so none is lost, unlike a silvered mirror, which absorbs a little.
5. A new material has a critical angle of 30°. What is its refractive index, and how fast does light travel in it? — **Answer:** $n = 2.0$; $1.5 \times 10^8$ m/s — _Why:_ $\sin 30° = 0.5 = \frac{1}{n}$, so $n = 2.0$; light travels at $\frac{3.00 \times 10^8}{2.0} = 1.5 \times 10^8$ m/s.

## Visuals needed

- `ray` (planned for `physics-2d`): a beam meeting a flat glass–air surface, with the refracted beam (Snell's law) and a reflected beam whose brightness jumps to full beyond the critical angle. Until the kit exists: `segment`s with arrows; `angle` marks for the angles.
- Half-round glass block: `polygon` (fill 0.2) with a dashed normal.
- `fibre` (new): a band with a bend whose walls reflect a beam; each reflection checked against the critical angle, the beam escaping where the angle is too small. Until the kit exists: a `polygon` band plus a small ray tracer in the lesson file that draws the beam as `segment`s and marks each reflection with a `counter`.
- `panel` for the critical-angle working; `table` for the uses.

## Next up

`lenses`: light bending at a curved glass surface, instead of a flat one, can bring a whole beam to a point and make a picture.
