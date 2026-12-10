import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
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
 * Storyboard: curriculum/10-states-and-solutions/08-vapour-pressure.md
 * The dome is a polygon (half an ellipse) over two glass beakers. The closed
 * jar is a rect with particleBoxes for the liquid and the vapour. Curves are
 * math-2d plots; the vapour pressure of water uses the Antoine equation.
 *
 * Numbers (python3): water 20 °C 2.3, 25 °C 3.2, 60 °C 19.9, 100 °C 101.3 kPa;
 * boils at 66 kPa → 88.5 °C, 200 kPa → 120.3 °C. Surface model 0.9 × 3.2 =
 * 2.88 kPa. Glucose in 342 g water (19.0 mol): n = 0…2 → x = 1, 0.974, 0.950,
 * 0.927, 0.905 → p = 3.20, 3.12, 3.04, 2.97, 2.90 kPa.
 */

type Entities = Record<string, Entity>;

/** Vapour pressure of water in kPa (Antoine equation). */
function vp(T: number): number {
	const [A, B, C] = T <= 100 ? [8.07131, 1730.63, 233.426] : [8.14019, 1810.94, 244.485];
	return 10 ** (A - B / (C + T)) * 0.133322;
}

// ── Dome (steps 1, 7, 8) ────────────────────────────────────────────────────
function dome(left: number, right: number, start: boolean): Entities {
	const pts: number[] = [];
	for (let a = 0; a <= 180; a += 10) {
		const t = (a * Math.PI) / 180;
		pts.push(230 + 190 * Math.cos(t), 360 - 250 * Math.sin(t));
	}
	const out: Entities = {
		dome: polygon(pts, { tone: 'blue', fill: 0.05, width: 2, open: true }),
		base: segment(30, 360, 430, 360, { width: 3 }),
		glassL: glass('beaker', 150, 360, { w: 90, h: 110, fill: left, liquid: 'blue' }),
		glassR: glass('beaker', 310, 360, { w: 90, h: 110, fill: right, liquid: 'blue' })
	};
	if (start)
		out.startLine = segment(95, 294, 365, 294, { width: 1.5, dashed: true, tone: 'muted' });
	return out;
}

function problemScene(): Entities {
	return {
		...dome(0.3, 0.85, true),
		lL: text(150, 384, 'pure water', { size: 16 }),
		lR: text(310, 384, 'sugar water', { size: 16 }),
		obs: panel(
			470,
			110,
			300,
			['day 1: same level in both', 'a week later: left low,', 'and right high', 'why that way? ?'],
			{ title: 'Under the dome', size: 17 }
		)
	};
}

function domeArrows(): Entities {
	return {
		up: segment(150, 235, 150, 175, { arrow: 'end', width: 3, tone: 'accent' }),
		across: segment(165, 160, 295, 160, { arrow: 'end', width: 3, tone: 'accent' }),
		down: segment(310, 175, 310, 235, { arrow: 'end', width: 3, tone: 'accent' }),
		lL: text(150, 384, 'pure: 3.20 kPa', { size: 15 }),
		lR: text(310, 384, 'sugar: 3.04 kPa', { size: 15 })
	};
}

function domeScene(): Entities {
	return {
		...dome(0.6, 0.6, false),
		...domeArrows(),
		obs: panel(
			450,
			110,
			320,
			[
				'pure water balances at 3.20 kPa',
				'sugar water balances at 3.04 kPa',
				'in between: pure glass loses',
				'and sugar glass gains',
				'water moves to the sugar glass'
			],
			{ title: 'Under the dome', size: 16, highlight: 4 }
		)
	};
}

// ── Step 2: a closed jar ────────────────────────────────────────────────────
const JAR_P = [0, 1.2, 1.8, 2.2, 2.3];
const JAR_N = [0, 5, 8, 9, 10];
function jar(v: number) {
	const t = Math.max(0, Math.min(4, Math.round(v)));
	const n = JAR_N[t]!;
	const p = JAR_P[t]!;
	const len = Math.max(6, 6 * n);
	return {
		scene: {
			entities: {
				jarWall: rect(80, 80, 300, 320, { fill: 0, width: 2.5 }),
				water: rect(80, 300, 300, 100, { tone: 'blue', fill: 0.3, width: 0 }),
				liquid: particleBox(85, 305, 290, 90, {
					n: 24,
					r: 9,
					heat: 1,
					outline: false,
					tone: 'blue',
					seed: 81
				}),
				vapour: particleBox(85, 90, 290, 140, {
					n,
					r: 9,
					heat: 2,
					outline: false,
					tone: 'blue',
					seed: 82
				}),
				esc: segment(130, 296, 130, 236, { arrow: 'end', width: 3, tone: 'accent' }),
				escL: text(142, 266, 'escaping', { size: 15, anchor: 'start', tone: 'accent' }),
				ret: segment(320, 296 - len, 320, 296, { arrow: 'end', width: 3, tone: 'blue' }),
				retL: text(308, 266, 'returning', { size: 15, anchor: 'end', tone: 'blue' }),
				card: panel(
					430,
					110,
					340,
					[
						`time: ${t} min`,
						`vapour pressure: ${p.toFixed(1)} kPa`,
						'escaping: steady',
						`returning: ${t === 0 ? 'none yet' : t === 4 ? 'as fast as escaping' : 'growing'}`
					],
					{ title: 'Water at 20 °C', size: 18, highlight: 1 }
				)
			}
		},
		metrics: { p: `${p.toFixed(1)} kPa`, x: '1 (pure water)', T: '?' }
	};
}

// ── Step 3: boiling ─────────────────────────────────────────────────────────
const VF: Frame = { x: 90, y: 70, w: 360, h: 290, xmin: 0, xmax: 120, ymin: 0, ymax: 220 };
const PLACES = {
	mumbai: { name: 'Mumbai (sea level)', p: 101, T: 100, say: '100 °C' },
	leh: { name: 'Leh', p: 66, T: 88.5, say: 'about 88 °C' },
	cooker: { name: 'Pressure cooker', p: 200, T: 120.3, say: 'about 120 °C' }
};
type Place = keyof typeof PLACES;
function boil(k: Place) {
	const pl = PLACES[k];
	return {
		scene: {
			entities: {
				vAxes: axes(VF, {
					xstep: 20,
					ystep: 50,
					xlabel: 'temperature (°C)',
					ylabel: 'vapour pressure (kPa)'
				}),
				vCurve: plot(VF, sample(VF, vp, 120, 0, 120), { tone: 'blue', width: 3 }),
				vL: text(sx(VF, 96) - 8, sy(VF, 150), 'water', { size: 16, anchor: 'end', tone: 'blue' }),
				outside: segment(sx(VF, 0), sy(VF, pl.p), sx(VF, 120), sy(VF, pl.p), {
					width: 2,
					dashed: true,
					tone: 'accent'
				}),
				drop: segment(sx(VF, pl.T), sy(VF, pl.p), sx(VF, pl.T), sy(VF, 0), {
					width: 1.5,
					dashed: true,
					tone: 'muted'
				}),
				bp: point(VF, pl.T, pl.p, { tone: 'result', r: 7 }),
				card: panel(480, 110, 290, [`outside pressure: ${pl.p} kPa`, `water boils at: ${pl.say}`], {
					title: pl.name,
					size: 17,
					highlight: 1
				})
			}
		},
		metrics: { p: `${pl.p} kPa`, x: '1', T: pl.say }
	};
}

// ── Step 4: add sugar ───────────────────────────────────────────────────────
function surface(id: string, x0: number, sugar: boolean, vapour: number): Entities {
	const out: Entities = {
		[`${id}Box`]: rect(x0, 110, 300, 230, { fill: 0, width: 2 }),
		[`${id}Vap`]: particleBox(x0 + 4, 114, 292, 120, {
			n: vapour,
			r: 9,
			heat: 2,
			outline: false,
			tone: 'blue',
			seed: 84
		})
	};
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 10; c++) {
			const isSugar = sugar && ((r === 0 && c === 4) || (r === 2 && c === 7));
			out[`${id}${r}${c}`] = counter(x0 + 24 + c * 28, 262 + r * 28, {
				r: isSugar ? 14 : 11,
				tone: isSugar ? 'accent' : 'blue'
			});
		}
	return out;
}

function sugarScene(revealed: boolean): Entities {
	return {
		...surface('pw', 60, false, 10),
		...surface('sw', 440, true, revealed ? 9 : 0),
		pwT: text(210, 90, 'pure water', { size: 17 }),
		swT: text(590, 90, 'sugar water', { size: 17 }),
		pwP: text(210, 368, '3.2 kPa at 25 °C', { size: 17 }),
		swP: text(590, 368, revealed ? '$0.9 \\times 3.2 = 2.88$ kPa' : '? kPa', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		}),
		lgS: counter(590, 410, { r: 10, tone: 'accent' }),
		lgSL: text(606, 410, 'sugar', { size: 15, anchor: 'start' }),
		lgW: counter(470, 410, { r: 8, tone: 'blue' }),
		lgWL: text(484, 410, 'water', { size: 15, anchor: 'start' })
	};
}

// ── Step 5: Raoult's law ────────────────────────────────────────────────────
const RF: Frame = { x: 90, y: 70, w: 360, h: 290, xmin: 0, xmax: 1, ymin: 0, ymax: 3.5 };
const ZF: Frame = { x: 90, y: 70, w: 360, h: 290, xmin: 0.8, xmax: 1, ymin: 2, ymax: 3.5 };

function raoultScene(): Entities {
	return {
		rAxes: axes(RF, {
			xstep: 0.2,
			ystep: 0.5,
			xlabel: 'water’s mole fraction',
			ylabel: 'vapour pressure (kPa)'
		}),
		raoult: plot(RF, [0, 0, 1, 3.2], { tone: 'blue', width: 3 }),
		dot: point(RF, 0.9, 2.88, { tone: 'result', r: 7 }),
		law: panel(
			480,
			80,
			290,
			[
				'escaping ∝ $x_{water}$',
				'returning ∝ $p$',
				'balance: $p = x_{water} \\, p^\\circ$',
				'$x_{water} = n_{water} \\div n_{total}$',
				'$p^\\circ$: pure water, 3.2 kPa'
			],
			{ title: 'Raoult’s law', size: 16, highlight: 2 }
		)
	};
}

// ── Step 6: glucose ─────────────────────────────────────────────────────────
function glucose(v: number) {
	const n = Math.max(0, Math.min(2, Math.round(v * 2) / 2));
	const x = 19 / (19 + n);
	const p = x * 3.2;
	return {
		scene: {
			entities: {
				rAxes: axes(ZF, {
					xstep: 0.05,
					ystep: 0.5,
					xlabel: 'water’s mole fraction',
					ylabel: 'vapour pressure (kPa)'
				}),
				raoult: plot(ZF, [0.8, 2.56, 1, 3.2], { tone: 'blue', width: 3 }),
				dot: point(ZF, x, p, { tone: 'result', r: 7 }),
				law: panel(
					480,
					80,
					290,
					[
						`glucose: ${n} mol (${180 * n} g)`,
						'water: 342 g = 19.0 mol',
						`$x_{water}$ = 19.0 ÷ ${(19 + n).toFixed(1)} = ${x.toFixed(3)}`,
						`$p$ = ${x.toFixed(3)} × 3.2 = ${p.toFixed(2)} kPa`
					],
					{ title: 'Glucose solution, 25 °C', size: 16, highlight: 3 }
				)
			}
		},
		metrics: { p: `${p.toFixed(2)} kPa`, x: x.toFixed(3), T: '?' }
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...dome(0.6, 0.6, false),
		...domeArrows(),
		rules: panel(
			450,
			90,
			320,
			[
				'vapour pressure: in balance',
				'boils: $p$ = outside pressure',
				'Raoult: $p = x_{water} \\, p^\\circ$',
				'a solute lowers $p$'
			],
			{ size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'vapour-pressure',
	title: 'Vapour pressure and Raoult’s law',
	summary:
		'Put a glass of water and a glass of sugar water under one sealed dome, and the water slowly moves from one glass into the other. The push of escaping molecules explains why.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['kinetic-theory', 'concentration'],
	metrics: [
		{ key: 'p', label: 'Vapour pressure' },
		{ key: 'x', label: 'Water’s share' },
		{ key: 'T', label: 'Boils at' }
	],
	goals: [
		{ text: 'Explain vapour pressure as a balance between evaporating and condensing', step: 2 },
		{ text: 'Explain boiling: vapour pressure equals the outside pressure', step: 3 },
		{
			text: 'Use Raoult’s law, $p = x_{water} \\, p^\\circ$, for a solution of a solid',
			step: 5
		},
		{ text: 'Explain why water moves into the sugar glass under a dome', step: 7 }
	],
	steps: [
		{
			short: 'Water that moves',
			chapter: 'problem',
			title: 'Why does water creep into the sugar glass?',
			body: [
				'Put a glass of pure water and a glass of sugar water side by side under a sealed glass dome, at the same level. Nothing touches them, and the room stays at 25 °C.',
				'A week later the pure water has gone down and the sugar water has gone <b>up</b>. Water has moved from one glass to the other through the air. Why that way?'
			],
			callout: {
				kind: 'concept',
				text: 'Water molecules can travel through the air as a gas, called water vapour, and turn back into liquid somewhere else.'
			},
			changes: ['+ a sealed dome over two glasses', '+ the starting level', '+ the question'],
			metrics: { p: '?', x: '?', T: '?' },
			scene: { entities: problemScene() }
		},
		{
			short: 'A closed jar',
			chapter: 'explore',
			title: 'Escaping and returning molecules',
			body: [
				'Seal some water in a jar. Fast molecules at the surface escape into the space above, at a steady rate. As vapour builds up, more and more of its molecules hit the water and are caught again.',
				'Slide the time. Soon the molecules return as fast as they escape, and the vapour stops building up. Its pressure is now the <b>vapour pressure</b>: 2.3 kPa for water at 20 °C.'
			],
			callout: {
				kind: 'concept',
				text: 'Vapour pressure is the pressure of a vapour in balance with its liquid in a closed space. It depends only on the liquid and the temperature, not on how much liquid there is.'
			},
			changes: ['− the dome', '+ a closed jar of water', '+ slider for the time'],
			metrics: jar(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (min)', min: 0, max: 4, step: 1, value: 0 }]
			},
			scene: jar(0).scene,
			live: (v) => jar(Number(v.t))
		},
		{
			short: 'When water boils',
			chapter: 'explore',
			title: 'Boiling: the vapour pushes as hard as the air',
			body: [
				'Heating makes molecules escape faster, so the vapour pressure rises steeply: 2.3 kPa at 20 °C, 19.9 kPa at 60 °C, 101 kPa at 100 °C. When it matches the air pushing down on the water, bubbles of vapour can form inside the liquid: the water <b>boils</b>.',
				'In Leh the air pushes only 66 kPa, so water boils at about 88 °C and dal takes longer to cook. A pressure cooker traps steam at about 200 kPa, so the water inside boils at about 120 °C and food cooks faster.'
			],
			callout: {
				kind: 'warn',
				text: 'Water does not always boil at 100 °C. It boils when its vapour pressure equals the outside pressure; 100 °C is the answer only at sea level.'
			},
			changes: [
				'− the jar',
				'+ the vapour pressure curve of water',
				'+ switch: Mumbai, Leh, pressure cooker'
			],
			metrics: boil('mumbai').metrics,
			interact: {
				kind: 'toggle',
				key: 'place',
				label: 'Place',
				value: 'mumbai',
				options: [
					{ value: 'mumbai', label: 'Mumbai (sea level)' },
					{ value: 'leh', label: 'Leh' },
					{ value: 'cooker', label: 'Pressure cooker' }
				]
			},
			scene: boil('mumbai').scene,
			live: (v) => {
				const k = String(v.place);
				return boil(k === 'leh' || k === 'cooker' ? k : 'mumbai');
			}
		},
		{
			short: 'Add sugar',
			chapter: 'predict',
			title: 'Does dissolved sugar change the vapour pressure?',
			body: [
				'Dissolve sugar in water at 25 °C. Sugar molecules don’t evaporate. Now 1 place in 10 at the surface holds a sugar molecule. What happens to the vapour pressure?'
			],
			revealBody: [
				'It falls. Only water molecules can escape, and now only 9 of every 10 surface places hold one, so molecules escape <b>9/10 as fast</b>. The balance comes at 9/10 of the vapour: $0.9 \\times 3.2 = 2.88$ kPa.'
			],
			changes: [
				'− the boiling graph',
				'+ close-ups of pure water and sugar water',
				'~ (after you answer) the sugar water’s vapour'
			],
			metrics: { p: '3.2 kPa and ?', x: '0.9', T: '?' },
			predict: {
				question:
					'Sugar is dissolved in water at 25 °C, so 1 surface place in 10 holds a sugar molecule. The vapour pressure…',
				choices: [
					{
						text: 'rises: the sugar adds its own push',
						hint: 'Sugar molecules are too strongly held to escape, so they add no vapour.'
					},
					{
						text: 'stays at 3.2 kPa: sugar doesn’t evaporate, so nothing changes',
						hint: 'Sugar doesn’t escape itself, but it takes up places where water molecules could have escaped.'
					},
					{ text: 'falls', correct: true },
					{
						text: 'drops to zero: the sugar seals the surface',
						hint: '9 of every 10 surface places still hold water, and those molecules still escape.'
					}
				]
			},
			scene: { entities: sugarScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sugarScene(true) },
							metrics: { p: '3.2 and 2.88 kPa', x: '0.9', T: '?' }
						}
					: {}
		},
		{
			short: 'Raoult’s law',
			chapter: 'derive',
			title: 'The vapour pressure follows water’s share',
			body: [
				'The rate of escape is proportional to water’s share of the molecules, its <b>mole fraction</b> $x_{water}$. The rate of return is proportional to the vapour pressure. Balance them and you get <b>Raoult’s law</b>: $p = x_{water} \\, p^\\circ$, where $p^\\circ$ is the vapour pressure of pure water.',
				'With $x_{water} = 0.9$ at 25 °C, $p = 0.9 \\times 3.2 = 2.88$ kPa. The graph is a straight line through zero.'
			],
			callout: {
				kind: 'tip',
				text: 'Mole fraction is a share of the moles: $x_{water} = n_{water} \\div (n_{water} + n_{solute})$. You met it in Dalton’s law of partial pressures.'
			},
			changes: ['− the close-ups', '+ the Raoult line', '+ the reasoning'],
			metrics: { p: '2.88 kPa', x: '0.90', T: '?' },
			scene: { entities: raoultScene() }
		},
		{
			short: 'More glucose',
			chapter: 'explore',
			title: 'Glucose in 342 g of water',
			body: [
				'Work it out for a real solution. 342 g of water is $342 \\div 18.0 = 19.0$ mol. Add 1 mol of glucose (180 g): $x_{water} = 19.0 \\div 20.0 = 0.95$, so $p = 0.95 \\times 3.2 = $ <b>3.04 kPa</b>.',
				'Slide the glucose from 0 to 2 mol. Each extra mole takes a bigger share of the molecules, and the vapour pressure falls to 2.90 kPa.'
			],
			callout: {
				kind: 'warn',
				text: 'Use moles, not grams, and use water’s share, not the solute’s. 180 g of glucose sounds like a lot, but it is only 1 mol against 19 mol of water.'
			},
			changes: [
				'~ the axes zoom in',
				'+ a dot for the chosen solution',
				'+ slider for the glucose'
			],
			metrics: glucose(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Glucose (mol)', min: 0, max: 2, step: 0.5, value: 1 }]
			},
			scene: glucose(1).scene,
			live: (v) => glucose(Number(v.n))
		},
		{
			short: 'The dome again',
			chapter: 'insight',
			title: 'The vapour feeds the sugar glass',
			body: [
				'Say the sugar glass holds 1 mol of glucose in 342 g of water. The pure water is in balance at 3.20 kPa, the sugar water at only 3.04 kPa. The air under the dome can’t be both.',
				'At a pressure in between, the pure water keeps evaporating and the sugar water keeps <b>catching more than it loses</b>. Molecule by molecule, the water moves into the sugar glass.'
			],
			callout: {
				kind: 'concept',
				text: 'The sugar water gets more dilute as it gains water, but it never reaches pure water’s 3.20 kPa, so the transfer only stops when the pure glass is empty.'
			},
			changes: ['− the Raoult graph', '+ the dome with vapour arrows', '+ the explanation'],
			metrics: { p: '3.20 and 3.04 kPa', x: '1 and 0.95', T: '?' },
			scene: { entities: domeScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a closed space, a liquid’s <b>vapour pressure</b> is reached when molecules return as fast as they escape.</li><li>It rises with temperature; a liquid boils when it equals the outside pressure.</li><li><b>Raoult’s law:</b> $p = x_{water} \\, p^\\circ$; a dissolved solid lowers the vapour pressure.</li><li>Use mole fractions, and the solvent’s share.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next in this module: colligative properties, how this lower vapour pressure raises boiling points and lowers freezing points.'
			},
			changes: ['− the explanation', '+ the rules'],
			metrics: {
				p: '$x_{water} \\, p^\\circ$',
				x: '$n_{water} \\div n_{total}$',
				T: 'where $p$ = outside pressure'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Pure water has a vapour pressure of 3.2 kPa at 25 °C. What is the vapour pressure of a solution with 19 mol of water and 1 mol of glucose?',
			answer: 3.04,
			tolerance: 0.01,
			unit: 'kPa',
			explain: '$x_{water} = 19 \\div 20 = 0.95$, so $p = 0.95 \\times 3.2 = 3.04$ kPa.'
		},
		{
			kind: 'choice',
			question: 'High on a mountain, the air pressure is lower. Water there boils…',
			choices: [
				{ text: 'below 100 °C', correct: true },
				{ text: 'at 100 °C' },
				{ text: 'above 100 °C' }
			],
			explain:
				'Water boils when its vapour pressure equals the outside pressure; a lower outside pressure is reached at a lower temperature.'
		},
		{
			kind: 'choice',
			question: 'A liquid in a closed flask is warmed. Its vapour pressure…',
			choices: [{ text: 'falls' }, { text: 'stays the same' }, { text: 'rises', correct: true }],
			explain:
				'More molecules have enough energy to escape, so more are in the vapour when the balance is reached.'
		}
	]
};

export default lesson;
