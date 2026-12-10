---
id: angular-momentum
module: 08-rotation-and-gravitation
title: 'Angular momentum: the spinning skater'
summary: Priya spins slowly on a stool with dumbbells held out. Nobody touches her, yet when she pulls them in she whirls four times faster. Where does the spin come from?
level: intermediate
minutes: 9
requires: [moment-of-inertia, momentum]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Angular momentum: the spinning skater

## Why this matters

Figure skaters and kathak dancers start a spin with their arms out and then pull them in to whirl. Divers tuck to somersault, and a cat twists in mid-air. Nobody pushes them, yet their spin changes. The rule behind all of these is that a spinning thing keeps its angular momentum, $L = I\omega$, unless an outside torque acts. Later the same rule explains why planets speed up near the Sun.

## Goals

1. See that pulling mass inwards makes a free spinner turn faster (ticks at step 2)
2. Define angular momentum $L = I\omega$ and show it stays the same with no outside torque (ticks at step 3)
3. Use $I_1\omega_1 = I_2\omega_2$ to find a new spin rate (ticks at step 4)
4. See that spin energy, $\tfrac12 I\omega^2$, is not conserved when you pull in (ticks at step 5)
5. Use $L = mvr$ for a single mass, and the right-hand rule for its direction (ticks at step 7)

## Misconceptions this lesson fixes

- **Without a push, the spin rate can't change** → no torque acts on Priya, yet her spin rate goes from 1.5 to 6 rad/s; what can't change is $I\omega$ (steps 2–3).
- **Pulling your arms in slows you down** → it speeds you up: smaller $I$, bigger $\omega$ (step 2).
- **If angular momentum is conserved, so is spin energy** → $L$ stays 6.0 kg·m²/s but the energy rises from 4.5 J to 18 J; her arms do the work (step 5).

## Metrics (HUD)

| key | label             | meaning                                     |
| --- | ----------------- | ------------------------------------------- |
| I   | Moment of inertia | of Priya, the stool and dumbbells, in kg·m² |
| w   | Spin rate         | angular velocity $\omega$, in rad/s         |
| L   | Angular momentum  | $L = I\omega$, in kg·m²/s                   |
| E   | Spin energy       | $\tfrac12 I\omega^2$, in J                  |

Model: Priya and the stool have $I = 0.8$ kg·m² about the axis; she holds two 2.5 kg dumbbells, each at distance $r$, so $I = 0.8 + 2 \times 2.5 \times r^2 = 0.8 + 5r^2$. Friction ignored. Top view, 160 scene units per metre, centre (220, 220). Checked values (python3): $r = 0.8$ m → $I = 4.0$ kg·m²; with $\omega = 1.5$ rad/s, $L = 6.0$ kg·m²/s. $\omega = 6.0 \div I$: $r$ = 0.2 → $I$ 1.00, $\omega$ 6.00; 0.3 → 1.25, 4.80; 0.4 → 1.60, 3.75; 0.5 → 2.05, 2.93; 0.6 → 2.60, 2.31; 0.7 → 3.25, 1.85; 0.8 → 4.00, 1.50 rad/s. Angle turned in 1 s: 1.5 rad = 86°, 6 rad = 344°. One turn: $2\pi \div 1.5 = 4.2$ s; $2\pi \div 6 = 1.05$ s. Energy $\tfrac12 I\omega^2$: 4.5 J (out), 18.0 J (in), difference 13.5 J; at 0.5 m, 8.78 J. Ball on a string through a tube: $m = 0.2$ kg, $r = 0.6$ m, $v = 2$ m/s: $L = 0.2 \times 2 \times 0.6 = 0.24$ kg·m²/s, $I = 0.072$ kg·m², $\omega = 3.33$ rad/s, energy 0.40 J; pulled to 0.3 m: $v = 0.24 \div (0.2 \times 0.3) = 4$ m/s, $I = 0.018$, $\omega = 13.3$ rad/s, energy 1.60 J.

## Storyboard

### Step 1 · A spinning stool · problem

**Title:** What happens when Priya pulls the dumbbells in?

**Scene:** Top view of Priya on a spinning stool at (220, 220): the round seat (`circle`, muted), her shoulders (`polygon`, blue) and head (`counter`), arms (`segment`) stretched out to two dumbbells (`counter`, accent), each 0.8 m from the axis (128 units). A curved arrow (`arc`) above shows her turning anticlockwise, labelled "1.5 rad/s". On the right: `text` "2.5 kg in each hand", "spinning at 1.5 rad/s", "She pulls them in. Then?".

**Body:**

Priya sits on a stool that spins freely. She holds a 2.5 kg dumbbell in each hand, arms stretched out, and a friend gives her a gentle spin: <b>1.5 rad/s</b>, about one turn every 4 s.

Then she pulls both dumbbells in to her chest. Nobody touches her, and we ignore friction in the stool.

**Callout (concept):** With her arms out, Priya, the stool and the dumbbells have a moment of inertia of 4.0 kg·m² about the stool's axis.

**Changes:** `+ Priya on a spinning stool, seen from above` · `+ dumbbells at arm's length` · `+ the question`

**Metrics:** I = 4.0 kg·m² · w = 1.5 rad/s · L = ? · E = ?

### Step 2 · Your guess · predict

**Title:** Faster, slower or the same?

**Scene:** As step 1; the question line goes. After the reveal: the dumbbells slide in to 0.2 m from the axis (32 units), held in front of her chest, the arc label reads "6 rad/s", and the right-hand text reads "arms out: 1 turn in 4.2 s" and "arms in: 1 turn in 1.05 s" (tone `result`).

**Body:**

No one pushes or brakes Priya. When she pulls the dumbbells in, what happens to her spin?

After the reveal:

<b>She spins four times faster</b>: 6 rad/s, almost a whole turn every second. Push the dumbbells back out and she slows to 1.5 rad/s again.

Skaters and kathak dancers use exactly this: arms out to start a spin, arms in to whirl.

**Changes:** `− the question` · `~ (after you answer) the dumbbells come in and the spin speeds up`

**Metrics:** I = 4.0 kg·m² · w = 1.5 rad/s · L = ? · E = ? (after the answer: I = 1.0 kg·m², w = 6.0 rad/s)

**Interaction:** `predict`: "When Priya pulls the dumbbells in, she…" Choices: (a) "keeps spinning at 1.5 rad/s: nobody pushed her" (b) "slows down: pulling in uses up her spin" (c) "spins faster" ✔. Hint for (a): "True, no one twisted her. But her moment of inertia changed, and something else has to stay the same." Hint for (b): "Pulling in doesn't act like a brake. Think of a skater pulling in her arms at the end of a spin."

### Step 3 · Angular momentum · derive

**Title:** $L = I\omega$ stays the same

**Scene:** Priya with the dumbbells in; faint copies (`counter`, alpha 0.3) of the dumbbells at arm's length. The arc reads "6 rad/s". On the right a `panel` (x 430): "$\tau = I\alpha = I\,\dfrac{\Delta\omega}{\Delta t} = \dfrac{\Delta L}{\Delta t}$", "angular momentum: $L = I\omega$", "no torque: $L$ stays the same", "out: $4.0 \times 1.5 = 6.0$ kg·m²/s", "in: $1.0 \times 6.0 = 6.0$ kg·m²/s" (highlighted).

**Body:**

From $\tau = I\alpha$: torque = $I \times$ (change in $\omega$) ÷ time = change in $I\omega$ ÷ time. The quantity $L = I\omega$ is called <b>angular momentum</b>, in kg·m²/s. It is the turning partner of momentum, $p = mv$.

No outside torque, no change in $L$. Arms out: $4.0 \times 1.5 = 6.0$ kg·m²/s. Arms in, $I$ drops to 1.0 kg·m², so $\omega$ must rise to 6.0 rad/s: <b>$I_1\omega_1 = I_2\omega_2$</b>.

**Callout (insight):** Her arms pull on the dumbbells and the dumbbells pull back. These are inside forces: they can move mass around but can't change the total $L$, just as the forces inside a collision can't change the total momentum.

**Changes:** `+ faint dumbbells where they were` · `+ working: $L = I\omega$`

**Metrics:** I = 1.0 kg·m² · w = 6.0 rad/s · L = 6.0 kg·m²/s · E = ?

### Step 4 · Arms in and out · explore

**Title:** Smaller $I$, faster spin

**Scene:** The faint copies go. Priya with the dumbbells at the slider's distance, turned by the angle she turns in 1 s (dashed start line and `angle` mark). On the right a `panel`: "Dumbbells from the axis: 0.8 m", "$I = 0.8 + 5 \times 0.8^2 = 4.0$ kg·m²", "$\omega = 6.0 \div 4.0 = 1.50$ rad/s" (highlighted), "turns 86° each second".

**Body:**

Drag the slider to move the dumbbells. Her body and the stool give 0.8 kg·m²; each 2.5 kg dumbbell adds $m r^2$, so $I = 0.8 + 5r^2$.

$L$ stays 6.0 kg·m²/s, so $\omega = 6.0 \div I$. Halve the distance from 0.8 m to 0.4 m and $\omega$ rises from 1.5 to 3.75 rad/s. <b>Whenever $I$ shrinks, $\omega$ grows</b> to keep $I\omega$ the same.

**Changes:** `− faint dumbbells` · `~ dumbbells at the slider's distance` · `+ distance slider`

**Metrics:** I = 4.0 kg·m² · w = 1.50 rad/s · L = 6.0 kg·m²/s · E = ? (live: 0.2 m → 1.00 kg·m², 6.00 rad/s; 0.5 m → 2.05 kg·m², 2.93 rad/s)

**Interaction:** `slider`: "Dumbbells from the axis (m)", 0.2–0.8 in steps of 0.1, starts at 0.8. The arms, the turned figure, the angle mark, the panel and the metrics update live.

### Step 5 · Where energy comes from · insight

**Title:** Same $L$, but more energy

**Scene:** The slider goes; Priya with the dumbbells in, level. On the right two energy bars (`rect`, 15 units per joule): "arms out: 4.5 J" (blue, 67.5 units) and "arms in: 18 J" (accent, 270 units), and a `panel` below: "each bit: $\tfrac12 m v^2 = \tfrac12 m (\omega r)^2$", "all together: $E = \tfrac12 I\omega^2$", "out: $\tfrac12 \times 4.0 \times 1.5^2 = 4.5$ J", "in: $\tfrac12 \times 1.0 \times 6^2 = 18$ J".

**Body:**

Each bit of a spinner has kinetic energy $\tfrac12 mv^2$ with $v = \omega r$. Adding them up gives the spin energy $E = \tfrac12 I\omega^2$.

Arms out: $\tfrac12 \times 4.0 \times 1.5^2 = 4.5$ J. Arms in: $\tfrac12 \times 1.0 \times 6^2 = 18$ J. <b>The energy grew by 13.5 J</b>. It came from her arms: the dumbbells tend to fly outwards, and she has to pull hard to bring them in.

**Callout (warn):** Angular momentum is conserved here; spin energy is not. Don't use $\tfrac12 I\omega^2$ to find her new spin rate; use $I_1\omega_1 = I_2\omega_2$.

**Changes:** `− slider` · `+ energy bars: 4.5 J and 18 J` · `+ working: $E = \tfrac12 I\omega^2$`

**Metrics:** I = 1.0 kg·m² · w = 6.0 rad/s · L = 6.0 kg·m²/s · E = 18 J (was 4.5 J)

### Step 6 · One small mass · derive

**Title:** For a single mass, $L = mvr$

**Scene:** Priya goes. Top view: a short tube (`counter`, muted) at (230, 220); a string (`segment`) to a 0.2 kg ball (`counter`, accent) on a dashed circular path (`circle`), 250 units per metre. A velocity arrow (`segment`, teal, 20 units per m/s) along the path, labelled with the speed. A toggle pulls the string in through the tube: 0.6 m or 0.3 m. On the right a `panel`: "$L = I\omega = m r^2 \times \dfrac{v}{r} = m v r$", "0.6 m: $L = 0.2 \times 2 \times 0.6 = 0.24$", "0.3 m: $v = \dfrac{0.24}{0.2 \times 0.3} = 4$ m/s" (titled "$L$ in kg·m²/s"; the line for the chosen string is highlighted).

**Body:**

A 0.2 kg ball whirls round on a string that runs down through a tube, at 2 m/s on a 0.6 m circle. For one small mass, $I = m r^2$ and $\omega = v \div r$, so $L = m r^2 \times v \div r$, which is <b>$L = mvr$</b>.

Pull the string down through the tube to halve the radius. $L$ stays 0.24 kg·m²/s, so $m v r$ must too: the ball speeds up to <b>4 m/s</b>.

**Callout (next):** The Sun pulls a planet along the line to its centre, so it gives no torque. A planet's $mvr$ stays fixed, so it moves fastest when it is nearest the Sun. That is Kepler's second law, later in this module.

**Changes:** `− Priya` · `+ ball on a string through a tube` · `+ toggle: string long or pulled in`

**Metrics:** I = 0.072 kg·m² · w = 3.33 rad/s · L = 0.24 kg·m²/s · E = 0.40 J (toggle "pulled in": 0.018 kg·m², 13.3 rad/s, 0.24 kg·m²/s, 1.60 J)

**Interaction:** `toggle`: "String": 0.6 m / pulled in to 0.3 m (starts at 0.6 m). The ball, string, path, velocity arrow, panel highlight and metrics update.

### Step 7 · Which way? · insight

**Title:** Angular momentum points along the axis

**Scene:** The ball goes. A spinning wheel seen slightly from above: an ellipse (`polygon`, 24 points, blue) centred at (240, 280), a short arrow (`segment`) on its front edge showing which way it turns, and the axle (`segment`) up through the centre. A thick `segment` arrow along the axle labelled "$L$": up (to y 90) when the wheel turns anticlockwise seen from above, down (to y 420) when clockwise. A toggle picks the direction. On the right: `text` "Curl your right-hand fingers", "the way it turns:", "your thumb points along $L$".

**Body:**

Like momentum, angular momentum has a direction. Curl the fingers of your right hand the way the wheel turns; your thumb points along the axle. That is the direction of $L$. Switch the spin and $L$ flips.

For a single mass, $\vec L = \vec r \times \vec p$: the cross product (a way of multiplying two arrows that gives an arrow at right angles to both) uses the same right-hand rule.

**Callout (insight):** Changing the direction of $L$ needs a torque too. That is why a spinning top stays up, and a rolling bicycle wheel is hard to tip over.

**Changes:** `− ball and tube` · `+ wheel seen from above at a slant` · `+ $L$ arrow along the axle` · `+ toggle: which way it turns`

**Metrics:** I = 1.0 kg·m² · w = 6.0 rad/s · L = 6.0 kg·m²/s (up; toggle "clockwise": down) · E = 18 J

**Interaction:** `toggle`: "Turning, seen from above": anticlockwise / clockwise (starts anticlockwise). The edge arrow and the $L$ arrow flip.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Priya with her dumbbells in, the arc reading "6 rad/s", and a `panel` of rules on the right.

**Body:**

- Angular momentum: $L = I\omega$, in kg·m²/s; for one small mass, $L = mvr$.
- With no outside torque, $L$ stays the same: $I_1\omega_1 = I_2\omega_2$.
- Pull mass in, $I$ falls and $\omega$ rises: Priya went from 1.5 to 6 rad/s.
- Spin energy $\tfrac12 I\omega^2$ is not conserved: it rose from 4.5 J to 18 J.
- $L$ points along the axis, by the right-hand rule.

**Callout (next):** Next: a wheel that spins and moves at once. Which rolls down a slope fastest: a ring, a disc or a ball?

**Changes:** `− wheel` · `+ Priya` · `+ recap card`

**Metrics:** I = 1.0 kg·m² · w = 6.0 rad/s · L = 6.0 kg·m²/s · E = 18 J

## Recap

- $L = I\omega$ (kg·m²/s); $L = mvr$ for one small mass.
- No outside torque: $L$ is conserved, $I_1\omega_1 = I_2\omega_2$.
- Spin energy $\tfrac12 I\omega^2$ can change even when $L$ doesn't.
- $L$ points along the axis (right-hand rule).

## Practice

1. A wheel with $I = 0.4$ kg·m² spins at 10 rad/s. What is its angular momentum? — **Answer:** 4 kg·m²/s — _Why:_ $L = I\omega = 0.4 \times 10 = 4$ kg·m²/s.
2. A skater spins at 2 rad/s with $I = 3.0$ kg·m². She pulls in her arms and $I$ becomes 1.0 kg·m². How fast does she spin? — **Answer:** 6 rad/s — _Why:_ $\omega_2 = I_1\omega_1 \div I_2 = 3.0 \times 2 \div 1.0 = 6$ rad/s.
3. A 0.5 kg ball moves in a circle of radius 2 m at 3 m/s. What is its angular momentum about the centre? — **Answer:** 3 kg·m²/s — _Why:_ $L = mvr = 0.5 \times 3 \times 2 = 3$ kg·m²/s.
4. A turntable ($I = 0.02$ kg·m²) spins freely at 3 rad/s. A lump of clay dropped on it adds 0.01 kg·m². What is the new spin rate? — **Answer:** 2 rad/s — _Why:_ $L = 0.02 \times 3 = 0.06$ kg·m²/s; new $I = 0.03$ kg·m²; $\omega = 0.06 \div 0.03 = 2$ rad/s.
5. A dancer spins at 1 rad/s with $I = 4$ kg·m², then pulls in to $I = 1$ kg·m². Find her new spin rate and how much her spin energy changes. — **Answer:** 4 rad/s; it rises from 2 J to 8 J, by 6 J — _Why:_ $\omega_2 = 4 \times 1 \div 1 = 4$ rad/s; $\tfrac12 \times 4 \times 1^2 = 2$ J, $\tfrac12 \times 1 \times 4^2 = 8$ J; the extra 6 J is work done by her arms.

## Visuals needed

- `body` (person seen from above, from math-2d pieces): `circle` seat, `polygon` shoulders, `counter` head, `segment` arms and `counter` dumbbells, all turned together with `turn` + `origin`; faint copies with `alpha`.
- `arc` with arrow and label: the spin and its rate.
- `angle` + dashed `segment`: the angle turned in 1 s.
- `rect` bars: spin energy before and after.
- `circle` (dashed), `segment`, `counter`: ball on a string through a tube, with a velocity arrow.
- `polygon` ellipse and `segment` arrows: a wheel seen at a slant, with $L$ along its axle.
- `panel`: derivations, live readouts, recap.

## Next up

`rolling-motion`: a rolling wheel both moves and spins, so its energy is shared between $\tfrac12 mv^2$ and $\tfrac12 I\omega^2$, and that decides which shape wins a race down a slope.
