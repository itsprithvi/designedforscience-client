---
id: functional-groups
module: 14-organic-foundations
title: 'Functional groups: the part that reacts'
summary: Ethane is a gas, ethanol cleans your hands and ethanoic acid makes vinegar sour, all with the same two carbons. The difference is one small group of atoms.
level: intermediate
minutes: 9
requires: [naming-organic-compounds]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Functional groups: the part that reacts

## Why this matters

Ethane, ethanol and ethanoic acid all have a two-carbon skeleton, yet one is a gas, one is the alcohol in hand sanitiser and one makes vinegar sour. The carbon chain is almost the same; a small group of atoms stuck on it decides what each one does. Learn to spot these groups and you can predict how thousands of molecules behave from a handful of families.

## Goals

1. Explain what a functional group is, and spot –OH and –COOH (ticks at step 2)
2. Recognise the alkene, haloalkane, alcohol and amine groups and their name endings (ticks at step 3)
3. Use "same group, same reactions" to predict how a new molecule reacts (ticks at step 4)
4. Explain a homologous series and derive the general formula $C_nH_{2n+1}OH$ (ticks at step 5)
5. Recognise the C=O families, and find the groups in a real molecule (ticks at step 7)

## Misconceptions this lesson fixes

- **A different molecule must react differently** → propan-1-ol fizzes with sodium exactly as ethanol does, because both have –OH (step 4).
- **The –OH in an alcohol makes it an alkali** → the O–H is bonded to carbon and does not come off as a hydroxide ion; ethanol in water is neutral (step 7, warn).
- **The carbon chain does the reacting** → C–C and C–H bonds rarely react; the group does (steps 2 and 4).
- **Any C=O is the same group** → where the C=O sits, and what is next to it, makes an aldehyde, ketone, acid or ester (step 6).

## Metrics (HUD)

| key | label  | meaning                         |
| --- | ------ | ------------------------------- |
| fam | Family | the family (homologous series)  |
| grp | Group  | the functional group            |
| end | Ending | how the group shows in the name |

Checks (python3): ethane $\ce{C2H6}$, ethanol $\ce{C2H6O}$, ethanoic acid $\ce{C2H4O2}$; ethene $\ce{C2H4}$; chloroethane $\ce{C2H5Cl}$; ethanamine $\ce{C2H7N}$ (H: 3 + 2 + 2); ethanal $\ce{C2H4O}$; propanone $\ce{C3H6O}$; ethyl ethanoate $\ce{C4H8O2}$; lactic acid $\ce{C3H6O3}$. Sodium equations: $\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2}$: C 4 = 4, H 12 = 10 + 2, O 2 = 2, Na 2 = 2. $\ce{2C3H7OH + 2Na -> 2C3H7ONa + H2}$: C 6, H 16 = 14 + 2, O 2, Na 2. Alcohols $C_nH_{2n+1}OH$: n = 1–4 gives $\ce{CH3OH}$, $\ce{C2H5OH}$, $\ce{C3H7OH}$, $\ce{C4H9OH}$; boiling points 65, 78, 97, 118 °C (measured 64.7, 78.4, 97.2, 117.7). Vinegar about 5% ethanoic acid. Practice: $\ce{C5H11OH}$ ($2 \times 5 + 1 = 11$); butanoic acid $\ce{C3H7COOH}$.

## Storyboard

### Step 1 · Same two carbons · problem

**Title:** Same skeleton, very different stuff

**Scene:** Three displayed formulas in a row (`molecule`, letters), centres x 140, 400, 660, y 170: ethane (id `m1`), ethanol (id `m2`), ethanoic acid (id `m3`). Under each its name (y 280) and what it is like (y 310, muted): "a gas that burns", "hand sanitiser", "vinegar: sour". A "?" (tone `unknown`) at (400, 380).

**Body:**

All three molecules have the same skeleton: <b>two carbon atoms</b> joined together. Ethane is a gas that burns. Ethanol is the liquid in hand sanitiser. Ethanoic acid makes vinegar taste sour.

How can molecules built on the same two carbons behave so differently?

**Callout (concept):** Vinegar is about 5% ethanoic acid in water. Its old name is acetic acid.

**Changes:** `+ ethane, ethanol and ethanoic acid` · `+ what each is like`

**Metrics:** fam = ? · grp = ? · end = ?

### Step 2 · The group · explore

**Title:** The part that reacts

**Scene:** The three molecules stay. In ethanol the O and its H get highlight rings (tone `accent`), and in ethanoic acid both O atoms and the H on oxygen. Labels under the names replace the descriptions: "no group: only C–C and C–H", "–OH group", "–COOH group" (tone `accent`). The "?" goes.

**Body:**

Ethane has only C–C and C–H bonds. These are hard to break, so ethane does very little except burn. Ethanol and ethanoic acid carry an extra group of atoms containing oxygen: <b>–OH</b> and <b>–COOH</b>.

A group of atoms that gives a molecule its reactions is a <b>functional group</b>. Oxygen pulls on the electrons it shares, so bonds to oxygen are where reactions start.

**Callout (insight):** The carbon chain is the frame; the functional group is the working part. Change the group and you change what the molecule does.

**Changes:** `~ the oxygen groups light up` · `~ labels name each group` · `− the question mark`

**Metrics:** fam = alcohol · grp = –OH · end = -ol

### Step 3 · Four families · explore

**Title:** Four groups and their names

**Scene:** Ethane and ethanoic acid go; one molecule (`molecule` id `fg`, letters) at (280, 210) with its group highlighted (tone `accent`). Its name under it (`text`, y 330). Right: `panel` (x 505, y 110, w 270), titled with the family: three lines: the group, the name ending, an everyday example. Toggle: Alkene: ethene; "group: C=C", "ending: -ene", "ripens fruit". Haloalkane: chloroethane; "group: C–Cl or C–Br", "start: chloro-, bromo-", "injury cold sprays". Alcohol: ethanol; "group: –OH", "ending: -ol", "hand sanitiser". Amine: ethanamine; "group: –NH₂", "ending: -amine", "smell of old fish".

**Body:**

Switch between four common families. Each family has its own functional group, and the group shows up in the name: the ending <b>-ol</b> means –OH, <b>-ene</b> means C=C, and <b>-amine</b> means –NH₂. A halogen goes at the front: chloro-, bromo-.

All four molecules here have two carbons, so all start with eth-. The group alone tells you the family.

**Callout (tip):** Ethene is the gas that fruit sellers use to ripen mangoes and bananas evenly; ripening fruit makes it naturally too.

**Changes:** `− ethane and ethanoic acid` · `+ one molecule with its group lit up` · `+ family card` · `+ a switch between four families`

**Metrics:** fam = alcohol · grp = –OH · end = -ol (live: alkene · C=C · -ene; haloalkane · C–Cl · chloro-; alcohol · –OH · -ol; amine · –NH₂ · -amine)

**Interaction:** `toggle` "Family": Alkene / Haloalkane / Alcohol (start) / Amine. The molecule, its highlighted group and the card change.

### Step 4 · Same group · predict

**Title:** What will propan-1-ol do with sodium?

**Scene:** The molecule and card go. Two test tubes (`glass` tube, x 230 and 520, base y 270, fill 0.45, pale liquid). Left: bubbling (bubbles 8), labelled "ethanol + sodium". Right: still, labelled "propan-1-ol + sodium", with a "?" beside it. Below: `panel` (x 150, y 330, w 500) with $\ce{2C2H5OH + 2Na -> 2C2H5ONa + H2}$. After the reveal the right tube bubbles too and the panel adds $\ce{2C3H7OH + 2Na -> 2C3H7ONa + H2}$.

**Body:**

A small piece of sodium dropped into ethanol fizzes steadily, giving off hydrogen gas. A teacher does this with a piece the size of a grain of rice, behind a safety screen, wearing goggles.

Propan-1-ol has 3 carbons with –OH on the first carbon. What happens when sodium goes into it?

After the reveal:

<b>It fizzes the same way, giving hydrogen.</b> The hydrogen comes from the –OH group, and propan-1-ol has exactly the same group. The extra $\ce{CH2}$ in its chain takes no part.

**Callout (concept):** Same group, same reactions. Learn what –OH does once, and you know what every alcohol does.

**Changes:** `− the molecule and card` · `+ two test tubes with sodium` · `+ equation card` · `~ (after you answer) the second tube fizzes and its equation appears`

**Metrics:** fam = alcohol · grp = –OH · end = -ol

**Interaction:** `predict`: "Sodium in propan-1-ol…" Choices: (a) "fizzes the same way, giving hydrogen" ✔ (b) "does nothing: it's a different molecule" (c) "gives off a different gas" (d) "fizzes twice as fast, because it is bigger". Hint for (b): "The extra $\ce{CH2}$ doesn't react. The –OH group is the same, so it does the same reaction." Hint for (c): "The gas comes from the H of the –OH group, which both molecules have: it is hydrogen." Hint for (d): "A longer chain doesn't speed it up; propan-1-ol actually reacts a little more slowly. The reaction is the same."

### Step 5 · A family · derive

**Title:** Why the alcohols share one formula

**Scene:** The tubes and equations go. Left: `table` (x 50, y 90, columns 160, 150, 110): "alcohol | formula | boils at"; "methanol | $\ce{CH3OH}$ | 65 °C"; "ethanol | $\ce{C2H5OH}$ | 78 °C"; "propan-1-ol | $\ce{C3H7OH}$ | 97 °C"; "butan-1-ol | $\ce{C4H9OH}$ | 118 °C". Right: `panel` "Each step adds $\ce{CH2}$" (x 510, y 90, w 260): "alkane: $C_nH_{2n+2}$", "swap one H for OH", "alcohol: $C_nH_{2n+1}OH$" (highlighted), "n = 3: $\ce{C3H7OH}$".

**Body:**

Each alcohol in the table has one more $\ce{CH2}$ than the one before. A family like this, with the same functional group and a chain growing one $\ce{CH2}$ at a time, is a <b>homologous series</b>.

Why the formula? An alkane with n carbons has $2n + 2$ hydrogens: 2 on every carbon, plus 1 extra at each end. Swap one H for –OH and $2n + 1$ H stay on carbon: <b>$C_nH_{2n+1}OH$</b>.

**Callout (insight):** Members of a series react alike, but their physical properties change step by step: each extra $\ce{CH2}$ raises the boiling point, from 65 °C for methanol to 118 °C for butan-1-ol.

**Changes:** `− the tubes and equations` · `+ table of four alcohols` · `+ general-formula card`

**Metrics:** fam = alcohol · grp = –OH · end = -ol

### Step 6 · The C=O groups · explore

**Title:** Where the C=O sits matters

**Scene:** The table and card go. One molecule (`molecule` id `co`, letters) at (270, 210) with its group highlighted. Its name under it (`text`, y 330). Right: `panel` (x 505, y 110, w 270) titled with the family. Toggle: Aldehyde: ethanal; "group: –CHO (chain end)", "ending: -al", "in the body, from alcohol". Ketone: propanone; "group: C=O mid-chain", "ending: -one", "nail-polish remover". Carboxylic acid: ethanoic acid; "group: –COOH", "ending: -oic acid", "vinegar". Ester: ethyl ethanoate; "group: –COO–", "ending: -oate", "fruity smells, glue".

**Body:**

Four families share a C=O double bond, the carbonyl group, but differ in where it sits and what is next to it. At the end of a chain with an H, it is an <b>aldehyde</b>. Inside the chain, it is a <b>ketone</b>.

With an –OH on the same carbon, it is a <b>carboxylic acid</b>. With an O joining it to another chain, it is an <b>ester</b>. Switch between them and compare.

**Callout (tip):** Many fruit smells are esters. Ethyl ethanoate smells of pear drops; other esters give the scent of bananas and pineapples.

**Changes:** `− the table and card` · `+ one C=O molecule` · `+ family card` · `+ a switch between four families`

**Metrics:** fam = aldehyde · grp = –CHO · end = -al (live: ketone · C=O · -one; carboxylic acid · –COOH · -oic acid; ester · –COO– · -oate)

**Interaction:** `toggle` "Family": Aldehyde (start) / Ketone / Carboxylic acid / Ester. The molecule, its highlighted group and the card change.

### Step 7 · Spot the groups · technique

**Title:** Find the groups in lactic acid

**Scene:** The C=O molecule and card go. Lactic acid as a displayed formula (`molecule` id `lac`, letters) at (290, 210). Three dashed `circle`s (tone `muted`) to tap: round the $\ce{CH3}$ carbon (`gMe`), the –OH (`gOH`) and the –COOH (`gCOOH`). Right: `panel` "Lactic acid, in curd" (x 520, y 120, w 250): before any taps "groups found: 0 of 2"; each correct tap adds a line, "–OH: alcohol" or "–COOH: carboxylic acid", and its circle turns tone `result`.

**Body:**

Curd and yoghurt taste sour because of <b>lactic acid</b>, made by bacteria from the sugar in milk. A real molecule often carries more than one functional group.

Tap every functional group in lactic acid. Each group reacts in its own way, so lactic acid behaves both like an alcohol and like an acid. Its IUPAC name, 2-hydroxypropanoic acid, names both: hydroxy- for the –OH on carbon 2.

**Callout (warn):** The –OH of an alcohol is not a hydroxide ion. It is bonded to carbon and doesn't break off as $\ce{OH-}$, so ethanol is not an alkali: its solution is neutral. The sourness of lactic acid comes from its –COOH.

**Changes:** `− the C=O molecule and card` · `+ lactic acid with three circles` · `~ each group you find lights up`

**Metrics:** fam = ? · grp = ? · end = ? (when both are found: fam = alcohol + acid · grp = –OH, –COOH · end = 2-hydroxypropanoic acid)

**Interaction:** `tap` "Tap each functional group" (many), answer gOH and gCOOH. Hint for gMe: "$\ce{CH3}$ is part of the carbon skeleton: only C and H joined by single bonds. It isn't a functional group."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Lactic acid and its card go. Left: `table` (x 40, y 60, columns 190, 110, 150) "family | group | in the name": "alkene | C=C | -ene"; "haloalkane | C–Cl | chloro-"; "alcohol | –OH | -ol"; "amine | –NH₂ | -amine"; "aldehyde | –CHO | -al"; "ketone | C=O | -one"; "carboxylic acid | –COOH | -oic acid"; "ester | –COO– | -oate". Right: `text` "same group" / "= same reactions" (x 650, y 200 and 235).

**Body:**

<ul class="takeaways"><li>A <b>functional group</b> is the group of atoms that gives a molecule its reactions; the C–C and C–H skeleton rarely reacts.</li><li>Each family has its own group, shown in the name: -ene, chloro-, -ol, -amine, -al, -one, -oic acid, -oate.</li><li><b>Same group, same reactions:</b> every alcohol fizzes with sodium, giving hydrogen.</li><li>A <b>homologous series</b> grows one $\ce{CH2}$ at a time, with a general formula such as $C_nH_{2n+1}OH$; boiling points rise steadily along it.</li><li>The C=O families differ by where the C=O sits and what is next to it. An alcohol's –OH is not a hydroxide ion.</li></ul>

**Callout (next):** Next: molecules with exactly the same formula but their atoms joined differently.

**Changes:** `− lactic acid and its card` · `+ table of eight families` · `+ "same group, same reactions"`

**Metrics:** fam = alcohol · grp = –OH · end = -ol

## Recap

- Functional group = the group of atoms that reacts; the hydrocarbon skeleton mostly doesn't.
- Alkene C=C (-ene), haloalkane C–X (chloro-, bromo-), alcohol –OH (-ol), amine –NH₂ (-amine).
- Aldehyde –CHO (-al), ketone C=O in the chain (-one), carboxylic acid –COOH (-oic acid), ester –COO– (-oate).
- Same group → same reactions; a homologous series adds $\ce{CH2}$ each step, e.g. $C_nH_{2n+1}OH$.
- An alcohol's –OH is covalently bonded: alcohols are not alkalis.

## Practice

1. Name the family: $\ce{CH3CH2CH2OH}$. — **Answer:** alcohol (propan-1-ol) — _Why:_ it has an –OH group on a carbon.
2. What is the molecular formula of the alcohol with 5 carbons? — **Answer:** $\ce{C5H11OH}$ — _Why:_ $C_nH_{2n+1}OH$ with n = 5: $2 \times 5 + 1 = 11$.
3. Propanone and propanal both have the formula $\ce{C3H6O}$. Which is the ketone, and why? — **Answer:** propanone — _Why:_ its C=O is on the middle carbon; propanal's is at the end with an H (–CHO), making it an aldehyde.
4. Butanoic acid gives rancid butter its smell. Which group does it contain, and will it turn blue litmus red? — **Answer:** –COOH; yes — _Why:_ "-oic acid" means a carboxylic acid, and its –COOH gives off $\ce{H+}$ ions in water, so it is acidic.
5. A student says "ethanol has OH, so it's an alkali like sodium hydroxide." What's wrong? — **Answer:** ethanol's –OH is covalently bonded to carbon — _Why:_ it doesn't release $\ce{OH-}$ ions in water, so ethanol solution is neutral; sodium hydroxide is made of $\ce{Na+}$ and $\ce{OH-}$ ions.

## Visuals needed

- `molecule`: displayed formulas (letters) of ethane, ethanol, ethanoic acid, ethene, chloroethane, ethanamine, ethanal, propanone, ethyl ethanoate and lactic acid, with `atomTones` lighting up the functional group.
- `glass` tube ×2 with `bubbles`. `table`: alcohols, families. `panel`: family cards, equations, general formula. `circle` (dashed): tap targets round groups.

## Next up

`structural-isomers`: butane and isobutane share the formula $\ce{C4H10}$; ethanol shares $\ce{C2H6O}$ with a molecule in a different family. Same atoms, different molecules.
