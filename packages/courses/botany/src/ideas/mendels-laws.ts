import type { Entity, Tone } from '@dfs/engine';
import { chromosome, punnett } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: Mendel's laws (dominant ≠ common or better; alleles don't blend).
 * Uses mendels-peas, monohybrid-cross, beyond-dominance.
 *
 * Facts checked: Mendel's F2 for stem length, 787 tall : 277 dwarf
 * (ratio 2.84 : 1; Mendel 1865, the standard table). Tall is dominant
 * over dwarf (Le / le). F1 of true-breeding tall × dwarf is all tall.
 * Snapdragon (Antirrhinum majus) red × white gives pink F1 and a
 * 1 red : 2 pink : 1 white F2 (incomplete dominance, NCERT Class 12 ch. 5).
 * Huntington's disease is autosomal dominant; prevalence about 5.7 per
 * 100,000 in Europe, North America and Australia (Pringsheim et al. 2012,
 * Mov Disord 27: 1083). Blood group O is recessive to A and B and is the
 * commonest ABO group in many countries. Independent assortment fails for
 * linked genes.
 *
 * Built from generic shapes: pea plants (stem + leaf pairs), snapdragon
 * flowers (petal ellipses), the "common idea" tag, the count bars.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 12): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A pea plant: a stem of height h on the soil at (x, base), with three pairs of leaves. */
function pea(
	p: string,
	x: number,
	base: number,
	h: number,
	o: { k?: number; alpha?: number } = {}
) {
	const k = o.k ?? 1;
	const alpha = o.alpha ?? 1;
	const tone: Tone = 'result';
	const e: Entities = {};
	e[`${p}st`] = segment(x, base, x, Math.round(base - h), { tone, width: 4, alpha });
	[0.3, 0.62, 0.92].forEach((f, i) => {
		const y = Math.round(base - h * f);
		const dx = Math.round(13 * k);
		e[`${p}l${i}`] = polygon(ell(x - dx, y, Math.round(12 * k), Math.round(5 * k)), {
			tone,
			fill: 0.5,
			width: 1.5,
			alpha
		});
		e[`${p}r${i}`] = polygon(ell(x + dx, y, Math.round(12 * k), Math.round(5 * k)), {
			tone,
			fill: 0.5,
			width: 1.5,
			alpha
		});
	});
	return e;
}

/** A dashed box marking a popular belief, not a fact. */
function tag(x: number, y: number, w: number, lines: string[]): Entities {
	const e: Entities = {
		tagBox: rect(x, y, w, 46 + lines.length * 24, {
			tone: 'error',
			fill: 0.06,
			width: 2,
			dashed: true
		}),
		tagHead: text(x + w / 2, y + 24, 'COMMON IDEA', { size: 14, tone: 'error' })
	};
	lines.forEach((l, i) => {
		e[`tag${i}`] = text(x + w / 2, y + 56 + i * 24, l, { size: 15, bold: false });
	});
	return e;
}

const TALL = 190;
const DWARF = 60;

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		q: text(400, 45, 'Cross a tall pea with a dwarf pea. What are the children like?', {
			size: 18
		}),
		soil: segment(40, 360, 530, 360, { tone: 'accent', width: 3 }),
		...pea('A', 110, 360, TALL),
		aL: text(110, 390, 'tall', { size: 16 }),
		x: text(185, 300, '×', { size: 28 }),
		...pea('B', 255, 360, DWARF),
		bL: text(255, 390, 'dwarf', { size: 16 }),
		arrow: segment(315, 300, 395, 300, { tone: 'muted', width: 3, arrow: 'end' }),
		...pea('C', 465, 360, 125, { alpha: 0.4 }),
		cL: text(465, 390, 'medium?', { size: 16, tone: 'unknown' }),
		...tag(560, 100, 215, [
			'Children are a blend',
			'of their parents.',
			'',
			'A dominant trait is',
			'the stronger, better,',
			'more common one.'
		])
	};
}

// ── Step 2 ───────────────────────────────────────────────────────────────────
function alleles(): Entities {
	return {
		chr: chromosome(170, 215, 'pair', { genes: [{ at: 0.3, text: 'T' }], genes2: ['t'] }),
		chrL: text(170, 345, 'one chromosome from each parent', { size: 14, bold: false }),
		chrL2: text(170, 368, 'T on one, t on the other', { size: 14, bold: false }),
		arrow: segment(255, 215, 320, 215, { tone: 'muted', width: 3, arrow: 'end' }),
		soil: segment(330, 360, 470, 360, { tone: 'accent', width: 3 }),
		...pea('A', 400, 360, TALL),
		aL: text(400, 390, 'Tt: tall', { size: 16 }),
		info: panel(
			525,
			95,
			250,
			['T: allele for tall', 't: allele for dwarf', 'TT → tall', 'Tt → tall', 'tt → dwarf'],
			{ title: 'One gene, two alleles', size: 16, lineH: 34, highlight: 3 }
		),
		note: text(650, 330, 'one T is enough', { size: 16, tone: 'result' }),
		note2: text(650, 355, 'to give a tall plant', { size: 15, bold: false })
	};
}

// ── Steps 3–4: crosses ───────────────────────────────────────────────────────
type Cross = 'P' | 'F1' | 'test';
const CROSSES: Record<
	Cross,
	{ parents: [string, string]; titles: [string, string]; name: string }
> = {
	P: { parents: ['TT', 'tt'], titles: ['tall TT', 'dwarf tt'], name: 'TT × tt' },
	F1: { parents: ['Tt', 'Tt'], titles: ['tall Tt', 'tall Tt'], name: 'Tt × Tt' },
	test: { parents: ['Tt', 'tt'], titles: ['tall Tt', 'dwarf tt'], name: 'Tt × tt' }
};

const kids = (c: Cross) => {
	const [a, b] = CROSSES[c].parents;
	const top = [a[0]!, a[1]!];
	const side = [b[0]!, b[1]!];
	const out: string[] = [];
	for (const r of side)
		for (const t of top)
			out.push(t === t.toUpperCase() ? t + r : r === r.toUpperCase() ? r + t : t + r);
	return out;
};

function cross(c: Cross, withParents: boolean) {
	const ks = kids(c);
	const tall = ks.filter((g) => g.includes('T')).length;
	const e: Entities = {
		p: punnett(300, 235, CROSSES[c].parents, {
			fill: 1,
			shade: ['tt'],
			shadeTone: 'given',
			titles: CROSSES[c].titles
		}),
		soil: segment(495, 330, 765, 330, { tone: 'accent', width: 3 }),
		kidsT: text(630, 70, 'the four boxes as plants', { size: 15, tone: 'muted', bold: false })
	};
	ks.forEach((g, i) => {
		const x = 530 + i * 67;
		Object.assign(e, pea(`O${i}`, x, 330, g.includes('T') ? 165 : 50, { k: 0.85 }));
		e[`g${i}`] = text(x, 355, g, { size: 16, tone: g.includes('T') ? 'result' : 'given' });
	});
	e.sum = text(630, 395, `${tall} tall : ${4 - tall} dwarf`, { size: 18 });
	if (withParents) {
		e.soilP = segment(40, 360, 165, 360, { tone: 'accent', width: 3 });
		Object.assign(e, pea('A', 70, 360, 165, { k: 0.85 }), pea('B', 140, 360, 50, { k: 0.85 }));
		e.aL = text(70, 385, 'TT', { size: 15 });
		e.bL = text(140, 385, 'tt', { size: 15 });
		e.pL = text(105, 410, 'parents', { size: 14, bold: false });
	}
	return {
		scene: { entities: e },
		metrics: { cross: CROSSES[c].name, ratio: `${tall} : ${4 - tall}` }
	};
}

// ── Step 5: Mendel's counts ──────────────────────────────────────────────────
function counts(): Entities {
	const base = 360;
	const hT = 250;
	const hD = Math.round((277 / 787) * hT);
	return {
		soil: segment(40, 360, 180, 360, { tone: 'accent', width: 3 }),
		...pea('O0', 110, 360, 165, { k: 0.85 }),
		f1L: text(110, 385, 'F1: Tt', { size: 15 }),
		f1L2: text(110, 408, 'self-pollinated', { size: 14, bold: false }),
		arrow: segment(185, 240, 265, 240, { tone: 'muted', width: 3, arrow: 'end' }),
		axis: segment(285, base, 575, base, { tone: 'ink', width: 2 }),
		barT: rect(305, base - hT, 100, hT, { tone: 'result', fill: 0.45, width: 2 }),
		barD: rect(455, base - hD, 100, hD, { tone: 'given', fill: 0.45, width: 2 }),
		barTL: text(355, base - hT - 18, '787 tall', { size: 17, tone: 'result' }),
		barDL: text(505, base - hD - 18, '277 dwarf', { size: 17, tone: 'given' }),
		f2: text(430, 390, 'F2 plants Mendel counted', { size: 15, bold: false }),
		r1: text(685, 110, '787 ÷ 277 ≈ 2.84', { size: 17 }),
		r2: text(685, 145, 'about 3 : 1', { size: 20, tone: 'result' }),
		dL: text(685, 245, 'the dwarfs were', { size: 15, bold: false }),
		dL2: text(685, 268, 'fully dwarf again', { size: 15, bold: false }),
		soilD: segment(615, 360, 760, 360, { tone: 'accent', width: 3 }),
		...pea('D1', 645, 360, 50, { k: 0.85 }),
		...pea('D2', 730, 360, 50, { k: 0.85 }),
		d1L: text(645, 385, 'F2 tt', { size: 14 }),
		d2L: text(730, 385, 'grandparent', { size: 14 })
	};
}

// ── Step 6: two fields ───────────────────────────────────────────────────────
function fields(): Entities {
	const e: Entities = {
		t1: text(213, 75, 'Field 1: tall is rare', { size: 17 }),
		t2: text(587, 75, 'Field 2: tall is common', { size: 17 }),
		s1: segment(40, 330, 385, 330, { tone: 'accent', width: 3 }),
		s2: segment(415, 330, 760, 330, { tone: 'accent', width: 3 }),
		div: segment(400, 70, 400, 380, { tone: 'muted', width: 1.5, dashed: true }),
		c1: text(213, 360, '1 tall in 10', { size: 16 }),
		c2: text(587, 360, '9 tall in 10', { size: 16 }),
		foot: text(400, 410, 'tall (T) is dominant in both fields', { size: 16, tone: 'result' })
	};
	for (let i = 0; i < 10; i++) {
		Object.assign(e, pea(`a${i}`, 60 + i * 34, 330, i === 4 ? 150 : 45, { k: 0.6 }));
		Object.assign(e, pea(`b${i}`, 434 + i * 34, 330, i === 6 ? 45 : 150, { k: 0.6 }));
	}
	return e;
}

// ── Step 7: snapdragons ──────────────────────────────────────────────────────
function snap(p: string, x: number, y: number, tone: Tone, fill: number): Entities {
	const e: Entities = {};
	for (let i = 0; i < 5; i++) {
		const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
		e[`${p}p${i}`] = polygon(
			ell(Math.round(x + Math.cos(a) * 17), Math.round(y + Math.sin(a) * 17), 14, 14),
			{ tone, fill, width: 2 }
		);
	}
	e[`${p}c`] = polygon(ell(x, y, 8, 8), { tone: 'given', fill: 0.7, width: 1.5 });
	return e;
}

function snapdragons(): Entities {
	const flowers: [string, Tone, number, string][] = [
		['RR', 'error', 0.85, 'red'],
		['Rr', 'error', 0.3, 'pink'],
		['Rr', 'error', 0.3, 'pink'],
		['rr', 'muted', 0.04, 'white']
	];
	const e: Entities = {
		top: text(400, 45, 'Snapdragons: pink × pink', { size: 18 }),
		p: punnett(220, 235, ['Rr', 'Rr'], {
			fill: 1,
			shade: ['Rr'],
			shadeTone: 'error',
			titles: ['pink Rr', 'pink Rr']
		}),
		ratio: text(605, 300, '1 red : 2 pink : 1 white', { size: 18 }),
		n1: text(605, 345, 'pink looks like a blend,', { size: 15, bold: false }),
		n2: text(605, 370, 'yet red and white come back', { size: 15, bold: false })
	};
	flowers.forEach(([g, tone, fill, name], i) => {
		const x = 470 + i * 90;
		Object.assign(e, snap(`f${i}`, x, 170, tone, fill));
		e[`fg${i}`] = text(x, 225, g, { size: 16 });
		e[`fn${i}`] = text(x, 248, name, { size: 14, bold: false });
	});
	return e;
}

const RULES = [
	'Alleles come in whole pieces: they never blend',
	'Each parent passes on one of its two, at random',
	'Dominant: shows when one copy is present',
	'Dominant ≠ common, ≠ stronger, ≠ better'
];

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['mendels-peas', 'monohybrid-cross', 'beyond-dominance'],
	lesson: {
		id: 'mendels-laws',
		title: 'Mendel’s laws: dominant doesn’t mean common',
		summary:
			'Dominant doesn’t mean stronger, better or more common, and children are not a blend of their parents. Cross some peas and see what Mendel really found.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what “dominant” really means', step: 2 },
			{ text: 'Work out a cross with a Punnett square', step: 4 },
			{ text: 'Explain how Mendel’s 3 : 1 shows alleles don’t blend', step: 5 },
			{ text: 'Tell dominance apart from how common a trait is', step: 6 }
		],
		metrics: [
			{ key: 'cross', label: 'Cross' },
			{ key: 'ratio', label: 'Tall : dwarf' }
		],
		steps: [
			{
				short: 'Common idea',
				chapter: 'problem',
				title: 'Mendel’s laws: what most people think',
				body: [
					'Most people remember Gregor Mendel and his peas, and two ideas from school. A <b>dominant</b> trait is the stronger or better one, so it is also the common one. And children are a mix of their parents, like two paints stirred together.',
					'So cross a tall pea plant with a dwarf one. Do you get medium plants?'
				],
				changes: ['+ a tall and a dwarf pea plant', '+ the common idea'],
				metrics: { cross: 'tall × dwarf', ratio: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What Mendel actually found',
				body: [
					'<b>Each parent passes on one of its two copies of a gene, the copies never blend, and a dominant copy shows whenever at least one is present.</b>',
					'The versions of a gene are called <b>alleles</b>. In peas, allele T gives a tall stem and t a dwarf one. A Tt plant has one of each and is tall: T is <b>dominant</b>, t is <b>recessive</b>.'
				],
				callout: {
					kind: 'insight',
					text: '“Dominant” only describes what shows in a plant with one copy of each allele. It says nothing about how common, strong or useful the allele is.'
				},
				changes: [
					'− the dwarf and the “medium” plant',
					'+ a chromosome pair with T and t',
					'+ the rules'
				],
				metrics: { cross: '—', ratio: '?' },
				scene: { entities: alleles() }
			},
			{
				short: 'Tall × dwarf',
				chapter: 'derive',
				title: 'Cross tall with dwarf',
				body: [
					'Mendel started with plants that bred true: tall ones that were TT and dwarf ones that were tt. Each pollen grain or egg cell carries one allele, so every child gets T from one parent and t from the other.',
					'This grid is a <b>Punnett square</b>. All four boxes are Tt, so all the children (the <b>F1</b>) are tall, not medium. The dwarf trait seems to have vanished.'
				],
				changes: [
					'− the chromosomes',
					'+ the parents TT and tt',
					'+ a Punnett square',
					'+ the F1 plants'
				],
				metrics: cross('P', true).metrics,
				scene: cross('P', true).scene
			},
			{
				short: 'Try the crosses',
				chapter: 'explore',
				title: 'Play with the crosses',
				body: [
					'Pick a cross. Along the top and side are the alleles each parent can pass on: half its pollen or eggs carry one, half the other. Each box is one equally likely child.',
					'Cross two F1 plants (Tt × Tt) and the dwarf comes back: on average <b>1 child in 4</b> is tt. Cross Tt with tt and you expect half tall, half dwarf.'
				],
				changes: ['− the parents', '~ the cross, as you choose'],
				interact: {
					kind: 'toggle',
					key: 'cross',
					label: 'Cross',
					value: 'F1',
					options: [
						{ value: 'P', label: 'TT × tt' },
						{ value: 'F1', label: 'Tt × Tt' },
						{ value: 'test', label: 'Tt × tt' }
					]
				},
				metrics: cross('F1', false).metrics,
				scene: cross('F1', false).scene,
				live: (v) => {
					const c = String(v.cross);
					return cross(c === 'P' || c === 'test' ? c : 'F1', false);
				}
			},
			{
				short: 'Mendel’s counts',
				chapter: 'derive',
				title: 'Mendel counted, and 3 : 1 appeared',
				body: [
					'Mendel let his F1 plants pollinate themselves. In the next generation (the <b>F2</b>) he counted 787 tall plants and 277 dwarf ones: about 2.84 to 1, close to the 3 : 1 the square predicts.',
					'The dwarfs were fully dwarf, like their grandparent, not half-dwarf. The t allele had been hidden in the F1, not diluted. This is the <b>law of segregation</b>: the two alleles separate when pollen and eggs form, one into each.'
				],
				callout: {
					kind: 'tip',
					text: 'Mendel’s second law, <b>independent assortment</b>, says genes for different traits are passed on independently. It holds for genes on different chromosomes, not for genes lying close together on the same one.'
				},
				changes: ['− the Punnett square', '+ an F1 plant', '+ Mendel’s F2 counts'],
				metrics: { cross: 'Tt × Tt', ratio: '787 : 277' },
				scene: { entities: counts() }
			},
			{
				short: 'Rare but dominant',
				chapter: 'explore',
				title: 'Dominant is not the same as common',
				body: [
					'How common an allele is depends on how many copies of it a population carries, not on dominance. T is dominant in both fields here, yet tall plants are rare in one and common in the other.',
					'In people, Huntington’s disease is caused by a dominant allele, yet it affects about 6 in every 100,000 people in Europe and North America. Extra fingers (polydactyly) is often inherited as a dominant trait, yet in most populations it is uncommon. Blood group O is recessive, yet in many countries it is the commonest blood group.'
				],
				changes: ['− the counts', '+ two fields of pea plants'],
				metrics: { cross: '—', ratio: '1 : 9 and 9 : 1' },
				scene: { entities: fields() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What Mendel’s laws do not say',
				body: [
					'Some traits do look blended. Cross red and white snapdragons and the F1 is pink: <b>incomplete dominance</b>. But cross two pinks and red and white flowers come back, 1 : 2 : 1. The alleles never blended; only their effects mixed in the pink plants.',
					'And a dominant allele does not damage or change a recessive one. The t in a Tt plant is passed on whole.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: “dominant means stronger, better or more common” and “children are a blend of their parents”. Truth: dominant only means it shows with one copy, and alleles are passed on whole. Also, most traits, such as human height, depend on many genes and the environment, so they don’t follow a neat 3 : 1.'
				},
				changes: ['− the fields', '+ a pink × pink snapdragon cross'],
				metrics: { cross: 'Rr × Rr', ratio: '1 : 2 : 1' },
				scene: { entities: snapdragons() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Genes come in versions called <b>alleles</b>; each parent passes on one of its two, and they never blend (<b>law of segregation</b>).</li><li><b>Dominant</b> means the allele shows when only one copy is present; Tt × Tt gives about 3 tall : 1 dwarf.</li><li>Mendel counted 787 tall : 277 dwarf, and the dwarfs came back fully dwarf.</li><li>Dominance says nothing about how common or how good a trait is.</li></ul>'
				],
				changes: ['− the snapdragons', '+ a Tt × Tt square', '+ the rules'],
				metrics: { cross: 'Tt × Tt', ratio: '3 : 1' },
				scene: {
					entities: {
						p: punnett(170, 235, ['Tt', 'Tt'], {
							fill: 1,
							shade: ['tt'],
							shadeTone: 'given',
							titles: ['tall Tt', 'tall Tt']
						}),
						rules: panel(320, 120, 455, RULES, { title: 'Mendel in four lines', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'An allele is dominant. What does that tell you about it?',
				choices: [
					{ text: 'It is carried by most of the population' },
					{ text: 'Its trait shows even when only one copy is present', correct: true },
					{ text: 'It makes the plant stronger or healthier' },
					{ text: 'It gradually changes the recessive allele into itself' }
				],
				explain:
					'Dominance is only about what shows in a plant with one copy of each allele; how common or useful the allele is is a separate question.'
			},
			{
				kind: 'choice',
				question: 'Two tall pea plants have a dwarf offspring. What must both parents have been?',
				choices: [
					{ text: 'TT, because tall is dominant' },
					{ text: 'One TT and one tt' },
					{ text: 'Tt, each carrying a hidden t', correct: true },
					{ text: 'It cannot happen: tall parents only have tall children' }
				],
				explain:
					'A dwarf child is tt, so it got one t from each parent, and tall parents with a t must be Tt.'
			},
			{
				kind: 'choice',
				question:
					'Pink snapdragons from a red × white cross are crossed with each other, and red and white flowers reappear. What does this show?',
				choices: [
					{ text: 'The red and white alleles stayed separate in the pink plants', correct: true },
					{ text: 'The alleles blended in the pink plants and then un-blended' },
					{ text: 'New mutations made red and white again' }
				],
				explain:
					'If the alleles had blended, all later plants would stay pink; red and white come back because each allele was passed on whole.'
			}
		]
	}
};

export default idea;
