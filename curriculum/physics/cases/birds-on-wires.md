---
id: birds-on-wires
module: cases
category: nature
uses: [voltage, resistance-and-ohms-law]
title: Why birds on power lines don’t get a shock
summary: A sparrow sits happily on a wire at 11,000 V. Find out why it feels nothing, and why the same wire would kill a person who touched it from the ground.
level: beginner
minutes: 6
requires: []
---

# Why birds on power lines don’t get a shock

## Why this matters

Birds perch on bare high-voltage wires every day, yet the same wires kill people every year. The difference is two course ideas: voltage is always between two points, and Ohm's law ($V = I \times R$) says how big that voltage is along a piece of wire.

## Metrics (HUD)

| key  | label           | meaning                                   |
| ---- | --------------- | ----------------------------------------- |
| I    | Line current    | current in the wire                       |
| V    | Across the bird | voltage between the two points it touches |
| safe | For the bird    | safe or deadly                            |

## Storyboard

Typical figures for a thick, busy line: about 0.1 Ω per km, carrying about 500 A. $V = IR$: 50 V per km; 1 cm $= 0.00001$ km, so 0.0005 V $= 0.5$ mV between feet 1 cm apart, across 0.000001 Ω of wire (python3). An 11 kV line (common for local lines in India): 11,000 V between two wires, $11{,}000 \div \sqrt{3} \approx 6350$ V between one wire and the earth. Two wires are thick `segment`s at y 170 and 260, the pole a `rect`, the ground a `rect`. The bird is built from a `polygon` body, a `circle` head, `polygon` beak and tail and two leg `segment`s; a wing that touches something is a red `polygon`.

### Step 1 · A bird on a line · problem

**Title:** Why doesn’t the bird get a shock?

**Scene:** Ground, a pole and two wires, "11,000 V line"; a bird on the top wire with "no shock: why?" (tone `unknown`) above it.

**Body:**

Overhead power lines are usually bare metal, with no plastic coat. A local line in India is often at <b>11,000 V</b>: about 50 times the 230 V that can kill you at a socket.

Yet birds sit on these wires all day. Why doesn’t the bird get a shock?

**Changes:** `+ two 11,000 V wires on a pole` · `+ a bird on one wire`

**Metrics:** I = 500 A · V = ? · safe = ?

### Step 2 · Your guess · predict

**Title:** What keeps the bird safe?

**Scene:** As step 1. After the reveal the label reads "both feet on one wire" (tone `result`).

**Body:**

A bird’s feet are not made of rubber: they conduct electricity a little, like your skin. And the wire is bare.

**Interaction:** `predict`

- Question: "Why does the bird feel nothing?"
- "Its feet are insulators, like rubber" — hint: "Birds’ feet conduct. A bird that touches two wires at once is killed, so the feet are not what protects it."
- "The wire is coated in plastic" — hint: "Most high-voltage overhead lines are bare metal. Air around them does the insulating."
- "Both feet are on the same wire" ✓
- "Birds are too small to carry current" — hint: "Size isn’t the reason. Even a big bird is safe on one wire, and a small one dies if it bridges two."

**After the reveal:** "<b>Both feet touch the same wire</b>, so there is almost no voltage between them. With almost no voltage across it, almost no current flows through the bird."

**Changes:** `~ (after you answer) the answer appears by the bird`

**Metrics:** I = 500 A · V = ? · safe = ? (after the reveal: V = almost 0 · safe = safe)

### Step 3 · Between two points · derive

**Title:** Voltage is always between two points

**Scene:** − the pole. One wire, zoomed in ("one wire, zoomed in"), with the two feet as `counter`s "left foot" and "right foot", a two-headed `segment` "1 cm (drawn much bigger)". `panel` (title "Voltage is between two points"): "voltmeter across a plain wire: about 0 V", "so between the feet: almost 0 V".

**Body:**

Voltage is energy for each coulomb of charge, gained or lost <b>between two points</b>. In <i>Voltage</i> you saw a voltmeter across a plain connecting wire read about 0 V: charges lose almost no energy along a good wire.

The bird’s feet are two points on one thick wire, about 1 cm apart. So the voltage between them is tiny, and that is all the bird’s body feels.

**Callout (concept):** The bird is “at 11,000 V” compared with the ground, but so is everything it touches. Only a difference in voltage pushes current through you.

**Changes:** `− the pole` · `+ the wire under the feet, zoomed in`

**Metrics:** I = 500 A · V = almost 0 · safe = safe

### Step 4 · How tiny? · derive

**Title:** Half a thousandth of a volt

**Scene:** One long wire with a 1 km bracket, "1 km of wire: 0.1 Ω, so 50 V from end to end" (tone `given`), a current arrow "500 A" (tone `blue`), a small bird "1 cm: 0.5 mV". `panel`: "$V = I \times R = 500 \times 0.1 = 50$ V per km", "1 cm $= 0.00001$ km", "$50 \times 0.00001 = 0.0005$ V $= 0.5$ mV".

**Body:**

A thick line has a resistance of about <b>0.1 Ω for each km</b> and may carry about <b>500 A</b> (typical figures). By Ohm’s law, $V = I \times R = 500 \times 0.1 = 50$ V across each km.

The feet are 1 cm apart: 0.00001 km. So the voltage between them is $50 \times 0.00001 = 0.0005$ V, or <b>0.5 mV</b>. An AA cell gives 1.5 V, 3000 times as much.

**Callout (insight):** The resistance of 1 cm of this wire is 0.000001 Ω. The bird’s body has far more resistance than that, so nearly all the current stays in the wire.

**Changes:** `~ the zoom: 1 km of wire` · `+ Ohm’s law for 1 km and for 1 cm`

**Metrics:** I = 500 A · V = 0.5 mV · safe = safe

### Step 5 · Where it touches · explore

**Title:** One wire, the pole, or two wires

**Scene:** The pole and both wires again. One wire: the bird on the top wire, "both feet on one wire: 0.5 mV" (tone `result`). Wire and pole: the bird beside the pole with a red wing touching it, "wing on the earthed pole: about 6350 V". Two wires: a bigger bird on the lower wire with a red wing up to the top wire, "wing on the other wire: 11,000 V" (tone `error`).

**Body:**

Switch where the bird touches. On one wire, its feet are 0.5 mV apart. If its wing also touches an earthed metal pole, or a second wire, the voltage across its body jumps to thousands of volts.

On an 11 kV line there are 11,000 V between two wires, and about 6350 V between one wire and the earth. Large birds such as eagles and storks are killed when their wings bridge the gap, so power companies fit wider gaps and covers.

**Interaction:** `toggle` The bird touches: One wire, Wire and pole, Two wires; start One wire. The bird, its wing and the metrics update (V = 0.5 mV / about 6350 V / 11,000 V; safe / deadly / deadly).

**Changes:** `+ the pole and both wires again` · `~ where the bird touches`

**Metrics:** I = 500 A · V = live · safe = live

### Step 6 · Never copy it · insight

**Title:** Why the same wire kills a person

**Scene:** The wires and pole; the bird on the top wire, "bird: 0.5 mV"; a person (`counter`) on the ground with a metal ladder (tone `error`) leaning on the lower wire, "metal ladder on a wire: / thousands of volts across you".

**Body:**

A person standing on the ground who touches a line with a ladder, a long pole or a wet kite string has one point at the line’s voltage and the other at the earth.

That puts <b>thousands of volts across their body</b>. By Ohm’s law a big voltage drives a big current, and a current of a tenth of an amp through the chest can stop the heart.

**Callout (warn):** Do not think “the bird is fine, so the wire is safe”. The bird is safe only because it touches nothing else. Keep ladders, poles and kites far from power lines.

**Changes:** `− the toggle` · `+ a person with a metal ladder`

**Metrics:** I = 500 A · V = thousands of V · safe = deadly

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The bird on one wire, "both feet on one wire: 0.5 mV".

**Body:**

- Voltage is always between two points; current flows only if there is a voltage across you.
- Both feet on one wire: $V = I \times R$ for 1 cm of wire is $500 \times 0.000001 = 0.0005$ V.
- Touch a second wire or the earth as well and the voltage across you is thousands of volts.
- Physics used: voltage; resistance and Ohm’s law.

**Callout (insight):** Line workers who touch live lines from helicopters use the bird’s trick: they connect themselves to the wire and touch nothing else.

**Changes:** `− the ladder` · `+ the bird on one wire`

**Metrics:** I = 500 A · V = 0.5 mV · safe = safe

## Visuals needed

- Bird: built from `polygon`, `circle` and `segment` (no bird counter in the kit); wires: thick `segment`s; pole and ground: `rect`s.
