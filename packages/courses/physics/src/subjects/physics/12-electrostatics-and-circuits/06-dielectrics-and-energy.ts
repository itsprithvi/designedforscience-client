import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-electrostatics-and-circuits/06-dielectrics-and-energy.md
 * The capacitor is drawn as in `capacitors`: two tall dark rects (pL, pR),
 * charge dots c0…/d0… on the inner faces, field arrows e0…; wires are
 * segments broken around each part. The dielectric is a teal rect (slab)
 * that slides into the gap; polarised molecules are pairs of small blue and
 * red counters (mN0…, mP0…).
 *
 * Flash: 100 μF at 300 V: Q = 0.03 C, U = ½QV = 4.5 J (QV = 9 J).
 * U = ½CV²: 150 V → 1.125 J. Dielectric demo: C₀ = 100 pF at 10 V, Q = 1 nC,
 * U = 5 nJ; glass κ = 5 with the battery removed → 2 V, 500 pF, 1 nJ.
 * Battery joined at 10 V: C = 100κ pF, Q = κ nC, U = 5κ nJ.
 */

type Entities = Record<string, Entity>;

const W = 2.5;
const T = 150;
const PLX = 172;
const PRX = 298;
const PTOP = 50;
const PH = 200;

const plates = (): Entities => ({
	pL: rect(PLX, PTOP, 10, PH, { tone: 'ink', fill: 0.75, width: 1 }),
	pR: rect(PRX, PTOP, 10, PH, { tone: 'ink', fill: 0.75, width: 1 })
});

/** n dots on each plate's inner face, labels above, and `arrows` field arrows across the gap. */
function charges(n: number, qLabel: [string, string] | null, arrows: number[]): Entities {
	const out: Entities = {};
	for (let k = 0; k < n; k++) {
		const y = T + (k - (n - 1) / 2) * 16;
		out[`c${k}`] = counter(PLX + 22, y, { r: 6, tone: 'error' });
		out[`d${k}`] = counter(PRX - 12, y, { r: 6, tone: 'blue' });
	}
	if (qLabel) {
		out.qL = text(PLX + 5, 30, qLabel[0], { size: 16, tone: 'error' });
		out.qR = text(PRX + 5, 30, qLabel[1], { size: 16, tone: 'blue' });
	}
	arrows.forEach((y, k) => {
		out[`e${k}`] = segment(PLX + 36, y, PRX - 26, y, { width: 2, arrow: 'end', tone: 'accent' });
	});
	return out;
}

const THREE = [T - 60, T, T + 60];
const FIVE = [70, 110, 150, 190, 230];
const ONE = [132];

/** "0.015", "0.03" */
const coul = (q: number) => String(Number(q.toFixed(4)));
/** "1.125", "4.5" */
const joules = (u: number) => `${Number(u.toFixed(3))} J`;

// ── Steps 1–2: the camera flash ─────────────────────────────────────────────
function flash(): Entities {
	return {
		...plates(),
		...charges(12, ['+0.03 C', '−0.03 C'], THREE),
		capL: text(240, 285, '100 μF, 300 V', { size: 16 }),
		wL0: segment(PLX, T, 90, T, { width: W }),
		wL1: segment(90, T, 90, 370, { width: W }),
		wB0: segment(90, 370, 220, 370, { width: W }),
		btnA: counter(220, 370, { r: 4, tone: 'ink' }),
		btnB: counter(262, 370, { r: 4, tone: 'ink' }),
		btn: segment(220, 370, 256, 346, { width: 3 }),
		btnL: text(240, 405, 'button', { size: 15, tone: 'muted' }),
		wB1: segment(262, 370, 392, 370, { width: W }),
		wR0: segment(PRX + 10, T, 392, T, { width: W }),
		wR1: segment(392, T, 392, 190, { width: W }),
		tube: rect(380, 190, 24, 80, { tone: 'given', fill: 0.35, width: 2 }),
		tubeL: text(418, 230, 'flash tube', { size: 15, anchor: 'start', tone: 'muted' }),
		wR2: segment(392, 270, 392, 370, { width: W })
	};
}

function charge(revealed: boolean) {
	return {
		scene: {
			entities: {
				...flash(),
				t1: text(640, 150, '$Q = 0.03$ C at 300 V', { size: 19 }),
				t2: text(640, 200, revealed ? '$U = \\tfrac12 QV = 4.5$ J' : 'Energy stored: ? J', {
					size: 19,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: { c: '100 μF', v: '300 V', q: '0.03 C', u: revealed ? '4.5 J' : '?' }
	};
}

// ── Step 3: energy = area ───────────────────────────────────────────────────
const GV: Frame = { x: 90, y: 60, w: 330, h: 300, xmin: 0, xmax: 0.03, ymin: 0, ymax: 300 };

function area(): Entities {
	return {
		graph: axes(GV, {
			xstep: 0.01,
			ystep: 50,
			xlabel: 'charge moved Q (C)',
			ylabel: 'voltage V (V)'
		}),
		tri: polygon([0, 0, 0.03, 0, 0.03, 300], { frame: GV, tone: 'accent', fill: 0.22, width: 1 }),
		line: plot(GV, [0, 0, 0.03, 300], { tone: 'accent', width: 3 }),
		strip: polygon([0.0142, 0, 0.0158, 0, 0.0158, 150, 0.0142, 150], {
			frame: GV,
			tone: 'result',
			fill: 0.8,
			width: 1
		}),
		stripP: segment(sx(GV, 0.0135), sy(GV, 215), sx(GV, 0.015), sy(GV, 158), {
			width: 1.5,
			tone: 'muted'
		}),
		stripL: text(sx(GV, 0.0135), sy(GV, 232), 'small bit: $V\\,\\Delta Q$', {
			size: 16,
			anchor: 'end'
		}),
		work: panel(
			470,
			70,
			300,
			[
				'each bit $\\Delta Q$ needs $V\\,\\Delta Q$',
				'total = area of the triangle',
				'$U = \\tfrac12 QV$',
				'$= \\tfrac12 \\times 0.03 \\times 300 = 4.5\\ \\text{J}$',
				'$U = \\tfrac12 CV^2 = \\dfrac{Q^2}{2C}$'
			],
			{ title: 'Energy = area', size: 17, highlight: 3 }
		)
	};
}

// ── Step 4: turn up the volts ───────────────────────────────────────────────
const GU: Frame = { x: 480, y: 70, w: 270, h: 270, xmin: 0, xmax: 300, ymin: 0, ymax: 5 };
const energy = (V: number) => 0.5 * 100e-6 * V * V;

function volts(V: number) {
	const q = 1e-4 * V;
	const u = energy(V);
	return {
		scene: {
			entities: {
				...plates(),
				...charges(
					V / 25,
					V > 0 ? [`+${coul(q)} C`, `−${coul(q)} C`] : ['0 C', '0 C'],
					V > 0 ? THREE : []
				),
				capL: text(240, 285, `${V} V`, { size: 16 }),
				graph: axes(GU, { xstep: 50, ystep: 1, xlabel: 'voltage (V)', ylabel: 'energy (J)' }),
				curve: plot(GU, sample(GU, energy, 60, 0, 300), { tone: 'accent', width: 3 }),
				now: point(GU, V, u, { tone: 'result', guides: true }),
				read: text(615, 410, `${V} V → ${joules(u)}`, { size: 19, tone: 'result' })
			}
		},
		metrics: { c: '100 μF', v: `${V} V`, q: `${coul(q)} C`, u: joules(u) }
	};
}

// ── Steps 5–8: the dielectric ───────────────────────────────────────────────
const SLAB_IN = 202;

/** The glass slab at x, with polarised molecules when it is in the gap. */
function slab(x: number, label: string, molecules: boolean): Entities {
	const out: Entities = {
		slab: rect(x, 60, 76, 180, { tone: 'teal', fill: 0.3, width: 1.5 }),
		slabL: text(x + 38, 268, label, { size: 16, tone: 'teal' })
	};
	if (molecules) {
		let k = 0;
		for (const y of [80, 115, 150, 185, 220])
			for (const mx of [x + 18, x + 48]) {
				out[`mN${k}`] = counter(mx, y, { r: 5, tone: 'blue' });
				out[`mP${k}`] = counter(mx + 10, y, { r: 5, tone: 'error' });
				k++;
			}
	}
	return out;
}

const NC: [string, string] = ['+1 nC', '−1 nC'];

/** Voltmeter below the plates, with its reading. */
function voltmeter(read: string, revealed: boolean): Entities {
	return {
		vmA: segment(177, 250, 177, 330, { width: 1.8 }),
		vmB: segment(177, 330, 222, 330, { width: 1.8 }),
		vmC: segment(303, 250, 303, 330, { width: 1.8 }),
		vmD: segment(303, 330, 258, 330, { width: 1.8 }),
		vm: circle(240, 330, 18, { tone: 'ink' }),
		vmV: text(240, 330, 'V', { size: 17 }),
		vmR: text(240, 375, read, { size: 18, tone: revealed ? 'result' : 'ink' })
	};
}

function glass(revealed: boolean) {
	const out: Entities = {
		...plates(),
		...charges(10, NC, revealed ? ONE : FIVE),
		...slab(revealed ? SLAB_IN : 330, 'glass, κ = 5', revealed),
		...voltmeter(revealed ? '2 V' : '10 V', revealed),
		r1: text(610, 130, 'battery removed: Q stays 1 nC', { size: 17 }),
		r2: text(610, 170, revealed ? 'voltmeter: 2 V' : 'voltmeter: 10 V', {
			size: 17,
			tone: revealed ? 'result' : 'ink'
		}),
		r3: text(610, 210, revealed ? 'glass fills the gap' : 'slide the glass in', {
			size: 17,
			tone: 'muted'
		})
	};
	return {
		scene: { entities: out },
		metrics: revealed
			? { c: '500 pF', v: '2 V', q: '1 nC', u: '1 nJ' }
			: { c: '100 pF', v: '10 V', q: '1 nC', u: '5 nJ' }
	};
}

/** Plates with the glass in, polarised (steps 6 and 8). */
const filled = (): Entities => ({
	...plates(),
	...charges(10, NC, ONE),
	...slab(SLAB_IN, 'glass, κ = 5', true)
});

// ── Step 7: different fillings ──────────────────────────────────────────────
type Fill = 'air' | 'poly' | 'glass' | 'water';
const FILLS: Record<Fill, { name: string; k: number }> = {
	air: { name: 'Air', k: 1 },
	poly: { name: 'Polythene', k: 2.3 },
	glass: { name: 'Glass', k: 5 },
	water: { name: 'Pure water', k: 80 }
};

function fillings(kind: Fill) {
	const { name, k } = FILLS[kind];
	const C = Math.round(100 * k);
	const U = Number((5 * k).toFixed(1));
	const out: Entities = {
		...plates(),
		qL: text(PLX + 5, 30, '+Q', { size: 16, tone: 'error' }),
		qR: text(PRX + 5, 30, '−Q', { size: 16, tone: 'blue' }),
		wL0: segment(PLX, T, 90, T, { width: W }),
		wL1: segment(90, T, 90, 370, { width: W }),
		wB0: segment(90, 370, 232, 370, { width: W }),
		cellP: segment(232, 345, 232, 395, { width: 3 }),
		cellN: segment(248, 358, 248, 382, { width: 7 }),
		wB1: segment(248, 370, 392, 370, { width: W }),
		wR0: segment(PRX + 10, T, 392, T, { width: W }),
		wR1: segment(392, T, 392, 370, { width: W }),
		cellL: text(240, 418, '10 V', { size: 16 }),
		info: panel(
			450,
			100,
			320,
			[
				`$\\kappa$ = ${k}`,
				`$C = \\kappa C_0 = ${C}$ pF`,
				`$Q = CV = ${k}$ nC`,
				`$U = \\tfrac12 CV^2 = ${U}$ nJ`
			],
			{ title: name, size: 18, lineH: 40, highlight: 1 }
		)
	};
	if (kind !== 'air')
		out.slab = rect(SLAB_IN, 60, 76, 180, {
			tone: kind === 'water' ? 'blue' : kind === 'poly' ? 'muted' : 'teal',
			fill: 0.3,
			width: 1.5
		});
	out.slabL = text(240, 268, `${name.toLowerCase()}, κ = ${k}`, {
		size: 16,
		tone: kind === 'air' ? 'muted' : 'teal'
	});
	return {
		scene: { entities: out },
		metrics: { c: `${C} pF`, v: '10 V', q: `${k} nC`, u: `${U} nJ` }
	};
}

const lesson: LessonInput = {
	id: 'dielectrics-and-energy',
	title: 'Dielectrics and the energy in a capacitor',
	summary:
		'A camera flash stores a few joules in a capacitor and lets them go in a thousandth of a second. Find how much energy a capacitor holds, and why slipping glass between its plates changes everything.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['capacitors'],
	metrics: [
		{ key: 'c', label: 'Capacitance C' },
		{ key: 'v', label: 'Voltage V' },
		{ key: 'q', label: 'Charge Q' },
		{ key: 'u', label: 'Energy U' }
	],
	goals: [
		{ text: 'Predict that the energy stored is $\\tfrac12 QV$, not $QV$', step: 2 },
		{
			text: 'Derive $U = \\tfrac12 QV = \\tfrac12 CV^2$ from the area under the voltage–charge graph',
			step: 3
		},
		{ text: 'See that doubling the voltage gives four times the energy', step: 4 },
		{
			text: 'Predict and explain how a dielectric lowers the voltage and raises the capacitance by $\\kappa$',
			step: 6
		},
		{ text: 'Compare dielectrics, and know that each has a breakdown limit', step: 7 }
	],
	steps: [
		{
			short: 'A camera flash',
			chapter: 'problem',
			title: 'How much energy does the flash hold?',
			body: [
				'A camera flash has a <b>100 μF capacitor</b>. A small battery and a circuit charge it to <b>300 V</b>. Press the button and it empties through a flash tube in about a thousandth of a second.',
				'From the last lesson: each plate holds $Q = CV = 100\\ \\mu\\text{F} \\times 300\\ \\text{V} = 0.03$ C. How much energy is stored, ready to make the flash?'
			],
			callout: {
				kind: 'concept',
				text: 'Energy is measured in joules (J). Moving 1 C of charge across 1 V takes 1 J of work.'
			},
			changes: ['+ charged capacitor, flash tube and button', '+ the question'],
			metrics: { c: '100 μF', v: '300 V', q: '0.03 C', u: '?' },
			scene: {
				entities: {
					...flash(),
					t1: text(640, 150, '100 μF charged to 300 V', { size: 19 }),
					t2: text(640, 190, 'empties in 1 ms', { size: 17, tone: 'muted' }),
					t3: text(640, 240, 'Energy stored: ? J', { size: 19, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Charge times volts?',
			chapter: 'predict',
			title: 'Is it charge × voltage?',
			body: [
				'Charging moved 0.03 C from one plate to the other, and the capacitor ends at 300 V. How much energy is stored?'
			],
			revealBody: [
				'<b>4.5 J, half of $QV$.</b> The first bit of charge was moved when the plates were empty, across almost 0 V, so it cost almost nothing. Only the very last bit had to cross the full 300 V. On average, the charge crossed 150 V: $0.03 \\times 150 = 4.5$ J.'
			],
			callout: {
				kind: 'warn',
				text: '$QV$ is the energy for charge $Q$ moved across a <b>fixed</b> voltage $V$. Filling a capacitor is different: the voltage climbs from 0 to $V$ as you go, so the energy is $\\tfrac12 QV$.'
			},
			changes: ['~ (after you answer) the energy fills in'],
			metrics: charge(false).metrics,
			predict: {
				question: 'The energy stored is…',
				choices: [
					{
						text: '9 J: $Q \\times V = 0.03 \\times 300$',
						hint: 'That would be true if every bit of charge crossed the full 300 V. But when charging starts, the plates are at 0 V.'
					},
					{ text: '4.5 J: half of that', correct: true },
					{
						text: '0 J: a capacitor stores charge, not energy',
						hint: 'The total charge is zero (+Q and −Q). Yet the flash gets its light from somewhere: work was done pulling + and − apart.'
					}
				]
			},
			scene: charge(false).scene,
			live: ({ revealed }) => charge(revealed === true)
		},
		{
			short: 'The area',
			chapter: 'derive',
			title: 'Energy = area under the graph',
			body: [
				'The voltage rises in step with the charge: $V = Q/C$, a straight line. To move one more small bit of charge $\\Delta Q$ across the plates at voltage $V$ takes energy $V\\,\\Delta Q$: the area of one thin strip under the line.',
				'Add up all the strips and you get the <b>area of the triangle</b>: $U = \\tfrac12 QV$. Put in $Q = CV$ to get $U = \\tfrac12 CV^2$, or $V = Q/C$ to get $U = \\dfrac{Q^2}{2C}$.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: $\\text{F} \\times \\text{V}^2 = \\dfrac{\\text{C}}{\\text{V}} \\times \\text{V}^2 = \\text{C V} = \\text{J}$.'
			},
			changes: ['− the flash circuit', '+ voltage–charge graph', '+ the shaded triangle'],
			metrics: { c: '100 μF', v: '300 V', q: '0.03 C', u: '4.5 J' },
			scene: { entities: area() }
		},
		{
			short: 'Turn up the volts',
			chapter: 'explore',
			title: 'Twice the voltage, four times the energy',
			body: [
				'Drag the voltage. At 150 V the capacitor holds 1.125 J; at 300 V, 4.5 J. <b>Twice the voltage, four times the energy</b>, because $U = \\tfrac12 CV^2$ has $V$ squared: twice the charge, each bit pushed across twice the voltage on average.',
				'That is why flash circuits charge to hundreds of volts.'
			],
			callout: {
				kind: 'insight',
				text: 'The energy lives in the electric field between the plates: every cubic metre of field holds $\\tfrac12 \\varepsilon_0 E^2$ joules. Empty the capacitor and the field, and its energy, are gone.'
			},
			changes: ['− the triangle', '+ energy against voltage', '+ voltage slider'],
			metrics: volts(300).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'V', label: 'Voltage (V)', min: 0, max: 300, step: 50, value: 300 }]
			},
			scene: volts(300).scene,
			live: (v) => volts(Number(v.V))
		},
		{
			short: 'Slide in glass',
			chapter: 'predict',
			title: 'What does the voltmeter do?',
			body: [
				'Charge the 100 pF capacitor to 10 V, then take the battery away. Each plate keeps its 1 nC: there is nowhere for it to go. Now slide a slab of glass into the gap, filling it. What happens to the voltmeter’s reading?'
			],
			revealBody: [
				'<b>It falls to 2 V</b>, a fifth of 10 V. The charge is the same, the voltage is 5 times smaller, so $C = Q/V$ is <b>5 times bigger</b>: 500 pF. Glass has a <b>dielectric constant</b> $\\kappa = 5$.'
			],
			changes: [
				'+ voltmeter, no battery',
				'+ glass slab',
				'~ (after you answer) the slab slides in'
			],
			metrics: glass(false).metrics,
			predict: {
				question: 'With the glass in the gap, the voltmeter reads…',
				choices: [
					{
						text: '10 V: the charge hasn’t changed',
						hint: 'The charge is the same, but the glass changes the field between the plates, and $V = Ed$.'
					},
					{
						text: 'more than 10 V: the glass blocks the field and pushes back',
						hint: 'The glass does not push the charge back. Its molecules partly cancel the field instead.'
					},
					{ text: 'less than 10 V', correct: true },
					{
						text: '0 V: charge leaks across through the glass',
						hint: 'Glass is an insulator: no charge crosses it. The plates keep their 1 nC.'
					}
				]
			},
			scene: glass(false).scene,
			live: ({ revealed }) => glass(revealed === true)
		},
		{
			short: 'Molecules line up',
			chapter: 'derive',
			title: 'Why the field gets weaker',
			body: [
				'The field tugs on every molecule in the glass. Its electrons shift a little towards the + plate, so each molecule becomes a tiny stretched pair: − end towards the + plate, + end towards the − plate. These are called <b>polarised</b> molecules.',
				'At the glass’s surfaces the stretched ends add up to a layer of charge facing each plate, and it cancels part of the plates’ field. The field inside is $\\kappa$ times weaker, so $V = Ed$ is $\\kappa$ times smaller and $C = \\kappa\\,\\dfrac{\\varepsilon_0 A}{d}$.'
			],
			callout: {
				kind: 'insight',
				text: 'The energy dropped too, from $\\dfrac{Q^2}{2C} = 5$ nJ to 1 nJ. The missing 4 nJ went into pulling the glass in: the plates’ charges attract its polarised molecules.'
			},
			changes: ['− voltmeter', '+ polarised molecules explained', '+ $C = \\kappa C_0$'],
			metrics: { c: '500 pF', v: '2 V', q: '1 nC', u: '1 nJ' },
			scene: {
				entities: {
					...filled(),
					why: panel(
						440,
						60,
						330,
						[
							'$-$ ends face the $+$ plate',
							'field inside: $E = E_0/\\kappa$',
							'$V = Ed = 10\\ \\text{V} \\div 5 = 2\\ \\text{V}$',
							'$C = \\kappa C_0 = \\dfrac{\\kappa \\varepsilon_0 A}{d}$',
							'$C = 5 \\times 100\\ \\text{pF} = 500\\ \\text{pF}$'
						],
						{ title: 'Dielectric, $\\kappa = 5$', size: 16, lineH: 38, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Different fillings',
			chapter: 'explore',
			title: 'Comparing dielectrics, battery joined',
			body: [
				'Now keep the battery joined, so the voltage stays at 10 V. A dielectric still multiplies $C$ by $\\kappa$, so the battery pushes $\\kappa$ times as much charge on: 5 nC with glass instead of 1 nC.',
				'With the voltage fixed, the energy $\\tfrac12 CV^2$ grows by $\\kappa$ too. That is why real capacitors are filled with plastic film, paper soaked in oil, or ceramics with large $\\kappa$.'
			],
			callout: {
				kind: 'warn',
				text: 'A dielectric is an insulator, but every insulator has a limit. Air sparks across at about 3 kV per mm ($3 \\times 10^6$ V/m). A good dielectric raises $C$ and also lets the capacitor take a bigger voltage before a spark breaks through.'
			},
			changes: ['− the polarised close-up', '+ 10 V cell', '+ four fillings to switch between'],
			metrics: fillings('air').metrics,
			interact: {
				kind: 'toggle',
				key: 'fill',
				label: 'Filling',
				value: 'air',
				options: [
					{ value: 'air', label: 'Air' },
					{ value: 'poly', label: 'Polythene' },
					{ value: 'glass', label: 'Glass' },
					{ value: 'water', label: 'Pure water' }
				]
			},
			scene: fillings('air').scene,
			live: (v) => {
				const k = String(v.fill);
				return fillings(k === 'poly' || k === 'glass' || k === 'water' ? k : 'air');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Charging a capacitor stores <b>energy</b>: $U = \\tfrac12 QV = \\tfrac12 CV^2 = \\dfrac{Q^2}{2C}$, the area under the voltage–charge graph.</li><li>It is half of $QV$ because the voltage rises from 0 as the charge goes on.</li><li>Twice the voltage, four times the energy. The energy is stored in the field.</li><li>A <b>dielectric</b> is polarised by the field and weakens it by a factor $\\kappa$: $C = \\kappa\\varepsilon_0 A/d$.</li><li>Fixed charge: $V$ falls by $\\kappa$. Fixed voltage: $Q$ rises by $\\kappa$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: from charges sitting still on plates to charges moving through a wire. How fast do electrons really drift?'
			},
			changes: ['− the cell', '+ the rules'],
			metrics: { c: '500 pF', v: '2 V', q: '1 nC', u: '1 nJ' },
			scene: {
				entities: {
					...filled(),
					rules: panel(
						440,
						60,
						330,
						[
							'$U = \\tfrac12 QV = \\tfrac12 CV^2$',
							'2 × the voltage → 4 × the energy',
							'$C = \\kappa \\varepsilon_0 A/d$',
							'fixed $Q$: $V$ falls by $\\kappa$',
							'fixed $V$: $Q$ rises by $\\kappa$'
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
				'A charged capacitor is emptied and recharged to <b>half</b> its old voltage. The energy it stores becomes…',
			choices: [
				{ text: 'half as much' },
				{ text: 'the same' },
				{ text: 'a quarter as much', correct: true },
				{ text: 'twice as much' }
			],
			explain:
				'$U = \\tfrac12 CV^2$ has $V$ squared: half the voltage gives $(\\tfrac12)^2 = \\tfrac14$ of the energy.'
		},
		{
			kind: 'number',
			question: 'A 200 μF capacitor is charged to 100 V. How much energy does it store?',
			answer: 1,
			tolerance: 0.01,
			unit: 'J',
			explain: '$U = \\tfrac12 CV^2 = \\tfrac12 \\times 200 \\times 10^{-6} \\times 100^2 = 1$ J.'
		}
	]
};

export default lesson;
