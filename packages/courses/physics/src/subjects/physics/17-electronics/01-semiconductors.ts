import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	card,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/17-electronics/01-semiconductors.md
 * No physics kit yet: energy levels are `segment`s, bands are `polygon`
 * rectangles, electrons are `counter`s and a hole is a dashed `circle`.
 *
 * Free electrons in pure silicon: n(T) = n(300 K)·(T/300)^1.5·exp(−Eg/2kT·…)
 * with n(300 K) = 1.0e16 m⁻³, Eg = 1.12 eV, k = 8.617e-5 eV/K and
 * 5.0e28 silicon atoms per m³: 20 °C → 1 per 8.6e12 atoms, 100 °C → ×166.
 * Copper: R × (1 + 0.0039 ΔT).
 */

type Entities = Record<string, Entity>;

const KB = 8.617e-5;
const EG = 1.12;
const ATOMS = 5.0e28;
const freeAt = (c: number) => {
	const T = c + 273.15;
	return 1.0e16 * (T / 300) ** 1.5 * Math.exp((-EG / (2 * KB)) * (1 / T - 1 / 300));
};
/** Free electrons at c °C as a multiple of the number at 20 °C. */
const ratio = (c: number) => freeAt(c) / freeAt(20);
/** "1 in 9 trillion", "1 in 52 billion": atoms per free electron. */
function oneIn(c: number) {
	const v = ATOMS / freeAt(c);
	return v >= 1e12
		? `1 in ${Math.round(v / 1e12)} trillion`
		: `1 in ${Math.round(v / 1e9)} billion`;
}
const times = (r: number) => (r < 1 ? r.toFixed(2) : r < 10 ? r.toFixed(1) : String(Math.round(r)));
const copperFactor = (c: number) => (1 + 0.0039 * (c - 20)).toFixed(2);

const ROOM = { gap: '1.12 eV', free: oneIn(20), temp: '20 °C' };

// ── Step 1: three rods ─────────────────────────────────────────────────────
const RODS: [id: string, name: string, tone: Tone, fill: number][] = [
	['cu', 'copper', 'unknown', 0.6],
	['si', 'pure silicon', 'blue', 0.5],
	['gl', 'glass', 'teal', 0.2]
];

function rods(): Entities {
	const out: Entities = {};
	RODS.forEach(([id, name, tone, fill], i) => {
		const y = 105 + i * 90;
		out[`rod${id}`] = rect(40, y, 220, 30, { tone, fill });
		out[`rod${id}L`] = text(150, y - 14, name, { size: 16 });
	});
	return out;
}

// ── Step 2: levels split into bands ────────────────────────────────────────
const LX0 = 120;
const LX1 = 340;
const UP = 130;
const LO = 260;
const W = 45;
const MAXN = 8;

function energyAxis(x: number, y0: number, y1: number): Entities {
	return {
		axis: segment(x, y0, x, y1, { width: 2.5, arrow: 'end' }),
		axisL: text(x, y1 - 16, 'energy', { size: 15 })
	};
}

function levels(n: number) {
	const out: Entities = { ...energyAxis(70, 360, 52) };
	for (let j = 0; j < MAXN; j++) {
		const on = j < n;
		const dy = on ? W * Math.cos(((j + 1) * Math.PI) / (n + 1)) : 0;
		const a = on ? 1 : 0;
		out[`up${j}`] = segment(LX0, UP + dy, LX1, UP + dy, { tone: 'muted', width: 2, alpha: a });
		out[`lo${j}`] = segment(LX0, LO + dy, LX1, LO + dy, { tone: 'accent', width: 2.5, alpha: a });
		out[`el${j}`] = counter(230, LO + dy, { r: 4, tone: 'ink', alpha: a });
		const ax = on ? 230 + (j - (n - 1) / 2) * 40 : 230;
		out[`at${j}`] = counter(ax, 395, { r: 14, tone: 'blue', text: 'Si', alpha: a });
	}
	out.upL = text(355, UP, 'empty', { size: 15, anchor: 'start', tone: 'muted' });
	out.loL = text(355, LO, 'full', { size: 15, anchor: 'start', tone: 'accent' });
	out.work = panel(420, 60, 355, [`atoms side by side: ${n}`, `lines in each group: ${n}`], {
		size: 17
	});
	out.n1 = text(598, 200, 'A 1 g chip has $2 \\times 10^{22}$ atoms:', { size: 16 });
	out.n2 = text(598, 230, 'its lines merge into bands.', { size: 16, tone: 'accent' });
	return { scene: { entities: out }, metrics: { gap: '?', free: '?', temp: '20 °C' } };
}

// ── Step 3: bands of copper, silicon and diamond ───────────────────────────
type Solid = 'cu' | 'si' | 'di';
const PX_PER_EV = 30;
const VB_TOP = 300;
const SOLIDS: Record<
	Solid,
	{ gapEv: number; title: string; lines: string[]; gap: string; free: string }
> = {
	cu: {
		gapEv: 0,
		title: 'Copper: conductor',
		lines: ['gap: none', 'empty levels right', 'next to the full ones', '1 free electron per atom'],
		gap: 'none',
		free: '1 per atom'
	},
	si: {
		gapEv: EG,
		title: 'Silicon: semiconductor',
		lines: ['gap: 1.12 eV', '1 free electron per', '9 trillion atoms'],
		gap: '1.12 eV',
		free: oneIn(20)
	},
	di: {
		gapEv: 5.5,
		title: 'Diamond: insulator',
		lines: ['gap: 5.5 eV', 'practically no', 'free electrons'],
		gap: '5.5 eV',
		free: 'almost none'
	}
};

function bands(s: Solid) {
	const d = SOLIDS[s];
	const gapPx = d.gapEv * PX_PER_EV;
	const cbTop = VB_TOP - gapPx - 70;
	const out: Entities = {
		...energyAxis(80, 400, 52),
		vb: rect(140, VB_TOP, 260, 70, { tone: 'accent', fill: 0.45 }),
		vbL: text(270, 392, 'full band', { size: 15, tone: 'accent' }),
		cb: rect(140, cbTop, 260, 70, { tone: 'muted', fill: 0.06 }),
		cbL: text(270, cbTop + 35, 'empty band', { size: 15, tone: 'muted' }),
		gapA: segment(420, VB_TOP - gapPx, 420, VB_TOP, {
			width: 2.5,
			arrow: 'both',
			tone: 'result',
			alpha: gapPx > 0 ? 1 : 0
		}),
		gapL: text(432, VB_TOP - gapPx / 2, gapPx > 0 ? `${d.gap}` : 'no gap', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		work: panel(520, 110, 255, d.lines, { title: d.title, size: 16 })
	};
	for (let i = 0; i < 11; i++) out[`ve${i}`] = counter(155 + 23 * i, 335, { r: 5, tone: 'ink' });
	return { scene: { entities: out }, metrics: { gap: d.gap, free: d.free, temp: '20 °C' } };
}

// ── Step 4: electrons and holes in two rows of seats ───────────────────────
const SEAT = (i: number) => 165 + 70 * i;
const TOP_Y = 140;
const BOT_Y = 280;
const JUMPED = 3;

function seats(t: number) {
	const out: Entities = {
		topL: text(140, 100, 'empty band', { size: 16, tone: 'muted', anchor: 'start' }),
		botL: text(140, 240, 'full band', { size: 16, tone: 'accent', anchor: 'start' }),
		minus: text(80, 210, '−', { size: 40 }),
		plus: text(752, 210, '+', { size: 40 })
	};
	for (let i = 0; i < 8; i++) {
		out[`ts${i}`] = rect(SEAT(i) - 25, TOP_Y - 20, 50, 40, { tone: 'muted', fill: 0.05 });
		out[`bs${i}`] = rect(SEAT(i) - 25, BOT_Y - 20, 50, 40, { tone: 'accent', fill: 0.15 });
	}
	const hole = JUMPED - t;
	for (let j = 0; j < 8; j++) {
		if (j === JUMPED) out[`e${j}`] = counter(SEAT(JUMPED + t), TOP_Y, { r: 11, tone: 'accent' });
		else {
			// Electrons between the hole and the jumped seat have each moved one seat right.
			const moved = j >= hole && j < JUMPED;
			out[`e${j}`] = counter(SEAT(moved ? j + 1 : j), BOT_Y, { r: 11, tone: 'ink' });
		}
	}
	out.hole = circle(SEAT(hole), BOT_Y, 13, { tone: 'result', dashed: true });
	out.holeL = text(SEAT(hole), BOT_Y + 42, 'hole', { size: 15, tone: 'result' });
	out.eL = text(SEAT(JUMPED + t), TOP_Y - 38, 'free electron', { size: 15, tone: 'accent' });
	out.d1 = text(435, 375, 'electron drifts towards + →', { size: 17, tone: 'accent' });
	out.d2 = text(435, 405, '← hole drifts towards −', { size: 17, tone: 'result' });
	return { scene: { entities: out }, metrics: ROOM };
}

// ── Step 5: the jiggle energy against the gaps ─────────────────────────────
const BASE = 380;
const PX5 = 50;
function gapBars(): Entities {
	const bar = (
		id: string,
		x: number,
		ev: number,
		tone: Tone,
		value: string,
		l1: string,
		l2: string
	) => {
		const h = Math.max(3, ev * PX5);
		return {
			[id]: rect(x, BASE - h, 80, h, { tone, fill: 0.5 }),
			[`${id}V`]: text(x + 40, BASE - h - 18, value, { size: 16, tone }),
			[`${id}L1`]: text(x + 40, 400, l1, { size: 14 }),
			[`${id}L2`]: text(x + 40, 420, l2, { size: 14 })
		};
	};
	return {
		base: segment(70, BASE, 510, BASE, { width: 2 }),
		...bar('bj', 90, 0.0253, 'result', '0.025 eV', 'typical jiggle', 'at 20 °C'),
		...bar('bs', 250, EG, 'blue', '1.12 eV', 'silicon', 'gap'),
		...bar('bd', 410, 5.5, 'teal', '5.5 eV', 'diamond', 'gap'),
		work: panel(
			530,
			100,
			245,
			[
				'jiggle ≈ 0.025 eV',
				'silicon gap = 44 jiggles',
				'diamond gap = 218 jiggles',
				'silicon: 1 in 9 trillion',
				'diamond: practically none'
			],
			{ title: 'At 20 °C', size: 16, highlight: 3 }
		)
	};
}

// ── Step 6: heat copper and silicon ────────────────────────────────────────
function flames(id: string, yTop: number): Entities {
	const out: Entities = {};
	[100, 180, 260].forEach((x, i) => {
		out[`${id}${i}`] = polygon([x - 10, yTop + 24, x + 10, yTop + 24, x, yTop], {
			tone: 'error',
			fill: 0.6
		});
	});
	return out;
}

function heatScene(revealed: boolean): Entities {
	return {
		head: text(180, 70, '20 °C → 100 °C', { size: 22 }),
		rodcu: rect(60, 140, 240, 34, { tone: 'unknown', fill: 0.6 }),
		rodcuL: text(180, 125, 'copper', { size: 16 }),
		...flames('fc', 182),
		rodsi: rect(60, 250, 240, 34, { tone: 'blue', fill: 0.5 }),
		rodsiL: text(180, 235, 'pure silicon', { size: 16 }),
		...flames('fs', 292),
		c0: card(620, 157, 'Copper: ?', {
			w: 300,
			h: 60,
			size: 17,
			tone: 'unknown',
			back: 'Copper: resistance up 31%',
			backTone: 'error',
			flip: revealed ? 1 : 0
		}),
		c1: card(620, 267, 'Silicon: ?', {
			w: 300,
			h: 60,
			size: 17,
			tone: 'unknown',
			back: 'Silicon: free electrons × 170',
			backTone: 'result',
			flip: revealed ? 1 : 0
		})
	};
}

// ── Step 7: free electrons against temperature ─────────────────────────────
const FT: Frame = { x: 90, y: 50, w: 370, h: 320, xmin: 0, xmax: 120, ymin: 0, ymax: 500 };
const CURVE = sample(FT, ratio, 120);

function warmer(c: number) {
	return {
		scene: {
			entities: {
				graph: axes(FT, {
					xstep: 20,
					ystep: 100,
					xlabel: 'temperature (°C)',
					ylabel: 'free electrons (× 20 °C)'
				}),
				curve: plot(FT, CURVE, { tone: 'blue' }),
				now: point(FT, c, ratio(c), { tone: 'result', guides: true }),
				work: panel(
					500,
					60,
					275,
					[
						`silicon: free electrons × ${times(ratio(c))}`,
						`copper: resistance × ${copperFactor(c)}`
					],
					{ title: `At ${c} °C`, size: 16 }
				),
				n1: text(637, 210, 'Copper gets a little worse;', { size: 16, tone: 'muted' }),
				n2: text(637, 236, 'silicon gets far better.', { size: 16, tone: 'blue' })
			}
		},
		metrics: { gap: '1.12 eV', free: oneIn(c), temp: `${c} °C` }
	};
}

// ── Step 8: the three band pictures, small ─────────────────────────────────
function miniBands(): Entities {
	const out: Entities = {};
	const list: [Solid, string, string][] = [
		['cu', 'copper', 'conductor'],
		['si', 'silicon', 'semiconductor'],
		['di', 'diamond', 'insulator']
	];
	list.forEach(([s, name, kind], i) => {
		const x = 40 + i * 115;
		const gapPx = SOLIDS[s].gapEv * PX_PER_EV;
		out[`mv${s}`] = rect(x, 260, 90, 40, { tone: 'accent', fill: 0.45 });
		out[`mc${s}`] = rect(x, 260 - gapPx - 40, 90, 40, { tone: 'muted', fill: 0.06 });
		out[`mn${s}`] = text(x + 45, 325, name, { size: 16 });
		out[`mk${s}`] = text(x + 45, 348, kind, { size: 14, tone: 'muted' });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'semiconductors',
	title: 'Conductors, insulators and semiconductors',
	summary:
		'Copper conducts, glass doesn’t, and silicon sits in between and conducts better when warm. Energy bands explain all three.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['resistivity-and-drift', 'energy-levels-and-lasers'],
	metrics: [
		{ key: 'gap', label: 'Energy gap' },
		{ key: 'free', label: 'Free electrons' },
		{ key: 'temp', label: 'Temperature' }
	],
	goals: [
		{ text: 'See how the energy levels of many atoms spread into bands in a solid', step: 2 },
		{ text: 'Tell conductors, semiconductors and insulators apart by their energy gap', step: 3 },
		{ text: 'Explain current in a semiconductor with electrons and holes', step: 4 },
		{ text: 'Explain why warming a semiconductor makes it conduct better', step: 7 }
	],
	steps: [
		{
			short: 'Three rods',
			chapter: 'problem',
			title: 'Same size, wildly different',
			body: [
				'Take three rods, each 1 cm long and 1 mm² across: copper, pure silicon and glass. Their resistances, from $R = \\rho L/A$, are in the table.',
				'Silicon resists about $10^{11}$ times more than copper, and glass about 400 million times more than silicon. Materials with resistance in between, like silicon, are called <b>semiconductors</b>. <b>What makes them so different?</b>'
			],
			callout: {
				kind: 'concept',
				text: '$\\rho$ (rho) is the resistivity: how strongly a material resists, whatever its size. Copper’s is $1.7 \\times 10^{-8}\\ \\Omega$ m, pure silicon’s $2.3 \\times 10^{3}\\ \\Omega$ m.'
			},
			changes: ['+ three rods', '+ table of resistances', '+ the question'],
			metrics: { gap: '?', free: '?', temp: '20 °C' },
			scene: {
				entities: {
					...rods(),
					tbl: table(
						330,
						80,
						[
							['Rod: 1 cm, 1 mm²', 'Resistance'],
							['copper', '$1.7 \\times 10^{-4}\\ \\Omega$'],
							['pure silicon', '$2.3 \\times 10^{7}\\ \\Omega$'],
							['glass', 'about $10^{16}\\ \\Omega$']
						],
						{ colW: [200, 200], rowH: 52, header: true, size: 17 }
					),
					q1: text(400, 360, 'Why such huge differences?', { size: 22, tone: 'unknown' }),
					q2: text(400, 395, 'And why is silicon in every phone?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Levels become bands',
			chapter: 'explore',
			title: 'Many atoms, many levels',
			body: [
				'You know that an electron in an atom can only have certain energies, its <b>energy levels</b>. Here each silicon atom has a full level (its electrons are there) and an empty level above it.',
				'Drag the slider to put more atoms side by side. When atoms are close, each level <b>splits</b>: $N$ atoms give $N$ lines, packed into the same range. In a real crystal there are so many lines that they merge into a smooth <b>band</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Two electrons can’t share exactly the same state, so when atoms meet, their levels have to shift apart.'
			},
			changes: ['− rods and table', '+ energy levels for N atoms', '+ atoms slider'],
			metrics: levels(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Atoms side by side', min: 1, max: MAXN, step: 1, value: 1 }]
			},
			scene: levels(1).scene,
			live: (v) => levels(Math.round(Number(v.n)))
		},
		{
			short: 'Three kinds of solid',
			chapter: 'explore',
			title: 'It’s all about the gap',
			body: [
				'In a solid, the electrons that hold the atoms together fill a <b>full band</b>. Above it is an <b>empty band</b>. To carry current, an electron needs empty levels to move into, so electrons in a completely full band can’t carry any.',
				'Switch between the three. In a metal the empty levels sit right next to the full ones. In an insulator there is a wide <b>energy gap</b>. A semiconductor has a <b>small gap</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'An electronvolt (eV) is the energy an electron gains crossing 1 volt: $1\\ \\text{eV} = 1.6 \\times 10^{-19}$ J.'
			},
			changes: [
				'− atoms',
				'+ full and empty bands',
				'+ conductor / semiconductor / insulator switch'
			],
			metrics: bands('si').metrics,
			interact: {
				kind: 'toggle',
				key: 'solid',
				label: 'Material',
				value: 'si',
				options: [
					{ value: 'cu', label: 'Copper' },
					{ value: 'si', label: 'Silicon' },
					{ value: 'di', label: 'Diamond' }
				]
			},
			scene: bands('si').scene,
			live: (v) => {
				const k = String(v.solid);
				return bands(k === 'cu' || k === 'di' ? k : 'si');
			}
		},
		{
			short: 'Electrons and holes',
			chapter: 'insight',
			title: 'Two ways to carry current',
			body: [
				'Now and then an electron in silicon gets enough energy to jump the gap. It is free to move through the empty band. It also leaves a gap in the full band, called a <b>hole</b>.',
				'Connect a battery and drag the slider. The free electron drifts towards +. In the full band, a neighbour slides into the hole, then the next one does, so the <b>hole drifts the other way</b>, as if it were a positive charge. A semiconductor carries current both ways at once.'
			],
			callout: {
				kind: 'warn',
				text: 'A hole is not a particle. It is a missing electron, like the gap in a full row of parked cars. The cars move one way; the gap moves the other.'
			},
			changes: [
				'− band picture',
				'+ two rows of seats: one electron jumped up, leaving a hole',
				'+ time slider'
			],
			metrics: ROOM,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (ticks)', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: seats(0).scene,
			live: (v) => seats(Math.max(0, Math.min(3, Math.round(Number(v.t)))))
		},
		{
			short: 'Why the gap matters',
			chapter: 'derive',
			title: 'A small gap, a few jumps',
			body: [
				'Heat makes the atoms jiggle, and the jiggling hands out energy to the electrons. At 20 °C a typical share is about <b>0.025 eV</b>. To jump silicon’s gap, an electron needs 44 times that, all at once.',
				'That is rare, like a long lucky run of dice throws, and every extra step needed makes it far rarer. In silicon, about <b>1 atom in 9 trillion</b> loses an electron this way: few, but enough to carry a small current. Diamond’s gap is 218 times the typical share, and practically no electrons ever cross it.'
			],
			callout: {
				kind: 'insight',
				text: 'Copper doesn’t need any jumps: its electrons already have empty levels right next to them. That is why it conducts so well.'
			},
			changes: ['− seats', '+ bars comparing the jiggle energy with the gaps', '+ working panel'],
			metrics: ROOM,
			scene: { entities: gapBars() }
		},
		{
			short: 'Heat them up',
			chapter: 'predict',
			title: 'What happens when they get hot?',
			body: ['Warm both rods from 20 °C to 100 °C. What happens to how well each one conducts?'],
			revealBody: [
				'<b>Copper conducts worse</b>: its atoms jiggle more and get in the electrons’ way, so its resistance goes up by 31%.',
				'<b>Silicon conducts better</b>: the stronger jiggling lets far more electrons jump the gap. Its free electrons multiply about 170 times.'
			],
			changes: [
				'− bars',
				'+ copper and silicon rods, heated',
				'~ (after you answer) the cards turn over'
			],
			metrics: { gap: '1.12 eV', free: '?', temp: '100 °C' },
			predict: {
				question: 'Warmed from 20 °C to 100 °C…',
				choices: [
					{
						text: 'both conduct worse: heat always increases resistance',
						hint: 'That’s true for metals. But in silicon, heat is what frees the electrons in the first place.'
					},
					{
						text: 'both conduct better',
						hint: 'In copper every atom already gives a free electron. Heat can’t add more, but it makes the atoms jiggle in their way.'
					},
					{ text: 'copper conducts worse, silicon conducts better', correct: true },
					{
						text: 'copper conducts better, silicon conducts worse',
						hint: 'Think about which one needs heat to free its electrons.'
					}
				]
			},
			scene: { entities: heatScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: heatScene(true) },
							metrics: { gap: '1.12 eV', free: oneIn(100), temp: '100 °C' }
						}
					: {}
		},
		{
			short: 'Warmer silicon',
			chapter: 'explore',
			title: 'Turn up the temperature',
			body: [
				'Drag the temperature. Warming silicon from 20 °C to 30 °C already more than <b>doubles</b> its free electrons, and the curve gets steeper and steeper.',
				'Copper changes only gently, and the other way. This is why a semiconductor’s resistance can be used to measure temperature, and why chips need cooling: a hot chip lets current through where it shouldn’t.'
			],
			callout: {
				kind: 'warn',
				text: 'Heat makes a metal conduct worse but a semiconductor conduct better. A rule learned for metal wires is not a rule for every material.'
			},
			changes: [
				'− rods and cards',
				'+ graph of free electrons against temperature',
				'+ temperature slider'
			],
			metrics: warmer(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'temp', label: 'Temperature (°C)', min: 0, max: 120, step: 10, value: 20 }
				]
			},
			scene: warmer(20).scene,
			live: (v) => warmer(Number(v.temp))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a solid, atoms’ energy levels spread into <b>bands</b>: a full band and an empty band above it.</li><li><b>Conductor</b> (copper): empty levels right next to the full ones. <b>Insulator</b> (diamond): a wide gap, 5.5 eV. <b>Semiconductor</b> (silicon): a small gap, 1.12 eV.</li><li>An electron that jumps the gap leaves a <b>hole</b>; electrons and holes both carry current.</li><li>Warming a semiconductor frees many more electrons, so it conducts <b>better</b>; a metal conducts worse.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: add a pinch of another element to silicon and you can choose how many electrons or holes it has. That is doping.'
			},
			changes: ['− graph', '+ the three band pictures', '+ recap card'],
			metrics: ROOM,
			scene: {
				entities: {
					...miniBands(),
					rules: panel(
						390,
						50,
						385,
						[
							'Levels of many atoms → bands',
							'Conductor: no gap (copper)',
							'Semiconductor: small gap (1.12 eV)',
							'Insulator: wide gap (diamond, 5.5 eV)',
							'A jump makes a free electron + a hole',
							'Hotter: metal worse, semiconductor better'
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
			question: 'Diamond is an insulator because…',
			choices: [
				{ text: 'it has no electrons' },
				{ text: 'the gap between its full and empty bands is wide, about 5.5 eV', correct: true },
				{ text: 'its empty band touches its full band' },
				{ text: 'its electrons are all holes' }
			],
			explain:
				'Almost no electron can jump a 5.5 eV gap at room temperature, so there is nothing free to carry current.'
		},
		{
			kind: 'choice',
			question: 'When an electron in silicon jumps the gap, it leaves a hole behind. The hole…',
			choices: [
				{ text: 'carries no current' },
				{ text: 'also carries current, like a positive charge', correct: true },
				{ text: 'stops the electron from moving' },
				{ text: 'turns the silicon into an insulator' }
			],
			explain:
				'Neighbouring electrons can move into the hole, so the hole moves the other way and carries current too.'
		},
		{
			kind: 'choice',
			question: 'A copper wire and a silicon rod are both cooled down. Which statement is true?',
			choices: [
				{ text: 'Both conduct better' },
				{ text: 'Both conduct worse' },
				{ text: 'Copper conducts better; silicon conducts worse', correct: true },
				{ text: 'Copper conducts worse; silicon conducts better' }
			],
			explain:
				'Colder copper atoms jiggle less and get in the way less; colder silicon frees far fewer electrons across the gap.'
		}
	]
};

export default lesson;
