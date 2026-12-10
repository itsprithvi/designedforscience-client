import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/07-resistivity-and-drift.md
 * No physics kit yet: a wire close-up is a rect tube (id `wire`) holding free
 * electrons (blue counters with "−", e0…e13) and fixed ions (small grey
 * counters, n0…n13); the end face is an ellipse polygon. One
 * tracked electron's zigzag is an open polygon, stretched 14 units to the
 * left per bounce when the field is on (drawn far bigger than real).
 *
 * Copper n = 8.5 × 10²⁸ m⁻³, e = 1.6 × 10⁻¹⁹ C, m = 9.11 × 10⁻³¹ kg,
 * ρ = 1.7 × 10⁻⁸ Ω m. 2 A in 1 mm²: v = 1.47 × 10⁻⁴ m/s = 0.147 mm/s;
 * 0.5 mm² → 0.294 mm/s. τ = m/(ne²ρ) = 2.5 × 10⁻¹⁴ s. 1 m of 1 mm²:
 * copper 0.017 Ω, aluminium 0.027 Ω, nichrome 1.1 Ω. Heater 1000 W, 230 V:
 * 52.9 Ω, 0.5 mm nichrome → 9.4 m (copper about 610 m).
 */

type Entities = Record<string, Entity>;

const N = 8.5e28;
const E = 1.6e-19;
/** Drift speed in mm/s for I amps through A mm². */
const drift = (I: number, Amm2: number) => (I / (N * Amm2 * 1e-6 * E)) * 1000;
const mms = (v: number) => `${v.toFixed(3)} mm/s`;

/** An ellipse as a polygon (the wire's end face). */
function ellipse(cx: number, cy: number, rx: number, ry: number, tone: Tone) {
	const pts: number[] = [];
	for (let k = 0; k < 24; k++) {
		const a = (k / 24) * 2 * Math.PI;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return polygon(pts, { tone, fill: 0.5, width: 1.5 });
}

// ── The wire close-up ───────────────────────────────────────────────────────
const WX = 40;
const WW = 400;

interface WireOpts {
	y: number;
	h: number;
	rows: number[];
	/** Opacity of the free electrons. */
	fade?: number;
	ions?: boolean;
	/** Id prefix for the electrons ('e' top wire, 'f' second wire). */
	id?: string;
	wireId?: string;
}

function wire(o: WireOpts): Entities {
	const id = o.id ?? 'e';
	const out: Entities = {
		[o.wireId ?? 'wire']: rect(WX, o.y, WW, o.h, { tone: 'given', fill: 0.18, width: 2 })
	};
	let k = 0;
	for (const y of o.rows)
		for (let j = 0; j < 7; j++) {
			out[`${id}${k}`] = counter(70 + 56 * j, y, {
				r: 10,
				tone: 'blue',
				text: '−',
				opacity: o.fade ?? 1
			});
			k++;
		}
	if (o.ions)
		for (let j = 0; j < 6; j++)
			out[`n${j}`] = counter(98 + 56 * j, 205, { r: 6, tone: 'muted', opacity: o.fade ?? 1 });
	return out;
}

/** The copper close-up used in steps 1–3 and 8. */
const closeUp = (fade = 1): Entities => ({
	...wire({ y: 160, h: 90, rows: [185, 225], fade, ions: true }),
	wireL: text(240, 136, 'copper wire, close-up', { size: 16, tone: 'muted' })
});

// ── Step 2: zigzag and drift ────────────────────────────────────────────────
const ZIG: [number, number][] = [
	[300, 205],
	[345, 180],
	[320, 235],
	[250, 200],
	[285, 175],
	[340, 225],
	[280, 240],
	[315, 195],
	[304, 205]
];
const SHIFT = 14;

function zigzag(on: boolean) {
	const pts = ZIG.flatMap(([x, y], k) => [x - (on ? SHIFT * k : 0), y]);
	const end = [pts[pts.length - 2]!, pts[pts.length - 1]!] as const;
	const out: Entities = {
		...closeUp(0.25),
		path: polygon(pts, { open: true, tone: 'blue', width: 2 }),
		start: circle(ZIG[0]![0], ZIG[0]![1], 9, { dashed: true, tone: 'muted' }),
		trk: counter(end[0], end[1], { r: 10, tone: 'blue', text: '−' }),
		info: panel(
			465,
			130,
			310,
			['random speed: about $10^6$ m/s', on ? 'voltage on: slow drift' : 'no voltage: no drift'],
			{ size: 17, lineH: 40, highlight: 1 }
		)
	};
	if (on) {
		out.field = segment(300, 100, 420, 100, { width: 3, arrow: 'end', tone: 'accent' });
		out.fieldL = text(440, 100, '$E$', { size: 20, tone: 'accent' });
		out.dr = segment(ZIG[0]![0], 275, end[0], 275, { width: 3, arrow: 'end', tone: 'blue' });
		out.drL = text((ZIG[0]![0] + end[0]) / 2, 298, 'drift', { size: 16, tone: 'blue' });
	}
	return {
		scene: { entities: out },
		metrics: { i: on ? '2 A' : '0 A', area: '1 mm²', vd: '?', r: '?' }
	};
}

// ── Step 3: count at a gate ─────────────────────────────────────────────────
function gate(): Entities {
	return {
		...closeUp(),
		slice: rect(250, 160, 110, 90, { tone: 'accent', fill: 0.22, width: 0 }),
		gate: segment(360, 145, 360, 265, { width: 2.5, dashed: true }),
		gateL: text(392, 136, 'gate', { size: 16 }),
		wireL: text(190, 136, 'copper wire, close-up', { size: 16, tone: 'muted' }),
		vA: segment(250, 275, 360, 275, { width: 1.5, arrow: 'both', tone: 'muted' }),
		vL: text(305, 298, '$v \\times 1$ s', { size: 17 }),
		face: ellipse(WX, 205, 13, 45, 'given'),
		faceL: text(70, 298, 'area $A$', { size: 17 }),
		count: panel(
			465,
			50,
			310,
			[
				'slice of wire: volume $Av$',
				'charge in it: $nAve$',
				'$I = nAev$',
				'$v = \\dfrac{I}{nAe}$',
				'$= \\dfrac{2}{8.5 \\times 10^{28} \\times 10^{-6} \\times 1.6 \\times 10^{-19}}$',
				'$= 1.47 \\times 10^{-4}$ m/s'
			],
			{ title: 'Counting', size: 16, highlight: 5 }
		)
	};
}

// ── Step 4: a thinner wire ──────────────────────────────────────────────────
const V1 = drift(2, 1); // 0.147 mm/s
const V2 = drift(2, 0.5); // 0.294 mm/s

function thinner(revealed: boolean) {
	const out: Entities = {
		...wire({ y: 70, h: 90, rows: [100, 130] }),
		wireL: text(240, 46, '1 mm² across', { size: 16, tone: 'muted' }),
		dr1: segment(260, 182, 220, 182, { width: 3, arrow: 'end', tone: 'blue' }),
		...wire({ y: 260, h: 45, rows: [282], id: 'f', wireId: 'wire2' }),
		wire2L: text(240, 236, '0.5 mm² across', { size: 16, tone: 'muted' }),
		both: text(620, 60, 'both carry 2 A', { size: 18 }),
		t1: text(620, 115, `1 mm²: ${mms(V1)}`, { size: 18 }),
		t2: text(620, 282, revealed ? `0.5 mm²: ${mms(V2)}` : '0.5 mm²: ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) out.dr2 = segment(280, 327, 200, 327, { width: 3, arrow: 'end', tone: 'blue' });
	return {
		scene: { entities: out },
		metrics: { i: '2 A', area: '0.5 mm²', vd: revealed ? mms(V2) : '?', r: '?' }
	};
}

// ── Steps 5–6: a wire of length L ───────────────────────────────────────────
function longWire(tone: Tone, opts: { lenLabel: string; areaLabel: string; field: boolean }) {
	const out: Entities = {
		wire: rect(60, 190, 300, 50, { tone, fill: 0.25, width: 2 }),
		face: ellipse(60, 215, 9, 25, tone),
		faceL: text(40, 160, opts.areaLabel, { size: 16, anchor: 'start' }),
		lenA: segment(60, 268, 360, 268, { width: 1.5, arrow: 'both', tone: 'muted' }),
		lenL: text(210, 292, opts.lenLabel, { size: 17 })
	};
	if (opts.field) {
		out.plus = text(34, 215, '+', { size: 22, tone: 'error' });
		out.minus = text(384, 215, '−', { size: 22, tone: 'blue' });
		out.field = segment(170, 160, 290, 160, { width: 3, arrow: 'end', tone: 'accent' });
		out.fieldL = text(230, 132, '$E = V/L$', { size: 18, tone: 'accent' });
		out.trk = counter(250, 215, { r: 10, tone: 'blue', text: '−' });
		out.trkA = segment(236, 215, 196, 215, { width: 2.5, arrow: 'end', tone: 'blue' });
	}
	return out;
}

type Metal = 'cu' | 'al' | 'nc';
const METALS: Record<Metal, { name: string; rho: string; R: string; use: string; tone: Tone }> = {
	cu: {
		name: 'Copper',
		rho: '1.7 \\times 10^{-8}',
		R: '0.017',
		use: 'used for: house wiring',
		tone: 'given'
	},
	al: {
		name: 'Aluminium',
		rho: '2.7 \\times 10^{-8}',
		R: '0.027',
		use: 'used for: overhead power lines (light)',
		tone: 'muted'
	},
	nc: {
		name: 'Nichrome',
		rho: '1.1 \\times 10^{-6}',
		R: '1.1',
		use: 'used for: heater and toaster coils',
		tone: 'error'
	}
};

function metal(kind: Metal) {
	const m = METALS[kind];
	return {
		scene: {
			entities: {
				...longWire(m.tone, { lenLabel: '1 m', areaLabel: '1 mm² across', field: false }),
				name: text(210, 350, `1 m of ${m.name.toLowerCase()}, 1 mm² across`, { size: 17 }),
				calc: panel(
					420,
					90,
					350,
					[
						`$\\rho = ${m.rho}\\ \\Omega$ m`,
						`$R = \\dfrac{\\rho L}{A} = \\dfrac{${m.rho} \\times 1}{10^{-6}}$`,
						`$R = ${m.R}\\ \\Omega$`,
						m.use
					],
					{ title: m.name, size: 17, lineH: 40, highlight: 2 }
				)
			}
		},
		metrics: { i: '—', area: '1 mm²', vd: '—', r: `${m.R} Ω` }
	};
}

// ── Step 7: design a heater ─────────────────────────────────────────────────
function heater(): Entities {
	const coil: number[] = [];
	for (let k = 0; k <= 32; k++) coil.push(70 + k * 9.375, k % 2 === 0 ? 192 : 248);
	return {
		rod: rect(60, 200, 320, 40, { tone: 'muted', fill: 0.2, width: 1.5 }),
		coil: polygon(coil, { open: true, tone: 'error', width: 2 }),
		coilT: text(220, 160, 'nichrome wire, 0.5 mm thick', { size: 16 }),
		coilB: text(220, 285, 'about 9.4 m of it, coiled up', { size: 16, tone: 'result' }),
		design: panel(
			420,
			70,
			350,
			[
				'$I = P/V = 1000 \\div 230 = 4.35$ A',
				'$R = V/I = 230 \\div 4.35 = 52.9\\ \\Omega$',
				'$A = \\pi r^2 = 1.96 \\times 10^{-7}\\ \\text{m}^2$',
				'$L = \\dfrac{RA}{\\rho} = \\dfrac{52.9 \\times 1.96 \\times 10^{-7}}{1.1 \\times 10^{-6}}$',
				'$L = 9.4$ m',
				'copper would need about 610 m'
			],
			{ title: '1000 W heater on 230 V', size: 16, highlight: 4 }
		)
	};
}

const lesson: LessonInput = {
	id: 'resistivity-and-drift',
	title: 'Drift velocity and resistivity',
	summary:
		'The electrons carrying 2 A through a wire crawl along at about a seventh of a millimetre each second. Work out that speed from scratch, and see how it leads to the resistance of any wire.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['resistance-and-ohms-law', 'electric-field'],
	metrics: [
		{ key: 'i', label: 'Current I' },
		{ key: 'area', label: 'Area A' },
		{ key: 'vd', label: 'Drift speed' },
		{ key: 'r', label: 'Resistance R' }
	],
	goals: [
		{
			text: 'Picture the fast random motion of free electrons and the slow drift a field adds',
			step: 2
		},
		{ text: 'Derive $I = nAev$ and use it to find a drift speed', step: 3 },
		{
			text: 'Predict that a thinner wire carrying the same current has a faster drift',
			step: 4
		},
		{ text: 'Derive $R = \\rho L/A$ with $\\rho = m/(ne^2\\tau)$', step: 5 },
		{
			text: 'Tell resistance from resistivity, and compare copper, aluminium and nichrome',
			step: 6
		},
		{ text: 'Use $R = \\rho L/A$ to design a heater element', step: 7 }
	],
	steps: [
		{
			short: 'A crawling current',
			chapter: 'problem',
			title: 'How fast do the electrons move?',
			body: [
				'A lamp takes 2 A through a copper wire 1 mm² across, like the wiring in your walls. The wire is packed with <b>free electrons</b> that can wander through the metal, between fixed copper ions.',
				'How fast do the electrons move along the wire to carry 2 A? And what decides how much the wire resists them?'
			],
			callout: {
				kind: 'concept',
				text: 'Copper has about $8.5 \\times 10^{28}$ free electrons in every cubic metre: one for each atom.'
			},
			changes: ['+ close-up of a copper wire', '+ free electrons and ions', '+ the questions'],
			metrics: { i: '2 A', area: '1 mm²', vd: '?', r: '?' },
			scene: {
				entities: {
					...closeUp(),
					q0: text(620, 150, '2 A in a wire 1 mm² across', { size: 18 }),
					q1: text(620, 200, 'Drift speed of the electrons: ?', { size: 17, tone: 'unknown' }),
					q2: text(620, 240, 'What sets its resistance: ?', { size: 17, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Zigzag and drift',
			chapter: 'explore',
			title: 'A fast dance with a slow drift',
			body: [
				'Even with no voltage, the free electrons dash about at around $10^6$ m/s, bouncing off the vibrating ions. But they go every way equally, so on average they get nowhere: no current.',
				'Switch the voltage on. The field pushes every electron the opposite way to $E$ (it is negative). Between bumps each one gains a little speed that way, then loses it in the next bump. The result is a slow <b>drift</b> on top of the dance.'
			],
			callout: {
				kind: 'tip',
				text: 'The drift is drawn far bigger than real. The random speed is billions of times larger.'
			},
			changes: [
				'~ electrons fade, one is tracked',
				'+ its zigzag path',
				'+ switch: voltage off or on'
			],
			metrics: zigzag(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'field',
				label: 'Voltage',
				value: 'off',
				options: [
					{ value: 'off', label: 'No voltage' },
					{ value: 'on', label: 'Voltage on' }
				]
			},
			scene: zigzag(false).scene,
			live: (v) => zigzag(String(v.field) === 'on')
		},
		{
			short: 'Count at a gate',
			chapter: 'derive',
			title: '$I = nAev$',
			body: [
				'In one second every electron drifts a distance $v$. So the electrons that pass the gate in one second are the ones that started within $v$ of it: a slice of wire with volume $A \\times v$, holding $nAv$ electrons and charge $nAve$. That is the current: <b>$I = nAev$</b>.',
				'For 2 A in 1 mm² of copper: $v = 1.47 \\times 10^{-4}$ m/s, <b>0.147 mm each second</b>. To drift one metre takes almost two hours.'
			],
			callout: {
				kind: 'insight',
				text: 'So why does the lamp light at once? The wire is already full of electrons, and the field that pushes them spreads along it at nearly the speed of light, so they all start drifting together.'
			},
			changes: ['− the zigzag', '+ a counting gate and the slice of wire', '+ $I = nAev$'],
			metrics: { i: '2 A', area: '1 mm²', vd: mms(V1), r: '?' },
			scene: { entities: gate() }
		},
		{
			short: 'A thinner wire',
			chapter: 'predict',
			title: 'Same current, half the area',
			body: [
				'The same 2 A flows through a copper wire with half the cross-section, 0.5 mm². How fast do its electrons drift?'
			],
			revealBody: [
				'<b>Twice as fast: 0.294 mm/s.</b> The same charge must pass every second through half the area, and the density of free electrons $n$ is the same copper value. From $v = I/(nAe)$, halving $A$ doubles $v$, like a river speeding up where it narrows.'
			],
			changes: [
				'~ the wire moves up',
				'+ a thinner wire',
				'~ (after you answer) its drift arrow, twice as long'
			],
			metrics: thinner(false).metrics,
			predict: {
				question: 'In the 0.5 mm² wire, the electrons drift…',
				choices: [
					{
						text: 'slower: a thinner wire holds them back more',
						hint: 'The current is fixed at 2 A. The same charge has to get through every second, through a narrower space.'
					},
					{
						text: 'at the same speed: it is the same copper',
						hint: 'Same copper means the same $n$. But $I = nAev$ has $A$ in it: if $A$ halves while $I$ stays, something else must double.'
					},
					{ text: 'twice as fast', correct: true }
				]
			},
			scene: thinner(false).scene,
			live: ({ revealed }) => thinner(revealed === true)
		},
		{
			short: 'Bumps make resistance',
			chapter: 'derive',
			title: 'Why $R = \\rho L/A$',
			body: [
				'A voltage $V$ across a wire of length $L$ makes a field $E = V/L$ inside it. Each electron accelerates at $eE/m$, but only for the short time $\\tau$ (tau) between bumps, so its drift speed is $v = eE\\tau/m$.',
				'Put that into $I = nAev$. The current comes out proportional to $V$ (Ohm’s law), and $R = V/I = \\rho\\,\\dfrac{L}{A}$. The <b>resistivity</b> $\\rho = \\dfrac{m}{ne^2\\tau}$ depends only on the material: how many free electrons it has, and how often they bump.'
			],
			callout: {
				kind: 'concept',
				text: 'For copper, $\\tau$ is about $2.5 \\times 10^{-14}$ s. Heat the wire and its ions vibrate harder, so the bumps come sooner, $\\tau$ falls and $\\rho$ rises. That is why a filament bulb’s resistance grows as it glows.'
			},
			changes: ['− the two wires', '+ a wire of length L across a voltage', '+ the derivation'],
			metrics: { i: '2 A', area: '1 mm²', vd: mms(V1), r: 'ρL/A' },
			scene: {
				entities: {
					...longWire('given', { lenLabel: '$L$', areaLabel: 'area $A$', field: true }),
					why: panel(
						420,
						60,
						350,
						[
							'field: $E = \\dfrac{V}{L}$',
							'between bumps: $v = \\dfrac{eE\\tau}{m}$',
							'$I = nAev = \\dfrac{ne^2\\tau}{m}\\,\\dfrac{A}{L}\\,V$',
							'$R = \\dfrac{V}{I} = \\dfrac{m}{ne^2\\tau}\\,\\dfrac{L}{A}$',
							'$R = \\rho\\,\\dfrac{L}{A}$, with $\\rho = \\dfrac{m}{ne^2\\tau}$'
						],
						{ title: 'From drift to resistance', size: 16, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Three metals',
			chapter: 'explore',
			title: 'Resistance and resistivity are different',
			body: [
				'Switch between three metals, each a 1 m wire, 1 mm² across. Copper resists least: 0.017 Ω. Aluminium is a little worse but much lighter, so it is used for overhead power lines. Nichrome, an alloy of nickel and chromium, has about 65 times the resistivity of copper: 1.1 Ω. It is used where you <b>want</b> heat.'
			],
			callout: {
				kind: 'warn',
				text: 'Resistance belongs to one particular wire; resistivity belongs to the material. Cut the copper wire in half and its resistance halves, but its resistivity is still $1.7 \\times 10^{-8}\\ \\Omega$ m. The unit of $\\rho$ is the ohm metre (Ω m), not the ohm.'
			},
			changes: ['− the derivation', '~ the wire is 1 m long', '+ three metals to switch between'],
			metrics: metal('cu').metrics,
			interact: {
				kind: 'toggle',
				key: 'metal',
				label: 'Metal',
				value: 'cu',
				options: [
					{ value: 'cu', label: 'Copper' },
					{ value: 'al', label: 'Aluminium' },
					{ value: 'nc', label: 'Nichrome' }
				]
			},
			scene: metal('cu').scene,
			live: (v) => {
				const k = String(v.metal);
				return metal(k === 'al' || k === 'nc' ? k : 'cu');
			}
		},
		{
			short: 'Design a heater',
			chapter: 'technique',
			title: 'How long is a heater’s wire?',
			body: [
				'A 1000 W room heater runs on the 230 V mains. It takes $1000 \\div 230 = 4.35$ A, so its element needs $R = 230 \\div 4.35 = 52.9\\ \\Omega$.',
				'Make it from nichrome wire 0.5 mm across. Rearrange $R = \\rho L/A$ to $L = RA/\\rho$: you need <b>9.4 m</b>, coiled tightly round a rod. In copper you would need about 610 m, which is why heaters use nichrome.'
			],
			callout: {
				kind: 'tip',
				text: 'Change everything to metres first: 0.5 mm across means a radius of $0.25 \\times 10^{-3}$ m, and 1 mm² is $10^{-6}$ m².'
			},
			changes: ['− the straight wire', '+ a coiled heater element', '+ the design working'],
			metrics: { i: '4.35 A', area: '0.196 mm²', vd: '—', r: '52.9 Ω' },
			scene: { entities: heater() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Free electrons dash about at around $10^6$ m/s; a field adds a slow <b>drift</b> against $E$.</li><li>$I = nAev$: for 2 A in 1 mm² of copper, $v = 0.147$ mm/s. Thinner wire, same current: faster drift.</li><li>Between bumps an electron gains $v = eE\\tau/m$. This gives Ohm’s law and $R = \\rho\\,\\dfrac{L}{A}$.</li><li><b>Resistivity</b> $\\rho = m/(ne^2\\tau)$ belongs to the material, in Ω m. Copper $1.7 \\times 10^{-8}$, nichrome $1.1 \\times 10^{-6}$.</li><li>Hotter metal: more bumps, higher $\\rho$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a real battery has resistance inside it too. Why does a car’s headlight dim when the starter motor turns?'
			},
			changes: ['− the heater', '+ the rules'],
			metrics: { i: '2 A', area: '1 mm²', vd: mms(V1), r: 'ρL/A' },
			scene: {
				entities: {
					...closeUp(),
					dr: segment(260, 275, 200, 275, { width: 3, arrow: 'end', tone: 'blue' }),
					drL: text(230, 298, 'drift', { size: 16, tone: 'blue' }),
					rules: panel(
						465,
						60,
						310,
						[
							'$I = nAev$',
							'$v = \\dfrac{eE\\tau}{m}$',
							'$R = \\rho\\,\\dfrac{L}{A}$',
							'$\\rho = \\dfrac{m}{ne^2\\tau}$, in Ω m',
							'hotter metal: higher $\\rho$'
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
			question:
				'You cut a nichrome wire in half. What happens to one half’s resistance and resistivity?',
			choices: [
				{ text: 'both halve' },
				{ text: 'the resistance halves; the resistivity stays the same', correct: true },
				{ text: 'the resistivity halves; the resistance stays the same' },
				{ text: 'neither changes' }
			],
			explain:
				'$R = \\rho L/A$, so half the length gives half the resistance. Resistivity $\\rho$ belongs to the material, so it doesn’t change.'
		},
		{
			kind: 'number',
			question:
				'A copper wire is 10 m long with a cross-section of 1 mm² ($10^{-6}$ m²). Copper’s resistivity is $1.7 \\times 10^{-8}$ Ω m. What is its resistance?',
			answer: 0.17,
			tolerance: 0.005,
			unit: 'Ω',
			explain:
				'$R = \\rho\\dfrac{L}{A} = 1.7 \\times 10^{-8} \\times \\dfrac{10}{10^{-6}} = 0.17$ Ω.'
		}
	]
};

export default lesson;
