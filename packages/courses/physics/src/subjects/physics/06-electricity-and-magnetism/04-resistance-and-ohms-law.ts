import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/04-resistance-and-ohms-law.md
 * No physics kit yet: circuits are segment wires broken around each part, as
 * in `current` and `voltage`; the resistor is a rect, meters are circles with
 * "A" or "V". The pencil lead is 1–3 dark rects (20 units per cm) with a clip
 * bar that slides; the bulb's glow alpha follows the lead's resistance.
 *
 * Numbers: resistor 4 Ω, I = V ÷ 4 (0–6 V → 0–1.5 A); 6 V ÷ 12 Ω = 0.5 A;
 * filament bulb I = 0.25 V^0.6 (1 V → 0.25 A, 4 Ω; 6 V → 0.73 A, 8.2 Ω);
 * pencil lead R = L ÷ n (1 Ω per cm of one lead).
 */

type Entities = Record<string, Entity>;

const sig = (v: number) => String(Number(v.toPrecision(2)));
const amps = (v: number) => `${Number(v.toFixed(2))} A`;

// ── Bulb symbol (with an optional glow) ─────────────────────────────────────
function bulb(id: string, x: number, y: number, r: number, glow: number): Entities {
	const k = r * 0.705;
	const out: Entities = {
		[`${id}`]: circle(x, y, r, { tone: 'ink' }),
		[`${id}X1`]: segment(x - k, y - k, x + k, y + k, { width: 2 }),
		[`${id}X2`]: segment(x - k, y + k, x + k, y - k, { width: 2 })
	};
	if (glow > 0) {
		out[`${id}Glow`] = circle(x, y, r + 12, { tone: 'given', filled: true, alpha: glow });
		[-45, -90, -135, 45, 90, 135].forEach((deg, j) => {
			const a = (deg * Math.PI) / 180;
			out[`${id}Ray${j}`] = segment(
				x + (r + 18) * Math.cos(a),
				y + (r + 18) * Math.sin(a),
				x + (r + 32) * Math.cos(a),
				y + (r + 32) * Math.sin(a),
				{ width: 3, tone: 'given', alpha: glow }
			);
		});
	}
	return out;
}

/** Cell symbol on a horizontal wire at (x, y): long thin + on the left. */
const cellSym = (x: number, y: number): Entities => ({
	cellP: segment(x - 8, y - 25, x - 8, y + 25, { width: 3 }),
	cellN: segment(x + 8, y - 12, x + 8, y + 12, { width: 7 })
});

// ── Pencil-lead dimmer (steps 1 and 6) ──────────────────────────────────────
const PL = 110;
const PT = 130;
const PB = 350;
const PCX = 290;
const LEAD_X = 520;
const PER_CM = 20;
const ROD_Y = [240, 262, 284];

function pencil(len: number, n: number, readout: string): Entities {
	const R = len / n;
	const glow = 0.15 + (0.85 * 4) / (4 + R);
	const clipX = LEAD_X + PER_CM * len;
	const lowY = ROD_Y[n - 1]!;
	const out: Entities = {
		wT0: segment(PL, PT, PCX - 22, PT, { width: 2.5 }),
		wT1: segment(PCX + 22, PT, LEAD_X, PT, { width: 2.5 }),
		wBus: segment(LEAD_X, PT, LEAD_X, lowY, { width: 2.5 }),
		wL: segment(PL, PT, PL, PB, { width: 2.5 }),
		wB0: segment(PL, PB, PCX - 8, PB, { width: 2.5 }),
		wB1: segment(PCX + 8, PB, clipX, PB, { width: 2.5 }),
		wClip: segment(clipX, lowY + 12, clipX, PB, { width: 2.5 }),
		...cellSym(PCX, PB),
		plus: text(PCX - 26, PB - 34, '+', { size: 20 }),
		minus: text(PCX + 26, PB - 34, '−', { size: 20 }),
		cellL: text(PCX, PB + 48, 'cell: 3 V', { size: 16 }),
		...bulb('bulb', PCX, PT, 22, glow),
		bulbL: text(PCX, 205, 'bulb', { size: 16 })
	};
	for (let k = 0; k < n; k++)
		out[`rod${k}`] = rect(LEAD_X, ROD_Y[k]! - 6, 240, 12, { tone: 'ink', fill: 0.75, width: 1 });
	out.clip = segment(clipX, ROD_Y[0]! - 12, clipX, lowY + 12, { width: 6, tone: 'accent' });
	out.dim = segment(LEAD_X, 205, clipX, 205, { arrow: 'both', width: 2 });
	out.dimL = text(LEAD_X + (PER_CM * len) / 2, 182, `${len} cm`, { size: 16 });
	out.read = text(640, 400, readout, { size: 17 });
	return out;
}

function dimmer(len: number, n: number) {
	const R = len / n;
	return {
		scene: { entities: pencil(len, n, `pencil lead: ${sig(R)} Ω`) },
		metrics: { v: '3 V (cell)', i: '—', r: `${sig(R)} Ω` }
	};
}

// ── Test circuit (steps 2 and 4) ────────────────────────────────────────────
const TL = 60;
const TR = 360;
const TT = 150;
const TB = 340;
const AY = 230; // ammeter centre on the right wire

function testCircuit(o: {
	supply: number;
	resLabel: string;
	vRead: string;
	aRead: [string, Tone];
}): Entities {
	return {
		tT0: segment(TL, TT, 175, TT, { width: 2.5 }),
		tT1: segment(245, TT, TR, TT, { width: 2.5 }),
		tL: segment(TL, TT, TL, TB, { width: 2.5 }),
		tR0: segment(TR, TT, TR, AY - 20, { width: 2.5 }),
		tR1: segment(TR, AY + 20, TR, TB, { width: 2.5 }),
		tB0: segment(TL, TB, 202, TB, { width: 2.5 }),
		tB1: segment(218, TB, TR, TB, { width: 2.5 }),
		...cellSym(210, TB),
		supL: text(210, TB + 45, `supply: ${o.supply} V`, { size: 16 }),
		res: rect(175, TT - 12, 70, 24, { tone: 'teal', fill: 0.35, width: 2 }),
		resL: text(210, 190, o.resLabel, { size: 16 }),
		amm: circle(TR, AY, 20, { tone: 'ink' }),
		ammA: text(TR, AY, 'A', { size: 18 }),
		ammR: text(390, AY, o.aRead[0], { size: 18, anchor: 'start', tone: o.aRead[1] }),
		vm: circle(210, 70, 18, { tone: 'ink' }),
		vmV: text(210, 70, 'V', { size: 17 }),
		vmA: segment(150, TT, 150, 70, { width: 1.8 }),
		vmB: segment(150, 70, 192, 70, { width: 1.8 }),
		vmC: segment(270, TT, 270, 70, { width: 1.8 }),
		vmD: segment(270, 70, 228, 70, { width: 1.8 }),
		vmDa: counter(150, TT, { r: 4, tone: 'ink' }),
		vmDb: counter(270, TT, { r: 4, tone: 'ink' }),
		vmR: text(300, 70, o.vRead, { size: 18, anchor: 'start' })
	};
}

// ── The current–voltage graph ───────────────────────────────────────────────
const G: Frame = { x: 480, y: 90, w: 270, h: 260, xmin: 0, xmax: 6, ymin: 0, ymax: 1.5 };
const graph = () => ({
	graph: axes(G, { xstep: 1, ystep: 0.5, xlabel: 'voltage (V)', ylabel: 'current (A)' })
});
const RES = 4;
const bulbI = (v: number) => 0.25 * v ** 0.6;
const curve = (f: (v: number) => number) => {
	const pts: number[] = [];
	for (let k = 0; k <= 60; k++) pts.push(k / 10, f(k / 10));
	return pts;
};

function sweep(V: number) {
	const out: Entities = {
		...testCircuit({
			supply: V,
			resLabel: 'resistor',
			vRead: `${V} V`,
			aRead: [amps(V / RES), 'ink']
		}),
		...graph()
	};
	for (let v = 0; v <= V; v++) out[`p${v}`] = point(G, v, v / RES, { tone: 'accent', r: 6 });
	return {
		scene: { entities: out },
		metrics: { v: `${V} V`, i: amps(V / RES), r: '?' }
	};
}

function ohm(): Entities {
	const out: Entities = {
		...graph(),
		line: plot(G, [0, 0, 6, 1.5], { tone: 'accent', width: 3 })
	};
	for (let v = 0; v <= 6; v++) out[`p${v}`] = point(G, v, v / RES, { tone: 'accent', r: 6 });
	out.tbl = table(
		40,
		100,
		[
			['V', 'I', 'V ÷ I'],
			['2 V', '0.5 A', '4'],
			['4 V', '1 A', '4'],
			['6 V', '1.5 A', '4']
		],
		{ colW: [100, 100, 110], rowH: 40, header: true, highlightCol: 2 }
	);
	out.calc = panel(
		40,
		290,
		310,
		['$R = V \\div I$', '$= 6\\ \\text{V} \\div 1.5\\ \\text{A} = 4\\ \\Omega$'],
		{ size: 18, lineH: 40, highlight: 1 }
	);
	return out;
}

// ── Step 4: 12 Ω ────────────────────────────────────────────────────────────
function bigger(revealed: boolean): Entities {
	const out: Entities = {
		...testCircuit({
			supply: 6,
			resLabel: 'resistor: 12 Ω',
			vRead: '6 V',
			aRead: revealed ? ['0.5 A', 'result'] : ['?', 'unknown']
		}),
		was: text(610, 120, 'with 4 Ω: 1.5 A', { size: 18 }),
		now: text(610, 155, revealed ? 'with 12 Ω: 0.5 A' : 'with 12 Ω: ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed)
		out.calc = panel(
			470,
			200,
			290,
			['$I = V \\div R$', '$= 6\\ \\text{V} \\div 12\\ \\Omega = 0.5$ A'],
			{ size: 18, lineH: 42, highlight: 1 }
		);
	return out;
}

// ── Step 5: resistor or filament bulb ───────────────────────────────────────
function part(kind: 'res' | 'bulb') {
	const isBulb = kind === 'bulb';
	const out: Entities = {
		...graph(),
		name: text(180, 110, isBulb ? 'filament bulb' : 'resistor', { size: 20 }),
		stubL: segment(60, 215, isBulb ? 140 : 100, 215, { width: 2.5 }),
		stubR: segment(isBulb ? 220 : 260, 215, 300, 215, { width: 2.5 }),
		at1: text(40, 312, 'at 1 V: $R = 4\\ \\Omega$', { size: 17, anchor: 'start' }),
		at6: text(40, 345, isBulb ? 'at 6 V: $R = 8.2\\ \\Omega$' : 'at 6 V: $R = 4\\ \\Omega$', {
			size: 17,
			anchor: 'start'
		}),
		note: text(40, 388, isBulb ? 'gets hot: R rises' : 'stays cool: R stays the same', {
			size: 17,
			anchor: 'start',
			tone: isBulb ? 'error' : 'result'
		})
	};
	if (isBulb) {
		Object.assign(out, bulb('fb', 180, 215, 40, 0.8));
		out.line = plot(G, [0, 0, 6, 1.5], { tone: 'accent', width: 2, alpha: 0.3 });
		out.curve = plot(G, curve(bulbI), { tone: 'error', width: 3 });
		for (let v = 0; v <= 6; v++) out[`p${v}`] = point(G, v, bulbI(v), { tone: 'error', r: 6 });
	} else {
		out.resBig = rect(100, 190, 160, 50, { tone: 'teal', fill: 0.35, width: 2.5 });
		out.line = plot(G, [0, 0, 6, 1.5], { tone: 'accent', width: 3 });
		for (let v = 0; v <= 6; v++) out[`p${v}`] = point(G, v, v / RES, { tone: 'accent', r: 6 });
	}
	return {
		scene: { entities: out },
		metrics: isBulb
			? { v: '6 V', i: amps(bulbI(6)), r: '8.2 Ω' }
			: { v: '6 V', i: '1.5 A', r: '4 Ω' }
	};
}

// ── Step 7: the formula triangle ────────────────────────────────────────────
function triangle(): Entities {
	return {
		tri: polygon([100, 340, 340, 340, 220, 120], { tone: 'teal', fill: 0.15, width: 2.5 }),
		triMid: segment(149, 250, 291, 250, { width: 2.5, tone: 'teal' }),
		tV: text(220, 205, 'V', { size: 36 }),
		tI: text(180, 300, 'I', { size: 32 }),
		tX: text(220, 300, '×', { size: 28 }),
		tR: text(260, 300, 'R', { size: 32 }),
		calc: panel(
			400,
			95,
			370,
			[
				'$V = I \\times R$',
				'$I = V \\div R$',
				'$R = V \\div I$',
				'bulb: $3\\ \\text{V} \\div 0.25\\ \\text{A} = 12\\ \\Omega$',
				'kettle: $230\\ \\text{V} \\div 23\\ \\Omega = 10$ A'
			],
			{ size: 18, lineH: 42 }
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...graph(),
		line: plot(G, [0, 0, 6, 1.5], { tone: 'accent', width: 3 }),
		curve: plot(G, curve(bulbI), { tone: 'error', width: 3 }),
		lineL: text(590, 200, 'resistor', { size: 16, anchor: 'end', tone: 'accent' }),
		curveL: text(700, 278, 'filament bulb', { size: 16, tone: 'error' }),
		rules: panel(
			40,
			90,
			310,
			[
				'$R = V \\div I$',
				'1 Ω = 1 V per A',
				'$V = I \\times R$',
				'longer: more R',
				'thicker: less R'
			],
			{ size: 17, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'resistance-and-ohms-law',
	title: 'Resistance and Ohm’s law',
	summary:
		'Slide a clip along a pencil lead and a bulb dims. Measure how hard each part pushes back against the current, and find the rule that links voltage, current and resistance.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['voltage'],
	metrics: [
		{ key: 'v', label: 'Voltage V' },
		{ key: 'i', label: 'Current I' },
		{ key: 'r', label: 'Resistance R' }
	],
	goals: [
		{
			text: 'Measure current at different voltages and see that, for a metal resistor, double the voltage gives double the current',
			step: 2
		},
		{ text: 'Define resistance $R = V \\div I$ in ohms, and state Ohm’s law', step: 3 },
		{ text: 'Use $I = V \\div R$ to predict a current', step: 4 },
		{ text: 'Tell an ohmic resistor (straight-line graph) from a filament bulb (curve)', step: 5 },
		{ text: 'Explain how length and thickness change resistance', step: 6 },
		{ text: 'Rearrange $V = I \\times R$ to find any one of the three', step: 7 }
	],
	steps: [
		{
			short: 'Pencil dimmer',
			chapter: 'problem',
			title: 'Why does sliding the clip dim the bulb?',
			body: [
				'Here a torch bulb is joined to a 3 V cell through a <b>pencil lead</b>, the grey graphite inside a pencil. A clip touches the lead, and the current has to flow through the lead as far as the clip.',
				'Slide the clip far along and the bulb glows dimly. Slide it close and the bulb is bright. The cell is the same, so what is the lead doing to the current?'
			],
			callout: {
				kind: 'concept',
				text: 'Graphite conducts electricity, but much less well than the copper in the wires.'
			},
			changes: ['+ cell, bulb and pencil lead with a clip', '+ the question'],
			metrics: { v: '3 V (cell)', i: '?', r: '?' },
			scene: {
				entities: {
					...pencil(10, 1, 'pencil lead'),
					q: text(400, 50, 'Why does sliding the clip dim the bulb?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Turn up the volts',
			chapter: 'explore',
			title: 'Double the voltage, double the current',
			body: [
				'To find out, test one part at a time. This <b>resistor</b> is a coil of metal wire made to hold back current. A voltmeter across it shows the voltage; an ammeter in the loop shows the current. Turn up the supply.',
				'At 3 V the current is 0.75 A. At 6 V it is 1.5 A. <b>Double the voltage, double the current</b>: the points lie on a straight line through 0.'
			],
			callout: {
				kind: 'concept',
				text: 'Electrons drifting through a metal keep bumping into its vibrating atoms. Those bumps hold the current back, and turn some of the energy into heat.'
			},
			changes: [
				'− pencil circuit',
				'+ resistor with an ammeter and a voltmeter',
				'+ current–voltage graph',
				'+ supply slider'
			],
			metrics: sweep(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'V', label: 'Supply (V)', min: 0, max: 6, step: 1, value: 3 }]
			},
			scene: sweep(3).scene,
			live: (v) => sweep(Number(v.V))
		},
		{
			short: 'Volts per amp',
			chapter: 'derive',
			title: 'Resistance = voltage ÷ current',
			body: [
				'Divide each voltage by its current: $2 \\div 0.5$, $4 \\div 1$ and $6 \\div 1.5$ all give 4. This resistor needs <b>4 volts for every amp</b>. That number is its <b>resistance</b>: $R = V \\div I$. Its unit is the <b>ohm</b> (Ω): 1 Ω means 1 volt for each amp.',
				'When the current is proportional to the voltage, as here, we say the part obeys <b>Ohm’s law</b>. Then $R$ stays the same, and $V = I \\times R$.'
			],
			callout: {
				kind: 'concept',
				text: 'Ohm’s law: for a metal wire kept at a steady temperature, the current is proportional to the voltage across it. Its current–voltage graph is a straight line through 0.'
			},
			changes: [
				'− the test circuit',
				'+ all seven points and the line',
				'+ table: V ÷ I is always 4',
				'+ $R = V \\div I$'
			],
			metrics: { v: '6 V', i: '1.5 A', r: '4 Ω' },
			scene: { entities: ohm() }
		},
		{
			short: 'A bigger resistance',
			chapter: 'predict',
			title: 'Same supply, three times the resistance',
			body: [
				'Keep the supply at 6 V but swap in a <b>12 Ω</b> resistor, three times the resistance. With 4 Ω the current was 1.5 A. What does the ammeter read now?'
			],
			revealBody: [
				'<b>0.5 A</b>. Rearrange $R = V \\div I$ to get $I = V \\div R = 6 \\div 12 = 0.5$ A. Three times the resistance, one third of the current, and the same current all round the loop. The supply sets the voltage; the resistance decides the current.'
			],
			changes: ['~ the resistor is now 12 Ω', '~ (after you answer) the ammeter shows its reading'],
			metrics: { v: '6 V', i: '?', r: '12 Ω' },
			predict: {
				question: 'With 12 Ω, the ammeter reads…',
				choices: [
					{
						text: '1.5 A: a 6 V supply always gives the same current',
						hint: 'The supply gives each coulomb the same energy, but a bigger resistance holds the flow back. Try $I = V \\div R$.'
					},
					{ text: '0.5 A', correct: true },
					{
						text: '1.5 A going in, less coming out of the resistor',
						hint: 'Current is never used up: the ammeter reads the same on both sides. A bigger resistance makes the current smaller everywhere in the loop.'
					}
				]
			},
			scene: { entities: bigger(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bigger(true) },
							metrics: { v: '6 V', i: '0.5 A', r: '12 Ω' }
						}
					: {}
		},
		{
			short: 'Bulbs bend the line',
			chapter: 'explore',
			title: 'Not everything obeys Ohm’s law',
			body: [
				'Now test a <b>filament bulb</b>, the old kind with a thin glowing wire. At low voltage it behaves like the resistor. But as the voltage rises, the filament gets white-hot, its atoms vibrate harder, and the electrons bump into them more. Its <b>resistance rises</b>, from 4 Ω at 1 V to 8.2 Ω at 6 V, so the graph bends over.'
			],
			callout: {
				kind: 'warn',
				text: '$R = V \\div I$ works for every part at every moment: it is what resistance means. But Ohm’s law, a straight line with $R$ fixed, is only true for some parts, like a metal wire kept at a steady temperature. A filament bulb does not obey it.'
			},
			changes: ['− the test circuit', '+ the graph again', '+ switch: resistor or filament bulb'],
			metrics: part('res').metrics,
			interact: {
				kind: 'toggle',
				key: 'part',
				label: 'Part',
				value: 'res',
				options: [
					{ value: 'res', label: 'Resistor' },
					{ value: 'bulb', label: 'Filament bulb' }
				]
			},
			scene: part('res').scene,
			live: (v) => part(String(v.part) === 'bulb' ? 'bulb' : 'res')
		},
		{
			short: 'Longer and thicker',
			chapter: 'insight',
			title: 'Longer means more resistance; thicker means less',
			body: [
				'Slide the clip. The current must travel through more lead, and every centimetre adds more atoms to bump into: <b>twice the length, twice the resistance</b>. The bulb gets less current and dims. That is the pencil dimmer from the start.',
				'Now lay leads side by side. The electrons get extra paths, like extra lanes on a road: a lead with twice the cross-section has <b>half the resistance</b>. The material matters too: copper hardly resists at all, graphite much more.'
			],
			callout: {
				kind: 'tip',
				text: 'In this model, 1 cm of one lead has a resistance of 1 Ω. A variable resistor, or rheostat, works the same way: turning its knob changes the length of resistance wire the current goes through.'
			},
			changes: ['− the graph', '+ the pencil circuit', '+ length and number-of-leads sliders'],
			metrics: dimmer(12, 1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'len', label: 'Length L (cm)', min: 2, max: 12, step: 2, value: 12 },
					{ key: 'n', label: 'Leads side by side', min: 1, max: 3, step: 1, value: 1 }
				]
			},
			scene: dimmer(12, 1).scene,
			live: (v) => dimmer(Number(v.len), Number(v.n))
		},
		{
			short: 'Three in one',
			chapter: 'technique',
			title: 'V = I × R, three ways round',
			body: [
				'One rule, three ways round. Cover the one you want in the triangle: cover V and you see I × R; cover I and you see V over R; cover R and you see V over I.',
				'A torch bulb takes 0.25 A from 3 V, so its resistance is $3 \\div 0.25 = 12\\ \\Omega$. A kettle’s heating element of 23 Ω on the 230 V mains takes $I = 230 \\div 23 = 10$ A.'
			],
			callout: {
				kind: 'tip',
				text: 'Use volts, amps and ohms. Change 250 mA (milliamps) to 0.25 A before you divide.'
			},
			changes: ['− the pencil circuit', '+ formula triangle', '+ two worked examples'],
			metrics: { v: 'I × R', i: 'V ÷ R', r: 'V ÷ I' },
			scene: { entities: triangle() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Resistance</b> is how much a part holds back the current: $R = V \\div I$, in ohms. 1 Ω needs 1 V for each amp.</li><li><b>Ohm’s law:</b> for a metal wire at a steady temperature, current is proportional to voltage. Its graph is a straight line through 0.</li><li>$V = I \\times R$, $I = V \\div R$, $R = V \\div I$. The supply sets the voltage; the resistance decides the current.</li><li>A filament bulb’s resistance rises as it heats up, so its graph curves.</li><li>Longer wire: more resistance. Thicker wire: less.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: join two bulbs or resistors in a row, or side by side. What happens to the current and the voltage then?'
			},
			changes: ['− the triangle', '+ both graphs', '+ the rules'],
			metrics: { v: 'I × R', i: 'V ÷ R', r: 'V ÷ I' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: '6 V across a resistor gives a current of 0.2 A. What is its resistance, in ohms?',
			answer: 30,
			unit: 'Ω',
			explain: '$R = V \\div I = 6 \\div 0.2 = 30$ Ω.'
		},
		{
			kind: 'number',
			question:
				'A current of 0.4 A flows through a 10 Ω resistor. What is the voltage across it, in volts?',
			answer: 4,
			unit: 'V',
			explain: '$V = I \\times R = 0.4 \\times 10 = 4$ V.'
		},
		{
			kind: 'choice',
			question: 'Why does a filament bulb’s current-voltage graph curve instead of being straight?',
			choices: [
				{ text: 'Its resistance rises as it heats up', correct: true },
				{ text: 'Its resistance falls as it heats up' },
				{ text: 'It breaks Ohm’s law at low voltage only' },
				{ text: 'The ammeter is wrong' }
			],
			explain:
				'A hotter filament holds the current back more, so the current grows more slowly than the voltage.'
		}
	]
};

export default lesson;
