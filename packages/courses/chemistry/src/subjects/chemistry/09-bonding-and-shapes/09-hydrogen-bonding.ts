import type { Entity } from '@dfs/engine';
import { glass, molecule } from '@dfs/kit-chem-2d';
import { chart, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-bonding-and-shapes/09-hydrogen-bonding.md
 * Hydrogen bonds are dashed `segment`s between molecules drawn as `molecule`
 * letters built in scene coordinates. Ice is a flat honeycomb of O `counter`s
 * (a slice of the 3D pattern); liquid water is the same number of counters
 * packed closer at random (fixed seed). The lake is `rect`s.
 *
 * Boiling points (data book, whole degrees; CH₄ as in "What is chemistry?"):
 * group 14 CH₄ −162, SiH₄ −112, GeH₄ −88, SnH₄ −52; group 15 NH₃ −33, PH₃ −88,
 * AsH₃ −62, SbH₃ −17; group 16 H₂O 100, H₂S −60, H₂Se −41, H₂Te −2; group 17
 * HF 20, HCl −85, HBr −67, HI −35 °C.
 * Electronegativity (as in "Polar bonds"): H 2.1, C 2.5, N 3.0, O 3.5, F 4.0, Cl 3.0;
 * differences C–H 0.4, N–H 0.9, O–H 1.4, F–H 1.9.
 * O–H bond 96 pm, 460 kJ/mol (as in "Bond enthalpy"); hydrogen bond in water
 * about 180 pm, about 20 kJ/mol: 460 / 20 = 23, "more than 20 times weaker".
 * Density: ice 0.92 g/cm³ (0.917), water 1.00 g/cm³; 1 / 0.917 = 1.09, so
 * water grows by about 9 % when it freezes. Water is densest at 4 °C.
 */

type Entities = Record<string, Entity>;
const deg = (t: number) => `${t < 0 ? '−' : ''}${Math.abs(t)} °C`;

// ── Step 1: ice and wax ────────────────────────────────────────────────────
function floatScene(): Entities {
	return {
		bk1: glass('beaker', 170, 370, { fill: 0.6, liquid: 'blue', label: 'water' }),
		ice: rect(146, 270, 48, 38, { tone: 'blue', fill: 0.12 }),
		iceL: text(170, 205, 'ice floats', { size: 17, tone: 'result' }),
		bk2: glass('beaker', 380, 370, { fill: 0.6, liquid: '#d9a520', label: 'melted wax' }),
		wax: rect(358, 326, 44, 34, { tone: 'accent', fill: 0.6 }),
		waxL: text(380, 205, 'solid wax sinks', { size: 17, tone: 'error' }),
		info: panel(
			500,
			110,
			275,
			['ice: 0.92 g/cm³', 'water: 1.00 g/cm³', 'most solids sink', 'why is ice lighter?'],
			{ title: 'Densities', size: 17, highlight: 3 }
		)
	};
}

// ── Step 2: hydride boiling points ─────────────────────────────────────────
const GROUPS: Record<string, { f: string[]; bp: number[]; dx: string; lines: string[] }> = {
	g14: {
		f: ['$\\ce{CH4}$', '$\\ce{SiH4}$', '$\\ce{GeH4}$', '$\\ce{SnH4}$'],
		bp: [-162, -112, -88, -52],
		dx: '0.4',
		lines: ['$\\ce{CH4}$: −162 °C', 'smallest: lowest', 'follows the trend']
	},
	g15: {
		f: ['$\\ce{NH3}$', '$\\ce{PH3}$', '$\\ce{AsH3}$', '$\\ce{SbH3}$'],
		bp: [-33, -88, -62, -17],
		dx: '0.9',
		lines: ['$\\ce{NH3}$: −33 °C', 'expected: the lowest', 'first one: far too high']
	},
	g16: {
		f: ['$\\ce{H2O}$', '$\\ce{H2S}$', '$\\ce{H2Se}$', '$\\ce{H2Te}$'],
		bp: [100, -60, -41, -2],
		dx: '1.4',
		lines: ['$\\ce{H2O}$: 100 °C', 'expected: below −60 °C', 'first one: far too high']
	},
	g17: {
		f: ['$\\ce{HF}$', '$\\ce{HCl}$', '$\\ce{HBr}$', '$\\ce{HI}$'],
		bp: [20, -85, -67, -35],
		dx: '1.9',
		lines: ['$\\ce{HF}$: 20 °C', 'expected: below −85 °C', 'first one: far too high']
	}
};

function groupScene(k: string) {
	const g = GROUPS[k] ?? GROUPS.g16!;
	return {
		scene: {
			entities: {
				bars: chart(70, 90, 380, 260, g.f, [g.bp], {
					min: -200,
					max: 150,
					ticks: 50,
					marks: g.bp.map((b) => (b < 0 ? `−${-b}` : `${b}`)),
					yLabel: 'boiling point, °C',
					catTones: [k === 'g14' ? 'accent' : 'error', 'accent', 'accent', 'accent']
				}),
				info: panel(500, 110, 275, g.lines, { title: 'Down the group', size: 17, highlight: 2 })
			}
		},
		metrics: { bp: deg(g.bp[0]!), hb: '?', dx: g.dx, rho: '–' }
	};
}

// ── Step 3: four molecules ─────────────────────────────────────────────────
function fourScene(revealed: boolean): Entities {
	const tone = (on: boolean) => (revealed && on ? 'accent' : '');
	return {
		ch4: molecule(110, 190, 'methane', { mode: 'letters', spread: 0.9 }),
		nh3: molecule(
			300,
			190,
			{
				els: ['N', 'H', 'H', 'H'],
				xy: [0, -15, -45, 25, 0, 45, 45, 25],
				bonds: [0, 1, 1, 0, 2, 1, 0, 3, 1]
			},
			{ mode: 'letters', lonePairs: [0, 90], atomTones: [tone(true), '', '', ''] }
		),
		h2o: molecule(490, 190, 'water', { mode: 'letters', atomTones: [tone(true), '', ''] }),
		hf: molecule(
			680,
			190,
			{ els: ['F', 'H'], xy: [-20, 0, 30, 0], bonds: [0, 1, 1] },
			{ mode: 'letters', lonePairs: [0, 90, 0, 180, 0, 270], atomTones: [tone(true), ''] }
		),
		l1: text(110, 290, 'C–H: 0.4', { size: 16 }),
		l2: text(300, 290, 'N–H: 0.9', { size: 16 }),
		l3: text(490, 290, 'O–H: 1.4', { size: 16 }),
		l4: text(680, 290, 'F–H: 1.9', { size: 16 }),
		lT: text(400, 330, 'electronegativity difference', { size: 15, tone: 'muted' }),
		v: text(
			400,
			385,
			revealed
				? 'H on small, very electronegative N, O or F, with lone pairs'
				: 'What do the last three share?',
			{ size: 18, tone: revealed ? 'result' : 'unknown' }
		)
	};
}

// ── Step 4 and recap: the hydrogen bond ────────────────────────────────────
const P = (x: number, y: number, a: number, r: number): [number, number] => [
	x + r * Math.cos((a * Math.PI) / 180),
	y - r * Math.sin((a * Math.PI) / 180)
];

function twoWaters(): Entities {
	const [ax, ay] = [115, 225];
	const [bx, by] = [315, 225];
	const ha = P(ax, ay, 0, 62);
	const hb = P(ax, ay, 255.5, 62);
	const h1 = P(bx, by, 52.25, 62);
	const h2 = P(bx, by, -52.25, 62);
	return {
		wa: molecule(
			0,
			0,
			{ els: ['O', 'H', 'H'], xy: [ax, ay, ...ha, ...hb], bonds: [0, 1, 1, 0, 2, 1] },
			{
				mode: 'letters',
				lonePairs: [0, 100, 0, 160],
				charges: ['δ−', 'δ+', ''],
				chargeAngles: [125, 90, 0]
			}
		),
		wb: molecule(
			0,
			0,
			{ els: ['O', 'H', 'H'], xy: [bx, by, ...h1, ...h2], bonds: [0, 1, 1, 0, 2, 1] },
			{
				mode: 'letters',
				lonePairs: [0, 150, 0, 210],
				charges: ['δ−', '', ''],
				chargeAngles: [90, 0, 0]
			}
		),
		hbond: segment(ha[0] + 13, ay, bx - 22, by, { tone: 'accent', width: 3, dashed: true })
	};
}

function bondScene(): Entities {
	return {
		...twoWaters(),
		hbL: text(225, 330, 'dashed: a hydrogen bond', { size: 16, tone: 'accent' }),
		hbL2: text(225, 360, 'between two molecules', { size: 16, tone: 'accent' }),
		info: panel(
			420,
			100,
			355,
			[
				'H on O: δ+, nearly a bare proton',
				'it gets close to a lone pair',
				'O–H bond: 96 pm, 460 kJ/mol',
				'H···O: about 180 pm',
				'hydrogen bond: about 20 kJ/mol'
			],
			{ title: 'A hydrogen bond', size: 16, highlight: 4 }
		)
	};
}

// ── Step 5: how many per molecule ──────────────────────────────────────────
interface Kind {
	x: string;
	/** Angles (degrees) of the H atoms and of the lone pairs round the central atom. */
	h: number[];
	lp: number[];
	/** Which H atoms and which lone pairs make a hydrogen bond. */
	useH: number[];
	useLp: number[];
	/** Angles of a partner's other H atoms, relative to the line pointing away. */
	partnerH: number[];
	lines: string[];
	label: string;
	bp: number;
	dx: string;
}
const KINDS: Record<string, Kind> = {
	h2o: {
		x: 'O',
		h: [217.75, 322.25],
		lp: [60, 120],
		useH: [0, 1],
		useLp: [0, 1],
		partnerH: [52, -52],
		lines: [
			'H atoms to give: 2',
			'lone pairs to take: 2',
			'hydrogen bonds: 4 each',
			'boils at 100 °C'
		],
		label: '$\\ce{H2O}$: every H and lone pair used',
		bp: 100,
		dx: '1.4'
	},
	hf: {
		x: 'F',
		h: [0],
		lp: [90, 180, 270],
		useH: [0],
		useLp: [1],
		partnerH: [0],
		lines: ['H atoms to give: 1', 'lone pairs to take: 3', 'only 1 H: 2 each', 'boils at 20 °C'],
		label: '$\\ce{HF}$: 2 lone pairs left over',
		bp: 20,
		dx: '1.9'
	},
	nh3: {
		x: 'N',
		h: [210, 270, 330],
		lp: [90],
		useH: [1],
		useLp: [0],
		partnerH: [65, 0, -65],
		lines: [
			'H atoms to give: 3',
			'lone pairs to take: 1',
			'only 1 lone pair: 2 each',
			'boils at −33 °C'
		],
		label: '$\\ce{NH3}$: 2 H atoms left over',
		bp: -33,
		dx: '0.9'
	}
};

function countScene(k: string) {
	const c = KINDS[k] ?? KINDS.h2o!;
	const [cx, cy] = [230, 222];
	const B = 40;
	const out: Entities = {
		cen: molecule(
			0,
			0,
			{
				els: [c.x, ...c.h.map(() => 'H')],
				xy: [cx, cy, ...c.h.flatMap((a) => P(cx, cy, a, B))],
				bonds: c.h.flatMap((_, i) => [0, i + 1, 1])
			},
			{
				mode: 'letters',
				lonePairs: c.lp.flatMap((a) => [0, a]),
				atomTones: ['accent', ...c.h.map(() => '')]
			}
		)
	};
	// Up to four partners, ids q0…q3 and their dashed bonds d0…d3.
	const sites: { a: number; give: boolean }[] = [
		...c.useH.map((i) => ({ a: c.h[i]!, give: true })),
		...c.useLp.map((i) => ({ a: c.lp[i]!, give: false }))
	];
	for (let s = 0; s < 4; s++) {
		const site = sites[s];
		if (!site) {
			out[`q${s}`] = molecule(
				cx,
				cy,
				{ els: [c.x], xy: [0, 0], bonds: [] },
				{ mode: 'letters', atomAlpha: [0] }
			);
			out[`d${s}`] = segment(cx, cy, cx + 1, cy, { alpha: 0 });
			continue;
		}
		const a = site.a;
		if (site.give) {
			// Our H gives: partner's X sits beyond our H; its H atoms point away.
			const [xx, xy] = P(cx, cy, a, B + 58);
			const hs = c.partnerH.map((d) => P(xx, xy, a + d, B));
			out[`q${s}`] = molecule(
				0,
				0,
				{
					els: [c.x, ...hs.map(() => 'H')],
					xy: [xx, xy, ...hs.flat()],
					bonds: hs.flatMap((_, i) => [0, i + 1, 1])
				},
				{ mode: 'letters' }
			);
			const [s1, s2] = [P(cx, cy, a, B + 12), P(cx, cy, a, B + 46)];
			out[`d${s}`] = segment(s1[0], s1[1], s2[0], s2[1], {
				tone: 'accent',
				width: 3,
				dashed: true
			});
		} else {
			// Our lone pair takes: partner's H points at us, its X further out.
			const [px, py] = P(cx, cy, a, 58);
			const [xx, xy] = P(cx, cy, a, 58 + B);
			const others =
				c.partnerH.length > 1
					? c.partnerH.slice(0, -1).map((d) => P(xx, xy, a + (d > 0 ? 75 : -75), B))
					: [];
			const hs = [[px, py], ...others];
			out[`q${s}`] = molecule(
				0,
				0,
				{
					els: [c.x, ...hs.map(() => 'H')],
					xy: [xx, xy, ...hs.flat()],
					bonds: hs.flatMap((_, i) => [0, i + 1, 1])
				},
				{ mode: 'letters' }
			);
			const [s1, s2] = [P(cx, cy, a, 16), P(cx, cy, a, 46)];
			out[`d${s}`] = segment(s1[0], s1[1], s2[0], s2[1], {
				tone: 'accent',
				width: 3,
				dashed: true
			});
		}
	}
	out.cL = text(230, 410, c.label, { size: 16, tone: 'result' });
	out.info = panel(470, 110, 305, c.lines, {
		title: 'Hydrogen bonds per molecule',
		size: 17,
		highlight: 2
	});
	return {
		scene: { entities: out },
		metrics: { bp: deg(c.bp), hb: sites.length, dx: c.dx, rho: '–' }
	};
}

// ── Step 6: ice and water ──────────────────────────────────────────────────
const S3 = Math.sqrt(3);
function honeycomb(): { pts: [number, number][]; edges: [number, number][] } {
	const s = 30;
	const pts: [number, number][] = [];
	const key = (x: number, y: number) => `${Math.round(x)},${Math.round(y)}`;
	const index = new Map<string, number>();
	const edges: [number, number][] = [];
	const add = (x: number, y: number) => {
		const k = key(x, y);
		if (!index.has(k)) {
			index.set(k, pts.length);
			pts.push([x, y]);
		}
		return index.get(k)!;
	};
	const seen = new Set<string>();
	for (let j = 0; j < 3; j++)
		for (let i = 0; i < 3; i++) {
			const hx = 90 + i * s * S3 + (j % 2) * ((s * S3) / 2);
			const hy = 150 + j * 1.5 * s;
			const v = Array.from({ length: 6 }, (_, k) => {
				const a = ((30 + 60 * k) * Math.PI) / 180;
				return add(hx + s * Math.cos(a), hy + s * Math.sin(a));
			});
			for (let k = 0; k < 6; k++) {
				const e: [number, number] = [
					Math.min(v[k]!, v[(k + 1) % 6]!),
					Math.max(v[k]!, v[(k + 1) % 6]!)
				];
				if (!seen.has(`${e[0]}-${e[1]}`)) {
					seen.add(`${e[0]}-${e[1]}`);
					edges.push(e);
				}
			}
		}
	return { pts, edges };
}

function liquid(n: number): [number, number][] {
	let seed = 7;
	const rnd = () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
	const out: [number, number][] = [];
	let tries = 0;
	while (out.length < n && tries < 20000) {
		tries++;
		const x = 475 + rnd() * 200;
		const y = 125 + rnd() * 160;
		if (out.every(([a, b]) => Math.hypot(a - x, b - y) > 23)) out.push([x, y]);
	}
	return out;
}

function iceScene(): Entities {
	const { pts, edges } = honeycomb();
	const out: Entities = {};
	edges.forEach(([a, b], k) => {
		out[`e${k}`] = segment(pts[a]![0], pts[a]![1], pts[b]![0], pts[b]![1], {
			tone: 'accent',
			width: 2,
			dashed: true
		});
	});
	pts.forEach(([x, y], k) => {
		out[`i${k}`] = counter(x, y, { r: 8, tone: 'teal' });
	});
	const liq = liquid(pts.length);
	liq.forEach(([x, y], k) => {
		out[`w${k}`] = counter(x, y, { r: 8, tone: 'teal' });
	});
	for (let k = 0; k + 1 < liq.length; k += 2) {
		const [a, b] = [liq[k]!, liq[k + 1]!];
		if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 45)
			out[`wl${k}`] = segment(a[0], a[1], b[0], b[1], { tone: 'accent', width: 2, dashed: true });
	}
	out.iL = text(190, 340, 'ice: open rings with gaps', { size: 16 });
	out.iD = text(190, 368, '0.92 g/cm³', { size: 17, tone: 'result' });
	out.wL = text(575, 340, 'water: some bonds break,', { size: 16 });
	out.wL2 = text(575, 365, 'molecules fill the gaps', { size: 16 });
	out.wD = text(575, 393, '1.00 g/cm³', { size: 17, tone: 'result' });
	out.note = text(190, 410, 'a flat slice of a 3D pattern', { size: 14, tone: 'muted' });
	return out;
}

// ── Step 7: a frozen lake ──────────────────────────────────────────────────
function lakeScene(): Entities {
	return {
		lake: rect(40, 160, 380, 210, { tone: 'blue', fill: 0.22 }),
		ice: rect(40, 130, 380, 30, { tone: 'blue', fill: 0.08 }),
		iceT: text(230, 108, 'ice floats on top, 0 °C', { size: 16 }),
		mid: text(230, 230, 'the ice layer keeps the cold out', { size: 16 }),
		bot: text(230, 330, 'densest water sinks: 4 °C', { size: 16, tone: 'result' }),
		fish: text(230, 395, 'fish live through the winter here', { size: 15, tone: 'muted' }),
		info: panel(
			460,
			110,
			315,
			[
				'lakes freeze from the top',
				'water is densest at 4 °C',
				'freezing: 9 % bigger',
				'so frozen pipes can burst',
				'DNA strands: H bonds'
			],
			{ title: 'Hydrogen bonds at work', size: 17, highlight: 0 }
		)
	};
}

const lesson: LessonInput = {
	id: 'hydrogen-bonding',
	title: 'Hydrogen bonds: why ice floats',
	summary:
		'Most solids sink in their own liquid, and water should boil far below zero. Hydrogen bonds explain both, and keep lakes alive in winter.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['intermolecular-forces'],
	metrics: [
		{ key: 'bp', label: 'Boils at' },
		{ key: 'hb', label: 'Hydrogen bonds per molecule' },
		{ key: 'dx', label: 'Electronegativity difference' },
		{ key: 'rho', label: 'Density' }
	],
	goals: [
		{ text: 'Spot the boiling points that break the trend: NH₃, H₂O and HF', step: 2 },
		{ text: 'Say which molecules form hydrogen bonds, and why', step: 4 },
		{ text: 'Count hydrogen bonds per molecule to compare H₂O, HF and NH₃', step: 5 },
		{ text: 'Explain why ice is less dense than water', step: 6 }
	],
	steps: [
		{
			short: 'Ice floats',
			chapter: 'problem',
			title: 'Why does ice float?',
			body: [
				'Drop an ice cube into water and it floats. Drop a lump of solid candle wax into melted wax and it sinks. Almost every solid sinks in its own liquid, because the solid’s particles pack closer.',
				'Ice is the odd one out: 0.92 g/cm³ against 1.00 g/cm³ for water. Something holds water molecules <b>further apart</b> in ice than in the liquid. What?'
			],
			callout: {
				kind: 'tip',
				text: 'The ice half is safe to try at home. Melted wax is hot enough to burn, so the wax half needs an adult, with the wax melted in a bowl over hot water.'
			},
			changes: ['+ ice floating in water', '+ solid wax sunk in melted wax', '+ densities'],
			metrics: { bp: '?', hb: '?', dx: '?', rho: 'ice 0.92 g/cm³' },
			scene: { entities: floatScene() }
		},
		{
			short: 'Off the trend',
			chapter: 'explore',
			title: 'Three boiling points that break the trend',
			body: [
				'Down a group, the hydrides get more electrons, so their London forces and boiling points should rise. Water, the smallest in group 16, should boil lowest, below −60 °C.',
				'It boils at 100 °C. Switch between groups 14 to 17. Only group 14 follows the rule all the way. $\\ce{NH3}$, $\\ce{H2O}$ and $\\ce{HF}$ boil <b>far higher</b> than their size says.'
			],
			callout: {
				kind: 'concept',
				text: 'A hydride is a compound of an element with hydrogen, such as $\\ce{H2S}$ or $\\ce{CH4}$.'
			},
			changes: ['− the beakers', '+ boiling points of four hydrides', '+ switch: group 14 to 17'],
			metrics: groupScene('g16').metrics,
			interact: {
				kind: 'toggle',
				key: 'g',
				label: 'Group',
				value: 'g16',
				options: [
					{ value: 'g14', label: '14' },
					{ value: 'g15', label: '15' },
					{ value: 'g16', label: '16' },
					{ value: 'g17', label: '17' }
				]
			},
			scene: groupScene('g16').scene,
			live: (v) => groupScene(String(v.g))
		},
		{
			short: 'What they share',
			chapter: 'predict',
			title: 'What do NH₃, H₂O and HF have in common?',
			body: [
				'Methane follows the trend. Ammonia, water and hydrogen fluoride don’t. Look at the four molecules and their electronegativity differences.',
				'What do the last three share that methane doesn’t?'
			],
			revealBody: [
				'<b>Each has hydrogen bonded to N, O or F.</b> These are small atoms that pull very hard (3.0, 3.5 and 4.0), and each also has lone pairs. Carbon (2.5) barely pulls on its hydrogens and has no lone pairs.'
			],
			callout: {
				kind: 'insight',
				text: 'N, O and F are the three most electronegative elements in period 2. Only they make the hydrogen bonds you will meet next.'
			},
			changes: ['− the chart', '+ CH₄, NH₃, H₂O and HF', '~ (after you answer) N, O and F ringed'],
			metrics: { bp: '?', hb: '?', dx: '0.4 to 1.9', rho: '–' },
			predict: {
				question: 'NH₃, H₂O and HF all…',
				choices: [
					{
						text: 'are the heaviest in their groups',
						hint: 'They are the lightest. Lighter molecules usually boil lower, so mass can’t explain it.'
					},
					{
						text: 'have H bonded to small, very electronegative N, O or F, with lone pairs',
						correct: true
					},
					{
						text: 'have double bonds',
						hint: 'Look at the drawings: every bond is a single bond.'
					},
					{
						text: 'are ionic',
						hint: 'They are molecules with shared pairs. Differences of 0.9 to 1.9 are polar covalent, not ionic.'
					}
				]
			},
			scene: { entities: fourScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: fourScene(true) } } : {})
		},
		{
			short: 'The hydrogen bond',
			chapter: 'derive',
			title: 'A bare proton meets a lone pair',
			body: [
				'Hydrogen has only one electron. When it is bonded to O, oxygen pulls the shared pair far over, so the H end is left almost bare: a <b>tiny, strongly δ+</b> proton. Being tiny, it can get very close to a lone pair on the O of the next molecule.',
				'That strong pull is a <b>hydrogen bond</b>, drawn as a dashed line. It forms between H on N, O or F and a lone pair on N, O or F. Chlorine pulls as hard as nitrogen, but it is bigger, so its lone pairs are too spread out.'
			],
			callout: {
				kind: 'warn',
				text: 'A hydrogen bond is not a covalent bond to hydrogen. It is a pull between molecules: about 20 kJ/mol, more than 20 times weaker than the O–H bond (460 kJ/mol) inside each molecule. But it is the strongest intermolecular force.'
			},
			changes: [
				'− the four molecules',
				'+ two water molecules',
				'+ the hydrogen bond between them'
			],
			metrics: { bp: '100 °C', hb: 1, dx: '1.4', rho: '–' },
			scene: { entities: bondScene() }
		},
		{
			short: 'Count the bonds',
			chapter: 'technique',
			title: 'Why water boils highest: count the bonds',
			body: [
				'Each hydrogen bond needs a δ+ H on one molecule and a lone pair on another. Water has 2 H atoms and 2 lone pairs, a perfect match: each molecule makes <b>4 hydrogen bonds</b>.',
				'Switch to HF and NH₃. HF has 3 lone pairs but only 1 H; NH₃ has 3 H but only 1 lone pair. Each runs out of partners at 2 bonds per molecule. That is why water boils at 100 °C, above HF (20 °C) even though F pulls harder.'
			],
			callout: {
				kind: 'tip',
				text: 'Strength of each bond matters, but so does the number. Water wins on number.'
			},
			changes: [
				'~ one molecule in the middle',
				'+ its hydrogen-bonded neighbours',
				'+ switch: H₂O, HF, NH₃'
			],
			metrics: countScene('h2o').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Molecule',
				value: 'h2o',
				options: [
					{ value: 'h2o', label: 'H₂O' },
					{ value: 'hf', label: 'HF' },
					{ value: 'nh3', label: 'NH₃' }
				]
			},
			scene: countScene('h2o').scene,
			live: (v) => countScene(String(v.m))
		},
		{
			short: 'Open rings in ice',
			chapter: 'derive',
			title: 'Ice is an open cage of hydrogen bonds',
			body: [
				'In ice, every water molecule makes all 4 hydrogen bonds, pointing to the corners of a tetrahedron, as its regions do. Locked at those angles, the molecules build <b>open rings of six with gaps</b> in the middle.',
				'When ice melts, some hydrogen bonds break. The cage falls in and molecules slip into the gaps, so liquid water packs <b>closer</b>: 1.00 g/cm³ against 0.92 g/cm³ for ice. Less dense, ice floats.'
			],
			callout: {
				kind: 'insight',
				text: 'The same water takes about 9 % more room as ice ($1 \\div 0.92 = 1.09$). That is why a full bottle of water cracks in the freezer.'
			},
			changes: [
				'− the molecule and its neighbours',
				'+ ice: rings with gaps',
				'+ water: packed closer'
			],
			metrics: { bp: '100 °C', hb: 4, dx: '1.4', rho: 'ice 0.92, water 1.00 g/cm³' },
			scene: { entities: iceScene() }
		},
		{
			short: 'Lakes in winter',
			chapter: 'insight',
			title: 'Floating ice keeps lakes alive',
			body: [
				'In winter a lake cools from the top. Water is densest at 4 °C, so that water sinks to the bottom. The surface freezes, and the floating ice covers the lake like a lid, slowing further cooling.',
				'Fish live through the winter in 4 °C water below. If ice sank, lakes would freeze from the bottom up. Hydrogen bonds also hold the two strands of DNA together and give water its high boiling point.'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen bonds are strong enough to shape water, ice and DNA, but weak enough to break and re-form all the time at room temperature.'
			},
			changes: ['− ice and water molecules', '+ a frozen lake', '+ where hydrogen bonds matter'],
			metrics: { bp: '100 °C', hb: 4, dx: '1.4', rho: 'densest at 4 °C' },
			scene: { entities: lakeScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>hydrogen bond</b> is a pull between a δ+ H bonded to N, O or F and a lone pair on N, O or F of another molecule.</li><li>It is the strongest intermolecular force (about 20 kJ/mol), but far weaker than a covalent bond (O–H 460 kJ/mol).</li><li>Hydrogen bonds make $\\ce{NH3}$, $\\ce{H2O}$ and $\\ce{HF}$ boil far higher than their size suggests.</li><li>Water has 2 H and 2 lone pairs, so it makes 4 hydrogen bonds per molecule and boils highest.</li><li>In ice, hydrogen bonds hold molecules in open rings, so ice (0.92 g/cm³) floats on water (1.00 g/cm³).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what happens to gases when their molecules are squeezed and heated.'
			},
			changes: ['− the lake', '+ two hydrogen-bonded water molecules', '+ recap card'],
			metrics: { bp: '100 °C', hb: 4, dx: '1.4', rho: 'ice 0.92, water 1.00 g/cm³' },
			scene: {
				entities: {
					...twoWaters(),
					hbL: text(225, 330, 'hydrogen bond: about 20 kJ/mol', { size: 16, tone: 'accent' }),
					rules: panel(
						440,
						70,
						335,
						[
							'H on N, O or F + a lone pair',
							'strongest force between molecules',
							'still far weaker than a bond',
							'water: 4 per molecule',
							'ice: open rings, so it floats'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these molecules can form hydrogen bonds with others of its own kind?',
			choices: [
				{ text: '$\\ce{CH4}$' },
				{ text: '$\\ce{CH3OH}$', correct: true },
				{ text: '$\\ce{HCl}$' }
			],
			explain:
				'Methanol has an H bonded to O and lone pairs on O; Cl is too large and C not electronegative enough.'
		},
		{
			kind: 'choice',
			question: 'Why does ice float on water?',
			choices: [
				{ text: 'Ice has air bubbles trapped in it' },
				{
					text: 'Hydrogen bonds hold the molecules in open rings, so ice is less dense',
					correct: true
				},
				{ text: 'Ice molecules are lighter than water molecules' }
			],
			explain:
				'The open structure takes more space for the same mass: 0.92 g/cm³ against 1.00 g/cm³.'
		},
		{
			kind: 'number',
			question:
				'1000 g of water (1000 cm³) freezes into ice of density 0.92 g/cm³. What volume does the ice take, to the nearest cm³?',
			answer: 1087,
			tolerance: 1,
			unit: 'cm³',
			explain:
				'The mass stays 1000 g: $V = 1000 \\div 0.92 = 1087$ cm³, about 9% more than the water.'
		}
	]
};

export default lesson;
