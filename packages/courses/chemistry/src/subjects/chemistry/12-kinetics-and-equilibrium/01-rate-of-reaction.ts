import type { Entity } from '@dfs/engine';
import { glass, particleBox } from '@dfs/kit-chem-2d';
import {
	axes,
	line,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/01-rate-of-reaction.md
 * Marble chips (0.25 g CaCO3, M = 100.1) in excess hydrochloric acid give
 * 0.0025 mol CO2 = 60 cm³ at RTP (24 dm³/mol), mass 0.11 g.
 * Model curve: V = 60(1 − 0.5^(t/20)) cm³: 0, 30.0, 45.0, 52.5, 56.3, 58.1, 59.1.
 * Tangent slope: 60 ln2 / 20 × 0.5^(t/20) = 2.08, 1.04, 0.52, 0.26, 0.13, 0.065 cm³/s.
 * Gas syringe: no kit entity, built from rects and segments (2.5 units per cm³).
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 480, y: 80, w: 280, h: 270, xmin: 0, xmax: 120, ymin: 0, ymax: 70 };
const V = (t: number) => 60 * (1 - 0.5 ** (t / 20));
const slope = (t: number) => ((60 * Math.LN2) / 20) * 0.5 ** (t / 20);
const fmtV = (t: number) => V(t).toFixed(1);
const RATE = ['2.1', '1.0', '0.52', '0.26', '0.13', '0.065', '0.032'];
const EQ = '$\\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$';

const graphAxes = () =>
	axes(F, { xstep: 20, ystep: 10, xlabel: 'time (s)', ylabel: 'volume of $\\ce{CO2}$ (cm³)' });

function dotsUpTo(tmax: number) {
	const d: number[] = [];
	for (let t = 0; t <= tmax + 1e-9; t += 20) d.push(t, V(t));
	return d;
}

const curve = (tmax: number) =>
	plot(F, sample(F, V, 60, 0, Math.max(0.5, tmax)), {
		tone: 'blue',
		width: 2.5,
		dots: dotsUpTo(tmax)
	});

/** Flask of marble chips and acid, a delivery tube and a gas syringe holding `vol` cm³. */
function apparatus(vol: number, bubbles: number): Entities {
	const hx = 200 + 2.5 * vol;
	const e: Entities = {
		flask: glass('conical', 110, 330, {
			fill: 0.35,
			liquid: 'blue',
			solid: 0.07,
			solidColor: 'muted',
			bubbles,
			stopper: true,
			label: 'marble chips + acid'
		}),
		tube: polygon([110, 176, 110, 150, 200, 150], { open: true, width: 3 }),
		barrel: rect(200, 135, 200, 30, { fill: 0, width: 2 }),
		gas: rect(200, 137, Math.max(0.5, 2.5 * vol), 26, { tone: 'muted', fill: 0.25, width: 0 }),
		head: rect(hx, 137, 8, 26, { tone: 'ink', fill: 0.85 }),
		rod: segment(hx + 8, 150, hx + 70, 150, { width: 4 }),
		pad: segment(hx + 70, 136, hx + 70, 164, { width: 5 }),
		synL: text(300, 112, 'gas syringe', { size: 15, tone: 'muted' })
	};
	[0, 20, 40, 60].forEach((v, i) => {
		e[`tk${i}`] = text(200 + 2.5 * v, 184, String(v), { size: 14, tone: 'muted' });
	});
	e.eq = text(225, 410, EQ, { size: 16 });
	return e;
}

// ── step 1 ──────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...apparatus(30, 8),
		clock: text(300, 60, 'reaction under way', { size: 18 }),
		ax: graphAxes(),
		q: text(620, 215, 'How fast? Steady?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: slider over time ────────────────────────────────────────────────
function watch(tRaw: number) {
	const t = Math.min(120, Math.max(0, Math.round(tRaw / 20) * 20));
	return {
		scene: {
			entities: {
				...apparatus(V(t), t === 0 ? 0 : Math.max(1, Math.round(10 * 0.5 ** (t / 20)))),
				clock: text(300, 60, `$t = ${t}$ s`, { size: 20 }),
				ax: graphAxes(),
				cv: curve(t)
			}
		},
		metrics: { t: `${t} s`, vol: `${fmtV(t)} cm³`, rate: '?' }
	};
}

// ── step 3: which 20 s makes most gas ───────────────────────────────────────
const GAINS = ['30', '15', '7.5', '3.8', '1.9', '0.9'];

function chunks(revealed: boolean) {
	const e: Entities = {
		ax: graphAxes(),
		cv: curve(120),
		work: panel(
			40,
			70,
			380,
			GAINS.map((g, i) => `${20 * i}–${20 * i + 20} s: ${revealed ? g : '?'} cm³ of gas`),
			{
				title: 'Gas made in each 20 seconds',
				size: 17,
				lineH: 40,
				highlight: revealed ? 0 : -1
			}
		)
	};
	if (revealed) {
		for (let i = 0; i < 4; i++) {
			const t0 = 20 * i;
			const t1 = t0 + 20;
			const x = F.x + (t1 / 120) * F.w;
			const y0 = F.y + F.h - (V(t0) / 70) * F.h;
			const y1 = F.y + F.h - (V(t1) / 70) * F.h;
			e[`up${i}`] = segment(x, y0, x, y1, { width: 3, tone: 'accent' });
			if (i < 3)
				e[`upL${i}`] = text(x + 22, (y0 + y1) / 2 + 4, `+${GAINS[i]}`, {
					size: 14,
					tone: 'accent'
				});
		}
	}
	return {
		scene: { entities: e },
		metrics: { t: '0–120 s', vol: '60.0 cm³ in all', rate: revealed ? 'fastest at the start' : '?' }
	};
}

// ── step 4: average rate ────────────────────────────────────────────────────
function averageRate(): Entities {
	const x0 = F.x;
	const x1 = F.x + (20 / 120) * F.w;
	const yb = F.y + F.h;
	const yt = F.y + F.h - (30 / 70) * F.h;
	return {
		ax: graphAxes(),
		cv: curve(120),
		run: segment(x0, yb - 1, x1, yb - 1, { width: 3, tone: 'accent' }),
		rise: segment(x1, yb, x1, yt, { width: 3, tone: 'accent' }),
		chord: segment(x0, yb, x1, yt, { width: 2, tone: 'accent', dashed: true }),
		runL: text((x0 + x1) / 2, yb - 18, '20 s', { size: 14, tone: 'accent' }),
		riseL: text(x1 + 40, (yb + yt) / 2, '30 cm³', { size: 14, tone: 'accent' }),
		work: panel(
			30,
			60,
			410,
			[
				'rate $= \\dfrac{\\text{change in amount}}{\\text{time taken}}$',
				'first 20 s: $\\dfrac{30 \\text{ cm³}}{20 \\text{ s}} = 1.5$ cm³/s',
				'whole reaction: $\\dfrac{60 \\text{ cm³}}{120 \\text{ s}} = 0.5$ cm³/s',
				'in solution: $\\dfrac{\\text{change in concentration}}{\\text{time}}$',
				'units: $\\pu{mol dm-3 s-1}$ (mol/L per second)'
			],
			{ title: 'Average rate', size: 17, lineH: 40, highlight: 1 }
		)
	};
}

// ── step 5: tangent slider ──────────────────────────────────────────────────
function tangent(tRaw: number) {
	const t = Math.min(100, Math.max(0, Math.round(tRaw / 20) * 20));
	const m = slope(t);
	const r = RATE[t / 20]!;
	return {
		scene: {
			entities: {
				ax: graphAxes(),
				cv: curve(120),
				tan: line(F, m, V(t) - m * t, { tone: 'accent', width: 2.5 }),
				work: panel(
					30,
					60,
					410,
					[
						`at $t = ${t}$ s the volume is ${fmtV(t)} cm³`,
						'draw the tangent: the line that',
						'touches the curve at that moment',
						`its slope $= ${r}$ cm³/s`,
						'= the rate at that instant'
					],
					{ title: 'Rate at one instant', size: 17, lineH: 40, highlight: 3 }
				)
			}
		},
		metrics: { t: `${t} s`, vol: `${fmtV(t)} cm³`, rate: `${r} cm³/s` }
	};
}

// ── step 6: why it slows down ───────────────────────────────────────────────
function slowing(): Entities {
	return {
		ax: graphAxes(),
		cv: curve(120),
		tan0: line(F, slope(0), 0, { tone: 'accent', width: 2.5 }),
		tan3: line(F, slope(60), V(60) - slope(60) * 60, { tone: 'accent', width: 2.5 }),
		boxA: particleBox(40, 90, 180, 170, {
			n: 4,
			r: 14,
			tone: 'muted',
			heat: 0,
			n2: 20,
			r2: 8,
			tone2: 'error',
			diffuse: 1,
			seed: 3,
			label: 'start'
		}),
		boxB: particleBox(260, 90, 180, 170, {
			n: 4,
			r: 14,
			tone: 'muted',
			heat: 0,
			n2: 5,
			r2: 8,
			tone2: 'error',
			diffuse: 1,
			seed: 3,
			label: 'after 60 s'
		}),
		keyA: text(240, 320, 'red: acid particles   grey: marble', { size: 15, tone: 'muted' }),
		keyB: text(240, 365, 'fewer acid particles → slower', { size: 17, tone: 'accent' })
	};
}

// ── step 7: three ways to follow a reaction ─────────────────────────────────
function methods(kind: string) {
	const k = kind === 'mass' || kind === 'cloud' ? kind : 'gas';
	const e: Entities = {};
	if (k === 'gas') {
		Object.assign(e, apparatus(45, 4));
		delete e.eq;
		e.clock = text(300, 60, 'measure: volume of gas', { size: 18 });
	} else if (k === 'mass') {
		e.flask = glass('conical', 220, 300, {
			fill: 0.35,
			liquid: 'blue',
			solid: 0.07,
			solidColor: 'muted',
			bubbles: 4,
			label: ''
		});
		e.plug = rect(208, 146, 24, 16, { tone: 'muted', fill: 0.5 });
		e.plugL = text(330, 150, 'cotton wool', { size: 14, tone: 'muted' });
		e.scale = rect(120, 300, 200, 40, { tone: 'muted', fill: 0.3 });
		e.read = rect(170, 350, 100, 34, { tone: 'ink', fill: 0.9 });
		e.readL = text(220, 367, '149.89 g', { size: 16, tone: 'result' });
		e.clock = text(220, 60, 'measure: mass lost', { size: 18 });
	} else {
		e.flask = glass('conical', 220, 300, {
			fill: 0.4,
			liquid: 'given',
			liquidAlpha: 0.55,
			label: ''
		});
		e.paper = rect(130, 300, 180, 40, { tone: 'muted', fill: 0.15 });
		e.cross = text(220, 320, '✕ cross on paper', { size: 15 });
		e.clock = text(220, 60, 'measure: time for the cross to vanish', { size: 18 });
		e.eq = text(400, 410, '$\\ce{Na2S2O3 + 2HCl -> 2NaCl + S + SO2 + H2O}$', { size: 16 });
	}
	const lines =
		k === 'gas'
			? [
					'Collect the gas in a gas syringe.',
					'Read the volume every 10 or 20 s.',
					'Graph: volume against time.',
					'Steep line = fast reaction.'
				]
			: k === 'mass'
				? [
						'Stand the flask on a balance.',
						'$\\ce{CO2}$ escapes: the mass falls.',
						'Here it falls by 0.11 g in all.',
						'Cotton wool keeps acid spray in.'
					]
				: [
						'Sodium thiosulfate + acid.',
						'Tiny bits of sulfur cloud it.',
						'Time until the cross vanishes.',
						'Shorter time = faster reaction.'
					];
	e.how = panel(430, 90, 345, lines, { title: 'How to follow it', size: 16, lineH: 46 });
	return {
		scene: { entities: e },
		metrics: {
			t: 'every few seconds',
			vol: k === 'gas' ? 'volume' : k === 'mass' ? 'mass' : 'cloudiness',
			rate: 'change ÷ time'
		}
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	const x0 = F.x + (20 / 120) * F.w;
	const x1 = F.x + (40 / 120) * F.w;
	const y0 = F.y + F.h - (30 / 70) * F.h;
	const y1 = F.y + F.h - (45 / 70) * F.h;
	return {
		scene: {
			entities: {
				ax: graphAxes(),
				cv: curve(120),
				run: segment(x0, y0, x1, y0, { width: 3, tone: 'accent' }),
				rise: segment(x1, y0, x1, y1, { width: 3, tone: 'accent' }),
				work: panel(
					30,
					60,
					410,
					revealed
						? [
								'at 20 s: 30.0 cm³;  at 40 s: 45.0 cm³',
								'gas made: $45.0 - 30.0 = 15.0$ cm³',
								'time: $40 - 20 = 20$ s',
								'rate $= \\dfrac{15.0}{20} = 0.75$ cm³/s'
							]
						: ['at 20 s: 30.0 cm³;  at 40 s: 45.0 cm³', 'average rate from 20 s to 40 s = ?'],
					{ title: 'Your turn', size: 17, lineH: 44, highlight: revealed ? 3 : -1 }
				)
			}
		},
		metrics: { t: '20–40 s', vol: '30.0 → 45.0 cm³', rate: revealed ? '0.75 cm³/s' : '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		ax: graphAxes(),
		cv: curve(120),
		tan0: line(F, slope(0), 0, { tone: 'accent', width: 2.5 }),
		rules: panel(
			30,
			60,
			410,
			[
				'rate = change in amount ÷ time',
				'units: cm³/s, g/s or $\\pu{mol dm-3 s-1}$',
				'average rate: over a stretch of time',
				'rate at an instant: slope of the tangent',
				'reactions slow down as reactants run out'
			],
			{ title: 'Rules', size: 17, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'rate-of-reaction',
	title: 'How fast? Measuring the rate',
	summary:
		'Drop marble chips into acid and it fizzes, fast at first and then slower and slower. Learn to measure how fast a reaction goes, at any moment.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['signs-of-a-reaction', 'concentration'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'vol', label: 'Gas collected' },
		{ key: 'rate', label: 'Rate' }
	],
	goals: [
		{ text: 'Follow a reaction by measuring the gas it gives off over time', step: 2 },
		{ text: 'Work out an average rate as change in amount ÷ time', step: 4 },
		{ text: 'Find the rate at one instant from the slope of a tangent', step: 5 },
		{ text: 'Explain why a reaction slows down as it goes', step: 6 }
	],
	steps: [
		{
			short: 'Fizzing marble',
			chapter: 'problem',
			title: 'How fast is this reaction going?',
			body: [
				'Drop a few marble chips into hydrochloric acid and they fizz. The bubbles are carbon dioxide gas. A tube carries the gas into a <b>gas syringe</b>, which pushes out as it fills.',
				'At first the fizzing is furious. Later it is gentle. How can you put a number on <b>how fast</b> a reaction is going? And is it the same speed all the way through?'
			],
			callout: {
				kind: 'concept',
				text: 'Marble is calcium carbonate, $\\ce{CaCO3}$. Safe in class: dilute acid, a few small chips, and goggles on.'
			},
			changes: [
				'+ flask of marble chips and acid',
				'+ gas syringe',
				'+ empty graph of gas against time'
			],
			metrics: { t: '?', vol: '?', rate: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Watch the gas',
			chapter: 'explore',
			title: 'Read the syringe every 20 seconds',
			body: [
				'Drag the time slider. Every 20 seconds you read the syringe and plot a point. The flask holds 0.25 g of marble, so in the end it makes <b>60 cm³</b> of gas.',
				'Watch the gaps between the points. The curve climbs steeply at first, then <b>bends over</b> and goes flat when the marble is used up.'
			],
			callout: {
				kind: 'tip',
				text: '60 cm³ of $\\ce{CO2}$ at room temperature and pressure (RTP, 24 dm³/mol) is $60 \\div 24\\,000 = 0.0025$ mol, made from 0.0025 mol $= 0.25$ g of $\\ce{CaCO3}$.'
			},
			changes: ['~ graph fills in as time passes', '~ syringe plunger moves out', '+ time slider'],
			metrics: watch(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 120, step: 20, value: 0 }]
			},
			scene: watch(0).scene,
			live: (v) => watch(Number(v.t))
		},
		{
			short: 'Which 20 seconds?',
			chapter: 'predict',
			title: 'When is the gas made fastest?',
			body: [
				'Split the two minutes into 20-second chunks. In which chunk does the syringe gain the most gas?'
			],
			revealBody: [
				'The first 20 s make 30 cm³, half of all the gas. The next 20 s make only 15 cm³, then 7.5 cm³, and so on.',
				'The reaction is <b>fastest at the start</b> and slows down all the way through.'
			],
			changes: [
				'− flask and syringe',
				'+ table of gas made in each 20 s',
				'~ (after you answer) the gains fill in'
			],
			metrics: chunks(false).metrics,
			predict: {
				question: 'The most gas is made in…',
				choices: [
					{ text: 'the first 20 seconds', correct: true },
					{
						text: 'the last 20 seconds, once the reaction gets going',
						hint: 'Look at the end of the curve: it is nearly flat. From 100 s to 120 s only about 1 cm³ is made.'
					},
					{
						text: 'every 20 seconds makes the same amount',
						hint: 'Then the points would lie on a straight line. This curve bends over.'
					}
				]
			},
			scene: chunks(false).scene,
			live: ({ revealed }) => chunks(revealed === true)
		},
		{
			short: 'Average rate',
			chapter: 'derive',
			title: 'Rate is change divided by time',
			body: [
				'Speed is distance ÷ time. A reaction’s <b>rate</b> works the same way: how much changes, divided by the time it takes.',
				'In the first 20 s, 30 cm³ of gas appears, so the average rate is $30 \\div 20 = 1.5$ cm³/s. Over the whole 120 s it is only $60 \\div 120 = 0.5$ cm³/s.',
				'For a solution, measure the change in concentration instead. Then the rate is in mol/dm³ per second, written $\\pu{mol dm-3 s-1}$.'
			],
			callout: {
				kind: 'concept',
				text: 'You can measure a reactant disappearing or a product appearing. Both tell you the rate.'
			},
			changes: ['− table', '+ rise and run for the first 20 s', '+ working'],
			metrics: { t: '0–20 s', vol: '30.0 cm³', rate: '1.5 cm³/s' },
			scene: { entities: averageRate() }
		},
		{
			short: 'Rate at an instant',
			chapter: 'explore',
			title: 'The slope of the tangent',
			body: [
				'An average hides the details: the reaction is faster at the start of those 20 s than at the end. To get the rate at <b>one moment</b>, draw a tangent, the straight line that touches the curve there.',
				'The slope of the tangent is the rate at that instant. Drag the slider and watch the tangent flatten as the reaction slows.'
			],
			callout: {
				kind: 'tip',
				text: 'Slope = rise ÷ run, read off any two points on the tangent line. At $t = 0$ the slope is about 2.1 cm³/s.'
			},
			changes: ['− rise and run', '+ tangent line', '+ slider: time'],
			metrics: tangent(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 100, step: 20, value: 0 }]
			},
			scene: tangent(0).scene,
			live: (v) => tangent(Number(v.t))
		},
		{
			short: 'Why it slows',
			chapter: 'insight',
			title: 'Fewer reactant particles, slower reaction',
			body: [
				'Every bit of gas uses up some marble and some acid. As the reactants are used up, there are <b>fewer particles left</b> to react, so the reaction slows down.',
				'When the 0.25 g of marble is all gone, the rate is zero. The curve goes flat at 60 cm³.'
			],
			callout: {
				kind: 'warn',
				text: 'The rate is the <b>slope</b> of the graph, not its height. At 120 s the curve is at its highest, but it is almost flat: the reaction has nearly stopped.'
			},
			changes: [
				'− working and slider',
				'+ particles at the start and after 60 s',
				'~ tangents at 0 s and 60 s'
			],
			metrics: { t: '0 s → 60 s', vol: '0 → 52.5 cm³', rate: '2.1 → 0.26 cm³/s' },
			scene: { entities: slowing() }
		},
		{
			short: 'Other ways to measure',
			chapter: 'technique',
			title: 'Three ways to follow a reaction',
			body: [
				'You can follow a reaction by measuring anything that changes steadily as it goes. Switch between three common methods.',
				'Gas volume and mass loss work when a gas is given off. A cloudy or coloured product can be timed by eye or with a light meter.'
			],
			callout: {
				kind: 'tip',
				text: 'The sulfur method gives off a little sulfur dioxide, which irritates the lungs: use small amounts in a well-aired lab, with goggles.'
			},
			changes: ['− graph and particles', '+ method picture and steps', '+ switch: three methods'],
			metrics: methods('gas').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Method',
				value: 'gas',
				options: [
					{ value: 'gas', label: 'Gas volume' },
					{ value: 'mass', label: 'Mass loss' },
					{ value: 'cloud', label: 'Cloudiness' }
				]
			},
			scene: methods('gas').scene,
			live: (v) => methods(String(v.m))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'The average rate from 20 s to 40 s',
			body: [
				'Back to the marble chips. At 20 s the syringe reads 30.0 cm³; at 40 s it reads 45.0 cm³. What is the average rate between them, in cm³/s?'
			],
			revealBody: [
				'Gas made: $45.0 - 30.0 = 15.0$ cm³, in $40 - 20 = 20$ s. Average rate $= 15.0 \\div 20 = $ <b>0.75 cm³/s</b>, half the rate of the first 20 s.'
			],
			changes: [
				'− methods',
				'+ graph with 20–40 s marked',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Average rate = … cm³/s',
				answer: 0.75,
				tolerance: 0.01,
				hints: [
					{
						values: [2.25, 2.3],
						text: 'That is the total volume at 40 s divided by 20 s. Use only the gas made between 20 s and 40 s.'
					},
					{
						values: [1.5],
						text: 'That is the rate for the first 20 s. Use the readings at 20 s and 40 s.'
					},
					{ values: [1.125, 1.13], text: 'Divide by the 20 s between the readings, not by 40 s.' }
				],
				otherHint: 'Subtract the two volumes, then divide by the time between them (20 s).'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>rate</b> of a reaction is how much changes ÷ the time it takes.</li><li>Follow a reaction by measuring something that changes: gas volume, mass or cloudiness.</li><li>Average rate covers a stretch of time; the <b>slope of the tangent</b> gives the rate at one instant.</li><li>Rate is the slope of the graph, not its height.</li><li>Reactions are fastest at the start and slow down as the reactants are used up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: why do particles react at all? Collision theory: they must hit, hit hard enough, and hit the right way round.'
			},
			changes: ['− working', '+ rules', '+ tangent at the start'],
			metrics: { t: '0–120 s', vol: '60.0 cm³', rate: '2.1 cm³/s at the start' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A reaction gives off 60 cm³ of gas in its first 40 s. What is the average rate over that time?',
			answer: 1.5,
			tolerance: 0.01,
			unit: 'cm³/s',
			explain: 'Rate = change ÷ time $= 60 \\div 40 = 1.5$ cm³/s.'
		},
		{
			kind: 'choice',
			question:
				'On a graph of gas volume against time, the line is highest at the end. When is the reaction fastest?',
			choices: [
				{ text: 'at the end, where the line is highest' },
				{ text: 'at the start, where the line is steepest', correct: true },
				{ text: 'halfway through' }
			],
			explain:
				'Rate is the slope of the graph, not its height; the slope is steepest at the start, when there are the most reactants.'
		},
		{
			kind: 'choice',
			question:
				'Marble chips react with acid in an open flask, giving off carbon dioxide. Which measurement can follow the rate?',
			choices: [
				{ text: 'the falling mass of the flask on a balance', correct: true },
				{ text: 'the colour of the solution' },
				{ text: 'the volume of acid added' }
			],
			explain:
				'As carbon dioxide escapes, the flask gets lighter; the mass lost each second gives the rate.'
		}
	]
};

export default lesson;
