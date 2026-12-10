import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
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
 * Storyboard: curriculum/06-electricity-and-magnetism/11-transformers-and-mains.md
 * No physics kit yet: the iron core is four rect bars, the coils copper
 * polygon ellipses (primary 8 loops for 460 turns; secondary one loop per
 * 57.5 turns, at least 1), the field a dashed loop round the core. Circuit
 * symbols (cell, switch, AC source, lamp, voltmeter) are segments and circles.
 *
 * Demo transformer: 230 V across 460 turns = 0.5 V per turn.
 * Power lines (step 7): 11 MW sent through 2 Ω of line; I = P ÷ V, heat = I²R.
 * Mains (step 8): 230 V effective, peak 230 × √2 ≈ 325 V, 50 Hz (20 ms a cycle).
 */

type Entities = Record<string, Entity>;

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

// ── Step 1: the box on the pole ─────────────────────────────────────────────
function pole(): Entities {
	return {
		pole: rect(190, 70, 16, 350, { tone: 'muted', fill: 0.6, width: 2 }),
		arm: rect(120, 78, 160, 10, { tone: 'muted', fill: 0.6, width: 2 }),
		hvL: polygon([20, 98, 75, 92, 128, 83], { open: true, width: 2 }),
		hvR: polygon([272, 83, 380, 92, 480, 98], { open: true, width: 2 }),
		hvT: text(390, 122, '11,000 V', { size: 18, tone: 'error' }),
		lead: segment(250, 88, 250, 170, { width: 2 }),
		box: rect(210, 170, 80, 110, { tone: 'muted', fill: 0.45, width: 2.5 }),
		boxL: text(216, 300, 'transformer', { size: 16, anchor: 'start' }),
		hum: text(216, 326, 'hums, but nothing moves', {
			size: 15,
			bold: false,
			tone: 'muted',
			anchor: 'start'
		}),
		out: polygon([290, 250, 430, 250, 540, 300], { open: true, width: 2 }),
		outT: text(400, 228, '230 V', { size: 18, tone: 'result' }),
		house: polygon([540, 410, 540, 300, 620, 240, 700, 300, 700, 410], {
			tone: 'teal',
			fill: 0.2,
			width: 2.5
		}),
		houseL: text(620, 370, 'your home', { size: 16 }),
		q: text(400, 40, '11,000 V in, 230 V out, nothing moving. How?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

// ── Steps 2–6: the transformer ──────────────────────────────────────────────
type Source = 'dc' | 'switch' | 'ac' | 'none';
type Load = 'dark' | 'lit' | 'meter' | 'none';
interface Xf {
	ox: number;
	ns: number;
	source: Source;
	load: Load;
	field?: string;
	reading?: string;
	labels?: 'names' | 'turns';
	np?: number;
}

const SRC_X = 100;
const LOAD_X = 700;

function coil(prefix: string, cx: number, n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const y = 150 + (140 * (i + 0.5)) / n;
		out[`${prefix}${i}`] = polygon(ellipse(cx, y, 38, 8), { tone: 'accent', fill: 0, width: 2.5 });
	}
	return out;
}

function transformer(o: Xf): Entities {
	const { ox } = o;
	const out: Entities = {
		coreT: rect(ox, 90, 300, 50, { tone: 'muted', fill: 0.4, width: 2 }),
		coreB: rect(ox, 300, 300, 50, { tone: 'muted', fill: 0.4, width: 2 }),
		coreL: rect(ox, 140, 50, 160, { tone: 'muted', fill: 0.4, width: 2 }),
		coreR: rect(ox + 250, 140, 50, 160, { tone: 'muted', fill: 0.4, width: 2 }),
		coreLabel: text(ox + 150, 70, 'iron core', { size: 16 })
	};
	if (o.field) {
		out.loop = polygon([ox + 25, 115, ox + 275, 115, ox + 275, 325, ox + 25, 325], {
			tone: 'blue',
			fill: 0,
			dashed: true,
			width: 2
		});
		// Two short lines so the label fits between the coils.
		const [l1, l2] = o.field.split('|');
		out.loopL = text(ox + 150, l2 ? 208 : 220, l1!, { size: 15, tone: 'blue' });
		if (l2) out.loopL2 = text(ox + 150, 232, l2, { size: 15, tone: 'blue' });
	}
	Object.assign(
		out,
		coil('p', ox + 25, 8),
		coil('s', ox + 275, Math.max(1, Math.round(o.ns / 57.5)))
	);
	const np = o.np ?? 460;
	if (o.labels === 'turns') {
		out.pL = text(ox + 25, 378, `primary: ${np} turns`, { size: 15 });
		out.sL = text(ox + 275, 378, `secondary: ${o.ns} turns`, { size: 15 });
	} else {
		out.pL = text(ox + 25, 378, 'primary coil', { size: 16 });
		out.sL = text(ox + 275, 378, 'secondary coil', { size: 16 });
	}
	// Primary circuit.
	if (o.source !== 'none') {
		const ac = o.source === 'ac';
		const top = ac ? 196 : 212;
		const bot = ac ? 244 : 228;
		if (o.source === 'switch') {
			out.leadP1 = polygon([ox - 13, 160, 175, 160], { open: true, width: 2 });
			out.blade = segment(175, 160, 140, 138, { width: 3 });
			out.contact = counter(140, 160, { r: 4, tone: 'ink' });
			out.leadP1b = polygon([140, 160, SRC_X, 160, SRC_X, top], { open: true, width: 2 });
		} else out.leadP1 = polygon([ox - 13, 160, SRC_X, 160, SRC_X, top], { open: true, width: 2 });
		out.leadP2 = polygon([ox - 13, 280, SRC_X, 280, SRC_X, bot], { open: true, width: 2 });
		if (ac) {
			out.acSrc = circle(SRC_X, 220, 24, { tone: 'ink' });
			out.acT = text(SRC_X, 218, '~', { size: 30 });
		} else {
			out.plateL = segment(SRC_X - 22, 212, SRC_X + 22, 212, { width: 3 });
			out.plateS = segment(SRC_X - 10, 228, SRC_X + 10, 228, { width: 6 });
		}
		const srcWords: Record<Exclude<Source, 'none'>, string> = {
			dc: 'battery: steady DC',
			switch: 'switching on or off',
			ac: 'AC supply: 230 V'
		};
		out.srcL = text(SRC_X + 8, 320, srcWords[o.source], { size: 15 });
	}
	// Secondary circuit.
	if (o.load !== 'none') {
		out.leadS1 = polygon([ox + 313, 160, LOAD_X, 160, LOAD_X, 196], { open: true, width: 2 });
		out.leadS2 = polygon([ox + 313, 280, LOAD_X, 280, LOAD_X, 244], { open: true, width: 2 });
		if (o.load === 'meter') {
			out.meter = circle(LOAD_X, 220, 24, { tone: 'ink' });
			out.meterT = text(LOAD_X, 220, 'V', { size: 22 });
		} else {
			const lit = o.load === 'lit';
			out.lamp = circle(LOAD_X, 220, 24, { tone: lit ? 'accent' : 'muted', filled: lit });
			out.fil1 = segment(LOAD_X - 17, 203, LOAD_X + 17, 237, { width: 2 });
			out.fil2 = segment(LOAD_X - 17, 237, LOAD_X + 17, 203, { width: 2 });
		}
		if (o.reading)
			out.loadL = text(LOAD_X, 320, o.reading, {
				size: 16,
				tone: o.reading.includes('?') ? 'unknown' : 'ink'
			});
	}
	return out;
}

const FULL = 250;

function predictScene(revealed: boolean): Entities {
	return transformer({
		ox: FULL,
		ns: 230,
		source: 'dc',
		load: 'dark',
		field: 'steady field',
		reading: revealed ? 'lamp: dark' : 'lamp: ?'
	});
}

type Supply = 'dc' | 'switch' | 'ac';
const SUPPLY: Record<
	Supply,
	{ load: Load; field: string; reading: string; vin: string; vout: string }
> = {
	dc: { load: 'dark', field: 'steady field', reading: 'lamp: dark', vin: '6 V DC', vout: '0 V' },
	switch: {
		load: 'lit',
		field: 'field growing|or dying',
		reading: 'lamp: one flash',
		vin: '6 V DC, switched',
		vout: 'a flash'
	},
	ac: {
		load: 'lit',
		field: 'field keeps|changing',
		reading: 'lamp: glows',
		vin: '230 V AC',
		vout: '115 V AC'
	}
};

function supply(k: Supply) {
	const s = SUPPLY[k];
	return {
		scene: {
			entities: transformer({
				ox: FULL,
				ns: 230,
				source: k,
				load: s.load,
				field: s.field,
				reading: s.reading
			})
		},
		metrics: { vin: s.vin, vout: s.vout, turns: '460 : 230', loss: '—' }
	};
}

function turnsStep(ns: number) {
	const vs = 0.5 * ns;
	const kind = ns < 460 ? 'step-down' : ns > 460 ? 'step-up' : 'same voltage';
	return {
		scene: {
			entities: {
				...transformer({
					ox: FULL,
					ns,
					source: 'ac',
					load: 'meter',
					field: 'field keeps|changing',
					reading: `${vs} V`,
					labels: 'turns'
				}),
				head: text(400, 36, `${kind}: 230 V → ${vs} V`, { size: 20, tone: 'result' })
			}
		},
		metrics: { vin: '230 V', vout: `${vs} V`, turns: `460 : ${ns}`, loss: '—' }
	};
}

const SMALL = 100;

function derive(): Entities {
	return {
		...transformer({ ox: SMALL, ns: 230, source: 'none', load: 'none', labels: 'turns' }),
		vinL: text(SMALL + 25, 36, '230 V in', { size: 17 }),
		voutL: text(SMALL + 275, 36, '115 V out', { size: 17, tone: 'result' }),
		work: panel(
			475,
			110,
			300,
			[
				'Each turn: $230 \\div 460 = 0.5$ V',
				'Secondary: $230 \\times 0.5 = 115$ V',
				'$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$',
				'Street: $11\\,000 : 230 \\approx 48 : 1$'
			],
			{ title: 'Volts per turn', highlight: 2, size: 16 }
		)
	};
}

function adapter(revealed: boolean): Entities {
	return {
		...transformer({
			ox: SMALL,
			ns: 60,
			np: 1150,
			source: 'none',
			load: 'none',
			labels: 'turns'
		}),
		vinL: text(SMALL + 25, 36, '230 V in', { size: 17 }),
		voutL: text(SMALL + 275, 36, revealed ? '12 V out' : '? V out', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		work: panel(
			475,
			110,
			300,
			revealed
				? [
						'$V_s = V_p \\times \\dfrac{N_s}{N_p}$',
						'$V_s = 230 \\times \\dfrac{60}{1150}$',
						'$V_s = 12$ V'
					]
				: ['$V_s = V_p \\times \\dfrac{N_s}{N_p}$', '$V_s = ?$'],
			{ title: 'Find $V_s$', highlight: revealed ? 2 : undefined, size: 16 }
		)
	};
}

// ── Step 7: power lines ─────────────────────────────────────────────────────
const LINE: Record<
	number,
	{ v: string; i: string; eq: string; loss: string; pct: string; ratio: string; glow: number }
> = {
	11: { v: '11\\,000', i: '1000', eq: '=', loss: '2000', pct: '18%', ratio: '1 : 1', glow: 1 },
	33: {
		v: '33\\,000',
		i: '333',
		eq: '\\approx',
		loss: '222',
		pct: '2%',
		ratio: '1 : 3',
		glow: 0.33
	},
	132: {
		v: '132\\,000',
		i: '83.3',
		eq: '\\approx',
		loss: '13.9',
		pct: '0.13%',
		ratio: '1 : 12',
		glow: 0.09
	},
	400: {
		v: '400\\,000',
		i: '27.5',
		eq: '=',
		loss: '1.5',
		pct: '0.014%',
		ratio: 'about 1 : 36',
		glow: 0.04
	}
};

function lines(kv: number) {
	const L = LINE[kv] ?? LINE[33]!;
	const plain = L.v.replace('\\,', ',');
	return {
		scene: {
			entities: {
				station: rect(30, 150, 120, 110, { tone: 'muted', fill: 0.3, width: 2 }),
				stationL: text(90, 130, 'power station', { size: 16 }),
				stationP: text(90, 192, '11 MW', { size: 18 }),
				stationV: text(90, 222, 'at 11,000 V', { size: 14, bold: false }),
				link1: segment(150, 205, 166, 205, { width: 2 }),
				up1: circle(182, 205, 16, { tone: 'accent' }),
				up2: circle(198, 205, 16, { tone: 'accent' }),
				upL: text(190, 250, 'step-up', { size: 15 }),
				glow: segment(240, 205, 560, 205, { width: 40, tone: 'error', alpha: L.glow }),
				wireA: segment(214, 190, 586, 190, { width: 2.5 }),
				wireB: segment(214, 220, 586, 220, { width: 2.5 }),
				linesL: text(400, 160, 'power lines: 2 Ω', { size: 16 }),
				lineV: text(400, 250, `line voltage: ${plain} V`, { size: 16, tone: 'result' }),
				down1: circle(602, 205, 16, { tone: 'accent' }),
				down2: circle(618, 205, 16, { tone: 'accent' }),
				downL: text(596, 250, 'step-down', { size: 15 }),
				link2: segment(634, 205, 650, 205, { width: 2 }),
				town: rect(650, 150, 120, 110, { tone: 'teal', fill: 0.2, width: 2 }),
				townL: text(710, 205, 'town', { size: 18 }),
				work: panel(
					130,
					285,
					540,
					[
						`Current: $I = P \\div V = 11\\,000\\,000 \\div ${L.v} ${L.eq} ${L.i}$ A`,
						`Heat lost: $I^2 R ${L.eq === '=' && kv === 11 ? '=' : '\\approx'} ${L.loss}$ kW`,
						`That is ${L.pct} of the power sent`
					],
					{ size: 17, highlight: 1 }
				)
			}
		},
		metrics: { vin: '11,000 V', vout: `${plain} V`, turns: L.ratio, loss: `${L.loss} kW` }
	};
}

// ── Step 8: the mains ───────────────────────────────────────────────────────
const M: Frame = { x: 70, y: 110, w: 330, h: 250, xmin: 0, xmax: 40, ymin: -400, ymax: 400 };
function mains(): Entities {
	const f = (t: number) => 325 * Math.sin((2 * Math.PI * t) / 20);
	const out: Entities = {
		maxes: axes(M, { xstep: 10, ystep: 200, ylabel: 'voltage (V)' }),
		wave: plot(M, sample(M, f, 160), { tone: 'result', width: 3.5 }),
		peakHi: segment(sx(M, 0), sy(M, 325), sx(M, 40), sy(M, 325), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		}),
		peakLo: segment(sx(M, 0), sy(M, -325), sx(M, 40), sy(M, -325), {
			dashed: true,
			width: 1.5,
			tone: 'muted'
		}),
		peakHiL: text(sx(M, 40) + 18, sy(M, 325), '+325 V', { size: 15, anchor: 'start' }),
		peakLoL: text(sx(M, 40) + 18, sy(M, -325), '−325 V', { size: 15, anchor: 'start' }),
		tl: text(M.x + M.w / 2, 400, 'time (ms)', { size: 15 }),
		cable: segment(492, 240, 532, 240, { width: 14, tone: 'muted' })
	};
	const wires: [string, 'accent' | 'blue' | 'result', number, string, string, string][] = [
		['live', 'accent', 140, 'live', 'brown or red', 'swings ±325 V'],
		['neutral', 'blue', 240, 'neutral', 'blue or black', 'stays near 0 V'],
		['earth', 'result', 340, 'earth', 'green', 'safety: to the ground']
	];
	for (const [id, tone, y, name, colour, note] of wires) {
		out[id] = segment(534, 240, 574, y, { width: 4, tone });
		out[`${id}L`] = text(584, y - 22, name, { size: 16, anchor: 'start', tone });
		out[`${id}C`] = text(584, y, colour, { size: 14, anchor: 'start', bold: false, tone: 'muted' });
		out[`${id}N`] = text(584, y + 22, note, { size: 14, anchor: 'start', bold: false });
	}
	return out;
}

// ── Step 9: power station to home ───────────────────────────────────────────
function chain(): Entities {
	const box = (id: string, x: number, y: number, name: string, v: string): Entities => ({
		[id]: rect(x, y, 190, 80, { tone: 'muted', fill: 0.12, width: 2 }),
		[`${id}N`]: text(x + 95, y + 27, name, { size: 17 }),
		[`${id}V`]: text(x + 95, y + 55, v, { size: 18, tone: 'result' })
	});
	return {
		...box('bA', 40, 100, 'power station', '11,000 V'),
		...box('bB', 420, 100, 'grid lines', '400,000 V'),
		...box('bC', 420, 290, 'street lines', '11,000 V'),
		...box('bD', 40, 290, 'your home', '230 V'),
		aAB: segment(240, 140, 410, 140, { arrow: 'end', width: 3, tone: 'accent', label: 'step up' }),
		aBC: segment(515, 190, 515, 280, { arrow: 'end', width: 3, tone: 'accent' }),
		aBCL: text(530, 235, 'step down', { size: 16, anchor: 'start', tone: 'accent' }),
		aCD: segment(410, 330, 240, 330, { arrow: 'end', width: 3, tone: 'accent' }),
		aCDL: text(325, 352, 'pole transformer', { size: 16, tone: 'accent' }),
		note: text(400, 420, 'AC all the way, 50 Hz', { size: 16, bold: false, tone: 'muted' })
	};
}

const lesson: LessonInput = {
	id: 'transformers-and-mains',
	title: 'Transformers and the mains supply',
	summary:
		'The grey box on the pole in your street takes in 11,000 V and sends 230 V to your home, with no moving parts. Find out how, and why power lines run at 400,000 V.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['generators', 'electrical-power'],
	metrics: [
		{ key: 'vin', label: 'Voltage in' },
		{ key: 'vout', label: 'Voltage out' },
		{ key: 'turns', label: 'Turns (in : out)' },
		{ key: 'loss', label: 'Heat lost' }
	],
	goals: [
		{
			text: 'Explain that a transformer only works when the current in its primary coil keeps changing, so it needs AC',
			step: 3
		},
		{ text: 'Use $V_s / V_p = N_s / N_p$ to find the output voltage', step: 6 },
		{
			text: 'Explain why electricity is sent at high voltage: less current, much less heat lost',
			step: 7
		},
		{
			text: 'Describe the mains supply: 230 V AC at 50 Hz, with live, neutral and earth wires',
			step: 8
		}
	],
	steps: [
		{
			short: 'The box on the pole',
			chapter: 'problem',
			title: 'How does a box with no moving parts change the voltage?',
			body: [
				'On many electric poles in Indian towns there is a grey box. Wires bring it electricity at <b>11,000 V</b>. It sends <b>230 V</b> into your home.',
				'It hums a little, but nothing inside it turns. A generator needs movement to make a voltage. How can a box that doesn’t move change one?'
			],
			callout: {
				kind: 'concept',
				text: '230 V is the voltage on every appliance label in India: the mains supply. 11,000 V would be deadly in a house.'
			},
			changes: ['+ electric pole with a transformer', '+ wires to a house', '+ the question'],
			metrics: { vin: '11,000 V', vout: '230 V', turns: '?', loss: '?' },
			scene: { entities: pole() }
		},
		{
			short: 'Two coils, one core',
			chapter: 'predict',
			title: 'Two coils on an iron ring',
			body: [
				'A <b>transformer</b> is two coils of wire wound on one iron ring. The coils don’t touch: no wire joins them.',
				'A battery drives a <b>steady</b> current through the first coil, the <b>primary</b>. It turns the iron into a strong electromagnet. The field passes right through the second coil, the <b>secondary</b>. Does the lamp light?'
			],
			revealBody: [
				'<b>No.</b> The lamp stays dark. The field through the secondary is strong, but it isn’t changing, and as you saw with the generator, only a <b>changing</b> field makes a voltage.'
			],
			callout: {
				kind: 'warn',
				text: 'No current flows through the iron from one coil to the other. The only link between the coils is the magnetic field, and it only makes a voltage while it changes.'
			},
			changes: [
				'− pole',
				'+ iron core with two coils',
				'+ battery and lamp',
				'~ (after you answer) the lamp stays dark'
			],
			metrics: { vin: '6 V DC', vout: '?', turns: '460 : 230', loss: '—' },
			predict: {
				question: 'With a steady current in the primary, the lamp…',
				choices: [
					{
						text: 'glows steadily: the field passes through both coils',
						hint: 'Remember the magnet held still in a coil. A field passing through is not enough.'
					},
					{ text: 'stays dark', correct: true },
					{
						text: 'glows, because current flows through the iron to the other coil',
						hint: 'Iron isn’t a path for this current: the coils are wrapped in insulation and never touch. Only the field links them.'
					}
				]
			},
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: { vin: '6 V DC', vout: '0 V', turns: '460 : 230', loss: '—' }
						}
					: {}
		},
		{
			short: 'Make it change',
			chapter: 'explore',
			title: 'Only a changing field works',
			body: [
				'Try each one. With steady DC the lamp stays dark. At the moment you <b>switch on or off</b>, the field grows or dies away, and the lamp gives one quick flash.',
				'Now feed the primary with <b>AC</b>. Its current reverses 100 times a second, so the field in the iron keeps changing, and the lamp <b>glows</b> all the time.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why the mains is AC. A transformer is a generator with no moving parts: instead of moving a magnet, the changing current changes the field.'
			},
			changes: ['+ switch: steady DC, switch on or off, AC supply', '~ the lamp lights'],
			metrics: supply('dc').metrics,
			interact: {
				kind: 'toggle',
				key: 'supply',
				label: 'Primary',
				value: 'dc',
				options: [
					{ value: 'dc', label: 'Steady DC' },
					{ value: 'switch', label: 'Switch on or off' },
					{ value: 'ac', label: 'AC supply' }
				]
			},
			scene: supply('dc').scene,
			live: (v) => {
				const k = String(v.supply);
				return supply(k === 'switch' || k === 'ac' ? k : 'dc');
			}
		},
		{
			short: 'Count the turns',
			chapter: 'explore',
			title: 'More turns, more volts',
			body: [
				'Change the number of turns on the secondary. With 230 turns, half as many as the primary, you get <b>half</b> the voltage: 115 V. That is a <b>step-down</b> transformer.',
				'With 920 turns, twice as many as the primary, you get <b>twice</b> the voltage: 460 V. That is a <b>step-up</b> transformer. With 24 turns you get 12 V.'
			],
			callout: {
				kind: 'tip',
				text: 'Equal turns give the same voltage out as in. Only the ratio of the turns matters.'
			},
			changes: ['− toggle', '+ voltmeter instead of the lamp', '+ turns slider'],
			metrics: turnsStep(230).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'ns',
						label: 'Secondary turns',
						min: 24,
						max: 920,
						value: 230,
						snaps: [24, 120, 230, 460, 920]
					}
				]
			},
			scene: turnsStep(230).scene,
			live: (v) => turnsStep(Number(v.ns))
		},
		{
			short: 'Volts per turn',
			chapter: 'derive',
			title: 'Why the turns ratio sets the voltage',
			body: [
				'The same changing field passes through <b>every turn</b> of both coils, so every turn gets the same voltage. On the primary, 460 turns share the 230 V: <b>0.5 V per turn</b>.',
				'The secondary’s 230 turns each give 0.5 V too, and they add up: $230 \\times 0.5 = 115$ V. Write it as a rule: <b>$V_s / V_p = N_s / N_p$</b>, where $V$ is voltage, $N$ is the number of turns, $p$ is primary and $s$ is secondary.',
				'The box on the pole has about 48 times as many turns on its primary as on its secondary: $11\\,000 \\div 48 \\approx 230$ V.'
			],
			callout: {
				kind: 'concept',
				text: 'Voltage out ÷ voltage in = turns out ÷ turns in. Twice the turns, twice the voltage: direct proportion.'
			},
			changes: [
				'− slider and voltmeter',
				'~ the transformer moves left',
				'+ volts-per-turn working'
			],
			metrics: { vin: '230 V', vout: '115 V', turns: '460 : 230', loss: '—' },
			scene: { entities: derive() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'A 12 V adapter',
			body: [
				'An old-style adapter for an LED strip has a transformer with 1150 turns on its primary and 60 turns on its secondary. It plugs into the 230 V mains. What voltage does it give?'
			],
			revealBody: [
				'$V_s = 230 \\times \\dfrac{60}{1150} = 12$ V. Check with volts per turn: $230 \\div 1150 = 0.2$ V per turn, and $60 \\times 0.2 = 12$ V.'
			],
			changes: ['~ new turns: 1150 and 60', '~ (after you answer) the working fills in'],
			metrics: { vin: '230 V', vout: '?', turns: '1150 : 60', loss: '—' },
			interact: {
				kind: 'input',
				prompt: 'Output voltage, in volts',
				answer: 12,
				tolerance: 0.1,
				hints: [
					{
						values: [4408, 4408.3, 4408.33],
						text: 'Upside down: fewer turns on the secondary means fewer volts. Multiply by 60 and divide by 1150.'
					},
					{ values: [0.2], text: 'That is the voltage of one turn. The secondary has 60 turns.' }
				],
				otherHint: 'Multiply 230 V by the turns ratio, 60 ÷ 1150.'
			},
			scene: { entities: adapter(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: adapter(true) },
							metrics: { vin: '230 V', vout: '12 V', turns: '1150 : 60', loss: '—' }
						}
					: {}
		},
		{
			short: 'Why 400,000 V?',
			chapter: 'explore',
			title: 'High voltage, low current, little waste',
			body: [
				'A power station sends 11 MW (megawatts: millions of watts) to a town. Power is voltage × current, $P = VI$, so the same power can go as a big current at low voltage or a small current at high voltage.',
				'The wires waste power as heat: $I^2R$. At 11,000 V the current is 1000 A and the lines lose <b>2000 kW</b>, nearly a fifth of everything sent. Step it up to 33,000 V: a third of the current, but a <b>ninth</b> of the heat. At 400,000 V almost nothing is lost.'
			],
			callout: {
				kind: 'warn',
				text: 'A step-up transformer gives no extra energy. Three times the voltage means a third of the current: the power stays the same (a little less, in a real transformer). India’s national grid uses lines at 400,000 V and even 765,000 V for this reason.'
			},
			changes: [
				'− transformer and panel',
				'+ power station, lines and town',
				'+ line-voltage slider'
			],
			metrics: lines(33).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'kv',
						label: 'Line voltage (kV)',
						min: 11,
						max: 400,
						value: 33,
						snaps: [11, 33, 132, 400]
					}
				]
			},
			scene: lines(33).scene,
			live: (v) => lines(Number(v.kv))
		},
		{
			short: 'At your socket',
			chapter: 'insight',
			title: 'The mains: 230 V AC at 50 Hz',
			body: [
				'The supply at your socket is <b>AC at 50 Hz</b>. The live wire’s voltage swings from about +325 V to −325 V and back, 50 times a second. The <b>230 V</b> on labels is its effective value: the steady voltage that would heat a geyser by the same amount.',
				'The <b>live</b> wire carries this changing voltage. The <b>neutral</b> wire stays close to 0 V and completes the circuit. The <b>earth</b> wire connects the metal case of an appliance to the ground, so a fault can’t leave the case live.'
			],
			callout: {
				kind: 'tip',
				text: 'New Indian wiring uses brown for live, blue for neutral and green (or green and yellow) for earth. Older homes use red, black and green. Never open a socket: 230 V can kill.'
			},
			changes: ['− power lines', '+ graph of the mains voltage', '+ live, neutral and earth wires'],
			metrics: { vin: '230 V AC, 50 Hz', vout: 'peaks of ±325 V', turns: '—', loss: '—' },
			scene: { entities: mains() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A transformer is two coils on an iron core. A <b>changing</b> current in the primary makes a changing field, which makes a voltage in the secondary.</li><li>It needs <b>AC</b>: steady DC makes no output.</li><li><b>$V_s / V_p = N_s / N_p$</b>: more turns on the secondary steps the voltage up, fewer steps it down.</li><li>Power is sent at high voltage, so the current is small and the heat lost, $I^2R$, is tiny. The power itself stays the same.</li><li>Indian mains: <b>230 V AC, 50 Hz</b>, with live, neutral and earth wires.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'That completes electricity and magnetism. Next, the course turns to vectors and motion in two dimensions.'
			},
			changes: ['− graph and wires', '+ the journey from power station to home'],
			metrics: {
				vin: '11,000 V',
				vout: '230 V',
				turns: 'about 48 : 1',
				loss: 'small, at high voltage'
			},
			scene: { entities: chain() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A transformer has 1000 turns on the primary and 50 on the secondary. With 230 V AC in, what is the output voltage, in volts?',
			answer: 11.5,
			unit: 'V',
			explain: '$V_s = V_p \\times N_s / N_p = 230 \\times 50 \\div 1000 = 11.5$ V.'
		},
		{
			kind: 'choice',
			question: 'Why is power sent across the country at very high voltage?',
			choices: [
				{ text: 'It makes the power bigger' },
				{ text: 'The current is small, so much less energy is lost as heat', correct: true },
				{ text: 'High voltage travels faster' },
				{ text: 'It makes the wires lighter to carry' }
			],
			explain:
				'For the same power, high voltage means small current, and the heat lost, $I^2R$, is tiny.'
		}
	]
};

export default lesson;
