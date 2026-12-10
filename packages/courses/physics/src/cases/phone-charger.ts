import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/phone-charger.md
 * No physics kit: the transformer is four `rect` core bars with `polygon`
 * ellipse coils, as in transformers-and-mains; the stage chain is `rect`
 * boxes and arrowed `segment`s; waves are `plot`s on shared frames, as in
 * rectifiers. Ids stay fixed (coreT…, p*, s*, cur, prev) so shapes slide.
 *
 * Numbers (checked with python3): mains 230 V, peak 230√2 = 325.3 V, 50 Hz.
 * Turns 230 : 5 = 46 : 1, e.g. 2300 : 50 (0.1 V a turn). Secondary 5 V rms,
 * peak 5√2 = 7.07 V. Bridge drops 2 × 0.7 = 1.4 V: bumps peak 5.67 V.
 * Smoothing: 1 A load, 20 000 μF, stepped every 0.02 ms after a 20 ms
 * warm-up: 5.23 to 5.67 V (ripple 0.44 V; estimate I/(fC) = 0.5 V).
 * Switching about 100 kHz (typical) = 2000 × 50 Hz.
 */

type Entities = Record<string, Entity>;

const MAINS = 230 * Math.SQRT2;
const VPK = 5 * Math.SQRT2;
const DROP = 1.4;
const LOAD = 1; // A
const CAP = 20000e-6; // F
const sec = (t: number) => VPK * Math.sin((2 * Math.PI * t) / 20);
const bumps = (t: number) => Math.max(0, Math.abs(sec(t)) - DROP);

/** Bridge output with the smoothing capacitor feeding a steady 1 A load, 0–40 ms. */
function smoothed() {
	const dt = 0.02;
	let v = 0;
	const pts: number[] = [];
	for (let k = 0; k <= 3000; k++) {
		const t = -20 + k * dt;
		v = Math.max(bumps(t), v - ((LOAD / CAP) * dt) / 1000);
		if (t >= -1e-9 && k % 10 === 0) pts.push(t, v);
	}
	return pts;
}

/** Ellipse as a polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 28) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

// ── Step 1: in and out ─────────────────────────────────────────────────────
const GI: Frame = { x: 90, y: 190, w: 260, h: 160, xmin: 0, xmax: 40, ymin: -400, ymax: 400 };
const GO: Frame = { x: 490, y: 190, w: 260, h: 160, xmin: 0, xmax: 40, ymin: -10, ymax: 10 };

function inOut(): Entities {
	const box = (id: string, x: number, l1: string, l2: string, tone?: Tone): Entities => ({
		[id]: rect(x, 40, 190, 76, { tone, fill: tone ? 0.12 : 0.06, width: 2 }),
		[`${id}1`]: text(x + 95, 64, l1, { size: 16, tone }),
		[`${id}2`]: text(x + 95, 92, l2, { size: tone ? 22 : 16, tone })
	});
	return {
		...box('bS', 30, 'socket', '230 V AC'),
		...box('bC', 305, 'charger', '?', 'unknown'),
		...box('bP', 580, 'phone', '5 V DC'),
		a1: segment(224, 78, 299, 78, { width: 2.5, arrow: 'end' }),
		a2: segment(499, 78, 574, 78, { width: 2.5, arrow: 'end' }),
		gIn: axes(GI, { xstep: 10, ystep: 200, xlabel: 'time (ms)' }),
		wIn: plot(
			GI,
			sample(GI, (t) => MAINS * Math.sin((2 * Math.PI * t) / 20), 160),
			{
				tone: 'accent',
				width: 2.5
			}
		),
		wInL: text(220, 405, 'in: swings ±325 V, 50 times a second', { size: 15, tone: 'accent' }),
		gOut: axes(GO, { xstep: 10, ystep: 5, xlabel: 'time (ms)' }),
		wOut: plot(GO, [0, 5, 40, 5], { tone: 'result', width: 2.5 }),
		wOutL: text(620, 405, 'out: a steady 5 V, one way', { size: 15, tone: 'result' })
	};
}

// ── Steps 2 and 3: the transformer ─────────────────────────────────────────
const OX = 60;

function coil(prefix: string, cx: number, n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const y = 150 + (140 * (i + 0.5)) / n;
		out[`${prefix}${i}`] = polygon(ellipse(cx, y, 38, 8), { tone: 'accent', fill: 0, width: 2.5 });
	}
	return out;
}

function transformer(turns: boolean): Entities {
	return {
		coreT: rect(OX, 90, 300, 50, { tone: 'muted', fill: 0.4, width: 2 }),
		coreB: rect(OX, 300, 300, 50, { tone: 'muted', fill: 0.4, width: 2 }),
		coreL: rect(OX, 140, 50, 160, { tone: 'muted', fill: 0.4, width: 2 }),
		coreR: rect(OX + 250, 140, 50, 160, { tone: 'muted', fill: 0.4, width: 2 }),
		coreLabel: text(OX + 150, 220, 'iron core', { size: 16 }),
		...coil('p', OX + 25, 8),
		...coil('s', OX + 275, 3),
		vinL: text(OX + 25, 60, '230 V in', { size: 17 }),
		voutL: text(OX + 275, 60, '5 V out', { size: 17, tone: 'result' }),
		pL: text(OX + 25, 380, turns ? '2300 turns' : 'primary', { size: 16 }),
		sL: text(OX + 275, 380, turns ? '50 turns' : 'secondary', { size: 16 })
	};
}

const GT: Frame = { x: 470, y: 60, w: 290, h: 270, xmin: 0, xmax: 40, ymin: -10, ymax: 10 };

function predictScene(revealed: boolean): Entities {
	return {
		...transformer(false),
		gT: axes(GT, { xstep: 10, ystep: 5, xlabel: 'time (ms)', ylabel: 'voltage (V)' }),
		wT: plot(GT, revealed ? sample(GT, sec, 160) : [0, 0, 0.01, 0], {
			tone: 'result',
			width: 2.5,
			alpha: revealed ? 1 : 0
		}),
		q: text(615, 140, '?', { size: 48, tone: 'unknown', alpha: revealed ? 0 : 1 }),
		wTL: text(615, 405, revealed ? '5 V AC: swings ±7.1 V' : 'out of the secondary: ?', {
			size: 15,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Step 4: the four stages ────────────────────────────────────────────────
type Stage = 'xf' | 'bridge' | 'cap' | 'chip';
const STAGES: Stage[] = ['xf', 'bridge', 'cap', 'chip'];
const NAMES: Record<Stage, string> = {
	xf: 'transformer',
	bridge: 'bridge',
	cap: 'capacitor',
	chip: 'control chip'
};
const GS: Frame = { x: 90, y: 130, w: 640, h: 220, xmin: 0, xmax: 40, ymin: -8, ymax: 8 };
const CURVES: Record<Stage, number[]> = {
	xf: sample(GS, sec, 200),
	bridge: sample(GS, bumps, 400),
	cap: smoothed(),
	chip: [0, 5, 40, 5]
};
const CAPTION: Record<Stage, string> = {
	xf: 'after the transformer: 5 V AC, swings ±7.1 V',
	bridge: 'after the bridge: one-way bumps, 0 to 5.7 V, 100 a second',
	cap: 'with a capacitor: 5.2 to 5.7 V (1 A load, 20,000 μF)',
	chip: 'after the chip: a steady 5.0 V DC'
};
const VOUT: Record<Stage, string> = {
	xf: '5 V AC',
	bridge: '0 to 5.7 V',
	cap: '5.2 to 5.7 V',
	chip: '5.0 V DC'
};

function stages(k: Stage) {
	const at = STAGES.indexOf(k);
	const out: Entities = {
		gS: axes(GS, { xstep: 10, ystep: 4, xlabel: 'time (ms)', ylabel: 'voltage (V)' }),
		prev: plot(GS, at > 0 ? CURVES[STAGES[at - 1]!] : [0, 0, 0.01, 0], {
			tone: 'muted',
			width: 2,
			dashed: true,
			alpha: at > 0 ? 1 : 0
		}),
		cur: plot(GS, CURVES[k], { tone: 'result', width: 3 }),
		capL: text(410, 410, CAPTION[k], { size: 16, tone: 'result' })
	};
	STAGES.forEach((s, i) => {
		const x = 30 + i * 190;
		const tone: Tone = i === at ? 'result' : i < at ? 'given' : 'muted';
		const alpha = i > at ? 0.45 : 1;
		out[`st${i}`] = rect(x, 30, 160, 60, { tone, fill: i === at ? 0.15 : 0.05, width: 2, alpha });
		out[`st${i}L`] = text(x + 80, 60, NAMES[s], { size: 16, tone, alpha });
		if (i < 3) out[`sa${i}`] = segment(x + 162, 60, x + 188, 60, { width: 2.5, arrow: 'end' });
	});
	return {
		scene: { entities: out },
		metrics: { vin: '230 V AC', vout: VOUT[k], ratio: '46 : 1', f: '50 Hz' }
	};
}

// ── Steps 5 and 6: old and modern chargers ─────────────────────────────────
/** A charger case with a square iron core of side s inside, centred at (cx, cy). */
function charger(id: string, cx: number, cy: number, w: number, h: number, s: number): Entities {
	const b = Math.max(6, s / 5);
	const x = cx - s / 2;
	const y = cy - s / 2;
	return {
		[id]: rect(cx - w / 2, cy - h / 2, w, h, { tone: 'ink', fill: 0.08, width: 2.5 }),
		[`${id}C1`]: rect(x, y, s, b, { tone: 'muted', fill: 0.5, width: 1.5 }),
		[`${id}C2`]: rect(x, y + s - b, s, b, { tone: 'muted', fill: 0.5, width: 1.5 }),
		[`${id}C3`]: rect(x, y + b, b, s - 2 * b, { tone: 'muted', fill: 0.5, width: 1.5 }),
		[`${id}C4`]: rect(x + s - b, y + b, b, s - 2 * b, { tone: 'muted', fill: 0.5, width: 1.5 })
	};
}

const done = { vin: '230 V AC', vout: '5.0 V DC', ratio: '46 : 1', f: 'about 100 kHz' };

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['transformers-and-mains', 'rectifiers'],
	lesson: {
		id: 'phone-charger',
		title: 'From 230 V AC to 5 V DC',
		summary:
			'The socket gives 230 V that swings both ways 50 times a second. Your phone wants a steady 5 V. Open up the charger (on screen, never for real) and follow the voltage through it.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'vin', label: 'Input' },
			{ key: 'vout', label: 'Output' },
			{ key: 'ratio', label: 'Turns ratio' },
			{ key: 'f', label: 'Frequency' }
		],
		steps: [
			{
				short: 'AC in, DC out',
				chapter: 'problem',
				title: 'What happens inside a charger?',
				body: [
					'The socket gives <b>230 V AC</b>: the voltage swings up to +325 V and down to −325 V, 50 times a second. A phone battery charges from a steady <b>5 V DC</b>: current that always flows one way.',
					'The charger turns one into the other. What does it do to the voltage, and how?'
				],
				changes: ['+ socket, charger and phone', '+ the voltage in and out'],
				metrics: { vin: '230 V AC', vout: '5 V DC', ratio: '?', f: '50 Hz' },
				scene: { entities: inOut() }
			},
			{
				short: 'First, a transformer',
				chapter: 'predict',
				title: 'What comes out of the transformer?',
				body: [
					'Inside an old-style charger, the first part is a transformer that steps 230 V down to 5 V.'
				],
				revealBody: [
					'<b>5 V AC.</b> The output swings both ways 50 times a second, like the mains, only smaller: its peak is $5 \\times \\sqrt2 \\approx 7.1$ V. The phone can’t use it yet.'
				],
				changes: ['− the chain and graphs', '+ a transformer', '~ (after you answer) its output'],
				metrics: { vin: '230 V AC', vout: '?', ratio: '?', f: '50 Hz' },
				predict: {
					question: 'What comes out of the transformer’s secondary coil?',
					choices: [
						{
							text: 'A steady 5 V DC, ready for the phone',
							hint: 'A transformer only changes the size of an AC voltage. The field in its core keeps reversing, so the output keeps reversing too.'
						},
						{
							text: 'Nothing: a transformer needs DC to work',
							hint: 'It is the other way round. Only a changing current makes a changing field, so a transformer needs AC.'
						},
						{
							text: '230 V DC: the transformer only changes AC to DC',
							hint: 'A transformer changes the size of the voltage, set by its turns. It doesn’t change the direction.'
						},
						{ text: '5 V AC, still swinging both ways', correct: true }
					]
				},
				scene: { entities: predictScene(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: predictScene(true) },
								metrics: { vin: '230 V AC', vout: '5 V AC', ratio: '?', f: '50 Hz' }
							}
						: {}
			},
			{
				short: 'Turns ratio 46 : 1',
				chapter: 'derive',
				title: 'How many turns?',
				body: [
					'From the transformers lesson, $V_s / V_p = N_s / N_p$. To go from 230 V to 5 V, the primary needs $230 \\div 5 =$ <b>46 times</b> as many turns as the secondary: a turns ratio of <b>46 : 1</b>.',
					'With 2300 turns on the primary, each turn gets $230 \\div 2300 = 0.1$ V. The secondary’s 50 turns add up to $50 \\times 0.1 = 5$ V.'
				],
				callout: {
					kind: 'concept',
					text: '5 V here is the effective (rms) value. The peak is $5 \\times \\sqrt2 \\approx 7.1$ V, which matters in the next step.'
				},
				changes: ['~ the coils get their turns', '+ turns-ratio working'],
				metrics: { vin: '230 V AC', vout: '5 V AC', ratio: '46 : 1', f: '50 Hz' },
				scene: {
					entities: {
						...transformer(true),
						work: panel(
							430,
							60,
							345,
							[
								'$\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p}$',
								'$230 : 5 = 46 : 1$',
								'for example 2300 turns : 50 turns',
								'each turn: $230 \\div 2300 = 0.1$ V',
								'secondary: $50 \\times 0.1 = 5$ V'
							],
							{ title: 'Turns ratio', size: 16, lineH: 38, highlight: 1 }
						)
					}
				}
			},
			{
				short: 'AC to DC',
				chapter: 'explore',
				title: 'Follow the voltage, stage by stage',
				body: [
					'Use the toggle to follow the voltage. A <b>bridge</b> of four diodes flips the bottom halves up, so the current only flows one way. Two diodes are in the path at a time, so it loses $2 \\times 0.7 = 1.4$ V: the bumps peak at $7.1 - 1.4 = 5.7$ V.',
					'A big <b>capacitor</b> fills the gaps between bumps. A small control chip trims what is left to a steady <b>5.0 V</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Real designs give the secondary a few more turns than 46 : 1 would, so the chip always has a little spare voltage to trim away.'
				},
				changes: ['− the transformer', '+ the four stages', '+ graph of the voltage at each stage'],
				metrics: stages('xf').metrics,
				interact: {
					kind: 'toggle',
					key: 'stage',
					label: 'Stage',
					value: 'xf',
					options: [
						{ value: 'xf', label: 'Transformer' },
						{ value: 'bridge', label: 'Bridge' },
						{ value: 'cap', label: 'Capacitor' },
						{ value: 'chip', label: 'Control chip' }
					]
				},
				scene: stages('xf').scene,
				live: (vars) => {
					const k = String(vars.stage) as Stage;
					return stages(STAGES.includes(k) ? k : 'xf');
				}
			},
			{
				short: 'Why chargers shrank',
				chapter: 'insight',
				title: 'Switching fast makes the transformer tiny',
				body: [
					'A 50 Hz transformer needs a heavy iron core. Each turn’s voltage comes from how fast the field in the core changes, and at 50 Hz it changes slowly.',
					'A modern charger first rectifies the mains, then switches it on and off about <b>100,000 times a second</b> (a typical figure). The field changes 2000 times faster, so a far smaller core gives each turn its voltage, and the transformer fits in your palm.'
				],
				callout: {
					kind: 'warn',
					text: 'Never open a charger, even unplugged. Its first capacitor charges to about 325 V, the mains peak, and it can hold a dangerous charge for a while after you pull the plug.'
				},
				changes: ['− the stages', '+ old and modern chargers', '+ inside a modern charger'],
				metrics: done,
				scene: {
					entities: {
						...charger('old', 125, 200, 170, 170, 120),
						oldL: text(125, 315, 'old adapter: 50 Hz', { size: 15 }),
						oldL2: text(125, 340, 'a few hundred grams', { size: 14, tone: 'muted' }),
						...charger('new', 300, 225, 70, 90, 34),
						newL: text(300, 315, 'modern charger', { size: 15 }),
						newL2: text(300, 340, 'a few tens of grams', { size: 14, tone: 'muted' }),
						inside: panel(
							372,
							60,
							403,
							[
								'1. diodes: 230 V AC → 325 V DC',
								'2. chop it: 100,000 times a second',
								'3. a tiny transformer steps it down',
								'4. diodes and a capacitor: 5 V DC'
							],
							{ title: 'Inside a modern charger', size: 16, lineH: 38 }
						),
						fast: text(573, 300, '$100\\,000 \\div 50 = 2000$ times faster', { size: 17 }),
						iron: text(573, 335, 'far less iron needed', { size: 15, tone: 'muted' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A transformer steps 230 V AC down to 5 V AC with a turns ratio of $230 : 5 = 46 : 1$. It can’t make DC.</li><li>A bridge of four diodes makes the current one-way; it costs about 1.4 V.</li><li>A capacitor fills the gaps, and a control chip holds a steady 5 V.</li><li>Modern chargers switch about 100,000 times a second, so their transformer can be tiny.</li><li>Physics used: transformers and the mains; rectifiers.</li></ul>'
				],
				changes: ['− the old adapter', '+ the rules'],
				metrics: done,
				scene: {
					entities: {
						...charger('new', 180, 200, 120, 150, 60),
						newL: text(180, 100, '230 V AC in', { size: 16 }),
						newL2: text(180, 305, '5 V DC out', { size: 16, tone: 'result' }),
						rules: panel(
							360,
							90,
							415,
							[
								'transformer: $230 : 5 = 46 : 1$',
								'bridge of diodes: one way only',
								'capacitor: fills the gaps',
								'fast switching: tiny transformer'
							],
							{ title: 'From 230 V AC to 5 V DC', size: 16, lineH: 38 }
						)
					}
				}
			}
		]
	}
};

export default study;
