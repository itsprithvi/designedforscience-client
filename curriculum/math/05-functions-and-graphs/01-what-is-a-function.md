---
id: what-is-a-function
module: 05-functions-and-graphs
title: Function machines
summary: A function is a machine with one dependable rule, and once you can name it, you can predict any output.
level: intermediate
minutes: 8
requires: [substitution]
curricula: [CBSE 11, ICSE 11, IGCSE Extended, IB MYP 4, Common Core 8.F.A.1, Common Core HSF-IF.A.1]
---

# Function machines

## Why this matters

A machine takes in a number and sends out another. You see 3 go in and 7 come out, then 5 go in and 11 come out. What comes out when 10 goes in? Finding and trusting the hidden rule is the idea of a function, and almost every graph, formula and app you meet is built on it.

## Goals

1. Describe a function as input → rule → output (ticks at step 2)
2. Find a rule from input–output pairs and test it on every pair (ticks at step 4)
3. Use function notation $f(x)$ and tell functions from non-functions (ticks at step 7)

## Misconceptions this lesson fixes

- **"f(3) means f times 3"** → f is the name of the rule; f(3) is the output when 3 goes in (step 6).
- **"A rule that fits one pair is the rule"** → several rules fit one pair; only the one that fits every pair counts (step 3).
- **"Two inputs with the same output break the rule"** → that is allowed; only one input with two outputs is not (step 7).

## Metrics (HUD)

| key    | label | meaning               |
| ------ | ----- | --------------------- |
| input  | In    | the number going in   |
| rule   | Rule  | what the machine does |
| output | Out   | the number coming out |

## Storyboard

### Step 1 · The question · problem

**Title:** What comes out when 10 goes in?

**Scene:** `machine` id `m` in the centre: input funnel on the left, box labelled "?" (tone `unknown`), output chute on the right. A `table` id `t` on the right with two columns "In", "Out": rows (3, 7), (5, 11), (10, ?).

**Body:**

A mystery machine takes a number in and pushes a number out. When 3 went in, 7 came out. When 5 went in, 11 came out.

What will come out when you put in <b>10</b>? Hold on to your guess.

**Changes:** `+ machine with hidden rule` · `+ table of in/out pairs`

**Metrics:** input = 10 · rule = ? · output = ?

### Step 2 · In, rule, out · explore

**Title:** Every machine has three parts

**Scene:** A ball labelled "3" rolls into the funnel. The box glows. A ball labelled "7" rolls out of the chute. Labels appear under the three parts: "input", "rule", "output".

**Body:**

The number you put in is the <b>input</b>. The number that comes out is the <b>output</b>. In between, the machine follows a <b>rule</b>: the same instructions every time.

Our job is to find the rule. Then we can predict any output without running the machine.

**Changes:** `+ ball 3 in` · `+ ball 7 out` · `+ part labels`

**Metrics:** input = 3 · rule = ? · output = 7

### Step 3 · Guess the rule · predict

**Title:** Which rule is hiding in the box?

**Scene:** Three rule cards below the machine: "add 4", "× 2, then + 1", "× 3, then − 2". After the learner picks, each card is tested against both pairs, with ✓ or ✗:

- add 4: 3 → 7 ✓, 5 → 9 ✗
- × 2, then + 1: 3 → 7 ✓, 5 → 11 ✓
- × 3, then − 2: 3 → 7 ✓, 5 → 13 ✗

**Body:**

All three rules turn 3 into 7. So one pair is not enough to know the rule. Test each rule on the <b>second</b> pair too.

Only "× 2, then + 1" also turns 5 into 11. The others fail.

**Callout (tip):** A rule that fits one pair might be a lucky guess. Always test it on every pair you have.

**Changes:** `+ three rule cards` · `+ ✓/✗ checks`

**Metrics:** input = 5 · rule = ? · output = 11

**Interaction:** `predict`: "Which rule turns 3 into 7 and 5 into 11?" Choices: "add 4" (hint: "Try it on 5. Do you get 11?"), "× 2, then + 1" (correct), "× 3, then − 2" (hint: "3 × 5 − 2 is 13, not 11.").

### Step 4 · Use the rule · derive

**Title:** Trust it, then use it

**Scene:** The box label changes from "?" to "× 2, + 1" (tone `result`). The table gains the row (1, 3) as an extra check with ✓. Ball "10" rolls in; the box shows "10 × 2 = 20, 20 + 1 = 21"; ball "21" rolls out. The (10, ?) row becomes (10, 21).

**Body:**

The rule "double, then add 1" works for every pair we have. Try one more to be safe: 1 doubled is 2, and 2 + 1 = 3. ✓

Now we can answer the question without guessing. 10 doubled is 20, and 20 + 1 = <b>21</b>.

**Changes:** `~ machine rule revealed` · `+ check row (1, 3)` · `~ (10, ?) → (10, 21)`

**Metrics:** input = 10 · rule = × 2, + 1 · output = 21

### Step 5 · Give it a name · technique

**Title:** Writing a rule as f(x)

**Scene:** The machine gets a name plate "f". Above it, `text` id `rule`: "f(x) = 2x + 1". Under it, the line "f(10) = 2 × 10 + 1 = 21". The input ball now reads "x".

**Body:**

Mathematicians give the rule a name, usually <b>f</b>, and call the input <b>x</b>. Then "double, then add 1" is written $f(x) = 2x + 1$.

$f(10)$, said "f of 10", means <b>the output when 10 goes in</b>. So $f(10) = 2 × 10 + 1 = 21$, and $f(3) = 7$.

**Callout (concept):** A <b>function</b> is a rule that gives exactly one output for each input.

**Changes:** `+ name plate f` · `+ f(x) = 2x + 1` · `~ input reads x`

**Metrics:** input = x · rule = f(x) = 2x + 1 · output = 2x + 1

### Step 6 · Not a multiplication · insight

**Title:** f(3) does not mean f × 3

**Scene:** A crossed-out card "f(3) = f × 3 ✗". Next to it, the machine with 3 going in and 7 coming out, labelled "f(3) = 7 ✓".

**Body:**

In most algebra, a letter next to a bracket means multiply. Here it does not. The f is a <b>name</b>, like the name of a machine.

So $f(3)$ means "put 3 into f". Read it as "f of 3", never "f times 3".

**Callout (warn):** f(x) is one thing: the output. You cannot split it into f and x.

**Changes:** `+ crossed-out card` · `+ f(3) = 7 example`

**Metrics:** input = 3 · rule = f(x) = 2x + 1 · output = 7

### Step 7 · Function or not? · explore

**Title:** Exactly one output for each input

**Scene:** A `mapping` diagram (two ovals with arrows). `toggle` between two cases:

1. "Person → birth month": left oval Asha, Ravi, Mei, Tom; right oval Jan, Mar, Jul. Arrows: Asha → Mar, Ravi → Mar, Mei → Jul, Tom → Jan. Badge "function ✓".
2. "Month → person": left oval Jan, Mar, Jul; right oval the four names. Arrows: Mar → Asha and Mar → Ravi (two arrows from one input), Jul → Mei, Jan → Tom. The two arrows from Mar glow red. Badge "not a function ✗".

**Body:**

Each person has exactly one birth month, so "person → birth month" is a function. Asha and Ravi share March, and that is fine: two inputs may share an output.

But "month → person" gives March two outputs, Asha and Ravi. A machine that could answer either way cannot be trusted, so <b>it is not a function</b>.

**Changes:** `+ mapping diagram` · `+ toggle between the two directions`

**Metrics:** input = Mar · rule = month → person · output = Asha or Ravi?

**Interaction:** `toggle`: person → month / month → person; arrows redraw, the red highlight and badge switch.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The machine f with "f(x) = 2x + 1" and the table (1, 3), (3, 7), (5, 11), (10, 21).

**Body:**

- A <b>function</b> takes an input, follows one rule, and gives exactly one output.
- Find a rule by testing it on <b>every</b> pair, not one.
- $f(x) = 2x + 1$ names the rule; $f(10)$ is the output for 10, here 21.
- $f(3)$ means "f of 3", not "f times 3".
- Two inputs may share an output; one input may not have two outputs.

**Callout (next):** Next: which inputs is a function allowed to take, and which outputs can it actually make?

**Changes:** `− mapping` · `+ full table`

**Metrics:** input = 10 · rule = f(x) = 2x + 1 · output = 21

## Recap

- Function = input → one rule → exactly one output.
- $f(x)$ is the output when $x$ goes in; $f$ is the rule's name.
- Test a guessed rule on every known pair.
- Many-to-one is allowed; one-to-many is not a function.

## Practice

1. If $f(x) = x + 5$, find $f(3)$. — **Answer:** 8 — _Why:_ $3 + 5 = 8$.
2. If $g(x) = 3x − 1$, find $g(4)$. — **Answer:** 11 — _Why:_ $3 × 4 − 1 = 11$.
3. A machine sends 1 → 4, 2 → 7, 3 → 10. What is its rule? — **Answer:** $f(x) = 3x + 1$ — _Why:_ outputs grow by 3 each time, and $3 × 1 + 1 = 4$, $3 × 2 + 1 = 7$, $3 × 3 + 1 = 10$.
4. Is "each student → their height in cm" a function? Is "each height → the student with that height"? — **Answer:** yes; not always — _Why:_ each student has one height, but two students may share a height, giving one input two outputs.
5. $f(x) = 2x + 1$ gave the output 15. What was the input? — **Answer:** 7 — _Why:_ undo the steps in reverse: $15 − 1 = 14$, then $14 ÷ 2 = 7$.

## Visuals needed

- `machine`: funnel, rule box (hidden "?" or revealed text), chute, name plate; animated balls carrying numbers in and out; the box can show a short working line.
- `table`: two columns, rows added and filled one at a time, ✓/✗ marks.
- Rule cards (small `panel`s) that can be tested with ✓/✗ per pair.
- **New: `mapping`** — two labelled ovals (inputs, outputs) with items listed inside and arrows from inputs to outputs; arrows can be highlighted (e.g. red when one input has two arrows); used again in domain-and-range and composite-and-inverse-functions.
- `toggle`.

## Next up

`domain-and-range`: looks at which inputs a function may take and which outputs it actually produces.
