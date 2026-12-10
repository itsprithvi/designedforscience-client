---
id: gps-clocks
module: cases
category: space
uses: [time-dilation, general-relativity]
title: Why GPS satellites fix their clocks
summary: GPS works by timing radio signals to a millionth of a second. Up in orbit, time itself runs at a different rate, so the satellite clocks are tuned before launch.
level: advanced
minutes: 7
requires: []
---

# Why GPS satellites fix their clocks

## Why this matters

Every phone map relies on clocks 20 200 km above us. Two lessons decide how those clocks behave: moving clocks run slow (time dilation), and clocks higher up, where gravity's pull is weaker, run fast (general relativity). Left alone, the two together would push GPS kilometres off in a single day.

## Metrics (HUD)

| key    | label         | meaning                                               |
| ------ | ------------- | ----------------------------------------------------- |
| speed  | Speed effect  | change in the satellite clock each day from its speed |
| height | Height effect | change each day from being higher up                  |
| net    | Net a day     | how far ahead the clock gets each day                 |
| err    | Range error   | how far out each satellite's distance would be        |

Checked with python3, with the same model and values as the general-relativity lesson. Earth $R = 6400$ km, $GM/R = 62.72$ MJ/kg, $c = 3 \times 10^8$ m/s, a day $= 86\,400$ s. GPS orbit 20 200 km up, so $r = 26\,600$ km; speed 3.87 km/s (as in the lesson). Speed: $v^2/2c^2 = 3870^2 \div (2 \times 9 \times 10^{16}) = 8.3 \times 10^{-11}$; $\times 86\,400$ s $= 7.2$ μs a day slow (the lesson's orbit formula gives 7.24). Height: $\Delta V = 62.72 \times (1 - 6400/26\,600) = 47.6$ MJ/kg; $\Delta V/c^2 = 5.29 \times 10^{-10}$; $\times 86\,400 = 45.7$ μs a day fast. Net $45.7 - 7.2 = +38.5$ μs a day (38.48). Light: $300\,000$ km/s $= 300$ m per μs; overhead $20\,200 \div 300\,000 = 0.067$ s. Distance error $38.48 \times 300$ m $= 11.5$ km a day. Slider (days $d$): clock $38.5d$ μs, distance $11.54d$ km: 0.5 → 19.2 μs, 5.8 km; 1 → 38.5 μs, 11.5 km; 7 → 269 μs, 81 km; 10 → 385 μs, 115 km. Fix: $38.48 \times 10^{-6} \div 86\,400 = 4.46 \times 10^{-10}$; $10.23$ MHz $\times (1 - 4.46 \times 10^{-10}) = 10.229\,999\,995\,4$ MHz (the real GPS setting is 10.229 999 995 43 MHz). For speeds far below $c$, $\gamma \approx 1 + v^2/2c^2$.

## Storyboard

Model: a circular GPS orbit; Earth's spin is left out, as in the general-relativity lesson.

### Step 1 · Clocks in the sky · problem

**Title:** How far off would GPS get in a day?

**Scene:** Left: Earth (filled `circle`, tone `blue`), a phone (small `rect`) standing on top of it, a dashed signal arrow up to a GPS satellite (`rect` body and two `rect` panels) with its clock (a `circle` with two hands, tone `accent`), labelled "20 200 km" and "satellite clock". Right: a `panel` "A GPS satellite": "20 200 km up, moving at 3.87 km/s", "an atomic clock on board", "set to ground time, then left alone", "distance error after a day: ?" (highlighted).

**Body:**

Your phone finds where it is by timing radio signals from GPS satellites, 20 200 km up. Each satellite carries an atomic clock and sends out the time again and again.

Suppose engineers set a satellite's clock exactly to ground time, launched it, and left it alone. After one day, how far out would its distance to you be?

**Changes:** `+ Earth, your phone and a GPS satellite` · `+ what we know`

**Metrics:** speed = ? · height = ? · net = ? · err = ?

### Step 2 · Timing is distance · insight

**Title:** A microsecond is 300 metres

**Scene:** The same picture. Right: a `panel` "Timing the signal": "radio travels at 300,000 km a second", "1 μs (a millionth of a second): 300 m", "overhead: $20\,200 \div 300\,000 = 0.067$ s", "clock 1 μs out: distance 300 m out" (highlighted).

**Body:**

The phone notes when each signal arrives. It knows when the signal left from the time stamped in it, so it knows the travel time. Radio waves move at the speed of light, so <b>distance = speed of light × travel time</b>.

Light covers 300 m in a microsecond. So if a satellite's clock is out by just 1 μs, its distance to you is out by 300 m.

**Callout (concept):** The phone listens to at least four satellites: three to find where you are, and a fourth because the phone's own cheap clock is not exact either.

**Changes:** `− what we know` · `+ timing the signal`

**Metrics:** speed = ? · height = ? · net = ? · err = 300 m per μs

### Step 3 · Fast or slow? · predict

**Title:** Does the satellite clock run fast or slow?

**Scene:** Left: as before, with a ground clock (a `circle` with two hands) on top of Earth beside the phone. Right: a title "Clock change per day (μs)", a base line, and three empty bars "speed", "height", "net", each with "?". After the reveal: the bars: speed −7.2 (down, tone `error`), height +45.7 (up, tone `result`), net +38.5 (up, tone `blue`), 3 scene units per μs.

**Body:**

The satellite moves at 3.87 km/s and sits 20 200 km above us. Compared with a clock on the ground, does its clock run fast or slow?

**Interaction:** `predict`

- Question: "Compared with a clock on the ground, the satellite clock…"
- "runs slow: moving clocks run slow" — hint: "Speed does slow it, a little. But it is also 20 200 km higher up, and the general relativity lesson showed that higher clocks run fast."
- "keeps exactly the same time: atomic clocks don't drift" — hint: "The clock isn't the problem; it keeps perfect time where it is. Time itself passes at a different rate up there."
- "runs slow, because gravity is weaker up there" — hint: "Weaker gravity makes a clock run fast, not slow. A clock deeper in gravity, on the ground, is the slow one."
- "runs fast" ✓

**After the reveal:** "<b>Fast, by 38.5 μs a day.</b> Its speed slows it by 7.2 μs a day. But being 20 200 km higher, where gravity's pull is weaker, speeds it up by 45.7 μs. Height wins."

**Changes:** `− the panel` · `+ a ground clock` · `+ bars for the two effects` · `~ (after you answer) their sizes`

**Metrics:** speed = ? · height = ? · net = ? · err = ? (after the answer: −7.2 μs · +45.7 μs · +38.5 μs · ?)

### Step 4 · Adding the two effects · derive

**Title:** −7.2 + 45.7 = +38.5 μs a day

**Scene:** − Earth, phone and satellite. Left: a `panel` "Two effects, one day": "speed: $v^2/2c^2 = 8.3 \times 10^{-11}$", "$\times\ 86\,400$ s $= 7.2$ μs slow", "height: $\Delta V/c^2 = 5.3 \times 10^{-10}$", "$\times\ 86\,400$ s $= 45.7$ μs fast", "net: $45.7 - 7.2 = +38.5$ μs a day" (highlighted), "distance: $38.5 \times 300$ m, about 11.5 km". Right: the bars stay.

**Body:**

<b>Speed.</b> For speeds far below light, the time dilation factor is very nearly $\gamma = 1 + v^2/2c^2$. With $v = 3870$ m/s that is $8.3 \times 10^{-11}$ slow, which over a day of 86 400 s is <b>7.2 μs</b>.

<b>Height.</b> From the general relativity lesson, a higher clock gains $\Delta V/c^2$. Up at GPS height, $\Delta V = 62.7 \times (1 - 6400/26\,600) = 47.6$ MJ/kg, so the clock gains $5.3 \times 10^{-10}$: <b>45.7 μs</b> a day. Net: $45.7 - 7.2 =$ <b>+38.5 μs a day</b>, and $38.5 \times 300$ m is about <b>11.5 km</b>.

**Callout (insight):** These numbers are tiny fractions: less than a billionth. Only clocks as good as atomic clocks, and a system that turns time into distance, would ever notice.

**Changes:** `− Earth and the satellite` · `+ the working`

**Metrics:** speed = −7.2 μs · height = +45.7 μs · net = +38.5 μs · err = 11.5 km a day

### Step 5 · Let it drift · explore

**Title:** The error keeps growing

**Scene:** − the working and bars. Left: `axes` days 0–10 (x), distance error 0–120 km (y), the line $11.54d$ (tone `error`) and a `point` at the slider's day with guides. Right: readouts "left alone for: 1 day", "clock ahead: 38.5 μs", "each distance out by: 11.5 km".

**Body:**

Drag the slider to leave the clocks alone for longer. The gain never stops, so the error grows every day: about <b>11.5 km</b> after one day, about <b>81 km</b> after a week.

A map that drifts the length of a city every day would be useless within hours.

**Interaction:** `slider` "Days left alone", 0 to 10, step 0.5, starts at 1. The point, readouts and metrics update.

**Changes:** `− the working and bars` · `+ graph of the error` · `+ days slider`

**Metrics:** speed = −7.2 μs · height = +45.7 μs · net = +38.5 μs · err = live (11.5 km at 1 day)

### Step 6 · The fix · insight

**Title:** Tune the clocks slow before launch

**Scene:** Earth, phone, ground clock and satellite as in step 3. Ground clock labelled "set before launch:" / "10.229 999 995 4 MHz"; satellite clock labelled "in orbit: 10.23 MHz". Right: a `panel` "Tune it slow": "gain: 38.5 μs in 86 400 s", "fraction: $38.5 \times 10^{-6} \div 86\,400$", "$= 4.46 \times 10^{-10}$", "$10.23$ MHz $\times (1 - 4.46 \times 10^{-10})$", "$= 10.229\,999\,995\,4$ MHz" (highlighted).

**Body:**

A GPS clock counts the ticks of a signal at 10.23 MHz. Before launch, engineers set it a tiny bit slow, by the same fraction it will gain: $38.5$ μs in a day is $4.46 \times 10^{-10}$.

On the ground it ticks at <b>10.229 999 995 4 MHz</b>. In orbit, seen from the ground, it ticks at exactly 10.23 MHz, in step with clocks on Earth.

**Callout (warn):** The satellite clocks aren't faulty: each keeps perfect time where it is. Time itself passes at a different rate up there. And if you used only "moving clocks run slow", you would correct the wrong way, making the clocks fast when they already gain.

**Changes:** `− the graph and slider` · `+ Earth and the satellite` · `+ the clock settings`

**Metrics:** speed = −7.2 μs · height = +45.7 μs · net = +38.5 μs · err = 0 km (fixed)

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Left: Earth, phone and satellite. Right: a `panel` "GPS clocks": "speed: −7.2 μs a day", "height: +45.7 μs a day", "net: +38.5 μs a day", "left alone: 11.5 km a day", "fix: tune them slow before launch".

**Body:**

- GPS turns time into distance: 1 μs of clock error is 300 m.
- A satellite's speed slows its clock by 7.2 μs a day (time dilation).
- Being 20 200 km up, where gravity is weaker, speeds it up by 45.7 μs a day (general relativity).
- Net +38.5 μs a day: left alone, about 11.5 km of error a day, so the clocks are tuned slow before launch.
- Physics used: time dilation; general relativity.

**Changes:** `− the clock settings` · `+ the rules`

**Metrics:** speed = −7.2 μs · height = +45.7 μs · net = +38.5 μs · err = 0 km (fixed)

## Visuals needed

- Earth, satellite and clocks: as in the general-relativity lesson (`circle`, `rect`, hand `segment`s).
- Phone: a small `rect`.
- Bars: `rect`s on a base `segment`, as in the general-relativity lesson's orbit-height step.
- Error graph: `axes`, `plot`, `point`.
