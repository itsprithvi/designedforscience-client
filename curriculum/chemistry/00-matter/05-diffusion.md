---
id: diffusion
module: 00-matter
title: 'Diffusion: why smells spread'
summary: Peel an orange and soon the whole room smells of it, with no fan and no wind. Moving particles carry the smell all by themselves.
level: beginner
minutes: 8
requires: [particles-everywhere]
curricula: [CBSE 9, ICSE 7, TN 7, IGCSE]
---

# Diffusion: why smells spread

## Why this matters

Peel an orange at one end of a still room. A minute later someone 5 m away says, "I can smell orange." Nothing blew the smell across, and nobody carried it. The particles of the smell travelled on their own, and the way they do it explains why hot tea brews faster than cold.

## Goals

1. Describe diffusion as particles spreading out on their own (ticks at step 2)
2. Explain why fast particles still take a minute to cross a room (ticks at step 3)
3. Say how temperature changes the speed of diffusion (ticks at step 4)
4. Show with chances why particles end up spread out (ticks at step 5)
5. Predict that lighter particles diffuse faster (ticks at step 6)

## Misconceptions this lesson fixes

- **Smells need wind or a fan to spread** → in perfectly still air the particles' own movement spreads them (step 2).
- **Air particles move slowly, like a smell drifting** → they move at about 500 m/s; it is the billions of bumps that slow the spreading (step 3).
- **Particles "want" to spread out, or know where the empty space is** → each moves at random; spreading out is overwhelmingly the most likely result (step 5).
- **All gases spread at the same speed** → lighter ammonia particles travel farther than heavier hydrogen chloride particles in the same time (step 6).

## Metrics (HUD)

| key    | label                | meaning                                               |
| ------ | -------------------- | ----------------------------------------------------- |
| spread | Smell has reached    | how far the smell particles have spread               |
| speed  | Particle speed       | how fast one air particle moves                       |
| chance | All stay on one side | the chance that every particle stays in the left half |

Checked values (python3): mean speed of a nitrogen particle at 20 °C is $\sqrt{8kT/(\pi m)}$ = 471 m/s (rms 511 m/s), so "about 500 m/s". Each particle hits others billions of times a second. Chance that n particles are all in the left half: $(1/2)^n$: n = 2 → 1/4, 4 → 1/16, 10 → 1/1024, 20 → 1/1 048 576. Masses from the kit: $\ce{NH3}$ = 14.0 + 3 × 1.0 = 17.0; $\ce{HCl}$ = 1.0 + 35.5 = 36.5; 36.5 ÷ 17.0 = 2.15, so an ammonia particle is about half as heavy. $\ce{NH3 + HCl -> NH4Cl}$: 1 N, 4 H, 1 Cl on each side. Practice 3: $(1/2)^3 = 1/8$.

## Storyboard

### Step 1 · Orange in the air · problem

**Title:** How does the smell get across the room?

**Scene:** A still room (`rect` outline, x 110–690, y 90–360). At its left wall: an orange (`circle`, filled accent, centre (70, 330), r 24), labelled "peeled orange". At its right wall: a person (`counter`, person style, (730, 330)). Between them, inside the room, a dashed double arrow `segment` labelled "5 m", and a big "?" (tone `unknown`) above it. Top: `text` "No fan. No wind. Doors shut." Bottom: `text` "About a minute later: “I can smell orange!”"

**Body:**

Peel an orange at one end of a room with the doors and windows shut and no fan. About a minute later, a friend 5 m away can smell it.

Nothing blew the smell across. So <b>how did the smell get there?</b>

**Callout (concept):** You smell something when a few of its particles reach your nose. So the orange's particles must have crossed the room.

**Changes:** `+ a still room` · `+ an orange and a friend 5 m apart` · `+ the question`

**Metrics:** spread = ? · speed = ? · chance = ?

### Step 2 · Spreading out · explore

**Title:** Smell particles spread out on their own

**Scene:** The room becomes a `particleBox` (x 110–690, y 90–360, lid): 30 small grey air particles (r 7) spread through it, and 12 orange smell particles (r 8) that start crowded at the left end. A slider moves time on, 0–60 s; the smell particles spread through the whole room. The orange (`circle`) stays at the left wall, the person at the right, and a clock `text` above shows the time.

**Body:**

Drag the slider. The orange's particles start crowded near the orange. Bumped about by air particles, they wander off in every direction, and soon they are <b>spread through the whole room</b>.

Particles spreading out on their own, from where they are crowded to where they are few, is called <b>diffusion</b>.

**Callout (warn):** Diffusion needs no wind and no fan. Even in perfectly still air, the particles' own movement spreads them, though slowly. A fan only speeds it up.

**Changes:** `+ air particles` · `+ orange smell particles` · `+ slider: time`

**Metrics:** spread = near the orange (live: 15 s near the orange, 30 s halfway, 45 s nearly across, 60 s the whole room) · speed = ? · chance = ?

**Interaction:** `slider`: "Time (s)", 0–60 in steps of 15 (starts at 0). The smell particles spread from the left; the `spread` metric updates.

### Step 3 · Fast but slow · insight

**Title:** 500 metres a second, yet a minute to cross the room

**Scene:** The particle box goes. A long box (`rect`, x 60–740, y 120–330). A straight dashed arrow (`segment`) across the top (y 150) labelled "flying straight: 500 m in 1 s". Below it, one orange particle (`counter`) at the end of a zigzag trail of 14 short `segment`s that wanders from (100, 250) but ends only about a quarter of the way along, labelled "real path: billions of bumps every second".

**Body:**

Air particles are fast. At room temperature they fly at <b>about 500 metres per second</b>, faster than a jet plane.

But the room is crowded. A smell particle hits an air particle <b>billions of times every second</b>, and each bump sends it off in a new direction. Its path is a wild zigzag, so by bumping alone it would take days to get a few metres. In a real room, slow air currents (warmed by people, lamps and walls) carry the smell across in about a minute, and diffusion spreads it into every corner.

**Callout (insight):** In a liquid the particles touch, so bumps are even more frequent. That is why a drop of ink spreads through still water far more slowly than a smell through air.

**Changes:** `− particle box` · `+ a straight path and a zigzag path`

**Metrics:** spread = the whole room · speed = about 500 m/s · chance = ?

### Step 4 · Hot and cold tea · explore

**Title:** Hotter particles spread faster

**Scene:** The paths go. Two `glass` beakers of pale water side by side (bases (230, 390) and (570, 390), 220 × 240), each with a tea bag (`rect`, brown-ish accent) hanging at the top from a string `segment`. Over each beaker, 14 orange tea particles (a `particleBox` with no outline, second kind, spreading from the top). Labels above: "cold water, 10 °C" and "hot water, 80 °C". A toggle switches "Just dipped" / "After 2 minutes": just dipped, all the tea particles sit near the bag; after 2 minutes, in the cold water they have crept a little way down, while in the hot water they fill the whole beaker.

**Body:**

Dip one tea bag into cold water and another into hot water. Switch to "after 2 minutes". The hot tea is already brown all through; the cold one has <b>barely started</b>.

In hot water, the particles move faster, so they hit harder and more often, and the tea particles wander away from the bag faster. <b>The hotter it is, the faster diffusion happens.</b>

**Callout (tip):** The same is true in air: you smell hot food from much farther away than cold food.

**Changes:** `− the paths` · `+ cold and hot water, each with a tea bag` · `+ switch: just dipped or after 2 minutes`

**Metrics:** spread = hot: all through · cold: near the bag (just dipped: near the bags) · speed = faster when hotter · chance = ?

**Interaction:** `toggle`: "Just dipped" / "After 2 minutes". The tea particles spread a little in the cold beaker and all the way in the hot one.

### Step 5 · Why spread? · derive

**Title:** Bunched up is possible, but hugely unlikely

**Scene:** The beakers go. Left: a box (`rect`, x 60–420, y 120–360) with a dashed divider `segment` down the middle (x 240). n orange `counter`s all on the left half, and `text` "all on the left" above. Right: a `panel` (x 450, w 320) titled "Chance": "Each particle: left or right, 50 : 50", "All n on the left: $\frac{1}{2} \times \frac{1}{2} \times \dots$", "Every extra particle: × ½ again", and a highlighted last line "n particles: 1 in …". A slider picks n = 2, 4, 10 or 20.

**Body:**

Each particle moves at random, so at any moment it is as likely to be in the left half of the box as the right. For 2 particles, the chance that both are on the left is $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.

Drag the slider. Every extra particle halves the chance again. With 20, it is 1 in about a million. A real smell has billions of billions of particles, so the chance they all stay bunched up is <b>so small it never happens</b>. Spread out is what you see.

**Callout (warn):** Particles don't "want" to spread out, and they don't know where the empty space is. Each one moves at random. Spreading happens because there are far more ways to be spread out than bunched up.

**Changes:** `− beakers` · `+ a box split in two halves` · `+ chance panel` · `+ slider: number of particles`

**Metrics:** spread = the whole room · speed = about 500 m/s · chance = 1 in 4 (live: n = 4 → 1 in 16; 10 → 1 in 1024; 20 → 1 in 1 048 576)

**Interaction:** `slider`: "Particles", snaps 2, 4, 10, 20 (starts at 2). The counters on the left, the last panel line and the `chance` metric update.

### Step 6 · The white ring · predict

**Title:** Two gases race along a tube. Where do they meet?

**Scene:** The box and panel go. A long glass tube (`rect`, x 60–740, y 210–260) with a cotton-wool plug (`circle`, white) at each end: left labelled "ammonia, $\ce{NH3}$" and "17" underneath; right labelled "hydrogen chloride, $\ce{HCl}$" and "36.5". Above the tube: `text` "Where will the white ring form?". After the reveal: a white ring (`rect`, ink, x 455–475) appears 59 % of the way along from the ammonia end, labelled "white ring: ammonium chloride", and `text` $\ce{NH3 + HCl -> NH4Cl}$ underneath the tube.

**Body:**

A teacher puts cotton wool soaked in ammonia solution at one end of a long glass tube and cotton wool soaked in hydrochloric acid at the other. Their gases diffuse along the tube, and where they meet they make a <b>white ring</b> of a new solid. Where will it form?

After the reveal:

The ring forms <b>nearer the hydrogen chloride end</b>. An ammonia particle (17 on the scale chemists use) is about half as heavy as a hydrogen chloride particle (36.5), so at the same temperature it moves faster and travels farther in the same time.

Where they meet, they join up as ammonium chloride: $\ce{NH3 + HCl -> NH4Cl}$.

**Callout (tip):** Both gases are harmful to breathe, so a teacher does this in a fume cupboard, with stoppers in both ends of the tube.

**Changes:** `− box and panel` · `+ a glass tube with ammonia and hydrogen chloride at the ends` · `~ (after you answer) the white ring and its equation`

**Metrics:** spread = the whole room · speed = lighter is faster · chance = 1 in 1 048 576

**Interaction:** `predict`: "The white ring forms…" Choices: (a) "exactly in the middle" (b) "nearer the ammonia end" (c) "nearer the hydrogen chloride end" ✔ (d) "nowhere: the gases push each other back". Hint for (a): "That would mean both gases travel at the same speed. Compare how heavy their particles are." Hint for (b): "The ring forms where they meet. Which gas got farther? Lighter particles move faster." Hint for (d): "Gas particles have lots of empty space between them, so they can pass through each other's gas and meet."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The tube goes. A `particleBox` (x 60–420, y 110–330) with the smell particles spread out and the caption "Diffusion: from crowded to spread out". Right: three lines of `text`: "hotter → faster", "lighter → faster", "gas fast, liquid slow". Bottom: "Random movement + huge numbers = spreading".

**Body:**

- <b>Diffusion</b> is particles spreading out on their own, from where they are crowded to where they are few.
- It needs no wind: particles move by themselves, at about 500 m/s in air, but zigzag after billions of bumps.
- Diffusion is faster when it is <b>hotter</b>, for <b>lighter</b> particles, and in gases rather than liquids.
- Particles move at random; spreading out happens because bunched up is hugely unlikely.

**Callout (next):** Next: what is pure water, and what is a mixture? Pure substances and mixtures.

**Changes:** `− the tube` · `+ spread-out smell particles and the three rules`

**Metrics:** spread = the whole room · speed = about 500 m/s · chance = 1 in 1 048 576

## Recap

- Diffusion: particles spread out on their own, from crowded to spread out.
- It needs no wind; particles move by themselves.
- Air particles fly at about 500 m/s but zigzag after billions of bumps a second.
- Faster when hotter, for lighter particles, and in gases rather than liquids.
- Spreading out happens because there are far more ways to be spread out than bunched up.

## Practice

1. Someone sprays perfume in a closed, still room. Why can you soon smell it at the far side? — **Answer:** the perfume particles diffuse through the air — _Why:_ they move on their own and spread out from where they are crowded.
2. Which spreads its smell faster: a hot plate of biryani or a cold one? — **Answer:** the hot one — _Why:_ hotter particles move faster, so diffusion is faster.
3. A box holds 3 particles that move at random. What is the chance that all 3 are in the left half at the same moment? — **Answer:** 1 in 8 — _Why:_ $\frac{1}{2} \times \frac{1}{2} \times \frac{1}{2} = \frac{1}{8}$.
4. An ammonia particle has a mass of 17 and a hydrogen chloride particle 36.5 (on the scale chemists use). About how many times heavier is the hydrogen chloride particle, and which gas diffuses faster? — **Answer:** about 2 times; ammonia — _Why:_ 36.5 ÷ 17 ≈ 2.1, and lighter particles move faster at the same temperature.
5. Air particles move at about 500 m/s. Why does a smell take about a minute to cross a 5 m room? — **Answer:** the smell particles keep bumping into air particles — _Why:_ billions of bumps a second turn each path into a zigzag, so bumping alone would take days; slow air currents in the room carry the smell across, and diffusion spreads it.

## Visuals needed

- `particleBox`: air particles (heat 2) plus a second kind that diffuses from the left (`diffuse` 0–1), with a lid; a no-outline box of tea particles diffusing from the top over each beaker.
- `glass`: two beakers of pale water.
- `counter`: the person, the zigzagging particle, particles in the split box.
- `segment`: zigzag path, dashed divider, arrows; `rect`: room, tube, tea bags, white ring; `circle`: orange, cotton wool.
- `panel`: chance working.

## Next up

`pure-substances-and-mixtures`: when two kinds of particles spread through each other, you have a mixture; when there is only one kind, a pure substance.
