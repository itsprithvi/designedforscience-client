---
id: rusty-gate
module: cases
category: home
uses: [rusting-and-corrosion, conservation-of-mass]
title: Why an iron gate rusts (and gets heavier)
summary: After a few monsoons an iron gate is crusted with orange rust. It looks as if the iron is being eaten away, yet the rust weighs more than the iron it came from.
level: beginner
minutes: 6
requires: []
---

# Why an iron gate rusts (and gets heavier)

## Why this matters

Iron gates, grilles and railings rust in every rainy city. Rust looks like the iron being eaten away, so most people expect a rusty gate to get lighter. Conservation of mass says to count every atom, and the rusting lesson says what joins the iron: the rust is heavier.

## Metrics (HUD)

| key   | label      | meaning                        |
| ----- | ---------- | ------------------------------ |
| iron  | Iron left  | iron still left as metal       |
| rust  | Rust made  | the dry iron oxide made so far |
| total | Total mass | iron left plus rust            |

## Storyboard

Pictures: the gate is `rect`s (two posts, two rails, five bars, tone `muted`) with rust patches (`accent` `rect`s whose fill follows how much has rusted). Atoms are outlined `circle`s with text, as in the rusting lesson. Mass bars use 300 scene units per kg. Relative atomic masses from the kit: Fe 55.8, O 16.0.

### Step 1 · A rusty gate · problem

**Title:** What does the rust weigh?

**Scene:** Left: the gate with rust patches. Right: `panel` (title "The gate"): "iron that rusts: 1.00 kg", "rust it makes: ? kg"; below it "rust: ? kg" (tone `unknown`).

**Body:**

An iron gate stands in the rain through a few monsoons. Its bars and bottom rail grow patches of orange, flaky <b>rust</b>.

Say 1.00 kg of the gate’s iron rusts all the way through. Would the rust weigh less than 1.00 kg, the same, or more?

**Callout (concept):** Rusting is the corrosion of iron: the metal slowly reacting with the air and water around it.

**Changes:** `+ an iron gate with rust` · `+ the question`

**Metrics:** iron = 1.00 kg · rust = ? · total = ?

### Step 2 · Lighter or heavier? · predict

**Title:** Does rusting make the iron lighter?

**Scene:** A grey bar "iron: 1.00 kg"; under it a dashed empty bar "rust: ? kg" (tone `unknown`).

**Body:**

Rust crumbles and flakes off, so it looks as if the iron is being eaten away. Make a guess.

**Interaction:** `predict`

- Question: "1.00 kg of iron rusts completely. The dry rust weighs about…"
- "Less than 1.00 kg: rust eats the iron away" — hint: "No atoms leave. Every iron atom is still there, in the rust, and something joins on."
- "Exactly 1.00 kg: mass is always conserved" — hint: "Mass is conserved, but count everything that reacts. Oxygen from the air joins the iron."
- "About 1.43 kg" ✓
- "About 2 kg: rust takes up much more space" — hint: "Rust is puffy and takes up more room, but mass is about atoms, not size. Only oxygen is added."

**After the reveal:** "<b>Heavier: about 1.43 kg.</b> Every iron atom stays, and oxygen atoms from the air join on. The extra 0.43 kg is oxygen." The rust bar fills: a faint grey part "the same iron atoms" and an orange part "+ 0.43 kg oxygen".

**Changes:** `− the gate` · `+ mass bars` · `~ (after you answer) the rust bar`

**Metrics:** iron = 1.00 kg · rust = ? · total = ? (after the reveal: iron = 0 kg · rust = 1.43 kg · total = 1.43 kg)

### Step 3 · Follow the atoms · derive

**Title:** Oxygen from the air joins the iron

**Scene:** Top: 4 Fe atoms + 3 $\ce{O2}$ molecules → 2 units O–Fe–O–Fe–O; under them "iron: 223.2", "oxygen: 96.0", "iron oxide: 319.2". Below: `panel` (title "Follow the atoms"): "$\ce{4Fe + 3O2 -> 2Fe2O3}$: $223.2 + 96.0 = 319.2$", "iron in iron oxide: $223.2 \div 319.2 = 0.699$ (69.9 %)", "rust from 1.00 kg of iron: $1.00 \div 0.699 = 1.43$ kg", "oxygen taken from the air: $1.43 - 1.00 = 0.43$ kg".

**Body:**

Rusting needs <b>both water and oxygen</b>. Iron atoms join with oxygen atoms from the air: $\ce{4Fe + 3O2 -> 2Fe2O3}$. Count them: 4 iron and 6 oxygen atoms on each side.

With relative atomic masses (Fe 55.8, O 16.0), 223.2 parts of iron join 96.0 parts of oxygen to make 319.2 parts of iron oxide, which is 69.9 % iron. So 1.00 kg of iron makes $1.00 \div 0.699 =$ <b>1.43 kg</b> of rust. Nothing is lost: 1.00 + 0.43 = 1.43.

**Callout (tip):** This is dry iron oxide. Real rust also traps water ($\ce{Fe2O3.xH2O}$), so a lump of wet rust weighs even more.

**Changes:** `− the bars` · `+ atoms before and after` · `+ the working`

**Metrics:** iron = 0.00 kg · rust = 1.43 kg · total = 1.43 kg

### Step 4 · Rust it bit by bit · explore

**Title:** The more it rusts, the heavier it gets

**Scene:** "at the start: 1.00 kg of iron" over a grey bar; "now: … kg in all" over a bar of grey (iron left) then orange (rust); a dashed line at 1.00 kg; "Everything past 1.00 kg is oxygen from the air" (tone `accent`). Right: `panel` (title "The iron"): "Rusted: … %", "Iron left: … kg", "Rust: … kg", "Total: … kg".

**Body:**

Drag the slider to rust more of the 1.00 kg of iron. The grey part is iron still left as metal; the orange part is rust.

Every 1 kg of iron that rusts becomes 1.43 kg of rust. So half rusted, the iron and rust together weigh 1.22 kg. The total only goes <b>up</b>.

**Interaction:** `slider` iron rusted, 0 to 100 %, step 5, start 50. Values: 0 % → 1.00 kg, 25 % → 1.11 kg, 50 % → 1.22 kg (0.50 iron + 0.72 rust), 75 % → 1.32 kg, 100 % → 1.43 kg.

**Changes:** `− the atoms` · `+ mass bars` · `+ slider: part rusted`

**Metrics:** iron = live · rust = live · total = live

### Step 5 · Stopping it · insight

**Title:** Keep the water and air off

**Scene:** Left: the gate painted (tone `teal`) with one rust spot at a scratch, "a scratch in the paint: rust". Right: `table` Method / How it works: paint, keeps water and air off · oil, grease, keeps water and air off · galvanising, zinc corrodes first.

**Body:**

Rust is crumbly and flakes off, which leaves fresh iron open to the rain, so a gate keeps on rusting. To stop it, keep water and oxygen away from the iron.

<b>Paint</b> and <b>oil</b> make a barrier. A <b>galvanised</b> gate has a coat of zinc, which is more reactive, so the zinc corrodes instead of the iron. A painted gate rusts only where the paint is scratched.

**Callout (warn):** A rusty gate seems to lose iron, because flakes fall off and the bars get thinner. The mass hasn’t vanished: it is in the flakes on the ground, and they carry the oxygen too.

**Changes:** `− the slider and bars` · `+ a painted gate with one scratch` · `+ ways to stop rust`

**Metrics:** iron = 0.00 kg · rust = 1.43 kg · total = 1.43 kg

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The rusty gate; `panel` (title "Rules"): "iron + oxygen → iron oxide", "1.00 kg iron → 1.43 kg rust", "stop it: paint, oil, zinc".

**Body:**

- Iron rusts when it has <b>both water and oxygen</b>.
- $\ce{4Fe + 3O2 -> 2Fe2O3}$: oxygen from the air joins the iron.
- 1.00 kg of iron becomes about <b>1.43 kg</b> of dry rust. The extra 0.43 kg is oxygen; no mass is lost.
- Paint, oil and a zinc coat (galvanising) stop rust.
- Chemistry used: rusting and corrosion; conservation of mass.

**Callout (insight):** The same mass gain happens when anything burns into a solid: burning magnesium ribbon makes ash heavier than the metal.

**Changes:** `− the painted gate` · `+ rules`

**Metrics:** iron = 0.00 kg · rust = 1.43 kg · total = 1.43 kg

## Checks

- $\ce{4Fe + 3O2 -> 2Fe2O3}$: Fe 4 = 4, O 6 = 6. $4 \times 55.8 = 223.2$, $6 \times 16.0 = 96.0$, sum 319.2; $223.2 \div 319.2 = 0.6992$; $319.2 \div 223.2 = 1.4301$.
- Slider: total $= 1 + 0.430 \times$ part: 1.11, 1.22, 1.32, 1.43 kg.

## Visuals needed

- Gate from `rect`s with rust-patch `rect`s; a painted (teal) copy with one patch.
- Atoms as `circle` + `text`; mass bars as `rect`s; `table` of protection methods.
