---
id: damping-and-resonance
module: 11-oscillations-and-waves
title: Damping, forced oscillations and resonance
summary: A swing left alone dies away, yet small pushes at the right moments send it higher and higher. Find out where the energy goes, and why the timing of a push matters more than its size.
level: intermediate
minutes: 10
requires: [energy-in-shm]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Damping, forced oscillations and resonance

## Why this matters

Every real swing, guitar string and car spring slows down and stops. Yet a gentle push at just the right moment makes a swing go higher and higher, a sitar's spare strings ring on their own, and soldiers have to break step on a bridge. All of these come from two ideas: damping, which drains an oscillator's energy, and resonance, which feeds it.

## Goals

1. Describe damping: energy leaks into thermal stores, and the swing dies away (ticks at step 2)
2. Show that light damping takes the same fraction of the amplitude every cycle (ticks at step 4)
3. Find the push rate that builds the biggest swing: the natural frequency (ticks at step 5)
4. Describe forced oscillations and resonance: a driven oscillator moves at the driving frequency, and swings most when it matches the natural frequency (ticks at step 6)
5. Explain how damping sets the height of the resonance peak (ticks at step 7)

## Misconceptions this lesson fixes

- **A dying swing loses the same amount every cycle** → it loses the same fraction: 10, 8, 6.4, 5.1 cm, not 10, 8, 6, 4 cm (step 3).
- **Faster pushes put in more energy, so they build a bigger swing** → pushing 3 times a second moves the block only 0.4 cm; 1.6 times a second builds 14 cm (step 5).
- **A pushed oscillator swings at its own frequency** → once settled it moves at the motor's rate; only its size depends on the match (step 6).
- **Resonance needs a big force** → a push worth 1 cm builds a 14 cm swing (step 8).

## Metrics (HUD)

| key    | label         | meaning                                                          |
| ------ | ------------- | ---------------------------------------------------------------- |
| amp    | Amplitude     | the block's amplitude, cm                                        |
| energy | Energy        | energy of the oscillation, $\tfrac12 kA^2$, J                    |
| fpush  | Push rate     | how many times a second the motor pushes (driving frequency), Hz |
| f0     | Natural freq. | the block's own frequency, $f_0 = \frac{1}{2\pi}\sqrt{k/m}$, Hz  |

Model (as in `energy-in-shm`): a 0.50 kg block, spring $k = 50$ N/m, so $\omega_0 = 10$ rad/s, $T = 0.63$ s, $f_0 = 1.59$ Hz; pulled to 10 cm it holds 0.25 J. The oil's drag is proportional to speed (linear damping, $\gamma = \ln 1.25 / T = 0.355\ \text{s}^{-1}$), chosen so that light damping keeps 80% of the amplitude each cycle; the damped period, $2\pi/\sqrt{\omega_0^2 - \gamma^2} = 0.629$ s, is still 0.63 s. Heavy damping is critical damping, $x = 10(1 + 10t)e^{-10t}$ cm: 0.14 cm after 0.63 s, no overshoot. Checked (python3): amplitudes 10, 8, 6.4, 5.12, 4.10 cm; energies 0.25, 0.16, 0.1024, 0.0655 (0.066) J; $0.8^2 = 0.64$. Driven: the motor's push alone would move the block 1 cm ($F_0 = 0.5$ N, $F_0/k = 0.01$ m). Steady amplitude $A = \frac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma\omega)^2}}$: 0.5 Hz → 1.11 cm; 1.0 Hz → 1.65 cm; 1.4 Hz → 4.26 cm; 1.6 Hz → 13.85 cm (0.48 J); 1.8 Hz → 3.44 cm; 2.0 Hz → 1.71 cm; 3.0 Hz → 0.39 cm. Peak $\frac{F_0/m}{2\gamma\sqrt{\omega_0^2 - \gamma^2}} = 14.09$ cm at 1.59 Hz, energy $\tfrac12 \times 50 \times 0.141^2 = 0.50$ J; with twice the damping, 7.06 cm (7.1 cm), half as high. Swing: $2\pi\sqrt{2.2/9.8} = 2.98$ s (3.0 s).

## Storyboard

### Step 1 · A swing in the park · problem

**Title:** When should you push a swing?

**Scene:** Left: a swing drawn like the pendulum in `pendulums-and-springs`: top bar `segment` (x 90–310, y 50), rope `segment` from a pin at (200, 50), 250 long, pulled 25° to the right, a seat `rect` with a child `counter` on it, a faint ghost (alpha 0.3) at −25° and a dashed `arc` path. Right: `text` "Left alone: each swing is smaller" (muted), "Pushed: higher and higher?", "one swing: 3.0 s" (tone `given`) and "push every ? s" (tone `unknown`).

**Body:**

Your little cousin sits on a swing (a jhoola) in the park. Left alone, each swing is a little smaller than the last, and soon it stops.

But small pushes at the right moments make it go higher and higher. <b>Why does a swing die away</b>, and what are the right moments?

**Callout (concept):** With 2.2 m ropes, one swing there and back takes $T = 2\pi\sqrt{L/g} = 3.0$ s, as you found for pendulums.

**Changes:** `+ swing pulled back` · `+ the question`

**Metrics:** amp = ? · energy = ? · fpush = ? · f0 = ?

### Step 2 · Dying away · explore

**Title:** Damping: where the energy leaks

**Scene:** The swing goes. Bottom left: the wall, floor, spring and 0.5 kg block from `energy-in-shm`, pulled to +10 cm, standing in a shallow tray of oil (`rect` x 140–470, y 384–400, tone `teal`, labelled "oil" under the floor). Top: `axes` (x 90–730, y 50–240) of position (−12 to +12 cm) against time (0–3 s) with the motion curve for the chosen damping. Bottom right: a `text` that names the case.

**Body:**

Back to the 0.5 kg block on its 50 N/m spring, pulled to 10 cm, holding 0.25 J. Now it slides through oil. The oil drags on it and moves some energy into the oil's <b>thermal store</b> every cycle. This is <b>damping</b>.

Switch the damping. With light damping the swings shrink, but each cycle still takes 0.63 s. With heavy damping the block creeps back to the middle without swinging at all.

**Callout (tip):** A car's shock absorbers are heavy dampers. After a speed breaker the car settles at once instead of bouncing up and down.

**Changes:** `− swing` · `+ block on a spring in oil` · `+ graph of position against time` · `+ damping switch`

**Metrics:** amp = 10 cm · energy = 0.25 J · fpush = none · f0 = 1.59 Hz

**Interaction:** `toggle`: damping, "none" / "light" / "heavy" (starts at "light"). None: the oil goes, the curve is $10\cos 10t$, "No damping: it never dies away". Light: $10 \times 0.8^{t/T}\cos 10t$, "Light: 8 cm after one cycle". Heavy: $10(1 + 10t)e^{-10t}$, "Heavy: creeps back, no swing".

### Step 3 · Three cycles later · predict

**Title:** How big after three cycles?

**Scene:** The light-damping curve stays. Dots on its peaks at $t = 0$ ("10 cm") and $t = 0.63$ s ("8 cm"); bottom right `text` "after 3 cycles: ? cm" (tone `unknown`). After the reveal: dots at 1.26 s ("6.4 cm") and 1.88 s ("5.1 cm", tone `result`) and the text "after 3 cycles: 5.1 cm".

**Body:**

With light damping, the 10 cm swing is 8 cm one cycle later. How big is it after three cycles?

After the reveal:

<b>5.1 cm.</b> Each cycle keeps <b>80%</b> of the amplitude; it doesn't lose 2 cm each time. 10 → 8 → 6.4 → 5.12 cm. Smaller swings lose less, because the block moves more slowly through the oil.

**Callout (warn):** A damped swing doesn't lose the same amount every cycle. It loses the same <b>fraction</b>, so it shrinks quickly at first and then more and more slowly.

**Changes:** `− damping switch` · `+ dots on the peaks` · `~ (after you answer) + the dots at 2 and 3 cycles`

**Metrics:** amp = ? · energy = ? · fpush = none · f0 = 1.59 Hz (after the answer: amp = 5.1 cm · energy = 0.066 J)

**Interaction:** `predict`: "After three cycles the amplitude is…" Choices: (a) "4 cm: 2 cm less every cycle" (b) "5.1 cm" ✔ (c) "6.4 cm". Hint for (a): "Smaller swings move more slowly, so the oil drags less. The loss shrinks every cycle too." Hint for (c): "That's after two cycles. One more: 80% of 6.4 cm."

### Step 4 · The same fraction · derive

**Title:** Why the same fraction every cycle

**Scene:** The rig goes. Dashed curves through the peaks, $\pm 10 \times 0.8^{t/T}$ cm (tone `accent`), join the dots. Below the graph, a `panel` titled "Why the same fraction" (x 40, y 272, w 720): "Drag ∝ speed ∝ $A$, so energy lost per cycle ∝ $A^2$", "Energy stored $= \tfrac12 kA^2$ ∝ $A^2$ too", "Amplitude × 0.8, energy × $0.8^2 = 0.64$ each cycle" (highlighted).

**Body:**

The oil's drag grows with speed, and a swing of amplitude $A$ has speeds in proportion to $A$. So the energy lost in a cycle, drag × distance, grows as $A \times A = A^2$.

The energy stored, $\tfrac12 kA^2$, grows as $A^2$ too. So every cycle loses the <b>same fraction</b> of what is left. Amplitude × 0.8 means energy × $0.8^2 = 0.64$: 0.25 J, then 0.16 J, then 0.10 J.

**Callout (insight):** After $n$ cycles, $A = 10 \times 0.8^n$ cm. Something that shrinks by the same fraction each time decays <b>exponentially</b>, like the dashed curves through the peaks.

**Changes:** `− rig` · `+ dashed curves through the peaks` · `+ "why the same fraction" working`

**Metrics:** amp = 5.1 cm · energy = 0.066 J · fpush = none · f0 = 1.59 Hz

### Step 5 · Pushing in time · predict

**Title:** Which rhythm builds the biggest swing?

**Scene:** The graph and panel go. The rig returns with the block in the middle (x = 0) and the wall replaced by a motor (`rect` x 22–56, tone `teal`, with a two-headed arrow inside and "motor" above it). Top: a `table` (x 220, y 60) "Push rate | Swing": "0.5 Hz | ? cm", "1.6 Hz | ? cm", "3.0 Hz | ? cm". Under it `text` "On its own, one push would move the block 1 cm." After the reveal the table fills: 1.1 cm, 13.9 cm (tone `result`), 0.4 cm.

**Body:**

Now a motor shakes the end of the spring back and forth. Its push is gentle: on its own it would move the block only 1 cm. You choose how many pushes per second.

Which push rate builds the biggest swing?

After the reveal:

<b>1.6 pushes per second</b>, the block's own rhythm: its <b>natural frequency</b>, 1.59 Hz. Every push then arrives as the block moves the same way, so every push adds energy. The swing grows to about 14 cm.

Too fast or too slow, and many pushes arrive at the wrong moment and take energy back out. At 3 Hz the block barely moves: 0.4 cm. For the swing in the park, the right moments are one push every 3.0 s.

**Changes:** `− graph and working` · `+ block in the middle, driven by a motor` · `+ table of push rates` · `~ (after you answer) the table fills in`

**Metrics:** amp = ? · energy = ? · fpush = ? · f0 = 1.59 Hz (after the answer: amp = 13.9 cm · energy = 0.48 J · fpush = 1.6 Hz)

**Interaction:** `predict`: "The biggest swing comes from pushing…" Choices: (a) "3 times a second: more pushes, more energy" (b) "1.6 times a second, the block's own rhythm" ✔ (c) "0.5 times a second: slow, long pushes". Hint for (a): "Fast pushes keep arriving while the block is still coming back towards the motor, so about half of them slow it down." Hint for (c): "Slow pushes only carry the block along with the motor: about 1 cm, the size of the push itself."

### Step 6 · Resonance · explore

**Title:** Resonance

**Scene:** The table goes. Top: `axes` (x 90–730, y 50–230) of amplitude (0–16 cm) against push rate (0–3 Hz) with the resonance curve (tone `blue`), "peak 14.1 cm at 1.59 Hz" beside its top, and a dot (tone `accent`) at the slider's push rate. Over the block, a two-headed arrow from −A to +A. Bottom right: `text` "1.6 Hz → 13.9 cm".

**Body:**

Move the push rate. After a few cycles the block always swings at the <b>motor's rate</b>, not its own. How big it swings depends on how close the two rates are.

The swing is biggest, 14.1 cm, when the push rate matches the natural frequency, 1.59 Hz. This is <b>resonance</b>. A push worth 1 cm builds a swing 14 times bigger.

**Callout (concept):** Well below the natural frequency, the block moves along with the push. Well above it, the block can't keep up and hardly moves.

**Changes:** `− table` · `+ amplitude against push rate` · `+ push-rate slider`

**Metrics:** amp = 1.1 cm · energy = 0.003 J · fpush = 0.5 Hz · f0 = 1.59 Hz (live: 1.0 Hz → 1.6 cm, 0.007 J; 1.4 Hz → 4.3 cm, 0.045 J; 1.6 Hz → 13.9 cm, 0.48 J; 2.0 Hz → 1.7 cm, 0.007 J; 3.0 Hz → 0.4 cm, 0 J)

**Interaction:** `slider`: push rate, 0.5 to 3.0 Hz in steps of 0.1 (starts at 0.5). The dot, the swing arrow, the text and the metrics update live.

### Step 7 · The height of the peak · derive

**Title:** What sets the height of the peak?

**Scene:** The rig and slider go. The curve stays with its label; a second curve for twice the damping (dashed, tone `accent`) peaks at 7.1 cm, labelled "twice the damping: 7.1 cm". Below, a `panel` titled "Energy in = energy out" (x 90, y 285, w 640): "Push in per cycle: fixed force × distance ∝ $A$", "Oil out per cycle ∝ $A^2$", "They match at a fixed $A$: twice the damping, half the peak" (highlighted).

**Body:**

Each cycle the motor puts energy in: its fixed push × distance, which grows as $A$. The oil takes energy out, which grows as $A^2$. The swing grows until the two match.

Make the oil twice as draggy and the losses catch up at <b>half</b> the amplitude: the peak drops from 14.1 cm to 7.1 cm, and spreads wider.

**Callout (insight):** With no damping at all, nothing would stop the growth. Every real oscillator has some damping, so every real resonance peak has a top.

**Changes:** `− rig and slider` · `+ curve for twice the damping` · `+ "energy in = energy out" working`

**Metrics:** amp = 14.1 cm · energy = 0.5 J · fpush = 1.59 Hz · f0 = 1.59 Hz

### Step 8 · Resonance everywhere · insight

**Title:** Useful, and sometimes dangerous

**Scene:** The panel goes. The two curves stay. Below them, three `text` lines: "A sitar's spare strings ring when a note matches them", "Soldiers break step on a bridge", "A bus panel rattles at one engine speed".

**Body:**

A sitar has extra strings under the played ones. When a note matches one of them, it rings by resonance and gives the sitar its shimmer. A radio picks out one station in a similar way.

Resonance can break things too. Soldiers break step when they cross a bridge, so their marching can't feed the bridge's natural frequency. A bus panel rattles at one engine speed and goes quiet at others.

**Callout (warn):** Resonance doesn't need a big force. It needs a <b>small push, in step, every cycle</b>: the 1 cm push built a 14 cm swing.

**Changes:** `− working` · `+ examples of resonance`

**Metrics:** amp = 14.1 cm · energy = 0.5 J · fpush = 1.59 Hz · f0 = 1.59 Hz

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The driven rig in oil on the left, beside a `panel` of rules (x 470, w 300).

**Body:**

- Damping moves an oscillator's energy into thermal stores, so its <b>amplitude dies away</b>.
- Light damping takes the <b>same fraction</b> every cycle (here the amplitude keeps 80%) and hardly changes the period.
- A driven oscillator settles to swing at the <b>driving frequency</b>.
- <b>Resonance:</b> the biggest swing comes when the driving frequency matches the natural frequency.
- Less damping gives a taller, sharper peak: twice the damping, half the peak.

**Callout (next):** Next: an oscillation that travels. Waves, and the equation $y = A\sin(kx - \omega t)$.

**Changes:** `− graph` · `+ driven rig` · `+ recap card`

**Metrics:** amp = 14.1 cm · energy = 0.5 J · fpush = 1.59 Hz · f0 = 1.59 Hz

## Recap

- Damping transfers an oscillator's energy to thermal stores; the amplitude dies away.
- With drag ∝ speed, each cycle keeps the same fraction: $A = A_0 \times r^n$.
- A forced oscillator moves at the driving frequency.
- Resonance: maximum amplitude when the driving frequency equals the natural frequency.
- The peak's height is set by damping: energy in ∝ $A$ meets energy out ∝ $A^2$.

## Practice

1. A swing's amplitude starts at 20 cm and keeps 90% each cycle. How big is it after two cycles? — **Answer:** 16.2 cm — _Why:_ $20 \times 0.9 \times 0.9 = 16.2$ cm.
2. An oscillator keeps 90% of its amplitude every cycle. What fraction of its energy does it keep, and where does the rest go? — **Answer:** 81%; the other 19% goes to thermal stores — _Why:_ energy ∝ $A^2$ and $0.9^2 = 0.81$; the drag warms the air or oil.
3. A swing has ropes 2.45 m long. How often should you push it to build the biggest swing? — **Answer:** once every 3.1 s — _Why:_ $T = 2\pi\sqrt{2.45/9.8} = 2\pi \times 0.5 = 3.14$ s, so push once per swing.
4. A washing machine's drum sits on springs with a natural frequency of 5 Hz. At what spin speed, in revolutions per minute, does the machine shake most? — **Answer:** 300 rpm — _Why:_ resonance when the spin rate is 5 per second, $5 \times 60 = 300$ per minute.
5. A driven oscillator's resonance peak is 12 cm. Thicker oil makes the damping three times as big. Roughly how high is the new peak? — **Answer:** 4 cm — _Why:_ energy in ∝ $A$, out ∝ damping × $A^2$, so the peak $A$ ∝ 1/damping: $12 \div 3 = 4$ cm.

## Visuals needed

- `spring` + `body` (as in `energy-in-shm`): open zigzag `polygon` and a `rect` block; a teal `rect` tray of oil; the wall swaps for a teal `rect` motor with a two-headed `segment` inside.
- Swing (as the pendulum in `pendulums-and-springs`): bar and rope `segment`s, pin and child `counter`s, seat `rect`, faint ghost and dashed `arc`.
- `axes` + `plot`: position against time for none / light / heavy damping, peak dots and dashed curves through the peaks; amplitude against push rate (light damping and twice the damping) with a moving dot.
- `table`: push rate against swing. `panel`s: why the same fraction; energy in = energy out; recap.

## Next up

`travelling-waves`: an oscillation that passes from point to point is a wave; next you write its equation, $y = A\sin(kx - \omega t)$.
