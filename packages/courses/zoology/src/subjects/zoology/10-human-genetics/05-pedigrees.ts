import type { Entity, Tone } from '@dfs/engine';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `pedigrees`.
 * Facts: NCERT Class 12 ch. 4/5 pedigree analysis and symbols (square
 * male, circle female, shaded affected, mating line, double line for
 * consanguineous mating, offspring line, generations in Roman numerals);
 * autosomal dominant (myotonic dystrophy in NCERT; Huntington's disease)
 * and autosomal recessive (sickle-cell anaemia) patterns; X-linked
 * recessive (haemophilia, colour blindness). First cousins share about
 * 1/8 of their DNA from common ancestors. Bennett et al. 2002 (J Genet
 * Couns, NSGC): children of first cousins have an added risk of about
 * 1.7–2.8 percentage points over a background risk of about 3–4 % for a
 * serious birth defect or genetic condition; stated here as "roughly
 * 3 in 100 → roughly 5 or 6 in 100". Sibling of an affected child, unaffected,
 * with two carrier parents: chance of being a carrier = 2/3.
 * Built here from generic shapes: pedigree symbols (half-filled =
 * autosomal carrier, dot = X-linked carrier) and lines.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

function arc(cx: number, cy: number, r: number, a0: number, a1: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = a0 + ((a1 - a0) * i) / n;
		out.push(
			Math.round((cx + r * Math.cos(a)) * 10) / 10,
			Math.round((cy + r * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}
const oval = (cx: number, cy: number, r: number) => arc(cx, cy, r, 0, Math.PI * 2, 28).slice(0, -2);

// ── Pedigree pieces ─────────────────────────────────────────────────────────
type St = 'aff' | 'car' | 'xcar' | 'q';
interface P {
	id: string;
	sex: 'm' | 'f';
	x: number;
	y: number;
	st?: St;
	name?: string;
}

function person(p: P): Entities {
	const aff = p.st === 'aff';
	const st = { tone: (aff ? 'accent' : 'ink') as Tone, fill: aff ? 0.85 : 0.03, width: 2 };
	const out: Entities = {
		[p.id]: p.sex === 'm' ? rect(p.x - 15, p.y - 15, 30, 30, st) : polygon(oval(p.x, p.y, 16), st)
	};
	if (p.st === 'car')
		out[`${p.id}h`] =
			p.sex === 'm'
				? rect(p.x, p.y - 15, 15, 30, { tone: 'accent', fill: 0.85, width: 0 })
				: polygon(arc(p.x, p.y, 16, -Math.PI / 2, Math.PI / 2), {
						tone: 'accent',
						fill: 0.85,
						width: 0
					});
	if (p.st === 'xcar')
		out[`${p.id}d`] = polygon(arc(p.x, p.y, 5, 0, Math.PI * 2, 10), {
			tone: 'ink',
			fill: 1,
			width: 1
		});
	if (p.st === 'q') out[`${p.id}q`] = T(p.x, p.y, '?', 18, { tone: 'unknown' });
	if (p.name) out[`${p.id}n`] = T(p.x, p.y + 30, p.name, 14, { bold: false });
	return out;
}

/** Mating line (double if related), and lines down to the children. */
function family(id: string, a: P, b: P, kids: P[], related = false): Entities {
	const [l, r] = a.x < b.x ? [a, b] : [b, a];
	const out: Entities = { ...person(a), ...person(b) };
	if (related) {
		out[`${id}m`] = segment(l.x + 16, l.y - 3, r.x - 16, r.y - 3, { width: 2 });
		out[`${id}m2`] = segment(l.x + 16, l.y + 3, r.x - 16, r.y + 3, { width: 2 });
	} else out[`${id}m`] = segment(l.x + 16, l.y, r.x - 16, r.y, { width: 2 });
	if (!kids.length) return out;
	const mid = (a.x + b.x) / 2;
	const bar = kids[0]!.y - 38;
	out[`${id}v`] = segment(mid, a.y + (related ? 3 : 0), mid, bar, { width: 2 });
	const xs = kids.map((k) => k.x);
	const x0 = Math.min(mid, ...xs);
	const x1 = Math.max(mid, ...xs);
	if (x1 > x0) out[`${id}h`] = segment(x0, bar, x1, bar, { width: 2 });
	kids.forEach((k, i) => {
		out[`${id}k${i}`] = segment(k.x, bar, k.x, k.y - 16, { width: 2 });
		Object.assign(out, person(k));
	});
	return out;
}

const gens = (ys: number[]): Entities =>
	Object.fromEntries(
		ys.map((y, i) => [`gen${i}`, T(40, y, ['I', 'II', 'III', 'IV'][i]!, 16, { tone: 'muted' })])
	);

const p = (id: string, sex: 'm' | 'f', x: number, y: number, st?: St, name?: string): P => ({
	id,
	sex,
	x,
	y,
	st,
	name
});

// ── Scenes ──────────────────────────────────────────────────────────────────
/** The opening family: affected grandfather, unaffected children, affected grandchild. */
function opening(solved: boolean): Entities {
	const Y = [90, 200, 310];
	const gf = p('gf', 'm', 300, Y[0]!, 'aff');
	const gm = p('gm', 'f', 400, Y[0]!);
	const son = p('son', 'm', 250, Y[1]!);
	const dau = p('dau', 'f', 400, Y[1]!, solved ? 'car' : undefined);
	const hus = p('hus', 'm', 500, Y[1]!, solved ? 'car' : undefined);
	const c1 = p('c1', 'm', 370, Y[2]!);
	const c2 = p('c2', 'f', 450, Y[2]!, 'aff');
	const c3 = p('c3', 'm', 530, Y[2]!);
	return {
		...gens(Y),
		...family('a', gf, gm, [son, dau]),
		...family('b', dau, hus, [c1, c2, c3]),
		...(solved
			? { note: T(640, 200, 'both carriers', 16, { tone: 'accent' }) }
			: { q: T(660, 200, 'skipped?', 20, { tone: 'unknown' }) })
	};
}

function legend(): Entities {
	const rows: [P, string][] = [
		[p('l1', 'm', 120, 90), 'male'],
		[p('l2', 'f', 120, 145), 'female'],
		[p('l3', 'm', 120, 200, 'aff'), 'affected male'],
		[p('l4', 'f', 120, 255, 'aff'), 'affected female'],
		[p('l5', 'f', 120, 310, 'car'), 'carrier (half filled)'],
		[p('l6', 'f', 120, 365, 'xcar'), 'carrier of X-linked trait (dot)']
	];
	const out: Entities = {};
	rows.forEach(([q, s], i) => {
		Object.assign(out, person(q));
		out[`lt${i}`] = T(155, q.y, s, 16, { anchor: 'start', bold: false });
	});
	Object.assign(out, {
		m1: segment(470, 100, 560, 100, { width: 2 }),
		m1t: T(600, 100, 'mating', 16, { anchor: 'start', bold: false }),
		m2a: segment(470, 162, 560, 162, { width: 2 }),
		m2b: segment(470, 168, 560, 168, { width: 2 }),
		m2t: T(600, 165, 'related couple', 16, { anchor: 'start', bold: false }),
		o1: segment(515, 210, 515, 240, { width: 2 }),
		o2: segment(475, 240, 555, 240, { width: 2 }),
		o3: segment(475, 240, 475, 262, { width: 2 }),
		o4: segment(555, 240, 555, 262, { width: 2 }),
		o5: T(600, 232, 'children, oldest', 16, { anchor: 'start', bold: false }),
		o6: T(600, 254, 'on the left', 16, { anchor: 'start', bold: false }),
		g1: T(515, 330, 'I, II, III: generations', 16, { bold: false })
	});
	return out;
}

function recessive(): Entities {
	const Y = [100, 230, 350];
	return {
		...gens(Y),
		...family('a', p('a1', 'm', 250, Y[0]!, 'car'), p('a2', 'f', 350, Y[0]!), [
			p('a3', 'f', 200, Y[1]!, 'car'),
			p('a4', 'm', 300, Y[1]!)
		]),
		...family('b', p('a3', 'f', 200, Y[1]!, 'car'), p('b1', 'm', 120, Y[1]!, 'car'), [
			p('b2', 'm', 100, Y[2]!),
			p('b3', 'f', 170, Y[2]!, 'aff'),
			p('b4', 'm', 240, Y[2]!, 'aff')
		]),
		rules: panel(
			450,
			90,
			320,
			[
				'Two unaffected parents can',
				'have an affected child',
				'Often skips generations',
				'Sons and daughters equally'
			],
			{ title: 'Autosomal recessive', size: 16 }
		)
	};
}

function dominant(): Entities {
	const Y = [100, 230, 350];
	return {
		...gens(Y),
		...family('a', p('d1', 'm', 250, Y[0]!, 'aff'), p('d2', 'f', 350, Y[0]!), [
			p('d3', 'f', 150, Y[1]!, 'aff'),
			p('d4', 'm', 260, Y[1]!),
			p('d5', 'm', 360, Y[1]!, 'aff')
		]),
		...family('b', p('d3', 'f', 150, Y[1]!, 'aff'), p('d6', 'm', 80, Y[1]!), [
			p('d7', 'm', 80, Y[2]!, 'aff'),
			p('d8', 'f', 150, Y[2]!),
			p('d9', 'f', 220, Y[2]!, 'aff')
		]),
		rules: panel(
			450,
			90,
			320,
			[
				'Every affected person has',
				'an affected parent',
				'Seen in every generation',
				'Unaffected people rarely pass it on'
			],
			{ title: 'Autosomal dominant', size: 16 }
		)
	};
}

function xlinked(): Entities {
	const Y = [100, 230, 350];
	return {
		...gens(Y),
		...family('a', p('x1', 'm', 250, Y[0]!, 'aff'), p('x2', 'f', 350, Y[0]!), [
			p('x3', 'f', 200, Y[1]!, 'xcar'),
			p('x4', 'm', 300, Y[1]!)
		]),
		...family('b', p('x3', 'f', 200, Y[1]!, 'xcar'), p('x5', 'm', 120, Y[1]!), [
			p('x6', 'm', 100, Y[2]!, 'aff'),
			p('x7', 'f', 170, Y[2]!),
			p('x8', 'm', 240, Y[2]!)
		]),
		rules: panel(
			450,
			90,
			320,
			[
				'Mostly males affected',
				'Passed on by carrier mothers',
				'Never father to son',
				'Affected father: all daughters carry'
			],
			{ title: 'X-linked recessive', size: 16 }
		)
	};
}

function checklist(): Entities {
	return {
		t: table(
			50,
			70,
			[
				['If you see…', 'then…'],
				['two unaffected parents, affected child', 'recessive, not dominant'],
				['a father passing it to his son', 'not X-linked'],
				['an affected daughter, unaffected father', 'not X-linked recessive'],
				['mostly males, through unaffected mothers', 'suspect X-linked recessive']
			],
			{ colW: [440, 260], rowH: 46, header: true, size: 16 }
		)
	};
}

function siblingOdds(): Entities {
	return {
		...opening(true),
		odds: panel(560, 250, 215, ['each not affected', 'carrier chance: 2 in 3'], {
			title: 'Her two brothers',
			size: 15,
			highlight: 1
		})
	};
}

function cousins(): Entities {
	const Y = [70, 160, 250, 345];
	return {
		...gens(Y),
		...family('a', p('g1', 'm', 300, Y[0]!, 'car'), p('g2', 'f', 400, Y[0]!), [
			p('s1', 'm', 250, Y[1]!),
			p('s2', 'f', 450, Y[1]!)
		]),
		...family('b', p('s1', 'm', 250, Y[1]!), p('w1', 'f', 170, Y[1]!), [p('c1', 'm', 210, Y[2]!)]),
		...family('c', p('s2', 'f', 450, Y[1]!), p('h2', 'm', 530, Y[1]!), [p('c2', 'f', 490, Y[2]!)]),
		...family(
			'd',
			p('c1', 'm', 210, Y[2]!),
			p('c2', 'f', 490, Y[2]!),
			[p('k', 'm', 350, Y[3]!, 'q')],
			true
		),
		share: panel(
			580,
			200,
			195,
			['First cousins share', 'about 1/8 of their DNA', 'from the same', 'grandparents'],
			{
				size: 15
			}
		)
	};
}

function counselling(): Entities {
	return {
		c: panel(
			170,
			80,
			460,
			[
				'1. Draw the family tree, three generations or more',
				'2. Work out the likely pattern and the chances',
				'3. Explain tests: carrier, prenatal, newborn',
				'4. Support the family’s own decision'
			],
			{ title: 'What a genetic counsellor does', size: 17 }
		),
		n: T(400, 330, 'The counsellor informs; the family decides.', 18, { tone: 'accent' })
	};
}

function recapScene(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['Pattern', 'Clues in the tree'],
				['Autosomal recessive', 'skips generations; unaffected parents, affected child'],
				['Autosomal dominant', 'every generation; affected child has an affected parent'],
				['X-linked recessive', 'mostly males; carrier mothers; never father to son']
			],
			{ colW: [210, 470], rowH: 52, header: true, size: 16 }
		),
		n: T(400, 330, 'Related parents raise the chance of recessive conditions.', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'pedigrees',
	title: 'Reading a family tree like a geneticist',
	summary:
		'Squares, circles and shading turn a family’s history into evidence: dominant, recessive or X-linked, and what a counsellor can tell a couple.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['sex-linked-traits', 'blood-group-genetics'],
	metrics: [{ key: 'pattern', label: 'Pattern' }],
	goals: [
		{ text: 'Read standard pedigree symbols', step: 2 },
		{ text: 'Tell autosomal recessive, autosomal dominant and X-linked patterns apart', step: 6 },
		{ text: 'Work out carrier chances in a family', step: 7 },
		{ text: 'Explain why related parents raise the chance of recessive conditions', step: 8 }
	],
	steps: [
		{
			short: 'It skipped',
			chapter: 'problem',
			title: 'A condition skips a generation',
			body: [
				'A grandfather had a rare inherited condition. None of his children had it. Then one of his granddaughters was born with it.',
				'Where was the condition hiding for a generation, and what does that tell you about how it is inherited? A family tree drawn the standard way, a <b>pedigree</b>, is how geneticists answer.'
			],
			changes: ['+ a three-generation family tree', '+ an affected grandfather and granddaughter'],
			metrics: { pattern: '?' },
			scene: { entities: opening(false) }
		},
		{
			short: 'The symbols',
			chapter: 'explore',
			title: 'The alphabet of a pedigree',
			body: [
				'Squares are males and circles are females. A filled symbol is a person with the condition. A horizontal line joins a couple; a line down from it leads to their children, oldest on the left.',
				'Half-filled symbols mark <b>carriers</b> of a recessive allele, and a dot marks a carrier of an X-linked one. In a real family carriers are often unknown until someone is tested.'
			],
			changes: ['− the family', '+ the symbol key'],
			metrics: { pattern: '?' },
			scene: { entities: legend() }
		},
		{
			short: 'Recessive',
			chapter: 'derive',
			title: 'Pattern 1: autosomal recessive',
			body: [
				'A recessive condition shows only with two copies. Two parents can each carry one copy, look completely unaffected, and still have an affected child: each child has a 1 in 4 chance.',
				'So recessive conditions <b>skip generations</b> and appear "out of nowhere", in sons and daughters alike. Sickle-cell anaemia and thalassaemia follow this pattern.'
			],
			changes: ['− the key', '+ a recessive family tree', '+ its rules'],
			metrics: { pattern: 'recessive' },
			scene: { entities: recessive() }
		},
		{
			short: 'Dominant',
			chapter: 'derive',
			title: 'Pattern 2: autosomal dominant',
			body: [
				'A dominant condition shows with one copy. So <b>every affected person has an affected parent</b>, and it appears in every generation. An affected parent with one copy passes it to each child with a 1 in 2 chance.',
				'People who never develop the condition usually do not carry it and cannot pass it on. Huntington’s disease and myotonic dystrophy follow this pattern; Huntington’s often shows only in middle age, so a young adult may carry it without symptoms.'
			],
			changes: ['− the recessive tree', '+ a dominant family tree', '+ its rules'],
			metrics: { pattern: 'dominant' },
			scene: { entities: dominant() }
		},
		{
			short: 'X-linked',
			chapter: 'derive',
			title: 'Pattern 3: X-linked recessive',
			body: [
				'You met this one with colour blindness and haemophilia. Mostly <b>males</b> are affected; the allele passes through carrier mothers; and it is <b>never passed from father to son</b>, because a father gives his son a Y.',
				'An affected father makes every daughter a carrier.'
			],
			changes: ['− the dominant tree', '+ an X-linked family tree', '+ its rules'],
			metrics: { pattern: 'X-linked' },
			scene: { entities: xlinked() }
		},
		{
			short: 'Ruling out',
			chapter: 'technique',
			title: 'Read it like a detective',
			body: [
				'Geneticists often work by ruling patterns out. One affected child of two unaffected parents rules out a fully dominant condition. A son who inherits the condition from his affected father rules out X-linked inheritance.',
				'With several clues together, usually only one pattern fits. Real trees can be harder: small families, adopted relatives, or a brand-new mutation.'
			],
			callout: {
				kind: 'warn',
				text: 'A pedigree gives chances, not certainties. A 1 in 4 chance can produce no affected children in a family of three, or three in a row.'
			},
			changes: ['− the tree', '+ a checklist of clues'],
			metrics: { pattern: '?' },
			scene: { entities: checklist() }
		},
		{
			short: 'Back to the family',
			chapter: 'technique',
			title: 'Solving the opening tree',
			body: [
				'The granddaughter is affected but both her parents are not, so the condition is <b>recessive</b>. Her mother must be a carrier: her own father, the affected grandfather, gave her one copy. Her father must be a carrier too.',
				'Each of her unaffected brothers has a <b>2 in 3 chance</b> of being a carrier. Of the four equally likely outcomes, one (affected) is ruled out for them, and two of the remaining three are carriers.'
			],
			changes: [
				'~ the opening tree returns',
				'~ both parents marked as carriers',
				'+ the brothers’ carrier chance'
			],
			metrics: { pattern: 'recessive' },
			scene: { entities: siblingOdds() }
		},
		{
			short: 'Related parents',
			chapter: 'insight',
			title: 'Why cousin marriage raises the odds',
			body: [
				'Marriage between relatives, such as cousins, is a long-standing and valued tradition in many communities, in parts of South India and across the world. First cousins share about <b>1/8 of their DNA</b> from the same grandparents.',
				'So if one grandparent carried a rare recessive allele, both cousins may have inherited it. Most children of cousin couples are healthy; studies suggest the chance of a serious birth defect or genetic condition rises from <b>roughly 3 in 100 to roughly 5 or 6 in 100</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A double line in a pedigree marks a couple who are blood relatives (a consanguineous mating).'
			},
			changes: ['− the opening tree', '+ a four-generation tree with cousin parents (double line)'],
			metrics: { pattern: 'recessive' },
			scene: { entities: cousins() }
		},
		{
			short: 'Counselling',
			chapter: 'insight',
			title: 'What a genetic counsellor does',
			body: [
				'A family worried about an inherited condition can meet a <b>genetic counsellor</b>, a professional trained in genetics and in talking with families. They draw the pedigree, estimate the chances and explain which tests exist.',
				'The decisions about marriage, pregnancy or testing stay with the family. Good counselling informs without judging.'
			],
			changes: ['− the tree', '+ the counsellor’s four tasks'],
			metrics: { pattern: 'recessive' },
			scene: { entities: counselling() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>pedigree</b> uses squares (male), circles (female) and shading (affected) across numbered generations.</li><li><b>Autosomal recessive</b>: skips generations; unaffected carrier parents can have an affected child.</li><li><b>Autosomal dominant</b>: every generation; each affected person has an affected parent.</li><li><b>X-linked recessive</b>: mostly males, through carrier mothers, never father to son.</li><li>Related parents (a <b>consanguineous</b> mating) are more likely to share the same rare recessive allele.</li><li>Exam terms: pedigree analysis, proband (the first person in a family found to have the condition), carrier, consanguinity, genetic counselling.</li></ul>',
				'So what: when a doctor asks about your relatives’ health, they are drawing this tree in their head.'
			],
			callout: {
				kind: 'next',
				text: 'Next: sickle cell, thalassaemia and Down syndrome: what goes wrong, and why some disease alleles stay common.'
			},
			changes: ['− the counsellor card', '+ the three patterns side by side'],
			metrics: { pattern: 'all three' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'In a family with a rare condition, an affected father passes it to his son. Which pattern can you rule out?',
			choices: [
				{ text: 'Autosomal dominant' },
				{ text: 'Autosomal recessive' },
				{ text: 'X-linked recessive', correct: true }
			],
			explain:
				'A father passes his Y, not his X, to his son, so an X-linked allele cannot go from father to son.'
		},
		{
			kind: 'choice',
			question:
				'A condition appears in every generation, and every affected person has an affected parent. It is most likely…',
			choices: [
				{ text: 'autosomal recessive' },
				{ text: 'autosomal dominant', correct: true },
				{ text: 'caused by related parents' },
				{ text: 'X-linked recessive, because men are affected' }
			],
			explain: 'A dominant allele shows with one copy, so it cannot hide in an unaffected parent.'
		},
		{
			kind: 'choice',
			question:
				'Two unaffected parents have a child with a recessive condition. What is the chance their next child is affected?',
			choices: [
				{ text: 'None: lightning does not strike twice' },
				{ text: '1 in 2' },
				{ text: '1 in 4', correct: true },
				{ text: 'Certain, now they know they are carriers' }
			],
			explain:
				'Both parents must be carriers, and each child independently has a 1 in 4 chance of getting two copies.'
		},
		{
			kind: 'choice',
			question:
				'Why are recessive conditions more likely in children of cousins than of unrelated parents?',
			choices: [
				{ text: 'Cousin marriage creates new mutations' },
				{
					text: 'Cousins may both have inherited the same rare allele from shared grandparents',
					correct: true
				},
				{ text: 'Recessive alleles become dominant in related families' }
			],
			explain:
				'Shared ancestors mean a shared chance of carrying the same rare allele; the alleles themselves do not change.'
		}
	]
};

export default lesson;
