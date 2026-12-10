import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, gear, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-electricity-and-magnetism/02-current.md
 * No physics kit yet: the circuit is a rectangle of segment wires broken
 * around each part. Cell = long thin (+) and short thick (−) segments; bulb =
 * circle with a cross (amber glow and rays when lit); switch = two contact
 * dots and a lever; ammeter = circle with "A". Electrons are small blue
 * counters that keep their ids (e0…e13).
 *
 * Numbers: 10 C in 5 s → 2 A; 1 C = 1 ÷ 1.6 × 10⁻¹⁹ = 6.25 × 10¹⁸ electrons;
 * Q = I × t on the slider (1–3 A × 1–5 s → 1 to 15 C).
 */

type Entities = Record<string, Entity>;

// ── The torch circuit ───────────────────────────────────────────────────────
const L = 110;
const R = 470;
const T = 130;
const B = 350;
const CX = 290; // cell and bulb centre
const SW = [215, 265]; // switch contacts on the right wire (top, bottom)
const AMMS = [190, 390]; // ammeter centres on the top wire
const AR = 20;

/** Horizontal wire at height y from x1 to x2, broken at the given gaps. */
function hWire(id: string, y: number, x1: number, x2: number, gaps: [number, number][]) {
	const out: Entities = {};
	let from = x1;
	[...gaps, [x2, x2] as [number, number]].forEach(([a, b], i) => {
		out[`${id}${i}`] = segment(from, y, a, y, { width: 2.5 });
		from = b;
	});
	return out;
}

/** The torch circuit: cell, bulb (lit or not), switch (closed or open), 0–2 ammeters. */
function circuit(o: {
	lit: boolean;
	closed?: boolean;
	amms?: number;
	readings?: [string, Tone][];
}): Entities {
	const { lit, closed = true, amms = 0, readings = [] } = o;
	const used = AMMS.slice(0, amms);
	const topGaps: [number, number][] = [
		...used.filter((x) => x < CX).map((x) => [x - AR, x + AR] as [number, number]),
		[CX - 22, CX + 22],
		...used.filter((x) => x > CX).map((x) => [x - AR, x + AR] as [number, number])
	];
	const out: Entities = {
		...hWire('wT', T, L, R, topGaps),
		...hWire('wB', B, L, R, [[CX - 8, CX + 8]]),
		wL: segment(L, T, L, B, { width: 2.5 }),
		wR1: segment(R, T, R, SW[0]!, { width: 2.5 }),
		wR2: segment(R, SW[1]!, R, B, { width: 2.5 }),
		// cell: long thin line is +, short thick line is −
		cellP: segment(CX - 8, B - 25, CX - 8, B + 25, { width: 3 }),
		cellN: segment(CX + 8, B - 12, CX + 8, B + 12, { width: 7 }),
		cellPL: text(CX - 26, B - 34, '+', { size: 20 }),
		cellNL: text(CX + 26, B - 34, '−', { size: 20 }),
		cellL: text(CX, B + 48, 'cell', { size: 16 }),
		// bulb
		bulb: circle(CX, T, 22, { tone: 'ink' }),
		bulbX1: segment(CX - 15.5, T - 15.5, CX + 15.5, T + 15.5, { width: 2 }),
		bulbX2: segment(CX - 15.5, T + 15.5, CX + 15.5, T - 15.5, { width: 2 }),
		bulbL: text(CX, 205, 'bulb', { size: 16 }),
		// switch
		swA: counter(R, SW[0]!, { r: 5, tone: 'ink' }),
		swB: counter(R, SW[1]!, { r: 5, tone: 'ink' }),
		lever: closed
			? segment(R, SW[1]!, R, SW[0]!, { width: 3.5 })
			: segment(R, SW[1]!, R + 32, SW[1]! - 38, { width: 3.5 }),
		swL: text(R + 14, 292, 'switch', { size: 16, anchor: 'start' })
	};
	if (lit) {
		out.glow = circle(CX, T, 34, { tone: 'given', filled: true });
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
	}
	used.forEach((x, k) => {
		out[`amm${k}`] = circle(x, T, AR, { tone: 'ink' });
		out[`ammA${k}`] = text(x, T, 'A', { size: 18 });
		const r = readings[k];
		if (r) out[`ammR${k}`] = text(x, T - 45, r[0], { size: 18, tone: r[1] });
	});
	return out;
}

// Electron positions on the wires (clear of every part).
const ELECTRONS: [number, number][] = [
	[140, T],
	[240, T],
	[350, T],
	[440, T],
	[R, 165],
	[R, 310],
	[430, B],
	[360, B],
	[220, B],
	[150, B],
	[L, 315],
	[L, 260],
	[L, 205],
	[L, 160]
];

function electrons(): Entities {
	const out: Entities = {};
	ELECTRONS.forEach(([x, y], k) => {
		out[`e${k}`] = counter(x, y, { r: 7, tone: 'blue' });
	});
	return out;
}

/**
 * One arrow inside the loop on each side. `clockwise` = conventional current
 * (out of the + end, which is on the left of the cell); otherwise electron flow.
 */
function flowArrows(clockwise: boolean, tone: Tone): Entities {
	// Clockwise on screen: top → right, right ↓, bottom ←, left ↑.
	const sides: [number, number, number, number][] = [
		[380, 162, 440, 162],
		[446, 180, 446, 240],
		[440, 325, 380, 325],
		[135, 330, 135, 280]
	];
	const out: Entities = {};
	sides.forEach(([x1, y1, x2, y2], k) => {
		out[`flow${k}`] = clockwise
			? segment(x1, y1, x2, y2, { arrow: 'end', width: 3, tone })
			: segment(x2, y2, x1, y1, { arrow: 'end', width: 3, tone });
	});
	return out;
}

// ── Step 2: open or closed ──────────────────────────────────────────────────
function loop(closed: boolean) {
	return {
		scene: {
			entities: {
				...circuit({ lit: closed, closed }),
				...electrons(),
				...(closed ? flowArrows(false, 'blue') : {}),
				cap: text(CX, 265, closed ? 'electrons drift round the loop' : 'a gap: no flow anywhere', {
					size: 17,
					tone: closed ? 'blue' : 'error'
				})
			}
		},
		metrics: { q: '?', t: '?', i: closed ? 'flowing' : 'none' }
	};
}

// ── Step 3: the counting gate ───────────────────────────────────────────────
const TUBE_X = [75, 105, 135, 165, 195, 225, 315, 345, 375, 405, 435, 465];

function gate(): Entities {
	const out: Entities = {
		tube: rect(50, 170, 440, 80, { tone: 'muted', fill: 0.12, width: 2 }),
		tubeL: text(60, 140, 'wire (close-up)', { size: 16, anchor: 'start', tone: 'muted' }),
		gate: segment(270, 150, 270, 270, { width: 2.5, dashed: true, tone: 'accent' }),
		gateL: text(270, 128, 'counting gate', { size: 16, tone: 'accent' }),
		drift: segment(200, 290, 340, 290, {
			arrow: 'end',
			width: 3,
			tone: 'blue',
			label: 'electrons drift this way'
		})
	};
	TUBE_X.forEach((x, k) => {
		out[`t${k}`] = counter(x, k % 2 ? 225 : 195, { r: 10, text: '−', tone: 'blue' });
	});
	out.calc = panel(
		520,
		140,
		255,
		[
			'10 C pass in 5 s',
			'$I = Q \\div t$',
			'$= 10\\ \\text{C} \\div 5\\ \\text{s}$',
			'$= 2\\ \\text{C/s} = 2$ A'
		],
		{ title: 'At the gate', size: 18, lineH: 42, highlight: 3 }
	);
	return out;
}

// ── Step 4: Q = I × t ───────────────────────────────────────────────────────
function rows(I: number, t: number) {
	const out: Entities = {};
	for (let r = 0; r < t; r++) {
		const y = 100 + 62 * r;
		out[`row${r}`] = text(50, y, `second ${r + 1}`, { size: 16, anchor: 'start' });
		for (let c = 0; c < I; c++)
			out[`c${r}${c}`] = counter(200 + 56 * c, y, { r: 20, tone: 'blue' });
	}
	out.each = text(230, 405, 'each dot: 1 coulomb past the gate', { size: 16, tone: 'muted' });
	out.calc = panel(
		450,
		130,
		300,
		['$Q = I \\times t$', `$= ${I}\\ \\text{A} \\times ${t}\\ \\text{s}$`, `$= ${I * t}$ C`],
		{ size: 20, lineH: 48, highlight: 2 }
	);
	return {
		scene: { entities: out },
		metrics: { q: `${I * t} C`, t: `${t} s`, i: `${I} A` }
	};
}

// ── Step 6: the bicycle chain ───────────────────────────────────────────────
const GL = { x: 210, y: 210, r: 80 };
const GR = { x: 560, y: 210, r: 45 };

/** 28 links evenly spaced round the chain loop (links sit 6 units outside each gear). */
function chain(): Entities {
	const rl = GL.r + 6;
	const rr = GR.r + 6;
	const top: [number, number, number, number] = [GL.x, GL.y - rl, GR.x, GR.y - rr];
	const bot: [number, number, number, number] = [GR.x, GR.y + rr, GL.x, GL.y + rl];
	const lineLen = Math.hypot(top[2] - top[0], top[3] - top[1]);
	const parts = [lineLen, Math.PI * rr, lineLen, Math.PI * rl];
	const total = parts.reduce((a, b) => a + b, 0);
	const at = (s: number): [number, number] => {
		if (s < parts[0]!) {
			const f = s / parts[0]!;
			return [top[0] + f * (top[2] - top[0]), top[1] + f * (top[3] - top[1])];
		}
		s -= parts[0]!;
		if (s < parts[1]!) {
			const a = -Math.PI / 2 + s / rr;
			return [GR.x + rr * Math.cos(a), GR.y + rr * Math.sin(a)];
		}
		s -= parts[1]!;
		if (s < parts[2]!) {
			const f = s / parts[2]!;
			return [bot[0] + f * (bot[2] - bot[0]), bot[1] + f * (bot[3] - bot[1])];
		}
		s -= parts[2]!;
		const a = Math.PI / 2 + s / rl;
		return [GL.x + rl * Math.cos(a), GL.y + rl * Math.sin(a)];
	};
	const out: Entities = {
		gearL: gear(GL.x, GL.y, GL.r, 24, { tone: 'muted' }),
		gearR: gear(GR.x, GR.y, GR.r, 14, { tone: 'muted' })
	};
	for (let k = 0; k < 28; k++) {
		const [x, y] = at((k * total) / 28);
		out[`link${k}`] = counter(x, y, { r: 6, tone: 'blue' });
	}
	return out;
}

function bike(): Entities {
	return {
		...chain(),
		runTop: segment(330, 95, 440, 95, { arrow: 'end', width: 3, tone: 'accent' }),
		runBot: segment(440, 322, 330, 322, { arrow: 'end', width: 3, tone: 'accent' }),
		gLL: text(GL.x, 360, 'pedals: like the cell', { size: 16 }),
		gRL: text(GR.x, 360, 'back wheel: like the bulb', { size: 16 }),
		slow: text(400, 45, 'electrons drift less than 1 mm each second', { size: 18 }),
		once: text(400, 405, 'every link moves at once, and none is used up', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Step 7: symbol key and direction ────────────────────────────────────────
function key(): Entities {
	const x = 600;
	const out: Entities = {
		keyT: text(670, 95, 'Key', { size: 17 }),
		// cell
		kCw1: segment(x - 26, 150, x - 6, 150, { width: 2 }),
		kCw2: segment(x + 6, 150, x + 26, 150, { width: 2 }),
		kCp: segment(x - 6, 134, x - 6, 166, { width: 2.5 }),
		kCn: segment(x + 6, 142, x + 6, 158, { width: 6 }),
		kCL: text(645, 150, 'cell', { size: 16, anchor: 'start' }),
		// bulb
		kBw1: segment(x - 26, 210, x - 14, 210, { width: 2 }),
		kBw2: segment(x + 14, 210, x + 26, 210, { width: 2 }),
		kB: circle(x, 210, 14, { tone: 'ink' }),
		kBx1: segment(x - 10, 200, x + 10, 220, { width: 1.8 }),
		kBx2: segment(x - 10, 220, x + 10, 200, { width: 1.8 }),
		kBL: text(645, 210, 'bulb', { size: 16, anchor: 'start' }),
		// switch (shown open)
		kSw1: segment(x - 26, 270, x - 12, 270, { width: 2 }),
		kSw2: segment(x + 12, 270, x + 26, 270, { width: 2 }),
		kSa: counter(x - 12, 270, { r: 4, tone: 'ink' }),
		kSb: counter(x + 12, 270, { r: 4, tone: 'ink' }),
		kSl: segment(x - 12, 270, x + 10, 256, { width: 2.5 }),
		kSL: text(645, 270, 'switch', { size: 16, anchor: 'start' }),
		// ammeter
		kAw1: segment(x - 26, 330, x - 14, 330, { width: 2 }),
		kAw2: segment(x + 14, 330, x + 26, 330, { width: 2 }),
		kA: circle(x, 330, 14, { tone: 'ink' }),
		kAA: text(x, 330, 'A', { size: 15 }),
		kAL: text(645, 330, 'ammeter', { size: 16, anchor: 'start' })
	};
	return out;
}

function direction(dir: 'conv' | 'elec') {
	const conv = dir === 'conv';
	return {
		scene: {
			entities: {
				...circuit({ lit: true, amms: 1, readings: [['0.3 A', 'ink']] }),
				...key(),
				...flowArrows(conv, conv ? 'accent' : 'blue'),
				cap: text(CX, 265, conv ? 'current: from + to −' : 'electrons: from − to +', {
					size: 17,
					tone: conv ? 'accent' : 'blue'
				})
			}
		},
		metrics: { q: '—', t: '—', i: '0.3 A' }
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...circuit({
			lit: true,
			amms: 2,
			readings: [
				['0.3 A', 'ink'],
				['0.3 A', 'result']
			]
		}),
		...flowArrows(true, 'accent'),
		rules: panel(
			565,
			130,
			210,
			['$I = Q \\div t$', '1 A = 1 C/s', '$Q = I \\times t$', 'current not used up'],
			{ size: 16, lineH: 40, highlight: 3 }
		)
	};
}

const lesson: LessonInput = {
	id: 'current',
	title: 'Current: charge on the move',
	summary:
		'Switch on a torch and the bulb lights at once. Find out what flows round the wire, how to measure it in amperes, and why the bulb never uses any of it up.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['electric-charge'],
	metrics: [
		{ key: 'q', label: 'Charge Q' },
		{ key: 't', label: 'Time t' },
		{ key: 'i', label: 'Current I' }
	],
	goals: [
		{ text: 'Say that a current is a flow of charge, which needs a complete loop', step: 2 },
		{ text: 'Use current = charge ÷ time, $I = Q \\div t$, in amperes', step: 3 },
		{ text: 'Use $Q = I \\times t$ to find the charge that flows', step: 4 },
		{
			text: 'Explain why the current is the same all round a single loop: it is not used up',
			step: 5
		},
		{
			text: 'Tell conventional current (+ to −) from electron flow (− to +) on a circuit diagram',
			step: 7
		}
	],
	steps: [
		{
			short: 'Switch on',
			chapter: 'problem',
			title: 'What flows when you switch on a torch?',
			body: [
				'Press the switch on a torch and the bulb lights <b>at once</b>. Inside, a cell, a bulb and a switch are joined by metal wire in one loop.',
				'Something moves through the metal when you switch on. What is it? How do we measure it? And does the bulb use some of it up?'
			],
			callout: {
				kind: 'concept',
				text: 'A cell is what most people call a battery. Strictly, a battery is two or more cells joined together.'
			},
			changes: ['+ torch circuit: cell, switch, bulb', '+ the question'],
			metrics: { q: '?', t: '?', i: '?' },
			scene: {
				entities: {
					...circuit({ lit: true }),
					q: text(400, 50, 'What flows round the wire? Does the bulb use it up?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'A complete loop',
			chapter: 'explore',
			title: 'Charge flows only round a complete loop',
			body: [
				'Metal wires are full of <b>electrons</b> that are free to move: the same negative charges you met with the balloon. Close the switch and they all start drifting round the loop together. A flow of charge is an <b>electric current</b>.',
				'Open the switch and the loop has a gap. Electrons can’t cross it, so they stop <b>everywhere</b> at once, not only near the switch. A current needs a complete loop, called a <b>circuit</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The cell doesn’t make the electrons. They were in the wire all along; the cell only pushes them round.'
			},
			changes: [
				'+ electrons in the wire',
				'+ switch: closed or open',
				'+ drift arrows when closed'
			],
			metrics: loop(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'sw',
				label: 'Switch',
				value: 'closed',
				options: [
					{ value: 'closed', label: 'Closed' },
					{ value: 'open', label: 'Open' }
				]
			},
			scene: loop(true).scene,
			live: (v) => loop(String(v.sw) !== 'open')
		},
		{
			short: 'Charge per second',
			chapter: 'derive',
			title: 'Current is charge per second',
			body: [
				'To measure a current, watch one point in the wire and count how much charge goes past it. Say <b>10 coulombs</b> pass in 5 seconds. That is 2 coulombs every second.',
				'<b>Current = charge ÷ time</b>, written $I = Q \\div t$. Its unit is the <b>ampere</b> (A), or amp. 1 A means 1 coulomb passing every second: coulombs ÷ seconds gives C/s, which is the ampere.'
			],
			callout: {
				kind: 'concept',
				text: '1 C is the charge of $6.25 \\times 10^{18}$ electrons, because $1 \\div 1.6 \\times 10^{-19} = 6.25 \\times 10^{18}$. So 2 A means over ten billion billion electrons passing every second.'
			},
			changes: ['− the circuit', '+ close-up of a wire with a counting gate', '+ the calculation'],
			metrics: { q: '10 C', t: '5 s', i: '2 A' },
			scene: { entities: gate() }
		},
		{
			short: 'Current × time',
			chapter: 'explore',
			title: 'Charge = current × time',
			body: [
				'Turn the current up, or leave it on for longer. Each row is one second, and each dot is 1 coulomb going past the gate. A current of 2 A for 3 s moves $2 \\times 3 = 6$ C.',
				'So <b>charge = current × time</b>: $Q = I \\times t$. It is the same rule as $I = Q \\div t$, rearranged.'
			],
			callout: { kind: 'tip', text: 'Amps × seconds gives coulombs: 1 A for 1 s moves 1 C.' },
			changes: [
				'− the wire close-up',
				'+ one row of dots for each second',
				'+ current and time sliders'
			],
			metrics: rows(2, 3).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'I', label: 'Current I (A)', min: 1, max: 3, step: 1, value: 2 },
					{ key: 't', label: 'Time t (s)', min: 1, max: 5, step: 1, value: 3 }
				]
			},
			scene: rows(2, 3).scene,
			live: (v) => rows(Number(v.I), Number(v.t))
		},
		{
			short: 'Both sides of the bulb',
			chapter: 'predict',
			title: 'Does the bulb use up current?',
			body: [
				'An <b>ammeter</b> measures current. It goes in the loop, so the current flows through it. Put one on each side of the bulb. The left one reads 0.3 A. What does the right one read?'
			],
			revealBody: [
				'Exactly <b>0.3 A</b>, the same. Every coulomb that goes into the bulb comes out of the other side. Charge can’t pile up inside the bulb or vanish, so the current is the same all round the loop.'
			],
			callout: {
				kind: 'warn',
				text: 'Current is not used up. A bulb doesn’t eat electrons: as many leave it each second as enter it. What the bulb takes is energy that the charges carry, as the next lesson shows.'
			},
			changes: [
				'+ two ammeters, one each side of the bulb',
				'~ (after you answer) the right ammeter shows its reading'
			],
			metrics: { q: '?', t: '1 s', i: '0.3 A and ?' },
			predict: {
				question: 'The right-hand ammeter reads…',
				choices: [
					{
						text: 'less than 0.3 A: the bulb used some current to make light',
						hint: 'If the bulb kept some charge, more would pile up inside it every second. That doesn’t happen: whatever flows in must flow out.'
					},
					{ text: '0.3 A', correct: true },
					{
						text: '0 A: the bulb uses it all',
						hint: 'Then no charge would get back to the cell, and the flow would stop as if the switch were open. The bulb stays lit, so charge keeps flowing all the way round.'
					}
				]
			},
			scene: {
				entities: circuit({
					lit: true,
					amms: 2,
					readings: [
						['0.3 A', 'ink'],
						['?', 'unknown']
					]
				})
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: circuit({
									lit: true,
									amms: 2,
									readings: [
										['0.3 A', 'ink'],
										['0.3 A', 'result']
									]
								})
							},
							metrics: { q: '0.3 C each second', t: '1 s', i: '0.3 A both sides' }
						}
					: {}
		},
		{
			short: 'Like a bike chain',
			chapter: 'insight',
			title: 'Why the bulb lights at once',
			body: [
				'Electrons drift slowly, less than a millimetre each second. So how does the bulb light the instant you switch on? Because the wire is <b>already full</b> of electrons. When the cell pushes, they all start moving at once, all round the loop.',
				'A bicycle chain works the same way. Push the pedals and every link moves together, so the back wheel turns at once. No link is used up; the chain only <b>carries the push</b> round.'
			],
			callout: {
				kind: 'insight',
				text: 'The same number of links pass every point of the chain each second. That is why the current is the same everywhere in a single loop.'
			},
			changes: [
				'− the circuit and ammeters',
				'+ bicycle chain between two gears',
				'+ arrows: the whole chain moves'
			],
			metrics: { q: '—', t: '—', i: 'same all round' },
			scene: { entities: bike() }
		},
		{
			short: 'Which way?',
			chapter: 'technique',
			title: 'Conventional current and electron flow',
			body: [
				'Scientists chose a direction for current in the 1700s, long before anyone knew about electrons. They said it flows out of the cell’s <b>+ end</b>, round the loop and back into the − end. This is <b>conventional current</b>, and every circuit diagram still uses it.',
				'Electrons really drift the other way, from − to +. Both arrows describe the same current. Switch between them.'
			],
			callout: {
				kind: 'tip',
				text: 'On a cell symbol, the long thin line is the + end and the short thick line is the − end.'
			},
			changes: [
				'− the bicycle chain',
				'+ circuit diagram with a symbol key',
				'+ direction arrows: conventional or electron'
			],
			metrics: direction('conv').metrics,
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Arrows show',
				value: 'conv',
				options: [
					{ value: 'conv', label: 'Conventional current' },
					{ value: 'elec', label: 'Electron flow' }
				]
			},
			scene: direction('conv').scene,
			live: (v) => direction(String(v.dir) === 'elec' ? 'elec' : 'conv')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>electric current</b> is a flow of charge. In metal wires, the charges that move are electrons.</li><li>Current flows only round a <b>complete loop</b>. A gap anywhere stops it everywhere.</li><li><b>Current = charge ÷ time</b>: $I = Q \\div t$, in amperes (A). 1 A is 1 coulomb each second, and $Q = I \\times t$.</li><li>An ammeter goes in the loop. In a single loop it reads the same everywhere: <b>current is not used up</b>.</li><li>Conventional current flows from + to −; electrons drift from − to +.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if the bulb doesn’t use up charge, what does it use? Energy, and the cell’s voltage says how much each coulomb carries.'
			},
			changes: ['− symbol key', '+ both ammeters and the rules'],
			metrics: { q: 'I × t', t: '—', i: 'Q ÷ t' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A current of 2 A flows for 30 s. How much charge passes, in coulombs?',
			answer: 60,
			unit: 'C',
			explain: '$Q = I \\times t = 2 \\times 30 = 60$ C.'
		},
		{
			kind: 'choice',
			question:
				'A single loop has a cell, two bulbs and a switch. You open the switch. What happens?',
			choices: [
				{ text: 'Only the bulb next to the switch goes out' },
				{ text: 'Both bulbs go out', correct: true },
				{ text: 'The bulbs get brighter' },
				{ text: 'Nothing changes' }
			],
			explain: 'Current flows only round a complete loop. A gap anywhere stops it everywhere.'
		},
		{
			kind: 'choice',
			question: 'In a metal wire, which way do the electrons drift?',
			choices: [
				{ text: 'from + to −, the same way as conventional current' },
				{ text: 'from − to +, against conventional current', correct: true },
				{ text: 'they don’t move' },
				{ text: 'both ways equally' }
			],
			explain:
				'Conventional current is drawn from + to −, but electrons are negative and drift from − to +.'
		}
	]
};

export default lesson;
