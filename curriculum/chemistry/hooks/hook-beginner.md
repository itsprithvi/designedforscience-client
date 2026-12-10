---
id: hook-beginner
module: hooks
title: The steel wool that gets heavier
summary: Steel wool on a balance is set alight. Does the reading go up, down or stay the same?
level: beginner
minutes: 3
requires: []
curricula: [Hook for the Beginner layer (Modules 00–06)]
---

# The steel wool that gets heavier

## Why this matters

Almost everyone thinks burning destroys stuff: wood turns to a little ash, a candle shrinks to nothing. Weighing carefully shows that atoms are never lost, only moved around. The Beginner layer teaches what everything is made of, how atoms join and how to follow them through a reaction.

## Metrics (HUD)

| key     | label   | meaning                                          |
| ------- | ------- | ------------------------------------------------ |
| reading | Reading | what the balance shows, in grams                 |
| burned  | Burned  | how much of the iron has burned, as a percentage |
| oxygen  | Oxygen  | mass of oxygen from the air that joined, in g    |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** Steel wool on a balance

**Scene:** A digital top-pan balance (built from `rect`s: body, pan, display) centred at x 250, reading "10.00 g". On the pan a heatproof mat (`rect`, accent) and a grey tangle of steel wool (open `polygon`s, muted). Small `text` under the balance: "heatproof mat · goggles · an adult". Right: `text` "Reading after burning?" and a big "?" (tone `unknown`).

**Body:**

A pad of <b>steel wool</b> (thin threads of iron) sits on a heatproof mat on a balance. The balance reads <b>10.00 g</b>.

Now it is set alight. It glows orange and slowly turns dark. (Safely: on a heatproof mat, wearing goggles, with an adult, away from anything that can catch fire.) When it has finished, what does the balance read?

**Changes:** `+ balance` · `+ mat and steel wool` · `+ question`

**Metrics:** reading = 10.00 g · burned = 0 % · oxygen = 0 g

### Step 2 · Your guess · predict

**Title:** Up, down or the same?

**Scene:** As step 1, with four answer cards on the right.

**Body:**

Think about paper or wood burning in a fire. Now make a guess for the steel wool.

**Interaction:** `predict`

- Question: "After burning, the balance reading…"
- "Goes down: some of the iron burns away" — hint: "Burning paper seems to vanish. But iron isn't a gas, and nothing flies off the steel wool. Could something be joining it instead?"
- "Stays the same: only the colour changes" — hint: "A new dark substance forms, so this is a chemical change. Ask where the burning needs something from."
- "Goes up" ✓
- "Drops to almost zero, like smoke" — hint: "The pad is still there after burning: dark and crumbly, but the same size."

**After the reveal:** "It <b>goes up</b>. Burning needs oxygen from the air, and that oxygen joins the iron. Drag the slider to burn it bit by bit."

**Changes:** `+ answer cards`

**Metrics:** reading = 10.00 g · burned = 0 % · oxygen = 0 g

### Step 3 · Burn it · explore

**Title:** Oxygen moves in

**Scene:** Balance and steel wool as step 1 (the wool darkens as it burns: a dark copy fades in). Right: a zoom circle (`circle`, r 150, at (590, 215)) labelled "atoms (a model)". Inside, one `molecule` of 14 atoms: 6 iron atoms (Fe) in two rows, and 4 oxygen molecules ($\ce{O2}$) floating above. As the slider moves, oxygen molecules come in one at a time: the double bond fades and both O atoms slide into the gaps between iron atoms.

**Body:**

Drag the slider to burn more of the iron. Watch the zoom: <b>oxygen molecules from the air</b> split up and their atoms lock in between the iron atoms. The new substance is <b>iron oxide</b>.

Every oxygen atom that joins adds its mass, so the reading climbs. Fully burned, 10.0 g of iron would become about <b>13.8 g</b> of iron oxide.

**Interaction:** `slider` burned, 0–100 %, step 5, start 0.

**Changes:** `+ slider` · `+ zoom circle with atoms` · `− answer cards`

**Metrics:** reading = 10 + 3.82 × burned ÷ 100 g (2 dp) · burned = burned % · oxygen = 3.82 × burned ÷ 100 g (1 dp)

Check values: 0 % → 10.00 g, 0.0 g · 25 % → 10.96 g, 1.0 g · 50 % → 11.91 g, 1.9 g · 100 % → 13.82 g, 3.8 g. (Oxygen atoms shown joined = round(4 × burned ÷ 100) molecules.)

### Step 4 · But candles shrink · insight

**Title:** Where did the candle go?

**Scene:** The same balance with a candle (`burner` candle) on the pan instead of the mat and wool. Toggle "Open air": flame lit, a $\ce{CO2}$ and an $\ce{H2O}$ molecule (`molecule` presets) drift up and away with an upward `vector`; `text` "before: 20.00 g"; display "19.00 g". Toggle "Sealed jar": a stoppered gas jar (`glass` jar with `stopper`) round the candle, the two molecules trapped inside; `text` "before: 250.00 g"; display "250.00 g".

**Body:**

A burning candle does seem to get lighter. Its wax reacts with oxygen too, but the products are <b>carbon dioxide and water vapour</b>: gases that float away into the room.

Now burn a candle inside a <b>sealed jar</b>, until the flame goes out. Nothing can get in or out, and the reading does not change at all.

**Interaction:** `toggle` setup: "Open air" / "Sealed jar".

**Callout (warn):** "Mass is lost when things burn" is a trap. Atoms are never destroyed. In open air, gases can carry atoms away (the candle) or bring them in (the iron). Weigh everything, in a sealed jar, and the total stays exactly the same.

**Changes:** `− zoom` · `− steel wool` · `+ candle` · `+ escaping gas molecules` · `+ toggle`

**Metrics:** reading = 19.00 g (open) or 250.00 g (sealed) · burned = — · oxygen = —

### Step 5 · Counting the oxygen · derive

**Title:** Where the extra 3.8 g came from

**Scene:** Balance and candle gone. The zoom circle returns on the right, fully burned (all oxygen atoms joined), labelled "6 Fe + 8 O atoms: two lots of $\ce{Fe3O4}$". Left: `panel`, lines revealed together: "$\ce{3Fe + 2O2 -> Fe3O4}$" · "3 Fe: 3 × 55.8 = 167.4" · "$\ce{Fe3O4}$: 167.4 + 4 × 16.0 = 231.4" · "10.0 g × 231.4 ÷ 167.4 = 13.8 g" · "oxygen gained: 13.8 − 10.0 = 3.8 g".

**Body:**

Iron burns to an oxide, $\ce{Fe3O4}$: every 3 iron atoms collect 4 oxygen atoms. Using the masses of the atoms (Fe = 55.8, O = 16.0), 167.4 g of iron becomes 231.4 g of oxide.

So 10.0 g of iron becomes <b>13.8 g</b>. The extra 3.8 g is exactly the mass of oxygen taken from the air: <b>mass of iron + mass of oxygen = mass of iron oxide</b>.

**Changes:** `− balance and candle` · `+ zoom (fully burned)` · `+ panel`

**Metrics:** reading = 13.82 g · burned = 100 % · oxygen = 3.8 g

Check: 3 × 55.8 = 167.4; 167.4 + 64.0 = 231.4; 10.0 × 231.4 ÷ 167.4 = 13.82; 13.82 − 10.00 = 3.82. Equation balances: Fe 3 = 3, O 4 = 4.

### Step 6 · Your Beginner path · recap

**Title:** What you'll learn next

**Scene:** Module cards: "00 What things are made of: particles and mixtures" · "01 Atoms and elements" · "02 The periodic table" · "03 Chemical bonding" · "04 Reactions and equations" · "05 Acids, bases and salts" · "06 Metals, carbon and the planet".

**Body:**

You just followed atoms through a reaction: from the air into a solid, and from a candle into the air. That is what chemistry does, and the Beginner layer teaches each part properly: particles, atoms, the periodic table, bonds, equations, acids and metals.

<b>Atoms are never lost. Follow them and the surprises make sense.</b>

**Callout (next):** Start with what chemistry is: what stuff is made of and how it changes.

**Changes:** `− panel` · `− zoom` · `+ module cards`

**Metrics:** reading = 13.82 g · burned = 100 % · oxygen = 3.8 g

## Visuals needed

- Digital top-pan balance from math-2d `rect`s and `text` (no balance entity in chem-2d).
- Steel wool as a tangle of open `polygon`s; a dark copy fades in with `alpha` as it burns.
- Atom zoom: one `molecule` (14 atoms) whose `xy` and bond orders change, so oxygen atoms slide into place.
- Candle from `burner`, sealed jar from `glass` jar with `stopper`, gas molecules from `molecule` presets.
- Module cards (as in the physics hooks).
