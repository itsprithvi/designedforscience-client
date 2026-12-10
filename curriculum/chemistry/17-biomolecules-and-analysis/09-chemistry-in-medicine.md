---
id: chemistry-in-medicine
module: 17-biomolecules-and-analysis
title: 'Drugs: from willow bark to aspirin'
summary: People chewed willow bark for pain for thousands of years. Chemists found the molecule that works, changed one group to make it gentler, and gave the world aspirin.
level: advanced
minutes: 10
requires: [esters, synthesis-routes]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Drugs: from willow bark to aspirin

## Why this matters

Aspirin is one of the most used medicines in the world, and its story is the story of most medicines: a natural remedy, the molecule inside it, one clever change of a functional group, then careful making and testing. This lesson follows salicylic acid to aspirin, works out how much aspirin a reaction can give, checks its purity, and shows how aspirin and a few other medicines act on the body.

## Goals

1. Compare the structures of salicylic acid and aspirin (ticks at step 2)
2. Write and balance the equation for making aspirin (ticks at step 3)
3. Calculate the theoretical and percentage yield (ticks at step 5)
4. Test aspirin for purity (ticks at step 6)
5. Explain how aspirin and other medicines work (ticks at step 8)

## Misconceptions this lesson fixes

- **The same mass of starting material gives the same mass of product** → go through moles: 138 g of salicylic acid gives 180 g of aspirin (step 4).
- **A yield below 100 % means mass was destroyed** → atoms are conserved; product is lost in the liquid and on glassware, and some reactant doesn't react (step 5).
- **Natural remedies are safe and lab-made drugs are harmful** → willow bark and aspirin act through the same salicylate; the dose decides (step 7).
- **Antibiotics cure colds** → they act on bacteria, not viruses (step 8).

## Metrics (HUD)

| key    | label             | meaning                                       |
| ------ | ----------------- | --------------------------------------------- |
| mr     | Mr                | relative molecular mass of the molecule shown |
| theory | Theoretical yield | most aspirin the reaction could make          |
| actual | Actual yield      | aspirin actually collected                    |
| pct    | Percentage yield  | actual ÷ theoretical × 100                    |

Checks (python3, C 12.0, H 1.0, O 16.0, Mg 24.3, Cl 35.5): salicylic acid $\ce{C7H6O3}$ = 84 + 6 + 48 = 138; aspirin $\ce{C9H8O4}$ = 108 + 8 + 64 = 180; ethanoic anhydride $\ce{C4H6O3}$ = 48 + 6 + 48 = 102; ethanoic acid $\ce{C2H4O2}$ = 60. Equation $\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$: C 7 + 4 = 9 + 2 = 11, H 6 + 6 = 8 + 4 = 12, O 3 + 3 = 4 + 2 = 6 ✓; 138 + 102 = 180 + 60 = 240 ✓. 180 − 138 = 42 = 43 ($\ce{CH3CO}$) − 1 (H) ✓. Yield: 13.8 ÷ 138 = 0.100 mol → 0.100 × 180 = 18.0 g; 13.5 ÷ 18.0 × 100 = 75 % ✓. Wrong-answer hint: 13.8 × 138 ÷ 180 = 10.58. Antacid $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$: Mg 1, O 2, H 2 + 2 = 4, Cl 2 ✓. Melting points: aspirin 136 °C, salicylic acid 159 °C. IR: aspirin ester C=O ≈ 1750, acid C=O ≈ 1690 cm⁻¹. Practice 3: 2.76 ÷ 138 = 0.0200 mol × 180 = 3.60 g; practice 4: 2.70 ÷ 3.60 = 75.0 %; practice 5: 10⁶ × 0.300 g = 300 kg aspirin = 1667 mol → 1667 × 138 = 230 kg at 100 %; ÷ 0.80 = 287.5 kg ≈ 288 kg.

## Storyboard

### Step 1 · Willow bark · problem

**Title:** How did bark become a pill?

**Scene:** Left: a long green willow leaf (`polygon`, tone `result`) with a midrib (`segment`), labelled "willow bark and leaves". Middle: an arrow (`segment`) labelled "1897". Right: a round tablet (`circle`, grey, with a score line), labelled "aspirin tablet". Below: `panel` "13.8 g of salicylic acid", "→ ? g of aspirin" (highlighted).

**Body:**

For thousands of years people chewed willow bark or drank willow tea to ease pain and fever; it appears in Egyptian medical writing from about 1500 BCE. In the body, its active substance becomes <b>salicylic acid</b>.

Salicylic acid works, but it is harsh on the mouth and stomach. In 1897 chemists changed one small group on the molecule and made <b>aspirin</b>, one of the most used medicines in the world. <b>What did they change, and how much aspirin does 13.8 g of salicylic acid make?</b>

**Callout (concept):** A drug is a substance that changes how the body works. Medicines are drugs used to prevent or treat illness, in a measured dose.

**Changes:** `+ a willow leaf` · `+ an aspirin tablet` · `+ question`

**Metrics:** mr = ? · theory = ? · actual = ? · pct = ?

### Step 2 · One group changes · explore

**Title:** Turn the –OH into an ester

**Scene:** The leaf and tablet go. Left: skeletal formula (`molecule`, skeletal) of salicylic acid: a benzene ring with –COOH (top right) and –OH (lower right), the ring O ringed in orange; name underneath. For aspirin, the ester carbon, its =O and its $\ce{CH3}$ fade in on that O (same atoms, so it tweens). Right: `panel` titled with the name: formula, the $M_r$ sum, "acid –COOH", and "phenol –OH on the ring" or "ester $\ce{-OCOCH3}$ (was –OH)" (highlighted).

**Body:**

Salicylic acid has two groups on a benzene ring: a carboxylic acid, –COOH, and an –OH joined straight to the ring, called a <b>phenol</b> group.

Aspirin is the same molecule with that –OH turned into an <b>ester</b>, $\ce{-OCOCH3}$. Switch between them: one group changes, and $M_r$ goes from 138 to 180.

**Callout (insight):** The extra 42 comes from swapping the H of the –OH for a $\ce{CH3CO}$ group: $43 - 1 = 42$, and $138 + 42 = 180$.

**Changes:** `− leaf and tablet` · `+ skeletal formula with the changing O ringed` · `~ salicylic acid or aspirin (toggle)` · `+ formula panel`

**Metrics:** mr = 138 · theory = ? · actual = ? · pct = ? (live: aspirin 180)

**Interaction:** `toggle` "Molecule": salicylic acid (start; "$\ce{C7H6O3}$", "$7(12) + 6(1) + 3(16) = 138$") / aspirin ("$\ce{C9H8O4}$", "$9(12) + 8(1) + 4(16) = 180$"). The ester group fades in or out, and the panel and mr change.

### Step 3 · Making aspirin · derive

**Title:** An ester from a phenol

**Scene:** Top: `text` $\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$. Left: aspirin (same id). Right: `panel` "C: $7 + 4 = 9 + 2$", "H: $6 + 6 = 8 + 4$", "O: $3 + 3 = 4 + 2$", "mass: $138 + 102 = 180 + 60$", "$= 240$ g on each side" (highlighted).

**Body:**

Phenols react only slowly with carboxylic acids, so chemists use the more reactive <b>ethanoic anhydride</b>, $\ce{(CH3CO)2O}$. It hands one $\ce{CH3CO}$ group to the –OH and leaves ethanoic acid behind.

Check the equation: 11 C, 12 H and 6 O on each side, and <b>240 g on each side</b> for one mole of each substance. One mole of salicylic acid, 138 g, gives one mole of aspirin, 180 g.

**Callout (tip):** In a school lab this is done with a few grams, warmed in a water bath with a drop of acid catalyst, in a fume cupboard and with goggles: ethanoic anhydride irritates the eyes and lungs. The product is never tasted.

**Changes:** `~ salicylic acid becomes aspirin` · `+ the equation` · `+ balance check`

**Metrics:** mr = 180 · theory = ? · actual = ? · pct = ?

### Step 4 · How much aspirin? · technique

**Title:** How much aspirin from 13.8 g?

**Scene:** The equation and check go; aspirin stays. Right: `panel` "13.8 g of salicylic acid", "moles: $13.8 \div 138 = 0.100$ mol", "1 mol gives 1 mol of aspirin", "mass: $0.100 \times 180 =$ ?" (highlighted). After the answer the last line ends "$= 18.0$ g".

**Body:**

You start with 13.8 g of salicylic acid ($M_r$ 138) and plenty of ethanoic anhydride. One mole gives one mole of aspirin ($M_r$ 180). What mass of aspirin can you make?

After the reveal:

<b>18.0 g.</b> 13.8 g is $13.8 \div 138 = 0.100$ mol of salicylic acid, so it makes 0.100 mol of aspirin: $0.100 \times 180 = 18.0$ g.

This is the <b>theoretical yield</b>: the most you could make if every molecule reacted and nothing was lost.

**Callout (tip):** Go through moles: mass → moles of salicylic acid → moles of aspirin (1 : 1 from the equation) → mass of aspirin.

**Changes:** `− equation and balance check` · `+ working panel` · `~ (after you answer) the mass fills in`

**Metrics:** mr = 180 · theory = ? · actual = ? · pct = ? (after the answer: theory = 18.0 g)

**Interaction:** `input`: "Mass of aspirin: … g" Answer 18, tolerance 0.1. Hint for 13.8: "Masses don't stay the same: aspirin molecules are heavier. Go through moles." Hint for 10.6: "That is 13.8 × 138 ÷ 180: the ratio is upside down. Aspirin is heavier, so you get more." Hint for 0.1: "That is the number of moles. Multiply by 180 g/mol." Other: "Find the moles (13.8 ÷ 138), then multiply by 180."

### Step 5 · Where did it go? · predict

**Title:** You get 13.5 g. Where did the rest go?

**Scene:** Left: a beaker (`glass`) with white crystals (`solid`), labelled "13.5 g of crystals", and a "?" above. Right: `panel` "theoretical yield: 18.0 g", "actual yield: 13.5 g". After the reveal the "?" goes and the panel adds "% yield $= \dfrac{13.5}{18.0} \times 100 = 75\,\%$" (highlighted).

**Body:**

A student does the reaction, filters off the crystals and dries them. They weigh 13.5 g, not 18.0 g. Why is the yield less than the theoretical yield?

After the reveal:

<b>Losses, not lost atoms.</b> Some salicylic acid is left unreacted, some aspirin stays dissolved in the liquid when the crystals are filtered, and a little sticks to the glassware.

Percentage yield $= 13.5 \div 18.0 \times 100 =$ <b>75 %</b>, a typical school result.

**Callout (concept):** Recrystallising (dissolving in a little hot solvent, cooling and filtering again) loses some more aspirin, but leaves most impurities behind in the liquid.

**Changes:** `− working panel` · `+ a beaker of crystals` · `+ yield panel` · `~ (after you answer) the percentage yield`

**Metrics:** mr = 180 · theory = 18.0 g · actual = 13.5 g · pct = ? (after the answer: pct = 75 %)

**Interaction:** `predict`: "The yield is only 13.5 g because…" Choices: (a) some mass is destroyed in the reaction (b) some reactant didn't react, and some product was lost in the liquid and on the glassware ✔ (c) the acid catalyst used up some of the aspirin (d) the aspirin evaporated as it dried. Hint for (a): "Mass is never destroyed in a chemical reaction: every atom is still somewhere." Hint for (c): "A catalyst is not used up, and it doesn't eat the product." Hint for (d): "Aspirin is a solid that melts at 136 °C. It doesn't evaporate at room temperature."

### Step 6 · Is it pure? · explore

**Title:** Testing for leftover salicylic acid

**Scene:** Left: a test tube (`glass` tube) of the sample with iron(III) chloride solution, labelled "with iron(III) chloride": deep purple, pale purple or yellow. Right: `panel` titled with the sample's name: "colour: …" (highlighted), "melts at: …", "phenol –OH left: …".

**Body:**

Iron(III) chloride solution turns <b>purple</b> with a phenol –OH. Salicylic acid has one; aspirin doesn't. Switch between the samples: the deeper the purple, the more salicylic acid is left.

A pure solid also melts sharply at its own temperature: aspirin at 136 °C. Impurities make it melt lower, and over a range of temperatures.

**Callout (tip):** Infrared tells the same story. Salicylic acid shows a phenol O–H band; aspirin gains a second C=O dip, the ester's, near 1750 cm⁻¹, beside the acid's near 1690 cm⁻¹.

**Changes:** `− beaker and yield panel` · `+ test tube with iron(III) chloride` · `~ switch the sample (toggle)` · `+ results panel`

**Metrics:** mr = 180 · theory = 18.0 g · actual = 13.5 g · pct = 75 %

**Interaction:** `toggle` "Sample": salicylic acid (start; deep purple, 159 °C, yes) / crude aspirin (pale purple, about 128–133 °C, a little) / pure aspirin (stays yellow, 136 °C sharply, no). The liquid colour and panel change.

### Step 7 · How it works · insight

**Title:** Aspirin blocks an enzyme

**Scene:** Left: the COX enzyme as a rounded teal blob (`polygon`) with a notch (the active site) at the top, plugged by an orange block (`rect`) labelled "$\ce{CH3CO}$ from aspirin"; inside, "active site blocked" and "COX enzyme". Right: `panel` "COX makes prostaglandins", "prostaglandins → pain, fever", "aspirin: $\ce{CH3CO}$ onto COX", "blocked COX: less pain" (highlighted).

**Body:**

Injured cells make <b>prostaglandins</b>, messenger molecules that cause pain, swelling and fever. An enzyme called COX builds them.

Aspirin passes its $\ce{CH3CO}$ group onto COX, right in the active site: the same kind of transfer that made aspirin. The blocked enzyme can't make prostaglandins, so the pain eases.

**Callout (warn):** "Natural" does not mean safe, and "made in a lab" does not mean harmful: willow bark and aspirin both act through salicylate. The dose is what matters. Aspirin is not given to children under 16 unless a doctor says so; take medicines only as directed.

**Changes:** `− test tube and results` · `+ the COX enzyme with its active site blocked` · `+ panel`

**Metrics:** mr = 180 · theory = 18.0 g · actual = 13.5 g · pct = 75 %

### Step 8 · Other medicines · insight

**Title:** Different medicines, different chemistry

**Scene:** `table` (x 30–770, y 70–290), columns "family", "example", "what it does": analgesic | aspirin, paracetamol | eases pain; antacid | $\ce{Mg(OH)2}$ | neutralises stomach acid; antibiotic | penicillin | stops bacteria building walls; antiseptic | iodine, chloroxylenol | kills germs on skin. Below: `text` $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$.

**Body:**

Every medicine is a chemical chosen to do one job. <b>Antacids</b> are bases that neutralise extra stomach acid. <b>Antibiotics</b> such as penicillin, first found in a mould in 1928, stop bacteria building their cell walls.

Most new drugs follow aspirin's path: find a natural molecule that works, change its groups to make it safer or stronger, then test it for years before it is approved.

**Callout (insight):** Antibiotics kill bacteria, not viruses, so they don't cure a cold or flu. Taking them when they aren't needed helps bacteria become resistant.

**Changes:** `− enzyme` · `+ table of medicine families` · `+ antacid equation`

**Metrics:** mr = 180 · theory = 18.0 g · actual = 13.5 g · pct = 75 %

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: aspirin (same id), named. Right: `panel` "Rules": "Willow → salicylic acid → aspirin", "Phenol –OH + anhydride → ester", "138 g → 180 g: same moles", "% yield = actual ÷ theory × 100", "Aspirin blocks the COX enzyme".

**Body:**

<ul class="takeaways"><li>Willow bark's active substance becomes <b>salicylic acid</b>; turning its phenol –OH into an <b>ester</b> gives aspirin.</li><li>$\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$: 138 g of salicylic acid gives at most 180 g of aspirin.</li><li>Theoretical yield comes from moles; <b>percentage yield</b> = actual ÷ theoretical × 100 (13.5 ÷ 18.0 = 75 %).</li><li>Purity: no purple with iron(III) chloride, and a sharp melting point of 136 °C.</li><li>Aspirin blocks the COX enzyme; other medicines neutralise acid, kill bacteria or ease pain in other ways.</li></ul>

**Callout (next):** Next: modern chemistry, starting with the Schrödinger atom and orbitals as waves.

**Changes:** `− table and equation` · `+ aspirin` · `+ recap card`

**Metrics:** mr = 180 · theory = 18.0 g · actual = 13.5 g · pct = 75 %

## Recap

- Salicylic acid ($\ce{C7H6O3}$, 138) + ethanoic anhydride → aspirin ($\ce{C9H8O4}$, 180) + ethanoic acid.
- The phenol –OH becomes an ester, $\ce{-OCOCH3}$; the acid group stays.
- Theoretical yield via moles (1 : 1); percentage yield = actual ÷ theoretical × 100.
- Purity: iron(III) chloride stays yellow (no phenol); sharp melting point at 136 °C.
- Aspirin blocks COX, so fewer prostaglandins; antacids neutralise acid; antibiotics act on bacteria only.

## Practice

1. Find the $M_r$ of aspirin, $\ce{C9H8O4}$. — **Answer:** 180 — _Why:_ $9(12.0) + 8(1.0) + 4(16.0) = 108 + 8 + 64 = 180$.
2. Which group of salicylic acid reacts with ethanoic anhydride? — **Answer:** the phenol –OH — _Why:_ it becomes the ester $\ce{-OCOCH3}$; the –COOH is unchanged.
3. What mass of aspirin can 2.76 g of salicylic acid make? — **Answer:** 3.60 g — _Why:_ $2.76 \div 138 = 0.0200$ mol; $0.0200 \times 180 = 3.60$ g.
4. The student in question 3 collects 2.70 g. What is the percentage yield? — **Answer:** 75.0 % — _Why:_ $2.70 \div 3.60 \times 100 = 75.0$.
5. A factory makes one million 300 mg aspirin tablets with an 80 % yield. What mass of salicylic acid does it need? — **Answer:** about 288 kg — _Why:_ 300 kg of aspirin = 300 000 ÷ 180 = 1667 mol; at 100 % that needs 1667 × 138 = 230 kg; at 80 %, 230 ÷ 0.80 ≈ 288 kg.

## Visuals needed

- Salicylic acid / aspirin (built in the lesson): one skeletal `molecule` with 13 atoms; for salicylic acid the ester carbon, =O and $\ce{CH3}$ have `atomAlpha` 0 and bond order 0, so the toggle fades the ester in; `atomTones` rings the changing O.
- Willow leaf (`polygon`), tablet (`circle`), COX enzyme (`polygon` blob with a notch) and its blocking $\ce{CH3CO}$ (`rect`), built in the lesson.
- `glass` beaker with crystals and test tube with coloured liquid; `table`, `panel`, `text`.

## Next up

`schrodinger-atom`: the next module starts modern chemistry, describing electrons in atoms as waves.
