---
id: shortest-route
module: cases
category: tech
uses: [rates-and-speed, combinations]
title: How maps find the fastest route
summary: Even a small grid of streets hides thousands of routes. See the trick that lets a map app skip almost all of them.
level: advanced
minutes: 7
requires: []
---

# How maps find the fastest route

## Why this matters

Type a destination into a map app and the fastest route appears in a blink, even across a city of thousands of junctions. Counting the routes shows the app can't be trying them all. One idea, "keep only the best time to each junction", does the job, and it's the heart of how real route-finders work.

## Metrics (HUD)

| key    | label     | meaning                                         |
| ------ | --------- | ----------------------------------------------- |
| routes | Routes    | number of shortest routes from home to school   |
| time   | Best time | time of the fastest route, in minutes           |
| way    | Best way  | the fastest route as moves: E = east, N = north |

## Storyboard

Map: 4 × 4 junctions, 3 × 3 blocks, each block 500 m, drawn 110 units apart (x 70–400, y 70–400). Home at the bottom-left junction, school at the top-right. Speeds: the main road (second row from the bottom) 60 km/h; a flyover on the right edge from the bottom row up to the main road 60 km/h; two narrow lanes 20 km/h; a crowded market lane 10 km/h; every other street 30 km/h.

### Step 1 · Home to school · problem

**Title:** Which way is fastest?

**Scene:** Left: the street map, nine pale building blocks between grey roads (`segment`s). A `dot` "Home" bottom-left and a `dot` "School" top-right. Right: `text` "fastest way = ?" and "each block: 500 m".

**Body:**

Meera rides her scooter from home to school through a grid of streets. Each block is 500 m long.

There are many ways through the grid. Her map app picks the fastest in a blink. How does it do that without trying every single route?

**Changes:** `+ street map` · `+ Home and School` · `+ question`

**Metrics:** routes = ? · time = ? · way = ?

### Step 2 · Routes as letters · technique

**Title:** Write a route as letters

**Scene:** One route drawn thick (accent): east, east, north, east, north, north. Right: `slots` with the six letters E E N E N N.

**Body:**

A shortest route never goes backwards. It always makes <b>3 moves east</b> and <b>3 moves north</b>: 6 blocks, 3 km.

So we can write any route as 6 letters, E for east and N for north. This one is E E N E N N. Different routes are different orders of three Es and three Ns.

**Changes:** `+ one route highlighted` · `+ six letter slots`

**Metrics:** routes = ? · time = ? · way = ?

### Step 3 · Count them · derive

**Title:** How many routes?

**Scene:** The highlighted route stays. Right: a `panel` with the working and a `table` listing all 20 routes as words of six letters.

**Body:**

A route is fixed once you choose <b>which 3 of the 6 places</b> hold an E. The Ns fill the rest.

Choosing 3 things from 6, when order inside the choice doesn't matter, is a <b>combination</b>: $\binom{6}{3} = \dfrac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$. There are 20 shortest routes.

**Panel:** "6 moves, choose 3 places for E" · "$\binom{6}{3} = \dfrac{6 \times 5 \times 4}{3 \times 2 \times 1}$" · "$= 120 \div 6 = 20$ routes"

**Changes:** `− letter slots` · `+ panel` · `+ list of all 20 routes`

**Metrics:** routes = 20 · time = ? · way = ?

### Step 4 · A bigger city · predict

**Title:** A city of 10 by 10 blocks

**Scene:** The map is replaced by a 10 × 10 `grid` of blocks with "Home" at the bottom-left corner and "School" at the top-right. `text` "routes = ?".

**Body:**

Now the city is 10 blocks by 10 blocks. Every shortest route makes 10 moves east and 10 moves north.

**Interaction:** `predict` "How many shortest routes are there?"

- "20" — hint: "20 is the number of moves in each route. Count the ways to place the 10 Es among them."
- "100" — hint: "100 is the number of blocks. Routes are counted by where the Es go."
- "about 1,000" — hint: "Far more. A 3 × 3 city already has 20, and every extra street multiplies the choices."
- "about 185,000" ✓

**After the reveal:** "$\binom{20}{10} = 184{,}756$ routes. A real city has thousands of junctions, and the count explodes far past anything a computer could check one by one. The app must be smarter."

**Changes:** `− small map` · `+ 10 × 10 grid` · `+ routes = ?`

**Metrics:** routes = ? (after the reveal: 184,756) · time = ? · way = ?

Check: C(20, 10) = 184,756.

### Step 5 · Time on each road · technique

**Title:** Time = distance ÷ speed

**Scene:** Back to the small map. Each road is coloured by its speed and labelled with its time in minutes: main road and flyover 0.5 (teal, thick), ordinary streets 1, narrow lanes 1.5, the market lane 3 (error). Right: a `panel` with the working.

**Body:**

Each block is 0.5 km. Time = distance ÷ speed, so at 30 km/h a block takes $0.5 \div 30 = \frac{1}{60}$ of an hour: <b>1 minute</b>.

The main road and the flyover allow 60 km/h, so a block there takes half a minute. The narrow lanes take 1.5 minutes, and the crowded market lane takes 3.

**Panel:** "time = distance ÷ speed" · "60 km/h: $0.5 \div 60$ h = 0.5 min" · "30 km/h: $0.5 \div 30$ h = 1 min" · "20 km/h: $0.5 \div 20$ h = 1.5 min" · "10 km/h: $0.5 \div 10$ h = 3 min"

**Changes:** `− 10 × 10 grid` · `+ small map with road times` · `+ panel`

**Metrics:** routes = 20 · time = ? · way = ?

Check: 0.5 ÷ 60 h = 0.5 min; ÷ 30 → 1 min; ÷ 20 → 1.5 min; ÷ 10 → 3 min.

### Step 6 · Best time so far · insight

**Title:** Keep only the best time to each junction

**Scene:** A small `card` at every junction with the best time to reach it: bottom row 0, 1, 2, 3 · second row 1, 1.5, 2, 2.5 · third row 2, 2.5, 3, 3.5 · top row 3, 4, 4, 4.5. The fastest route, N E E E N N, is drawn thick (result tone).

**Body:**

Home gets 0. At every other junction, look at the ways in, from the left and from below. Add each one's best time to the time on its road and <b>keep only the smaller</b>. The slower way in can never be part of the fastest route, so forget it.

Fill the junctions in order and the school gets <b>4.5 minutes</b>, by N E E E N N: up one block, along the main road, then north.

**Callout (insight):** Map apps use faster versions of this idea, first written down by Edsger Dijkstra in 1959. Instead of millions of routes, they look at each road about once.

**Changes:** `+ best time at each junction` · `+ fastest route highlighted` · `− panel`

**Metrics:** routes = 20 · time = 4.5 min · way = NEEENN

Check (row by row from the bottom, east → north): (0,0) 0; (1,0) 1; (2,0) 2; (3,0) 3. (0,1) 1; (1,1) min(1 + 0.5, 1 + 1.5) = 1.5; (2,1) min(1.5 + 0.5, 2 + 1) = 2; (3,1) min(2 + 0.5, 3 + 0.5) = 2.5. (0,2) 2; (1,2) min(2 + 1, 1.5 + 1) = 2.5; (2,2) min(2.5 + 1.5, 2 + 1) = 3; (3,2) min(3 + 1, 2.5 + 1) = 3.5. (0,3) 3; (1,3) min(3 + 1, 2.5 + 3) = 4; (2,3) min(4 + 1, 3 + 1) = 4; (3,3) min(4 + 1, 3.5 + 1) = 4.5.

### Step 7 · Rush hour · explore

**Title:** Slow down the main road

**Scene:** As step 6, with the main road's time labels, the junction cards and the highlighted route all following the slider.

**Body:**

At rush hour the main road gets crowded. Slide its speed down and watch the best times change.

Below 36 km/h, the app stops using the main road. The best route becomes E E E N N N: along the bottom, up the flyover, then north, 5.5 minutes.

**Interaction:** `slider` main road speed 10–60 km/h, step 10, start 60. Road labels, junction cards, highlighted route and metrics update.

**Callout (warn):** Shortest is not the same as fastest. All 20 routes here are 3 km long, yet at 60 km/h on the main road they take anything from 4.5 to 8.5 minutes.

**Changes:** `+ slider` · `~ main road times, best times and route follow the speed`

**Metrics:** routes = 20 · time = 5.5 / 5.5 / 5.5 / 5.25 / 4.8 / 4.5 min (10 → 60 km/h) · way = EEENNN (10–30 km/h), NEEENN (40–60 km/h)

Check: N E E E N N = 1 + 3 × (30 ÷ speed) + 1 + 1 = 3 + 90 ÷ speed; E E E N N N = 3 + 0.5 + 1 + 1 = 5.5. Equal when 3 + 90 ÷ speed = 5.5, so speed = 36 km/h. Every other route is slower at every speed on the slider (checked by listing all 20).

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The map at 60 km/h with its junction times and the fastest route.

**Body:**

<ul class="takeaways"><li>A 3 × 3 grid has $\binom{6}{3} = 20$ shortest routes; a 10 × 10 grid has $\binom{20}{10} = 184{,}756$.</li><li>Time on each road = distance ÷ speed.</li><li>Keep only the best time to each junction, and the fastest route falls out without trying every route.</li></ul>

**Callout (next):** Maths used: rates and speed, and combinations.

**Changes:** `− slider`

**Metrics:** routes = 20 · time = 4.5 min · way = NEEENN

## Visuals needed

- Street map from `segment`s (roads, tone and width by speed), pale `rect` blocks, `dot`s for Home and School, `text` labels for road times.
- Junction times as small `card`s; the route as a thick open `polygon`.
- `slots` for the letters, `table` for the list of 20 routes, `grid` for the 10 × 10 city.
