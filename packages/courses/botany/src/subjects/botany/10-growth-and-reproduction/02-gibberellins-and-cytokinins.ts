import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, gibberellins-and-cytokinins.
 * Facts (NCERT Class 11 "Plant Growth and Development"; Campbell ch. 39;
 * Raven): bakanae ("foolish seedling") disease of rice is caused by the
 * fungus Gibberella fujikuroi (now Fusarium fujikuroi); infected seedlings
 * grow abnormally tall, thin and pale and often fall over. E. Kurosawa
 * (1926) showed that a sterile filtrate of the fungus caused the symptoms
 * in healthy rice. The active substance was purified by Japanese chemists
 * in the 1930s and named gibberellin; NCERT: more than 100 gibberellins
 * are known (GA1, GA2, GA3 ...); GA3 (gibberellic acid) was the first
 * discovered and is the most studied. Effects (NCERT): increase the length
 * of the axis (grape stalks), internode elongation, bolting in beet and
 * cabbage and other rosette plants, sugarcane stem length and yield, speed
 * up malting in brewing, delay senescence of fruits; dwarf mutants (pea,
 * maize) grow tall when given GA (Campbell). In a germinating cereal grain
 * the embryo releases GA, which makes the aleurone layer produce
 * alpha-amylase that digests endosperm starch to sugars (Campbell).
 * Green Revolution: semi-dwarf wheats carry Rht (Reduced height) genes from
 * the Japanese variety Norin 10 and respond weakly to gibberellin; semi-
 * dwarf rice (e.g. IR8) carries sd1, a defect in gibberellin synthesis.
 * Short stiff straw does not lodge (fall over) under heavy fertiliser.
 * Cytokinins: Skoog and Miller's group (1955) found kinetin, a modified
 * adenine, in autoclaved herring sperm DNA; kinetin does not occur
 * naturally in plants; zeatin was later isolated from maize kernels and
 * coconut milk (NCERT). Cytokinins promote cell division, are made where
 * cells divide fast, e.g. root tips (carried up in the xylem), help side
 * buds grow (against apical dominance) and delay leaf senescence
 * (Richmond and Lang, 1957). Skoog and Miller (1957), tobacco callus:
 * high auxin to cytokinin gives roots, high cytokinin to auxin gives
 * shoots, a balance keeps the callus growing undifferentiated.
 *
 * Built from generic shapes: rice seedlings, flask and filter, pea plants,
 * barley grain section, grape bunches, wheat plants, the leaf, and the
 * tissue-culture jar.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 20): number[] {
	const out: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		out.push(Math.round(cx + ex * c - ey * s), Math.round(cy + ex * s + ey * c));
	}
	return out;
}

// ── Step 1: a row of rice seedlings, one foolish ────────────────────────────
function seedling(
	id: string,
	x: number,
	h: number,
	o: { tone?: Tone; lean?: number } = {}
): Entities {
	const tone = o.tone ?? 'result';
	const lean = o.lean ?? 0;
	const top = 360 - h;
	const tx = x + lean;
	return {
		[`${id}a`]: polygon([x, 360, (x + tx) / 2 - 2, (360 + top) / 2, tx, top], {
			tone,
			width: 3.5,
			open: true
		}),
		[`${id}b`]: polygon([x, 360, x - 14 + lean * 0.4, 360 - h * 0.6], {
			tone,
			width: 2.5,
			open: true
		}),
		[`${id}c`]: polygon([x, 360, x + 14 + lean * 0.4, 360 - h * 0.55], {
			tone,
			width: 2.5,
			open: true
		})
	};
}

function paddy(): Entities {
	const out: Entities = {
		water: rect(40, 360, 470, 30, { tone: 'blue', fill: 0.15, width: 0 }),
		mud: segment(40, 390, 510, 390, { tone: 'accent', width: 3 })
	};
	[80, 140, 200, 260, 380, 440].forEach((x, i) => Object.assign(out, seedling(`n${i}`, x, 110)));
	Object.assign(out, seedling('f', 320, 260, { tone: 'given', lean: 60 }));
	out.fT = text(400, 70, 'infected: tall, thin, pale', {
		size: 15,
		tone: 'given',
		anchor: 'start'
	});
	out.fL = segment(396, 74, 378, 98, { tone: 'muted', width: 1.2 });
	out.info = panel(
		540,
		130,
		235,
		[
			'Rice seedlings grow too tall',
			'Thin, pale, often fall over',
			'Spreads from plant to plant',
			'What makes them grow?'
		],
		{
			title: 'Bakanae: “foolish seedling”',
			size: 15,
			lineH: 32,
			highlight: 3
		}
	);
	return out;
}

// ── Step 2: Kurosawa's filtrate ─────────────────────────────────────────────
function filtrate(): Entities {
	const out: Entities = {
		flask: polygon([80, 140, 80, 200, 40, 300, 160, 300, 120, 200, 120, 140], {
			tone: 'blue',
			fill: 0.08,
			width: 2.5
		}),
		broth: polygon([58, 255, 142, 255, 160, 300, 40, 300], { tone: 'given', fill: 0.35, width: 0 }),
		fung1: polygon([60, 262, 80, 250, 100, 265, 120, 248, 140, 262], {
			tone: 'muted',
			width: 2,
			open: true
		}),
		flT: text(100, 330, 'fungus grown', { size: 15, bold: false }),
		flT2: text(100, 352, 'in broth', { size: 15, bold: false }),
		a1: segment(180, 230, 250, 230, { tone: 'muted', width: 2.5, arrow: 'end' }),
		funnel: polygon([270, 170, 370, 170, 330, 240, 330, 280, 310, 280, 310, 240], {
			tone: 'ink',
			fill: 0.05,
			width: 2.5
		}),
		filter: polygon([280, 178, 360, 178, 320, 238], { tone: 'muted', fill: 0.2, width: 1.5 }),
		drop: circle(320, 300, 7, { tone: 'given', filled: true }),
		fiT: text(320, 330, 'filtered:', { size: 15, bold: false }),
		fiT2: text(320, 352, 'no fungus left', { size: 15, bold: false }),
		a2: segment(390, 230, 460, 230, { tone: 'muted', width: 2.5, arrow: 'end' }),
		water: rect(480, 360, 290, 24, { tone: 'blue', fill: 0.15, width: 0 }),
		...seedling('c', 540, 110),
		...seedling('t', 690, 240),
		cT: text(540, 410, 'water only', { size: 15, bold: false }),
		tT: text(690, 410, 'a few drops of filtrate', { size: 15, bold: false }),
		cap: text(400, 60, 'Kurosawa, 1926: the fungus is not needed, only what it makes', { size: 15 })
	};
	return out;
}

// ── Step 3: stems lengthen ──────────────────────────────────────────────────
function pea(id: string, x: number, internode: number, nodes: number): Entities {
	const out: Entities = {};
	const top = 380 - internode * nodes;
	out[`${id}s`] = segment(x, 380, x, top, { tone: 'result', width: 5 });
	for (let i = 1; i <= nodes; i++) {
		const y = 380 - internode * i;
		const d = i % 2 ? -1 : 1;
		out[`${id}l${i}`] = polygon(ellR(x + d * 22, y, 20, 9, d * 15), {
			tone: 'result',
			fill: 0.45,
			width: 1.5
		});
	}
	return out;
}

function stems(): Entities {
	return {
		ground: segment(60, 380, 600, 380, { tone: 'accent', width: 3 }),
		...pea('d', 140, 22, 6),
		...pea('g', 320, 48, 6),
		...pea('n', 500, 50, 6),
		dT: text(140, 405, 'dwarf pea', { size: 15 }),
		gT: text(320, 405, 'dwarf pea + GA', { size: 15, tone: 'accent' }),
		nT: text(500, 405, 'tall pea', { size: 15 }),
		same: text(140, 180, 'same number', { size: 15, bold: false }),
		same2: text(140, 202, 'of leaves', { size: 15, bold: false }),
		info: panel(
			615,
			90,
			165,
			['Longer gaps', 'between leaves', '(internodes),', 'not more leaves'],
			{
				title: 'GA lengthens',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 4: a germinating barley grain ──────────────────────────────────────
function grain(): Entities {
	return {
		coat: polygon(ellR(330, 230, 230, 120), { tone: 'accent', fill: 0.08, width: 2.5 }),
		alr: polygon(ellR(345, 230, 200, 100, 0, 36), { tone: 'unknown', fill: 0.06, width: 5 }),
		endo: polygon(ellR(345, 230, 190, 92, 0, 36), { tone: 'given', fill: 0.2, width: 1 }),
		emb: polygon(ellR(132, 230, 40, 58), { tone: 'result', fill: 0.5, width: 2 }),
		ga1: segment(170, 200, 300, 145, { tone: 'accent', width: 2.5, arrow: 'end' }),
		gaT: text(245, 195, 'GA', { size: 16, tone: 'accent' }),
		am: segment(390, 146, 420, 200, { tone: 'unknown', width: 2.5, arrow: 'end' }),
		amT: text(470, 118, 'amylase', { size: 15, tone: 'unknown', anchor: 'start' }),
		amL: segment(466, 120, 412, 144, { tone: 'muted', width: 1.2 }),
		sug: segment(340, 260, 180, 250, { tone: 'given', width: 3, arrow: 'end' }),
		sugT: text(270, 285, 'sugar', { size: 16, tone: 'given' }),
		stT: text(420, 240, 'starch store', { size: 15, bold: false }),
		embL: segment(110, 300, 120, 282, { tone: 'muted', width: 1.2 }),
		embT: text(100, 318, 'embryo', { size: 15, tone: 'result' }),
		alL: segment(560, 140, 520, 172, { tone: 'muted', width: 1.2 }),
		alT: text(565, 132, 'aleurone layer', { size: 15, anchor: 'start', tone: 'unknown' }),
		cap: text(330, 390, 'A barley grain cut lengthways, as it starts to germinate (simplified)', {
			size: 15,
			bold: false
		}),
		note: text(330, 415, 'Brewers rely on this when they malt barley', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 5: grapes ──────────────────────────────────────────────────────────
function bunch(
	id: string,
	cx: number,
	top: number,
	r: number,
	gap: number,
	rows: number[]
): Entities {
	const out: Entities = {
		[`${id}st`]: segment(cx, top - 40, cx, top + rows.length * gap - 10, {
			tone: 'accent',
			width: 3
		})
	};
	rows.forEach((n, j) => {
		for (let i = 0; i < n; i++) {
			const x = cx + (i - (n - 1) / 2) * (2 * r + 3);
			out[`${id}${j}-${i}`] = circle(x, top + j * gap, r, { tone: 'result', filled: true });
		}
	});
	return out;
}

function grapes(): Entities {
	return {
		...bunch('u', 150, 120, 13, 24, [5, 5, 4, 4, 3, 2, 1]),
		...bunch('g', 400, 120, 18, 40, [4, 4, 3, 3, 2, 1]),
		uT: text(150, 380, 'untreated', { size: 15 }),
		uT2: text(150, 402, 'tight bunch, small grapes', { size: 15, bold: false }),
		gT: text(400, 380, 'sprayed with GA', { size: 15, tone: 'accent' }),
		gT2: text(400, 402, 'longer stalks, bigger grapes', { size: 15, bold: false }),
		info: panel(
			540,
			90,
			235,
			[
				'Seedless grapes: bigger',
				'Sugarcane: longer stems',
				'Barley: faster malting',
				'Seeds: dormancy broken'
			],
			{
				title: 'Gibberellins on the farm',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 6: tall and short wheat ────────────────────────────────────────────
function wheat(id: string, x: number, h: number, lodged: boolean): Entities {
	const out: Entities = {};
	[-14, 0, 14].forEach((dx, i) => {
		const bx = x + dx;
		const pts = lodged
			? [bx, 380, bx + 20, 380 - h * 0.45, bx + 90 + dx, 380 - h * 0.35, bx + 150 + dx, 360]
			: [bx, 380, bx + dx * 0.2, 380 - h * 0.5, bx + dx * 0.4, 380 - h];
		out[`${id}s${i}`] = polygon(pts, { tone: lodged ? 'given' : 'result', width: 3, open: true });
		const hx = pts[pts.length - 2]!;
		const hy = pts[pts.length - 1]!;
		out[`${id}h${i}`] = polygon(
			ellR(hx, hy - (lodged ? 0 : 16), lodged ? 18 : 7, lodged ? 7 : 18, 0),
			{ tone: 'given', fill: 0.6, width: 1.5 }
		);
	});
	return out;
}

function wheats(): Entities {
	return {
		ground: segment(40, 380, 560, 380, { tone: 'accent', width: 3 }),
		...wheat('t', 110, 260, true),
		...wheat('s', 420, 150, false),
		tT: text(150, 404, 'old tall wheat + fertiliser:', { size: 15, tone: 'given' }),
		tT2: text(150, 426, 'falls over', { size: 15, tone: 'given' }),
		sT: text(425, 410, 'semi-dwarf: stands', { size: 15, tone: 'result' }),
		info: panel(575, 90, 200, ['Wheat: weak', 'response to GA', 'Rice: makes', 'less GA'], {
			title: 'Why they are short',
			size: 15,
			lineH: 30
		})
	};
}

// ── Step 7: where kinetin came from ─────────────────────────────────────────
function kinetin(): Entities {
	const box = (
		id: string,
		x: number,
		y: number,
		w: number,
		l1: string,
		l2: string,
		tone: Tone
	): Entities => ({
		[`${id}b`]: rect(x, y, w, 76, { tone, fill: 0.1, width: 2 }),
		[`${id}1`]: text(x + w / 2, y + 26, l1, { size: 15, tone }),
		[`${id}2`]: text(x + w / 2, y + 52, l2, { size: 15, bold: false })
	});
	return {
		...box('a', 40, 90, 200, 'old herring sperm', 'DNA, heated', 'unknown'),
		ar1: segment(250, 128, 300, 128, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...box('b', 310, 90, 180, 'kinetin', 'a changed adenine', 'accent'),
		ar2: segment(500, 128, 550, 128, { tone: 'muted', width: 2.5, arrow: 'end' }),
		...box('c', 560, 90, 210, 'tobacco cells', 'start dividing', 'result'),
		k: text(400, 240, 'Kinetin is not a plant’s own hormone. The natural ones came later:', {
			size: 15,
			bold: false
		}),
		...box('d', 130, 280, 240, 'zeatin', 'from maize kernels', 'given'),
		...box('e', 430, 280, 240, 'coconut water', 'rich in cytokinins', 'given'),
		cap: text(400, 50, 'Skoog and Miller’s group, 1955: something that makes cells divide', {
			size: 15
		})
	};
}

// ── Step 8: staying young ───────────────────────────────────────────────────
function leafShape(cx: number, cy: number): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 24; i++) {
		const t = (i / 24) * Math.PI * 2;
		const y = -Math.cos(t);
		const w = Math.sin(t) * (0.55 + 0.45 * Math.sin(((y + 1) / 2) * Math.PI)) * 70;
		out.push(Math.round(cx + w), Math.round(cy + y * 140));
	}
	return out;
}

function youngLeaf(): Entities {
	return {
		l1: polygon(leafShape(170, 220), { tone: 'given', fill: 0.35, width: 2 }),
		m1: segment(170, 80, 170, 380, { tone: 'given', width: 2 }),
		l2: polygon(leafShape(420, 220), { tone: 'given', fill: 0.35, width: 2 }),
		m2: segment(420, 80, 420, 380, { tone: 'given', width: 2 }),
		spot: circle(420, 230, 40, { tone: 'result', filled: true }),
		spot2: circle(420, 230, 40, { tone: 'result' }),
		t1: text(170, 410, 'cut leaf, a week later', { size: 15, bold: false }),
		t2: text(420, 410, 'same, one spot of cytokinin', { size: 15, bold: false }),
		sT: text(480, 150, 'stays green', { size: 15, tone: 'result', anchor: 'start' }),
		sL: segment(476, 155, 446, 200, { tone: 'muted', width: 1.2 }),
		info: panel(
			560,
			210,
			215,
			[
				'Made in root tips,',
				'carried up in the xylem',
				'Cells keep dividing',
				'Side buds grow',
				'Leaves age more slowly'
			],
			{
				title: 'Cytokinins',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 9: the auxin : cytokinin balance ───────────────────────────────────
type Mix = 'auxin' | 'equal' | 'cyto';

function culture(mix: Mix) {
	const out: Entities = {
		jar: polygon([110, 110, 110, 390, 370, 390, 370, 110], {
			tone: 'ink',
			fill: 0.03,
			width: 2.5,
			open: true
		}),
		gel: rect(112, 320, 256, 68, { tone: 'teal', fill: 0.2, width: 0 }),
		callus: polygon(ellR(240, 305, mix === 'equal' ? 70 : 50, mix === 'equal' ? 34 : 26, 0, 24), {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		gelT: text(240, 415, 'jelly with sugar, salts and two hormones', { size: 15, bold: false })
	};
	for (let i = 0; i < 5; i++) {
		const x = 200 + i * 20;
		if (mix === 'auxin')
			out[`r${i}`] = polygon([x, 320, x - 6 + i * 3, 350, x - 10 + i * 5, 380], {
				tone: 'muted',
				width: 2.5,
				open: true
			});
		if (mix === 'cyto') {
			out[`s${i}`] = segment(x, 285, x + (i - 2) * 8, 200 - (i % 2) * 20, {
				tone: 'result',
				width: 3
			});
			out[`sl${i}`] = polygon(ellR(x + (i - 2) * 8, 196 - (i % 2) * 20, 12, 6, (i - 2) * 25), {
				tone: 'result',
				fill: 0.5,
				width: 1.5
			});
		}
	}
	const result =
		mix === 'auxin'
			? 'roots grow'
			: mix === 'cyto'
				? 'shoots grow'
				: 'a shapeless lump (callus) keeps growing';
	out.res = text(580, 300, result, {
		size: 16,
		tone: mix === 'auxin' ? 'muted' : mix === 'cyto' ? 'result' : 'given'
	});
	out.info = panel(
		430,
		110,
		300,
		['More auxin → roots', 'Balanced → callus', 'More cytokinin → shoots'],
		{
			title: 'Skoog and Miller, 1957',
			size: 15,
			lineH: 32,
			highlight: mix === 'auxin' ? 0 : mix === 'equal' ? 1 : 2
		}
	);
	return {
		scene: { entities: out },
		metrics: {
			ratio: mix === 'auxin' ? 'auxin high' : mix === 'cyto' ? 'cytokinin high' : 'balanced'
		}
	};
}

const lesson: LessonInput = {
	id: 'gibberellins-and-cytokinins',
	title: 'Gibberellins and cytokinins: grow tall, stay young',
	summary:
		'A rice disease that made seedlings shoot up and topple led to a growth hormone, gibberellin. A strange experiment with fish sperm led to another, cytokinin. Together with auxin they decide how tall a plant grows and whether a lump of cells makes roots or shoots.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['auxin-and-tropisms'],
	metrics: [
		{ key: 'cause', label: 'Cause of bakanae' },
		{ key: 'ratio', label: 'Auxin : cytokinin' }
	],
	goals: [
		{ text: 'Explain how bakanae disease led to gibberellins', step: 2 },
		{ text: 'List what gibberellins do in stems, seeds and fruit', step: 5 },
		{ text: 'Explain why Green Revolution crops are short', step: 6 },
		{
			text: 'Describe what cytokinins do and how the auxin : cytokinin ratio decides roots or shoots',
			step: 9
		}
	],
	steps: [
		{
			short: 'Foolish seedlings',
			chapter: 'problem',
			title: 'Rice that grew too tall',
			body: [
				'Japanese rice farmers in the 1800s already knew a disease they called <b>bakanae</b>, “foolish seedling”. Infected seedlings shot up far taller than their neighbours, thin and pale, and often fell over or died.',
				'Growing tall sounds healthy, so why would a disease cause it? <b>What was making these seedlings grow?</b>'
			],
			changes: ['+ a row of rice seedlings, one too tall and leaning', '+ panel: bakanae'],
			metrics: { cause: '?', ratio: '?' },
			scene: { entities: paddy() }
		},
		{
			short: 'Kurosawa’s test',
			chapter: 'prove',
			title: 'How do we know? A fungus and its juice',
			body: [
				'Infected plants carry a fungus, now called <i>Fusarium fujikuroi</i> (earlier <i>Gibberella fujikuroi</i>). In 1926 Eiichi Kurosawa grew it in broth, then filtered the broth so that no fungus was left.',
				'Drops of this clear liquid made healthy rice grow tall and spindly. So the cause was a <b>chemical made by the fungus</b>. Chemists purified it in the 1930s and named it <b>gibberellin</b>, after the fungus.'
			],
			changes: [
				'− paddy',
				'+ fungus in broth → filter → healthy rice treated with the filtrate grows tall'
			],
			metrics: { cause: 'a chemical', ratio: '?' },
			scene: { entities: filtrate() }
		},
		{
			short: 'Longer stems',
			chapter: 'explore',
			title: 'Plants make it too',
			body: [
				'Healthy plants turned out to make gibberellins themselves; more than 100 are known, named GA1, GA2, GA3 and so on. The fungus had simply flooded the rice with gibberellins, mainly <b>gibberellic acid (GA3)</b>.',
				'Gibberellins make stems longer by lengthening the stretches between leaves, the <b>internodes</b>. Some dwarf pea and maize plants are short because they make too little; given GA, they grow as tall as normal plants. Cabbage and beet use GA to shoot up a tall flowering stalk, called <b>bolting</b>.'
			],
			changes: ['− filtrate', '+ dwarf pea, dwarf pea given GA, tall pea'],
			metrics: { cause: 'gibberellin (GA)', ratio: '?' },
			scene: { entities: stems() }
		},
		{
			short: 'Waking a grain',
			chapter: 'explore',
			title: 'Gibberellin wakes a cereal grain',
			body: [
				'When a soaked barley grain starts to germinate, its embryo releases <b>gibberellin</b>. It reaches the <b>aleurone layer</b>, a thin skin of living cells round the food store.',
				'There it switches on the enzyme <b>amylase</b>, which breaks the stored starch into sugar. The sugar feeds the growing embryo. Brewers use the same chain when they malt barley, and GA can be added to speed malting up.'
			],
			changes: [
				'− pea plants',
				'+ a barley grain in section: embryo, aleurone layer, starch store',
				'+ arrows: GA → amylase → sugar'
			],
			metrics: { cause: 'gibberellin (GA)', ratio: '?' },
			scene: { entities: grain() }
		},
		{
			short: 'On the farm',
			chapter: 'technique',
			title: 'Bigger grapes, longer sugarcane',
			body: [
				'Grape growers spray seedless grape varieties with GA. The bunch stalks grow longer, so the bunch is looser, and the grapes grow bigger.',
				'Sprayed sugarcane grows longer stems, so each plant holds more sugar. GA can also break the rest period of seeds and buds, so they sprout sooner.'
			],
			changes: [
				'− grain',
				'+ two grape bunches: untreated and sprayed with GA',
				'+ panel: farm uses'
			],
			scene: { entities: grapes() }
		},
		{
			short: 'Short on purpose',
			chapter: 'insight',
			title: 'The Green Revolution was short',
			body: [
				'In the 1960s farmers gave wheat and rice more fertiliser to get heavier grain. Tall old varieties grew heavy heads on weak stems and fell over in wind and rain, called <b>lodging</b>, and much of the grain was lost.',
				'The new semi-dwarf varieties stand firm. Wheat with <i>Rht</i> genes, from the Japanese variety Norin 10, responds only weakly to gibberellin. Rice such as IR8 carries a gene that makes less of it. Short, stiff stems hold up the heavy heads.'
			],
			callout: {
				kind: 'insight',
				text: 'The genes behind the Green Revolution were only identified decades later, in the late 1990s and early 2000s. A later lesson tells the full story and its costs.'
			},
			changes: [
				'− grapes',
				'+ tall wheat fallen over, semi-dwarf wheat standing',
				'+ panel: why they are short'
			],
			scene: { entities: wheats() }
		},
		{
			short: 'Cytokinins',
			chapter: 'prove',
			title: 'A hormone from fish sperm DNA?',
			body: [
				'In the 1950s Folke Skoog and Carlos Miller were trying to make tobacco cells divide in a dish. An old, heated sample of herring sperm DNA did it. The active substance was <b>kinetin</b>, a changed form of adenine, one of the bases of DNA.',
				'Kinetin is not one of a plant’s own hormones, but it led to the natural ones: <b>zeatin</b>, from maize kernels, and others in coconut water. Because they drive cell division (cytokinesis), the group is called <b>cytokinins</b>.'
			],
			changes: [
				'− wheat',
				'+ herring sperm DNA → kinetin → dividing tobacco cells',
				'+ zeatin and coconut water'
			],
			scene: { entities: kinetin() }
		},
		{
			short: 'Staying young',
			chapter: 'explore',
			title: 'Cytokinins keep leaves young',
			body: [
				'Cytokinins are made where cells divide fast, especially in root tips, and travel up in the xylem. They help side buds grow, working against the apical dominance of auxin.',
				'They also slow ageing. A leaf cut from a plant turns yellow within days. Put a drop of cytokinin on one spot, and that spot stays green while the rest yellows: the cells there keep their chlorophyll and proteins. The ageing of leaves is called <b>senescence</b>.'
			],
			changes: [
				'− kinetin story',
				'+ two cut leaves yellowing; one has a green spot where cytokinin was put',
				'+ panel: what cytokinins do'
			],
			scene: { entities: youngLeaf() }
		},
		{
			short: 'Roots or shoots',
			chapter: 'prove',
			title: 'The balance decides roots or shoots',
			body: [
				'In 1957 Skoog and Miller grew lumps of tobacco tissue, called <b>callus</b>, on jelly with both auxin and cytokinin. Switch between the mixtures to see what they found.',
				'More auxin than cytokinin, and the callus grew <b>roots</b>. More cytokinin, and it grew <b>shoots</b>. A balance kept it growing as a shapeless lump. Hormones rarely act alone: the <b>ratio</b> carries the message. Plant tissue culture labs use this every day to grow whole plants from a few cells.'
			],
			changes: [
				'− leaves',
				'+ a culture jar with callus',
				'+ switch: more auxin, balanced, more cytokinin'
			],
			interact: {
				kind: 'toggle',
				key: 'mix',
				label: 'Hormone mix',
				value: 'equal',
				options: [
					{ value: 'auxin', label: 'More auxin' },
					{ value: 'equal', label: 'Balanced' },
					{ value: 'cyto', label: 'More cytokinin' }
				]
			},
			metrics: culture('equal').metrics,
			scene: culture('equal').scene,
			live: (v) => {
				const m = String(v.mix);
				return culture(m === 'auxin' || m === 'cyto' ? m : 'equal');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Bakanae</b>: a fungus floods rice with <b>gibberellin</b>, so seedlings grow too tall (Kurosawa, 1926).</li><li>Gibberellins lengthen <b>internodes</b>, cause <b>bolting</b>, and make cereal grains produce <b>amylase</b> as they germinate.</li><li>Uses: bigger seedless grapes, longer sugarcane, faster malting, breaking dormancy.</li><li>Semi-dwarf Green Revolution wheat and rice have changes in the gibberellin system, so they do not lodge.</li><li><b>Cytokinins</b> (kinetin, <b>zeatin</b>) drive cell division, help side buds grow and delay <b>senescence</b>.</li><li>High auxin : cytokinin → roots; low → shoots; balanced → <b>callus</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a gas that ripens fruit, and a hormone that tells a plant to wait.'
			},
			changes: ['~ the balanced culture jar'],
			metrics: { cause: 'gibberellin (GA)', ratio: 'balanced' },
			scene: culture('equal').scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A dwarf pea plant is sprayed with gibberellin and grows tall. What changed?',
			choices: [
				{ text: 'It grew many more leaves' },
				{ text: 'The stretches of stem between its leaves grew longer', correct: true },
				{ text: 'Its roots grew deeper and pushed it up' }
			],
			explain: 'Gibberellins lengthen internodes; the number of leaves stays about the same.'
		},
		{
			kind: 'choice',
			question: 'Why are the high-yield wheats of the Green Revolution short?',
			choices: [
				{ text: 'Short plants need no fertiliser' },
				{ text: 'They carry a fungus that stops them growing' },
				{ text: 'Short stiff stems hold heavy grain heads without falling over', correct: true },
				{ text: 'They were sprayed with extra gibberellin' }
			],
			explain:
				'Their genes weaken the gibberellin system (the wheats respond weakly to it, the rice makes less), so they stay short and do not lodge under heavy heads.'
		},
		{
			kind: 'choice',
			question: 'A lab wants a lump of callus to grow shoots. What should it change in the jelly?',
			choices: [
				{ text: 'Raise cytokinin compared with auxin', correct: true },
				{ text: 'Raise auxin compared with cytokinin' },
				{ text: 'Remove both hormones' },
				{ text: 'Add gibberellin only' }
			],
			explain:
				'A high cytokinin to auxin ratio makes callus form shoots; a high auxin ratio makes roots.'
		},
		{
			kind: 'choice',
			question: 'Kinetin was first found in heated herring sperm DNA. What does this show?',
			choices: [
				{ text: 'Fish make plant hormones for plants' },
				{ text: 'All plants contain kinetin' },
				{ text: 'Plants get their cytokinins from animals' },
				{ text: 'A molecule related to adenine can make plant cells divide', correct: true }
			],
			explain:
				'Kinetin is a changed adenine formed from the DNA; it is not a natural plant hormone, but it led to the natural cytokinins such as zeatin.'
		}
	]
};

export default lesson;
