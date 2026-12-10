---
id: polymers
module: 16-organic-reactions
title: 'Polymers: addition and condensation'
summary: A carry bag is made from nothing but ethene, a gas. Polyester shirts and nylon ropes are made a different way. Two ways of joining small molecules into giant chains.
level: advanced
minutes: 9
requires: [alkenes-and-addition, esters, amines-and-amides]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Polymers: addition and condensation

## Why this matters

Carry bags, buckets, water pipes, non-stick pans, polyester clothes, nylon ropes and drink bottles are all polymers: giant molecules made by joining thousands of small ones. There are only two ways to join them, and knowing which one was used tells you what the plastic is made from, what it can be used for, and why some plastics last for centuries while others can be broken down again.

## Goals

1. Show how ethene molecules join by opening their C=C bonds (ticks at step 2)
2. Draw the repeat unit of an addition polymer from its monomer (ticks at step 3)
3. Explain why condensation polymers need a reactive group at each end of the monomer (ticks at step 4)
4. Draw the ester link in a polyester and the amide link in a polyamide, and the water lost (ticks at step 6)
5. Explain why addition polymers last and condensation polymers can be hydrolysed (ticks at step 7)

## Misconceptions this lesson fixes

- **Poly(ethene) still has C=C bonds, because it is made of ethene** → every C=C opens to make the chain; the polymer has only single bonds (step 2).
- **Every polymer is made from molecules with a C=C** → polyesters and polyamides are made from monomers with a reactive group at each end, and they lose water (step 4).
- **All plastics break down in the end** → addition polymers have only C–C and C–H bonds, which water and microbes can hardly attack (step 7).

## Metrics (HUD)

| key  | label          | meaning                                   |
| ---- | -------------- | ----------------------------------------- |
| type | Polymer type   | addition or condensation                  |
| unit | Repeat unit Mr | relative formula mass of one repeat unit  |
| lost | Lost per link  | the small molecule given off at each link |

Checks (python3, kit masses C 12.0, H 1.0, N 14.0, O 16.0, F 19.0, Cl 35.5): ethene boils at −104 °C. Repeat units have the same atoms as their monomers: $\ce{C2H4}$ 28.0, $\ce{C3H6}$ 42.0, $\ce{C2H3Cl}$ $24.0 + 3.0 + 35.5 = 62.5$, $\ce{C2F4}$ $24.0 + 76.0 = 100.0$. 10,000 units × 28.0 = 280,000. PET: $\ce{C8H6O4}$ (166.0) + $\ce{C2H6O2}$ (62.0) − $2 \times \ce{H2O}$ (36.0) = $\ce{C10H8O4}$, 192.0 ✔ ($120.0 + 8.0 + 64.0$). Nylon-6,6: $\ce{C6H10O4}$ (146.0) + $\ce{C6H16N2}$ (116.0) − 36.0 = $\ce{C12H22N2O2}$, 226.0 ✔ ($144.0 + 22.0 + 28.0 + 32.0$). Each repeat unit has two links, so 2 $\ce{H2O}$ per unit. Practice 3: $140{,}000 / 28.0 = 5000$. Practice 5: $2 \times 18.0 = 36.0$ g.

## Storyboard

### Step 1 · A gas becomes a bag · problem

**Title:** How does a gas become a carry bag?

**Scene:** Top middle: three ethene molecules side by side (`molecule`, letters with every H, one entity, centres x 270, 400, 530, y 150). Bottom left: a carry bag (`polygon`, tone `blue`, x 80–220, y 240–400). Middle (x 470): `text` "ethene: a gas, boils at −104 °C", "poly(ethene): a tough solid", "made from ethene alone" (tone `result`). Right: a big "?" (tone `unknown`, (700, 300)).

**Body:**

Ethene, $\ce{C2H4}$, is a gas: it boils at −104 °C. Yet a thin carry bag or a milk pouch is made from <b>poly(ethene)</b>, also called polythene, which is a tough solid.

Nothing else goes into it: poly(ethene) is made from ethene alone. <b>How do small gas molecules turn into a solid you can stretch?</b>

**Callout (concept):** "Poly" means "many". A polymer is one giant molecule made by joining many small molecules, called monomers.

**Changes:** `+ three ethene molecules` · `+ a carry bag` · `+ the puzzle`

**Metrics:** type = ? · unit = ? · lost = ?

### Step 2 · Opening the C=C · derive

**Title:** Addition polymerisation: the double bonds open

**Scene:** The bag and text go. The three ethenes slide together into one straight chain of six carbons (centre (400, 150), carbons 55 apart, each with an H above and below): each C=C becomes C–C and new C–C bonds join the molecules. Dashed bonds (`segment`) at both ends lead to the rest of the chain. A dashed `rect` (tone `accent`) round the middle two carbons, labelled "repeat unit". Below: the equation $n\,\ce{CH2=CH2} \rightarrow \left[\ce{-CH2-CH2-}\right]_n$ (y 290), "no atoms lost: unit Mr = 28.0" (y 340) and "a bag chain: about 10,000 units" (y 375, tone `muted`).

**Body:**

With a catalyst, or heat and high pressure, one bond of each C=C breaks. Each carbon uses the freed electron to bond to a carbon of the next molecule. Thousands of ethene molecules join into one long chain: <b>addition polymerisation</b>.

Nothing is lost, so the <b>repeat unit</b>, $\ce{-CH2-CH2-}$, has the same atoms as ethene and Mr 28.0. A typical chain in a bag has about 10,000 units, Mr about 280,000. Long chains tangle and attract each other all along their length, so the polymer is a solid.

**Callout (warn):** Poly(ethene) has no C=C bonds left, even though its name says "ethene". Every double bond opened to make the chain, so it behaves like a very long alkane.

**Changes:** `− the bag and text` · `~ the ethenes join into a chain` · `+ the repeat unit` · `+ the equation`

**Metrics:** type = addition · unit = 28.0 · lost = nothing

### Step 3 · Other monomers · explore

**Title:** Change the monomer, change the plastic

**Scene:** The chain goes. Left: the monomer (letters, C=C at (170, 200), its four groups at the corners), name under it. Arrow (`segment`, x 270–360) labelled "many join". Right: the repeat unit (letters, centre (530, 200), the two carbons with their groups above and below, bonds out to brackets `polygon` "[ ]" and a small "n"), polymer name under it. Below: `panel` (x 120, y 320, w 560): "monomer …, repeat unit Mr …" and "used for: …". The toggle switches between ethene (poly(ethene), 28.0, carry bags and milk pouches), propene (poly(propene), 42.0, ropes, buckets and food boxes), chloroethene (PVC, 62.5, water pipes and cable covers) and tetrafluoroethene (PTFE, 100.0, the non-stick coating on a tawa).

**Body:**

Switch between the monomers. Each has a C=C with different groups on it. When the double bonds open, the groups stay where they were, now hanging off the chain.

To draw the repeat unit, write the two carbons with a single bond between them, keep their groups above and below, and add a bond out of each side inside brackets, with <b>n</b> for the number of units. The repeat unit has the same formula and Mr as the monomer.

**Callout (tip):** PVC is poly(chloroethene) and PTFE is poly(tetrafluoroethene). The names say which monomer each was made from.

**Changes:** `− the ethene chain` · `+ a monomer you can switch` · `+ its repeat unit and uses`

**Metrics:** type = addition · unit = 42.0 · lost = nothing (live: 28.0, 42.0, 62.5, 100.0)

**Interaction:** `toggle` "Monomer": ethene · propene · chloroethene · tetrafluoroethene (start propene). Monomer, repeat unit, names, panel and metric change.

### Step 4 · Without a C=C? · predict

**Title:** What does a monomer need to make a chain by condensation?

**Scene:** The monomers go. Top: the ester reaction from the esters lesson (`text`, y 110): $\ce{CH3COOH + C2H5OH -> CH3COOC2H5 + H2O}$ and under it "one group each: it stops after one link" (tone `muted`). Below (y 230 and 290): `text` "acid part: ? —— COOH" and "alcohol part: HO —— ?" with the "?" in tone `unknown`; after the reveal they become "HOOC —— COOH" and "HO —— OH" (tone `result`) with "a group at each end: the chain keeps growing" (y 350).

**Body:**

Polyester has no C=C to open. It is made with the reaction from the esters lesson: acid + alcohol → ester + water. But ethanoic acid and ethanol join only once, and then they stop.

What must the acid and alcohol molecules have to keep joining into a long chain?

After the reveal:

<b>A reacting group at each end.</b> An acid with a –COOH at both ends and an alcohol with an –OH at both ends can join on both sides, again and again. Each new link gives off one molecule of water.

**Callout (warn):** Not every polymer comes from a C=C. Condensation polymers come from monomers with two reacting groups, and a small molecule, usually water, is lost at each link.

**Changes:** `− the monomer switch` · `+ the ester reaction` · `+ two monomers with a ? at one end` · `~ (after you answer) the missing groups`

**Metrics:** type = ? · unit = ? · lost = ? (after the reveal type = condensation, lost = H₂O)

**Interaction:** `predict`: "To make a long chain, each monomer needs…" Choices: (a) "a C=C double bond" (b) "one reacting group, like ethanol" (c) "a reacting group at each end" ✔. Hint for (a): "That is the addition way. Esters form without any C=C: think about what the acid and alcohol groups do." Hint for (b): "With one group, ethanoic acid and ethanol make ethyl ethanoate and stop. Nothing is left to join the next molecule."

### Step 5 · Polyester · derive

**Title:** Condensation polymerisation: ester links

**Scene:** The ester reaction goes. Top (y 90): $\ce{HOOC-C6H4-COOH}$ (x 230) "+" $\ce{HO-CH2CH2-OH}$ (x 570). Middle (y 190): a chain of four `card`s alternating "C₆H₄" (tone `blue`) and "CH₂CH₂" (tone `teal`) at x 100, 300, 500, 700, with "…" at both ends, and the link $\ce{-CO-O-}$ (tone `accent`) between each pair; "+ $\ce{H2O}$" (tone `muted`) under each link (y 250). Bottom: `panel` (x 120, y 290, w 560): "link: ester –COO–, one $\ce{H2O}$ lost per link", "repeat unit $\ce{C10H8O4}$: Mr 192.0", "PET: drink bottles and polyester cloth" (highlighted).

**Body:**

Benzene-1,4-dicarboxylic acid has a –COOH at each end; ethane-1,2-diol has an –OH at each end. Every –COOH joins an –OH to make an <b>ester link</b>, and a water molecule leaves each time.

The chain grows from both ends until it is thousands of units long: <b>condensation polymerisation</b>. One repeat unit holds one of each monomer and two links, so two $\ce{H2O}$ are lost per unit. This polyester is PET.

**Callout (insight):** A plastic drink bottle and a polyester kurta can be the same polymer, PET. Melted and pushed through tiny holes, it becomes fibres for cloth.

**Changes:** `− the ester reaction` · `+ two monomers` · `+ a chain of ester links` · `+ water lost and the PET panel`

**Metrics:** type = condensation · unit = 192.0 · lost = H₂O

### Step 6 · Ester or amide · explore

**Title:** Polyesters and polyamides

**Scene:** As step 5, switched by the toggle. "polyester": as step 5. "polyamide": monomers $\ce{HOOC-(CH2)4-COOH}$ and $\ce{H2N-(CH2)6-NH2}$; cards "(CH₂)₄" and "(CH₂)₆"; links $\ce{-CO-NH-}$; panel "link: amide –CONH–, one $\ce{H2O}$ lost per link", "repeat unit $\ce{C12H22N2O2}$: Mr 226.0", "nylon-6,6: ropes, fishing nets, clothes" (highlighted).

**Body:**

Switch to the polyamide. Hexanedioic acid has a –COOH at each end and hexane-1,6-diamine an –NH₂ at each end. Each acid group joins an amine group to make an <b>amide link</b>, as in the amines lesson, and water leaves.

This polymer is <b>nylon-6,6</b>: each monomer has six carbons. Proteins are polyamides too, made by joining amino acids, and their amide links are called peptide links.

**Callout (tip):** To find the monomers of a condensation polymer, cut each link and add back the water: H to the N or O, and OH to the C=O.

**Changes:** `~ the monomers, cards, links and panel switch between polyester and polyamide`

**Metrics:** type = condensation · unit = 192.0 · lost = H₂O (live: polyester 192.0, polyamide 226.0)

**Interaction:** `toggle` "Polymer": polyester · polyamide (start polyamide). Monomers, links, cards, panel and metric change.

### Step 7 · What happens after? · insight

**Title:** Why some plastics last for centuries

**Scene:** The chain goes. Two `panel`s side by side: "Addition polymers" (x 40, y 90, w 350): "only C–C and C–H bonds", "nothing for water or microbes to attack", "last for hundreds of years", "reuse, or melt and recycle"; "Condensation polymers" (x 410, y 90, w 350): "ester or amide links", "hydrolysis splits the links", "PET can go back to monomers", "PLA, from lactic acid, composts" (highlighted). Under each (y 330): $\ce{-CH2-CH2-CH2-CH2-}$ and "ester link + $\ce{H2O}$ → acid + alcohol".

**Body:**

A poly(ethene) chain is a giant alkane, with only C–C and C–H bonds. Water, acids and microbes can hardly attack them, so a bag thrown away can last for hundreds of years. That is why reuse and recycling matter.

Condensation polymers have ester or amide links. <b>Hydrolysis</b>, the reverse of the condensation, can split them: PET can be broken back into its monomers and made again. PLA, a polyester made from lactic acid, can be composted.

**Callout (warn):** Plastics don't all break down in the end. Addition polymers have no weak links for microbes to attack, and even PLA needs the heat of an industrial compost heap.

**Changes:** `− the chain and its panel` · `+ addition and condensation polymers compared` · `+ the bonds that matter`

**Metrics:** type = both · unit = 28.0 to 226.0 · lost = nothing or H₂O

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the poly(ethene) chain from step 2, smaller (centre (210, 150)), with "addition: nothing lost" (y 230) and "condensation: $\ce{H2O}$ lost at each link" (y 300) under it. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li><b>Addition polymers</b> form when C=C bonds open and monomers join; nothing is lost, so the repeat unit has the monomer's formula.</li><li>Draw the repeat unit: two carbons, a single bond, the groups kept, bonds out of brackets, n.</li><li>Poly(ethene), poly(propene), PVC and PTFE are addition polymers with no C=C left.</li><li><b>Condensation polymers</b> need monomers with a reacting group at each end; water is lost at each link.</li><li>Polyesters (PET) have ester links; polyamides (nylon, proteins) have amide links.</li><li>Addition polymers last for centuries; condensation polymers can be hydrolysed.</li></ul>

**Callout (next):** Next: planning a synthesis, where you chain several reactions together to make a molecule you want.

**Changes:** `− the comparison` · `+ the chain, small` · `+ recap card`

**Metrics:** type = addition or condensation · unit = monomer, or monomers − water · lost = nothing or H₂O

## Recap

- Addition polymerisation: C=C bonds open, nothing is lost; repeat unit = monomer's atoms.
- Repeat unit: two carbons, single bond, groups kept, bonds through brackets, n.
- Condensation polymerisation: two-ended monomers, a small molecule (usually water) lost per link.
- Polyester links –COO– (PET); polyamide links –CONH– (nylon-6,6, proteins).
- Addition polymers resist breakdown; condensation polymers can be hydrolysed.

## Practice

1. Draw the repeat unit of poly(propene) and give its Mr. — **Answer:** $\ce{-CH2-CH(CH3)-}$, Mr 42.0 — _Why:_ the C=C of $\ce{CH2=CHCH3}$ opens, the $\ce{CH3}$ stays on its carbon; $3 \times 12.0 + 6 \times 1.0 = 42.0$.
2. PVC has the repeat unit $\ce{-CH2-CHCl-}$. What is its monomer? — **Answer:** chloroethene, $\ce{CH2=CHCl}$ — _Why:_ put the double bond back between the two carbons of the repeat unit.
3. A poly(ethene) chain has Mr 140,000. About how many ethene units does it contain? — **Answer:** 5000 — _Why:_ each unit is $\ce{C2H4}$, Mr 28.0; $140{,}000 / 28.0 = 5000$.
4. Which type of polymerisation gives off water, and why doesn't the other? — **Answer:** condensation — _Why:_ each link joins an –OH to an H (from –OH or –NH₂), which leave as water; addition only opens C=C bonds, so no atoms leave.
5. What mass of water is given off when 1 mol of PET repeat units forms? — **Answer:** 36.0 g — _Why:_ each repeat unit has two ester links, so 2 mol of $\ce{H2O}$; $2 \times 18.0 = 36.0$ g.

## Visuals needed

- `molecule`: three ethenes as one entity whose atoms slide into a chain (bond orders 2 → 1 and 0 → 1); monomers and repeat units in letters mode with H, CH₃, Cl and F groups (invisible end atoms carry the bonds out of the brackets).
- `polygon`: the carry bag; brackets for repeat units.
- `rect`: dashed box round the repeat unit.
- `card`: blocks for the parts of a condensation chain, with the link formulas between them.
- `panel`: uses, link data, the addition/condensation comparison, recap.

## Next up

`synthesis-routes`: put the reactions of this module together to plan a route from a starting material to a target, step by step.
