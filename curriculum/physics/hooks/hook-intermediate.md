---
id: hook-intermediate
module: hooks
title: The monkey and the hunter
summary: A keeper fires a dart at a monkey that lets go of its branch at the same instant. Where should they aim?
level: intermediate
minutes: 3
requires: []
curricula: [Hook for the Intermediate layer (Modules 07–14)]
---

# The monkey and the hunter

## Why this matters

Throwing, launching and orbiting all come from one idea: a sideways motion and a falling motion happen at the same time without disturbing each other. The Intermediate layer turns that idea, and many more, into tools you can calculate with.

## Metrics (HUD)

| key   | label | meaning                                                 |
| ----- | ----- | ------------------------------------------------------- |
| speed | Speed | how fast the dart leaves the gun, in m/s                |
| time  | Time  | seconds until the dart reaches the monkey's branch line |
| drop  | Drop  | how far both have fallen by then, in metres             |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** A monkey that lets go

**Scene:** Axes-free field: ground line at y 400. A dart gun (`polygon`) at the bottom-left, 0 m. A tree on the right; a monkey (`counter`, style `person`, brown) hangs from a branch 20 m across and 10 m up. Distance labels "20 m" along the ground and "10 m" up the tree. Right-top: `text` "Aim where? ?" (tone `unknown`).

**Body:**

A zoo keeper must hit an escaped monkey with a sleeping dart. The monkey hangs from a branch <b>20 m away and 10 m up</b>.

The clever monkey lets go of the branch <b>at the instant it sees the flash</b>. Where should the keeper aim?

**Changes:** `+ ground, gun, tree, monkey` · `+ distances` · `+ question`

**Metrics:** speed = 25 m/s · time = ? · drop = ?

### Step 2 · Your guess · predict

**Title:** Where should the keeper aim?

**Scene:** As step 1, with three faint dashed aiming lines from the gun: above the monkey, at the monkey, below the monkey. Answer cards on the right.

**Body:**

The dart falls as it flies. The monkey falls too. Make a guess.

**Interaction:** `predict`

- Question: "Where should the keeper aim?"
- "Above the monkey, because the dart drops" — hint: "The dart does drop. But so does the monkey, starting at the same moment."
- "Straight at the monkey" ✓
- "Below the monkey, because it falls" — hint: "The monkey falls, but the dart falls with it. Aim low and the dart passes underneath."
- "It can't be hit" — hint: "Try it: both drop by exactly the same amount."

**After the reveal:** "Aim <b>straight at the monkey</b>. Dart and monkey fall the same distance in the same time, so they meet. Try any speed."

**Changes:** `+ aiming lines` · `+ answer cards`

**Metrics:** speed = 25 m/s · time = ? · drop = ?

### Step 3 · Change the speed · explore

**Title:** Any speed still hits

**Scene:** The straight aiming line (dashed, 26.6° up). The dart's curved path (`plot`, tone `result`) from the gun to where it meets the monkey. The monkey's straight-down path (dashed) from the branch to the same point. A star where they meet. A short vertical `vector` beside the meeting point labelled with the drop.

**Body:**

Drag the slider to change the dart's speed. A fast dart meets the monkey high up; a slow one meets it lower down. It <b>always hits</b>, because both fall the same distance.

Only if the dart is slower than about 15.7 m/s do both reach the ground first.

**Interaction:** `slider` speed, 12–40 m/s, step 1, start 25.

**Changes:** `− answer cards` · `+ dart path` · `+ monkey path` · `+ slider`

**Metrics:** speed = v m/s · time = 20 ÷ (0.894 v) s (2 dp) · drop = 4.9 × time² m (1 dp)

Check values: 20 m/s → 1.12 s, 6.1 m (meet 3.9 m up) · 25 → 0.89 s, 3.9 m (meet 6.1 m up) · 30 → 0.75 s, 2.7 m · 40 → 0.56 s, 1.5 m. Below 15.7 m/s: "both reach the ground first" (the monkey falls 10 m in 1.43 s).

### Step 4 · Two motions at once · derive

**Title:** Gravity pulls both down the same

**Scene:** Left: the straight line the dart would follow with no gravity, ending at the branch. Below every point on that line, a short `vector` showing the drop ½gt² at times 0.3, 0.6 and 0.89 s; the drops are the same for the dart and the monkey. Right: `panel`, lines revealed together: "no gravity: dart flies straight to the branch" · "with gravity: everything falls $\tfrac12 g t^2$" · "after 0.89 s: $\tfrac12 \times 9.8 \times 0.89^2 = 3.9$ m" · "dart: 3.9 m below the line; monkey: 3.9 m below the branch".

**Body:**

Imagine there were no gravity: the dart would fly in a straight line to the branch. Gravity pulls the dart down from that line by <b>½gt²</b>. It pulls the monkey down from the branch by exactly the same amount.

The sideways motion and the falling motion <b>don't affect each other</b>. That is the key to every throw.

**Callout (warn):** It is tempting to think a fast dart "doesn't fall yet". Everything starts falling the moment it is let go, however fast it moves sideways.

**Changes:** `− dart path` · `+ straight line` · `+ drop arrows` · `+ panel`

**Metrics:** speed = 25 m/s · time = 0.89 s · drop = 3.9 m

### Step 5 · Your Intermediate path · recap

**Title:** What you'll learn next

**Scene:** Module cards: "07 Vectors and 2D motion" · "08 Rotation and gravitation" · "09 Properties of matter" · "10 Thermodynamics" · "11 Oscillations and waves" · "12 Electric fields and circuits" · "13 Magnetism and induction" · "14 Optics".

**Body:**

You split one motion into two and used gravity's ½gt². The Intermediate layer builds this up: vectors, orbits, fluids, heat engines, waves, fields and light.

<b>Split a hard problem into simple parts that don't disturb each other.</b>

**Callout (next):** Start with vectors: adding forces and velocities tip to tail.

**Changes:** `− panel` · `+ module cards`

**Metrics:** speed = 25 m/s · time = 0.89 s · drop = 3.9 m

## Visuals needed

- Paths from `plot`/`segment`, drop arrows from `vector`, gun and tree from `polygon`, monkey from `counter`.
- Module cards.
