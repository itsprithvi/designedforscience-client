---
id: reflection
module: 05-waves-sound-light
title: Reflection and plane mirrors
summary: Stand 2 m from a mirror and your reflection seems to stand somewhere too. Where exactly? One simple rule about bouncing light gives the answer.
level: beginner
minutes: 8
requires: [what-is-a-wave]
curricula: [CBSE 7, CBSE 10, ICSE 9, TN 8, IGCSE]
---

# Reflection and plane mirrors

## Why this matters

Every morning you look in a mirror and see a copy of yourself looking back. That copy seems to stand somewhere: on the glass, or behind it? A barber, an eye doctor and an ambulance driver all use the answer. It comes from one rule about how light bounces.

## Goals

1. Measure the angles of incidence and reflection from the normal, and see that they are equal (ticks at step 2)
2. Explain why rough surfaces don't give a reflection, even though they follow the same rule (ticks at step 3)
3. Find where a plane mirror's image is, and prove it is as far behind as the object is in front (ticks at step 5)
4. List what a plane mirror image is like: same size, upright, virtual, swapped left to right (ticks at step 7)

## Misconceptions this lesson fixes

- **Angles are measured from the mirror's surface** → they are measured from the normal, the line at right angles to the mirror (step 2).
- **Rough things like paper don't reflect light** → every bit of the paper follows the law of reflection; the bits face different ways, so the light scatters (step 3).
- **Your reflection is on the surface of the mirror** → it is as far behind the glass as you are in front of it (steps 4–6).
- **Where the image is depends on where you look from** → every ray from the object, seen from anywhere, traces back to the same point (step 4).

## Metrics (HUD)

| key | label               | meaning                                                 |
| --- | ------------------- | ------------------------------------------------------- |
| i   | Angle of incidence  | angle between the incoming ray and the normal           |
| r   | Angle of reflection | angle between the reflected ray and the normal          |
| u   | Object to mirror    | how far the object (you, a flower) is in front of it, m |
| v   | Mirror to image     | how far behind the mirror the image seems to be, m      |

Checked (python3): law of reflection $r = i$ for $i = 0°, 10°, …, 80°$. A ray at 20° to the mirror surface has $i = 90° − 20° = 70°$. Mirror distances: you 2 m in front → image 2 m behind → 4 m from you; slider 1 m → 2 m apart, 3 m → 6 m apart. Practice: walking at 1 m/s towards the mirror, the gap to the image shrinks by 2 m every second. Eye-test room: chart 3.5 m from the mirror, so its image is 3.5 + 3.5 = 7 m from the chart wall; a patient 1 m from the chart wall is 7 − 1 = 6 m from the image (2.5 m to the mirror + 3.5 m behind it).

## Storyboard

### Step 1 · Your reflection · problem

**Title:** Where is your reflection?

**Scene:** A side view of a room: floor (`segment`, muted, y 380). A plane mirror on the wall (`segment`, blue, thick, x 400, y 120–380) with short hatching lines behind it (the back of the mirror). You (`counter` style person, r 55) stand 2 m in front of it (100 scene units per metre, x 200). A faint copy of you (alpha 0.35) behind the mirror at x 600 with "?" on it. Dimension line "2 m" from you to the mirror and "? m" from the mirror to the copy. At the top: "Where does your reflection stand?" (tone `unknown`).

**Body:**

You stand 2 m in front of a big wall mirror. In it you see a copy of yourself, looking back at you.

That copy seems to be standing somewhere. Is it on the glass? Behind it? <b>How far away from you is your reflection?</b>

**Changes:** `+ wall mirror` · `+ you, 2 m in front of it` · `+ your reflection: where?`

**Metrics:** i = ? · r = ? · u = 2 m · v = ?

### Step 2 · A bouncing beam · explore

**Title:** Light bounces at equal angles

**Scene:** The room goes. A mirror lies flat (`segment`, blue, thick, x 180–620, y 340) with hatching below it. A dashed line stands straight up from the middle of the mirror (x 400, y 340 up to 110), labelled "normal". A torch (small dark `polygon`) at the upper left shines a beam (`segment`, accent, arrow) to the middle of the mirror; the reflected beam (`segment`, given, arrow) leaves on the other side of the normal. Angle arcs (`angle`, from the normal): "i" between the normal and the incoming beam, "r" between the normal and the reflected beam. Readout under the mirror: "i = 40° r = 40°". The slider tilts the torch.

**Body:**

Shine a torch at a mirror in a dark room and the beam bounces off. To describe it, draw the <b>normal</b>: a line at right angles to the mirror, where the beam hits.

The <b>angle of incidence</b> $i$ is between the incoming beam and the normal. The <b>angle of reflection</b> $r$ is between the bounced beam and the normal. Tilt the torch: whatever you choose, <b>$r = i$</b>. At $i = 0°$ the beam goes straight back to the torch.

**Callout (warn):** Measure both angles from the normal, not from the mirror. A beam that makes 20° with the mirror's surface has $i = 90° − 20° = 70°$.

**Changes:** `− room` · `+ flat mirror with its normal` · `+ torch beam and the bounced beam` · `+ angle slider`

**Metrics:** i = 40° · r = 40° · u = ? · v = ? (live: i = 0° → r = 0°; i = 80° → r = 80°)

**Interaction:** `slider`: angle of incidence, 0°–80° in steps of 10° (starts at 40°). The torch, both beams, the angle arcs, the readout and the metrics update live.

### Step 3 · Smooth and rough · explore

**Title:** Why paper isn't a mirror

**Scene:** The slider and torch go. Three parallel beams (`segment`, accent, arrows) come in at $i = 40°$. A `toggle` switches the surface:

- **Smooth mirror:** the flat mirror from step 2. The three beams bounce off parallel (`segment`, given). Label: "regular reflection: you see an image".
- **Rough paper (zoomed in):** a bumpy surface (open `polygon`, muted, zigzag). Each beam hits a bit tilted a different way, with its own short dashed normal, and bounces off in a different direction. Label: "diffuse reflection: light scatters, no image".

**Body:**

A sheet of paper reflects light too. That is how you see it. So why can't you see your face in it?

Zoom in on the paper and its surface is bumpy. Each beam still bounces with <b>$r = i$</b>, but measured from the normal of the little bit it hits. Those bits face different ways, so the beams <b>scatter</b>. A mirror is so smooth that all its normals point the same way and the beams stay together.

**Callout (concept):** A smooth surface gives regular reflection (an image). A rough one gives diffuse reflection (no image). Both follow the law of reflection.

**Changes:** `− torch and slider` · `+ three parallel beams` · `+ switch: smooth mirror or rough paper`

**Metrics:** i = 40° · r = 40° · u = ? · v = ? (rough: i = 40° to the flat page; r = different for each beam)

**Interaction:** `toggle`: "Smooth mirror", "Rough paper". The surface, the normals, the bounced beams and the label switch.

### Step 4 · Where is the image? · predict

**Title:** Where does the flower seem to be?

**Scene:** Seen from above. A mirror stands up straight (`segment`, blue, thick, vertical, x 330, y 50–400) with hatching on its right. A flower (`counter`, red, r 16) 2 m in front of it (x 130, y 240), labelled "flower". Two eyes (almond `polygon`s with dark pupils) at the upper left: "you" (x 126, y 80) and "a friend" (x 60, y 170). One ray (`segment`, accent) from the flower hits the mirror and bounces into each eye (given, arrows). Dimension line "2 m" from the flower to the mirror. Text on the right: "Where does the flower's image seem to be?". After the reveal: the two bounced rays are traced back behind the mirror as dashed lines; they meet 2 m behind it, where a faint flower (alpha 0.35) appears, labelled "image". A second dimension line "2 m" from the mirror to the image.

**Body:**

Light from the flower bounces off the mirror into your eye. Your brain assumes light travels in straight lines. So where does it think the flower is?

After the reveal:

Trace the two bounced rays back in straight lines, behind the mirror. They meet at one point, <b>2 m behind the mirror</b>. That is where you see the flower's image. Rays from the flower that reach any eye, anywhere in front, trace back to that same point.

**Changes:** `− parallel beams and toggle` · `+ upright mirror seen from above` · `+ flower 2 m in front` · `+ rays into your eye and a friend's` · `~ (after you answer) the rays traced back to the image`

**Metrics:** i = ? · r = ? · u = 2 m · v = ? (after the reveal: v = 2 m)

**Interaction:** `predict`: "The flower's image seems to be…" Choices: (a) "on the surface of the mirror" (b) "2 m behind the mirror" ✔ (c) "behind the mirror, but how far depends on where you look from". Hint for (a): "The rays don't come from the glass. Trace each bounced ray back in a straight line: where do the lines meet?" Hint for (c): "Move your eye and different rays reach it, but every one of them traces back to the same point. The image stays put."

### Step 5 · Matching triangles · derive

**Title:** Why exactly 2 m behind?

**Scene:** As the step-4 reveal, with only your ray kept. A dashed line from the flower F straight across to the mirror at N, carried on to the image I. The point where the ray hits the mirror is M. Two triangles are shaded (`polygon`, fill 0.2): F-N-M (accent) and I-N-M (given). Equal angles at M are marked with `angle` arcs. On the right a `panel` "Why the image is 2 m behind" with five lines: "$\angle FMN = \angle IMN$", "right angles at $N$", "same side $MN$", "so the triangles match", "$IN = FN$" (highlighted).

**Body:**

The law of reflection makes the ray leave the mirror at the same angle it arrived. The dashed line continues the bounced ray straight on, so it makes that same angle with the mirror, on the other side.

So the two triangles have the same angle at $M$, a right angle at $N$ and the same side $MN$. They are <b>exact copies</b>, so $FN = IN$: the image is <b>as far behind the mirror as the object is in front</b>.

**Changes:** `− your friend and their ray` · `+ the two matching triangles` · `+ the reasoning, line by line`

**Metrics:** i = ? · r = ? · u = 2 m · v = 2 m

### Step 6 · Walk towards it · explore

**Title:** Your image walks with you

**Scene:** Back to the side view of step 1: you, the wall mirror, your reflection (now solid tone, alpha 0.5) behind it. Dimension lines "2 m" and "2 m" at y 405, and above them "you to image: 4 m" (`segment`, both arrows, y 75). The slider moves you from 1 m to 3 m from the mirror; your reflection moves to match.

**Body:**

Now answer the first question. You stand 2 m in front of the mirror, so your reflection is 2 m behind it: <b>4 m from you</b>.

Slide yourself closer or farther. Your reflection always stays exactly as far behind the glass as you are in front. Step 1 m closer and the gap between you and your reflection shrinks by 2 m.

**Changes:** `− flower and triangles` · `+ you and your reflection` · `+ distance slider`

**Metrics:** i = ? · r = ? · u = 2 m · v = 2 m (live: 1 m → v = 1 m; 3 m → v = 3 m)

**Interaction:** `slider`: your distance from the mirror, 1–3 m in steps of 0.5 m (starts at 2 m). You, your reflection, the dimension lines and the metrics update live.

### Step 7 · What the image is like · insight

**Title:** Upright, same size, virtual and swapped

**Scene:** The room goes. A `table` on the left (x 40), "Plane mirror image" with rows: "Where | as far behind as the object is in front", "Size | the same as the object", "Way up | upright", "Left and right | swapped", "Real or virtual? | virtual: no light really goes there". On the right: the word "AMBULANCE" written back to front (the text flipped, as painted on the front of an ambulance), labelled "painted on the front"; below it the normal word "AMBULANCE", labelled "seen in a driver's mirror".

**Body:**

A plane mirror's image is the same size as you and upright. It is <b>virtual</b>: no light actually goes behind the mirror, so you could never catch the image on a sheet of paper there.

It is also <b>swapped left to right</b>: raise your right hand and your reflection raises its left. That is why AMBULANCE is painted back to front. In the mirror of the car ahead, it reads the right way round.

**Callout (warn):** Your reflection is not on the glass. It is as far behind the mirror as you are in front of it.

**Changes:** `− room and slider` · `+ table of the image's properties` · `+ AMBULANCE, back to front and in a mirror`

**Metrics:** i = 40° · r = 40° · u = 2 m · v = 2 m

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The flat mirror with its normal, a beam bouncing at $i = r = 40°$ (left), and the side view of you 2 m from the mirror with your reflection 2 m behind it, small (right). Under them: "Angle in = angle out. Image as far behind as you are in front."

**Body:**

- Measure angles from the <b>normal</b>, the line at right angles to the mirror.
- <b>Law of reflection:</b> the angle of reflection equals the angle of incidence, $r = i$.
- Rough surfaces follow the same law, but scatter light: diffuse reflection, no image.
- A plane mirror's image is <b>as far behind</b> the mirror as the object is in front.
- It is the same size, upright, virtual and swapped left to right.

**Callout (next):** Next: bend the mirror into a curve, like a spoon, and the image can turn upside down or grow.

**Changes:** `− table` · `+ the two rules`

**Metrics:** i = 40° · r = 40° · u = 2 m · v = 2 m

## Recap

- The normal is the line at right angles to the surface; measure angles from it.
- Law of reflection: angle of reflection = angle of incidence.
- Smooth surface: regular reflection, an image. Rough surface: diffuse reflection, scattered light.
- Plane mirror: image as far behind as the object is in front, same size, upright, virtual, swapped left to right.

## Practice

1. A ray hits a plane mirror with an angle of incidence of 35°. What is the angle of reflection? — **Answer:** 35° — _Why:_ the law of reflection says $r = i$.
2. A ray makes an angle of 20° with the surface of a mirror. What are the angles of incidence and reflection? — **Answer:** 70° and 70° — _Why:_ angles are measured from the normal: $90° − 20° = 70°$, and $r = i$.
3. You stand 1.5 m in front of a mirror. How far are you from your image? — **Answer:** 3 m — _Why:_ the image is 1.5 m behind the mirror, so $1.5 + 1.5 = 3$ m from you.
4. You walk towards a mirror at 1 m/s. How fast does the gap between you and your image shrink? — **Answer:** 2 m/s — _Why:_ each second you are 1 m closer to the mirror and your image is 1 m closer too, so the gap shrinks by 2 m every second.
5. An eye clinic needs patients to read a chart from 6 m away, but the room is only 3.5 m long. The chart hangs on one wall and a mirror on the opposite wall. Where should the patient sit, facing the mirror? — **Answer:** 1 m from the chart wall (2.5 m from the mirror) — _Why:_ the chart's image is 3.5 m behind the mirror, 7 m from the chart wall; sitting 1 m from that wall leaves $7 − 1 = 6$ m to the image.

## Visuals needed

- `mirror` (planned for `physics-2d`): a plane mirror with hatching on its back. Until then: a thick blue `segment` plus short `segment`s for the hatching.
- `ray`: incoming and reflected rays as `segment`s with arrows; dashed `segment`s for rays traced back behind the mirror.
- Torch: a small dark `polygon` turned along the beam. Eye: an almond `polygon` with a `counter` pupil.
- `angle` arcs for $i$ and $r$, measured from a dashed normal.
- Rough paper: an open zigzag `polygon` with short dashed normals at each hit.
- `counter` person for you and your reflection (alpha); `table` of the image's properties; `text` flipped with `flipX: -1` for the back-to-front AMBULANCE.

## Next up

`curved-mirrors`: the same law of reflection, used on a curved surface, explains why a spoon turns you upside down and a shaving mirror makes your face bigger.
