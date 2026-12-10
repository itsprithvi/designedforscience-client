import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-electronics/02-doping.md
 * No physics kit: the crystal is drawn flat, as in most textbooks. Atoms are
 * `counter`s, bonds are `segment`s with two electron `counter`s each, a hole
 * is a dashed `circle` and a fixed ion has a dashed ring.
 *
 * Numbers: 5.0e28 silicon atoms per m³; 1 phosphorus per million → 5.0e22
 * free electrons. Pure silicon from semiconductors: n(T) = n(300 K)·(T/300)^1.5·
 * exp(−Eg/2k·(1/T − 1/300)), n(300 K) = 1.0e16 m⁻³, Eg = 1.12 eV → 5.8e15 at
 * 20 °C. Holes in n-type: n_i²/N = 6.8e8 m⁻³ (8.6 million times fewer).
 */

type Entities = Record<string, Entity>;

const KB = 8.617e-5;
const EG = 1.12;
const ATOMS = 5.0e28;
const DONORS = ATOMS * 1e-6;
const pure = (c: number) => {
	const T = c + 273.15;
	return 1.0e16 * (T / 300) ** 1.5 * Math.exp((-EG / (2 * KB)) * (1 / T - 1 / 300));
};

const SUP: Record<string, string> = {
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
function parts(v: number): [string, number] {
	let e = Math.floor(Math.log10(v));
	let m = (v / 10 ** e).toFixed(1);
	if (m === '10.0') {
		e += 1;
		m = '1.0';
	}
	return [m, e];
}
/** "5.8 × 10¹⁵" for the HUD. */
function uni(v: number) {
	const [m, e] = parts(v);
	return `${m} × 10${[...String(e)].map((d) => SUP[d]).join('')}`;
}
/** "$5.8 \times 10^{15}$" for the scene. */
function tex(v: number) {
	const [m, e] = parts(v);
	return `$${m} \\times 10^{${e}}$`;
}
/** "8.6 million", "52,000": two significant figures. */
function wins(v: number) {
	if (v >= 1e6) return `${Number((v / 1e6).toPrecision(2))} million`;
	const r = Number(v.toPrecision(2));
	return r.toLocaleString('en-US');
}

const N20 = pure(20);
const PURE = { type: 'pure', free: uni(N20), holes: uni(N20) };
const NTYPE = { type: 'n-type', free: uni(DONORS), holes: uni(N20 ** 2 / DONORS) };

// ── The flat crystal ───────────────────────────────────────────────────────
const COLS = [70, 160, 250, 340, 430];
const ROWS = [120, 210, 300];
const AR = 18;
const DOT = 7;
const cellX = (c: number) => (COLS[c]! + COLS[c + 1]!) / 2;
const cellY = (r: number) => (ROWS[r]! + ROWS[r + 1]!) / 2;

type Dopant = 'P' | 'B';
interface CrystalOpts {
	/** Dopant atoms by site "r,c". */
	dopants?: Record<string, Dopant>;
	/** Show the dashed ring of a fixed ion around each dopant. */
	ions?: boolean;
	/** Bond dots replaced by a hole, by dot id. */
	holes?: string[];
}

function crystal(o: CrystalOpts = {}): Entities {
	const out: Entities = {};
	const dop = o.dopants ?? {};
	const holes = new Set(o.holes ?? []);
	const dot = (id: string, x: number, y: number) => {
		if (holes.has(id)) out[`${id}h`] = circle(x, y, DOT, { tone: 'result', dashed: true });
		out[id] = counter(x, y, { r: 4, tone: 'ink', opacity: holes.has(id) ? 0 : 1 });
	};
	ROWS.forEach((y, r) => {
		COLS.forEach((x, c) => {
			const d = dop[`${r},${c}`];
			out[`a${r}${c}`] = counter(x, y, {
				r: AR,
				tone: d === 'P' ? 'error' : d === 'B' ? 'teal' : 'blue',
				text: d ?? 'Si'
			});
			if (d && o.ions)
				out[`ring${r}${c}`] = circle(x, y, AR + 7, {
					tone: d === 'P' ? 'error' : 'blue',
					dashed: true
				});
			if (c < COLS.length - 1) {
				const x2 = COLS[c + 1]!;
				const m = (x + x2) / 2;
				out[`bh${r}${c}`] = segment(x + AR, y, x2 - AR, y, { width: 2, tone: 'muted' });
				dot(`bh${r}${c}a`, m, y - DOT);
				dot(`bh${r}${c}b`, m, y + DOT);
			}
			if (r < ROWS.length - 1) {
				const y2 = ROWS[r + 1]!;
				const m = (y + y2) / 2;
				out[`bv${r}${c}`] = segment(x, y + AR, x, y2 - AR, { width: 2, tone: 'muted' });
				dot(`bv${r}${c}a`, x - DOT, m);
				dot(`bv${r}${c}b`, x + DOT, m);
			}
		});
	});
	// Bonds to atoms beyond the picture.
	ROWS.forEach((y, r) => {
		out[`sl${r}`] = segment(COLS[0]! - AR - 20, y, COLS[0]! - AR, y, {
			width: 2,
			tone: 'muted',
			dashed: true
		});
		out[`sr${r}`] = segment(COLS[4]! + AR, y, COLS[4]! + AR + 20, y, {
			width: 2,
			tone: 'muted',
			dashed: true
		});
	});
	COLS.forEach((x, c) => {
		out[`st${c}`] = segment(x, ROWS[0]! - AR - 20, x, ROWS[0]! - AR, {
			width: 2,
			tone: 'muted',
			dashed: true
		});
		out[`sb${c}`] = segment(x, ROWS[2]! + AR, x, ROWS[2]! + AR + 20, {
			width: 2,
			tone: 'muted',
			dashed: true
		});
	});
	return out;
}

/** A free electron in a cell of the crystal. */
const freeE = (r: number, c: number, tone: Tone = 'accent') =>
	counter(cellX(c), cellY(r), { r: 8, tone });

const legend = (l1: string, t1: Tone, l2: string, t2: Tone): Entities => ({
	lg1: text(250, 368, l1, { size: 16, tone: t1 }),
	lg2: text(250, 398, l2, { size: 16, tone: t2 })
});

// ── Step 1: two blocks ─────────────────────────────────────────────────────
const SPECKS = [
	[290, 140],
	[370, 150],
	[320, 185],
	[395, 205],
	[275, 215],
	[350, 225]
];
function blocks(): Entities {
	const out: Entities = {
		bp: rect(50, 120, 170, 130, { tone: 'blue', fill: 0.35 }),
		bpL: text(135, 100, 'pure silicon', { size: 17 }),
		bd: rect(250, 120, 170, 130, { tone: 'blue', fill: 0.35 }),
		bdL: text(335, 100, 'with phosphorus', { size: 17 }),
		bdN1: text(335, 274, '1 phosphorus atom', { size: 15, tone: 'error' }),
		bdN2: text(335, 296, 'per million silicon', { size: 15, tone: 'error' })
	};
	SPECKS.forEach(([x, y], i) => (out[`sp${i}`] = counter(x!, y!, { r: 5, tone: 'error' })));
	return out;
}

// ── Step 3: phosphorus in the middle ───────────────────────────────────────
const MID = { '1,2': 'P' as Dopant };
function phosphorus(revealed: boolean) {
	return {
		scene: {
			entities: {
				...crystal({ dopants: MID, ions: revealed }),
				e5: revealed ? freeE(1, 3) : counter(281, 180, { r: 8, tone: 'unknown' }),
				...(revealed
					? legend('P is now a fixed + ion', 'error', 'its 5th electron wanders free', 'accent')
					: legend('P: phosphorus', 'error', '5th electron: where does it go?', 'unknown')),
				work: panel(
					490,
					70,
					285,
					revealed
						? ['4 electrons: in 4 bonds', '5th: held very weakly', 'breaks free at 20 °C']
						: ['phosphorus: 5 outer electrons', '4 bonds need 4', '1 electron left over'],
					{ title: 'Phosphorus', size: 16 }
				)
			}
		},
		metrics: revealed
			? { type: 'n-type', free: '?', holes: '?' }
			: { type: '?', free: '?', holes: '?' }
	};
}

// ── Step 4: more phosphorus ────────────────────────────────────────────────
const DONOR_SITES: [site: string, er: number, ec: number][] = [
	['1,2', 1, 3],
	['0,4', 0, 3],
	['2,0', 1, 0]
];
function donors(n: number) {
	const dopants: Record<string, Dopant> = {};
	DONOR_SITES.slice(0, n).forEach(([s]) => (dopants[s] = 'P'));
	const out: Entities = { ...crystal({ dopants, ions: true }) };
	DONOR_SITES.forEach(([, r, c], i) => {
		out[i === 0 ? 'e5' : `e${5 + i}`] = counter(cellX(c), cellY(r), {
			r: 8,
			tone: 'accent',
			opacity: i < n ? 1 : 0
		});
	});
	Object.assign(
		out,
		legend('red ring: fixed + ion', 'error', 'orange dot: free electron', 'accent')
	);
	out.work = panel(
		490,
		70,
		285,
		[
			`phosphorus atoms: ${n}`,
			`free electrons (−): ${n}`,
			`fixed + ions: ${n}`,
			`total charge: ${n} − ${n} = 0`
		],
		{ title: 'Count the charges', size: 16, highlight: 3 }
	);
	return {
		scene: { entities: out },
		metrics: n === 0 ? PURE : { type: 'n-type', free: '?', holes: '?' }
	};
}

// ── Step 5: phosphorus or boron ────────────────────────────────────────────
const HOLE = 'bh13a';
function dopant(k: Dopant) {
	const p = k === 'P';
	const out: Entities = {
		...crystal({ dopants: { '1,2': k }, ions: true, holes: p ? [] : [HOLE] }),
		e5: counter(cellX(3), cellY(1), { r: 8, tone: 'accent', opacity: p ? 1 : 0 }),
		...(p
			? legend('P⁺: fixed + ion', 'error', 'free electron: carries current', 'accent')
			: legend('B⁻: fixed − ion', 'blue', 'hole (dashed): carries current', 'result')),
		work: panel(
			490,
			70,
			285,
			p
				? [
						'5 outer electrons',
						'1 spare electron → free',
						'carriers: electrons (−)',
						'n-type: P is a donor'
					]
				: [
						'3 outer electrons',
						'1 bond short → a hole',
						'carriers: holes (+)',
						'p-type: B is an acceptor'
					],
			{ title: p ? 'Phosphorus' : 'Boron', size: 16, highlight: 3 }
		)
	};
	return {
		scene: { entities: out },
		metrics: { type: p ? 'n-type' : 'p-type', free: '?', holes: '?' }
	};
}

// ── Step 7: doped silicon, warmed ──────────────────────────────────────────
const LOG0 = 14;
const LOG1 = 24;
const LY0 = 380;
const PER = 32;
const ly = (v: number) => LY0 - (Math.log10(v) - LOG0) * PER;

function logChart(c: number) {
	const heat = pure(c);
	const out: Entities = {
		lax: segment(110, LY0, 110, LY0 - (LOG1 - LOG0) * PER - 10, { width: 2.5, arrow: 'end' }),
		laxL: text(110, 32, 'free electrons per m³', { size: 15, anchor: 'start', tone: 'muted' }),
		base: segment(110, LY0, 470, LY0, { width: 2 })
	};
	for (let k = LOG0 + 2; k <= LOG1; k += 2) {
		const y = LY0 - (k - LOG0) * PER;
		out[`g${k}`] = segment(110, y, 470, y, { width: 1, tone: 'muted', alpha: 0.5 });
		out[`gl${k}`] = text(100, y, `$10^{${k}}$`, { size: 14, anchor: 'end', tone: 'muted' });
	}
	out.gl14 = text(100, LY0, '$10^{14}$', { size: 14, anchor: 'end', tone: 'muted' });
	const yP = ly(DONORS);
	const yH = ly(heat);
	out.barP = rect(170, yP, 100, LY0 - yP, { tone: 'error', fill: 0.5 });
	out.barPV = text(220, yP - 16, tex(DONORS), { size: 15, tone: 'error' });
	out.barPL = text(220, 404, 'from phosphorus', { size: 15 });
	out.barH = rect(330, yH, 100, LY0 - yH, { tone: 'unknown', fill: 0.5 });
	out.barHV = text(380, yH - 16, tex(heat), { size: 15, tone: 'unknown' });
	out.barHL = text(380, 404, 'from heat', { size: 15 });
	out.work = panel(
		500,
		70,
		275,
		[
			`from phosphorus: ${tex(DONORS)}`,
			`from heat: ${tex(heat)}`,
			`phosphorus wins:`,
			`${wins(DONORS / heat)} to 1`
		],
		{ title: `At ${c} °C`, size: 16, highlight: 3 }
	);
	return {
		scene: { entities: out },
		metrics: { type: 'n-type', free: uni(DONORS + heat), holes: uni(heat ** 2 / DONORS) }
	};
}

// ── Step 8: n-type and p-type side by side ─────────────────────────────────
function miniBlocks(): Entities {
	const out: Entities = {
		mn: rect(40, 100, 150, 130, { tone: 'error', fill: 0.1 }),
		mnL: text(115, 80, 'n-type', { size: 18, tone: 'error' }),
		mnC: text(115, 255, 'phosphorus: donor', { size: 15 }),
		mp: rect(210, 100, 150, 130, { tone: 'blue', fill: 0.1 }),
		mpL: text(285, 80, 'p-type', { size: 18, tone: 'blue' }),
		mpC: text(285, 255, 'boron: acceptor', { size: 15 })
	};
	[0, 1, 2].forEach((i) => {
		const y = 130 + 35 * i;
		out[`ni${i}`] = counter(80, y, { r: 14, tone: 'error', text: '+' });
		out[`ne${i}`] = counter(150, y + 8, { r: 7, tone: 'accent' });
		out[`pi${i}`] = counter(250, y, { r: 14, tone: 'blue', text: '−' });
		out[`ph${i}`] = circle(320, y + 8, 8, { tone: 'result', dashed: true });
	});
	out.k1 = text(200, 300, 'ringed: fixed ions', { size: 15, tone: 'muted' });
	out.k2 = text(200, 325, 'dots: free electrons', { size: 15, tone: 'accent' });
	out.k3 = text(200, 350, 'dashed: holes', { size: 15, tone: 'result' });
	return out;
}

const lesson: LessonInput = {
	id: 'doping',
	title: 'Doping: n-type and p-type',
	summary:
		'Add one phosphorus atom for every million silicon atoms and the free electrons multiply millions of times. Choose the extra atom and you choose the carriers.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['semiconductors'],
	metrics: [
		{ key: 'type', label: 'Type' },
		{ key: 'free', label: 'Free electrons per m³' },
		{ key: 'holes', label: 'Holes per m³' }
	],
	goals: [
		{ text: 'Picture the silicon crystal as atoms sharing electrons in bonds', step: 2 },
		{ text: 'Explain how phosphorus makes n-type silicon with free electrons', step: 4 },
		{ text: 'Explain how boron makes p-type silicon with holes', step: 5 },
		{ text: 'Work out how many carriers a tiny amount of doping adds', step: 6 }
	],
	steps: [
		{
			short: 'One in a million',
			chapter: 'problem',
			title: 'A pinch of phosphorus',
			body: [
				'Pure silicon at 20 °C has very few free electrons: about $5.8 \\times 10^{15}$ in each cubic metre, 1 for every 9 trillion atoms. That is why it conducts so poorly.',
				'Chip makers mix in a pinch of phosphorus: about <b>1 phosphorus atom per million silicon atoms</b>, like one person in a city of a million. <b>Can so little make any difference?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Adding a tiny, carefully measured amount of another element to a pure semiconductor is called <b>doping</b>.'
			},
			changes: [
				'+ a block of pure silicon',
				'+ a block with phosphorus added',
				'+ table of free electrons'
			],
			metrics: PURE,
			scene: {
				entities: {
					...blocks(),
					tbl: table(
						460,
						100,
						[
							['1 m³ at 20 °C', 'free electrons'],
							['pure silicon', tex(N20)],
							['with phosphorus', '?']
						],
						{ colW: [165, 150], rowH: 52, header: true, size: 16 }
					),
					q: text(400, 370, 'Can so little make a difference?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Four bonds each',
			chapter: 'insight',
			title: 'How silicon atoms hold on',
			body: [
				'A silicon atom has 4 outer electrons. In the crystal, each atom has 4 neighbours and shares one electron with each. Each link, a <b>bond</b>, holds a pair of electrons. (The real crystal is 3D; here it is drawn flat.)',
				'With every outer electron locked in a bond, none is free to carry current. The few free electrons in pure silicon are ones that heat has <b>shaken out of a bond</b>, leaving a hole behind.'
			],
			callout: {
				kind: 'concept',
				text: 'The bond electrons are the full band of the last lesson. Shaking one loose means lifting it across the 1.12 eV gap.'
			},
			changes: ['− blocks and table', '+ the silicon crystal, drawn flat'],
			metrics: PURE,
			scene: {
				entities: {
					...crystal(),
					...legend('blue: silicon atoms', 'blue', 'black dots: electrons in bonds', 'ink'),
					work: panel(
						490,
						70,
						285,
						[
							'4 outer electrons',
							'4 neighbours',
							'each bond: 2 electrons',
							'free electrons: none here'
						],
						{ title: 'Silicon', size: 16 }
					)
				}
			}
		},
		{
			short: 'A fifth electron',
			chapter: 'predict',
			title: 'Swap in a phosphorus atom',
			body: [
				'Phosphorus has <b>5 outer electrons</b>, one more than silicon. Put a phosphorus atom in place of one silicon atom. Four of its electrons make the four bonds. What happens to the fifth?'
			],
			revealBody: [
				'The fifth electron has no bond to sit in, and the phosphorus holds it very weakly: about <b>0.045 eV</b> frees it, against 1.12 eV to break a bond. So at 20 °C, with a typical jiggle of 0.025 eV, almost every phosphorus atom loses it.',
				'It becomes a <b>free electron</b>. The phosphorus atom, one electron short, is left as a <b>fixed positive ion</b>, locked into the crystal where it can’t move.'
			],
			changes: [
				'+ a phosphorus atom in the middle',
				'~ (after you answer) its fifth electron breaks free'
			],
			metrics: phosphorus(false).metrics,
			predict: {
				question: 'The phosphorus atom’s fifth electron…',
				choices: [
					{
						text: 'stays on the phosphorus atom: atoms keep their electrons',
						hint: 'It has no bond to sit in, and phosphorus holds it very weakly. A little jiggling shakes it loose.'
					},
					{ text: 'breaks free and wanders through the crystal', correct: true },
					{
						text: 'makes the silicon negatively charged',
						hint: 'The phosphorus brought one extra proton in its nucleus too. Count the charges: the crystal stays neutral.'
					},
					{
						text: 'pushes out a silicon electron and makes a hole',
						hint: 'A hole is a missing electron in a bond. Here every bond is full, with one electron to spare.'
					}
				]
			},
			scene: phosphorus(false).scene,
			live: ({ revealed }) => (revealed ? phosphorus(true) : {})
		},
		{
			short: 'More phosphorus',
			chapter: 'explore',
			title: 'Each phosphorus gives one electron',
			body: [
				'Drag the slider to add phosphorus atoms. Each one gives the crystal <b>one free electron</b> and leaves one fixed positive ion behind.',
				'The free carriers are negative electrons, so silicon doped like this is called <b>n-type</b> (n for negative). Phosphorus is a <b>donor</b>: it donates electrons.'
			],
			callout: {
				kind: 'warn',
				text: 'n-type silicon is <b>not</b> negatively charged. Each free electron is matched by a fixed positive phosphorus ion: count them in the panel. The crystal as a whole stays neutral.'
			},
			changes: ['+ phosphorus slider', '+ charge count'],
			metrics: donors(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Phosphorus atoms', min: 0, max: 3, step: 1, value: 1 }]
			},
			scene: donors(1).scene,
			live: (v) => donors(Math.max(0, Math.min(3, Math.round(Number(v.n)))))
		},
		{
			short: 'Boron instead',
			chapter: 'explore',
			title: 'Boron: one electron short',
			body: [
				'Boron has only <b>3 outer electrons</b>. In the crystal one of its four bonds is an electron short: a <b>hole</b>. A neighbouring electron easily hops in, so the hole wanders off, and the boron, now with an extra electron, is a fixed <b>negative ion</b>.',
				'Holes act as positive carriers, so this is <b>p-type</b> silicon (p for positive). Boron is an <b>acceptor</b>: it accepts an electron. Switch between the two.'
			],
			callout: {
				kind: 'insight',
				text: 'p-type is neutral too: every wandering hole is matched by a fixed boron ion carrying one extra electron.'
			},
			changes: ['~ the middle atom: phosphorus or boron', '+ a hole in a bond'],
			metrics: dopant('B').metrics,
			interact: {
				kind: 'toggle',
				key: 'dop',
				label: 'Added atom',
				value: 'B',
				options: [
					{ value: 'P', label: 'Phosphorus' },
					{ value: 'B', label: 'Boron' }
				]
			},
			scene: dopant('B').scene,
			live: (v) => dopant(String(v.dop) === 'P' ? 'P' : 'B')
		},
		{
			short: 'Count the carriers',
			chapter: 'derive',
			title: 'How many more?',
			body: [
				'One cubic metre of silicon has $5.0 \\times 10^{28}$ atoms. One in a million of them is $5.0 \\times 10^{22}$ phosphorus atoms, each giving a free electron. Pure silicon had only $5.8 \\times 10^{15}$. The free electrons multiply about <b>8.6 million times</b>.',
				'So in n-type silicon electrons are the <b>majority carriers</b>. Holes get even rarer than in pure silicon, because the crowd of free electrons keeps falling into them: they are the <b>minority carriers</b>. In p-type silicon it is the other way round.'
			],
			callout: {
				kind: 'insight',
				text: 'Electrons × holes stays the same as in pure silicon: $5.0 \\times 10^{22} \\times 6.8 \\times 10^{8} \\approx (5.8 \\times 10^{15})^2$. That is why the holes fall by the same 8.6 million times.'
			},
			changes: ['− crystal', '+ the count for 1 m³', '+ table: pure against n-type'],
			metrics: NTYPE,
			scene: {
				entities: {
					work: panel(
						90,
						40,
						620,
						[
							'silicon atoms: $5.0 \\times 10^{28}$',
							'1 in a million: $5.0 \\times 10^{28} \\div 10^{6} = 5.0 \\times 10^{22}$',
							'free electrons ≈ $5.0 \\times 10^{22}$',
							'pure silicon had $5.8 \\times 10^{15}$',
							'$5.0 \\times 10^{22} \\div 5.8 \\times 10^{15} \\approx 8.6$ million times more'
						],
						{ title: 'In 1 m³ at 20 °C', size: 17, highlight: 4 }
					),
					tbl: table(
						145,
						290,
						[
							['per m³', 'free electrons', 'holes'],
							['pure silicon', tex(N20), tex(N20)],
							['n-type', tex(DONORS), tex(N20 ** 2 / DONORS)]
						],
						{ colW: [170, 170, 170], rowH: 42, header: true, size: 16 }
					)
				}
			}
		},
		{
			short: 'Warm it up',
			chapter: 'explore',
			title: 'Heat hardly matters now',
			body: [
				'Warming pure silicon from 20 °C to 100 °C multiplied its free electrons about 170 times. Now drag the temperature for n-type silicon. Heat still shakes a few electrons out of bonds, but the phosphorus electrons outnumber them by <b>tens of thousands to one</b>, even at 120 °C.',
				'So the number of carriers in doped silicon is set by <b>how much dopant you add</b>, not by the weather. Engineers choose it, region by region, on every chip.'
			],
			callout: {
				kind: 'concept',
				text: 'The scale goes up in powers of ten: each grid line is 100 times the one below it. A bar 7 powers of ten taller means 10 million times more.'
			},
			changes: ['− count and table', '+ bars on a powers-of-ten scale', '+ temperature slider'],
			metrics: logChart(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'temp', label: 'Temperature (°C)', min: 0, max: 120, step: 10, value: 20 }
				]
			},
			scene: logChart(20).scene,
			live: (v) => logChart(Number(v.temp))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Silicon atoms share their 4 outer electrons in <b>bonds</b>; pure silicon has very few free carriers.</li><li>Phosphorus (5 outer electrons) <b>donates</b> a free electron: <b>n-type</b>. The phosphorus is left as a fixed + ion.</li><li>Boron (3 outer electrons) <b>accepts</b> an electron, making a hole: <b>p-type</b>. The boron is left as a fixed − ion.</li><li>1 dopant atom per million multiplies the carriers millions of times, and heat hardly changes that number.</li><li>Doped silicon is still <b>neutral</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: put p-type and n-type silicon side by side. Where they meet, current can flow only one way.'
			},
			changes: ['− bars', '+ n-type and p-type pictures', '+ recap card'],
			metrics: NTYPE,
			scene: {
				entities: {
					...miniBlocks(),
					rules: panel(
						390,
						50,
						385,
						[
							'Bond: 2 shared electrons',
							'Phosphorus → free electron: n-type',
							'Boron → hole: p-type',
							'Dopant ions are fixed in place',
							'1 per million → millions × carriers',
							'Doped silicon stays neutral'
						],
						{ title: 'Rules', size: 16 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Silicon is doped with boron, which has 3 outer electrons. The result is…',
			choices: [
				{ text: 'n-type, with extra free electrons' },
				{ text: 'p-type, with holes', correct: true },
				{ text: 'an insulator' },
				{ text: 'pure silicon again' }
			],
			explain:
				'Boron cannot fill all four bonds, so it accepts an electron and leaves a hole: p-type.'
		},
		{
			kind: 'number',
			question:
				'Silicon has $5.0 \\times 10^{28}$ atoms per m³. With 1 phosphorus atom per 10 million silicon atoms, how many free electrons per m³ is that, in units of $10^{21}$?',
			answer: 5,
			unit: '× 10²¹ per m³',
			explain:
				'$5.0 \\times 10^{28} / 10^{7} = 5.0 \\times 10^{21}$: one free electron from each phosphorus atom.'
		},
		{
			kind: 'choice',
			question: 'A piece of n-type silicon has many free electrons. Its overall charge is…',
			choices: [
				{ text: 'negative' },
				{ text: 'positive' },
				{ text: 'zero', correct: true },
				{ text: 'negative only when warm' }
			],
			explain:
				'Each free electron is matched by the fixed + ion of the phosphorus atom that gave it, so the crystal stays neutral.'
		}
	]
};

export default lesson;
