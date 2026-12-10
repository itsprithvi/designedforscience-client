import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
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
 * Storyboard: curriculum/10-thermodynamics/01-thermal-equilibrium.md
 * No physics kit yet: the beaker and can are open polygons with filled water
 * polygons, and each thermometer is a tube polygon, a bulb counter and a thick
 * column segment. Persistent ids: bk* (beaker), cn* (can), tB* / tC*
 * (beaker and can thermometers), fl* (energy arrows), q* (question text).
 *
 * Model: the beaker is insulated. The temperature gap shrinks as 60·e^(−t/1.5)
 * (t in minutes); the can is 35 + 45·e^(−t/1.5) and the beaker 35 − 15·e^(−t/1.5),
 * so the can's loss (100 g) always equals the beaker's gain (300 g).
 * 0 min → 80 / 20 °C, 1 → 58.1 / 27.3, 2 → 46.9 / 31.0, 4 → 38.1 / 34.0,
 * 8 → 35.2 / 34.9, 20 → 35.0 / 35.0. Final (100·80 + 300·20) / 400 = 35 °C.
 */

type Entities = Record<string, Entity>;

const M_CAN = 100; // g
const M_BEAKER = 300; // g
const T_CAN0 = 80; // °C
const T_BEAKER0 = 20; // °C
const T_END = (M_CAN * T_CAN0 + M_BEAKER * T_BEAKER0) / (M_CAN + M_BEAKER); // 35 °C
const TAU = 1.5; // minutes
const C_WATER = 4.2; // J per g per °C
const LATE = 20; // minutes: "a long wait"

const decay = (t: number) => Math.exp(-t / TAU);
const tCan = (t: number) => T_END + (T_CAN0 - T_END) * decay(t);
const tBeaker = (t: number) => T_END - (T_END - T_BEAKER0) * decay(t);
/** "80", "58.1", "35" */
const deg = (T: number) => `${Number(T.toFixed(1))}`;
const degC = (T: number) => `${deg(T)} °C`;
const fmtJ = (j: number) => Math.round(j).toLocaleString('en-US').replace(/,/g, '\\,');

const metricsAt = (t: number) => ({
	time: `${t} min`,
	can: degC(tCan(t)),
	beaker: degC(tBeaker(t))
});

// ── Thermometer ─────────────────────────────────────────────────────────────
interface ThermoOpts {
	/** Length of the tube above the bulb. */
	len?: number;
	tone?: Tone;
	/** Show the reading above the tube. */
	reading?: boolean;
	size?: number;
}

/** A thermometer with its bulb centred at (x, bulbY), reading T °C on a 0–100 °C scale. */
function thermometer(
	id: string,
	x: number,
	bulbY: number,
	T: number,
	o: ThermoOpts = {}
): Entities {
	const len = o.len ?? 270;
	const tone = o.tone ?? 'error';
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 20) * T) / 100;
	const out: Entities = {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone })
	};
	if (o.reading !== false)
		out[`${id}Read`] = text(x, top - 18, degC(T), { size: o.size ?? 20, tone });
	return out;
}

// ── Beaker with the can standing in it ──────────────────────────────────────
interface BeakerOpts {
	/** Draw the "can: 100 g · beaker: 300 g" label underneath. */
	label?: boolean;
	/** Shrink the whole picture towards its bottom-left corner. */
	scale?: number;
	/** Show the energy-flow arrows (thickness follows the temperature gap). */
	flow?: boolean;
}

function beaker(hot: number, cold: number, o: BeakerOpts = {}): Entities {
	const out: Entities = {
		bk: polygon([60, 150, 60, 400, 360, 400, 360, 150], { open: true, width: 5, tone: 'muted' }),
		bkWL: polygon([63, 200, 188, 200, 188, 397, 63, 397], { tone: 'blue', fill: 0.22, width: 0 }),
		bkWR: polygon([312, 200, 357, 200, 357, 397, 312, 397], { tone: 'blue', fill: 0.22, width: 0 }),
		cn: polygon([190, 170, 190, 397, 310, 397, 310, 170], { open: true, width: 3 }),
		cnW: polygon([193, 220, 307, 220, 307, 394, 193, 394], { tone: 'error', fill: 0.22, width: 0 }),
		...thermometer('tB', 120, 350, cold, { tone: 'blue' }),
		...thermometer('tC', 270, 350, hot, { tone: 'error' })
	};
	if (o.flow) {
		const gap = hot - cold;
		const w = 1 + gap / 7;
		const a = gap > 0.5 ? 1 : 0;
		out.flL = segment(195, 380, 140, 380, { width: w, arrow: 'end', tone: 'error', alpha: a });
		out.flR = segment(305, 380, 352, 380, { width: w, arrow: 'end', tone: 'error', alpha: a });
		out.flT = text(165, 362, 'energy', { size: 14, tone: 'error', alpha: a });
	}
	if (o.label !== false)
		out.bkLab = text(210, 420, 'can: 100 g of water · beaker: 300 g of water', {
			size: 15,
			tone: 'muted'
		});
	const s = o.scale ?? 1;
	if (s !== 1)
		for (const e of Object.values(out)) {
			e.scale = s;
			e.origin = [40, 400];
		}
	return out;
}

const startBeaker = () => beaker(T_CAN0, T_BEAKER0);
const endBeaker = () => beaker(tCan(LATE), tBeaker(LATE));

// ── Step 3: watch it settle ─────────────────────────────────────────────────
const G: Frame = { x: 450, y: 60, w: 310, h: 300, xmin: 0, xmax: 8, ymin: 0, ymax: 100 };

function settle(t: number) {
	const to = Math.max(t, 0.01);
	const n = Math.max(4, Math.round(t * 10));
	return {
		scene: {
			entities: {
				...beaker(tCan(t), tBeaker(t), { flow: true }),
				graph: axes(G, { xstep: 1, ystep: 20, xlabel: 'time (min)', ylabel: 'temperature (°C)' }),
				endLine: segment(sx(G, 0), sy(G, T_END), sx(G, 8), sy(G, T_END), {
					width: 1.5,
					dashed: true,
					tone: 'muted'
				}),
				endLab: text(745, sy(G, T_END) - 14, degC(T_END), {
					size: 15,
					anchor: 'end',
					tone: 'muted'
				}),
				hotCurve: plot(G, sample(G, tCan, n, 0, to), { tone: 'error' }),
				coldCurve: plot(G, sample(G, tBeaker, n, 0, to), { tone: 'blue' }),
				hotPt: point(G, t, tCan(t), { tone: 'error' }),
				coldPt: point(G, t, tBeaker(t), { tone: 'blue' })
			}
		},
		metrics: metricsAt(t)
	};
}

// ── Step 4: energy working ──────────────────────────────────────────────────
const dropCan = T_CAN0 - T_END; // 45
const riseBeaker = T_END - T_BEAKER0; // 15
const lost = M_CAN * dropCan * C_WATER; // 18 900 J
const gained = M_BEAKER * riseBeaker * C_WATER; // 18 900 J

// ── Step 5: close-up of the can wall ────────────────────────────────────────
const LEFT: [number, number, number][] = [
	[400, 120, 150],
	[480, 110, 30],
	[420, 210, 200],
	[380, 300, 100],
	[470, 290, 330],
	[520, 215, 160]
];

function closeUp(): Entities {
	const out: Entities = {
		wall: segment(560, 90, 560, 340, { width: 8, tone: 'muted' }),
		hB: text(450, 62, 'beaker water', { size: 16, tone: 'blue' }),
		hC: text(670, 62, 'can water', { size: 16, tone: 'error' }),
		eIn: segment(500, 180, 620, 180, { width: 4, arrow: 'end', tone: 'accent' }),
		eOut: segment(620, 250, 500, 250, { width: 4, arrow: 'end', tone: 'accent' }),
		eLab: text(540, 385, 'At 35 °C, equal energy flows each way', { size: 17 })
	};
	const L = 28;
	LEFT.forEach(([x, y, a], i) => {
		const r = (a * Math.PI) / 180;
		const rx = 1120 - x;
		const ra = Math.PI - r;
		out[`pB${i}`] = counter(x, y, { r: 10, tone: 'blue' });
		out[`vB${i}`] = segment(x, y, x + L * Math.cos(r), y - L * Math.sin(r), {
			width: 2,
			arrow: 'end',
			tone: 'blue'
		});
		out[`pC${i}`] = counter(rx, y, { r: 10, tone: 'error' });
		out[`vC${i}`] = segment(rx, y, rx + L * Math.cos(ra), y - L * Math.sin(ra), {
			width: 2,
			arrow: 'end',
			tone: 'error'
		});
	});
	return out;
}

// ── Step 6: the zeroth law ──────────────────────────────────────────────────
type ZKey = 'a' | 'b' | 'ab';

function zeroth(key: ZKey) {
	const inGlass = key === 'ab';
	const block = inGlass
		? rect(330, 317, 70, 50, { tone: 'accent', fill: 0.6 })
		: rect(115, 320, 70, 50, { tone: 'accent', fill: 0.6 });
	const thermo =
		key === 'a'
			? thermometer('tZ', 150, 309, T_END, { len: 190, tone: 'accent' })
			: thermometer('tZ', 420, 345, T_END, { len: 190, tone: 'accent' });
	const out: Entities = {
		table: segment(60, 370, 480, 370, { width: 4, tone: 'muted' }),
		blockA: block,
		labA: text(
			inGlass ? 365 : 150,
			inGlass ? 412 : 392,
			inGlass ? 'A is inside B' : 'A: copper block',
			{
				size: 15,
				tone: 'muted'
			}
		),
		glass: polygon([320, 250, 320, 370, 440, 370, 440, 250], {
			open: true,
			width: 3,
			tone: 'muted'
		}),
		glassW: polygon([323, 280, 437, 280, 437, 367, 323, 367], {
			tone: 'blue',
			fill: 0.22,
			width: 0
		}),
		labB: text(380, 392, 'B: glass of water', { size: 15, tone: 'muted' }),
		labC: text(key === 'a' ? 170 : 436, key === 'a' ? 200 : 236, 'C', {
			size: 18,
			tone: 'accent',
			anchor: 'start'
		}),
		...thermo,
		zLaw: panel(480, 80, 290, ['C on A: 35 °C', 'C in B: 35 °C', 'So A and B: same temperature'], {
			title: 'Zeroth law',
			size: 17,
			highlight: key === 'a' ? 0 : key === 'b' ? 1 : 2
		})
	};
	if (inGlass) out.noFlow = text(625, 300, 'No energy flows:', { size: 18, tone: 'result' });
	if (inGlass) out.noFlow2 = text(625, 326, 'nothing changes', { size: 18, tone: 'result' });
	return { scene: { entities: out }, metrics: metricsAt(LATE) };
}

// ── Step 7: two spoons ──────────────────────────────────────────────────────
function oval(cx: number, cy: number, rx: number, ry: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * 2 * Math.PI;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

function spoons(revealed: boolean) {
	const out: Entities = {
		sTable: segment(60, 330, 520, 330, { width: 4, tone: 'muted' }),
		mBowl: polygon(oval(115, 312, 35, 16), { tone: 'muted', fill: 0.5 }),
		mHandle: rect(150, 309, 130, 7, { tone: 'muted', fill: 0.5 }),
		wBowl: polygon(oval(335, 312, 35, 16), { tone: 'accent', fill: 0.5 }),
		wHandle: rect(370, 309, 130, 7, { tone: 'accent', fill: 0.5 }),
		mLab: text(190, 355, revealed ? 'metal: 20 °C' : 'metal', {
			size: 17,
			tone: revealed ? 'result' : 'ink'
		}),
		wLab: text(410, 355, revealed ? 'wood: 20 °C' : 'wood', {
			size: 17,
			tone: revealed ? 'result' : 'ink'
		}),
		...thermometer('tR', 640, 330, 20, { len: 220, tone: 'blue' }),
		rLab: text(640, 365, 'room air', { size: 15, tone: 'muted' })
	};
	if (revealed) {
		out.fTxt = text(310, 150, 'your fingertip: 33 °C', { size: 16, tone: 'accent' });
		out.fM = counter(200, 185, { r: 14, tone: 'accent' });
		out.fW = counter(420, 185, { r: 14, tone: 'accent' });
		out.aM = segment(200, 205, 200, 292, { width: 8, arrow: 'end', tone: 'error' });
		out.aW = segment(420, 205, 420, 292, { width: 2, arrow: 'end', tone: 'error' });
		out.aMl = text(220, 250, 'fast', { size: 16, anchor: 'start', tone: 'error' });
		out.aWl = text(440, 250, 'slow', { size: 16, anchor: 'start', tone: 'error' });
	}
	return { entities: out };
}

const lesson: LessonInput = {
	id: 'thermal-equilibrium',
	title: 'Thermal equilibrium and the zeroth law',
	summary:
		'Put a can of hot water inside a beaker of cold water. Where do the two temperatures end up, and why does a thermometer work at all?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['temperature', 'internal-energy-and-heat'],
	metrics: [
		{ key: 'time', label: 'Time' },
		{ key: 'can', label: 'Can' },
		{ key: 'beaker', label: 'Beaker' }
	],
	goals: [
		{ text: 'Predict that two things in contact end at the same temperature', step: 2 },
		{ text: 'Watch energy flow from hot to cold and slow down as the gap closes', step: 3 },
		{ text: 'Work out the final temperature from “energy lost = energy gained”', step: 4 },
		{ text: 'State the zeroth law and explain why a thermometer works', step: 6 }
	],
	steps: [
		{
			short: 'Hot can, cold water',
			chapter: 'problem',
			title: 'Where do the two temperatures end up?',
			body: [
				'A metal can holds 100 g of hot water at 80 °C. You stand it in a beaker of 300 g of cold water at 20 °C. The beaker is wrapped up well, so the room takes no energy from it.',
				'Leave them alone for a few minutes. <b>Where do the two temperatures end up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Temperature tells you how hot something is. Heat is energy that moves because of a temperature difference.'
			},
			changes: [
				'+ beaker of cold water',
				'+ can of hot water',
				'+ two thermometers',
				'+ the question'
			],
			metrics: metricsAt(0),
			scene: {
				entities: {
					...startBeaker(),
					q1: text(590, 110, 'Leave them for a while.', { size: 22, tone: 'muted' }),
					q2: text(590, 160, 'Where do the two', { size: 24 }),
					q3: text(590, 195, 'temperatures end up?', { size: 24 }),
					qT: text(590, 290, '? °C', { size: 56, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'What happens if you wait?',
			body: ['Think about what the energy does. Which of these is true after a long wait?'],
			revealBody: [
				'Energy flows out of the hot can into the cold water. The can cools and the water around it warms, until <b>both are at the same temperature</b>. Here that is 35 °C, somewhere between 20 °C and 80 °C.',
				'Then the flow stops. Step 4 shows why it is 35 °C and not 50 °C.'
			],
			changes: ['~ the question', '~ (after you answer) both thermometers → 35 °C'],
			metrics: metricsAt(0),
			predict: {
				question: 'After a long wait…',
				choices: [
					{
						text: 'both end at the same temperature, somewhere between 20 °C and 80 °C',
						correct: true
					},
					{
						text: 'the can cools to 20 °C, and the beaker water stays at 20 °C',
						hint: 'The energy that leaves the can has to go somewhere. It goes into the beaker water, so that water must warm up.'
					},
					{
						text: 'energy flows until both hold the same amount of energy',
						hint: 'The flow stops when the temperatures match, not the energies. There is three times as much water in the beaker.'
					},
					{
						text: 'cold flows from the beaker into the can until it runs out',
						hint: 'Nothing called cold flows. Cold only means less energy. Energy flows from the hot can into the cold water.'
					}
				]
			},
			scene: {
				entities: {
					...startBeaker(),
					q2: text(590, 160, 'After a long wait…', { size: 24 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...endBeaker(),
									q2: text(590, 160, 'After a long wait…', { size: 24 }),
									qT: text(590, 260, `Both: ${degC(T_END)}`, { size: 36, tone: 'result' })
								}
							},
							metrics: metricsAt(LATE)
						}
					: {}
		},
		{
			short: 'Watch it settle',
			chapter: 'explore',
			title: 'Energy flows from hot to cold',
			body: [
				'Drag the time slider. The can cools and the beaker water warms. Energy flows <b>from hot to cold</b>, through the wall of the can.',
				`Watch the arrows. When the temperature gap is big, the energy flows fast. As the gap shrinks, the flow slows, so the curves level off. By 8 min the gap is only ${deg(tCan(8) - tBeaker(8))} °C.`
			],
			callout: {
				kind: 'tip',
				text: 'The can falls 45 °C but the beaker rises only 15 °C. The same energy is shared out among three times as much water.'
			},
			changes: ['+ energy arrows', '+ graph of both temperatures against time', '+ time slider'],
			metrics: settle(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (min)', min: 0, max: 8, step: 0.5, value: 0 }]
			},
			scene: settle(0).scene,
			live: (v) => settle(Number(v.t))
		},
		{
			short: 'Why 35 °C?',
			chapter: 'derive',
			title: 'Energy lost = energy gained',
			body: [
				'Warming 1 g of water by 1 °C always takes about <b>4.2 J</b> of energy (J is the joule, the unit of energy). Cooling 1 g of water by 1 °C gives the same 4.2 J back.',
				'The beaker is wrapped, so every joule the can loses goes into the beaker water. The can loses 18 900 J and the beaker gains 18 900 J. <b>Energy lost = energy gained.</b>',
				'That is why the end is 35 °C: 100 g falling 45 °C balances 300 g rising 15 °C. Three times the water moves one third as far.'
			],
			callout: {
				kind: 'insight',
				text: 'Try 50 °C: the can would lose 100 × 30 × 4.2 = 12 600 J, but the beaker would need 300 × 30 × 4.2 = 37 800 J. The energy doesn’t balance, so 50 °C is wrong.'
			},
			changes: ['− graph', '− energy arrows', '+ energy working'],
			metrics: metricsAt(LATE),
			scene: {
				entities: {
					...endBeaker(),
					work: panel(
						410,
						70,
						360,
						[
							`Can: $${M_CAN}\\ \\text{g}$ falls $${T_CAN0} - ${T_END} = ${dropCan}\\ ^\\circ\\text{C}$`,
							`Lost: $${M_CAN} \\times ${dropCan} \\times ${C_WATER} = ${fmtJ(lost)}\\ \\text{J}$`,
							`Beaker: $${M_BEAKER}\\ \\text{g}$ rises $${T_END} - ${T_BEAKER0} = ${riseBeaker}\\ ^\\circ\\text{C}$`,
							`Gained: $${M_BEAKER} \\times ${riseBeaker} \\times ${C_WATER} = ${fmtJ(gained)}\\ \\text{J}$`,
							'Lost = gained ✓'
						],
						{ title: 'Share the energy', size: 17, highlight: 4 }
					),
					balance: text(
						590,
						330,
						`$${M_CAN} \\times ${dropCan} = ${M_BEAKER} \\times ${riseBeaker}$`,
						{
							size: 24,
							tone: 'result'
						}
					)
				}
			}
		},
		{
			short: 'Still busy inside',
			chapter: 'insight',
			title: 'What thermal equilibrium means',
			body: [
				'When the temperatures match, the particles have not stopped. They still jiggle and bump into the wall, and they still pass energy across it. But now <b>as much energy goes each way</b>, so nothing changes overall.',
				'Two things in contact that no longer change each other’s temperature are in <b>thermal equilibrium</b>. They are at the same temperature.'
			],
			callout: {
				kind: 'warn',
				text: 'Equilibrium means equal temperatures, not equal energy. At 35 °C the 300 g of beaker water holds three times as much internal energy as the 100 g in the can.'
			},
			changes: [
				'~ beaker shrinks to the left',
				'+ close-up of the can wall',
				'+ energy arrows both ways'
			],
			metrics: metricsAt(LATE),
			scene: {
				entities: {
					...beaker(tCan(LATE), tBeaker(LATE), { scale: 0.7, label: false }),
					...closeUp()
				}
			}
		},
		{
			short: 'The zeroth law',
			chapter: 'explore',
			title: 'Why a thermometer works',
			body: [
				'Thermometer C touches block A and settles at 35 °C. Then it touches the water B and also settles at 35 °C. Now drop A into B. What happens?',
				'Nothing. No energy flows, because they are already at the same temperature. This is the <b>zeroth law of thermodynamics</b>: if A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.'
			],
			callout: {
				kind: 'concept',
				text: 'That is how a thermometer works. It shares energy with you until it reaches equilibrium with you, then it shows its own temperature, which is now yours.'
			},
			changes: [
				'− beaker and close-up',
				'+ block A, water B, thermometer C',
				'+ three cases to switch between'
			],
			metrics: zeroth('a').metrics,
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'a',
				options: [
					{ value: 'a', label: 'C touches A' },
					{ value: 'b', label: 'C touches B' },
					{ value: 'ab', label: 'A goes into B' }
				]
			},
			scene: zeroth('a').scene,
			live: (v) => {
				const k = String(v.case);
				return zeroth(k === 'b' || k === 'ab' ? k : 'a');
			}
		},
		{
			short: 'Two spoons',
			chapter: 'predict',
			title: 'Which spoon is colder?',
			body: [
				'A metal spoon and a wooden spoon have been on the table all night, in a room at 20 °C. In the morning you touch them. The metal feels much colder. Which spoon is colder?'
			],
			revealBody: [
				'<b>Neither.</b> Both have been in the room all night, so both are in thermal equilibrium with the air: both are at 20 °C.',
				'Metal feels colder because it carries energy away from your 33 °C fingertip much faster than wood does. Your skin feels how fast it loses energy, not the spoon’s temperature.'
			],
			callout: {
				kind: 'insight',
				text: 'Your skin is a poor thermometer. A real thermometer waits until it reaches equilibrium, then reads its own temperature.'
			},
			changes: [
				'+ metal and wooden spoons',
				'+ room thermometer',
				'~ (after you answer) both spoons → 20 °C, with energy arrows from a fingertip'
			],
			metrics: metricsAt(LATE),
			predict: {
				question: 'Which spoon is colder?',
				choices: [
					{
						text: 'the metal spoon: it feels colder',
						hint: 'Feeling cold is about how fast your hand loses energy. Both spoons sat in the same room all night.'
					},
					{
						text: 'the wooden spoon: wood stays cool',
						hint: 'Both spoons sat in the same 20 °C air all night. What does that do to their temperatures?'
					},
					{ text: 'neither: both are at 20 °C', correct: true }
				]
			},
			scene: spoons(false),
			live: ({ revealed }) => (revealed ? { scene: spoons(true) } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Energy flows <b>from hot to cold</b>. Nothing called “cold” flows.</li><li>The flow is fast when the temperature gap is big and slows as the gap closes.</li><li>It stops at <b>thermal equilibrium</b>: equal temperatures, not equal energies.</li><li>With no energy lost to the room, <b>energy lost = energy gained</b>. 100 g at 80 °C and 300 g at 20 °C end at 35 °C.</li><li><b>Zeroth law:</b> if A and B are each in equilibrium with C, they are in equilibrium with each other. That is why thermometers work.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a gas in a box. How are its pressure, volume and temperature linked?'
			},
			changes: ['− spoons', '+ beaker at 35 °C', '+ recap card'],
			metrics: metricsAt(LATE),
			scene: {
				entities: {
					...endBeaker(),
					rules: panel(
						400,
						70,
						370,
						[
							'Energy flows from hot to cold',
							'Big gap: fast flow; small gap: slow',
							'Equilibrium: equal temperatures',
							'Energy lost = energy gained',
							'Zeroth law: why thermometers work'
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
				'A hot iron ball is dropped into a bucket of cool water. Energy flows from the ball to the water until both have the same…',
			choices: [
				{ text: 'amount of energy' },
				{ text: 'temperature', correct: true },
				{ text: 'mass' },
				{ text: 'amount of heat stored' }
			],
			explain:
				'Heat flows from hot to cold until the temperatures match. Then they are in thermal equilibrium and the flow stops, even if one still holds far more energy.'
		},
		{
			kind: 'number',
			question:
				'200 g of water at 90 °C is mixed with 200 g of water at 30 °C in a well-wrapped flask. What is the final temperature?',
			answer: 60,
			unit: '°C',
			explain:
				'Energy lost = energy gained. The masses are equal, so the hot water falls as far as the cold water rises: they meet halfway, at 60 °C.'
		}
	]
};

export default lesson;
