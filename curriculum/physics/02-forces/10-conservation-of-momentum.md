---
id: conservation-of-momentum
module: 02-forces
title: 'Collisions: momentum is never lost'
summary: Carts crash, guns kick back and skaters push apart. One rule predicts how fast everything moves afterwards.
level: beginner
minutes: 9
requires: [momentum, newtons-third-law]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# Collisions: momentum is never lost

## Why this matters

Two skaters stand still on the ice, palms together, and push. Both slide away, in opposite directions, at different speeds. A rifle kicks back into your shoulder when it fires. A moving trolley bumps into a still one and they roll off together, slower. One rule, the conservation of momentum, tells you every one of those speeds.

## Goals

1. Find the speed after two carts collide and stick (ticks at step 2)
2. Explain with Newton's third law why the total momentum cannot change (ticks at step 3)
3. State the rule: total momentum before = total momentum after, when no outside force acts (ticks at step 4)
4. Use it when things start at rest and fly apart: recoil and push-offs (ticks at step 7)

## Misconceptions this lesson fixes

- **After a crash the speed is shared out equally** (so 3 m/s becomes 1.5 m/s) → it is the momentum that is kept, so a 2 kg cart hitting a 1 kg cart at 3 m/s goes on at 2 m/s (step 2).
- **The moving cart keeps its speed and drags the other along** → B pushes back on A and slows it (steps 2–3).
- **Each object keeps its own momentum** → each one's momentum changes; only the total stays the same (step 4).
- **If the total momentum is zero, nothing can move** → after a rifle fires, the total is still zero, yet bullet and rifle both move: their momenta cancel (step 6).

## Metrics (HUD)

| key   | label          | meaning                                      |
| ----- | -------------- | -------------------------------------------- |
| pA    | Momentum of A  | momentum of object A, in kg·m/s (+ is right) |
| pB    | Momentum of B  | momentum of object B, in kg·m/s              |
| total | Total momentum | $p_A + p_B$: the number that never changes   |

Checked numbers: carts: before $2 \times 3 + 1 \times 0 = 6$ kg·m/s; after $6 \div (2 + 1) = 2$ m/s, so $p_A = 4$ and $p_B = 2$ kg·m/s. Contact 0.1 s with 20 N: $20 \times 0.1 = 2$ kg·m/s each way. Slider: $v = \dfrac{6 + m_B u_B}{2 + m_B}$; e.g. $m_B = 2$, $u_B = -3$: 0 m/s; $m_B = 3$, $u_B = -2$: 0 m/s; $m_B = 1$, $u_B = 1$: $7 \div 3 \approx 2.33$ m/s; $m_B = 6$, $u_B = -3$: $-12 \div 8 = -1.5$ m/s. Rifle: bullet $0.01 \times 400 = 4$ kg·m/s, rifle $-4 \div 4 = -1$ m/s. Skaters: $40 \times 3 = 120$ kg·m/s, $120 \div 60 = 2$ m/s.

## Storyboard

### Step 1 · Push apart on ice · problem

**Title:** How fast does the big skater slide away?

**Scene:** An ice line (`segment`, tone `blue`, y 340). Two skaters (`counter`, style `person`) palm to palm in the middle: A (r 50, at (350, 290), "A · 60 kg" above) and B (r 38, at (450, 302), "B · 40 kg" above). After-push labels: under B "3 m/s →" (tone `given`), under A "← ? m/s" (tone `unknown`). At the top: `text` "They push apart. How fast does A go?" (tone `unknown`).

**Body:**

Two skaters stand still on smooth ice, palms together. A has a mass of 60 kg, B has 40 kg. They push each other apart.

B slides away to the right at 3 m/s. A slides away to the left. <b>How fast does A go?</b> By the end of this lesson you can work it out.

**Changes:** `+ two skaters on ice` · `+ the question`

**Metrics:** pA = ? · pB = ? · total = ?

### Step 2 · Crash and stick · predict

**Title:** Two carts crash and stick together

**Scene:** The skaters go. A track (`segment`, y 305, x 40–760). Cart A (`rect` body 90 × 36, tone `accent`, "A · 2 kg" on it, two wheels) at x 200 with "3 m/s →" above. Cart B (70 × 36, tone `teal`, "B · 1 kg") at x 480 with "still" above. At the top: `text` "They hit and stick. How fast do they move then?" (tone `unknown`). After the answer: the question goes, the carts slide together and stick at x 540–700, "2 m/s →" above the pair; a `panel` (top) reads "before: $2 \times 3 + 1 \times 0 = 6$ kg·m/s" and "after: $(2 + 1) \times 2 = 6$ kg·m/s".

**Body:**

Cart A has a mass of 2 kg and rolls at 3 m/s. Cart B, 1 kg, stands still. There is sticky tape on their bumpers, so when they hit, they stay stuck and roll on together. (Ignore friction from the track.)

After the reveal:

They roll on at <b>2 m/s</b>. Before the crash, the momentum was $2 \times 3 = 6$ kg·m/s (B had none). After, 3 kg moves at 2 m/s: $3 \times 2 = 6$ kg·m/s. <b>The total momentum is the same.</b>

**Changes:** `− skaters` · `+ cart A rolling at 3 m/s` · `+ cart B standing still` · `~ (after you answer) the carts stuck together at 2 m/s`

**Metrics:** pA = 6 kg·m/s · pB = 0 · total = 6 kg·m/s (after the answer: pA = 4 kg·m/s · pB = 2 kg·m/s · total = 6 kg·m/s)

**Interaction:** `predict`: "Stuck together, the two carts roll on at…" Choices: (a) "3 m/s: A keeps its speed" (b) "2 m/s" ✔ (c) "1.5 m/s: the speed is shared out" (d) "0 m/s: they stop". Hint for (a): "To get B moving, A has to push it, and B pushes back on A. That slows A down." Hint for (c): "Halving would be right if the carts had the same mass. A has twice B's mass, so the pair keeps more of A's speed. Compare $m \times v$ before and after." Hint for (d): "Nothing outside the carts pushes them backwards. Where would A's motion go?"

### Step 3 · Equal and opposite · derive

**Title:** Why the total can't change

**Scene:** The question and panel go. The carts at the moment of the crash, touching at x 400: A centred at x 355, B at x 435. Along the top edge of each cart, an accent arrow: on B pointing right (from B's centre, 80 units, 4 units per newton), "A pushes B: 20 N", and on A pointing left, "B pushes A: 20 N" (labels under the track). Top: a `panel` titled "During the 0.1 s crash", lines: "on B: $Ft = 20 \times 0.1 = +2$ kg·m/s", "on A: $Ft = -20 \times 0.1 = -2$ kg·m/s", "total change: $+2 - 2 = 0$".

**Body:**

During the crash, A pushes B forwards. By Newton's third law, B pushes A backwards with a force just as big, here 20 N, and for <b>exactly the same time</b>, 0.1 s.

Force × time is the change in momentum. B gains $20 \times 0.1 = 2$ kg·m/s; A loses 2 kg·m/s. A goes from 6 to 4, B from 0 to 2. Whatever one gains, the other loses, so <b>the total stays 6</b>.

**Changes:** `− question and panel` · `+ the two pushes during the crash` · `+ impulse on each cart`

**Metrics:** pA = 4 kg·m/s · pB = 2 kg·m/s · total = 6 kg·m/s

### Step 4 · The rule · insight

**Title:** Total momentum before = total momentum after

**Scene:** The arrows and panel go. Two rows. Top row "Before" (track y 200): ghost carts (alpha 0.35) A at x 200 "3 m/s →" and B at x 480 "still", with "total = $6 + 0 = 6$ kg·m/s" above (y 70). Bottom row "After" (track y 400): the stuck pair at x 320–480, "2 m/s →" above, with "total = $4 + 2 = 6$ kg·m/s" above (y 270).

**Body:**

This works for every collision, not only these carts. Each object's momentum changes, but the pushes come in equal and opposite pairs, so the changes always cancel.

<b>The total momentum before = the total momentum after</b>, as long as nothing outside the objects pushes on them. This rule is called the <b>conservation of momentum</b>.

**Callout (concept):** A group of objects with no outside force on them is called an isolated (or closed) system. On a real track, friction is an outside force, so the carts slowly lose momentum. During the short crash itself, friction hardly matters.

**Changes:** `− the pushes` · `+ before and after side by side`

**Metrics:** pA = 4 kg·m/s · pB = 2 kg·m/s · total = 6 kg·m/s

### Step 5 · Change cart B · explore

**Title:** Try it: any mass, any direction

**Scene:** As step 4, with two sliders for cart B. B's width grows with its mass (50 + 20 units per kg). Before row: B at x 540 with its velocity above ("still", "2 m/s →" or "← 3 m/s"), and "total = $6 + (1 \times 0) = 6$ kg·m/s" above. After row: the pair, centred at x 400, with its velocity above ("≈ 2.33 m/s →", "stopped" at 0), and "total = $3 \times 2 = 6$ kg·m/s" above (rounded where needed).

**Body:**

Change B's mass and its velocity before the crash. A negative velocity means B rolls towards A. A is still 2 kg at 3 m/s. They still stick.

Whatever you pick, the total after equals the total before. Can you make the stuck pair stop dead?

**Callout (tip):** The pair stops when the total before is zero: for example B = 2 kg at −3 m/s, or 3 kg at −2 m/s. Then $6 + (-6) = 0$.

**Changes:** `+ sliders for B's mass and velocity` · `~ B and the stuck pair follow the sliders`

**Metrics:** pA = 4 kg·m/s · pB = 2 kg·m/s · total = 6 kg·m/s (live: e.g. B 6 kg at −3 m/s → after −1.5 m/s: pA = −3, pB = −9, total = −12)

**Interaction:** `slider` ×2: "B's mass (kg)" 1 to 6 in steps of 1, starts at 1; "B's velocity (m/s), + is right" −3 to 3 in steps of 1, starts at 0. B, the pair, the velocity labels, the totals and the metrics update live.

### Step 6 · Recoil · insight

**Title:** A rifle kicks back

**Scene:** The carts go. A rifle (`polygon`, tone `given`, "A · 4 kg") at x 200–440, y 150–200, with "← 1 m/s" under it. A bullet (`counter`, r 9, tone `accent`) at x 640, y 165, with "B · 10 g" and "400 m/s →" near it, and a dashed line from the muzzle to it. Bottom: a `panel` titled "Before: nothing moves, total = 0", lines: "bullet: $0.01 \times 400 = +4$ kg·m/s", "rifle: $4 \times v = -4$ kg·m/s", "so $v = -4 \div 4 = -1$ m/s".

**Body:**

A 4 kg rifle fires a 10 g (0.01 kg) bullet at 400 m/s. Before the shot nothing moves, so the total momentum is <b>zero</b>.

The bullet gets $0.01 \times 400 = 4$ kg·m/s forwards. For the total to stay zero, the rifle must get 4 kg·m/s backwards: $4 \times v = -4$, so $v = -1$ m/s. That backward kick is called <b>recoil</b>.

**Callout (warn):** A total of zero does not mean nothing moves. It means the momentum to the right and the momentum to the left cancel out.

**Changes:** `− carts` · `+ a rifle and its bullet` · `+ the recoil worked out`

**Metrics:** pA = −4 kg·m/s · pB = 4 kg·m/s · total = 0

### Step 7 · Back to the skaters · predict

**Title:** Now you can answer the skaters

**Scene:** The rifle goes. The ice and skaters from step 1, now pushed apart: A at (230, 290), B at (570, 302). "3 m/s →" under B and "← ? m/s" under A (tone `unknown`). After the answer: "← 2 m/s" (tone `result`) and "$40 \times 3 = 120$, $60 \times 2 = 120$" at the top.

**Body:**

Before they push, neither skater moves, so the total momentum is zero. B, 40 kg, slides right at 3 m/s. A has a mass of 60 kg. Type A's speed.

After the reveal:

B has $40 \times 3 = 120$ kg·m/s to the right, so A needs 120 kg·m/s to the left: $60 \times v = 120$, and <b>$v = 2$ m/s</b>.

Both skaters feel the same push for the same time, so they get the same momentum. The heavier one moves off more slowly.

**Changes:** `− rifle` · `+ the skaters, pushed apart` · `~ (after you answer) A's speed`

**Metrics:** pA = ? · pB = 120 kg·m/s · total = 0 (after the answer: pA = −120 kg·m/s)

**Interaction:** `input`: "How fast does A slide away, in m/s?" Answer 2 (tolerance 0.01). Hint for 4.5: "That is 60 × 3 ÷ 40: the masses are the wrong way round. A has 120 kg·m/s and a mass of 60 kg." Hint for 3: "Same speed would mean A had more momentum than B. A is heavier, so it must be slower." Hint for −2: "Right size and direction! Speed has no sign: type 2." Any other: "Start with B: $40 \times 3 = 120$ kg·m/s to the right. A must have the same amount to the left. Divide by A's mass."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The skaters go. A `panel` of rules at the top; the stuck carts from step 4 underneath, "2 m/s →" above them.

**Body:**

- In a collision, the two objects push on each other with equal and opposite forces for the same time.
- So the momentum one gains, the other loses.
- <b>Total momentum before = total momentum after</b>, when no outside force acts.
- Carts that stick together share one velocity: total momentum ÷ total mass.
- Things that start at rest and push apart (a rifle and bullet, two skaters) move off with equal and opposite momentum.

**Callout (next):** Next: you push a drawing pin into a board. Why does the point go in, but the flat end doesn't hurt your thumb?

**Changes:** `− skaters` · `+ stuck carts` · `+ recap card`

**Metrics:** pA = 4 kg·m/s · pB = 2 kg·m/s · total = 6 kg·m/s

## Recap

- Total momentum before = total momentum after (no outside force).
- Why: Newton's third law gives equal and opposite impulses.
- Stuck together: $v = \dfrac{\text{total momentum}}{\text{total mass}}$.
- From rest: momenta are equal and opposite, total 0 (recoil, push-offs).

## Practice

1. A 3 kg cart at 4 m/s hits a still 1 kg cart and they stick. How fast do they move? — **Answer:** 3 m/s — _Why:_ total momentum $3 \times 4 = 12$ kg·m/s, shared by 4 kg: $12 \div 4 = 3$ m/s.
2. Two 2 kg carts roll towards each other, each at 3 m/s, and stick. What happens? — **Answer:** they stop — _Why:_ $2 \times 3 + 2 \times (-3) = 0$, so the stuck pair has zero momentum.
3. A 5 kg gun fires a 20 g bullet at 250 m/s. How fast does the gun recoil? — **Answer:** 1 m/s backwards — _Why:_ bullet $0.02 \times 250 = 5$ kg·m/s, so the gun has 5 kg·m/s the other way: $5 \div 5 = 1$ m/s.
4. A 50 kg girl standing on a skateboard throws a 2 kg ball forwards at 5 m/s. How fast does she roll back (ignore the board's mass and friction)? — **Answer:** 0.2 m/s — _Why:_ ball $2 \times 5 = 10$ kg·m/s, so she gets 10 kg·m/s backwards: $10 \div 50 = 0.2$ m/s.
5. A 1200 kg car at 10 m/s runs into the back of an 800 kg car moving the same way at 5 m/s. They lock together. How fast do they move just after? — **Answer:** 8 m/s — _Why:_ before $1200 \times 10 + 800 \times 5 = 16\,000$ kg·m/s; after, 2000 kg share it: $16\,000 \div 2000 = 8$ m/s.

## Visuals needed

- `body` (future kit): carts (`rect` body + `circle` wheels + sticky pads), skaters (`counter`, style `person`), rifle (`polygon`) and bullet (`counter`).
- `force` (future kit): the equal and opposite pushes during the crash. Until then: `segment` with `arrow: 'end'` + `text`.
- `trail` (future kit): faint "before" carts. Until then: `rect` with `alpha: 0.35`.
- `panel`: before/after totals, impulse on each cart, recoil, recap.

## Next up

`pressure`: the same force can hurt or not, depending on the area it pushes on.
