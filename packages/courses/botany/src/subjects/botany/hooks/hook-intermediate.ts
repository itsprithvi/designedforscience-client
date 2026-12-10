import type { Entity, Tone } from '@dfs/engine';
import { circle, dot, group, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/botany/hooks/README.md (hook-intermediate).
 *
 * Facts (Raven's Biology of Plants; Simmonds' banana work; FAO on TR4):
 * - Wild bananas (Musa acuminata, M. balbisiana) are diploid, 2n = 2x = 22,
 *   and their fruit is full of hard seeds. The Cavendish is a triploid AAA
 *   cultivar, 2n = 3x = 33.
 * - Triploids are nearly sterile: at meiosis the three copies of each
 *   chromosome cannot split evenly, so each gamete gets 1 or 2 copies of each
 *   type. In the simple model used here (each type independently 1 or 2, with
 *   equal chance), a gamete is balanced only if all 11 types give the same
 *   count: 2 × (1/2)^11 = 1/1024. Real fertility is lower still.
 * - The fruit sets without fertilisation (parthenocarpy); the black specks
 *   are ovules that were never fertilised. New plants are grown from suckers
 *   or by tissue culture, so a Cavendish plantation is a field of clones.
 * - Panama disease (Fusarium wilt; the soil fungus Fusarium oxysporum f. sp.
 *   cubense) ruined the Gros Michel export trade in the mid-1900s; growers
 *   switched to the Cavendish, which resists that strain (Race 1). Tropical
 *   Race 4 (TR4) attacks the Cavendish; it spread from Asia and reached
 *   Colombia in 2019. The fungus survives in soil for decades.
 *
 * Bananas, the meiosis cartoon and the field are drawn from generic shapes.
 * The field toggle is an illustration, not data.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

// ── Bananas cut lengthways ──────────────────────────────────────────────────

const ARC_A0 = (25 * Math.PI) / 180;
const ARC_A1 = (155 * Math.PI) / 180;

/** Point on a banana's curve: centre (cx, cy − R), angle a, radius r. */
const onArc = (cx: number, cy: number, R: number, r: number, a: number): [number, number] => [
	Math.round(cx + r * Math.cos(a)),
	Math.round(cy - R + r * Math.sin(a))
];

/** A banana cut lengthways, curving up at both ends, about 270 wide; its lowest point is at y = cy. */
function banana(id: string, cx: number, cy: number, seeds: 'specks' | 'seeds'): Entities {
	const R = 150;
	const t = 46;
	const pts: number[] = [];
	const n = 20;
	for (let i = 0; i <= n; i++)
		pts.push(...onArc(cx, cy, R, R, ARC_A0 + ((ARC_A1 - ARC_A0) * i) / n));
	for (let i = n; i >= 0; i--)
		pts.push(...onArc(cx, cy, R, R - t, ARC_A0 + ((ARC_A1 - ARC_A0) * i) / n));
	const out: Entities = {
		[`${id}Peel`]: polygon(pts, { tone: 'given', fill: 0.35, width: 2.5 })
	};
	const k = seeds === 'seeds' ? 7 : 12;
	for (let i = 0; i < k; i++) {
		const a = ARC_A0 + ((ARC_A1 - ARC_A0) * (i + 1)) / (k + 1);
		const [x, y] = onArc(cx, cy, R, R - t / 2, a);
		out[`${id}S${i}`] =
			seeds === 'seeds'
				? polygon(ell(x, y, 8, 7, 12), { tone: 'ink', fill: 0.85, width: 1.5 })
				: dot(x, y, { r: 2.5, tone: 'ink' });
	}
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────

function puzzle(): Entities {
	return {
		...banana('cav', 210, 200, 'specks'),
		cavT: text(210, 250, 'a shop banana, cut lengthways', { size: 17 }),
		cavT2: text(210, 276, 'only tiny black specks inside', { size: 15, bold: false }),
		q1: text(580, 110, 'No seeds, so how is a', { size: 21, tone: 'unknown' }),
		q1b: text(580, 140, 'new plant made?', { size: 21, tone: 'unknown' }),
		q1m: text(580, 196, '?', { size: 48, tone: 'unknown' }),
		q2: text(580, 290, 'Why could one disease', { size: 21, tone: 'unknown' }),
		q2b: text(580, 320, 'wipe them all out?', { size: 21, tone: 'unknown' }),
		q2m: text(580, 376, '?', { size: 48, tone: 'unknown' })
	};
}

// ── Step 2: pairing at meiosis (toggle) ─────────────────────────────────────

/** Three of the 11 chromosome types, each with its own length and colour. */
const TYPES: [number, Tone][] = [
	[58, 'error'],
	[44, 'blue'],
	[32, 'result']
];

/** Chromosomes in a row: counts[i] copies of type i, starting at x, centred on y. */
function chromRow(id: string, x: number, y: number, counts: number[]): Entities {
	const out: Entities = {};
	let cx = x;
	counts.forEach((c, i) => {
		const [h, tone] = TYPES[i]!;
		for (let j = 0; j < c; j++) {
			out[`${id}${i}_${j}`] = rect(cx - 4, y - h / 2, 8, h, { tone, fill: 0.7, width: 1.5 });
			cx += 12;
		}
		cx += 8;
	});
	return out;
}

/** Width of a chromRow, to centre it. */
const rowW = (counts: number[]) =>
	counts.reduce((a, c) => a + c * 12, 0) + (counts.length - 1) * 8 - 4;

function pairing(wild: boolean): Entities {
	const sets = wild ? 2 : 3;
	const parent = [sets, sets, sets];
	const g1 = wild ? [1, 1, 1] : [2, 1, 2];
	const g2 = wild ? [1, 1, 1] : [1, 2, 1];
	const PX = 540;
	const out: Entities = {
		...banana('fruit', 180, 170, wild ? 'seeds' : 'specks'),
		fruitT: text(180, 215, wild ? 'wild banana: full of hard seeds' : 'Cavendish: no seeds', {
			size: 17
		}),
		chromo: text(180, 300, wild ? '2 sets of chromosomes' : '3 sets of chromosomes', {
			size: 20,
			tone: wild ? 'result' : 'error'
		}),
		chromo2: text(180, 330, wild ? '2n = 22' : '3n = 33', { size: 20 }),
		note: text(170, 370, '3 of the 11 chromosome types shown', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		cell: circle(PX, 120, 80, { tone: 'teal', filled: true }),
		cellT: text(PX, 26, 'a cell about to make gametes', { size: 15, bold: false }),
		split1: segment(PX - 40, 200, PX - 105, 258, { tone: 'muted', width: 2.5, arrow: 'end' }),
		split2: segment(PX + 40, 200, PX + 105, 258, { tone: 'muted', width: 2.5, arrow: 'end' }),
		meiosis: text(PX, 236, 'meiosis', { size: 15, tone: 'muted' }),
		gam1: circle(PX - 120, 318, 54, { tone: 'teal', filled: true }),
		gam2: circle(PX + 120, 318, 54, { tone: 'teal', filled: true }),
		...chromRow('p', PX - rowW(parent) / 2 + 4, 120, parent),
		...chromRow('a', PX - 120 - rowW(g1) / 2 + 4, 318, g1),
		...chromRow('b', PX + 120 - rowW(g2) / 2 + 4, 318, g2),
		res1: text(PX - 120, 394, wild ? 'one of each: balanced' : 'unbalanced', {
			size: 16,
			tone: wild ? 'result' : 'error'
		}),
		res2: text(PX + 120, 394, wild ? 'one of each: balanced' : 'unbalanced', {
			size: 16,
			tone: wild ? 'result' : 'error'
		}),
		gamT: text(PX, 420, 'these go on to give pollen or egg cells', { size: 15, bold: false })
	};
	return out;
}

// ── Step 3: the odds (slider) ───────────────────────────────────────────────

/** Chance a triploid gamete is balanced with k chromosome types: 1 in 2^(k−1). */
const oneIn = (k: number) => 2 ** (k - 1);

function odds(k: number): Entities {
	const out: Entities = {
		rowT: text(400, 50, 'chromosome types counted', { size: 17, bold: false })
	};
	for (let i = 0; i < 11; i++) {
		const x = 150 + i * 50;
		out[`c${i}`] = circle(x, 100, 18, { tone: i < k ? 'unknown' : 'muted', filled: i < k });
		out[`cn${i}`] = text(x, 100, String(i + 1), { size: 15, tone: i < k ? 'unknown' : 'muted' });
	}
	out.coin = text(400, 160, 'each type: 1 copy or 2, like a coin toss', {
		size: 17,
		bold: false
	});
	out.need = text(400, 192, 'balanced only if every type lands the same way', {
		size: 17,
		bold: false
	});
	out.chanceL = text(400, 250, `with ${k} type${k === 1 ? '' : 's'}, a balanced gamete:`, {
		size: 19
	});
	out.chance = text(400, 300, k === 1 ? 'every time' : `1 in ${oneIn(k).toLocaleString('en-US')}`, {
		size: 34,
		tone: k >= 8 ? 'error' : 'unknown'
	});
	out.real = text(400, 362, 'a banana has 11 types: about 1 in 1,000', {
		size: 18,
		tone: 'accent'
	});
	out.model = text(400, 400, 'a simple model; real triploids do even worse', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return out;
}

const oddsMetrics = (k: number) => ({
	sets: '3 (triploid)',
	balanced: k === 1 ? 'all' : `1 in ${oneIn(k).toLocaleString('en-US')}`
});

// ── Step 4: fruit without seeds ─────────────────────────────────────────────

function fruitOnly(): Entities {
	const cx = 230;
	const cy = 215;
	const out: Entities = {
		skin: polygon(ell(cx, cy, 126, 120, 30), { tone: 'given', fill: 0.15, width: 3 }),
		flesh: polygon(ell(cx, cy, 112, 104, 30), { tone: 'given', fill: 0.35, width: 1.5 }),
		core: polygon(ell(cx, cy, 34, 34, 3), { tone: 'given', fill: 0.6, width: 1.5 }),
		secT: text(cx, 376, 'a banana cut across', { size: 17 }),
		secT2: text(cx, 402, '(roughly drawn)', { size: 14, tone: 'muted', bold: false })
	};
	// Specks in the three rows round the centre.
	[0, 120, 240].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		out[`sp${i}`] = dot(Math.round(cx + 14 * Math.cos(a)), Math.round(cy + 14 * Math.sin(a)), {
			r: 3.5,
			tone: 'ink'
		});
	});
	out.ptr = segment(cx + 18, cy - 3, 450, 118, { tone: 'ink', width: 1.5 });
	out.ptrT = text(460, 110, 'black specks: ovules that', { size: 17, anchor: 'start' });
	out.ptrT2 = text(460, 136, 'were never fertilised', { size: 17, anchor: 'start' });
	out.steps = panel(
		440,
		190,
		330,
		['no balanced pollen or eggs', 'so no fertilisation, no seeds', 'the fruit swells anyway'],
		{ title: 'Why there are no seeds', size: 16, lineH: 34, highlight: 2 }
	);
	return out;
}

// ── Step 5: a field of clones (toggle) ──────────────────────────────────────

/** A small banana plant: pseudostem and four leaves. */
function bananaPlant(id: string, x: number, ground: number, tone: Tone): Entities {
	return {
		[`${id}st`]: rect(x - 6, ground - 60, 12, 60, { tone, fill: 0.5, width: 1.5 }),
		[`${id}l1`]: polygon([x, ground - 58, x - 36, ground - 92, x - 46, ground - 80], {
			tone,
			fill: 0.4,
			width: 1.5
		}),
		[`${id}l2`]: polygon([x, ground - 58, x + 36, ground - 92, x + 46, ground - 80], {
			tone,
			fill: 0.4,
			width: 1.5
		}),
		[`${id}l3`]: polygon([x, ground - 60, x - 14, ground - 104, x - 4, ground - 106], {
			tone,
			fill: 0.4,
			width: 1.5
		}),
		[`${id}l4`]: polygon([x, ground - 60, x + 14, ground - 104, x + 4, ground - 106], {
			tone,
			fill: 0.4,
			width: 1.5
		})
	};
}

/** Which plants in the mixed field happen to resist (an illustration). */
const RESISTS = [1, 4, 6, 9];

function field(clones: boolean): Entities {
	let out: Entities = {
		ground1: segment(30, 190, 770, 190, { tone: 'accent', width: 2 }),
		ground2: segment(30, 340, 770, 340, { tone: 'accent', width: 2 })
	};
	for (let i = 0; i < 12; i++) {
		const row = i < 6 ? 0 : 1;
		const x = 90 + (i % 6) * 124;
		const ground = row === 0 ? 190 : 340;
		const sick = clones || !RESISTS.includes(i);
		out = { ...out, ...bananaPlant(`b${i}`, x, ground, sick ? 'accent' : 'result') };
	}
	out.fungus = text(400, 380, 'a soil fungus arrives: Panama disease', {
		size: 17,
		tone: 'accent'
	});
	out.result = text(
		400,
		414,
		clones
			? 'clones: the same genes, so every plant falls ill'
			: 'seed-grown: different genes, so some plants resist',
		{ size: 17, tone: clones ? 'error' : 'result' }
	);
	out.model = text(400, 32, 'an illustration: brown = diseased, green = healthy', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 6: the Intermediate layer ──────────────────────────────────────────

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[]
): Entities {
	const w = 230;
	const h = 150;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	const y0 = top + 95 - (title.length - 1) * 11;
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, y0 + i * 22, t, { size: 16 });
	});
	return out;
}

const MODULES: [string, Tone, string[]][] = [
	['06', 'blue', ['Molecules', 'and membranes']],
	['07', 'teal', ['Inside a plant', 'and its plumbing']],
	['08', 'result', ['Photosynthesis', 'and respiration']],
	['09', 'unknown', ['Meiosis', 'and Mendel']],
	['10', 'error', ['Hormones and', 'plant sex']],
	['11', 'given', ['DNA to', 'protein']]
];

function recap(): Entities {
	let out: Entities = {};
	MODULES.forEach(([num, tone, title], i) => {
		const cx = 150 + (i % 3) * 250;
		const top = i < 3 ? 30 : 205;
		out = { ...out, ...moduleCard(`m${num}`, cx, top, tone, num, title) };
	});
	out.oneLine = text(400, 405, 'Three sets can’t pair: no seeds, only clones', {
		size: 20,
		tone: 'result'
	});
	return out;
}

// ── Lesson ──────────────────────────────────────────────────────────────────

const UNKNOWN = { sets: '?', balanced: '?' };
const WILD = { sets: '2 (diploid)', balanced: 'all' };
const CAV = { sets: '3 (triploid)', balanced: 'about 1 in 1,000' };

const lesson: LessonInput = {
	id: 'hook-intermediate',
	title: 'The banana that can’t have seeds',
	summary:
		'Shop bananas have no seeds, only tiny black specks. So how is a new banana plant made, and why could one disease wipe them all out?',
	level: 'intermediate',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'sets', label: 'Chromosome sets' },
		{ key: 'balanced', label: 'Balanced gametes' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A fruit with no seeds',
			body: [
				'Cut a shop banana lengthways. Where the seeds should be there are only <b>tiny black specks</b>, and they never grow.',
				'So how does anyone grow a new banana plant? And why do banana growers fear that a single disease could wipe out the banana in almost every shop?'
			],
			changes: ['+ banana cut lengthways', '+ two questions'],
			metrics: UNKNOWN,
			scene: { entities: puzzle() }
		},
		{
			short: 'Two sets or three',
			chapter: 'explore',
			title: 'Chromosomes that can’t pair',
			body: [
				'On the way to making pollen and egg cells, a plant cell divides by <b>meiosis</b>. The copies of each chromosome pair up, then split evenly, so each new cell gets exactly one of each.',
				'Switch between a wild banana, with <b>two sets</b> of chromosomes, and the Cavendish in the shops, with <b>three</b>. Three copies cannot split evenly in two.'
			],
			changes: ['− questions', '+ chromosomes in a cell', '+ two gametes', '+ toggle'],
			metrics: WILD,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Banana',
				value: 'wild',
				options: [
					{ value: 'wild', label: 'Wild (2 sets)' },
					{ value: 'cav', label: 'Cavendish (3 sets)' }
				]
			},
			scene: { entities: pairing(true) },
			live: (v) => {
				const wild = String(v.kind) !== 'cav';
				return { scene: { entities: pairing(wild) }, metrics: wild ? WILD : CAV };
			}
		},
		{
			short: 'Count the odds',
			chapter: 'explore',
			title: 'Eleven coin tosses',
			body: [
				'With three copies, each gamete gets one copy or two of each chromosome type, more or less at random. It works only if every type comes out the same way.',
				'Drag the slider up to the 11 types a banana has. In this simple model, only about <b>1 gamete in 1,000</b> is balanced. The rest cannot make a healthy seed.'
			],
			changes: ['− cells', '+ 11 chromosome types', '+ chance of a balanced gamete', '+ slider'],
			metrics: oddsMetrics(1),
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Chromosome types', min: 1, max: 11, step: 1, value: 1 }]
			},
			scene: { entities: odds(1) },
			live: (v) => {
				const k = Math.min(11, Math.max(1, Math.round(Number(v.k))));
				return { scene: { entities: odds(k) }, metrics: oddsMetrics(k) };
			}
		},
		{
			short: 'Fruit, no seeds',
			chapter: 'insight',
			title: 'A fruit that grows anyway',
			body: [
				'A Cavendish flower is almost never fertilised, yet its fruit still swells and ripens. Fruit that forms without fertilisation has a name: <b>parthenocarpy</b>.',
				'So new plants cannot come from seeds. Growers plant <b>suckers</b>, shoots that sprout from the base of an old plant, or plantlets grown in a lab from a tiny piece of shoot tip.'
			],
			callout: {
				kind: 'warn',
				text: 'The black specks are not tiny seeds. They are ovules, the parts that would have become seeds if they had been fertilised. Plant them and nothing grows.'
			},
			changes: ['− chance counter', '+ banana cut across', '+ label for the specks'],
			metrics: CAV,
			scene: { entities: fruitOnly() }
		},
		{
			short: 'A field of clones',
			chapter: 'insight',
			title: 'Every plant the same',
			body: [
				'A plant grown from a sucker is a <b>clone</b>: it has exactly the same genes as its parent. So a Cavendish plantation is thousands of copies of one plant, sharing every weakness.',
				'This has happened before. Until the mid-1900s the main export banana was the Gros Michel. A soil fungus causing <b>Panama disease</b> ruined plantation after plantation, and growers switched to the Cavendish, which resisted that strain. Now a new strain, <b>TR4</b>, attacks the Cavendish too.'
			],
			changes: ['− banana', '+ field of banana plants', '+ toggle'],
			metrics: CAV,
			interact: {
				kind: 'toggle',
				key: 'field',
				label: 'Field',
				value: 'mixed',
				options: [
					{ value: 'mixed', label: 'Grown from seed' },
					{ value: 'clones', label: 'Clones' }
				]
			},
			scene: { entities: field(false) },
			live: (v) => ({ scene: { entities: field(String(v.field) === 'clones') } })
		},
		{
			short: 'Your Intermediate path',
			chapter: 'recap',
			title: 'What you’ll learn next',
			body: [
				'One banana needed molecules, cells, meiosis, plant sex and genes to explain. The Intermediate layer teaches each properly: molecules and membranes, the inside of a plant and its plumbing, photosynthesis and respiration in depth, meiosis and Mendel, hormones and plant sex, and DNA to protein.',
				'<b>Three sets of chromosomes cannot pair, so the banana has no seeds and every plant is a clone.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with water: why ice floats, and why life depends on it.'
			},
			changes: ['− field', '+ module cards'],
			metrics: CAV,
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Seedless watermelons are triploid, like Cavendish bananas. Why do they make almost no seeds?',
			choices: [
				{ text: 'Farmers remove the seeds while the fruit grows' },
				{ text: 'The seeds are there but too small to see' },
				{
					text: 'Three chromosome sets cannot split evenly at meiosis, so almost every gamete is unbalanced',
					correct: true
				},
				{ text: 'The plants are sprayed so their flowers never open' }
			],
			explain:
				'With three copies of each chromosome, meiosis cannot give each gamete exactly one of every type, so fertile pollen and eggs are very rare.'
		},
		{
			kind: 'choice',
			question: 'What are the tiny black specks inside a shop banana?',
			choices: [
				{ text: 'Ovules that were never fertilised', correct: true },
				{ text: 'Small seeds that can grow if planted' },
				{ text: 'Bruises where the fruit was damaged' }
			],
			explain:
				'They are the ovules that would have become seeds after fertilisation; without it they stay as specks and cannot grow.'
		},
		{
			kind: 'choice',
			question: 'Why could one fungus threaten Cavendish bananas all over the world?',
			choices: [
				{ text: 'Bananas have no defences against any disease' },
				{
					text: 'The plants are clones, so a strain that attacks one can attack them all',
					correct: true
				},
				{ text: 'The fungus spreads only through the fruit in shops' }
			],
			explain:
				'Every Cavendish plant has the same genes, so none has a different gene that might let it resist.'
		}
	]
};

export default lesson;
