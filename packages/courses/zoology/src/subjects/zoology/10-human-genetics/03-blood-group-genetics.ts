import type { Entity, Tone } from '@dfs/engine';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `blood-group-genetics`.
 * Facts (NCERT Class 11 ch. 18 table of ABO groups; Class 12 ch. 4/5
 * multiple alleles and codominance; Campbell): group A has A antigen on red
 * cells and anti-B in plasma; B: B antigen, anti-A; AB: both antigens, no
 * antibodies; O: neither antigen, both antibodies. O red cells can be given
 * to all ABO groups and AB patients can receive red cells of any ABO
 * group; in practice the same group is given after cross-matching. Gene I
 * (the ABO gene, on chromosome 9) has three alleles Iᴬ, Iᴮ, i; Iᴬ and
 * Iᴮ are codominant, both dominant over i; six genotypes, four groups.
 * Bombay phenotype (hh, no H substance) found in Bombay (Mumbai) in 1952
 * (Bhende et al.): such people test as O but may pass on I^A or I^B.
 * Rh: Rh-positive people have the D antigen; Rh positive is dominant.
 * Rh-negative mother, Rh-positive foetus: the mother can be sensitised
 * by foetal blood, usually at delivery; anti-Rh (anti-D) antibodies in a
 * later pregnancy can cross the placenta and destroy foetal red cells:
 * haemolytic disease of the newborn (erythroblastosis fetalis). Prevented
 * by giving the mother anti-D antibodies soon after delivery (NCERT), and
 * often also during pregnancy.
 * Built here from generic shapes: red cells with antigens, Y-shaped
 * antibodies, clumping, a Punnett grid with I^A/I^B/i (the kit's punnett
 * takes letter genotypes only), and the pregnancy panels.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

type Ag = 'A' | 'B' | 'D';
/** A red cell with antigen markers round its edge: A triangles, B squares, D dots. */
function rbc(p: string, x: number, y: number, ags: Ag[], r = 34): Entities {
	const out: Entities = {
		[`${p}c`]: polygon(oval(x, y, r, r), { tone: 'error', fill: 0.3, width: 2 }),
		[`${p}i`]: polygon(oval(x, y, r * 0.45, r * 0.45), { tone: 'error', fill: 0.12, width: 1 })
	};
	if (!ags.length) return out;
	const n = 8;
	for (let i = 0; i < n; i++) {
		const ag = ags[i % ags.length]!;
		const a = (i / n) * Math.PI * 2 + 0.2;
		const cx = x + (r + 6) * Math.cos(a);
		const cy = y + (r + 6) * Math.sin(a);
		const id = `${p}a${i}`;
		if (ag === 'A')
			out[id] = polygon([cx, cy - 6, cx + 6, cy + 5, cx - 6, cy + 5], {
				tone: 'given',
				fill: 0.9,
				width: 1
			});
		else if (ag === 'B')
			out[id] = rect(cx - 5, cy - 5, 10, 10, { tone: 'teal', fill: 0.9, width: 1 });
		else out[id] = polygon(oval(cx, cy, 5, 5, 10), { tone: 'unknown', fill: 0.9, width: 1 });
	}
	return out;
}

/** A Y-shaped antibody with its stem end at (x, y), pointing at angle `deg` (0 = arms up). */
function antibody(p: string, x: number, y: number, deg: number, tone: Tone = 'blue'): Entities {
	const a = (deg * Math.PI) / 180;
	const rot = (dx: number, dy: number): [number, number] => [
		x + dx * Math.cos(a) - dy * Math.sin(a),
		y + dx * Math.sin(a) + dy * Math.cos(a)
	];
	const fork = rot(0, -14);
	const l = rot(-9, -24);
	const r = rot(9, -24);
	return {
		[`${p}s`]: segment(x, y, fork[0], fork[1], { width: 3, tone }),
		[`${p}l`]: segment(fork[0], fork[1], l[0], l[1], { width: 3, tone }),
		[`${p}r`]: segment(fork[0], fork[1], r[0], r[1], { width: 3, tone })
	};
}

/** A Punnett-style grid with free text in each cell. */
function grid(
	cx: number,
	cy: number,
	top: string[],
	side: string[],
	cells: string[][],
	shade: [number, number][] = [],
	c = 76
): Entities {
	const W = top.length * c;
	const H = side.length * c;
	const x0 = cx - W / 2;
	const y0 = cy - H / 2;
	const out: Entities = {};
	top.forEach((g, k) => {
		out[`gt${k}`] = polygon(oval(x0 + k * c + c / 2, y0 - 28, 20, 20), {
			tone: 'error',
			fill: 0.15,
			width: 1.6
		});
		out[`gtt${k}`] = T(x0 + k * c + c / 2, y0 - 28, g, 16, { tone: 'error' });
	});
	side.forEach((g, r) => {
		out[`gs${r}`] = polygon(oval(x0 - 28, y0 + r * c + c / 2, 20, 20), {
			tone: 'blue',
			fill: 0.15,
			width: 1.6
		});
		out[`gst${r}`] = T(x0 - 28, y0 + r * c + c / 2, g, 16, { tone: 'blue' });
	});
	side.forEach((_, r) =>
		top.forEach((_, k) => {
			const on = shade.some(([a, b]) => a === r && b === k);
			out[`c${r}${k}`] = rect(x0 + k * c, y0 + r * c, c, c, {
				tone: on ? 'accent' : 'muted',
				fill: on ? 0.25 : 0.04,
				width: 1.6
			});
			const [g, ph] = cells[r]![k]!.split('|');
			out[`ct${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 - 11, g!, 16);
			out[`cp${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 + 14, ph ?? '', 15, {
				tone: 'accent'
			});
		})
	);
	return out;
}

const IA = 'Iᴬ';
const IB = 'Iᴮ';
const I0 = 'i';

// ── Scenes ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		bagA: rect(70, 90, 90, 120, { tone: 'error', fill: 0.3, width: 2 }),
		bagAL: T(115, 150, 'A', 26),
		bagB: rect(190, 90, 90, 120, { tone: 'error', fill: 0.3, width: 2 }),
		bagBL: T(235, 150, 'B', 26),
		patient: T(175, 270, 'patient, group B', 16),
		a: arrow(175, 222, 175, 250, 'muted'),
		q1: T(175, 310, 'Which bag is safe?', 17, { tone: 'unknown' }),
		div: segment(400, 70, 400, 380, { width: 1.5, tone: 'muted', dashed: true }),
		mum: T(520, 110, 'mother O', 17),
		dad: T(680, 110, 'father O', 17),
		line: segment(560, 110, 640, 110, { width: 2 }),
		down: segment(600, 110, 600, 190, { width: 2 }),
		kid: T(600, 215, 'child A ?', 20, { tone: 'unknown' }),
		q2: T(600, 280, 'Can this happen?', 17, { tone: 'unknown' })
	};
}

function fourCells(): Entities {
	const groups: [string, Ag[], string][] = [
		['A', ['A'], 'anti-B'],
		['B', ['B'], 'anti-A'],
		['AB', ['A', 'B'], 'none'],
		['O', [], 'anti-A, anti-B']
	];
	const out: Entities = {
		h1: T(70, 95, 'group', 15, { anchor: 'start', tone: 'muted' }),
		h2: T(70, 250, 'in plasma', 15, { anchor: 'start', tone: 'muted' })
	};
	groups.forEach(([g, ags, anti], i) => {
		const x = 215 + i * 160;
		out[`g${i}`] = T(x, 95, g, 22);
		Object.assign(out, rbc(`r${i}`, x, 165, ags));
		out[`p${i}`] = T(x, 250, anti, 16, { tone: 'blue' });
	});
	out.k1 = polygon([200, 330, 208, 344, 192, 344], { tone: 'given', fill: 0.9, width: 1 });
	out.k1t = T(220, 338, 'A antigen', 15, { anchor: 'start', bold: false });
	out.k2 = rect(395, 332, 12, 12, { tone: 'teal', fill: 0.9, width: 1 });
	out.k2t = T(420, 338, 'B antigen', 15, { anchor: 'start', bold: false });
	out.rule = T(400, 395, 'Your plasma has antibodies against the antigen you lack.', 17);
	return out;
}

function clumping(): Entities {
	const out: Entities = {
		title: T(400, 60, 'Group A red cells given to a group B patient', 17),
		...rbc('d0', 280, 190, ['A'], 30),
		...rbc('d1', 360, 165, ['A'], 30),
		...rbc('d2', 345, 250, ['A'], 30),
		...rbc('d3', 430, 220, ['A'], 30),
		...antibody('y0', 318, 176, -70),
		...antibody('y1', 395, 192, 120),
		...antibody('y2', 312, 222, 210),
		...antibody('y3', 384, 238, -40),
		lab: T(400, 335, 'the patient’s anti-A antibodies grab A cells and stick them together', 16),
		lab2: T(400, 362, 'clumping (agglutination), then the cells burst', 16, { tone: 'error' })
	};
	out.key = T(620, 150, 'Y = antibody', 15, { tone: 'blue' });
	return out;
}

function donorTable(): Entities {
	return {
		t: table(
			110,
			80,
			[
				['Patient', 'Can receive red cells from'],
				['A', 'A, O'],
				['B', 'B, O'],
				['AB', 'A, B, AB, O  (universal recipient)'],
				['O', 'O only'],
				['Any group', 'O  (universal donor)']
			],
			{ colW: [150, 430], rowH: 46, header: true, size: 17, highlightRow: 5 }
		),
		note: T(400, 390, 'Real practice: give the same group, after a cross-match test.', 17, {
			tone: 'accent'
		})
	};
}

function alleleTable(): Entities {
	return {
		t: table(
			70,
			80,
			[
				['Genotype', 'Red-cell antigen', 'Blood group'],
				[`${IA}${IA}  or  ${IA}${I0}`, 'A', 'A'],
				[`${IB}${IB}  or  ${IB}${I0}`, 'B', 'B'],
				[`${IA}${IB}`, 'A and B', 'AB'],
				[`${I0}${I0}`, 'none', 'O']
			],
			{ colW: [220, 190, 150], rowH: 50, header: true, size: 17, highlightRow: 3 }
		),
		side: panel(640, 80, 140, [`${IA}: A`, `${IB}: B`, `${I0}: none`], {
			title: '3 alleles',
			size: 16
		})
	};
}

type Cross = 'AxB' | 'OxO' | 'ABxO';
const CROSSES: Record<
	Cross,
	{ top: string[]; side: string[]; cells: string[][]; title: string; result: string }
> = {
	AxB: {
		top: [IA, I0],
		side: [IB, I0],
		cells: [
			[`${IA}${IB}|AB`, `${IB}${I0}|B`],
			[`${IA}${I0}|A`, `${I0}${I0}|O`]
		],
		title: `mother A (${IA}${I0}) × father B (${IB}${I0})`,
		result: 'A, B, AB and O: 1 in 4 each'
	},
	OxO: {
		top: [I0, I0],
		side: [I0, I0],
		cells: [
			[`${I0}${I0}|O`, `${I0}${I0}|O`],
			[`${I0}${I0}|O`, `${I0}${I0}|O`]
		],
		title: `mother O (${I0}${I0}) × father O (${I0}${I0})`,
		result: 'every child O'
	},
	ABxO: {
		top: [IA, IB],
		side: [I0, I0],
		cells: [
			[`${IA}${I0}|A`, `${IB}${I0}|B`],
			[`${IA}${I0}|A`, `${IB}${I0}|B`]
		],
		title: `mother AB (${IA}${IB}) × father O (${I0}${I0})`,
		result: 'A or B, never AB or O'
	}
};

function crossScene(k: Cross) {
	const c = CROSSES[k];
	const shade: [number, number][] =
		k === 'AxB'
			? [
					[1, 1],
					[0, 0]
				]
			: [];
	return {
		scene: {
			entities: {
				title: T(400, 55, c.title, 17),
				...grid(300, 230, c.top, c.side, c.cells, shade),
				res: panel(500, 150, 270, [c.result], { title: 'Children', size: 16 })
			}
		}
	};
}

function bombay(): Entities {
	return {
		...grid(250, 230, [I0, I0], [I0, I0], CROSSES.OxO.cells),
		title: T(250, 90, 'O × O: every square is O', 17),
		note: panel(
			470,
			120,
			300,
			[
				'An A child from two O parents:',
				'almost never expected',
				'Rare exception: Bombay group',
				'(found in Mumbai, 1952)'
			],
			{ title: 'The opening question', size: 16, highlight: 2 }
		)
	};
}

function rh(stage: 0 | 1): Entities {
	const out: Entities = {
		l1: T(210, 60, 'First Rh+ pregnancy', 17),
		l2: T(590, 60, 'Next Rh+ pregnancy', 17),
		div: segment(400, 80, 400, 380, { width: 1.5, tone: 'muted', dashed: true }),
		m1: polygon(oval(210, 220, 130, 120), { tone: 'accent', fill: 0.06, width: 2 }),
		f1: polygon(oval(210, 225, 55, 50), { tone: 'error', fill: 0.15, width: 2 }),
		f1L: T(210, 225, 'baby Rh+', 15),
		m1L: T(210, 360, 'mother Rh−', 16),
		m2: polygon(oval(590, 220, 130, 120), { tone: 'accent', fill: 0.06, width: 2 }),
		f2: polygon(oval(590, 225, 55, 50), { tone: 'error', fill: stage ? 0.05 : 0.15, width: 2 }),
		f2L: T(590, 225, 'baby Rh+', 15),
		m2L: T(590, 360, 'mother Rh−, now with anti-D', 16),
		n1: T(210, 395, 'at birth, baby cells enter her blood', 15, { tone: 'muted' }),
		n2: T(590, 395, 'antibodies cross and attack baby’s red cells', 15, { tone: 'error' })
	};
	[
		[130, 140, 210],
		[300, 160, 40],
		[600, 130, 150],
		[700, 230, 255],
		[490, 290, 60],
		[520, 150, 120]
	].forEach(([x, y, d], i) => {
		if (i < 2) Object.assign(out, rbc(`b${i}`, x!, y!, ['D'], 12));
		else Object.assign(out, antibody(`y${i}`, x!, y!, d!));
	});
	if (stage) {
		out.ar1 = arrow(658, 210, 640, 220, 'blue', 2.5);
		out.ar2 = arrow(530, 155, 552, 190, 'blue', 2.5);
	}
	return out;
}

function recapScene(): Entities {
	return {
		t: table(
			50,
			70,
			[
				['Group', 'Genotypes', 'Antigen', 'Antibodies'],
				['A', `${IA}${IA}, ${IA}${I0}`, 'A', 'anti-B'],
				['B', `${IB}${IB}, ${IB}${I0}`, 'B', 'anti-A'],
				['AB', `${IA}${IB}`, 'A, B', 'none'],
				['O', `${I0}${I0}`, 'none', 'anti-A, anti-B']
			],
			{ colW: [100, 200, 130, 200], rowH: 46, header: true, size: 17 }
		),
		rh: T(400, 340, 'Rh+ (D antigen) is dominant; an Rh− mother may need anti-D', 16),
		o: T(
			400,
			372,
			'O red cells: anyone. AB patient: any red cells. Practice: match and cross-match.',
			15,
			{
				tone: 'accent'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'blood-group-genetics',
	title: 'ABO and Rh: three alleles and safe transfusions',
	summary:
		'Why a wrong blood bag can kill, how one gene with three alleles gives four blood groups, and how a simple injection protects Rh-positive babies.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['chromosomes-and-karyotype', 'blood-in-detail'],
	metrics: [
		{ key: 'alleles', label: 'ABO alleles' },
		{ key: 'genotypes', label: 'Genotypes' },
		{ key: 'groups', label: 'Blood groups' }
	],
	goals: [
		{ text: 'Link each ABO group to its red-cell antigens and plasma antibodies', step: 2 },
		{ text: 'Explain why a mismatched transfusion is dangerous and who can give to whom', step: 4 },
		{ text: 'Use multiple alleles and codominance to predict children’s blood groups', step: 6 },
		{ text: 'Explain Rh incompatibility in pregnancy and how it is prevented', step: 8 }
	],
	steps: [
		{
			short: 'Which bag?',
			chapter: 'problem',
			title: 'Why can’t anyone give blood to anyone?',
			body: [
				'A patient with blood group B needs a transfusion. A bag of group A blood would save time, but it could kill. A bag of group O would usually be fine.',
				'And a puzzle families sometimes bring to a doctor: <b>can two parents with group O have a child with group A</b>?'
			],
			changes: ['+ two blood bags and a patient', '+ two O parents and a child marked A'],
			metrics: { alleles: '?', genotypes: '?', groups: 4 },
			scene: { entities: opening() }
		},
		{
			short: 'Antigens',
			chapter: 'explore',
			title: 'Markers on the red cells',
			body: [
				'Red blood cells carry sugar-tipped markers on their surface called <b>antigens</b>. Group A cells carry the A antigen, group B cells the B antigen, AB cells both, and O cells neither.',
				'Your plasma carries <b>antibodies</b> against the ABO antigens you do not have. Group A plasma has anti-B; group B has anti-A; AB has neither; O has both.'
			],
			callout: {
				kind: 'concept',
				text: 'An antigen is anything your immune system can recognise. An antibody is a Y-shaped protein that grips one particular antigen.'
			},
			changes: [
				'− bags and family',
				'+ the four kinds of red cell',
				'+ the antibodies in each plasma'
			],
			metrics: { alleles: '?', genotypes: '?', groups: 4 },
			scene: { entities: fourCells() }
		},
		{
			short: 'Clumping',
			chapter: 'derive',
			title: 'What goes wrong in a mismatch',
			body: [
				'Give group A cells to a group B patient, and the patient’s anti-A antibodies meet them at once. Each Y-shaped antibody has two arms, so it can grip two cells and stick them together. The cells <b>clump</b> and burst.',
				'Clumps can block small vessels, and the freed contents of burst cells can harm the kidneys. This is why a transfusion reaction is an emergency.'
			],
			changes: ['− the four cells', '+ A cells clumped by anti-A antibodies'],
			metrics: { alleles: '?', genotypes: '?', groups: 4 },
			scene: { entities: clumping() }
		},
		{
			short: 'Who gives to whom',
			chapter: 'insight',
			title: 'The donor rules',
			body: [
				'What matters most is whether the patient’s antibodies attack the <b>donor’s red cells</b>. O cells carry no A or B antigen, so no ABO antibody can grab them: O is the <b>universal donor</b> of red cells. An AB patient has no anti-A or anti-B, so AB is the <b>universal recipient</b>.',
				'Hospitals still give the same group whenever possible and mix a drop of donor and patient blood first, a <b>cross-match</b>, because there are other, rarer markers too.'
			],
			callout: {
				kind: 'warn',
				text: '"Universal donor" applies to packed red cells. Group O plasma contains anti-A and anti-B, so O plasma is not safe for everyone.'
			},
			changes: ['− the clump', '+ a table of safe red-cell donors'],
			metrics: { alleles: '?', genotypes: '?', groups: 4 },
			scene: { entities: donorTable() }
		},
		{
			short: 'Three alleles',
			chapter: 'derive',
			title: 'One gene, three alleles',
			body: [
				`The ABO group is set by one gene, called <b>I</b>, on chromosome 9. It comes in three alleles: ${IA} makes the A antigen, ${IB} makes the B antigen, and ${I0} makes neither. A gene with more than two alleles in a population has <b>multiple alleles</b>, though each person carries only two.`,
				`${IA} and ${IB} are both dominant over ${I0}. When ${IA} and ${IB} meet, <b>both show fully</b>: the cells carry A and B antigens. Both alleles showing side by side is called <b>codominance</b>. Three alleles give six genotypes but only four groups.`
			],
			changes: ['− the donor table', '+ table: genotype → antigen → group', '+ the three alleles'],
			metrics: { alleles: 3, genotypes: 6, groups: 4 },
			scene: { entities: alleleTable() }
		},
		{
			short: 'Predict children',
			chapter: 'technique',
			title: 'What can the children be?',
			body: [
				'Switch between three couples. Each parent passes on one of two alleles by chance. Mendel’s rules are taught in full in Botany; here they work the same way.',
				`An A parent who is ${IA}${I0} and a B parent who is ${IB}${I0} can have children of <b>all four groups</b>, each with a 1 in 4 chance. An AB parent and an O parent can have only A or B children.`
			],
			callout: {
				kind: 'tip',
				text: `A blood test shows the group, not the genotype. An A parent may be ${IA}${IA} or ${IA}${I0}; only the family pattern can hint which.`
			},
			changes: ['− the allele table', '+ a Punnett grid for the chosen couple'],
			metrics: { alleles: 3, genotypes: 6, groups: 4 },
			interact: {
				kind: 'toggle',
				key: 'cross',
				label: 'Parents',
				value: 'AxB',
				options: [
					{ value: 'AxB', label: 'A × B' },
					{ value: 'OxO', label: 'O × O' },
					{ value: 'ABxO', label: 'AB × O' }
				]
			},
			scene: crossScene('AxB').scene,
			live: (v) => {
				const k = String(v.cross);
				return crossScene(k === 'OxO' || k === 'ABxO' ? k : 'AxB');
			}
		},
		{
			short: 'Two O parents',
			chapter: 'insight',
			title: 'Back to the puzzle',
			body: [
				`Group O means genotype ${I0}${I0}. Two O parents can pass on only ${I0}, so their children are expected to be O. A child with group A from two O parents would be <b>almost never expected</b>.`,
				'There are rare exceptions. In the <b>Bombay blood group</b>, first described in Mumbai in 1952, a person lacks the base on which A and B antigens are built, so they test as O even if they carry an A allele, and can pass it on. A surprising result calls for retesting, not suspicion.'
			],
			changes: ['~ the O × O grid', '+ the answer and the Bombay exception'],
			metrics: { alleles: 3, genotypes: 6, groups: 4 },
			scene: { entities: bombay() }
		},
		{
			short: 'Rh and pregnancy',
			chapter: 'explore',
			title: 'The Rh factor and a second baby',
			body: [
				'Red cells may also carry the <b>Rh (D) antigen</b>. People who have it are Rh positive, as most people in India and worldwide are; the Rh-positive allele is dominant.',
				'If an Rh-negative mother carries an Rh-positive baby, some of the baby’s cells can enter her blood, mostly at birth. She may then make anti-D antibodies. In a <b>later</b> Rh-positive pregnancy these can cross the placenta and destroy the baby’s red cells: <b>haemolytic disease of the newborn</b>, also called <i>erythroblastosis fetalis</i>.'
			],
			callout: {
				kind: 'insight',
				text: 'Prevention: an injection of anti-D antibodies given to the mother soon after the birth (and often during pregnancy) clears the baby’s cells before her own immune system learns to attack them.'
			},
			changes: [
				'− the grid',
				'+ first and next Rh+ pregnancy',
				'+ anti-D antibodies crossing to the baby'
			],
			metrics: { alleles: 3, genotypes: 6, groups: 4 },
			scene: { entities: rh(1) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>ABO groups come from <b>antigens</b> on red cells; plasma has <b>antibodies</b> against the ones you lack.</li><li>A mismatch makes donor cells <b>clump</b> and burst. O red cells suit any ABO group; AB patients can take any; in practice, match and <b>cross-match</b>.</li><li>One gene, three alleles (<b>multiple alleles</b>): Iᴬ and Iᴮ are <b>codominant</b>, both dominant over i. Six genotypes, four groups.</li><li>Rh-negative mother, Rh-positive baby: anti-D given after birth prevents <b>haemolytic disease of the newborn</b>.</li><li>Exam terms: antigen, antibody, agglutination, multiple alleles, codominance, Rh factor, erythroblastosis fetalis.</li></ul>',
				'So what: know your blood group and Rh type; it matters in an emergency and in every pregnancy.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why is red-green colour blindness so much more common in men?'
			},
			changes: ['− the pregnancies', '+ the four groups as a revision card'],
			metrics: { alleles: 3, genotypes: 6, groups: 4 },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: `A mother is group A (${IA}${I0}) and a father is group B (${IB}${I0}). What is the chance, in percent, that their child is group O?`,
			answer: 25,
			unit: '%',
			explain: `Each parent passes on ${I0} half the time, so ${I0}${I0} has a chance of $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$, or 25 %.`
		},
		{
			kind: 'choice',
			question:
				'A person with blood group AB needs red cells urgently, and only group A is in stock. Is A safe in principle?',
			choices: [
				{ text: 'No: only AB blood can ever be given to AB patients' },
				{ text: 'Yes: AB plasma has no anti-A antibodies to attack the A cells', correct: true },
				{ text: 'No: AB plasma has anti-A antibodies' },
				{ text: 'Only if the A blood is first mixed with O blood' }
			],
			explain:
				'AB patients carry neither anti-A nor anti-B, so A red cells are not attacked; a cross-match is still done first.'
		},
		{
			kind: 'choice',
			question: 'Group AB shows both the A and the B antigen. Which word describes this?',
			choices: [
				{ text: 'Incomplete dominance: a blend halfway between A and B' },
				{ text: 'Codominance: both alleles show fully', correct: true },
				{ text: 'Recessiveness: neither allele shows' }
			],
			explain:
				'In codominance both alleles are expressed side by side; the cells carry the full A and the full B antigen.'
		},
		{
			kind: 'choice',
			question:
				'Which couple’s second baby could be at risk of haemolytic disease of the newborn, if no anti-D was given after the first birth?',
			choices: [
				{ text: 'Rh-positive mother, Rh-negative father' },
				{ text: 'Rh-negative mother, Rh-negative father' },
				{ text: 'Rh-negative mother, Rh-positive father, Rh-positive first baby', correct: true },
				{ text: 'Rh-positive mother, Rh-positive father' }
			],
			explain:
				'Only an Rh-negative mother can make anti-D, and only after Rh-positive blood from a baby has entered her circulation.'
		}
	]
};

export default lesson;
