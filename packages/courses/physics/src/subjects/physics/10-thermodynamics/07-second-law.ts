import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/10-thermodynamics/07-second-law.md
 * No physics kit yet: the machine diagram is the engine diagram from
 * heat-engines (hot box, machine circle, cold box, fat polygon arrows aQH, aW,
 * aQC whose widths show the energies). Run as a fridge, the same arrows swap
 * ends, so they turn round. The fridge is a rect cabinet with a zigzag grille.
 *
 * Kitchen fridge: Q_C = 300 J, W = 100 J, Q_H = 400 J, COP 3. Carnot 600 K /
 * 300 K: 100 J, 50 J, 50 J; backwards COP 1. Heat pump: 1000 W in, COP 3,
 * 3000 W out, 2000 W from outside. Best fridge COP = T_C ÷ (T_H − T_C):
 * 277 K / 300 K → 12. Super engine 60%: 100 J in, 60 J work, 40 J out; the
 * Carnot fridge it drives takes 60 J from cold and gives 120 J to hot: net
 * 20 J cold → hot. Freezer 255 K / 300 K: COP 5.67, W = 17.6 J per 100 J.
 */

type Entities = Record<string, Entity>;

const n1 = (v: number) => `${Number(v.toFixed(1))}`;

// ── Fat arrows (as in heat-engines) ─────────────────────────────────────────
function fatArrow(x1: number, y1: number, x2: number, y2: number, w: number, tone: Tone) {
	const len = Math.hypot(x2 - x1, y2 - y1);
	const ux = (x2 - x1) / len;
	const uy = (y2 - y1) / len;
	const nx = -uy;
	const ny = ux;
	const head = Math.min(len * 0.45, 14 + w * 0.25);
	const hw = w / 2 + 8;
	const bx = x2 - ux * head;
	const by = y2 - uy * head;
	const h = w / 2;
	const r1 = (v: number) => Number(v.toFixed(1));
	return polygon(
		[
			x1 + nx * h,
			y1 + ny * h,
			bx + nx * h,
			by + ny * h,
			bx + nx * hw,
			by + ny * hw,
			x2,
			y2,
			bx - nx * hw,
			by - ny * hw,
			bx - nx * h,
			by - ny * h,
			x1 - nx * h,
			y1 - ny * h
		].map(r1),
		{ tone, fill: 0.5, width: 1.5, alpha: w > 0.3 ? 1 : 0 }
	);
}

const metrics = (QC: string, W: string, QH: string, score: string) => ({ QC, W, QH, score });

// ── Step 1: the fridge ──────────────────────────────────────────────────────
function fridge(): Entities {
	const zig: number[] = [];
	for (let i = 0; i <= 14; i++) zig.push(i % 2 ? 312 : 292, 100 + i * 20);
	return {
		cab: rect(60, 60, 220, 340, { tone: 'muted', fill: 0.08, width: 3 }),
		shelf: segment(60, 150, 280, 150, { width: 2, tone: 'muted' }),
		frzL: text(170, 105, 'freezer', { size: 15, tone: 'muted' }),
		inL: text(170, 185, 'inside: 4 °C (277 K)', { size: 16, tone: 'blue' }),
		food0: counter(110, 305, { r: 14, tone: 'accent' }),
		food1: counter(150, 305, { r: 14, tone: 'accent' }),
		food2: counter(190, 305, { r: 14, tone: 'accent' }),
		aIn: fatArrow(105, 245, 270, 245, 30, 'blue'),
		aInL: text(170, 352, '300 J from the food', { size: 15, tone: 'blue' }),
		grille: polygon(zig, { open: true, tone: 'error', width: 2.5 }),
		aOut: fatArrow(322, 245, 440, 245, 40, 'error'),
		aOutL: text(326, 195, '400 J to the kitchen', { size: 15, anchor: 'start', tone: 'error' }),
		plug: segment(450, 392, 284, 392, { width: 3, tone: 'accent', arrow: 'end' }),
		plugL: text(460, 392, '100 J electricity', { size: 15, anchor: 'start', tone: 'accent' }),
		kitL: text(620, 90, 'kitchen: 27 °C (300 K)', { size: 17, tone: 'error' })
	};
}

// ── Machine diagram: engine or fridge ───────────────────────────────────────
interface MachineOpts {
	hot: string;
	cold: string;
	mode: 'engine' | 'fridge';
	qh: number;
	w: number;
	qc: number;
	/** Labels for the arrows; numbers in J by default. */
	labels?: { qh?: string; w?: string; qc?: string };
}

function machine(o: MachineOpts): Entities {
	const full = 60;
	const wq = (q: number) => (full * q) / Math.max(o.qh, o.qc);
	const fr = o.mode === 'fridge';
	const lq = o.labels ?? {};
	const qhT = lq.qh ?? `$Q_H$ = ${n1(o.qh)} J`;
	const wT = lq.w ?? `$W$ = ${n1(o.w)} J`;
	const qcT = lq.qc ?? `$Q_C$ = ${n1(o.qc)} J`;
	return {
		hot: rect(40, 40, 260, 60, { tone: 'error', fill: 0.3, width: 2 }),
		hotL: text(170, 70, o.hot, { size: 17 }),
		eng: circle(170, 220, 45, { tone: 'muted' }),
		engL: text(170, 220, fr ? 'fridge' : 'engine', { size: 16 }),
		cld: rect(40, 340, 260, 60, { tone: 'blue', fill: 0.3, width: 2 }),
		cldL: text(170, 370, o.cold, { size: 17 }),
		aQH: fr
			? fatArrow(170, 175, 170, 100, wq(o.qh), 'error')
			: fatArrow(170, 100, 170, 175, wq(o.qh), 'error'),
		aQHL: text(170 + wq(o.qh) / 2 + 14, 138, qhT, { size: 16, anchor: 'start', tone: 'error' }),
		aW: fr
			? fatArrow(330, 220, 215, 220, wq(o.w), 'result')
			: fatArrow(215, 220, 330, 220, wq(o.w), 'result'),
		aWL: text(280, 220 - Math.max(wq(o.w), 4) / 2 - 22, wT, { size: 16, tone: 'result' }),
		aQC: fr
			? fatArrow(170, 340, 170, 265, wq(o.qc), 'blue')
			: fatArrow(170, 265, 170, 340, wq(o.qc), 'blue'),
		aQCL: text(170 + Math.max(wq(o.qc), 4) / 2 + 14, 302, qcT, {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		})
	};
}

const kitchenFridge = () =>
	machine({
		hot: 'kitchen: 300 K',
		cold: 'inside: 277 K',
		mode: 'fridge',
		qh: 400,
		w: 100,
		qc: 300
	});

// ── Step 2: engine or fridge ────────────────────────────────────────────────
function reverse(fr: boolean) {
	return {
		scene: {
			entities: {
				...machine({
					hot: 'hot side: 600 K',
					cold: 'cold side: 300 K',
					mode: fr ? 'fridge' : 'engine',
					qh: 100,
					w: 50,
					qc: 50
				}),
				revP: panel(
					420,
					70,
					350,
					fr
						? [
								'Work in: 50 J',
								'Heat from the cold side: 50 J',
								'Heat to the hot side: 100 J',
								'Heat moved from cold to hot'
							]
						: [
								'Heat in from the hot side: 100 J',
								'Work out: 50 J',
								'Heat out to the cold side: 50 J',
								'$\\eta = 50 \\div 100 = 50\\%$'
							],
					{ title: fr ? 'Run backwards' : 'Carnot engine', size: 17, highlight: 3 }
				)
			}
		},
		metrics: metrics('50 J', '50 J', '100 J', fr ? 'COP = 1' : 'η = 50%')
	};
}

// ── Step 3: heater or heat pump ─────────────────────────────────────────────
function heatPump(revealed: boolean): Entities {
	const out: Entities = {
		cardL: rect(40, 60, 340, 270, { tone: 'muted', fill: 0.04, width: 2 }),
		cardR: rect(420, 60, 340, 270, { tone: 'muted', fill: 0.04, width: 2 }),
		cardLT: text(210, 88, 'electric heater', { size: 18 }),
		cardRT: text(590, 88, 'heat pump', { size: 18 }),
		roomL: text(366, 130, 'room: 20 °C', { size: 15, anchor: 'end' }),
		roomR: text(746, 130, 'room: 20 °C', { size: 15, anchor: 'end' }),
		outR: text(434, 130, 'outside: 5 °C', { size: 15, anchor: 'start', tone: 'blue' }),
		heater: rect(90, 200, 110, 80, { tone: 'error', fill: 0.25, width: 2 }),
		bar0: segment(110, 215, 110, 265, { width: 4, tone: 'error' }),
		bar1: segment(145, 215, 145, 265, { width: 4, tone: 'error' }),
		bar2: segment(180, 215, 180, 265, { width: 4, tone: 'error' }),
		plugH: segment(145, 320, 145, 284, { width: 3, tone: 'accent', arrow: 'end' }),
		plugHL: text(160, 306, '1000 W electricity', { size: 14, anchor: 'start', tone: 'accent' }),
		aHeat: fatArrow(205, 240, 330, 240, 20, 'error'),
		aHeatL: text(268, 190, '1000 W of heat', { size: 15, tone: 'error' }),
		unit: rect(500, 200, 90, 80, { tone: 'muted', fill: 0.15, width: 2 }),
		fan: circle(545, 240, 28, { tone: 'muted' }),
		plugP: segment(545, 320, 545, 284, { width: 3, tone: 'accent', arrow: 'end' }),
		plugPL: text(560, 306, '1000 W electricity', { size: 14, anchor: 'start', tone: 'accent' }),
		aPump: fatArrow(595, 240, 735, 240, revealed ? 36 : 20, revealed ? 'error' : 'unknown'),
		aPumpL: text(665, 196, revealed ? '3000 W of heat' : '? W of heat', {
			size: 15,
			tone: revealed ? 'error' : 'unknown'
		}),
		ask: text(400, 385, 'Same 1000 W of electricity. Which gives more heat?', { size: 20 })
	};
	if (revealed) {
		out.aAir = fatArrow(432, 240, 496, 240, 24, 'blue');
		out.aAirL = text(464, 196, '2000 W', { size: 15, tone: 'blue' });
	}
	return out;
}

// ── Steps 5–6: best fridge in a 300 K kitchen ───────────────────────────────
function bestFridge(TC: number, TH: number, intro: boolean) {
	const cop = TC / (TH - TC);
	const w = 100 / cop;
	const copS = n1(cop);
	return {
		scene: {
			entities: {
				...machine({
					hot: `kitchen: ${TH} K`,
					cold: `inside: ${TC} K`,
					mode: 'fridge',
					qh: 100 + w,
					w,
					qc: 100
				}),
				bestP: intro
					? panel(
							420,
							70,
							350,
							[
								'$Q_C \\div Q_H = T_C \\div T_H$',
								'$W = Q_H - Q_C$',
								'$\\text{COP} = T_C \\div (T_H - T_C)$',
								`$= ${TC} \\div ${TH - TC} = ${Math.round(cop)}$`
							],
							{ title: 'Carnot run backwards', size: 17, highlight: 2 }
						)
					: panel(
							420,
							70,
							350,
							[
								'$\\text{COP} = T_C \\div (T_H - T_C)$',
								`$= ${TC} \\div ${TH - TC}$`,
								`$= ${copS}$`,
								`To take out 100 J: ${n1(w)} J of work`
							],
							{ title: 'Best possible fridge', size: 17, highlight: 2 }
						)
			}
		},
		metrics: metrics(
			'100 J',
			`${n1(w)} J`,
			`${n1(100 + w)} J`,
			`COP = ${intro ? Math.round(cop) : copS}`
		)
	};
}

// ── Step 7: two impossible machines ─────────────────────────────────────────
function impossible(): Entities {
	return {
		cardL: rect(40, 50, 340, 260, { tone: 'muted', fill: 0.04, width: 2 }),
		cardR: rect(420, 50, 340, 260, { tone: 'muted', fill: 0.04, width: 2 }),
		cardLT: text(210, 76, 'Clausius', { size: 18 }),
		cardRT: text(590, 76, 'Kelvin', { size: 18 }),
		kHot: rect(90, 98, 160, 36, { tone: 'error', fill: 0.3, width: 2 }),
		kHotL: text(170, 116, 'hot', { size: 15 }),
		kM: circle(170, 190, 26, { tone: 'muted' }),
		kCold: rect(90, 246, 160, 36, { tone: 'blue', fill: 0.3, width: 2 }),
		kColdL: text(170, 264, 'cold', { size: 15 }),
		kA1: fatArrow(170, 246, 170, 218, 18, 'blue'),
		kA2: fatArrow(170, 163, 170, 136, 18, 'error'),
		kHeatL: text(270, 190, 'heat up,', { size: 15, anchor: 'start' }),
		kHeatL2: text(270, 212, 'no work', { size: 15, anchor: 'start' }),
		kNo: text(310, 264, 'impossible', { size: 15, anchor: 'middle', tone: 'error' }),
		pHot: rect(470, 98, 160, 36, { tone: 'error', fill: 0.3, width: 2 }),
		pHotL: text(550, 116, 'hot', { size: 15 }),
		pM: circle(550, 190, 26, { tone: 'muted' }),
		pA1: fatArrow(550, 136, 550, 163, 30, 'error'),
		pA1L: text(586, 148, '100 J heat', { size: 14, anchor: 'start', tone: 'error' }),
		pA2: fatArrow(577, 190, 690, 190, 30, 'result'),
		pA2L: text(640, 228, '100 J work', { size: 14, tone: 'result' }),
		pNoCold: text(550, 264, 'no cold side', { size: 15, tone: 'muted' }),
		pNo: text(690, 264, 'impossible', { size: 15, tone: 'error' }),
		sayL: text(210, 345, 'Heat never flows from cold', { size: 16 }),
		sayL2: text(210, 370, 'to hot on its own.', { size: 16 }),
		sayR: text(590, 345, 'No engine turns all its', { size: 16 }),
		sayR2: text(590, 370, 'heat into work.', { size: 16 })
	};
}

// ── Step 8: super engine drives a Carnot fridge ─────────────────────────────
function pair(): Entities {
	const s = 60 / 120;
	return {
		hot: rect(40, 40, 400, 60, { tone: 'error', fill: 0.3, width: 2 }),
		hotL: text(240, 70, 'hot side: 600 K', { size: 17 }),
		cld: rect(40, 340, 400, 60, { tone: 'blue', fill: 0.3, width: 2 }),
		cldL: text(240, 370, 'cold side: 300 K', { size: 17 }),
		eng: circle(130, 220, 45, { tone: 'muted' }),
		engL: text(130, 210, 'super', { size: 15 }),
		engL2: text(130, 230, 'engine', { size: 15 }),
		aQH: fatArrow(130, 100, 130, 175, 100 * s, 'error'),
		aQHL: text(130 + 25 + 14, 138, '100 J', { size: 16, anchor: 'start', tone: 'error' }),
		aW: fatArrow(175, 220, 305, 220, 60 * s, 'result'),
		aWL: text(240, 180, '60 J work', { size: 16, tone: 'result' }),
		aQC: fatArrow(130, 265, 130, 340, 40 * s, 'blue'),
		aQCL: text(130 + 10 + 14, 302, '40 J', { size: 16, anchor: 'start', tone: 'blue' }),
		frg: circle(350, 220, 45, { tone: 'muted' }),
		frgL: text(350, 220, 'fridge', { size: 15 }),
		fQC: fatArrow(350, 340, 350, 265, 60 * s, 'blue'),
		fQCL: text(350 - 15 - 14, 302, '60 J', { size: 16, anchor: 'end', tone: 'blue' }),
		fQH: fatArrow(350, 175, 350, 100, 120 * s, 'error'),
		fQHL: text(350 - 30 - 18, 138, '120 J', { size: 16, anchor: 'end', tone: 'error' }),
		sumP: panel(
			470,
			60,
			300,
			[
				'Super engine, 60%:',
				'100 J in, 60 J work, 40 J out',
				'Carnot fridge, given 60 J:',
				'60 J from cold, 120 J to hot',
				'Hot side: $-100 + 120 = +20$ J',
				'Cold side: $+40 - 60 = -20$ J',
				'Work left over: 0 J',
				'20 J moved from cold to hot!'
			],
			{ title: 'Add it up', size: 16, lineH: 30, highlight: 7 }
		)
	};
}

// ── Step 9: the freezer ─────────────────────────────────────────────────────
const FZ_W = (100 * 45) / 255;

function freezer(revealed: boolean): Entities {
	return {
		...machine({
			hot: 'kitchen: 300 K',
			cold: 'freezer: 255 K',
			mode: 'fridge',
			qh: 100 + FZ_W,
			w: FZ_W,
			qc: 100,
			labels: revealed ? undefined : { w: '$W$ = ?', qh: '$Q_H$ = ?' }
		}),
		fzP: panel(
			420,
			70,
			350,
			[
				'Freezer: −18 °C = 255 K',
				'Kitchen: 27 °C = 300 K',
				'Best $\\text{COP} = T_C \\div (T_H - T_C)$',
				revealed ? '$= 255 \\div 45 = 5.7$' : '= ?'
			],
			{ title: 'Freezer', size: 17, highlight: revealed ? 3 : undefined }
		)
	};
}

const lesson: LessonInput = {
	id: 'second-law',
	title: 'The second law, refrigerators and heat pumps',
	summary:
		'A fridge pulls heat out of cold food and pushes it into a warm kitchen, uphill. Find out what it pays to do that, why a heat pump gives more heat than the electricity it uses, and why no engine can beat Carnot’s.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['heat-engines'],
	metrics: [
		{ key: 'QC', label: 'Cold side' },
		{ key: 'W', label: 'Work' },
		{ key: 'QH', label: 'Hot side' },
		{ key: 'score', label: 'η or COP' }
	],
	goals: [
		{
			text: 'Explain how a fridge moves heat from cold to hot by running an engine backwards',
			step: 2
		},
		{
			text: 'Use $Q_H = Q_C + W$ and the coefficient of performance, $\\text{COP} = Q_C \\div W$',
			step: 4
		},
		{
			text: 'Find the best possible COP of a fridge, $T_C \\div (T_H - T_C)$, and see how it falls as the inside gets colder',
			step: 6
		},
		{
			text: 'State the second law in Clausius’s and Kelvin’s words, and use it to show that no engine beats Carnot’s',
			step: 8
		}
	],
	steps: [
		{
			short: 'A warm fridge',
			chapter: 'problem',
			title: 'How does a fridge push heat uphill?',
			body: [
				'Feel the back of a fridge: it is warm. Every second, this fridge takes 300 J of heat out of food at 4 °C. It gives 400 J of heat to the kitchen at 27 °C, and uses 100 J of electricity.',
				'On its own, heat flows only from hot to cold. Here it goes from cold food to a warmer kitchen. <b>How can a fridge make heat flow uphill?</b>'
			],
			callout: {
				kind: 'concept',
				text: '“Hot side” and “cold side” mean the same as for an engine: here the kitchen is the hot side and the inside of the fridge is the cold side.'
			},
			changes: [
				'+ fridge with food inside',
				'+ heat arrows: 300 J in from the food, 400 J out to the kitchen',
				'+ 100 J of electricity',
				'+ the question'
			],
			metrics: metrics('300 J', '100 J', '400 J', '?'),
			scene: {
				entities: {
					...fridge(),
					q1: text(620, 270, 'Heat leaves the cold food', { size: 19 }),
					q2: text(620, 302, 'and goes to the warm kitchen.', { size: 19 }),
					q3: text(620, 345, 'How is that allowed?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Run it backwards',
			chapter: 'explore',
			title: 'An engine run backwards is a fridge',
			body: [
				'Here is Carnot’s engine from the last lesson, between 600 K and 300 K. Switch it to run backwards. Every stroke reverses, so every arrow turns round: you put 50 J of work in, it takes 50 J of heat from the cold side, and <b>it gives 100 J to the hot side</b>.',
				'That is how a fridge works. Its gas expands and gets colder than the food, so heat flows into it. Then a pump squeezes the gas until it is hotter than the kitchen, so heat flows out at the back.'
			],
			callout: {
				kind: 'insight',
				text: 'Heat still flows from hot to cold at each step. The work squeezes the gas so that it is colder than the food on one side and hotter than the kitchen on the other.'
			},
			changes: [
				'− fridge',
				'+ engine diagram, Carnot’s engine from the last lesson',
				'+ a switch: engine or fridge'
			],
			metrics: reverse(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'Run as',
				value: 'engine',
				options: [
					{ value: 'engine', label: 'Engine' },
					{ value: 'fridge', label: 'Fridge' }
				]
			},
			scene: reverse(false).scene,
			live: (v) => reverse(String(v.dir) === 'fridge')
		},
		{
			short: 'A heat pump',
			chapter: 'predict',
			title: 'Heater or heat pump?',
			body: [
				'In a cold place, say Shimla in winter, you can warm a room two ways. An electric heater turns 1000 W of electricity into 1000 W of heat. A heat pump is a fridge turned round: its cold side is the outside air and its hot side is your room.',
				'It uses the same 1000 W of electricity. How much heat does it give the room?'
			],
			revealBody: [
				'<b>About 3000 W.</b> A typical heat pump uses its 1000 W of electricity to pull 2000 W of heat out of the cold outside air. It gives the room both: $2000 + 1000 = 3000$ W.',
				'Air at 5 °C still holds plenty of energy: it is 278 K, far above absolute zero. The heat pump moves some of it uphill into the room.'
			],
			changes: [
				'− engine diagram',
				'+ electric heater and heat pump, side by side',
				'~ (after you answer) 3000 W of heat, 2000 W from outside'
			],
			metrics: metrics('?', '1000 W', '?', '?'),
			predict: {
				question: 'With 1000 W of electricity, the heat pump gives the room…',
				choices: [
					{
						text: 'less than 1000 W: machines always waste some energy',
						hint: 'A heat pump does not turn electricity into heat. It moves heat from somewhere. Where from?'
					},
					{
						text: 'exactly 1000 W: energy is conserved',
						hint: 'Energy is conserved, but the electricity is not the only energy coming in. The outdoor unit takes heat from the air too.'
					},
					{ text: 'more than 1000 W: it adds heat taken from the outside air', correct: true },
					{
						text: 'no heat at all: the outside air is colder, so it has none to give',
						hint: 'Air at 5 °C is at 278 K. Its particles still move fast and carry lots of energy.'
					}
				]
			},
			scene: { entities: heatPump(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: heatPump(true) },
							metrics: metrics('2000 W', '1000 W', '3000 W', 'COP = 3')
						}
					: {}
		},
		{
			short: 'Measuring a fridge',
			chapter: 'derive',
			title: 'Coefficient of performance',
			body: [
				'Energy is still conserved: everything that goes into the hot side came from the cold side or from the work, so <b>$Q_H = Q_C + W$</b>. For the kitchen fridge, $400 = 300 + 100$ J.',
				'A fridge’s job is to take heat out, so its score is the heat taken out per joule of work: the coefficient of performance, $\\text{COP} = Q_C \\div W = 300 \\div 100 = 3$. A heat pump’s job is to give heat to the room, so for it, $\\text{COP} = Q_H \\div W$.'
			],
			callout: {
				kind: 'warn',
				text: 'An efficiency can never be above 100%, but a COP of 3 or more is normal. A fridge moves heat; it doesn’t make it, so no energy is created.'
			},
			changes: [
				'− heater and heat pump',
				'+ the machine as a fridge, with the kitchen fridge’s numbers',
				'+ COP worked out'
			],
			metrics: metrics('300 J', '100 J', '400 J', 'COP = 3'),
			scene: {
				entities: {
					...kitchenFridge(),
					copP: panel(
						420,
						70,
						350,
						[
							'$Q_H = Q_C + W$',
							'$400 = 300 + 100$ J',
							'Fridge: $\\text{COP} = Q_C \\div W$',
							'$= 300 \\div 100 = 3$',
							'Heat pump: $\\text{COP} = Q_H \\div W$',
							'$= 3000 \\div 1000 = 3$'
						],
						{ title: 'Fridge and heat pump', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'The best fridge',
			chapter: 'derive',
			title: 'The best possible fridge',
			body: [
				'The best fridge is Carnot’s engine run backwards. It still swaps heat only at the two temperatures, so, as in the last lesson, $Q_C \\div Q_H = T_C \\div T_H$, in kelvin.',
				'Its COP is $Q_C \\div W = Q_C \\div (Q_H - Q_C)$. Divide the top and bottom by $Q_H$ and swap in the temperatures: <b>$\\text{COP} = T_C \\div (T_H - T_C)$</b>. For food at 277 K in a 300 K kitchen, $277 \\div 23 = 12$.'
			],
			callout: {
				kind: 'insight',
				text: 'A real fridge manages about 3, a quarter of the best. Its gas has to get colder than the food and hotter than the kitchen for heat to flow fast, and that widens the gap.'
			},
			changes: ['~ the arrows: now the best possible fridge', '+ best COP worked out'],
			metrics: bestFridge(277, 300, true).metrics,
			scene: bestFridge(277, 300, true).scene
		},
		{
			short: 'Colder inside',
			chapter: 'explore',
			title: 'The colder the inside, the harder the work',
			body: [
				'Drag the slider to make the inside colder. The gap $T_H - T_C$ grows, the COP falls, and each joule taken out costs more work. At 290 K the best fridge needs only 3.4 J of work per 100 J. At 240 K it needs 25 J.',
				'That is why a freezer uses more electricity than the fridge part. At $T_C = 0$ K the COP would be 0: <b>no fridge can reach absolute zero</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Keep a fridge away from the cooker and out of the sun. A hotter kitchen also widens the gap, and the fridge has to work harder.'
			},
			changes: ['+ a slider for the inside temperature', '~ the arrows and panel follow it'],
			metrics: bestFridge(270, 300, false).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'TC', label: 'Inside T_C (K)', min: 240, max: 290, step: 10, value: 270 }]
			},
			scene: bestFridge(270, 300, false).scene,
			live: (v) => {
				const t = Math.min(290, Math.max(240, Math.round(Number(v.TC) || 270)));
				return bestFridge(t, 300, false);
			}
		},
		{
			short: 'The second law',
			chapter: 'insight',
			title: 'Two ways to say the second law',
			body: [
				'Everything so far comes from one law of nature, the <b>second law of thermodynamics</b>. Rudolf Clausius said it like this: heat cannot flow from a colder thing to a hotter one unless something else changes, such as work being done. A fridge needs its electricity.',
				'Lord Kelvin said it another way: no engine working in a loop can turn all the heat it takes in into work. Some must go to a cold side. These are two ways of saying the same law: a machine that broke one could be used to break the other.'
			],
			callout: {
				kind: 'concept',
				text: 'The first law says you can’t get more energy out than goes in. The second law says which way energy can flow, and how much heat can become work.'
			},
			changes: [
				'− machine diagram and slider',
				'+ two impossible machines',
				'+ the two statements of the second law'
			],
			metrics: metrics('0 J', '100 J', '100 J', 'impossible'),
			scene: { entities: impossible() }
		},
		{
			short: 'Nobody beats Carnot',
			chapter: 'prove',
			title: 'Why no engine can beat Carnot’s',
			body: [
				'Suppose someone builds a super engine between 600 K and 300 K that is 60% efficient, better than Carnot’s 50%. Let its 60 J of work drive Carnot’s engine backwards, as a fridge between the same two sides.',
				'Add it up. The hot side gives 100 J and gets 120 J back. The cold side gets 40 J and gives 60 J. No work is left over. Together, the machines move <b>20 J from cold to hot with nothing else changing</b>. Clausius’s law forbids that, so the super engine can’t exist.'
			],
			callout: {
				kind: 'insight',
				text: 'The same argument shows that every perfect (reversible) engine between two temperatures has the same efficiency, $1 - T_C \\div T_H$, whatever gas or machinery it uses.'
			},
			changes: [
				'− the two cards',
				'+ a super engine driving a Carnot fridge',
				'+ the energy added up'
			],
			metrics: metrics('20 J', '0 J', '20 J', 'impossible'),
			scene: { entities: pair() }
		},
		{
			short: 'The freezer',
			chapter: 'technique',
			title: 'How good can a freezer be?',
			body: [
				'A freezer keeps ice cream at −18 °C in a kitchen at 27 °C. What is the best COP it could have? Change to kelvin first.'
			],
			revealBody: [
				'<b>About 5.7.</b> $255 \\div (300 - 255) = 255 \\div 45 = 5.7$. Even a perfect freezer needs 17.6 J of work for every 100 J it takes out.',
				'Compare the fridge part at 277 K: best COP 12. The freezer is further below the kitchen’s temperature, so it has to work harder.'
			],
			callout: {
				kind: 'warn',
				text: 'Always use kelvin. In °C you would get $-18 \\div 45 = -0.4$, which makes no sense for a COP.'
			},
			changes: [
				'− the super engine and the fridge',
				'+ the freezer',
				'~ (after you answer) best COP 5.7'
			],
			metrics: metrics('100 J', '?', '?', '?'),
			interact: {
				kind: 'input',
				prompt: 'Best COP of the freezer: …',
				answer: 5.67,
				tolerance: 0.05,
				hints: [
					{
						values: [6.67, 6.7, 6.667],
						text: 'That is $T_H \\div (T_H - T_C)$, the heat pump’s COP. A freezer counts the heat it takes out of the cold side, so use $T_C$ on top.'
					},
					{
						values: [0.18, 0.176, 0.1765],
						text: 'That is upside down. Put $T_C$ on top: $255 \\div 45$.'
					},
					{ values: [-0.4], text: 'Those are °C. Use kelvin: 255 K and 300 K.' },
					{
						values: [0.85],
						text: 'That is $T_C \\div T_H$. Divide $T_C$ by the gap, $T_H - T_C$.'
					}
				],
				otherHint: 'Work out $255 \\div (300 - 255)$.'
			},
			scene: { entities: freezer(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: freezer(true) },
							metrics: metrics('100 J', `${n1(FZ_W)} J`, `${n1(100 + FZ_W)} J`, 'COP = 5.7')
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A fridge or heat pump is a heat engine run <b>backwards</b>: work pushes heat from a cold side to a hot side.</li><li>Energy is conserved: <b>$Q_H = Q_C + W$</b>.</li><li>Fridge: $\\text{COP} = Q_C \\div W$. Heat pump: $\\text{COP} = Q_H \\div W$. A COP above 1 is normal: the machine moves heat; it doesn’t make it.</li><li>Best fridge: $\\text{COP} = T_C \\div (T_H - T_C)$, in kelvin. The colder the inside, the more work each joule costs.</li><li><b>Second law:</b> heat never flows from cold to hot on its own (Clausius), and no engine turns all its heat into work (Kelvin). So no engine beats Carnot’s.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why is the second law true? Counting the ways particles can share energy explains it, with a quantity called entropy.'
			},
			changes: ['− freezer', '+ the kitchen fridge', '+ recap card'],
			metrics: metrics('300 J', '100 J', '400 J', 'COP = 3'),
			scene: {
				entities: {
					...kitchenFridge(),
					rules: panel(
						400,
						60,
						370,
						[
							'Fridge = engine run backwards',
							'$Q_H = Q_C + W$',
							'Fridge: $\\text{COP} = Q_C \\div W$',
							'Best: $\\text{COP} = T_C \\div (T_H - T_C)$',
							'Heat never flows cold → hot alone',
							'No engine beats Carnot'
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
			question: 'Which of these is <b>impossible</b>, by the second law?',
			choices: [
				{ text: 'A fridge moving heat from cold food to a warm kitchen, using electricity' },
				{ text: 'A heat pump giving a room more heat than the electricity it uses' },
				{
					text: 'An engine working in a loop that turns all the heat it takes in into work',
					correct: true
				},
				{ text: 'Heat flowing by itself from a hot cup to cool air' }
			],
			explain:
				'Kelvin’s statement: no engine working in a loop can turn all its heat into work; some must go to a cold side. The others all happen every day.'
		},
		{
			kind: 'number',
			question:
				'Every second, a fridge takes 600 J of heat out of the food and uses 200 J of electricity. How much heat does it give to the kitchen each second?',
			answer: 800,
			unit: 'J',
			explain: '$Q_H = Q_C + W = 600 + 200 = 800$ J. (Its COP is $600 \\div 200 = 3$.)'
		}
	]
};

export default lesson;
