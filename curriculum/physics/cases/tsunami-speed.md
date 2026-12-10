---
id: tsunami-speed
module: cases
category: nature
uses: [travelling-waves, wave-speed]
title: Why a tsunami crosses an ocean in hours
summary: Out at sea a tsunami is a low hump you could sail over, yet it races along at the speed of a jet. Find out why the depth sets its speed, and why it piles up at the coast.
level: intermediate
minutes: 6
requires: []
---

# Why a tsunami crosses an ocean in hours

## Why this matters

A tsunami can cross a whole ocean between breakfast and lunch, yet out at sea a ship may not even notice it pass. Two ideas from the course explain both: a wave's speed is set by what it travels through, and $v = f\lambda$ ties speed, frequency and wavelength together.

## Metrics (HUD)

| key | label          | meaning                                               |
| --- | -------------- | ----------------------------------------------------- |
| d   | Depth          | depth of the water under the wave                     |
| v   | Speed          | how fast the wave travels                             |
| lam | Wavelength     | crest-to-crest length of the wave (15-minute period)  |
| t   | 1,600 km takes | time to cross 1,600 km of ocean at this depth's speed |

Checked with python3: $v = \sqrt{9.8 \times 4000} = \sqrt{39\,200} = 198.0$ m/s $= 712.8$ km/h; $1\,600\,000 \div 198 = 8081$ s $= 2.24$ h. Near shore: $\sqrt{9.8 \times 10} = 9.90$ m/s (35.6 km/h); 400 times shallower, so $\sqrt{400} = 20$ times slower. Period about 15 min $= 900$ s (typical): $\lambda = 198 \times 900 = 178$ km out at sea, $9.9 \times 900 = 8.9$ km near shore. Slider snaps (m → m/s, km/h, time for 1,600 km): 10 → 9.9, 36, 44.9 h; 50 → 22.1, 80, 20.1 h; 100 → 31.3, 113, 14.2 h; 200 → 44.3, 159, 10.0 h; 500 → 70.0, 252, 6.3 h; 1000 → 99.0, 356, 4.5 h; 2000 → 140, 504, 3.2 h; 4000 → 198, 713, 2.2 h; 6000 → 242, 873, 1.8 h. A 100 m wind wave in deep water: $\sqrt{9.8 \times 100 \div 2\pi} = 12.5$ m/s.

## Storyboard

Model for the whole case: the wave is a shallow-water wave (its wavelength is far longer than the water is deep), so $v = \sqrt{gd}$ with $g = 9.8$ m/s². The formula is given, not proved: proving it needs fluid physics beyond the course. The ocean is drawn as a cross-section squashed sideways: a `polygon` of water (fill `blue`) on a `polygon` of ground whose sea floor is deep on the left and shelves up to a coast at x 720, where the land rises. The tsunami is an open `polygon`: one hump on the surface.

### Step 1 · A wave at sea · problem

**Title:** How long until the wave reaches the coast?

**Scene:** The ocean (surface y 170, floor y 330). A low hump of water near the left, above a red dot on the sea floor labelled "earthquake". A two-headed arrow from the earthquake to the coast, "1,600 km"; "coast" above the land. A two-headed arrow from surface to floor, "about 4000 m deep". Top: "it reaches the coast in ? hours" (tone `unknown`). Bottom: "not to scale: the real ocean is 400 times wider than it is deep" (muted).

**Body:**

An earthquake under the sea jolts the sea floor and lifts a huge hump of water: a <b>tsunami</b> (Japanese for “harbour wave”). The coast is 1,600 km away, across ocean about 4000 m deep.

Out at sea the wave is often less than 1 m tall. How long does it take to reach the coast, and why does it grow so tall when it gets there?

**Changes:** `+ the ocean, seen from the side` · `+ the tsunami leaving the earthquake`

**Metrics:** d = 4000 m · v = ? · lam = ? · t = ?

### Step 2 · How fast? · predict

**Title:** How fast does it cross the ocean?

**Scene:** The hump has moved further out. Top: "speed across the deep ocean: ? m/s" (tone `unknown`); after the reveal "speed across the deep ocean: about 200 m/s" (tone `result`).

**Body:**

The wave is long and low, and the ocean under it is about 4000 m deep. Make a guess before you work it out.

**Interaction:** `predict`

- Question: "How fast does the tsunami cross the deep ocean, 4000 m deep?"
- "About 10 m/s, as fast as a sprinter" — hint: "That is how fast it goes near the shore, where the water is shallow. Out in the deep ocean it is about 20 times faster."
- "About 30 m/s, like a car on a motorway" — hint: "Faster than that. The deeper the water under a tsunami, the faster it travels, and 4000 m is very deep."
- "About 340 m/s, the speed of sound" — hint: "That is sound in air. A water wave is slower: its speed is set by gravity and the depth of the water."
- "About 200 m/s, as fast as a jet plane" ✓

**After the reveal:** "<b>About 200 m/s</b>: over 700 km/h, close to the speed of a jet airliner. The next step shows where that number comes from."

**Changes:** `~ the wave moves out` · `~ (after you answer) its speed`

**Metrics:** d = 4000 m · v = ? (after the reveal: ≈ 200 m/s) · lam = ? · t = ?

### Step 3 · Depth sets the speed · derive

**Title:** v = √(gd): the depth sets the speed

**Scene:** − the ocean. Left: "$v = \sqrt{gd}$" large; under it "$g$ = 9.8 m/s², $d$ = depth of water", then "for waves much longer / than the water is deep" (muted), then "units: $\sqrt{\text{m/s}^2 \times \text{m}} = \text{m/s}$". Right: a `panel` "Across the deep ocean": "deep ocean: $d = 4000$ m", "$v = \sqrt{9.8 \times 4000} = \sqrt{39\,200}$", "$v \approx 198$ m/s" (highlighted), "$198 \times 3.6 \approx 713$ km/h", "time: $1\,600\,000 \div 198 \approx 8100$ s", "$8100 \div 3600 \approx 2.2$ h".

**Body:**

A tsunami is hundreds of kilometres from crest to crest: far longer than the ocean is deep. So the water moves all the way down to the sea floor, and gravity pulls the hump back level.

For waves like this, the speed depends only on $g$ and the depth $d$: <b>$v = \sqrt{gd}$</b>. (Proving it takes physics beyond this course, but the units check.) At 4000 m, $v = \sqrt{9.8 \times 4000} \approx 198$ m/s. 1,600 km takes about 8100 s: <b>2.2 hours</b>.

**Callout (insight):** In 2004, a tsunami from an earthquake off Sumatra crossed the Bay of Bengal and reached Sri Lanka about 2 hours later.

**Changes:** `− the ocean` · `+ the formula` · `+ the speed and time worked out`

**Metrics:** d = 4000 m · v = 198 m/s · lam = ? · t = 2.2 h

### Step 4 · Change the depth · explore

**Title:** Deeper water, faster wave

**Scene:** − the formula. Left: `axes` "depth of water (m)" 0 to 6000 against "speed (m/s)" 0 to 250, with the curve $v = \sqrt{9.8d}$ (`blue`) and a `point` at the chosen depth (`result`). Right: "depth: 4000 m", "speed: 198 m/s", "= 713 km/h" (`result`), "1,600 km takes 2.2 h", and a comparison (muted): "like a sprinter" (under 15 m/s), "like a car on a motorway" (under 50 m/s), "like a high-speed train" (under 120 m/s), "nearly as fast as a jet airliner".

**Body:**

Drag the slider to change the depth of the water. The point slides along the graph of $v = \sqrt{gd}$.

Deeper water means a faster wave, but the curve flattens: 4 times the depth gives only 2 times the speed. Compare 1000 m with 4000 m.

**Interaction:** `slider` depth snapping to 10, 50, 100, 200, 500, 1000, 2000, 4000, 6000 m, start 4000. The point, the readouts and the metrics update (values in the checked numbers above).

**Changes:** `− the formula` · `+ a graph of speed against depth` · `+ depth you choose`

**Metrics:** d = live · v = live · lam = ? · t = live

### Step 5 · Slower and taller · derive

**Title:** Slower, shorter, taller

**Scene:** − the graph. The ocean again, flatter (surface y 250, floor y 340): a long low hump out at sea and a short tall hump near the coast. Above, two columns. Left (x 230): "deep ocean: 4000 m" (bold), "$v \approx 198$ m/s", "$\lambda \approx 178$ km", "height: often under 1 m". Right (x 610): "near shore: 10 m" (bold), "$v \approx 9.9$ m/s", "$\lambda \approx 8.9$ km", "height: several metres". Bottom: "same period, about 15 min (900 s), so $\lambda = vT$".

**Body:**

Near the coast the sea is only about 10 m deep: $v = \sqrt{9.8 \times 10} \approx 9.9$ m/s. The water is 400 times shallower, so the wave is $\sqrt{400} = 20$ times slower.

The crests still come once every period, typically about 15 minutes (900 s): the water changes a wave’s speed, not its frequency. So the wavelength $\lambda = vT$ shrinks from $198 \times 900 \approx 178$ km to $9.9 \times 900 \approx 8.9$ km.

The back of the wave catches up with its slower front. The same energy is squeezed into a wave 20 times shorter, so it <b>piles up</b>, often several metres tall.

**Callout (warn):** Slower is not slow. At 9.9 m/s, about 36 km/h, the wave still outruns almost anyone. If the sea suddenly pulls far back from the beach, go to high ground at once.

**Changes:** `− the graph` · `+ the ocean again` · `+ the wave near the shore`

**Metrics:** d = 4000 → 10 m · v = 198 → 9.9 m/s · lam = 178 → 8.9 km · t = 2.2 h

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The flatter ocean with both humps. Top left: a `panel` "Tsunami speed": "$v = \sqrt{gd}$: the depth sets the speed", "deep ocean: about 200 m/s, as fast as a jet", "same period, so $\lambda = vT$ shrinks near shore", "slower and shorter means taller".

**Body:**

- A tsunami is so long that it feels the sea floor: its speed is $v = \sqrt{gd}$.
- Over 4000 m of ocean: about 198 m/s (713 km/h), so 1,600 km takes about 2.2 hours.
- Near the shore, 10 m deep: 9.9 m/s, 20 times slower.
- The period stays the same, so $\lambda = vT$ shrinks from 178 km to 8.9 km, and the wave piles up.
- Physics used: travelling waves; wave speed.

**Callout (insight):** Wind waves are only about 100 m long or less, far shorter than the ocean is deep, so $\sqrt{gd}$ doesn’t apply to them out at sea. A 100 m wind wave moves at only about 12 m/s.

**Changes:** `− the numbers` · `+ the rules`

**Metrics:** d = 4000 → 10 m · v = 198 → 9.9 m/s · lam = 178 → 8.9 km · t = 2.2 h

## Visuals needed

- Ocean cross-section: water and ground `polygon`s (sea floor points given as fractions of the full depth, so the same ids reshape between steps); the tsunami as an open `polygon` hump ($\sin^2$ profile).
- Speed against depth: `axes` + `plot` + `point` on one frame.
