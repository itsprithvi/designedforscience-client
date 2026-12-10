---
id: lesson-id # kebab-case, from README.md, never changes
module: NN-module-id
title: Lesson title as shown to learners
summary: One sentence that makes someone want to open it.
level: beginner # = the layer of its module: beginner | intermediate | advanced (curriculum/hooks/README.md)
minutes: 8
requires: [lesson-id, other-lesson-id] # from README.md
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE] # e.g. CBSE 11, ISC 11, TN HSC 1, A Level 9701 # approximate grade / syllabus mapping
---

# Lesson title

## Why this matters

The hook: a real situation or puzzle this lesson answers, in 2–3 sentences.

## Goals

1. Goal one (ticks at step N)
2. Goal two (ticks at step N)
3. Goal three (ticks at step N)

## Misconceptions this lesson fixes

- **Wrong idea** → how the lesson shows why it is wrong (step N).

## Metrics (HUD)

| key   | label | meaning               |
| ----- | ----- | --------------------- |
| start | Start | where the walk begins |

## Storyboard

### Step 1 · Short label · problem

**Title:** The question, in learner words

**Scene:** What is on the stage, using the visual vocabulary (`entityType` id, position/props in words). Say what is different from the previous step.

**Body:**

Paragraph one (learner-facing, final wording).

Paragraph two.

**Callout (concept):** Optional one-liner.

**Changes:** `+ something added` · `~ something changed` · `− something removed`

**Metrics:** start = ? · move = ? · end = ?

**Interaction:** Optional. `predict`: question, choices, correct answer, hint for each wrong choice. Or `slider`/`drag`/`toggle`/`tap`/`input` and exactly what updates.

### Step 2 · …

(6–10 steps. Last one is `recap`.)

## Recap

- One-line rule 1
- One-line rule 2

## Practice

1. Question (easy) — **Answer:** … — _Why:_ one-line worked solution.
2. …
3. …
4. …
5. Question (harder, word problem) — **Answer:** … — _Why:_ …

## Visuals needed

- `entityType`: what this lesson needs from it (props, behaviours). New entity types get a one-line spec.

## Next up

`next-lesson-id`: one sentence on how it builds on this one.
