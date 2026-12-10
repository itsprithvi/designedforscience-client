---
id: conditional-probability-and-bayes
module: 11-statistics-and-probability
title: Conditional probability and Bayes' theorem
summary: A test is 90% accurate and you test positive. Count 1000 people and discover the real chance is about 8%.
level: advanced
minutes: 10
requires: [probability-trees]
curricula:
  [
    CBSE 12 Probability (conditional,
    Bayes),
    ISC 12,
    IGCSE 0580 Extended (conditional probability),
    GCSE Higher,
    IB DP AA SL/HL,
    A-level Maths,
    Common Core HSS-CP.A.3–5,
    HSS-CP.B.6
  ]
---

# Conditional probability and Bayes' theorem

## Why this matters

A rare illness affects 1 person in 100. A test for it is "90% accurate". You take the test and it says positive. Most people, including many doctors, guess you are about 90% likely to be ill. The real answer is about 8%. Counting 1000 imaginary people shows why, with no formula needed.

## Goals

1. Find a conditional probability by shrinking the whole to the given group (ticks at step 2)
2. See that P(A | B) and P(B | A) are different (ticks at step 3)
3. Use natural frequencies (1000 people) to sort a test's results (ticks at step 6)
4. Find P(ill | positive) and connect it to Bayes' theorem (ticks at step 8)
5. See how the answer depends on how rare the illness is (ticks at step 9)

## Misconceptions this lesson fixes

- **P(A | B) = P(B | A)** → P(football | cricket) $= \frac{8}{18}$ but P(cricket | football) $= \frac{8}{15}$; and P(positive | ill) = 90% but P(ill | positive) ≈ 8% (steps 3 and 8).
- **A positive result from a 90% accurate test means a 90% chance of illness** → with a rare illness, false positives from the many healthy people outnumber the true positives (step 7).

## Metrics (HUD)

| key      | label           | meaning                               |
| -------- | --------------- | ------------------------------------- |
| ill      | Ill             | people (of 1000) who have the illness |
| truePos  | True positives  | ill people who test positive          |
| falsePos | False positives | healthy people who test positive      |
| answer   | P(ill           | +)                                    | chance of being ill, given a positive test |

## Storyboard

### Step 1 · The test · problem

**Title:** You test positive. How worried should you be?

**Scene:** A test-strip icon showing "+". Fact cards: "1 in 100 people have the illness" · "If you are ill, the test is positive 90% of the time" · "If you are healthy, the test is negative 90% of the time". `text` q: "P(ill, given a positive test) = ?" tone `unknown`.

**Body:**

A rare illness affects 1 in every 100 people. A test for it gets the right answer 90% of the time, for ill people and for healthy people.

You take the test, and it comes back <b>positive</b>. What is the chance that you really have the illness?

**Changes:** `+ test strip and three fact cards`

**Metrics:** ill = ? · truePos = ? · falsePos = ? · answer = ?

### Step 2 · Given that · explore

**Title:** "Given that" shrinks the whole

**Scene:** Test cards slide to the corner. The class `venn` from the sets lesson returns: 30 students, cricket only 10, both 8, football only 7, neither 5. The cricket circle C lights up and everything outside it dims. The C circle becomes the new "whole": label "18 students". The overlap (8) glows inside it. `panel`: "P(F | C) $= \frac{8}{18} = \frac{4}{9}$".

**Body:**

Remember the class: 18 play cricket, 15 football, 8 both. Pick a <b>cricket player</b> at random. What is the chance they also play football?

Now the whole is only the 18 cricket players. 8 of them play football: $\frac{8}{18} = \frac{4}{9}$. This is a <b>conditional probability</b>, written P(F | C) and read "the probability of F <b>given</b> C".

**Callout (concept):** P(A | B) $= \dfrac{\text{number in both A and B}}{\text{number in B}}$. The given event B becomes the new whole. Dividing top and bottom by the total gives the same rule with probabilities: P(A | B) $= \dfrac{\text{P(A and B)}}{\text{P(B)}}$.

**Changes:** `+ class Venn diagram` · `~ cricket circle becomes the whole; rest dimmed` · `+ panel P(F | C) = 4/9`

**Metrics:** ill = ? · truePos = ? · falsePos = ? · answer = ?

### Step 3 · Flip it · insight

**Title:** Is P(C | F) the same?

**Scene:** The C circle dims; the F circle lights up as the new whole: "15 students". The same overlap of 8 glows. `panel` adds: "P(C | F) $= \frac{8}{15}$". Both fractions side by side: "$\frac{8}{18}$ vs $\frac{8}{15}$".

**Body:**

Swap the question: pick a <b>football player</b>. What is the chance they play cricket? The overlap is still 8, but now the whole is 15: P(C | F) $= \frac{8}{15}$.

Same overlap, different whole, different answer. The order inside P( | ) matters.

**Callout (warn):** P(A | B) and P(B | A) are usually <b>different</b>. Always ask: which group is the whole?

**Changes:** `~ football circle becomes the whole` · `+ P(C | F) = 8/15`

**Metrics:** ill = ? · truePos = ? · falsePos = ? · answer = ?

### Step 4 · 1000 people · explore

**Title:** Imagine 1000 people

**Scene:** Venn fades. A `grid` of 1000 small person icons (25 rows × 40 columns). 10 icons in the top-left corner (a 2 × 5 block) turn red, labelled "ill: 10". The other 990 stay grey, labelled "healthy: 990".

**Body:**

Percentages are hard to picture. Counting people is easier. Imagine <b>1000 people</b> taking the test.

1 in 100 has the illness, so 10 of the 1000 are ill. The other 990 are healthy. Already you can see how rare the illness is.

**Callout (tip):** Turning probabilities into counts of people like this is called using <b>natural frequencies</b>.

**Changes:** `− Venn` · `+ grid of 1000 people, 10 marked ill`

**Metrics:** ill = 10 · truePos = ? · falsePos = ? · answer = ?

### Step 5 · Test the ill · explore

**Title:** Test the 10 ill people

**Scene:** Of the 10 red icons, 9 get a "+" badge, 1 gets a "−" badge. A `tree` appears on the right: start → "ill 10" → "positive 9", "negative 1".

**Body:**

The test catches the illness 90% of the time. 90% of 10 ill people is <b>9</b>. They test positive, correctly. One ill person is missed and tests negative.

**Changes:** `+ test badges on the 10 ill people` · `+ tree branch: ill 10 → +9, −1`

**Metrics:** ill = 10 · truePos = 9 · falsePos = ? · answer = ?

### Step 6 · Test the healthy · explore

**Title:** Test the 990 healthy people

**Scene:** Among the 990 grey icons, 99 scattered icons get an orange "+" badge ("false positive"); 891 get "−". The tree adds: start → "healthy 990" → "positive 99", "negative 891". `panel`: "10% of 990 = 99".

**Body:**

The test is right for healthy people 90% of the time, so it is <b>wrong</b> 10% of the time. 10% of 990 is <b>99</b>.

These 99 healthy people test positive even though they are well. They are called <b>false positives</b>. The 9 ill people who tested positive are <b>true positives</b>.

**Changes:** `+ 99 false-positive badges among the healthy` · `+ tree branch: healthy 990 → +99, −891`

**Metrics:** ill = 10 · truePos = 9 · falsePos = 99 · answer = ?

### Step 7 · All the positives · predict

**Title:** You are one of the positives. Which group are you in?

**Scene:** Every icon without a "+" fades. Only the 108 positives remain, gathered into one block: 9 red (ill), 99 orange (healthy). Label: "everyone who tested positive: 108".

**Body:**

You tested positive, so you are one of these people. Everyone else no longer matters. Given a positive test, the positives are the new whole.

There are $9 + 99 = 108$ positives. Only 9 of them are ill.

**Changes:** `− everyone with a negative test` · `+ block of 108 positives (9 ill, 99 healthy)`

**Metrics:** ill = 10 · truePos = 9 · falsePos = 99 · answer = ?

**Interaction:** `predict`: "If you test positive, about how likely is it that you are ill?" Choices: "About 8%" (correct) · "About 90%" · "About 50%". Hints: "90%" → "Count the red people among all the positives." · "50%" → "Are there as many ill positives as healthy positives?"

### Step 8 · The answer · derive

**Title:** About 1 in 12, and Bayes' theorem

**Scene:** The block of 108 with its 9 red icons ringed. `panel`: "P(ill | +) $= \frac{9}{9 + 99} = \frac{9}{108} = \frac{1}{12} ≈ 8.3\%$" · "Bayes: P(ill | +) $= \dfrac{\text{P(+ | ill)} × \text{P(ill)}}{\text{P(+)}} = \dfrac{0.9 × 0.01}{0.108} ≈ 0.083$". Beside it, two labels compared: "P(+ | ill) = 90%" and "P(ill | +) ≈ 8.3%".

**Body:**

Only 9 of the 108 positives are ill: $\frac{9}{108} = \frac{1}{12}$, about <b>8.3%</b>. A positive result raised your chance from 1% to about 8%, but you are still very likely to be healthy.

The counts give a rule called <b>Bayes' theorem</b>. The top, $0.9 × 0.01$, is the true positives, 9 out of 1000. The bottom, P(+) $= \frac{108}{1000} = 0.108$, is all positives.

**Callout (warn):** P(positive | ill) = 90% is not P(ill | positive). They have different wholes: the 10 ill people versus the 108 positive people.

**Changes:** `+ answer ringed` · `+ panel with 9/108 and Bayes' theorem`

**Metrics:** ill = 10 · truePos = 9 · falsePos = 99 · answer = 8.3%

### Step 9 · How rare? · insight

**Title:** What if the illness were common?

**Scene:** A `slider` "how common the illness is" with stops 1%, 10%, 50%. The 1000-person grid and the counts update: 1% → ill 10, true + 9, false + 99, answer 8.3%; 10% → ill 100, true + 90, false + 90, answer 50%; 50% → ill 500, true + 450, false + 50, answer 90%.

**Body:**

The test stays the same. Only how common the illness is changes. Drag the slider.

When 1 in 10 people is ill, a positive means a 50% chance. When half are ill, it means 90%. The rarer the illness, the more the false positives from the huge healthy group swamp the true ones.

**Callout (insight):** This is why doctors often repeat a positive test, or test only people with symptoms. That changes the "whole" to a group where the illness is less rare.

**Changes:** `+ slider for how common the illness is` · `~ counts update`

**Metrics:** ill = 10 / 100 / 500 · truePos = 9 / 90 / 450 · falsePos = 99 / 90 / 50 · answer = 8.3% / 50% / 90%

**Interaction:** `slider` (1%, 10%, 50%): grid recolours; all four metrics update.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The tree of 1000: ill 10 → +9, −1; healthy 990 → +99, −891, with the 9 and 99 ringed together. `text` tone `result`: "P(ill | +) = 9/108 ≈ 8%".

**Body:**

- P(A | B) means "A, given B". B becomes the new whole.
- P(A | B) and P(B | A) are usually different.
- For tests, imagine 1000 people and count: true positives and false positives.
- P(ill | +) = true positives ÷ all positives.
- Bayes' theorem: P(A | B) $= \dfrac{P(B | A) × P(A)}{P(B)}$.

**Callout (next):** Next: repeat the same chance many times. How many successes should you expect? The binomial distribution.

**Changes:** `− slider and grid` · `+ final tree`

**Metrics:** ill = 10 · truePos = 9 · falsePos = 99 · answer = 8.3%

## Recap

- Conditional probability: P(A | B) = (number in A and B) ÷ (number in B).
- The order matters: P(A | B) ≠ P(B | A) in general.
- Natural frequencies (imagine 1000 people) make conditional problems countable.
- For a rare condition, most positive results can be false positives.
- Bayes' theorem: P(A | B) = P(B | A) × P(A) ÷ P(B).

## Practice

1. In the class, 18 play cricket and 8 of them also play football. What is P(football | cricket)? — **Answer:** $\frac{4}{9}$ — _Why:_ the whole is the 18 cricket players; $\frac{8}{18} = \frac{4}{9}$.
2. Of 100 students, 40 wear glasses, and 10 of those are left-handed. Find P(left-handed | glasses). — **Answer:** $\frac{1}{4}$ — _Why:_ the whole is the 40 with glasses; $\frac{10}{40} = \frac{1}{4}$.
3. P(A and B) = 0.12 and P(B) = 0.4. Find P(A | B). — **Answer:** 0.3 — _Why:_ $0.12 ÷ 0.4 = 0.3$.
4. A condition affects 2% of people. A test catches 95% of cases and gives a false positive for 5% of healthy people. Using 1000 people, find P(has condition | positive). — **Answer:** $\frac{19}{68} ≈ 28\%$ — _Why:_ 20 have it, 19 test positive; 980 healthy, 49 test positive; $\frac{19}{19 + 49} = \frac{19}{68}$.
5. In the lesson's illness (1%, 90% accurate both ways), someone tests positive on two separate tests, each independent of the other. Using 10 000 people, find P(ill | two positives). — **Answer:** 45% — _Why:_ 100 ill → 90 → 81 positive twice; 9900 healthy → 990 → 99 positive twice; $\frac{81}{81 + 99} = \frac{81}{180} = 0.45$.

## Visuals needed

- `venn`: reused from the sets lesson; one circle can become "the whole" while the rest dims.
- `grid`: 25 × 40 grid of 1000 person icons; icons can be coloured (ill/healthy) and badged (+/−); cells can fade and regroup into a compact block; recolours live from a slider.
- `tree`: two-level natural-frequency tree with counts on nodes.
- `panel`: conditional fractions and Bayes' theorem.
- Slider with fixed stops (1%, 10%, 50%) bound to prevalence.

## Next up

`binomial-distribution`: you will repeat one chance many times and count the successes, using trees and combinations.
