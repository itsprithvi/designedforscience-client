import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/03-voltage.md
 * No physics kit yet: the circuit is the same rectangle of segment wires as
 * in `current` (cell = long thin + / short thick − segments, bulb = circle
 * with a cross and an amber glow). Voltmeters are circles with "V" whose
 * leads are segments ending in small dots on the wire. Charge packets are
 * "1 C" counters with a text tag for the energy they carry.
 *
 * Numbers: 3 J ÷ 2 C = 1.5 V; n cells → 1.5n V (bar: 500 units = 6 J);
 * 230 ÷ 1.5 = 153; E = V × Q for 10 C: 15 J and 2300 J.
 */

type Entities = Record<string, Entity>;

// ── The circuit ─────────────────────────────────────────────────────────────
const L = 110;
const R = 470;
const T = 130;
const B = 350;
const CX = 290;

/** Cell symbol centred at x on the bottom wire. */
const cellSym = (id: string, x: number): Entities => ({
	[`${id}P`]: segment(x - 8, B - 25, x - 8, B + 25, { width: 3 }),
	[`${id}N`]: segment(x + 8, B - 12, x + 8, B + 12, { width: 7 })
});

/** The loop with one cell (labelled) or two cells, and a lit bulb. */
function circuit(cells: 1 | 2): Entities {
	const out: Entities = {
		wT0: segment(L, T, CX - 22, T, { width: 2.5 }),
		wT1: segment(CX + 22, T, R, T, { width: 2.5 }),
		wL: segment(L, T, L, B, { width: 2.5 }),
		wR: segment(R, T, R, B, { width: 2.5 }),
		glow: circle(CX, T, 34, { tone: 'given', filled: true }),
		bulb: circle(CX, T, 22, { tone: 'ink' }),
		bulbX1: segment(CX - 15.5, T - 15.5, CX + 15.5, T + 15.5, { width: 2 }),
		bulbX2: segment(CX - 15.5, T + 15.5, CX + 15.5, T - 15.5, { width: 2 }),
		bulbL: text(CX, 205, 'bulb', { size: 16 })
	};
	[-45, -90, -135, 45, 90, 135].forEach((deg, k) => {
		const a = (deg * Math.PI) / 180;
		out[`ray${k}`] = segment(
			CX + 40 * Math.cos(a),
			T + 40 * Math.sin(a),
			CX + 54 * Math.cos(a),
			T + 54 * Math.sin(a),
			{ width: 3, tone: 'given' }
		);
	});
	if (cells === 1) {
		Object.assign(out, cellSym('c1', CX), {
			wB0: segment(L, B, CX - 8, B, { width: 2.5 }),
			wB1: segment(CX + 8, B, R, B, { width: 2.5 }),
			plus: text(CX - 26, B - 34, '+', { size: 20 }),
			minus: text(CX + 26, B - 34, '−', { size: 20 }),
			cellL: text(CX, B + 48, 'cell: 1.5 V', { size: 16 })
		});
	} else {
		Object.assign(out, cellSym('c1', CX - 20), cellSym('c2', CX + 20), {
			wB0: segment(L, B, CX - 28, B, { width: 2.5 }),
			wBm: segment(CX - 12, B, CX + 12, B, { width: 2.5 }),
			wB1: segment(CX + 28, B, R, B, { width: 2.5 }),
			plus: text(CX - 46, B - 34, '+', { size: 20 }),
			minus: text(CX + 46, B - 34, '−', { size: 20 })
		});
	}
	return out;
}

/** Voltmeter below the cells (reads 3 V) and one across the left wire. */
function voltmeters(wire: [string, Tone]): Entities {
	return {
		// across the cells
		vmC: circle(CX, 405, 18, { tone: 'ink' }),
		vmCV: text(CX, 405, 'V', { size: 17 }),
		vmCa: segment(240, B, 240, 405, { width: 1.8 }),
		vmCb: segment(240, 405, CX - 18, 405, { width: 1.8 }),
		vmCc: segment(340, B, 340, 405, { width: 1.8 }),
		vmCd: segment(340, 405, CX + 18, 405, { width: 1.8 }),
		vmCdA: counter(240, B, { r: 4, tone: 'ink' }),
		vmCdB: counter(340, B, { r: 4, tone: 'ink' }),
		vmCR: text(360, 405, '3 V', { size: 18, anchor: 'start' }),
		// across the left wire
		vmW: circle(50, 240, 18, { tone: 'ink' }),
		vmWV: text(50, 240, 'V', { size: 17 }),
		vmWa: segment(50, 222, 50, 170, { width: 1.8 }),
		vmWb: segment(50, 170, L, 170, { width: 1.8 }),
		vmWc: segment(50, 258, 50, 310, { width: 1.8 }),
		vmWd: segment(50, 310, L, 310, { width: 1.8 }),
		vmWdA: counter(L, 170, { r: 4, tone: 'ink' }),
		vmWdB: counter(L, 310, { r: 4, tone: 'ink' }),
		vmWR: text(135, 240, wire[0], { size: 20, anchor: 'start', tone: wire[1] })
	};
}

// ── Step 1: three labels ────────────────────────────────────────────────────
function objects(): Entities {
	return {
		aaBody: rect(110, 180, 60, 150, { tone: 'teal', fill: 0.4, width: 2 }),
		aaNub: rect(128, 168, 24, 12, { tone: 'muted', fill: 0.6, width: 1.5 }),
		aaV: text(140, 255, '1.5 V', { size: 18 }),
		aaL: text(140, 370, 'AA cell', { size: 17 }),
		nineBody: rect(330, 190, 90, 140, { tone: 'accent', fill: 0.35, width: 2 }),
		nineS1: rect(345, 175, 22, 15, { tone: 'muted', fill: 0.6, width: 1.5 }),
		nineS2: rect(383, 175, 22, 15, { tone: 'muted', fill: 0.6, width: 1.5 }),
		nineV: text(375, 260, '9 V', { size: 18 }),
		nineL: text(375, 370, '9 V battery', { size: 17 }),
		sock: rect(560, 160, 170, 170, { tone: 'muted', fill: 0.15, width: 2 }),
		sockH1: counter(645, 205, { r: 9, tone: 'ink' }),
		sockH2: counter(615, 260, { r: 9, tone: 'ink' }),
		sockH3: counter(675, 260, { r: 9, tone: 'ink' }),
		sockV: text(645, 305, '230 V', { size: 18 }),
		sockL: text(645, 370, 'wall socket', { size: 17 }),
		q: text(400, 70, '1.5 V is safe to touch. 230 V can kill. What do volts measure?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

// ── Step 2: coulombs carry energy ───────────────────────────────────────────
const PACKETS: [number, number, string, number, number, 'start' | 'middle' | 'end'][] = [
	// x, y, energy, tag x, tag y, tag anchor
	[180, B, '1.5 J', 180, 382, 'middle'],
	[L, 290, '1.5 J', 86, 290, 'end'],
	[L, 190, '1.5 J', 86, 190, 'end'],
	[200, T, '1.5 J', 200, 98, 'middle'],
	[380, T, '0 J', 380, 98, 'middle'],
	[R, 190, '0 J', 494, 190, 'start'],
	[R, 290, '0 J', 494, 290, 'start'],
	[400, B, '0 J', 400, 382, 'middle']
];

function packets(): Entities {
	const out: Entities = { ...circuit(1) };
	PACKETS.forEach(([x, y, e, tx, ty, anchor], k) => {
		out[`pk${k}`] = counter(x, y, { r: 13, tone: 'blue' });
		out[`pkE${k}`] = text(tx, ty, e, {
			size: 16,
			anchor,
			tone: e === '0 J' ? 'muted' : 'accent'
		});
	});
	out.key = text(400, 40, 'each blue dot: 1 coulomb of charge', { size: 17, tone: 'blue' });
	out.in1 = text(CX, 240, 'in the cell: each coulomb gains 1.5 J', { size: 15, tone: 'accent' });
	out.in2 = text(CX, 268, 'in the bulb: it gives the 1.5 J away', { size: 15, tone: 'muted' });
	return out;
}

// ── Step 3: energy per coulomb ──────────────────────────────────────────────
function bigCell(): Entities {
	return {
		cellBody: rect(130, 175, 200, 80, { tone: 'teal', fill: 0.35, width: 2.5 }),
		cellNub: rect(330, 197, 14, 36, { tone: 'muted', fill: 0.6, width: 1.5 }),
		cellName: text(230, 215, 'cell', { size: 20 }),
		cellPlus: text(337, 160, '+', { size: 18 }),
		in0: counter(70, 190, { r: 16, tone: 'blue' }),
		in1: counter(70, 240, { r: 16, tone: 'blue' }),
		inE: text(70, 150, '0 J', { size: 16, tone: 'muted' }),
		out0: counter(395, 190, { r: 16, tone: 'blue' }),
		out1: counter(395, 240, { r: 16, tone: 'blue' }),
		outE0: text(420, 190, '1.5 J', { size: 16, anchor: 'start', tone: 'accent' }),
		outE1: text(420, 240, '1.5 J', { size: 16, anchor: 'start', tone: 'accent' }),
		gain: segment(150, 300, 310, 300, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			label: 'each coulomb gains energy'
		}),
		calc: panel(
			500,
			130,
			275,
			[
				'3 J shared by 2 C',
				'$V = E \\div Q$',
				'$= 3\\ \\text{J} \\div 2\\ \\text{C}$',
				'$= 1.5\\ \\text{J/C} = 1.5$ V'
			],
			{ title: 'Inside the cell', size: 18, lineH: 42, highlight: 3 }
		)
	};
}

// ── Step 4: cells in a row ──────────────────────────────────────────────────
const fmt = (v: number) => String(Number(v.toFixed(1)));

function row(n: number) {
	const slot = 115;
	const x0 = 400 - (n * slot) / 2;
	const out: Entities = {
		top: text(400, 80, 'cells joined + to −', { size: 18 })
	};
	for (let k = 0; k < n; k++) {
		const x = x0 + k * slot;
		out[`cb${k}`] = rect(x, 125, 100, 50, { tone: 'teal', fill: 0.35, width: 2 });
		out[`cn${k}`] = rect(x + 100, 140, 10, 20, { tone: 'muted', fill: 0.6, width: 1.5 });
		out[`cv${k}`] = text(x + 50, 150, '1.5 V', { size: 16 });
	}
	const v = 1.5 * n;
	out.total = text(400, 220, `total: ${fmt(v)} V`, { size: 22, tone: 'result' });
	out.barL = text(150, 262, 'energy each coulomb picks up', { size: 16, anchor: 'start' });
	out.barO = rect(150, 280, 500, 40, { tone: 'muted', fill: 0, width: 2 });
	out.barF = rect(150, 280, (500 * v) / 6, 40, { tone: 'given', fill: 0.8, width: 0 });
	out.barV = text(400, 350, `${fmt(v)} J for every coulomb`, { size: 18 });
	return {
		scene: { entities: out },
		metrics: { e: `${fmt(v)} J`, q: '1 C', v: `${fmt(v)} V` }
	};
}

// ── Step 5: the voltmeter predict ───────────────────────────────────────────
function across(revealed: boolean): Entities {
	return {
		...circuit(2),
		...voltmeters(revealed ? ['0 V', 'result'] : ['? V', 'unknown']),
		...(revealed ? { both: text(CX, 265, 'wire: 0 V · bulb: 3 V', { size: 17 }) } : {})
	};
}

// ── Step 6: energy of one coulomb round the loop ────────────────────────────
function hill(): Entities {
	return {
		yAx: segment(130, 360, 130, 90, { arrow: 'end', width: 2 }),
		xAx: segment(130, 340, 700, 340, { arrow: 'end', width: 2 }),
		yT: text(140, 70, 'energy of one coulomb', { size: 16, anchor: 'start' }),
		xT: text(700, 400, 'once round the loop →', { size: 16, anchor: 'end' }),
		y3: text(118, 140, '3 J', { size: 15, anchor: 'end' }),
		y0: text(118, 340, '0 J', { size: 15, anchor: 'end' }),
		g3: segment(130, 140, 690, 140, { width: 1, dashed: true, tone: 'muted' }),
		line: polygon([150, 340, 230, 140, 420, 140, 490, 340, 670, 340], {
			open: true,
			tone: 'accent',
			width: 4
		}),
		d0: counter(150, 340, { r: 5, tone: 'accent' }),
		d1: counter(230, 140, { r: 5, tone: 'accent' }),
		d2: counter(420, 140, { r: 5, tone: 'accent' }),
		d3: counter(490, 340, { r: 5, tone: 'accent' }),
		xCell: text(190, 368, 'cell', { size: 15 }),
		xW1: text(325, 368, 'wire', { size: 15 }),
		xBulb: text(455, 368, 'bulb', { size: 15 }),
		xW2: text(580, 368, 'wire', { size: 15 }),
		nCell: text(215, 255, 'cells: up 3 V', { size: 16, anchor: 'start', tone: 'result' }),
		nBulb: text(478, 250, 'bulb: down 3 V', { size: 16, anchor: 'start', tone: 'error' }),
		nW1: text(325, 115, 'wire: 0 V', { size: 15, tone: 'muted' }),
		nW2: text(580, 315, 'wire: 0 V', { size: 15, tone: 'muted' })
	};
}

// ── Step 7: AA cell against the socket ──────────────────────────────────────
function compare(): Entities {
	return {
		head: text(400, 80, 'energy carried by each coulomb', { size: 18 }),
		aaL: text(60, 140, 'AA cell', { size: 17, anchor: 'start' }),
		aaBar: rect(200, 125, 4, 30, { tone: 'teal', fill: 0.8, width: 1 }),
		aaV: text(218, 140, '1.5 J', { size: 17, anchor: 'start' }),
		sockL: text(60, 200, 'socket', { size: 17, anchor: 'start' }),
		sockBar: rect(200, 185, 500, 30, { tone: 'error', fill: 0.6, width: 1 }),
		sockV: text(710, 200, '230 J', { size: 17, anchor: 'start' }),
		calc: panel(
			150,
			250,
			500,
			[
				'$E = V \\times Q$',
				'AA cell, 10 C: $1.5 \\times 10 = 15$ J',
				'socket, 10 C: $230 \\times 10 = 2300$ J'
			],
			{ size: 18, lineH: 40, highlight: 2 }
		)
	};
}

const lesson: LessonInput = {
	id: 'voltage',
	title: 'Voltage: energy for each charge',
	summary:
		'A torch cell says 1.5 V and a wall socket gives 230 V. Find out what the volts measure, why cells add up, and why voltage is always across two points.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['current', 'what-is-energy'],
	metrics: [
		{ key: 'e', label: 'Energy E' },
		{ key: 'q', label: 'Charge Q' },
		{ key: 'v', label: 'Voltage V' }
	],
	goals: [
		{ text: 'Explain that a cell gives energy to each coulomb, and a bulb takes it', step: 2 },
		{ text: 'Use voltage = energy ÷ charge, $V = E \\div Q$, in volts', step: 3 },
		{ text: 'Add the voltages of cells joined + to −', step: 4 },
		{
			text: 'Say that a voltmeter measures across two points, and that a plain wire has almost no voltage across it',
			step: 5
		},
		{
			text: 'Use $E = V \\times Q$ to compare the energy delivered by different voltages',
			step: 7
		}
	],
	steps: [
		{
			short: 'Volts on the label',
			chapter: 'problem',
			title: 'What do the volts on a cell measure?',
			body: [
				'An AA cell says <b>1.5 V</b> on its side. A smoke-alarm battery says 9 V. A wall socket in India gives 230 V.',
				'Hold both ends of an AA cell and you feel nothing. Touch the wires inside a socket and it can kill you. All three make a current flow, so what is different? What does the number of volts measure?'
			],
			callout: {
				kind: 'concept',
				text: 'V stands for volt, the unit of voltage. Voltage is also called potential difference, or p.d.'
			},
			changes: ['+ AA cell, 9 V battery and wall socket', '+ the question'],
			metrics: { e: '?', q: '?', v: '?' },
			scene: { entities: objects() }
		},
		{
			short: 'Charges carry energy',
			chapter: 'explore',
			title: 'The cell gives energy; the bulb takes it',
			body: [
				'The last lesson showed that current is not used up: the same coulombs go round and round. What changes is their <b>energy</b>. In the cell, chemicals give each coulomb some energy. In the bulb, each coulomb gives that energy away as light and heat, then goes back to the cell for more.',
				'A 1.5 V cell gives <b>1.5 joules to every coulomb</b> that passes through it.'
			],
			callout: {
				kind: 'insight',
				text: 'Think of the charges as delivery bikes. The same bikes go round, picking up energy at the cell and dropping it off at the bulb.'
			},
			changes: [
				'− the three objects',
				'+ circuit with cell and bulb',
				'+ coulombs tagged with their energy'
			],
			metrics: { e: '1.5 J', q: '1 C', v: '?' },
			scene: { entities: packets() }
		},
		{
			short: 'Energy per coulomb',
			chapter: 'derive',
			title: 'Voltage is energy per coulomb',
			body: [
				'Say the cell gives <b>3 J</b> of energy to 2 C of charge. Each coulomb gets $3 \\div 2 = 1.5$ J.',
				'<b>Voltage = energy ÷ charge</b>, written $V = E \\div Q$. Its unit is the <b>volt</b> (V): 1 V means 1 joule for every coulomb. Joules ÷ coulombs gives J/C, which is the volt.'
			],
			callout: {
				kind: 'concept',
				text: 'The letter V does two jobs: the quantity (voltage) and its unit (volts). “$V = 1.5$ V” reads “the voltage is 1.5 volts”.'
			},
			changes: [
				'− the circuit',
				'+ a big cell with coulombs going in and out',
				'+ the calculation'
			],
			metrics: { e: '3 J', q: '2 C', v: '1.5 V' },
			scene: { entities: bigCell() }
		},
		{
			short: 'Cells in a row',
			chapter: 'explore',
			title: 'Cells joined + to − add up',
			body: [
				'Join cells in a row, + to −, and a coulomb passes through them one after another. It picks up 1.5 J in each. Two cells give it 3 J, so together they make 3 V.',
				'Cells joined this way <b>add their voltages</b>. That is why a torch takes two or three cells. A 9 V battery is six small 1.5 V cells packed in one case.'
			],
			callout: {
				kind: 'tip',
				text: 'Turn one cell round and it takes 1.5 J back from each coulomb instead of giving it. Two cells facing opposite ways give 0 V.'
			},
			changes: [
				'− the big cell',
				'+ a row of cells',
				'+ energy bar',
				'+ slider for the number of cells'
			],
			metrics: row(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Number of cells', min: 1, max: 4, step: 1, value: 3 }]
			},
			scene: row(3).scene,
			live: (v) => row(Number(v.n))
		},
		{
			short: 'Across a wire',
			chapter: 'predict',
			title: 'What does a voltmeter read across a wire?',
			body: [
				'A <b>voltmeter</b> measures voltage. It doesn’t go in the loop: its two leads touch two points, and it shows how much energy each coulomb gains or loses between them. Across the two cells it reads 3 V.',
				'Now touch its leads to the two ends of a plain connecting wire. What does it read?'
			],
			revealBody: [
				'About <b>0 V</b>. A coulomb loses almost no energy moving along a good wire, so there is almost no voltage across it. Across the bulb you would read 3 V: that is where each coulomb hands over its 3 J.'
			],
			callout: {
				kind: 'warn',
				text: 'Voltage doesn’t flow through anything. It is always measured across two points: the energy each coulomb gains or loses between them. Current flows through; voltage is across.'
			},
			changes: [
				'+ two cells and two voltmeters',
				'~ (after you answer) the wire’s voltmeter shows its reading'
			],
			metrics: { e: '3 J for each coulomb', q: '1 C', v: 'cells 3 V, wire ?' },
			predict: {
				question: 'The voltmeter across the wire reads…',
				choices: [
					{
						text: '3 V: the voltage is the same everywhere in the circuit',
						hint: 'Voltage isn’t spread through the circuit like current. It measures energy gained or lost between two points. What does a coulomb lose along a plain wire?'
					},
					{
						text: '1.5 V: half the voltage is used up by the middle',
						hint: 'These coulombs are on their way to the bulb and haven’t reached it yet. A plain wire takes almost none of their energy.'
					},
					{ text: 'about 0 V', correct: true }
				]
			},
			scene: { entities: across(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: across(true) },
							metrics: { e: '3 J for each coulomb', q: '1 C', v: 'cells 3 V, wire 0 V' }
						}
					: {}
		},
		{
			short: 'Up and down',
			chapter: 'insight',
			title: 'Up in the cells, down in the bulb',
			body: [
				'Follow one coulomb round the loop and track its energy. The cells lift it from 0 J to 3 J, like a lift carrying you up a building. Along the wire it stays at 3 J. In the bulb it drops back to 0 J, like walking down the stairs. Then the cells lift it again.',
				'What the cells give, the bulb takes: <b>3 V up, 3 V down</b>. No energy is made or lost; it only moves, from the chemical store in the cells to light and heat.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why voltage is also called potential difference: it is the difference in energy for each coulomb between two points, like the difference in height between two floors.'
			},
			changes: ['− the circuit and voltmeters', '+ energy of one coulomb, once round the loop'],
			metrics: { e: '3 J in, 3 J out', q: '1 C', v: '3 V up, 3 V down' },
			scene: { entities: hill() }
		},
		{
			short: 'Why 230 V kills',
			chapter: 'technique',
			title: 'Energy = voltage × charge',
			body: [
				'Rearranged, the rule says <b>energy = voltage × charge</b>: $E = V \\times Q$. Send 10 C through an AA cell and it hands over $1.5 \\times 10 = 15$ J. The same 10 C from a 230 V socket hand over $230 \\times 10 = 2300$ J.',
				'Each coulomb from the socket carries over 150 times as much energy. A bigger voltage also pushes a bigger current through your body, as the next lesson shows. Together, that is why the mains is deadly and a torch cell is not.'
			],
			callout: {
				kind: 'tip',
				text: 'Never touch or poke anything into a mains socket. A current as small as 0.05 A through the chest can stop the heart.'
			},
			changes: [
				'− the energy picture',
				'+ energy per coulomb: AA cell and socket',
				'+ $E = V \\times Q$ worked twice'
			],
			metrics: { e: '15 J and 2300 J', q: '10 C', v: '1.5 V and 230 V' },
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A cell gives <b>energy</b> to each coulomb that passes through it. A bulb takes that energy; the charge itself goes round again.</li><li><b>Voltage = energy ÷ charge</b>: $V = E \\div Q$, in volts. 1 V is 1 joule for each coulomb, and $E = V \\times Q$.</li><li>Cells joined + to − add their voltages.</li><li>A voltmeter goes across two points. Current flows through; <b>voltage is across</b>.</li><li>Round a loop, what the cells give, the bulb takes: 3 V up, 3 V down.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what decides how big the current is? The same 3 V can push a big current or a tiny one. That is resistance.'
			},
			changes: ['− the bars', '+ the circuit with both voltmeters', '+ the rules'],
			metrics: { e: 'V × Q', q: '—', v: 'E ÷ Q' },
			scene: {
				entities: {
					...across(false),
					...voltmeters(['0 V', 'result']),
					rules: panel(
						525,
						130,
						250,
						['$V = E \\div Q$', '1 V = 1 J/C', '$E = V \\times Q$', 'voltage is across'],
						{ size: 17, lineH: 40, highlight: 3 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A 9 V battery pushes 2 C of charge round a circuit. How much energy does it give, in joules?',
			answer: 18,
			unit: 'J',
			explain: '$E = V \\times Q = 9 \\times 2 = 18$ J.'
		},
		{
			kind: 'number',
			question:
				'Three 1.5 V cells are joined + to − in a torch. What is their total voltage, in volts?',
			answer: 4.5,
			unit: 'V',
			explain: 'Cells joined + to − add their voltages: 3 × 1.5 = 4.5 V.'
		},
		{
			kind: 'choice',
			question: 'How do you connect a voltmeter to measure the voltage of a bulb?',
			choices: [
				{ text: 'in the loop, next to the bulb' },
				{ text: 'across the bulb, one lead on each side', correct: true },
				{ text: 'instead of the cell' },
				{ text: 'anywhere: it doesn’t matter' }
			],
			explain:
				'Voltage is across two points, so a voltmeter goes across the bulb. Current flows through an ammeter.'
		}
	]
};

export default lesson;
