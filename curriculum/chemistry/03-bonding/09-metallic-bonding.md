---
id: metallic-bonding
module: 03-bonding
title: 'Metallic bonding: a sea of electrons'
summary: Silver can be beaten into varak thinner than paper, while a salt crystal shatters. One picture, ions in a sea of electrons, explains why metals bend, shine and conduct.
level: beginner
minutes: 8
requires: [why-atoms-bond, metals-and-non-metals]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Metallic bonding: a sea of electrons

## Why this matters

The metals and non-metals lesson listed what metals do: they shine, conduct electricity and heat, and can be hammered flat, like the silver varak on sweets. This lesson shows why. Metal atoms let go of their outer electrons, and the positive ions that are left sit in a shared sea of moving electrons. That one picture explains conducting, bending and why some metals melt far higher than others.

## Goals

1. Describe a metal as positive ions in a sea of delocalised electrons (ticks at step 2)
2. Explain the metallic bond as the pull between the ions and the electrons (ticks at step 3)
3. Explain why metals conduct electricity and heat (ticks at step 4)
4. Explain why metals bend and can be hammered into shape (ticks at step 5)
5. Explain why more outer electrons make a stronger metallic bond (ticks at step 6)

## Misconceptions this lesson fixes

- **A metal with free electrons is negatively charged** → there is one free electron for every + charge on the ions, so the overall charge is 0 (step 2).
- **Metal atoms are held by covalent or ionic bonds** → there are no shared pairs and no negative ions; the ions are held by the sea of electrons (step 3).
- **In a current, the metal's atoms move along the wire** → only the free electrons drift; the ions stay in place (step 4).
- **Metals bend because their bonds are weak** → the layers slide while the sea keeps holding every ion; iron still needs 1538 °C to melt (step 5).

## Metrics (HUD)

| key   | label                   | meaning                                         |
| ----- | ----------------------- | ----------------------------------------------- |
| ion   | Ion charge              | charge on each metal ion after it lets go       |
| free  | Free electrons per atom | electrons each atom gives to the sea            |
| total | Overall charge          | + charges on the ions plus − charges in the sea |
| mp    | Melting point           | melting point of the metal                      |

Checked values (python3): sodium 2, 8, 1 → Na⁺ 2, 8 with 1 free electron; grid of 4 × 6 = 24 ions: +24 and 24 electrons (−24), overall 0. Magnesium 2, 8, 2 → Mg²⁺ and 2 electrons; aluminium 2, 8, 3 → Al³⁺ and 3 electrons. Melting / boiling points (°C): Na 98 / 883, Mg 650 / 1090, Al 660 / 2519 (boiling rises steadily: 883 < 1090 < 2519). Mercury melts −39 °C, iron 1538 °C, tungsten 3422 °C. Chart: 400 units for 3422 °C (0.117 per °C): Fe bar 180, Na 11, Hg 5 to the left of zero. Practice: K 2, 8, 8, 1 → K⁺ and 1 free electron; 1000 Mg ions → 2 × 1000 = 2000 electrons, +2000 − 2000 = 0.

## Storyboard

### Step 1 · Bend or shatter · problem

**Title:** Why does silver flatten when salt shatters?

**Scene:** Left: a silver bar (`rect`, tone `muted`) → arrow → a long thin foil (`rect`); "silver: beaten into varak" / "bends and flattens". Right: a salt cube (`rect`, tone `blue`) → arrow → three broken pieces (`polygon`s); "salt crystal: shatters" / "breaks into pieces". `text` (400, 370) "What holds a metal together, and why does it bend?" (tone `unknown`).

**Body:**

Sweet-makers beat silver into <b>varak</b>, a foil far thinner than paper, without it breaking. Hit a salt crystal with a hammer and it <b>shatters</b> into pieces.

Both are giant structures of tightly packed particles. Why does one squash flat and the other break? And why does silver conduct electricity when solid salt does not?

**Callout (concept):** The ionic lattices lesson showed why salt shatters: a push lines up ions of the same charge, and they push apart.

**Changes:** `+ silver beaten into foil` · `+ a salt crystal shattering` · `+ the question`

**Metrics:** ion = ? · free = ? · total = ? · mp = ?

### Step 2 · A sea of electrons · explore

**Title:** Metal atoms let go of their outer electrons

**Scene:** The silver and salt go. A grid of 4 × 6 sodium atoms, 72 apart, from (100, 120): each a `counter` core (r 17, tone `accent`, "Na") with a faint shell ring (`circle` r 30) and one accent cross (two short `segment`s) on the ring. Right (x 650): "separate atoms", "1 outer electron each", "sodium atoms, Na", "electron on shell, ×". A `toggle` switches to **In a metal**: the rings fade, the cores show "+", each cross slides into the gap above-right of its ion, a pale blue "sea" (`rect`) appears behind, and the text reads "in a metal", "outer electrons let go", "positive ions, +", "sea of electrons, ×".

**Body:**

Switch from separate atoms to a piece of metal. Sodium has <b>1 outer electron</b>, held loosely. Packed together in a metal, every atom lets its outer electron go.

What is left is a grid of <b>positive ions</b> sitting in a <b>sea of electrons</b> that drift between them. These electrons belong to no single atom; they are called <b>delocalised</b> electrons.

**Callout (warn):** A metal is not charged. There is one free electron for every + charge on the ions: here 24 + charges and 24 electrons, so the overall charge is 0.

**Changes:** `− the silver and salt` · `+ a grid of 24 sodium atoms` · `+ switch: separate atoms or a metal`

**Metrics:** ion = 0 (atoms) · free = 0 · total = 0 · mp = ? (live: in a metal → ion = +1 · free = 1 · total = 0)

**Interaction:** `toggle`: "Separate atoms" (start) / "In a metal". The rings fade, the electrons move into the sea, the cores become "+".

### Step 3 · What holds it? · predict

**Title:** What holds the ions together?

**Scene:** The metal (ions in the sea) stays. Right: "What holds" / "it together?" (tone `unknown`). After the reveal: four green arrows (`segment`s) from one ion to the four electrons around it; the text becomes "every ion pulls" / "on the electrons" (tone `result`) and "metallic bond".

**Body:**

The metal is a grid of positive ions in a sea of electrons. Positive ions push each other away. So what holds the metal together?

After the reveal:

Every positive ion pulls on the negative electrons around it, and every electron is pulled by all the ions near it. This <b>pull between the positive ions and the sea of electrons</b> is the <b>metallic bond</b>.

It acts in every direction through the whole lump, so a metal is a giant structure too.

**Changes:** `~ the metal stays` · `+ the question` · `+ (after you answer) pulls from one ion to the electrons around it`

**Metrics:** ion = +1 · free = 1 · total = 0 · mp = ?

**Interaction:** `predict`: "A metal is held together by…" Choices: (a) "covalent bonds: neighbouring atoms share pairs" — hint: "Shared pairs stay between two atoms. Here the electrons have left their atoms and move through the whole metal." (b) "ionic bonds between positive and negative sodium ions" — hint: "All the ions are the same, $\ce{Na+}$. There are no negative ions, only free electrons." (c) "the pull between the positive ions and the sea of electrons" ✔ (d) "nothing: the ions stay where they are put" — hint: "Positive ions push each other apart. Without something negative pulling them in, the metal would fly apart."

### Step 4 · Conducting · explore

**Title:** Why metals conduct

**Scene:** The arrows go. The metal grid. A `toggle` connects a battery: wires (`polygon`, open) from the left and right ends of the metal down to a battery symbol (two `segment`s) at the bottom, "−" on the left and "+" on the right; every electron shifts 14 to the right; a blue arrow "electrons flow" above the metal. Right (x 660): "no battery" / "electrons wander" / "no overall flow", or "battery connected" / "electrons drift to +" / "ions stay in place".

**Body:**

Connect a battery. The free electrons are pulled towards the + end, and new electrons flow in from the − end. A flow of charge is an <b>electric current</b>. The ions stay where they are.

The same moving electrons carry <b>heat</b> quickly from the hot end of a metal to the cold end. That is why pans are metal and why a steel spoon in hot tea soon feels hot.

**Callout (tip):** Copper wires and copper-bottomed pans use the same property: copper's free electrons carry both current and heat well.

**Changes:** `− the pulls` · `+ switch: connect a battery`

**Metrics:** ion = +1 · free = 1 · total = 0 · mp = ?

**Interaction:** `toggle`: "No battery" (start) / "Battery on". The circuit appears, the electrons drift right, the text changes.

### Step 5 · Hammering · explore

**Title:** Why metals bend instead of breaking

**Scene:** The battery goes. A push arrow at the left of the top rows, "push". A slider slides the top two rows of ions, with their electrons and their half of the sea, up to one spacing (72) to the right. Right (x 650, y 300–380): "push the top layers" / "ions in a sea", then "layers slid" / "ions still in a sea" / "bends, does not break" (tone `result`).

**Body:**

Drag the slider to hammer the metal. The top layers of ions slide over the bottom ones. The sea of electrons <b>moves with them</b>, so every ion is still surrounded by electrons and still held.

No ions of the same charge are pushed face to face, as in salt. So a metal can be hammered into sheets (<b>malleable</b>) and pulled into wires (<b>ductile</b>).

**Callout (insight):** Bending is not breaking. Metallic bonds are strong; they re-form as the layers move. Iron needs 1538 °C to melt.

**Changes:** `− the battery` · `+ a hammer push` · `+ slider to slide the top layers`

**Metrics:** ion = +1 · free = 1 · total = 0 · mp = ?

**Interaction:** `slider`: push, 0–1 in quarters (starts at 0). The top two rows and their electrons slide right; the text changes once they move.

### Step 6 · Stronger metals · derive

**Title:** More electrons in the sea, a stronger bond

**Scene:** The grid goes. A `table` (x 80, y 80; columns 150, 170, 100, 105, 115; row height 50; last column highlighted): "Metal | Electrons given | Ion | Melts | Boils"; "sodium | 1 | $\ce{Na+}$ | 98 °C | 883 °C"; "magnesium | 2 | $\ce{Mg^2+}$ | 650 °C | 1090 °C"; "aluminium | 3 | $\ce{Al^3+}$ | 660 °C | 2519 °C". `text` (400, 340) "more electrons in the sea → stronger metallic bond" (tone `result`) and (400, 380) "aluminium is also called aluminum".

**Body:**

Sodium gives 1 electron per atom to the sea and becomes $\ce{Na+}$. Magnesium gives 2 and becomes $\ce{Mg^2+}$; aluminium gives 3 and becomes $\ce{Al^3+}$.

More charge on each ion and more electrons in the sea mean <b>a stronger pull</b>, so more energy is needed to pull the ions apart. Boiling, which separates the ions completely, shows it best.

**Callout (concept):** Melting only loosens the grid; the ions still touch the sea. That is why boiling points show the pattern better than melting points.

**Changes:** `− the metal grid` · `+ table: three metals of period 3`

**Metrics:** ion = +1, +2, +3 · free = 1, 2, 3 · total = 0 · mp = 98, 650, 660 °C

### Step 7 · A range of metals · insight

**Title:** From liquid mercury to tungsten

**Scene:** The table goes. A horizontal bar chart (`rect`s from a zero line at x 250, 400 units for 3422 °C): "mercury, Hg" −39 °C (a short bar to the left), "sodium, Na" 98 °C, "iron, Fe" 1538 °C, "tungsten, W" 3422 °C (accent), values at the bar ends. `text` (400, 385) "all have a sea of electrons; the pull differs" (tone `result`).

**Body:**

All metals have the same kind of bond, but its strength varies a lot. Mercury is a liquid at room temperature; it melts at −39 °C. Tungsten melts at 3422 °C, so it was used for the glowing wire in old light bulbs.

Most metals, like iron, have high melting points: their metallic bonds are strong.

**Callout (tip):** Metals are shiny because their free electrons bounce light straight back. Polished silver and steel act as mirrors.

**Changes:** `− the table` · `+ melting points of four metals`

**Metrics:** ion = positive · free = 1 or more · total = 0 · mp = −39 to 3422 °C

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chart goes. The metal grid (ions in the sea). Right (x 670): "positive ions", "sea of electrons" (blue), "conducts", "bends, does not shatter" (tone `result`).

**Body:**

- In a metal, atoms let go of their outer electrons: <b>positive ions</b> in a <b>sea of delocalised electrons</b>.
- The <b>metallic bond</b> is the pull between the ions and the sea; the metal has no overall charge.
- Free electrons carry current and heat, so metals conduct.
- Layers of ions slide while the sea holds them, so metals are malleable and ductile.
- More electrons in the sea and higher ion charges give stronger metallic bonds.

**Callout (next):** Next: put ionic, simple molecular, giant covalent and metallic side by side, and identify any substance from its properties.

**Changes:** `− the chart` · `+ the metal grid` · `+ the rules`

**Metrics:** ion = positive · free = delocalised · total = 0 · mp = mostly high

## Recap

- Metallic bonding: positive metal ions held by the pull of a sea of delocalised electrons.
- A metal has no overall charge: free electrons balance the ions' charges.
- Moving electrons make metals conduct electricity and heat.
- Layers slide without breaking the bond, so metals are malleable and ductile.
- More outer electrons per atom give a stronger metallic bond and higher boiling point.

## Practice

1. How many electrons does each potassium atom (2, 8, 8, 1) give to the sea, and what is the charge on its ion? — **Answer:** 1 electron; $\ce{K+}$ — _Why:_ potassium has 1 outer electron, which it lets go.
2. Why does solid copper conduct electricity but solid salt does not? — **Answer:** copper has free electrons that can move; salt's ions are locked in place — _Why:_ a current needs charged particles that can move through the solid.
3. A piece of magnesium contains 1000 ions. How many electrons are in its sea, and what is its overall charge? — **Answer:** 2000 electrons; 0 — _Why:_ each Mg gives 2 electrons and becomes $\ce{Mg^2+}$: +2000 and −2000 cancel.
4. Explain why gold can be drawn into a thin wire. — **Answer:** layers of gold ions slide over each other while the sea of electrons keeps holding them — _Why:_ no ions of the same charge are forced face to face, so the bond re-forms instead of breaking.
5. Sodium boils at 883 °C and aluminium at 2519 °C. Use the sea-of-electrons picture to explain the difference. — **Answer:** aluminium gives 3 electrons per atom and forms $\ce{Al^3+}$, so the pull between ions and sea is much stronger — _Why:_ more charge on each ion and more electrons in the sea need more energy to separate.

## Visuals needed

- `counter`: metal cores (accent) with "Na" or "+"; `circle`: faint shell rings that fade (`alpha`); electrons as accent crosses built from two `segment`s each (ids `e0a`/`e0b`…), sliding from the ring into the sea.
- `rect`: the sea in two halves so the top half can slide with its ions; bars of the melting-point chart; silver bar, foil and salt cube.
- `polygon` (open): circuit wires; `segment`: battery, pull arrows, push arrow, flow arrow. `table`: three metals.

## Next up

`structure-and-properties`: use melting points and conductivity to tell ionic, simple molecular, giant covalent and metallic substances apart.
