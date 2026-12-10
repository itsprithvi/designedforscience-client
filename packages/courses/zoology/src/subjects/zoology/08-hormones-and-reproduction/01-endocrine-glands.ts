import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline } from '@dfs/kit-bio-2d';
import {
	axes,
	card,
	circle,
	panel,
	plot,
	polygon,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `endocrine-glands`.
 * Facts: NCERT Class 11 ch. 19 (Chemical Coordination and Integration):
 * hypothalamus releasing hormones (GnRH, TRH, CRH, GHRH) and inhibiting
 * hormones (somatostatin inhibits GH release) reach the anterior pituitary
 * through a portal circulation; the posterior pituitary (neurohypophysis)
 * stores and releases oxytocin and vasopressin (ADH), made in the
 * hypothalamus and carried down axons. Anterior pituitary: GH, PRL, TSH,
 * ACTH, LH, FSH (and MSH from the pars intermedia, left out here). Excess GH
 * in childhood: gigantism; low GH: stunted growth (pituitary dwarfism);
 * excess in adults: acromegaly. Pineal: melatonin, day–night rhythm.
 * Thyroid: T4, T3, thyrocalcitonin (lowers blood calcium). Four
 * parathyroids on the back of the thyroid: PTH raises blood calcium.
 * Thymus: thymosins, T-lymphocyte maturation, shrinks with age. Adrenal
 * medulla: adrenaline, noradrenaline; cortex: cortisol, aldosterone.
 * Islets of Langerhans: glucagon (α), insulin (β). Testis: androgens
 * (testosterone); ovary: oestrogen, progesterone.
 * Guillemin and Schally isolated hypothalamic releasing hormones (TRH,
 * GnRH) from millions of sheep and pig hypothalami: Nobel Prize 1977.
 * The gland map, the hypothalamus–pituitary section, the duct / no-duct
 * glands and the growth curves are built from generic shapes. Positions of
 * the glands on the body are schematic; the growth curves are schematic.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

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

const GLAND: Tone = 'accent';

// ── The gland map (body at 400, 225, s = 1; positions are schematic) ────────
type GlandId =
	| 'pineal'
	| 'hypothalamus'
	| 'pituitary'
	| 'thyroid'
	| 'parathyroid'
	| 'thymus'
	| 'adrenal'
	| 'pancreas'
	| 'ovaries'
	| 'testes';

const ALL: GlandId[] = [
	'pineal',
	'hypothalamus',
	'pituitary',
	'thyroid',
	'parathyroid',
	'thymus',
	'adrenal',
	'pancreas',
	'ovaries',
	'testes'
];

/** Label text, label position (side, y) and the point the leader ends on. */
const LABELS: Record<GlandId, { name: string; side: 'L' | 'R'; y: number; to: [number, number] }> =
	{
		pineal: { name: 'pineal gland', side: 'L', y: 32, to: [397, 43] },
		hypothalamus: { name: 'hypothalamus (brain)', side: 'R', y: 50, to: [405, 56] },
		pituitary: { name: 'pituitary gland', side: 'L', y: 72, to: [397, 65] },
		thyroid: { name: 'thyroid', side: 'L', y: 100, to: [392, 85] },
		parathyroid: { name: 'parathyroids (behind it)', side: 'R', y: 86, to: [409, 82] },
		thymus: { name: 'thymus', side: 'R', y: 122, to: [409, 112] },
		adrenal: { name: 'adrenal glands', side: 'L', y: 172, to: [367, 180] },
		pancreas: { name: 'pancreas', side: 'R', y: 222, to: [430, 208] },
		ovaries: { name: 'ovaries (female)', side: 'L', y: 240, to: [374, 236] },
		testes: { name: 'testes (male)', side: 'R', y: 268, to: [409, 258] }
	};

function glandShape(g: GlandId, tone: Tone, fill: number): Entities {
	const o = { tone, fill, width: 1.6 };
	switch (g) {
		case 'pineal':
			return { gPineal: polygon(oval(400, 43, 3, 3, 12), o) };
		case 'hypothalamus':
			return { gHypo: polygon(oval(400, 56, 7, 3.5, 16), o) };
		case 'pituitary':
			return {
				gPitStalk: segment(400, 59, 400, 62, { tone, width: 1.6 }),
				gPit: polygon(oval(400, 65, 4, 3.5, 14), o)
			};
		case 'thyroid':
			return {
				gThyL: polygon(oval(395, 84, 4, 5.5, 14), o),
				gThyR: polygon(oval(405, 84, 4, 5.5, 14), o)
			};
		case 'parathyroid':
			return {
				gPt1: circle(392, 81, 1.8, { tone: 'given', filled: true }),
				gPt2: circle(392, 88, 1.8, { tone: 'given', filled: true }),
				gPt3: circle(408, 81, 1.8, { tone: 'given', filled: true }),
				gPt4: circle(408, 88, 1.8, { tone: 'given', filled: true })
			};
		case 'thymus':
			return { gThymus: polygon([392, 102, 400, 106, 408, 102, 410, 120, 400, 124, 390, 120], o) };
		case 'adrenal':
			return {
				gAdrL: polygon([364, 186, 372, 175, 381, 186], o),
				gAdrR: polygon([419, 186, 428, 175, 436, 186], o)
			};
		case 'pancreas':
			return {
				gPancreas: polygon([386, 207, 402, 209, 426, 204, 432, 208, 410, 216, 388, 218], o)
			};
		case 'ovaries':
			return {
				gOvL: polygon(oval(380, 236, 6, 4, 14), o),
				gOvR: polygon(oval(420, 236, 6, 4, 14), o)
			};
		case 'testes':
			return {
				gTeL: polygon(oval(395, 257, 4, 6, 14), o),
				gTeR: polygon(oval(405, 257, 4, 6, 14), o)
			};
	}
}

function glandMap(o: {
	show?: GlandId[];
	labelled?: GlandId[];
	hi?: GlandId[];
	kidneys?: boolean;
}): Entities {
	const show = o.show ?? ALL;
	const labelled = o.labelled ?? show;
	const out: Entities = {
		body: bodyOutline(400, 225, {
			show: o.kidneys ? ['body', 'brain', 'kidneys'] : ['body', 'brain']
		})
	};
	for (const g of show) {
		const hot = !o.hi || o.hi.includes(g);
		Object.assign(out, glandShape(g, hot ? GLAND : 'muted', hot ? 0.6 : 0.25));
	}
	for (const g of labelled) {
		const l = LABELS[g];
		const hot = !o.hi || o.hi.includes(g);
		const x = l.side === 'L' ? 288 : 512;
		out[`t_${g}`] = T(x, l.y, l.name, 16, {
			anchor: l.side === 'L' ? 'end' : 'start',
			tone: hot ? 'ink' : 'muted',
			bold: hot
		});
		out[`l_${g}`] = lead(l.side === 'L' ? 293 : 507, l.y, l.to[0], l.to[1]);
	}
	return out;
}

// ── Step 1: the puzzle ───────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...glandMap({ show: ['hypothalamus', 'pituitary'], labelled: ['pituitary'] }),
		q: T(600, 50, '?', 40, { tone: 'unknown' }),
		qL: lead(585, 52, 410, 56),
		sub: T(600, 170, 'the “master gland”', 18, { tone: GLAND }),
		sub2: T(600, 200, 'takes orders from', 16, { bold: false }),
		sub3: T(600, 225, 'something above it', 16, { bold: false }),
		note: T(600, 300, 'pituitary: about the size', 15, { bold: false, tone: 'muted' }),
		note2: T(600, 322, 'of a pea, under the brain', 15, { bold: false, tone: 'muted' })
	};
}

// ── Step 2: glands with and without ducts ───────────────────────────────────
function ducts(): Entities {
	const out: Entities = {
		h1: T(200, 50, 'gland with a duct', 18),
		h1b: T(200, 76, 'e.g. sweat gland', 15, { bold: false, tone: 'muted' }),
		skin: segment(60, 130, 340, 130, { tone: 'teal', width: 4 }),
		skinT: T(60, 110, 'skin surface', 15, { anchor: 'start', tone: 'teal' }),
		duct: polygon([194, 130, 194, 290, 206, 290, 206, 130], {
			tone: 'given',
			fill: 0.15,
			width: 2
		}),
		ductT: T(220, 210, 'duct', 16, { anchor: 'start' }),
		cells: polygon(oval(200, 330, 60, 40), { tone: GLAND, fill: 0.3, width: 2 }),
		sweat: arrow(200, 280, 200, 140, 'blue', 3),
		sweatT: T(200, 395, 'secretion leaves through a tube', 15, { bold: false }),
		h2: T(600, 50, 'gland without a duct', 18),
		h2b: T(600, 76, 'an endocrine gland', 15, { bold: false, tone: GLAND }),
		cap: polygon([470, 160, 730, 160, 730, 200, 470, 200], { tone: 'error', fill: 0.15, width: 2 }),
		capT: T(600, 140, 'blood capillary', 15, { tone: 'error' }),
		cells2: polygon(oval(600, 300, 90, 55), { tone: GLAND, fill: 0.3, width: 2 }),
		cells2T: T(600, 300, 'gland cells', 16),
		flowT: T(600, 395, 'hormone goes straight into the blood', 15, { bold: false })
	};
	const xs = [540, 580, 620, 660];
	xs.forEach((x, i) => {
		out[`hm${i}`] = circle(x, 180, 5, { tone: 'unknown', filled: true });
		out[`up${i}`] = arrow(x, 250, x, 205, 'unknown', 2);
	});
	out.flowA = arrow(480, 180, 520, 180, 'error', 2.5);
	out.flowB = arrow(680, 180, 720, 180, 'error', 2.5);
	return out;
}

// ── Steps 4 and 6: hypothalamus and pituitary in section ────────────────────
function section(o: { hi?: 'anterior' | 'posterior'; right?: Entities } = {}): Entities {
	const ant = !o.hi || o.hi === 'anterior';
	const post = !o.hi || o.hi === 'posterior';
	const out: Entities = {
		hyp: polygon([120, 70, 500, 70, 470, 150, 360, 160, 300, 160, 150, 150], {
			tone: 'unknown',
			fill: 0.15,
			width: 2
		}),
		hypT: T(310, 50, 'hypothalamus (part of the brain)', 16, { tone: 'unknown' }),
		stalk: polygon([310, 160, 350, 160, 350, 235, 310, 235], {
			tone: 'muted',
			fill: 0.1,
			width: 2
		}),
		antLobe: polygon(oval(255, 295, 72, 58), {
			tone: ant ? GLAND : 'muted',
			fill: ant ? 0.35 : 0.1,
			width: 2
		}),
		postLobe: polygon(oval(400, 295, 52, 52), {
			tone: post ? 'given' : 'muted',
			fill: post ? 0.35 : 0.1,
			width: 2
		}),
		antT: T(240, 380, 'anterior pituitary', 15, { tone: ant ? 'ink' : 'muted' }),
		postT: T(420, 380, 'posterior pituitary', 15, { tone: post ? 'ink' : 'muted' }),
		front: arrow(200, 420, 120, 420, 'muted', 2),
		frontT: T(210, 420, 'front of the head', 14, { anchor: 'start', tone: 'muted', bold: false })
	};
	// Neurosecretory cells: some send fibres down to the posterior lobe.
	const somas: [number, number][] = [
		[390, 100],
		[430, 110],
		[460, 95]
	];
	somas.forEach(([x, y], i) => {
		out[`soma${i}`] = circle(x, y, 9, { tone: 'given', filled: true });
		out[`ax${i}`] = polygon([x, y + 9, 345 - i * 6, 175, 340 - i * 6, 230, 385 + i * 12, 285], {
			open: true,
			tone: post ? 'given' : 'muted',
			width: 2
		});
		out[`end${i}`] = circle(385 + i * 12, 287, 4, { tone: 'given', filled: true });
	});
	// Portal blood vessels: capillaries in the hypothalamus → down the stalk → capillaries in the anterior lobe.
	out.portal = polygon([290, 128, 300, 142, 318, 155, 318, 220, 280, 255, 250, 270, 220, 260], {
		open: true,
		tone: ant ? 'error' : 'muted',
		width: 2.5
	});
	out.rh = circle(290, 120, 6, { tone: 'unknown', filled: true });
	out.rhT = T(130, 108, 'cells making', 14, { anchor: 'start', bold: false });
	out.rhT2 = T(130, 126, 'releasing hormones', 14, { anchor: 'start', bold: false });
	return { ...out, ...(o.right ?? {}) };
}

// ── Step 5: the anterior pituitary's six hormones ───────────────────────────
const ANT: [string, string][] = [
	['GH', 'bones, muscles, liver: growth'],
	['TSH', 'thyroid gland'],
	['ACTH', 'adrenal cortex'],
	['FSH', 'ovaries: follicles grow; testes: sperm'],
	['LH', 'ovaries: ovulation; testes: testosterone'],
	['prolactin', 'breasts: milk production']
];

function anterior(): Entities {
	const out: Entities = {
		ant: polygon(oval(110, 225, 62, 50), { tone: GLAND, fill: 0.35, width: 2 }),
		antT: T(110, 225, 'anterior', 15),
		antT2: T(110, 300, 'pituitary', 15),
		hT: T(260, 30, 'hormone', 15, { tone: 'muted' }),
		tT: T(380, 30, 'acts on', 15, { tone: 'muted', anchor: 'start' })
	};
	ANT.forEach(([h, t], i) => {
		const y = 65 + i * 66;
		out[`a${i}`] = arrow(168, 225 + (i - 2.5) * 14, 205, y, GLAND, 2);
		out[`c${i}`] = card(260, y, h, { w: 100, h: 42, tone: GLAND, size: 16 });
		out[`b${i}`] = arrow(312, y, 365, y, 'ink', 2);
		out[`t${i}`] = T(375, y, t, 16, { anchor: 'start', bold: false });
	});
	return out;
}

// ── Step 6: the posterior pituitary's two hormones ──────────────────────────
function posteriorRight(): Entities {
	return {
		adh: card(660, 140, 'ADH (vasopressin)', { w: 210, h: 44, tone: 'given', size: 16 }),
		adhT: T(660, 185, 'kidneys keep back water', 15, { bold: false }),
		oxy: card(660, 260, 'oxytocin', { w: 210, h: 44, tone: 'given', size: 16 }),
		oxyT: T(660, 305, 'uterus squeezes in birth', 15, { bold: false }),
		oxyT2: T(660, 328, 'milk flows during feeding', 15, { bold: false }),
		toA: arrow(455, 280, 550, 150, 'given', 2),
		toB: arrow(455, 300, 550, 260, 'given', 2)
	};
}

function anteriorRight(): Entities {
	return {
		pan: panel(
			535,
			90,
			245,
			[
				'TRH → more TSH',
				'CRH → more ACTH',
				'GnRH → more FSH, LH',
				'GHRH → more GH',
				'somatostatin → less GH'
			],
			{ title: 'hypothalamus says', size: 16, lineH: 32 }
		)
	};
}

// ── Step 7: the other glands ────────────────────────────────────────────────
function otherGlands(): Entities {
	return {
		tab: table(
			30,
			25,
			[
				['gland', 'hormone', 'one main job'],
				['pineal', 'melatonin', 'day–night (sleep) rhythm'],
				['thyroid', 'thyroxine (T4), T3', 'sets the metabolic rate'],
				['thyroid', 'calcitonin', 'lowers blood calcium'],
				['parathyroids', 'parathyroid hormone', 'raises blood calcium'],
				['thymus', 'thymosins', 'helps T cells mature'],
				['adrenal medulla', 'adrenaline', 'fight or flight'],
				['adrenal cortex', 'cortisol, aldosterone', 'glucose; salt and water'],
				['pancreas (islets)', 'insulin, glucagon', 'lower / raise blood glucose'],
				['testes', 'testosterone', 'sperm, male body changes'],
				['ovaries', 'oestrogen, progesterone', 'cycle, pregnancy']
			],
			{ colW: [190, 250, 300], rowH: 34, size: 15 }
		)
	};
}

// ── Step 8: growth hormone, too much and too little (schematic) ─────────────
const F: Frame = { x: 90, y: 50, w: 400, h: 310, xmin: 0, xmax: 20, ymin: 0, ymax: 240 };
const curve = (pts: number[]) => plot(F, pts, { width: 3 });

function growth(): Entities {
	return {
		ax: axes(F, { xstep: 5, ystep: 50, xlabel: 'age (years)', ylabel: 'height (cm)' }),
		typ: {
			...curve([0, 50, 2, 87, 5, 110, 10, 138, 13, 155, 16, 168, 18, 170, 20, 170]),
			tone: 'ink'
		},
		big: {
			...curve([0, 50, 2, 92, 5, 122, 10, 160, 13, 186, 16, 210, 18, 220, 20, 222]),
			tone: 'error',
			dashed: true
		},
		low: {
			...curve([0, 50, 2, 80, 5, 95, 10, 112, 13, 122, 16, 128, 18, 130, 20, 130]),
			tone: 'blue',
			dashed: true
		},
		typT: T(500, 140, 'typical', 15, { anchor: 'start' }),
		bigT: T(500, 75, 'too much GH', 15, { anchor: 'start', tone: 'error' }),
		lowT: T(500, 192, 'too little GH', 15, { anchor: 'start', tone: 'blue' }),
		pan: panel(
			530,
			250,
			250,
			['child, too much: gigantism', 'adult, too much: acromegaly', 'child, too little: short'],
			{ size: 15, lineH: 30 }
		),
		note: T(290, 420, 'schematic curves, not measurements', 15, { tone: 'muted', bold: false })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...glandMap({}),
		chain0: T(650, 320, 'chain of command:', 16, { tone: 'muted' }),
		chain1: T(650, 345, 'hypothalamus → pituitary', 16, { tone: GLAND }),
		chain2: T(650, 370, '→ other glands → the body', 16, { tone: GLAND })
	};
}

const lesson: LessonInput = {
	id: 'endocrine-glands',
	title: 'The endocrine map: who controls the master gland?',
	summary:
		'The pituitary is called the master gland, yet it takes orders from the brain just above it. Map the hormone glands of the body, find out who controls whom, and what happens when growth hormone goes wrong.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['hormones-intro', 'synapses'],
	metrics: [
		{ key: 'gland', label: 'Gland in focus' },
		{ key: 'count', label: 'Hormones named' }
	],
	goals: [
		{ text: 'Tell endocrine glands from glands with ducts', step: 2 },
		{ text: 'Place the main endocrine glands on the body', step: 3 },
		{ text: 'Explain how the hypothalamus controls the pituitary', step: 4 },
		{ text: 'Name the anterior and posterior pituitary hormones and their targets', step: 6 },
		{ text: 'Link growth hormone to gigantism, acromegaly and short stature', step: 8 }
	],
	steps: [
		{
			short: 'The master gland',
			chapter: 'problem',
			title: 'Who gives the master gland its orders?',
			body: [
				'Under your brain, in a small pocket of bone behind the nose, hangs a gland about the size of a pea: the <b>pituitary</b>. Its hormones steer growth, the thyroid, the adrenal glands, milk, and the testes and ovaries. Old textbooks called it the “master gland”.',
				'Yet it is not in charge. It takes its orders from a small patch of brain just above it. Which patch, and how do the orders travel?'
			],
			changes: [
				'+ a body outline with the brain',
				'+ the pituitary, labelled',
				'+ a “?” just above it'
			],
			metrics: { gland: 'pituitary', count: 0 },
			scene: { entities: puzzle() }
		},
		{
			short: 'No ducts',
			chapter: 'explore',
			title: 'A gland that empties into the blood',
			body: [
				'A sweat gland or a salivary gland pours its juice down a small tube, a <b>duct</b>, to one place. Glands like these are called exocrine glands (<i>exo</i>, outside).',
				'Hormone glands have no duct. Their cells release chemicals straight into the blood flowing past, and the blood carries them everywhere. These are the <b>endocrine glands</b> (<i>endo</i>, within), and their chemicals are <b>hormones</b>: messengers made in tiny amounts that change how other cells work.'
			],
			callout: {
				kind: 'warn',
				text: 'The “swollen glands” in your neck during a sore throat are lymph nodes, part of the defence system, not endocrine glands.'
			},
			changes: [
				'− body',
				'+ a sweat gland with its duct',
				'+ a ductless gland releasing hormone into a capillary'
			],
			metrics: { gland: 'any', count: 0 },
			scene: { entities: ducts() }
		},
		{
			short: 'The map',
			chapter: 'explore',
			title: 'Where the endocrine glands are',
			body: [
				'The main glands sit from head to pelvis. In the head: the <b>hypothalamus</b> (part of the brain), the <b>pituitary</b> below it and the <b>pineal gland</b>. In the neck: the <b>thyroid</b>, with four small <b>parathyroids</b> on its back. In the chest: the <b>thymus</b>.',
				'Lower down: an <b>adrenal gland</b> capping each kidney, the hormone-making islets of the <b>pancreas</b>, and the <b>gonads</b>: two ovaries in a female, two testes in a male.'
			],
			callout: {
				kind: 'tip',
				text: 'Other organs make hormones too, as a side job: the heart, kidneys, stomach and intestine. The glands on this map are the ones whose main work is making hormones.'
			},
			changes: ['− the two glands', '+ the body with all the main endocrine glands, labelled'],
			metrics: { gland: 'all', count: 0 },
			scene: { entities: glandMap({ kidneys: true }) }
		},
		{
			short: 'Hypothalamus',
			chapter: 'derive',
			title: 'The boss above the boss',
			body: [
				'The hypothalamus is the answer. Some of its nerve cells do not pass signals across a synapse; they release hormones into the blood. These <b>releasing hormones</b> and <b>inhibiting hormones</b> travel a few millimetres down a private set of blood vessels, the <b>portal vessels</b>, to the front lobe of the pituitary.',
				'Each one tells the anterior pituitary to make more, or less, of one of its hormones.'
			],
			callout: {
				kind: 'insight',
				text: 'How do we know? These hormones exist in such tiny amounts that Roger Guillemin and Andrew Schally needed millions of sheep and pig brains from slaughterhouses to purify the first ones. They shared the 1977 Nobel Prize in Physiology or Medicine with Rosalyn Yalow.'
			},
			changes: [
				'− body map',
				'+ the hypothalamus and pituitary in section',
				'+ portal blood vessels to the anterior lobe',
				'+ the list of releasing hormones'
			],
			metrics: { gland: 'hypothalamus', count: 5 },
			scene: { entities: section({ hi: 'anterior', right: anteriorRight() }) }
		},
		{
			short: 'Anterior lobe',
			chapter: 'explore',
			title: 'Six hormones from the front lobe',
			body: [
				'On those orders the <b>anterior pituitary</b> makes six hormones. <b>Growth hormone</b> (GH) drives growth of bones and muscles. Four more act on other glands: <b>thyroid-stimulating hormone</b> (TSH), <b>adrenocorticotrophic hormone</b> (ACTH), and the two gonad hormones, <b>FSH</b> (follicle-stimulating hormone) and <b>LH</b> (luteinising hormone).',
				'<b>Prolactin</b> makes the breasts grow milk-producing tissue and produce milk.'
			],
			changes: [
				'− the section',
				'+ the anterior pituitary with its six hormones and their targets'
			],
			metrics: { gland: 'anterior pituitary', count: 6 },
			scene: { entities: anterior() }
		},
		{
			short: 'Posterior lobe',
			chapter: 'explore',
			title: 'A lobe that only stores',
			body: [
				'The back lobe, the <b>posterior pituitary</b>, makes no hormones of its own. Nerve cells in the hypothalamus make two hormones, send them down their long axons and store them in the posterior lobe until a nerve signal releases them.',
				'<b>ADH</b> (antidiuretic hormone, also called vasopressin) makes the kidneys keep back water. <b>Oxytocin</b> makes the uterus contract during birth and squeezes milk out when a baby feeds.'
			],
			changes: [
				'− the six cards',
				'+ the section again, posterior lobe highlighted',
				'+ ADH and oxytocin with their targets'
			],
			metrics: { gland: 'posterior pituitary', count: 2 },
			scene: { entities: section({ hi: 'posterior', right: posteriorRight() }) }
		},
		{
			short: 'The other glands',
			chapter: 'explore',
			title: 'The rest of the map, one job each',
			body: [
				'Each other gland has a job you can hang its hormone on. The pineal’s <b>melatonin</b> rises in darkness and helps set your day–night rhythm. The thyroid’s <b>thyroxine</b> sets how fast cells burn fuel. Two hormones pull blood calcium in opposite directions: calcitonin from the thyroid lowers it, <b>parathyroid hormone</b> raises it.',
				'The thymus helps one kind of white blood cell, T cells, mature, and shrinks with age. The adrenals, pancreas and gonads get lessons of their own.'
			],
			changes: ['− the section', '+ a table: gland, hormone, one main job'],
			metrics: { gland: 'the rest', count: 14 },
			scene: { entities: otherGlands() }
		},
		{
			short: 'Too much, too little',
			chapter: 'insight',
			title: 'When growth hormone goes wrong',
			body: [
				'Growth hormone shows why amounts matter. Too much in childhood, while the long bones can still lengthen, makes a child grow unusually tall: <b>gigantism</b>. Too much in an adult cannot lengthen bones any more; instead the bones of the face, hands and feet thicken: <b>acromegaly</b>.',
				'Too little in childhood slows growth and leaves a person much shorter than expected (<b>pituitary dwarfism</b> in older books).'
			],
			callout: {
				kind: 'tip',
				text: 'Too much GH is usually caused by a small non-cancerous growth on the pituitary. Children short of GH can now be treated with GH made by genetically modified bacteria.'
			},
			changes: ['− table', '+ schematic growth curves: typical, too much GH, too little GH'],
			metrics: { gland: 'anterior pituitary', count: 1 },
			scene: { entities: growth() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Endocrine glands</b> have no ducts; they release <b>hormones</b> into the blood.</li><li>The <b>hypothalamus</b> controls the <b>anterior pituitary</b> with releasing and inhibiting hormones sent down portal vessels.</li><li>Anterior pituitary: <b>GH, TSH, ACTH, FSH, LH, prolactin</b>. Posterior pituitary stores and releases <b>ADH</b> and <b>oxytocin</b>, made in the hypothalamus.</li><li>Pineal, thyroid, parathyroids, thymus, adrenals, pancreatic islets, ovaries and testes complete the map.</li><li>Too much GH: gigantism (child) or acromegaly (adult); too little in childhood: short stature.</li></ul>',
				'When a doctor orders a “thyroid test” or a “hormone panel”, they are reading this map from a blood sample.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how does a hormone find the right cells, and why does a shortage of iodine make the thyroid swell?'
			},
			changes: ['− growth curves', '+ the complete labelled gland map', '+ the chain of command'],
			metrics: { gland: 'all', count: 16 },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Oxytocin is released from the posterior pituitary. Where is it made?',
			choices: [
				{ text: 'In the posterior pituitary itself' },
				{ text: 'In nerve cells of the hypothalamus', correct: true },
				{ text: 'In the anterior pituitary' },
				{ text: 'In the uterus' }
			],
			explain:
				'Hypothalamic nerve cells make oxytocin and ADH and carry them down their axons to the posterior pituitary, which stores and releases them.'
		},
		{
			kind: 'choice',
			question:
				'A 40-year-old notices that her rings and shoes no longer fit and her jaw has grown heavier. Which is the most likely hormone problem?',
			choices: [
				{ text: 'Too little growth hormone' },
				{ text: 'Too much melatonin' },
				{ text: 'Too much growth hormone in an adult: acromegaly', correct: true }
			],
			explain:
				'In adults the long bones can no longer lengthen, so excess GH thickens the bones of the hands, feet and face instead.'
		},
		{
			kind: 'choice',
			question: 'Why is the pituitary no longer simply called “the master gland”?',
			choices: [
				{ text: 'The hypothalamus controls much of what it releases', correct: true },
				{ text: 'It makes no hormones at all' },
				{ text: 'The thyroid controls it' },
				{ text: 'It is part of the digestive system' }
			],
			explain:
				'Releasing and inhibiting hormones from the hypothalamus tell the anterior pituitary what to make, and the posterior lobe only stores hypothalamic hormones.'
		},
		{
			kind: 'choice',
			question: 'Which pair of hormones pull blood calcium in opposite directions?',
			choices: [
				{ text: 'Insulin and glucagon' },
				{ text: 'FSH and LH' },
				{ text: 'ADH and oxytocin' },
				{ text: 'Parathyroid hormone and calcitonin', correct: true }
			],
			explain:
				'Parathyroid hormone raises blood calcium and calcitonin from the thyroid lowers it; insulin and glucagon do the same job for glucose.'
		}
	]
};

export default lesson;
