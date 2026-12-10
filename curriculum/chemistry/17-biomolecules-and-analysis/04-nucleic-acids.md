---
id: nucleic-acids
module: 17-biomolecules-and-analysis
title: 'DNA: the chemistry of the double helix'
summary: A DNA sample is 30% adenine. Without measuring anything else you can say how much guanine it holds, because of how the two strands hold hands.
level: advanced
minutes: 9
requires: [hydrogen-bonding, amino-acids-and-proteins]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# DNA: the chemistry of the double helix

## Why this matters

Every cell in your body holds about 2 metres of DNA, folded into a nucleus far too small to see. It stores the recipe for every protein you make, and it copies itself each time a cell divides. A lab measures a DNA sample as 30% adenine; from that one number you can work out the other three bases. The reason is a simple piece of chemistry: hydrogen bonds between bases that fit.

## Goals

1. Describe a nucleotide: phosphate, deoxyribose sugar and one of four bases (ticks at step 2)
2. Explain how nucleotides join into a strand with a sugar–phosphate backbone (ticks at step 3)
3. Explain base pairing, A–T with 2 hydrogen bonds and G–C with 3 (ticks at step 4)
4. Use base pairing to find the percentages of all four bases (ticks at step 5)
5. Explain how the double helix is copied and why the code uses three bases per amino acid (ticks at step 8)

## Misconceptions this lesson fixes

- **Any base can pair with any other, or like pairs with like** → only A–T and G–C fit the width and the hydrogen bonds (steps 4 and 5).
- **The two strands are identical copies** → they are complementary: ATG faces TAC (steps 4 and 7).
- **The rungs are held by strong covalent bonds** → they are hydrogen bonds, weak one by one, so the strands can unzip to be copied (step 8).
- **If A is 30%, G must be 70%** → A and T are equal, so A + T = 60% and G = 20% (step 5).

## Metrics (HUD)

| key | label      | meaning                        |
| --- | ---------- | ------------------------------ |
| a   | Adenine A  | percentage of bases that are A |
| t   | Thymine T  | percentage of bases that are T |
| g   | Guanine G  | percentage of bases that are G |
| c   | Cytosine C | percentage of bases that are C |

Checks (python3): deoxyribose $\ce{C5H10O4}$ = 60 + 10 + 64 = 134 (ribose $\ce{C5H10O5}$ = 150, one O more). A = 30% → T = 30%, A + T = 60%, G + C = 40%, G = C = 20%. Hydrogen bonds per 100 base pairs: AT pairs = 2A, GC pairs = 100 − 2A, bonds = 2(2A) + 3(100 − 2A) = 300 − 2A: A = 10 → 280, 20 → 260, 30 → 240, 40 → 220. Helix: 0.34 nm per base pair, 10 base pairs per turn = 3.4 nm, about 2 nm wide. Human cell: about 6.4 × 10⁹ base pairs (two sets of 3.2 × 10⁹); 6.4 × 10⁹ × 0.34 × 10⁻⁹ m = 2.18 m, "about 2 m". Code: $4^2 = 16 < 20$, $4^3 = 64 \ge 20$. Practice: ATTGCA → TAACGT; C 22% → G 22%, A = T = (100 − 44)/2 = 28%; AGCT/TCGA = 2 + 3 + 3 + 2 = 10 bonds; 100 amino acids × 3 = 300 bases; 5000 × 0.34 nm = 1700 nm = 1.7 µm.

## Storyboard

### Step 1 · 2 metres inside · problem

**Title:** One number tells you all four

**Scene:** A stretch of DNA as a ladder (two `segment` rails, y 120 and 290, x 70–470) with 10 rungs of grey bases (`rect`s, no letters). Right: `text` lines (x 620): "about 2 m of DNA", "in every cell", "sample: A = 30%" (tone `given`), "G = ?" (tone `unknown`, big).

**Body:**

Every cell in your body holds about <b>2 metres</b> of DNA, packed into a nucleus a few thousandths of a millimetre across. DNA is the recipe for every protein you make.

DNA is built from four kinds of <b>base</b>, called A, T, G and C. A lab finds that 30% of the bases in a sample are A. <b>Without measuring again, what percentage are G?</b>

**Callout (concept):** DNA stands for deoxyribonucleic acid. It was first found in the nuclei of cells, and it is acidic because of its phosphate groups.

**Changes:** `+ a stretch of DNA, bases hidden` · `+ the question`

**Metrics:** a = 30% · t = ? · g = ? · c = ?

### Step 2 · A nucleotide · explore

**Title:** The building block: a nucleotide

**Scene:** The ladder and question go. Left: one nucleotide, large: a phosphate (`circle` r 30, tone `accent`, "P") joined to a sugar (`polygon` pentagon, tone `teal`, "sugar") joined to a base (`rect`, "base"); labels under: "phosphate", "deoxyribose $\ce{C5H10O4}$", "base". Right: the four bases as cards: A and G long (`rect` 110 × 40, "two rings"), T and C short (`rect` 70 × 40, "one ring"), named adenine, guanine, thymine, cytosine.

**Body:**

DNA is a chain of <b>nucleotides</b>. Each one has three parts: a <b>phosphate</b> group, a five-carbon sugar called <b>deoxyribose</b>, and a nitrogen-containing <b>base</b>.

There are four bases. Adenine (A) and guanine (G) are big, with two rings of atoms. Thymine (T) and cytosine (C) are small, with one ring.

**Callout (insight):** Deoxyribose is a sugar like the ones in the carbohydrates lesson: "deoxy" means one oxygen fewer than ribose, $\ce{C5H10O4}$ instead of $\ce{C5H10O5}$. RNA, DNA's working copy, uses ribose and swaps T for a base called uracil (U).

**Changes:** `− ladder and question` · `+ one nucleotide, labelled` · `+ the four bases, big and small`

**Metrics:** a = ? · t = ? · g = ? · c = ?

### Step 3 · A strand · insight

**Title:** A chain with letters sticking out

**Scene:** The nucleotide and cards go. Left: one strand standing up, 5 nucleotides (phosphate `circle`s r 16 at x 150, sugar pentagons at x 210, base `rect`s from x 245 with letters A, T, G, C, A), joined phosphate–sugar–phosphate. A small $\ce{H2O}$ tag (tone `accent`) beside each link. Right: `panel` (x 420, y 90, w 350): "nucleotides join by condensation", "phosphate of one + sugar of the next", "one water per link", "backbone: sugar–phosphate", "read the bases: A T G C A".

**Body:**

Nucleotides join by <b>condensation</b>, like sugars and amino acids: the phosphate of one links to the sugar of the next, and a water molecule leaves at every link.

The result is a strand with a <b>sugar–phosphate backbone</b> and the bases sticking out to one side, like letters on a ribbon. The order of the bases, here A T G C A, is the information.

**Callout (tip):** Starch, proteins and DNA are all made the same way: small units joined by condensation, one water per link. Digestion runs the same reactions backwards, as hydrolysis.

**Changes:** `− nucleotide and cards` · `+ a strand of 5 nucleotides` · `+ water tags` · `+ panel`

**Metrics:** a = ? · t = ? · g = ? · c = ?

### Step 4 · Find a partner · predict

**Title:** Which base pairs with which?

**Scene:** The strand and panel go. A ladder of 6 rungs (rails at y 130 and 300, x 150–650): top strand bases A, T, G, C, A, G (coloured by base, letters shown); bottom strand bases grey with "?". Labels "strand 1" and "strand 2" (x 80). After the reveal the bottom bases fill in, T, A, C, G, T, C, and short blue dashes appear between each pair: 2 for A–T, 3 for G–C.

**Body:**

In DNA, two strands lie side by side, their bases meeting in the middle like the rungs of a ladder. The bases hold on with <b>hydrogen bonds</b>.

Strand 1 reads A T G C A G. Which base sits opposite each one?

After the reveal:

<b>A always pairs with T, and G always with C.</b> So strand 2 reads T A C G T C. An A–T pair is held by 2 hydrogen bonds; a G–C pair by 3.

**Callout (concept):** Each strand fixes the other. If you know one strand, you know its partner: the strands are <b>complementary</b>.

**Changes:** `− strand and panel` · `+ a ladder, strand 2 hidden` · `~ (after you answer) strand 2 fills in, with hydrogen bonds`

**Metrics:** a = ? · t = ? · g = ? · c = ?

**Interaction:** `predict`: "Which pairs form between the two strands?" Choices: (a) A with G, and T with C (b) A with T, and G with C ✔ (c) each base with the same base: A with A (d) any base with any base. Hint for (a): "A and G are both big two-ring bases. Together they would be too wide for the ladder." Hint for (c): "Two big bases are too wide and two small ones too narrow. The rungs must all be the same width." Hint for (d): "Then the rungs would have different widths and the hydrogen bonds would not line up. Only two pairings fit."

### Step 5 · Why A–T, G–C · prove

**Title:** Proving the pairs, then solving the puzzle

**Scene:** The ladder goes. Left: three test rungs between pairs of rails (centres x 80, 205, 330; rails at y 110 and 250): "big + big" (A and G too long, overlapping each other, "too wide"), "small + small" (T and C with a gap, "too narrow"), "big + small" (A and T exactly filling, tone `result`, "fits"). Below them: "A–T: 2 H-bonds line up", "G–C: 3 H-bonds line up". Right: `panel` (x 420, y 80, w 350): "every A faces a T: A = T", "every G faces a C: G = C", "A = 30%, so T = 30%", "G + C = 100 − 60 = 40%", "G = ?". After the answer the last line becomes "G = C = 20%".

**Body:**

Each rung must fit the same 2 nm gap between the backbones, so it needs <b>one big base and one small one</b>. Of those, only A with T and G with C have hydrogen-bonding atoms that line up. That is why the pairs are fixed.

So in any double-stranded DNA, <b>A = T and G = C</b>. Now solve the puzzle: if A is 30%, what percentage is G?

After the reveal:

<b>20%.</b> T equals A, so A + T = 60%. That leaves 40% for G and C, which are equal: 20% each.

**Callout (warn):** It is not $100 - 30 = 70\%$. That 70% is shared by T, G and C. Pair the bases first: A with T, G with C.

**Changes:** `− ladder` · `+ three test rungs` · `+ the pairing rules and the working` · `~ (after you answer) G and C fill in`

**Metrics:** a = 30% · t = 30% · g = ? · c = ? (after the answer: g = 20% · c = 20%)

**Interaction:** `input`: "G = …%" Answer 20, tolerance 0.5. Hint for 30: "That is T. A pairs with T, so T is 30%; G pairs with C." Hint for 70: "70% is T, G and C together. Take away T's 30% first." Hint for 40: "40% is G and C together, and they are equal." Other: "A = T, so A + T = 60%. Split what is left equally between G and C."

### Step 6 · Change the mix · explore

**Title:** More G–C, a stronger zip

**Scene:** The test rungs go. Left: `chart` (x 80, y 80, w 300, h 250; categories A, T, G, C; max 50, values shown, bars coloured by base). Right: `panel` (x 430, y 90, w 340): "in 100 base pairs:", "A–T pairs: 60", "G–C pairs: 40", "H-bonds: 2 × 60 + 3 × 40 = 240". Bottom: `text` "more G–C pairs: harder to pull apart" (muted).

**Body:**

Drag the slider to change the share of A in a DNA sample. T always matches A, and G and C share what is left equally.

Count the hydrogen bonds in 100 base pairs. Each A–T pair has 2 and each G–C pair has 3, so DNA rich in G and C is held together more strongly. It needs a higher temperature to separate its strands.

**Callout (tip):** In 100 base pairs there are $2A$ A–T pairs (A% plus the same T%), so the number of hydrogen bonds is $2(2A) + 3(100 - 2A) = 300 - 2A$.

**Changes:** `− test rungs` · `+ bar chart of the four bases` · `+ hydrogen-bond count`

**Metrics:** a = 30% · t = 30% · g = 20% · c = 20% (live)

**Interaction:** `slider` "Adenine A (%)", 10 to 40, step 1, start 30. Bars, the pair counts, the hydrogen-bond count and all four metrics update (A = 40: G = C = 10%, 220 bonds; A = 10: G = C = 40%, 280 bonds).

### Step 7 · The double helix · insight

**Title:** A twisted ladder, 2 metres long

**Scene:** The chart and panel go. A double helix seen from the side: two backbones as wavy lines (`polygon`, open; tone `accent` and `blue`) from x 100 to 700 around y 220, two full turns, with 20 rungs (`segment`s, muted). Under the first turn: an arrow (`segment`, both ends) "one turn: 10 base pairs, 3.4 nm". At the right edge: a vertical arrow "2 nm". Bottom: `text` "$6.4 \times 10^{9}$ pairs × 0.34 nm = 2.2 m" (y 395).

**Body:**

The ladder is twisted into a <b>double helix</b>, discovered in 1953 using X-ray pictures taken by Rosalind Franklin. It is about 2 nm wide, and each base pair adds 0.34 nm to its length: one full turn every 10 base pairs.

A human cell has about 6.4 billion base pairs. At 0.34 nm each, that is about <b>2.2 m</b> of DNA, wound tightly round proteins to fit in the nucleus.

**Callout (warn):** The two strands are not the same: they are <b>complementary</b>. Where one reads ATG, the other reads TAC. They also run in opposite directions, like the two lanes of a road.

**Changes:** `− chart and panel` · `+ the double helix with its sizes` · `+ the length calculation`

**Metrics:** a = 30% · t = 30% · g = 20% · c = 20%

### Step 8 · Copy and code · insight

**Title:** Unzip to copy; read in threes

**Scene:** The helix goes. Top left: a short ladder (5 rungs, x 30–230, y 70–200) reading A T G C A / T A C G T. An arrow. Top right: two ladders (x 300–500 and 560–760), each with one old strand (muted) and one new strand (tone `accent`), both reading A T G C A / T A C G T. Bottom: `panel` (x 150, y 270, w 500): "each old strand is a template for a new one", "2 bases per amino acid: $4^2 = 16$, too few", "3 bases per amino acid: $4^3 = 64$, enough for 20".

**Body:**

Hydrogen bonds are weak one at a time, so enzymes can <b>unzip</b> DNA without breaking the strands. Each old strand then acts as a template: new nucleotides pair A with T and G with C, and you end with <b>two identical double helices</b>.

The base sequence is read in groups of three, called codons. Why three? Two bases give only $4 \times 4 = 16$ combinations, too few for 20 amino acids. Three give $4^3 = 64$, more than enough.

**Callout (insight):** Millions of weak hydrogen bonds together make DNA stable, yet each pair can be opened when needed. Strong covalent bonds hold each strand; weak hydrogen bonds hold the two strands together. That mix is what makes copying possible.

**Changes:** `− double helix` · `+ a ladder unzipping into two copies` · `+ code panel`

**Metrics:** a = 30% · t = 30% · g = 20% · c = 20%

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ladders and panel go. Left: the 6-rung ladder from step 4 (same ids, rails at y 130 and 300, x 60–310, smaller pitch) with its hydrogen bonds. Right: `panel` "Rules" (x 360, y 60, w 410): "Nucleotide: phosphate + sugar + base", "Backbone by condensation, bases inside", "A–T (2 H-bonds), G–C (3 H-bonds)", "So A = T and G = C", "3 bases code for one amino acid".

**Body:**

<ul class="takeaways"><li>DNA is a chain of <b>nucleotides</b>: phosphate + deoxyribose + one of four bases, A, T, G or C.</li><li>Nucleotides join by <b>condensation</b> into a sugar–phosphate backbone with the bases sticking out.</li><li>Two strands pair through <b>hydrogen bonds</b>: A–T (2) and G–C (3), one big base with one small.</li><li>So <b>A = T and G = C</b>: if A is 30%, G is 20%.</li><li>The strands are <b>complementary</b> and twist into a double helix 2 nm wide, 0.34 nm per base pair.</li><li>Weak hydrogen bonds let DNA unzip and be copied; three bases code for each amino acid ($4^3 = 64$).</li></ul>

**Callout (next):** Next: fats and soaps, where long oily chains meet water.

**Changes:** `− ladders and panel` · `+ the ladder from step 4` · `+ recap card`

**Metrics:** a = 30% · t = 30% · g = 20% · c = 20%

## Recap

- Nucleotide = phosphate + deoxyribose ($\ce{C5H10O4}$) + base (A, G two rings; T, C one ring).
- Condensation links them into a sugar–phosphate backbone; the base order is the code.
- A–T (2 hydrogen bonds), G–C (3): one big plus one small fits the 2 nm gap.
- A = T, G = C; A + T + G + C = 100%.
- Double helix: complementary, antiparallel strands; 0.34 nm per base pair; 10 per turn.
- Unzipping and template copying; codons of 3 bases ($4^3 = 64 \ge 20$).

## Practice

1. One strand reads ATTGCA. What does its partner strand read? — **Answer:** TAACGT — _Why:_ A pairs with T and G with C, base by base.
2. A DNA sample is 22% cytosine. Find the percentages of the other three bases. — **Answer:** G 22%, A 28%, T 28% — _Why:_ G = C = 22%; that leaves $100 - 44 = 56\%$ shared equally by A and T.
3. How many hydrogen bonds hold the double strand AGCT/TCGA together? — **Answer:** 10 — _Why:_ A–T 2, G–C 3, C–G 3, T–A 2: $2 + 3 + 3 + 2 = 10$.
4. How many bases are needed to code for a protein of 100 amino acids? — **Answer:** 300 — _Why:_ each amino acid needs one codon of 3 bases (plus 3 more for the stop signal).
5. A virus has DNA 5000 base pairs long. How long is it, stretched out? — **Answer:** 1.7 µm — _Why:_ $5000 \times 0.34 \text{ nm} = 1700$ nm $= 1.7$ µm.

## Visuals needed

- `dnaLadder` (built in the lesson from `segment` rails, `rect` bases with `text` letters and short `segment` hydrogen bonds): purines long, pyrimidines short, so every rung is the same width; letters can be hidden as "?".
- `nucleotide`: `circle` phosphate, `polygon` pentagon sugar, `rect` base, joined by `segment`s.
- `polygon` (open) wavy backbones for the helix; `chart` of base percentages; `panel`.

## Next up

`fats-and-soaps`: fats are esters of glycerol and long fatty acids; their oily tails, and soap's split personality, explain why oil and water need soap.
