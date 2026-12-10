import type { Entity, Tone } from '@dfs/engine';
import { card, counter, jump, numberLine, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/06-powers-of-ten.md
 * No physics kit yet, so the "ladder of sizes" (a logarithmic ruler of powers
 * of ten from 10⁻¹⁰ m to 10²¹ m) is drawn from segments, texts, counters and
 * jumps. Ladder ids stay fixed (ladLine, tk0…tk31, ob0…ob12, hop) so the
 * marker and arrows slide between steps.
 *
 * Each thing's nearest power of ten is round(log10(size)); none sits near a
 * halfway point. Earth ÷ ant = 12,700,000 ÷ 0.006 ≈ 2.1 × 10⁹ (9 steps).
 */

type Entities = Record<string, Entity>;

const SUP: Record<string, string> = {
	'-': '⁻',
	'0': '⁰',
	'1': '¹',
	'2': '²',
	'3': '³',
	'4': '⁴',
	'5': '⁵',
	'6': '⁶',
	'7': '⁷',
	'8': '⁸',
	'9': '⁹'
};
/** "10⁻³" — a power of ten in plain text (for metrics and tables). */
const p10 = (k: number) =>
	'10' +
	String(k)
		.split('')
		.map((c) => SUP[c] ?? c)
		.join('');
/** "$10^{-3}$" — a power of ten as math. */
const tex10 = (k: number) => `$10^{${k < 0 ? '-' : ''}${Math.abs(k)}}$`;
/** "1,000" or "0.001": 10^k written out in full. */
const full10 = (k: number) =>
	k >= 0 ? (10 ** k).toLocaleString('en-US') : `0.${'0'.repeat(-k - 1)}1`;
/** Whole numbers with commas, rounded to two significant figures. */
const big = (v: number) => Number(v.toPrecision(2)).toLocaleString('en-US');

// ── The things on the ladder ────────────────────────────────────────────────
interface Thing {
	k: number;
	name: string;
	/** Real size in metres. */
	m: number;
	/** The size as people usually say it. */
	said: string;
	/** Short name for metrics and ladder captions. */
	short: string;
}

const THINGS: Thing[] = [
	{ k: -10, name: 'a hydrogen atom', m: 1e-10, said: '0.0000000001 m', short: 'atom' },
	{ k: -7, name: 'a flu virus', m: 1e-7, said: '100 nm (0.0000001 m)', short: 'flu virus' },
	{ k: -4, name: 'the width of a hair', m: 1e-4, said: '0.1 mm (0.0001 m)', short: 'hair' },
	{ k: -2, name: 'an ant', m: 0.006, said: '6 mm (0.006 m)', short: 'ant' },
	{ k: 0, name: 'you', m: 1.5, said: '1.5 m', short: 'you' },
	{ k: 2, name: 'a football pitch', m: 105, said: '105 m', short: 'football pitch' },
	{ k: 4, name: 'Mount Everest (height)', m: 8849, said: '8,849 m', short: 'Everest' },
	{ k: 7, name: 'the Earth (across)', m: 12.7e6, said: '12,700 km', short: 'Earth' },
	{ k: 9, name: 'the Sun (across)', m: 1.39e9, said: '1,390,000 km', short: 'Sun' },
	{ k: 11, name: 'the Earth to the Sun', m: 1.5e11, said: '150 million km', short: 'Earth to Sun' },
	{
		k: 13,
		name: 'Neptune’s orbit (across)',
		m: 9e12,
		said: '9 billion km',
		short: 'Neptune’s orbit'
	},
	{ k: 17, name: 'the distance to Sirius', m: 8.1e16, said: '8.6 light-years', short: 'Sirius' },
	{
		k: 21,
		name: 'the Milky Way (across)',
		m: 9.5e20,
		said: '100,000 light-years',
		short: 'Milky Way'
	}
];
const SNAPS = THINGS.map((t) => t.k);
const thingAt = (k: number) =>
	THINGS.reduce((best, t) => (Math.abs(t.k - k) < Math.abs(best.k - k) ? t : best));
const ATOM = thingAt(-10);
const ANT = thingAt(-2);
const YOU = thingAt(0);
const EARTH = thingAt(7);
const GALAXY = thingAt(21);

/** "12,700,000 m" or "0.006 m" — a size in metres, written out. */
const metresFull = (m: number) =>
	m >= 1
		? `${m.toLocaleString('en-US')} m`
		: `${m.toFixed(1 - Math.floor(Math.log10(m))).replace(/0+$/, '')} m`;

// ── The ladder of sizes ─────────────────────────────────────────────────────
const KMIN = -10;
const KMAX = 21;
const LX0 = 60;
const LX1 = 740;
const LY = 350;
const lx = (k: number) => LX0 + ((k - KMIN) * (LX1 - LX0)) / (KMAX - KMIN);

interface LadderOpts {
	/** Powers labelled under the line. */
	labels?: number[];
	/** Things to highlight (by power). */
	hi?: number[];
	/** Name captions under the power labels, by power. */
	names?: Record<number, string>;
	/** Show the "each tick" caption. */
	caption?: boolean;
}

function ladder(o: LadderOpts = {}): Entities {
	const out: Entities = { ladLine: segment(LX0, LY, LX1, LY, { width: 3 }) };
	for (let k = KMIN; k <= KMAX; k++) {
		const major = k % 5 === 0;
		out[`tk${k - KMIN}`] = segment(lx(k), LY - (major ? 9 : 6), lx(k), LY + (major ? 9 : 6), {
			width: major ? 2.5 : 1.5
		});
	}
	for (const k of o.labels ?? [])
		out[`pl${k - KMIN}`] = text(lx(k), LY + 30, tex10(k), { size: 16 });
	for (const [k, name] of Object.entries(o.names ?? {}))
		out[`nm${Number(k) - KMIN}`] = text(lx(Number(k)), LY + 58, name, {
			size: 15,
			tone: 'result'
		});
	THINGS.forEach((t, i) => {
		const on = o.hi?.includes(t.k) ?? false;
		out[`ob${i}`] = counter(lx(t.k), LY, { r: on ? 9 : 5, tone: on ? 'result' : 'muted' });
	});
	if (o.caption)
		out.ladCap = text(400, LY + 62, 'each tick is one step of × 10 (sizes in metres)', {
			size: 15,
			tone: 'muted',
			bold: false
		});
	return out;
}

const FIVES = [-10, -5, 0, 5, 10, 15, 20];

/** Curved arrow along the ladder from power a to power b. */
const hop = (a: number, b: number, label?: string, id = 'hop', tone: Tone = 'result'): Entities =>
	a === b ? {} : { [id]: jump(lx(a), lx(b), LY - 12, { label, tone }) };

// ── Step 1: a linear ruler can't hold them ─────────────────────────────────
const RULER = { x: 60, width: 440, min: 0, max: 14000 };
const rulerX = (km: number) => RULER.x + ((km - RULER.min) / (RULER.max - RULER.min)) * RULER.width;

function squashed(): Entities {
	return {
		lin: numberLine({
			...RULER,
			y: 130,
			step: 2000,
			labelEvery: 0,
			labels: { '0': '0', '6000': '6,000 km', '12000': '12,000 km' }
		}),
		earthDot: counter(rulerX(12700), 130, { r: 9, tone: 'blue' }),
		earthL: text(rulerX(12700), 95, 'Earth', { size: 17, tone: 'blue' }),
		antDot: counter(RULER.x, 130, { r: 6, tone: 'accent' }),
		antL: text(RULER.x - 10, 95, 'ant and you: squashed at 0', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		q1: text(645, 90, 'Earth is how many times', { size: 20 }),
		q2: text(645, 120, 'longer than an ant?', { size: 20 }),
		qT: text(645, 170, '? times', { size: 36, tone: 'unknown' }),
		sizes: table(
			70,
			220,
			[
				['Thing', 'Size'],
				['an ant', '6 mm = 0.006 m'],
				['the Earth (across)', '12,700 km = 12,700,000 m'],
				['a hydrogen atom', '0.0000000001 m'],
				['our galaxy, the Milky Way', '950,000,000,000,000,000,000 m']
			],
			{ colW: [250, 410], rowH: 38, header: true, size: 16 }
		)
	};
}

// ── Step 2: a chain of × 10 ────────────────────────────────────────────────
function chain(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 7; i++) {
		const k = i - 3;
		const x = 100 + i * 100;
		out[`c${i}`] = card(x, 190, full10(k), {
			w: 80,
			h: 50,
			size: 18,
			tone: k === 0 ? 'accent' : undefined
		});
		out[`cp${i}`] = text(x, 245, tex10(k), { size: 18 });
		if (i < 6)
			out[`cj${i}`] = jump(x + 8, x + 92, 160, { height: 44, label: '× 10', tone: 'accent' });
	}
	out.eqUp = text(400, 320, '$10^3 = 10 \\times 10 \\times 10 = 1000$', { size: 22 });
	out.eqDn = text(400, 370, '$10^{-3} = 1 \\div 10 \\div 10 \\div 10 = 0.001$', { size: 22 });
	return out;
}

// ── Step 3: zoom out along the ladder ──────────────────────────────────────
function zoom(kRaw: number) {
	const t = thingAt(kRaw);
	const steps = Math.abs(t.k);
	const stepLine =
		t.k === 0
			? 'From 1 m: 0 steps, about 1 m itself'
			: `From 1 m: ${steps} step${steps === 1 ? '' : 's'} of ${t.k > 0 ? '× 10 up' : '÷ 10 down'}`;
	return {
		scene: {
			entities: {
				...ladder({ labels: FIVES, hi: [t.k], caption: true }),
				...hop(0, t.k),
				zName: text(400, 60, t.name, { size: 30 }),
				zReal: text(400, 105, `Real size: ${t.said}`, { size: 20, bold: false }),
				zPow: text(400, 145, `Nearest power of ten: ${tex10(t.k)} m = ${full10(t.k)} m`, {
					size: 19,
					bold: false
				}),
				zSteps: text(400, 185, stepLine, { size: 19, tone: 'result' })
			}
		},
		metrics: { thing: t.short, size: metresFull(t.m), power: `${p10(t.k)} m` }
	};
}

// ── Step 4: two zoomed steps of the ladder ─────────────────────────────────
const SX0 = 200;
const SX1 = 600;
/** One ladder step from 10^k to 10^(k+1), with a marker at `m` metres. */
function logStep(id: string, k: number, y: number, m: number, label: string): Entities {
	const pos = (v: number) => SX0 + Math.log10(v / 10 ** k) * (SX1 - SX0);
	const out: Entities = {
		[`${id}Line`]: segment(SX0, y, SX1, y, { width: 3 }),
		[`${id}T0`]: segment(SX0, y - 10, SX0, y + 10, { width: 2.5 }),
		[`${id}T1`]: segment(SX1, y - 10, SX1, y + 10, { width: 2.5 }),
		[`${id}Half`]: segment((SX0 + SX1) / 2, y - 12, (SX0 + SX1) / 2, y + 12, {
			width: 2,
			dashed: true,
			tone: 'muted'
		}),
		[`${id}L0`]: text(SX0, y + 30, `${tex10(k)} m`, { size: 17 }),
		[`${id}L1`]: text(SX1, y + 30, `${tex10(k + 1)} m`, { size: 17 }),
		[`${id}Mk`]: counter(pos(m), y, { r: 9, tone: 'result' }),
		[`${id}Ml`]: text(pos(m), y - 32, label, { size: 16, tone: 'result' })
	};
	for (let d = 2; d <= 9; d++)
		out[`${id}t${d}`] = segment(pos(d * 10 ** k), y - 5, pos(d * 10 ** k), y + 5, { width: 1.5 });
	return out;
}

function nearest(): Entities {
	return {
		...logStep('ant', -3, 120, ANT.m, 'ant, 0.006 m'),
		antV: text(400, 185, `nearer ${tex10(-2)} m`, { size: 19, tone: 'result' }),
		...logStep('earth', 7, 290, EARTH.m, 'Earth, 12,700,000 m'),
		earthV: text(400, 355, `nearer ${tex10(7)} m`, { size: 19, tone: 'result' }),
		halfL: text(680, 205, 'dashed tick:', { size: 15, tone: 'muted', bold: false }),
		halfL2: text(680, 228, 'halfway in steps', { size: 15, tone: 'muted', bold: false })
	};
}

// ── Steps 5–6: ant against Earth ───────────────────────────────────────────
const PAIR_LABELS = {
	labels: [-2, 0, 7],
	hi: [-2, 7],
	names: { [-2]: 'ant', 7: 'Earth' } as Record<number, string>
};
const ratio = EARTH.m / ANT.m; // 2.1 × 10⁹

function earthVsAnt(revealed: boolean) {
	return {
		scene: {
			entities: {
				...ladder(PAIR_LABELS),
				...(revealed ? hop(-2, 7, '9 steps of × 10') : {}),
				q1: text(400, 50, 'The Earth is about how many', { size: 22 }),
				q2: text(400, 82, 'times longer than an ant?', { size: 22 }),
				qT: revealed
					? text(400, 135, `about ${big(ratio)} times`, { size: 30, tone: 'result' })
					: text(400, 135, '? times', { size: 36, tone: 'unknown' }),
				...(revealed
					? {
							check: text(400, 180, `12,700,000 m ÷ 0.006 m ≈ ${big(ratio)}`, {
								size: 18,
								bold: false
							})
						}
					: {})
			}
		},
		metrics: {
			thing: 'Earth ÷ ant',
			size: revealed ? big(ratio) : '?',
			power: revealed ? p10(9) : '?'
		}
	};
}

// ── Step 7: famous gaps ────────────────────────────────────────────────────
type GapKey = 'atom' | 'you' | 'earth';
const GAPS: Record<GapKey, { a: Thing; b: Thing; title: string; check: string }> = {
	atom: {
		a: ATOM,
		b: YOU,
		title: 'Atom → you',
		check: `1.5 m ÷ 0.0000000001 m = ${big(YOU.m / ATOM.m)}`
	},
	you: {
		a: YOU,
		b: EARTH,
		title: 'You → Earth',
		check: `12,700,000 m ÷ 1.5 m ≈ ${big(EARTH.m / YOU.m)}`
	},
	earth: {
		a: EARTH,
		b: GALAXY,
		title: 'Earth → galaxy',
		check: `950,000,000,000,000,000,000 m ÷ 12,700,000 m ≈ ${big(GALAXY.m / EARTH.m)}`
	}
};

function gap(key: GapKey) {
	const g = GAPS[key];
	const n = g.b.k - g.a.k;
	return {
		scene: {
			entities: {
				...ladder({
					labels: [g.a.k, g.b.k],
					hi: [g.a.k, g.b.k],
					names: { [g.a.k]: g.a.short, [g.b.k]: g.b.short }
				}),
				...hop(g.a.k, g.b.k, `${n} steps`),
				gT: text(400, 55, g.title, { size: 30 }),
				gB: text(400, 100, `The bigger one is about ${tex10(n)} times bigger`, {
					size: 20,
					bold: false
				}),
				gC: text(400, 145, g.check, { size: 16, bold: false, tone: 'muted', w: 740 })
			}
		},
		metrics: { thing: g.title, size: big(g.b.m / g.a.m), power: p10(n) }
	};
}

// ── Step 8: prefixes ────────────────────────────────────────────────────────
const PREFIXES: [k: number, name: string][] = [
	[-9, 'nano'],
	[-6, 'micro'],
	[-3, 'milli'],
	[0, 'metre'],
	[3, 'kilo'],
	[6, 'mega'],
	[9, 'giga']
];

function prefixes(): Entities {
	const out: Entities = {
		...ladder({ labels: PREFIXES.map(([k]) => k), hi: [-7] }),
		pre: table(
			130,
			40,
			[
				['Prefix', 'Symbol', 'Power', 'Example'],
				['giga', 'G', p10(9), '1 Gm = 1,000,000,000 m'],
				['mega', 'M', p10(6), '1 Mm = 1,000,000 m'],
				['kilo', 'k', p10(3), '1 km = 1000 m'],
				['milli', 'm', p10(-3), '1 mm = 0.001 m'],
				['micro', 'µ', p10(-6), '1 µm = 0.000001 m'],
				['nano', 'n', p10(-9), '1 nm = 0.000000001 m']
			],
			{ colW: [100, 80, 80, 280], rowH: 34, header: true, size: 16 }
		)
	};
	for (const [k, name] of PREFIXES)
		out[`px${k - KMIN}`] = text(lx(k), LY - 28, name, {
			size: 15,
			tone: k === 0 ? 'muted' : 'accent'
		});
	return out;
}

const lesson: LessonInput = {
	id: 'powers-of-ten',
	title: 'Powers of ten: from atoms to galaxies',
	summary:
		'An atom and our galaxy are 31 steps of × 10 apart. Count in steps of ten to write, picture and compare any size in the universe.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['si-units'],
	metrics: [
		{ key: 'thing', label: 'Looking at' },
		{ key: 'size', label: 'Real value' },
		{ key: 'power', label: 'Nearest power of ten' }
	],
	goals: [
		{ text: 'Read and write powers of ten, positive and negative', step: 2 },
		{ text: 'Round a size to its nearest power of ten, its order of magnitude', step: 4 },
		{ text: 'Compare two sizes by counting steps of × 10', step: 6 },
		{
			text: 'Link the prefixes nano, micro, milli, kilo, mega and giga to powers of ten',
			step: 8
		}
	],
	steps: [
		{
			short: 'Too big, too small',
			chapter: 'problem',
			title: 'How do you compare an ant with the Earth?',
			body: [
				'An ant is about 6 mm long. The Earth is about 12,700 km across. On a ruler long enough for the Earth, the ant and you are both squashed into the 0 mark.',
				'It gets worse. An atom is 0.0000000001 m across, and our galaxy is a number with 21 digits. <b>How can you write, picture and compare sizes this different?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Physics needs all of these sizes: atoms for chemistry and electricity, the Earth for gravity, galaxies for the story of the universe.'
			},
			changes: ['+ a ruler from 0 to 14,000 km', '+ table of four sizes', '+ the question'],
			metrics: { thing: EARTH.short, size: metresFull(EARTH.m), power: '?' },
			scene: { entities: squashed() }
		},
		{
			short: 'Steps of × 10',
			chapter: 'derive',
			title: 'A power of ten counts steps of × 10',
			body: [
				'Start at 1 and multiply by 10 three times: 10, 100, 1000. We write 1000 as $10^3$, “ten to the power 3”. The small 3 counts the <b>steps of × 10</b>. For big numbers it is also the number of zeros.',
				'Now go the other way: divide 1 by 10 three times to reach 0.001. That is $10^{-3}$. The minus sign means the steps go down, dividing by 10. And $10^0$ is 1 itself: zero steps.'
			],
			callout: {
				kind: 'warn',
				text: '$10^{-3}$ is not a negative number. It is 0.001: tiny, but still bigger than zero. The minus sign means “divide by 10”, not “below zero”.'
			},
			changes: [
				'− ruler, table and question',
				'+ cards from 0.001 to 1000, joined by × 10 arrows',
				'+ the power under each card'
			],
			metrics: { thing: EARTH.short, size: metresFull(EARTH.m), power: '?' },
			scene: { entities: chain() }
		},
		{
			short: 'The ladder of sizes',
			chapter: 'explore',
			title: 'Zoom out in steps of ten',
			body: [
				'Here is a ruler that works for everything. Each tick is <b>ten times</b> the one before it, so the whole universe fits on one line.',
				'Drag the slider from the atom to the Milky Way. Watch the power: it counts the steps of × 10 from 1 m.'
			],
			callout: {
				kind: 'tip',
				text: 'A light-year is the distance light travels in one year: about 9,500,000,000,000 km. Astronomers use it because kilometres get too long.'
			},
			changes: [
				'− cards',
				'+ the ladder of sizes, from atom to galaxy',
				'+ slider to pick a thing'
			],
			metrics: zoom(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'k',
						label: 'Power of ten',
						min: KMIN,
						max: KMAX,
						step: 1,
						value: 0,
						snaps: SNAPS
					}
				]
			},
			scene: zoom(0).scene,
			live: (v) => zoom(Number(v.k))
		},
		{
			short: 'Nearest power',
			chapter: 'technique',
			title: 'Round to the nearest power of ten',
			body: [
				'Most sizes fall between two powers of ten. The ant, 0.006 m, sits between $10^{-3}$ m (0.001 m) and $10^{-2}$ m (0.01 m). From 0.001 you multiply by 6 to reach 0.006, but from 0.006 you multiply by less than 2 to reach 0.01. So it is <b>nearer $10^{-2}$ m</b>.',
				'The size rounded to the nearest power of ten is called its <b>order of magnitude</b>. The Earth, 12,700,000 m, has order of magnitude $10^7$ m.'
			],
			callout: {
				kind: 'concept',
				text: 'You may also see 12,700,000 m written as $1.27 \\times 10^7$ m. This is called standard form, or scientific notation.'
			},
			changes: ['− the full ladder', '+ two zoomed steps: ant near 10⁻² m, Earth near 10⁷ m'],
			metrics: { thing: EARTH.short, size: metresFull(EARTH.m), power: `${p10(7)} m` },
			scene: { entities: nearest() }
		},
		{
			short: 'Earth vs ant',
			chapter: 'predict',
			title: 'How many times longer is the Earth?',
			body: [
				'The ant is about $10^{-2}$ m long and the Earth is about $10^{7}$ m across. Roughly how many times longer is the Earth?'
			],
			revealBody: [
				'From $10^{-2}$ to $10^{7}$ is <b>9 steps of × 10</b>, so the Earth is about $10^9$ times longer: a billion (1,000,000,000).',
				`Check with the real numbers, both in metres: 12,700,000 m ÷ 0.006 m ≈ ${big(ratio)}. About 2 billion, the same size of answer.`
			],
			changes: [
				'− zoomed steps',
				'+ the ladder, with the ant and the Earth',
				'~ (after you answer) a 9-step arrow and the answer'
			],
			metrics: earthVsAnt(false).metrics,
			predict: {
				question: 'The Earth is about … times longer than an ant.',
				choices: [
					{
						text: 'about 2,000 times (12,700 ÷ 6)',
						hint: '12,700 is in kilometres and 6 is in millimetres. Change both to metres before you divide.'
					},
					{
						text: 'about 2 million times',
						hint: 'Close, but change the ant to metres too: 6 mm is 0.006 m.'
					},
					{ text: 'about 2 billion times', correct: true },
					{
						text: 'about 9 times: they are 9 steps apart',
						hint: 'Each step multiplies by 10, so 9 steps is 10 × 10 × … nine times, not 9.'
					}
				]
			},
			scene: earthVsAnt(false).scene,
			live: ({ revealed }) => earthVsAnt(revealed === true)
		},
		{
			short: 'Count the steps',
			chapter: 'derive',
			title: 'To compare, subtract the powers',
			body: [
				'Count the steps on the ladder. From the ant, 2 steps of × 10 take you up to 1 m. Then 7 more take you to the Earth. That is 2 + 7 = 9 steps.',
				'In symbols: $10^{7} \\div 10^{-2} = 10^{7 - (-2)} = 10^{9}$. To compare two powers of ten, <b>subtract the powers</b>: it counts the steps between them.'
			],
			callout: {
				kind: 'insight',
				text: 'Every step multiplies by 10, so adding steps multiplies the sizes. 9 steps is $10 \\times 10 \\times \\dots$ (nine tens) $= 10^9$.'
			},
			changes: ['~ one arrow → two arrows: 2 steps + 7 steps', '+ “Comparing” working'],
			metrics: { thing: 'Earth ÷ ant', size: big(ratio), power: p10(9) },
			scene: {
				entities: {
					...ladder(PAIR_LABELS),
					...hop(-2, 0, '2 steps', 'hop2'),
					...hop(0, 7, '7 steps'),
					s1: text(220, 80, 'Up from the ant: 2 steps to 1 m,', { size: 18, bold: false }),
					s2: text(220, 112, 'then 7 more steps to the Earth.', { size: 18, bold: false }),
					work: panel(
						470,
						40,
						290,
						['$10^{7} \\div 10^{-2}$', '$= 10^{\\,7 - (-2)}$', '$= 10^{9}$'],
						{
							title: 'Comparing',
							highlight: 2
						}
					)
				}
			}
		},
		{
			short: 'Famous gaps',
			chapter: 'explore',
			title: 'How far apart are they?',
			body: [
				'Switch between three famous gaps. In each, count the steps, then check with the real sizes.',
				'You are about $10^{10}$ times bigger than an atom. The Earth is about $10^7$ times bigger than you. The Milky Way is about $10^{14}$ times bigger than the Earth.'
			],
			callout: {
				kind: 'insight',
				text: 'From an atom to the whole galaxy is 31 steps of × 10. Ten of those steps take you from an atom to yourself.'
			},
			changes: ['− the working', '+ three gaps to switch between'],
			metrics: gap('atom').metrics,
			interact: {
				kind: 'toggle',
				key: 'gap',
				label: 'Gap',
				value: 'atom',
				options: [
					{ value: 'atom', label: 'Atom → you' },
					{ value: 'you', label: 'You → Earth' },
					{ value: 'earth', label: 'Earth → galaxy' }
				]
			},
			scene: gap('atom').scene,
			live: (v) => {
				const k = String(v.gap);
				return gap(k === 'you' || k === 'earth' ? k : 'atom');
			}
		},
		{
			short: 'Prefixes',
			chapter: 'insight',
			title: 'Kilo, milli, nano: powers of ten with names',
			body: [
				'You already know two of these: 1 km = 1000 m and 1 mm = 0.001 m. So <b>kilo means $10^3$ and milli means $10^{-3}$</b>. Each prefix is a power of ten with a name.',
				'The common prefixes sit three steps apart on the ladder. The flu virus, 100 nm, is $100 \\times 10^{-9}$ m $= 10^{-7}$ m: exactly where it sits on the ladder.'
			],
			callout: {
				kind: 'tip',
				text: 'Write the capital and small letters carefully. M (mega) and m (milli) are $10^{9}$ times apart.'
			},
			changes: ['− gap text', '+ prefix names on the ladder', '+ table of prefixes'],
			metrics: { thing: 'flu virus', size: '100 nm', power: `${p10(-7)} m` },
			scene: { entities: prefixes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>$10^{n}$ means <b>n steps of × 10</b> from 1. $10^{3} = 1000$.</li><li>A <b>negative power</b> means steps of ÷ 10: $10^{-3} = 0.001$, still above zero.</li><li>The <b>order of magnitude</b> is the size rounded to the nearest power of ten: Earth ≈ $10^7$ m.</li><li>To compare two sizes, <b>subtract the powers</b>: ant to Earth is 9 steps, about $10^9$ times.</li><li>Prefixes are powers of ten: kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: no measurement is exact. How sure can you be about a reading, and how do you show it?'
			},
			changes: ['− prefixes and table', '+ recap card'],
			metrics: { thing: EARTH.short, size: metresFull(EARTH.m), power: `${p10(7)} m` },
			scene: {
				entities: {
					...ladder({ labels: FIVES, hi: [7], caption: true }),
					rules: panel(
						130,
						24,
						540,
						[
							'$10^n$ = n steps of × 10 from 1',
							'$10^{-n}$ = n steps of ÷ 10 (still above zero)',
							'Order of magnitude = nearest power of ten',
							'Compare sizes: subtract the powers',
							'kilo $10^3$ · milli $10^{-3}$ · micro $10^{-6}$ · nano $10^{-9}$'
						],
						{ title: 'Rules', size: 17, lineH: 28 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What is $10^{-2}$?',
			choices: [
				{ text: '−100' },
				{ text: '0.01', correct: true },
				{ text: '−0.01' },
				{ text: '0.001' }
			],
			explain: 'A negative power means steps of ÷ 10: 1 ÷ 10 ÷ 10 = 0.01. It is still above zero.'
		},
		{
			kind: 'number',
			question:
				'A building is about $10^{2}$ m tall, and a coin is about $10^{-2}$ m across. About how many times bigger is the building? (Give the full number.)',
			answer: 10000,
			explain: 'Subtract the powers: 2 − (−2) = 4 steps of × 10, so $10^4 = 10\\,000$ times.'
		},
		{
			kind: 'choice',
			question: 'Mount Everest is about 8849 m high. Its order of magnitude is…',
			choices: [
				{ text: '$10^{3}$ m' },
				{ text: '$10^{4}$ m', correct: true },
				{ text: '$10^{5}$ m' },
				{ text: '$10^{8}$ m' }
			],
			explain: '8849 m is much closer to 10 000 m than to 1000 m, so it rounds to $10^4$ m.'
		}
	]
};

export default lesson;
