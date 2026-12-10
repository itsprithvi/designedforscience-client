---
id: induction-cooktop
module: cases
category: home
uses: [faradays-law, lenzs-law]
title: A stove that heats the pan, not itself
summary: An induction cooktop boils water with no flame and no glowing ring. A changing magnetic field makes currents flow inside the pan's base, and the pan heats itself.
level: intermediate
minutes: 6
requires: []
---

# A stove that heats the pan, not itself

## Why this matters

Induction cooktops are fast, safe and easy to control, and more and more homes use them. They also look like magic: a cool glass top that boils water, but only in the right kind of pan. Faraday's law and Lenz's law explain all of it.

## Metrics (HUD)

| key  | label        | meaning                                      |
| ---- | ------------ | -------------------------------------------- |
| f    | Coil current | how often the coil's current swings each way |
| pan  | Pan          | what the pan is made of                      |
| heat | Pan heats    | whether the pan heats, and how well          |

## Storyboard

Pictures: the cooktop seen side-on. The glass top is a `rect` (tone `muted`, "glass"); under it the flat coil is a row of eight wire cross-sections (`counter`s, tone `accent`) marked × (current into the screen) on the left half and • (out of it) on the right half, with "coil, under the glass" below. The coil's field is two dashed loops (`polygon` ellipses, tone `blue`) round the two halves, passing up through the pan's base. The pan is a base `rect`, two wall `segment`s, a handle and a water `rect` (tone `blue`). Eddy currents are small `counter`s (tone `error`) in the base, marked the opposite way to the coil above each half; heat is three short arrows (tone `error`) rising into the water. Panels on the right.

Numbers: the coil current alternates between about 20 000 and 100 000 times a second (typical; models differ). With 25 kHz, the field flips direction twice a cycle, every $1 \div 50\,000$ s = 20 μs; with 50 Hz mains it would flip every 10 ms. 10 ms ÷ 20 μs = 500 (python3), so 500 times the EMF for the same field. Efficiencies (energy into the pan): about 85% induction, about 40% gas (typical measured figures).

### Step 1 · No flame · problem

**Title:** Where does the heat come from?

**Scene:** The cooktop (coil switched off, no field drawn) with a steel pan of water on it, steam rising (dashed `segment`s), "water boiling" above, and "heat from where? ?" (tone `unknown`) in the water.

**Body:**

An induction cooktop boils a pan of water in a few minutes. There is no flame and nothing glows red. Under the flat glass top there is only a <b>coil of copper wire</b>.

Set a glass bowl of water on it instead and nothing happens. So how does the heat get into a steel pan?

**Callout (concept):** The marks on the coil show which way its current flows: × into the screen, • out of it. Here the coil is switched off.

**Changes:** `+ cooktop and coil` · `+ steel pan of boiling water` · `+ the question`

**Metrics:** f = ? · pan = steel · heat = ?

### Step 2 · Your guess · predict

**Title:** Hot coil, or hot pan?

**Scene:** As step 1.

**Body:**

The coil carries a current that keeps changing direction, so it makes a magnetic field that keeps changing too.

**Interaction:** `predict`

- Question: "Where is the heat made?"
- "In the coil: it glows hot, like a heater" — hint: "Then a glass bowl would heat too, and the glass top would be hottest of all. Neither happens."
- "In the magnetic field itself, which is hot" — hint: "A magnetic field has no temperature. A fridge magnet's field doesn't warm the fridge."
- "In the pan's base, by currents flowing inside it" ✓
- "In the water, by microwaves, like a microwave oven" — hint: "Then the glass bowl of water would heat, as it does in a microwave oven. It doesn't."

**After the reveal:** "<b>Currents flow inside the pan's base</b>, and they heat it. The coil itself barely warms. The next two steps show what pushes the currents round, and why they heat the metal." The question mark is replaced by the eddy-current marks in the base and "currents in the base" (tone `error`).

**Changes:** `~ (after you answer) + currents in the pan's base`

**Metrics:** f = ? · pan = steel · heat = ? (after the reveal: yes)

### Step 3 · A changing field · derive

**Title:** Faraday: a changing field pushes currents

**Scene:** − steam and labels. The coil's field loops through the pan's base; eddy currents in the base. Right: `panel` (title "Same field, faster"): "$\varepsilon = N\,\Delta\Phi / \Delta t$", "50 Hz: a flip every 10 ms", "25 kHz: a flip every 20 μs", "500 times faster", "500 times the EMF".

**Body:**

The coil's current swings back and forth between about 20 000 and 100 000 times a second, depending on the model. Take <b>25 000 times a second</b> (25 kHz). Its field, through the pan's base, flips with it.

Faraday's law: a changing flux makes an EMF, $\varepsilon = N\,\Delta\Phi / \Delta t$. The metal base is like loop inside loop of wire, so currents swirl round in it: <b>eddy currents</b>.

**Callout (tip):** Why so fast? The faster the flux changes, the bigger the EMF. And above about 20 000 Hz people can't hear the coil hum.

**Changes:** `− steam` · `+ the coil's changing field` · `+ the EMF worked out`

**Metrics:** f = 25 kHz · pan = steel · heat = yes

### Step 4 · Currents fight back · insight

**Title:** Lenz: the currents oppose the change, and heat the pan

**Scene:** As step 3, plus heat arrows rising into the water. Right: `panel` (title "In the base"): "coil: × left, • right", "base: • left, × right", "opposite: Lenz's law", "current + resistance: heat".

**Body:**

By Lenz's law, the eddy currents flow so as to oppose the change that makes them. Look at the marks: under each half of the coil, the base's current flows the <b>opposite way</b>.

The currents flow through the metal, and metal has resistance. A current through a resistance heats it, as in a kettle's element. So the heat is made in the pan itself, right where the food is.

**Callout (concept):** Fighting the change takes energy. The coil keeps supplying it, and it ends up as heat in the pan's base: energy is conserved.

**Changes:** `− panel` · `+ heat rising into the water` · `+ panel: the opposite currents`

**Metrics:** f = 25 kHz · pan = steel · heat = yes

### Step 5 · Which pans work · explore

**Title:** Iron, aluminium or glass?

**Scene:** The cooktop with its field and a pan of the chosen material ("… pan" above it). Iron or steel: dark base, eddy currents and heat arrows. Aluminium: light base, faint eddy currents, no heat arrows. Glass: teal base, no currents. Right: `panel` titled with the material: iron "conducts: yes", "magnetic: yes", "big currents, lots of heat", "heats fast"; aluminium "conducts: yes, very well", "magnetic: no", "currents, but little heat", "barely warms"; glass "conducts: no", "magnetic: no", "no currents at all", "stays cold".

**Body:**

Switch the pan. Glass doesn't conduct, so no current can flow: nothing heats. Aluminium conducts so well that the currents meet very little resistance and make little heat.

Iron is magnetic: it gathers the coil's field into the base, so far more flux flips through it. Its currents also crowd into a thin layer at the bottom, where they meet more resistance. <b>Iron heats fast.</b>

**Interaction:** `toggle` pan: Iron or steel / Aluminium / Glass (start: Iron or steel). The pan, its currents, the panel and the metrics change.

**Callout (tip):** The shop test: if a fridge magnet sticks firmly to the bottom of a pan, it will work on an induction cooktop. Most cooktops won't even switch on under an aluminium or glass pan.

**Changes:** `− heat panel` · `+ pan switch` · `+ what each pan does`

**Metrics:** f = 25 kHz · pan = live (iron or steel / aluminium / glass) · heat = live (fast / barely / none)

### Step 6 · Lift the pan · insight

**Title:** Lift the pan and the heating stops

**Scene:** The iron pan lifted 80 units above the glass, with no eddy currents and no heat arrows; "glass: hot from the pan" (tone `error`) just above the glass. Right: `panel` (title "Pan lifted"): "no base in the field", "no eddy currents", "no heat".

**Body:**

Lift the pan off and its base leaves the field. No base, no eddy currents, no heat: the heating stops at once, which is why induction is so easy to control.

The cooktop heats the pan, not itself. Most of the energy goes into the pan: about 85% for induction, against about 40% for a gas flame (typical measured figures).

**Callout (warn):** "Induction" doesn't mean the glass can't burn you. The hot pan heats the glass under it, so that patch stays hot for a while after you lift the pan off.

**Changes:** `~ the pan lifted off` · `− eddy currents and heat` · `+ hot patch on the glass`

**Metrics:** f = 25 kHz · pan = lifted off · heat = none

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The iron pan back on the cooktop with field, eddy currents and heat, and a `panel` (title "Rules"): "changing field → EMF (Faraday)", "EMF → eddy currents", "currents oppose (Lenz)", "currents in metal → heat", "iron pans work best".

**Body:**

- The coil's current alternates about 20 000–100 000 times a second, so its field keeps changing.
- Faraday's law: the changing flux makes an EMF in the pan's base, which drives eddy currents.
- Lenz's law: the currents oppose the change; the energy ends up as heat in the base.
- Only pans with iron in them heat well: a magnet sticks to them.
- Physics used: Faraday's law; Lenz's law.

**Callout (insight):** The same eddy currents brake some trains and roller coasters smoothly, with nothing rubbing. There the energy of motion becomes heat instead.

**Changes:** `− lifted pan` · `+ pan heating on the coil` · `+ rules`

**Metrics:** f = 25 kHz · pan = iron or steel · heat = fast

## Visuals needed

- Glass top, pan, water: `rect`s and `segment`s; coil and eddy currents: `counter`s with × and • marks; field: dashed `polygon` ellipses; heat: arrowed `segment`s.
