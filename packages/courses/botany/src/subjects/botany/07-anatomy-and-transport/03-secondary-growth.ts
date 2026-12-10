import type { Entity } from '@dfs/engine';
import { stemSection } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, secondary-growth.
 * Facts (NCERT Class 11 "Anatomy of Flowering Plants", 6.4 Secondary growth;
 * Raven): in dicots and gymnosperms the cambium inside the bundles
 * (intrafascicular) joins with cambium formed from medullary-ray cells
 * (interfascicular) into a complete ring; it cuts off secondary xylem inwards
 * and secondary phloem outwards and is more active on the inner side, so much
 * more xylem forms; older phloem is crushed. In spring the cambium is very
 * active: early (spring) wood has many wide vessels, lighter colour, lower
 * density; in autumn it is less active: late (autumn) wood has narrow vessels
 * and is darker and denser; the two make one annual ring, used to estimate age
 * (dendrochronology); rings are faint where growth goes on all year.
 * Heartwood (duramen): central, dark, dead, filled with tannins, resins, gums,
 * oils; durable, resists microbes and insects; no longer conducts water.
 * Sapwood (alburnum): outer, lighter, conducts water. Cork cambium
 * (phellogen) arises in the cortex, cuts off cork (phellem, suberised,
 * impervious to water) outside and secondary cortex (phelloderm) inside:
 * together the periderm. Bark = all tissues outside the vascular cambium,
 * including secondary phloem. Lenticels: lens-shaped openings of loosely
 * packed cells in the cork, for gas exchange. Bottle cork comes from the cork
 * oak, Quercus suber. Most monocots have no vascular cambium and make no wood
 * rings; a palm trunk gets most of its width early near its tip (primary
 * thickening); a few monocots (e.g. Dracaena) thicken by a different
 * cambium.
 *
 * The stump, the growing stem, the wood cells, the ring-matching strips and
 * the bark layers are built from generic shapes.
 */

type Entities = Record<string, Entity>;

/** A filled ring between radii r0 < r1 (outline drawn separately). */
function ring(
	cx: number,
	cy: number,
	r0: number,
	r1: number,
	tone: 'given' | 'accent' | 'muted' | 'blue',
	fill: number
) {
	const pts: number[] = [];
	const n = 48;
	for (let i = 0; i <= n; i++) {
		const a = (i / n) * Math.PI * 2;
		pts.push(Math.round(cx + Math.cos(a) * r1), Math.round(cy + Math.sin(a) * r1));
	}
	for (let i = n; i >= 0; i--) {
		const a = (i / n) * Math.PI * 2;
		pts.push(Math.round(cx + Math.cos(a) * r0), Math.round(cy + Math.sin(a) * r0));
	}
	return polygon(pts, { tone, fill, width: 0 });
}

// ── Steps 1, 6, 9, 10: a stump ─────────────────────────────────────────────
const WIDTHS = [14, 13, 12, 13, 9, 12, 13, 8, 12, 11, 13, 10];
const BOUNDS = WIDTHS.reduce<number[]>((acc, w) => [...acc, (acc.at(-1) ?? 8) + w], []);

function stump(cx: number, cy: number, mode: 'plain' | 'heart' | 'count'): Entities {
	const wood = BOUNDS.at(-1)!;
	const out: Entities = {
		bark: ring(cx, cy, wood + 2, wood + 22, 'accent', 0.45),
		barkO: circle(cx, cy, wood + 22, { tone: 'accent' }),
		wood: circle(cx, cy, wood + 2, { tone: 'given', filled: true }),
		pith: circle(cx, cy, 7, { tone: 'muted', filled: true })
	};
	if (mode === 'heart') out.heart = circle(cx, cy, BOUNDS[6]!, { tone: 'accent', filled: true });
	BOUNDS.forEach((r, i) => {
		out[`r${i}`] = circle(cx, cy, r, { tone: mode === 'count' ? 'unknown' : 'accent' });
	});
	return out;
}

function opening(): Entities {
	return {
		...stump(250, 225, 'plain'),
		q1: text(600, 170, 'How old was this tree?', { size: 21, tone: 'unknown' }),
		q2: text(600, 210, 'And why are there rings?', { size: 21, tone: 'unknown' }),
		q: text(600, 290, '?', { size: 60, tone: 'unknown' })
	};
}

// ── Step 2: the cambium ring forms ─────────────────────────────────────────
function ringForms(): Entities {
	return {
		s: stemSection(300, 225, 'dicot', {
			labels: ['cambium', 'xylem', 'phloem'],
			highlight: ['cambium'],
			highlightTone: 'result',
			label: 'young dicot stem, first year'
		}),
		info: panel(
			500,
			120,
			270,
			['Cambium inside each bundle', '+ new cambium between bundles', '= one complete ring'],
			{ title: 'The cambium ring', size: 16, lineH: 40 }
		)
	};
}

// ── Step 3: years of growth ────────────────────────────────────────────────
const CX = 230;
const CY = 225;

function growing(years: number) {
	const rc = 50 + 35 * years;
	const out: Entities = {
		xyl: circle(CX, CY, rc - 2, { tone: 'blue', filled: true }),
		phl: ring(CX, CY, rc + 2, rc + 12, 'given', 0.6),
		crush: ring(CX, CY, rc + 12, rc + 16, 'muted', 0.5),
		outer: ring(CX, CY, rc + 16, rc + 30, 'accent', 0.35),
		outerO: circle(CX, CY, rc + 30, { tone: 'accent' }),
		pith: circle(CX, CY, 18, { tone: 'muted', filled: true }),
		prim: circle(CX, CY, 46, { tone: 'blue' }),
		cam: circle(CX, CY, rc, { tone: 'result', dashed: true })
	};
	for (let i = 1; i <= 3; i++)
		out[`yr${i}`] = circle(CX, CY, i <= years ? 46 + 35 * i : 46, {
			tone: 'blue',
			alpha: i <= years ? 1 : 0
		});
	const at = (r: number, deg: number): [number, number] => {
		const a = (deg * Math.PI) / 180;
		return [Math.round(CX + Math.cos(a) * r), Math.round(CY + Math.sin(a) * r)];
	};
	const lab = (
		id: string,
		from: [number, number],
		y: number,
		t: string,
		tone: 'blue' | 'given' | 'result' | 'accent'
	) => {
		out[`${id}L`] = segment(from[0], from[1], 470, y, { tone: 'muted', width: 1.2 });
		out[`${id}T`] = text(478, y, t, { size: 16, tone, anchor: 'start' });
	};
	lab('o', at(rc + 23, -40), 60, 'bark (cork outside)', 'accent');
	lab('p', at(rc + 7, -22), 110, 'secondary phloem: thin', 'given');
	lab('c', at(rc, -5), 160, 'vascular cambium', 'result');
	lab('x', at(Math.max(rc - 20, 30), 15), 210, 'secondary xylem: thick', 'blue');
	out.note = text(
		478,
		290,
		years === 0 ? 'Start: a young stem' : `After ${years} year${years > 1 ? 's' : ''}`,
		{
			size: 18,
			anchor: 'start'
		}
	);
	out.note2 = text(478, 322, 'xylem builds up inside,', { size: 15, bold: false, anchor: 'start' });
	out.note3 = text(478, 346, 'old phloem is crushed outside', {
		size: 15,
		bold: false,
		anchor: 'start'
	});
	return {
		scene: { entities: out },
		metrics: { cambium: 'xylem in, phloem out', ring: '?', age: '?' }
	};
}

// ── Step 4: spring and autumn wood ─────────────────────────────────────────
function woodCells(): Entities {
	const out: Entities = {};
	const spring = [40, 38, 35, 31, 27];
	const autumn = [16, 13, 11, 10];
	let x = 64;
	let n = 0;
	for (let yr = 0; yr < 3; yr++) {
		for (const w of [...spring, ...autumn]) {
			const late = w < 20;
			for (const [j, y] of [150, 196, 242].entries())
				out[`c${n}_${j}`] = rect(x, y, w, 46, {
					tone: late ? 'accent' : 'given',
					fill: late ? 0.55 : 0.12,
					width: late ? 3 : 1.5
				});
			x += w;
			n++;
		}
	}
	const yearW = spring.reduce((a, b) => a + b, 0) + autumn.reduce((a, b) => a + b, 0);
	const x1 = 64 + yearW;
	const springW = spring.reduce((a, b) => a + b, 0);
	return {
		...out,
		spT: text(x1 + springW / 2, 128, 'spring wood', { size: 16, tone: 'given' }),
		auL: segment(x1 + springW + 25, 146, x1 + springW + 60, 112, { tone: 'muted', width: 1.2 }),
		auT: text(x1 + springW + 64, 104, 'autumn wood', { size: 16, tone: 'accent', anchor: 'start' }),
		brL: segment(x1, 306, x1 + yearW, 306, { tone: 'unknown', width: 2.5, arrow: 'both' }),
		brT: text(x1 + yearW / 2, 334, 'one year = one ring', { size: 17, tone: 'unknown' }),
		dir: segment(560, 380, 720, 380, { tone: 'muted', width: 2.5, arrow: 'end' }),
		dirT: text(550, 386, 'towards the bark', { size: 15, tone: 'muted', anchor: 'end' }),
		title: text(400, 50, 'Wood seen under a lens, cut across', { size: 18 })
	};
}

// ── Step 5: matching ring patterns ─────────────────────────────────────────
const CLIMATE = [
	18, 20, 8, 22, 16, 7, 19, 21, 14, 20, 6, 18, 22, 15, 9, 20, 17, 21, 8, 19, 16, 22, 12, 18
].map((w) => w * 1.5);

function strip(
	id: string,
	y: number,
	from: number,
	to: number,
	x0: number,
	tone: 'given' | 'accent'
): Entities {
	const out: Entities = {};
	let x = x0;
	for (let i = 0; i < from; i++) x += CLIMATE[i]!;
	const start = x;
	for (let i = from; i < to; i++) {
		x += CLIMATE[i]!;
		out[`${id}${i}`] = segment(x, y, x, y + 50, {
			tone: CLIMATE[i]! < 15 ? 'error' : 'accent',
			width: CLIMATE[i]! < 15 ? 3.5 : 2
		});
	}
	out[`${id}Box`] = rect(start, y, x - start, 50, { tone, fill: 0.15, width: 2 });
	return out;
}

function matching(): Entities {
	const out: Entities = {
		...strip('b', 110, 0, 15, 90, 'accent'),
		...strip('t', 260, 8, 24, 90, 'given'),
		bT: text(90, 92, 'beam from an old house', { size: 16, anchor: 'start' }),
		tT: text(780, 336, 'living tree, cut this year', { size: 16, anchor: 'end' })
	};
	let x = 90;
	for (let i = 0; i < 15; i++) {
		x += CLIMATE[i]!;
		if (i >= 8 && CLIMATE[i]! < 15)
			out[`m${i}`] = segment(x, 160, x, 260, { tone: 'error', width: 1.5, dashed: true });
	}
	out.dryT = text(
		400,
		400,
		'Narrow rings (red) are dry years. The same pattern in both dates the beam.',
		{ size: 16 }
	);
	return out;
}

// ── Step 6: heartwood and sapwood ──────────────────────────────────────────
function heartwood(): Entities {
	return {
		...stump(250, 225, 'heart'),
		hL: segment(250, 210, 470, 146, { tone: 'muted', width: 1.2 }),
		hT: text(478, 140, 'heartwood: dark, dead,', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		hT2: text(478, 162, 'no water flow', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		sL: segment(250 + BOUNDS[9]!, 225, 470, 240, { tone: 'muted', width: 1.2 }),
		sT: text(478, 240, 'sapwood: pale, carries water', {
			size: 16,
			tone: 'given',
			anchor: 'start'
		}),
		bL: segment(250 + 105, 225 + 105, 470, 330, { tone: 'muted', width: 1.2 }),
		bT: text(478, 330, 'bark', { size: 16, tone: 'accent', anchor: 'start' })
	};
}

// ── Steps 7, 8: the bark, cut through ──────────────────────────────────────
function barkLayers(lenticel: boolean): Entities {
	const L = 200;
	const R = 560;
	const out: Entities = {
		cork: rect(L, 50, R - L, 60, { tone: 'accent', fill: 0.45, width: 1.5 }),
		phg: rect(L, 110, R - L, 14, { tone: 'result', fill: 0.6, width: 1 }),
		phd: rect(L, 124, R - L, 40, { tone: 'result', fill: 0.12, width: 1 }),
		sph: rect(L, 164, R - L, 70, { tone: 'given', fill: 0.35, width: 1 }),
		vc: rect(L, 234, R - L, 14, { tone: 'result', fill: 0.6, width: 1 }),
		sxy: rect(L, 248, R - L, 150, { tone: 'blue', fill: 0.1, width: 1 }),
		perB: segment(186, 50, 186, 164, { tone: 'result', width: 2.5 }),
		perT: text(178, 112, 'periderm', { size: 16, tone: 'result', anchor: 'end' }),
		barkB: segment(80, 50, 80, 234, { tone: 'accent', width: 2.5 }),
		barkT: text(70, 148, 'bark', { size: 16, tone: 'accent', anchor: 'end' }),
		outT: text(380, 36, 'outside', { size: 14, tone: 'muted' })
	};
	const lab = (id: string, y: number, t: string, tone: 'accent' | 'result' | 'given' | 'blue') => {
		out[`${id}T`] = text(576, y + 5, t, { size: 15, tone, anchor: 'start' });
	};
	lab('cork', 80, 'cork (phellem)', 'accent');
	lab('phg', 117, 'cork cambium (phellogen)', 'result');
	lab('phd', 144, 'phelloderm', 'result');
	lab('sph', 199, 'secondary phloem', 'given');
	lab('vc', 241, 'vascular cambium', 'result');
	lab('sxy', 320, 'secondary xylem (wood)', 'blue');
	for (let x = L + 12; x < R; x += 24)
		for (const y of [64, 86])
			if (!lenticel || Math.abs(x - 380) > 60)
				out[`k${x}_${y}`] = rect(x - 8, y - 8, 16, 14, { tone: 'accent', fill: 0.5, width: 1 });
	if (lenticel) {
		out.len = polygon([310, 110, 340, 66, 380, 40, 420, 66, 450, 110], {
			tone: 'result',
			fill: 0.15,
			width: 2
		});
		[
			[350, 90],
			[380, 70],
			[410, 90],
			[365, 100],
			[395, 100],
			[380, 55]
		].forEach(([x, y], i) => {
			out[`lc${i}`] = circle(x!, y!, 8, { tone: 'result' });
		});
		out.o2 = segment(330, 20, 356, 60, { tone: 'error', width: 2.5, arrow: 'end' });
		out.co2 = segment(404, 60, 430, 20, { tone: 'muted', width: 2.5, arrow: 'end' });
		out.gT = text(226, 30, 'oxygen in', { size: 14, tone: 'error', anchor: 'start' });
		out.gT2 = text(440, 30, 'CO₂ out', { size: 14, tone: 'muted', anchor: 'start' });
		delete out.outT;
	}
	return out;
}

// ── Step 9: palms ──────────────────────────────────────────────────────────
function palms(): Entities {
	return {
		m: stemSection(200, 190, 'monocot', { s: 0.75 }),
		...stump(580, 200, 'plain'),
		mT: text(200, 330, 'palm or bamboo', { size: 18 }),
		mT2: text(200, 356, 'closed bundles, no rings', { size: 15, bold: false }),
		dT: text(580, 392, 'mango', { size: 18 }),
		dT2: text(580, 416, 'a cambium ring adds wood', { size: 15, bold: false })
	};
}

const M0 = { cambium: '?', ring: '?', age: '?' };
const M1 = { cambium: 'xylem in, phloem out', ring: '?', age: '?' };
const M2 = { cambium: 'xylem in, phloem out', ring: 'spring + autumn wood', age: '?' };
const M3 = { cambium: 'xylem in, phloem out', ring: 'spring + autumn wood', age: '12 years' };

const lesson: LessonInput = {
	id: 'secondary-growth',
	title: 'Tree rings: how trunks get thick',
	summary:
		'Count the rings on a stump and you know the tree’s age. Follow the cambium as it lays down wood year after year, and see why the rings, the heartwood and the bark form.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['inside-roots-stems-leaves'],
	metrics: [
		{ key: 'cambium', label: 'The cambium makes' },
		{ key: 'ring', label: 'One ring is' },
		{ key: 'age', label: 'Age of the stump' }
	],
	goals: [
		{ text: 'Explain how the vascular cambium adds secondary xylem and phloem', step: 3 },
		{ text: 'Explain annual rings from spring and autumn wood', step: 4 },
		{ text: 'Tell heartwood from sapwood', step: 6 },
		{ text: 'Describe cork cambium, periderm, bark and lenticels', step: 8 }
	],
	steps: [
		{
			short: 'A stump',
			chapter: 'problem',
			title: 'What do the rings count?',
			body: [
				'Look at a freshly cut tree stump. Pale bands and thin dark lines circle the centre, one inside the next, like the rings round a stone dropped in a pond.',
				'People say you can count them to find the tree’s age. <b>But why would wood grow in rings at all?</b>'
			],
			changes: ['+ a stump with its rings'],
			metrics: M0,
			scene: { entities: opening() }
		},
		{
			short: 'The ring forms',
			chapter: 'explore',
			title: 'The cambium closes into a ring',
			body: [
				'A young dicot stem has cambium in each bundle, between the phloem and the xylem. Soon the cells between the bundles start to divide too, and the strips join into one complete cylinder: the <b>vascular cambium</b>.',
				'Dicot trees such as mango and teak, and conifers such as pine, all grow this way. Their roots thicken with a vascular cambium too, though it first forms a little differently.'
			],
			changes: ['− stump', '+ a young dicot stem', '~ its cambium ring glows'],
			metrics: M0,
			scene: { entities: ringForms() }
		},
		{
			short: 'Year by year',
			chapter: 'explore',
			title: 'Wood inwards, phloem outwards',
			body: [
				'The cambium cells divide over and over. The new cells on the inner side become <b>secondary xylem</b>: wood. Those on the outer side become <b>secondary phloem</b>. Drag the slider through the years.',
				'The cambium is far more active on its inner side, so wood piles up thickly while the phloem stays a thin layer. Old phloem is pushed outwards and crushed. This widening is <b>secondary growth</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The cambium does not move outwards on its own. It stays just under the bark, and is pushed outwards by the wood it has made.'
			},
			changes: ['− young stem', '+ a stem, drawn as rings', '+ slider: years of growth'],
			metrics: M1,
			interact: {
				kind: 'slider',
				controls: [{ key: 'years', label: 'Years', min: 0, max: 3, step: 1, value: 1 }]
			},
			scene: growing(1).scene,
			live: (v) => growing(Number(v.years))
		},
		{
			short: 'Spring, autumn',
			chapter: 'explore',
			title: 'Why the wood comes in bands',
			body: [
				'In spring, with water and warmth, the cambium is very busy. It makes many <b>wide vessels</b> with thin walls: light, pale <b>spring wood</b> (early wood). In autumn it slows down and makes <b>narrow cells with thick walls</b>: dense, dark <b>autumn wood</b> (late wood). In winter it rests.',
				'Then the pattern starts again. Each pale band plus dark band is one year’s wood: an <b>annual ring</b>, or growth ring.'
			],
			changes: ['− the stem', '+ wood cells, enlarged', '+ one year’s ring marked'],
			metrics: M2,
			scene: { entities: woodCells() }
		},
		{
			short: 'Dating wood',
			chapter: 'prove',
			title: 'Rings record the weather',
			body: [
				'In a dry year the cambium makes little wood, so that ring is narrow. Trees of one kind in a region share the same run of wet and dry years, so they carry much the same pattern of wide and narrow rings.',
				'Match the pattern in a living tree to the pattern in an old beam, and you can tell the year the beam’s tree was felled. Dating wood by its rings is <b>dendrochronology</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Where the climate barely changes through the year, as in many wet tropical forests, rings may be faint or not one per year.'
			},
			changes: [
				'− wood cells',
				'+ ring patterns from a beam and a living tree',
				'+ matching dry years'
			],
			metrics: M2,
			scene: { entities: matching() }
		},
		{
			short: 'Heart and sap',
			chapter: 'explore',
			title: 'Heartwood and sapwood',
			body: [
				'In an older trunk the centre is darker. This <b>heartwood</b> is old wood whose last living cells have died, and whose cells are filled with tannins, resins, gums and oils. It no longer carries water, but it is hard and resists insects and decay: the prized part of a teak or sheesham log.',
				'The paler outer wood, the <b>sapwood</b>, is younger. Its xylem still carries water and minerals up the tree.'
			],
			changes: ['− strips', '~ the stump returns', '+ dark heartwood in the centre'],
			metrics: M2,
			scene: { entities: heartwood() }
		},
		{
			short: 'Bark',
			chapter: 'explore',
			title: 'A second cambium makes cork',
			body: [
				'As the trunk widens, the old epidermis splits. A second ring of dividing cells, the <b>cork cambium</b> (phellogen), forms in the cortex. It makes <b>cork</b> (phellem) outwards and a thin <b>phelloderm</b> inwards. These three layers are the <b>periderm</b>.',
				'Cork cells are dead and their walls are soaked in <b>suberin</b>, a waxy, waterproof substance. Bottle corks are cut from the thick bark of the cork oak. <b>Bark</b> means everything outside the vascular cambium, including the secondary phloem.'
			],
			changes: ['− stump', '+ the outer layers of a trunk, cut through'],
			metrics: M2,
			scene: { entities: barkLayers(false) }
		},
		{
			short: 'Lenticels',
			chapter: 'explore',
			title: 'Breathing holes in the bark',
			body: [
				'Cork keeps water in, but the living cells beneath still need oxygen. Here and there the cork cambium makes loosely packed cells instead of cork. They push through as small raised spots or lines: <b>lenticels</b>.',
				'Air diffuses in and out through the gaps between these cells. You can see lenticels on cherry and birch bark, and as tiny dots on a potato’s skin.'
			],
			changes: ['~ part of the cork becomes a lenticel', '+ oxygen in, carbon dioxide out'],
			metrics: M2,
			scene: { entities: barkLayers(true) }
		},
		{
			short: 'Palms',
			chapter: 'insight',
			title: 'Why a palm trunk has no rings',
			body: [
				'Cut a coconut palm or a bamboo and you find no rings. Most monocots have <b>closed bundles</b>, with no cambium, so they cannot add wood year after year.',
				'A palm gets most of its width while young, close to its growing tip, and then grows mostly upwards. A few monocots, such as <i>Dracaena</i>, do thicken, using a different kind of cambium.'
			],
			changes: ['− bark', '+ a palm stem beside a mango stump'],
			metrics: M2,
			scene: { entities: palms() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Count the rings',
			body: [
				'Back to the stump. Each ring is one year’s spring wood and autumn wood, laid down by the cambium just under the bark. Count the dark lines from the centre out: <b>12</b>. In a climate with clear seasons, this tree was about 12 years old.',
				'The wide rings were good years; the narrow ones were dry or cold. The stump is a diary written in wood.'
			],
			changes: ['− palm', '~ the stump, each ring highlighted'],
			metrics: M3,
			scene: {
				entities: {
					...stump(250, 225, 'count'),
					a1: text(600, 200, '12 rings', { size: 26, tone: 'unknown' }),
					a2: text(600, 240, '= about 12 years', { size: 20 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>vascular cambium</b> forms a ring and makes <b>secondary xylem</b> (wood) inwards and <b>secondary phloem</b> outwards, far more xylem than phloem.</li><li><b>Spring (early) wood</b>: wide vessels, pale. <b>Autumn (late) wood</b>: narrow, thick-walled, dark. Together, one <b>annual ring</b>; ring counting and matching is <b>dendrochronology</b>.</li><li><b>Heartwood</b>: dark, dead, durable, no water flow. <b>Sapwood</b>: pale, conducts water.</li><li><b>Cork cambium</b> (phellogen) makes cork and phelloderm: the <b>periderm</b>. <b>Bark</b> is everything outside the vascular cambium. <b>Lenticels</b> let air through.</li><li>Most monocots have no cambium and no rings.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: water in a plant always moves one way, from high water potential to low. What is water potential?'
			},
			changes: ['~ the counted stump stays'],
			metrics: M3,
			scene: { entities: stump(400, 225, 'count') }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A carpenter wants timber that resists termites and decay. Which part of the trunk should he choose?',
			choices: [
				{ text: 'Sapwood, because it is younger' },
				{ text: 'Heartwood', correct: true },
				{ text: 'The secondary phloem' },
				{ text: 'The cork' }
			],
			explain:
				'Heartwood is filled with tannins, resins and oils that make it hard and resistant to insects and microbes.'
		},
		{
			kind: 'choice',
			question: 'Which of these is part of the bark?',
			choices: [
				{ text: 'Sapwood' },
				{ text: 'Secondary phloem', correct: true },
				{ text: 'Heartwood' },
				{ text: 'Pith' }
			],
			explain:
				'Bark is every tissue outside the vascular cambium, so it includes the secondary phloem as well as the periderm.'
		},
		{
			kind: 'choice',
			question: 'Why is autumn wood darker than spring wood?',
			choices: [
				{ text: 'Its cells are narrow with thick walls, so it is denser', correct: true },
				{ text: 'It is full of chlorophyll from the falling leaves' },
				{ text: 'It is made of phloem instead of xylem' }
			],
			explain:
				'In autumn the cambium makes small, thick-walled xylem cells, so the wood is denser and looks darker.'
		},
		{
			kind: 'number',
			question:
				'A stump from a forest with cold winters shows 46 rings. A nail found 30 rings in from the bark was hammered into the trunk. How many years before the tree was cut did the nail go in, roughly?',
			answer: 30,
			tolerance: 1,
			unit: 'years',
			explain:
				'One ring forms each year just under the bark, so wood 30 rings in from the bark is about 30 years old.'
		}
	]
};

export default lesson;
