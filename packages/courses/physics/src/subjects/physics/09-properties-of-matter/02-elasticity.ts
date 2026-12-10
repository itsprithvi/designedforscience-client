import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/02-elasticity.md
 * No physics kit yet: a hanging wire is a segment (its width shows its
 * thickness) from a ceiling beam, with a rect weight, a dashed
 * natural-length mark and a thick result-tone bar for the stretch.
 * Scale: 75 units per metre of wire; stretches drawn 18.75 units per mm
 * (250 × the length scale). Persistent ids: wire prefixes a / b (aW, aWt…),
 * strands s1–s3, graph points p1–p4.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const E_STEEL = 2e11; // Pa
const LOAD = 100; // N
/** Extension in mm of a wire: L in m, A in mm², E in Pa. */
const extMm = (L: number, A: number, E = E_STEEL, F = LOAD) => ((F * L) / (A * 1e-6 * E)) * 1000;
const mm = (v: number) => `${Number(v.toFixed(2))} mm`;

// ---- Layout ----
const BEAM_Y = 40;
const PXM = 75; // scene units per metre of wire
const EXG = 18.75; // scene units per mm of stretch
const SX = 160; // the single wire in steps 3–9

function beam(x1 = 60, x2 = 420): Entities {
	const out: Entities = { beam: segment(x1, BEAM_Y, x2, BEAM_Y, { width: 6, tone: 'ink' }) };
	let i = 0;
	for (let x = x1 + 10; x <= x2 - 10; x += 30)
		out[`hat${i++}`] = segment(x, BEAM_Y - 4, x + 12, BEAM_Y - 16, { width: 2, tone: 'muted' });
	return out;
}

interface WireOpts {
	/** Cross-section in mm² (drawn as width). */
	area?: number;
	tone?: Tone;
	/** Hide the stretch and show "?" instead. */
	unknown?: boolean;
	/** Draw the stretch bar and its label. */
	bar?: boolean;
	/** Draw the "L = … m" bracket on the left. */
	lengthBracket?: boolean;
}

/** A wire of L metres hanging at x, stretched by `ext` mm, with a 100 N weight. */
function wire(id: string, x: number, L: number, ext: number, o: WireOpts = {}): Entities {
	const nat = BEAM_Y + PXM * L;
	const end = o.unknown ? nat : nat + EXG * ext;
	const out: Entities = {
		[`${id}W`]: segment(x, BEAM_Y, x, end, {
			width: 2.5 * (o.area ?? 1),
			tone: o.tone ?? 'blue'
		}),
		...weight(id, x, end),
		[`${id}Nat`]: segment(x - 22, nat, x + 40, nat, { width: 1.5, dashed: true, tone: 'muted' })
	};
	if (o.unknown) out[`${id}Q`] = text(x + 56, nat - 22, '?', { size: 32, tone: 'unknown' });
	else if (o.bar !== false) Object.assign(out, stretchBar(id, x, nat, end, ext));
	if (o.lengthBracket) {
		out[`${id}Len`] = segment(x - 40, BEAM_Y + 4, x - 40, nat, { width: 1.5, arrow: 'both' });
		out[`${id}LenL`] = text(x - 48, (BEAM_Y + nat) / 2, `L = ${L} m`, {
			size: 15,
			anchor: 'end'
		});
	}
	return out;
}

function weight(id: string, x: number, end: number): Entities {
	return {
		[`${id}Hook`]: segment(x, end, x, end + 6, { width: 2.5 }),
		[`${id}Wt`]: rect(x - 22, end + 6, 44, 26, { tone: 'accent', fill: 0.6 }),
		[`${id}WtL`]: text(x + 28, end + 19, '100 N', { size: 14, anchor: 'start', tone: 'accent' })
	};
}

function stretchBar(id: string, x: number, nat: number, end: number, ext: number): Entities {
	return {
		[`${id}Br`]: segment(x + 32, nat, x + 32, Math.max(end, nat + 2), {
			width: 6,
			tone: 'result'
		}),
		[`${id}BrL`]: text(x + 42, (nat + end) / 2 - 6, `e = ${mm(ext)}`, {
			size: 15,
			anchor: 'start',
			tone: 'result'
		})
	};
}

const scaleNote = (): Entities => ({
	note: text(770, 420, 'stretches drawn 250 × bigger', { size: 14, anchor: 'end', tone: 'muted' })
});

type Metrics = Record<string, string>;
const metricsOf = (ext: string, stress = '?', strain = '?', E = '?'): Metrics => ({
	ext,
	stress,
	strain,
	E
});
const WIRE_A: Metrics = metricsOf('1 mm', '100 MPa', '5 × 10⁻⁴', '200 GPa');

// ---- Steps 1–2: two wires ----
function twoWires(revealed: boolean): Entities {
	return {
		...beam(),
		...wire('a', 120, 2, extMm(2, 1)),
		la: text(135, 120, 'A: 2 m, 1 mm²', { size: 15, anchor: 'start' }),
		...wire('b', 300, 4, extMm(4, 2), { area: 2, unknown: !revealed }),
		lb: text(318, 200, 'B: 4 m, 2 mm²', { size: 15, anchor: 'start' }),
		tbl: table(
			455,
			90,
			[
				['Wire', 'Length', 'Area', 'Load', 'Stretch'],
				['A', '2 m', '1 mm²', '100 N', '1 mm'],
				['B', '4 m', '2 mm²', '100 N', revealed ? '1 mm' : '?']
			],
			{ colW: [56, 62, 64, 62, 68], rowH: 44, header: true, size: 15 }
		),
		same: text(611, 270, 'Same steel, same 100 N load', { size: 16 }),
		...scaleNote()
	};
}

// ---- Step 3: length slider ----
const GL: Frame = { x: 470, y: 80, w: 270, h: 260, xmin: 0, xmax: 4, ymin: 0, ymax: 2.5 };

function lengths(L: number) {
	const ext = extMm(L, 1);
	const out: Entities = {
		...beam(60, 300),
		...wire('a', SX, L, ext, { lengthBracket: true }),
		gl: axes(GL, { xstep: 1, ystep: 0.5, xlabel: 'length (m)', ylabel: 'extension (mm)' }),
		read: text(605, 418, `${L} m: stretches ${mm(ext)}`, { size: 17 })
	};
	for (let k = 1; k < L; k++) {
		const y = BEAM_Y + PXM * k;
		out[`mk${k}`] = segment(SX - 9, y, SX + 9, y, { width: 2, tone: 'ink' });
	}
	for (let n = 1; n <= L; n++) out[`p${n}`] = point(GL, n, extMm(n, 1), { tone: 'accent', r: 6 });
	return { scene: { entities: out }, metrics: metricsOf(mm(ext)) };
}

// ---- Step 4: strands ----
function strands(n: number) {
	const ext = extMm(2, n);
	const nat = BEAM_Y + PXM * 2;
	const end = nat + EXG * ext;
	const xs = Array.from({ length: n }, (_, i) => SX + (i - (n - 1) / 2) * 12);
	const share = LOAD / n;
	const out: Entities = {
		...beam(60, 300),
		aNat: segment(SX - 28, nat, SX + 40, nat, { width: 1.5, dashed: true, tone: 'muted' }),
		...stretchBar('a', SX, nat, end, ext),
		...weight('a', SX, end),
		bar: segment(xs[0]! - 5, end, xs[n - 1]! + 5, end, { width: 4, tone: 'ink' }),
		endOn: text(610, 76, 'seen end-on', { size: 15, tone: 'muted' }),
		work: panel(
			450,
			190,
			320,
			[
				`${n} strand${n > 1 ? 's' : ''} of 1 mm²`,
				`each carries ${share} N`,
				`each stretches ${mm(ext)}`,
				`stress = 100 N ÷ ${n} mm² = ${share} MPa`
			],
			{ title: 'Sharing the load', lineH: 36, size: 17, highlight: 3 }
		),
		...scaleNote()
	};
	xs.forEach((x, i) => {
		out[i === 0 ? 'aW' : `s${i}`] = segment(x, BEAM_Y, x, end, { width: 2.5, tone: 'blue' });
		const cx = 610 + (i - (n - 1) / 2) * 64;
		out[`c${i}`] = circle(cx, 130, 26, { tone: 'blue', filled: true });
		out[`cL${i}`] = text(cx, 130, `${share} N`, { size: 14 });
	});
	return {
		scene: { entities: out },
		metrics: metricsOf(mm(ext), `${share} MPa`)
	};
}

// ---- Step 6: metals ----
const METALS = [
	{ key: 'steel', name: 'steel', E: 200, tone: 'blue' as Tone, strain: '5 × 10⁻⁴' },
	{ key: 'copper', name: 'copper', E: 120, tone: 'accent' as Tone, strain: '8.3 × 10⁻⁴' },
	{ key: 'aluminium', name: 'aluminium', E: 70, tone: 'muted' as Tone, strain: '1.43 × 10⁻³' }
];

function metals(key: string) {
	const i = Math.max(
		0,
		METALS.findIndex((m) => m.key === key)
	);
	const m = METALS[i]!;
	const ext = extMm(2, 1, m.E * 1e9);
	const k = (m.E * 1e9 * 1e-6) / 2;
	return {
		scene: {
			entities: {
				...beam(60, 300),
				...wire('a', SX, 2, ext, { tone: m.tone, lengthBracket: true }),
				tbl: table(
					360,
					70,
					[
						['Material', '$E$', 'Stretch'],
						...METALS.map((x) => [x.name, `${x.E} GPa`, mm(extMm(2, 1, x.E * 1e9))])
					],
					{ colW: [150, 110, 110], rowH: 44, header: true, size: 17, highlightRow: i + 1 }
				),
				kL: text(
					545,
					300,
					`$k = \\dfrac{EA}{L} = ${k.toLocaleString('en-US').replace(',', '{,}')}$ N/m`,
					{
						size: 20,
						w: 360
					}
				),
				...scaleNote()
			}
		},
		metrics: metricsOf(mm(ext), '100 MPa', m.strain, `${m.E} GPa`)
	};
}

// ---- Step 7: stress–strain graph ----
const GS: Frame = { x: 90, y: 70, w: 420, h: 300, xmin: 0, xmax: 10, ymin: 0, ymax: 500 };
const CURVE = [
	0, 0, 1, 250, 1.3, 268, 1.6, 280, 2.4, 282, 3.2, 290, 4.5, 350, 5.8, 390, 7, 400, 8, 385, 9, 340
];
const gx = (v: number) => GS.x + (GS.w * (v - GS.xmin)) / (GS.xmax - GS.xmin);
const gy = (v: number) => GS.y + GS.h - (GS.h * (v - GS.ymin)) / (GS.ymax - GS.ymin);

function stressStrain(): Entities {
	const bx = gx(9);
	const by = gy(340);
	return {
		gs: axes(GS, {
			xstep: 20,
			ystep: 100,
			xlabel: 'strain (not to scale)',
			ylabel: 'stress (MPa)'
		}),
		curve: plot(GS, CURVE, { tone: 'blue', width: 3 }),
		lop: point(GS, 1, 250, { tone: 'result', r: 6 }),
		lopL: text(152, 240, 'limit of proportionality', { size: 15, anchor: 'start', tone: 'result' }),
		el: point(GS, 1.3, 268, { tone: 'accent', r: 6 }),
		elLead: segment(gx(1.3) - 1, gy(268) - 7, 130, 128, { width: 1.5, tone: 'accent' }),
		elL: text(104, 116, 'elastic limit', { size: 15, anchor: 'start', tone: 'accent' }),
		uts: point(GS, 7, 400, { tone: 'error', r: 6 }),
		utsL: text(gx(7), gy(400) - 26, 'breaking stress', { size: 15, tone: 'error' }),
		x1: segment(bx - 7, by - 7, bx + 7, by + 7, { width: 3, tone: 'error' }),
		x2: segment(bx - 7, by + 7, bx + 7, by - 7, { width: 3, tone: 'error' }),
		brkL: text(bx, by + 30, 'breaks', { size: 15, tone: 'error' }),
		elB: segment(gx(0), 396, gx(1.3), 396, { width: 2, tone: 'accent' }),
		elBL: text((gx(0) + gx(1.3)) / 2, 414, 'elastic', { size: 14, tone: 'accent' }),
		plB: segment(gx(1.3) + 4, 396, bx, 396, { width: 2, tone: 'error' }),
		plBL: text(240, 414, 'plastic', { size: 14, tone: 'error' }),
		info: panel(
			535,
			70,
			240,
			[
				'slope of straight part:',
				'$E = 200$ GPa',
				'elastic: goes back',
				'plastic: stays stretched',
				'breaks at about 400 MPa'
			],
			{ title: 'Mild steel', lineH: 34, size: 16, highlight: 1 }
		)
	};
}

// ---- Step 8: a lift ----
function lift(): Entities {
	return {
		shaft: rect(40, 30, 240, 390, { tone: 'muted', fill: 0.06 }),
		pulley: circle(200, 62, 18, { tone: 'ink' }),
		cable: segment(200, 80, 200, 250, { width: 3, tone: 'blue' }),
		cabin: rect(140, 250, 120, 130, { tone: 'accent', fill: 0.15 }),
		r0: counter(170, 330, { style: 'person', r: 20 }),
		r1: counter(200, 330, { style: 'person', r: 20 }),
		r2: counter(230, 330, { style: 'person', r: 20 }),
		cL1: text(190, 150, 'steel cable', { size: 15, anchor: 'end' }),
		cL2: text(190, 174, '50 m, 100 mm²', { size: 15, anchor: 'end' }),
		work: panel(
			310,
			60,
			460,
			[
				'$F = 1000 \\times 9.8 = 9800$ N',
				'$\\sigma = \\dfrac{9800}{1 \\times 10^{-4}} = 9.8 \\times 10^{7}$ Pa',
				'$\\varepsilon = \\dfrac{\\sigma}{E} = \\dfrac{9.8 \\times 10^{7}}{2 \\times 10^{11}} = 4.9 \\times 10^{-4}$',
				'$e = \\varepsilon L = 4.9 \\times 10^{-4} \\times 50 = 0.0245$ m'
			],
			{ title: 'Full lift: 1000 kg', lineH: 38, size: 17, highlight: 3 }
		)
	};
}

const wireA = (): Entities => ({
	...beam(60, 300),
	...wire('a', SX, 2, extMm(2, 1), { lengthBracket: true })
});

const lesson: LessonInput = {
	id: 'elasticity',
	title: 'Stress, strain and Young’s modulus',
	summary:
		'A steel wire twice as long and twice as thick carries the same load. Does it stretch more, less, or exactly the same?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['hookes-law', 'pressure'],
	metrics: [
		{ key: 'ext', label: 'Extension' },
		{ key: 'stress', label: 'Stress' },
		{ key: 'strain', label: 'Strain' },
		{ key: 'E', label: 'Young’s modulus' }
	],
	goals: [
		{ text: 'See that a longer wire stretches more, in proportion to its length', step: 3 },
		{
			text: 'See that a thicker wire stretches less, and work out stress as force ÷ area',
			step: 4
		},
		{
			text: 'Work out strain and Young’s modulus, $E = \\text{stress} \\div \\text{strain}$',
			step: 5
		},
		{ text: 'Compare materials by their Young’s modulus', step: 6 },
		{ text: 'Read a stress–strain graph: elastic, plastic and breaking', step: 7 }
	],
	steps: [
		{
			short: 'Two steel wires',
			chapter: 'problem',
			title: 'Which wire stretches more?',
			body: [
				'Steel wire A is 2 m long, and its cross-section (the area you would see if you cut it straight across) is 1 mm². Hang a 100 N weight on it, about 10 kg, and it stretches by 1 mm.',
				'Wire B is made of the same steel. It is twice as long, 4 m, and twice as thick, 2 mm². You hang the same 100 N on it. <b>How far does wire B stretch?</b>'
			],
			callout: {
				kind: 'concept',
				text: '1 mm² is a square 1 mm on each side. A wire with this cross-section is about as thick as a guitar string.'
			},
			changes: [
				'+ ceiling beam',
				'+ wire A: 2 m, 1 mm², stretches 1 mm',
				'+ wire B: 4 m, 2 mm²',
				'+ the question'
			],
			metrics: metricsOf('?'),
			scene: { entities: twoWires(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Longer and thicker: how far?',
			body: [
				'Wire B is twice as long as A and has twice the cross-section. Both carry 100 N. What happens to B?'
			],
			revealBody: [
				'Wire B stretches <b>exactly 1 mm</b>, the same as A. Being twice as long doubles the stretch. Being twice as thick halves it. The two effects cancel.',
				'The next two steps show why each one works.'
			],
			changes: ['~ (after you answer) wire B stretches 1 mm'],
			metrics: metricsOf('?'),
			predict: {
				question: 'With the same 100 N, wire B stretches…',
				choices: [
					{
						text: '2 mm: a longer wire stretches more',
						hint: 'Length matters, but so does thickness. B is thicker too.'
					},
					{
						text: '0.5 mm: a thicker wire stretches less',
						hint: 'Thickness matters, but so does length. B is longer too.'
					},
					{ text: '1 mm, the same as A', correct: true },
					{
						text: '4 mm: longer and thicker both add stretch',
						hint: 'A thicker wire is harder to stretch, not easier: more steel shares the load.'
					}
				]
			},
			scene: { entities: twoWires(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: twoWires(true) }, metrics: metricsOf('1 mm') } : {}
		},
		{
			short: 'Longer wire',
			chapter: 'explore',
			title: 'Every metre stretches its own share',
			body: [
				'Change the length of the wire, keeping it 1 mm² thick with 100 N on it. Every metre of wire feels the full 100 N pull, and every metre stretches by <b>0.5 mm</b>.',
				'So a 4 m wire stretches 4 × 0.5 = 2 mm, twice as much as a 2 m wire. The extension is <b>proportional to the length</b>.'
			],
			changes: [
				'− wire B and the table',
				'+ metre marks on the wire',
				'+ graph of extension against length',
				'+ length slider'
			],
			metrics: lengths(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'L', label: 'Length (m)', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: lengths(2).scene,
			live: (v) => lengths(Math.round(Number(v.L)))
		},
		{
			short: 'Thicker wire',
			chapter: 'explore',
			title: 'A thicker wire shares the load',
			body: [
				'A wire of 2 mm² is like two 1 mm² wires side by side. They share the 100 N, so each carries only 50 N and stretches <b>half as much</b>: 0.5 mm.',
				'What matters is the force on each bit of cross-section. You met this idea as pressure. For a stretched wire, force ÷ area is called the <b>stress</b>: $\\sigma = F \\div A$, measured in pascals.'
			],
			callout: {
				kind: 'tip',
				text: '1 N on each mm² is a stress of 1,000,000 Pa, one megapascal (1 MPa), because 1 m² holds 1,000,000 mm².'
			},
			changes: [
				'− graph and slider',
				'+ strands side by side',
				'+ end-on view and stress working',
				'+ cross-section toggle'
			],
			metrics: strands(1).metrics,
			interact: {
				kind: 'toggle',
				key: 'A',
				label: 'Cross-section',
				value: '1',
				options: [
					{ value: '1', label: '1 mm²' },
					{ value: '2', label: '2 mm²' },
					{ value: '4', label: '4 mm²' }
				]
			},
			scene: strands(1).scene,
			live: (v) => {
				const n = Number(v.A);
				return strands(n === 2 || n === 4 ? n : 1);
			}
		},
		{
			short: 'Young’s modulus',
			chapter: 'derive',
			title: 'Stress ÷ strain is the same for all steel',
			body: [
				'To compare wires of any length, divide the extension by the original length. This is the <b>strain</b>: $\\varepsilon = e \\div L$. It is metres ÷ metres, so it has no unit. For wire A, $0.001 \\div 2 = 5 \\times 10^{-4}$.',
				'For wire A the stress is $100\\ \\text{N} \\div 10^{-6}\\ \\text{m}^2 = 10^8$ Pa, since 1 mm² is $10^{-6}$ m². Stress ÷ strain $= 10^8 \\div (5 \\times 10^{-4}) = 2 \\times 10^{11}$ Pa. This is <b>Young’s modulus</b> $E$, and every steel wire gives the same answer: 200 GPa (1 GPa = $10^9$ Pa).',
				'Wire B: stress $5 \\times 10^7$ Pa, strain $= 5 \\times 10^7 \\div (2 \\times 10^{11}) = 2.5 \\times 10^{-4}$, extension $= 2.5 \\times 10^{-4} \\times 4\\ \\text{m} = 1$ mm. Same as A.'
			],
			callout: {
				kind: 'insight',
				text: 'Put together: $E = \\dfrac{F/A}{e/L} = \\dfrac{FL}{Ae}$, so $e = \\dfrac{FL}{AE}$. Double $L$ and $e$ doubles; double $A$ and $e$ halves.'
			},
			changes: [
				'− strands and end-on view',
				'+ strain and Young’s modulus for wire A',
				'+ wire B checked'
			],
			metrics: WIRE_A,
			scene: {
				entities: {
					...wireA(),
					pa: panel(
						330,
						40,
						440,
						[
							'$\\sigma = \\dfrac{F}{A} = \\dfrac{100}{1 \\times 10^{-6}} = 1 \\times 10^{8}$ Pa',
							'$\\varepsilon = \\dfrac{e}{L} = \\dfrac{0.001}{2} = 5 \\times 10^{-4}$',
							'$E = \\dfrac{\\sigma}{\\varepsilon} = 2 \\times 10^{11}$ Pa'
						],
						{ title: 'Wire A', lineH: 36, size: 17, highlight: 2 }
					),
					pb: panel(
						330,
						284,
						440,
						[
							'$\\sigma = 5 \\times 10^{7}$ Pa, so $\\varepsilon = \\sigma \\div E = 2.5 \\times 10^{-4}$',
							'$e = \\varepsilon L = 2.5 \\times 10^{-4} \\times 4 = 0.001$ m'
						],
						{ title: 'Wire B', lineH: 36, size: 17, highlight: 1 }
					),
					...scaleNote()
				}
			}
		},
		{
			short: 'Other metals',
			chapter: 'explore',
			title: 'Young’s modulus belongs to the material',
			body: [
				'Make wire A from other metals, the same size and with the same 100 N. Copper has $E = 120$ GPa, so it stretches $100 \\times 2 \\div (10^{-6} \\times 120 \\times 10^9) = 1.67$ mm. Aluminium, 70 GPa, stretches 2.86 mm. <b>A bigger $E$ means a stiffer material.</b>',
				'A wire is a spring, so Hooke’s law still works: $F = kx$ with $k = EA \\div L$. For the steel wire, $k = 100{,}000$ N/m.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up $k$ and $E$. A longer or thinner wire has a smaller $k$, but its Young’s modulus is the same: $E$ belongs to the material, not to the wire.'
			},
			changes: ['− the two panels', '+ table of three metals', '+ $k = EA/L$', '+ metal toggle'],
			metrics: metals('steel').metrics,
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Metal',
				value: 'steel',
				options: [
					{ value: 'steel', label: 'Steel' },
					{ value: 'copper', label: 'Copper' },
					{ value: 'aluminium', label: 'Aluminium' }
				]
			},
			scene: metals('steel').scene,
			live: (v) => metals(String(v.metal))
		},
		{
			short: 'Pull until it breaks',
			chapter: 'insight',
			title: 'The stress–strain graph',
			body: [
				'Keep adding load to a steel wire and plot stress against strain. Up to about 250 MPa the graph is a <b>straight line</b> whose slope is $E$: this is Hooke’s law for the material.',
				'Past the <b>elastic limit</b> the wire no longer goes back to its length. It stretches a lot for a little more load: this is <b>plastic</b> stretching. The biggest stress it can take, about 400 MPa for mild steel, is its <b>breaking stress</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Stiff is not the same as strong. Glass is about as stiff as aluminium ($E$ about 70 GPa), but it snaps with no plastic stretch at all. Steel bends and stretches before it breaks, which gives a warning.'
			},
			changes: [
				'− wire and table',
				'+ stress–strain graph to breaking',
				'+ elastic and plastic regions'
			],
			metrics: metricsOf('—', '400 MPa', '—', '200 GPa'),
			scene: { entities: stressStrain() }
		},
		{
			short: 'A lift cable',
			chapter: 'technique',
			title: 'How much does a lift cable stretch?',
			body: [
				'A lift in a tall building hangs from a steel cable 50 m long with a cross-section of 100 mm², which is $10^{-4}$ m². The cabin and the people in it have a mass of 1000 kg, so they pull with 9800 N.',
				'Stress $= 9800 \\div 10^{-4} = 9.8 \\times 10^7$ Pa. Strain $= \\sigma \\div E = 4.9 \\times 10^{-4}$. Extension $= 4.9 \\times 10^{-4} \\times 50 = 0.0245$ m: <b>about 2.5 cm</b>. That is why a lift floor dips a little when a crowd steps in.'
			],
			callout: {
				kind: 'tip',
				text: '98 MPa is about a quarter of the 400 MPa that breaks mild steel. Real lift cables are many strands of even stronger steel, so they are safer still.'
			},
			changes: ['− stress–strain graph', '+ lift, cable and people', '+ working'],
			metrics: metricsOf('2.45 cm', '98 MPa', '4.9 × 10⁻⁴', '200 GPa'),
			scene: { entities: lift() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Stress</b> = force ÷ cross-section area, $\\sigma = F/A$, in pascals.</li><li><b>Strain</b> = extension ÷ original length, $\\varepsilon = e/L$, with no unit.</li><li><b>Young’s modulus</b> $E = \\sigma / \\varepsilon$ belongs to the material: steel is 200 GPa, whatever the wire’s size.</li><li>Extension $e = FL/(AE)$: twice as long, twice the stretch; twice the area, half the stretch.</li><li>Past the elastic limit a wire stretches plastically and stays longer; at the breaking stress it snaps.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: liquids. Why the pressure in water grows the deeper you go.'
			},
			changes: ['− lift', '+ wire A', '+ recap card'],
			metrics: WIRE_A,
			scene: {
				entities: {
					...wireA(),
					rules: panel(
						330,
						60,
						440,
						[
							'stress $\\sigma = F/A$ (Pa)',
							'strain $\\varepsilon = e/L$ (no unit)',
							'$E = \\sigma/\\varepsilon$: steel 200 GPa',
							'$e = FL/(AE)$',
							'elastic, then plastic, then breaks'
						],
						{ title: 'Rules', lineH: 40, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Four wires of the same steel each carry the same load. Which stretches the most?',
			choices: [
				{ text: '1 m long, 1 mm² cross-section' },
				{ text: '2 m long, 2 mm² cross-section' },
				{ text: '2 m long, 1 mm² cross-section', correct: true },
				{ text: '1 m long, 2 mm² cross-section' }
			],
			explain:
				'The extension is $FL \\div EA$: it grows with length and shrinks with cross-section. The long, thin wire has the biggest $L \\div A$.'
		},
		{
			kind: 'number',
			question:
				'A wire with a cross-section of 2 mm² ($2 \\times 10^{-6}$ m²) carries 200 N. What is the stress in it, in MPa? (1 MPa = $10^6$ Pa.)',
			answer: 100,
			unit: 'MPa',
			explain: '$\\sigma = F \\div A = 200 \\div (2 \\times 10^{-6}) = 10^8$ Pa = 100 MPa.'
		}
	]
};

export default lesson;
