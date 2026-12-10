import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/06-power.md
 * No physics kit yet: the staircase is a stepped polygon, the climbers are
 * `person` counters (ids pM, pK) that slide from the ground to the landing,
 * and the time and power bars are outline + filled rectangles.
 *
 * Model: each climber weighs 500 N; the stairs rise 6 m, so each climb is
 * 3000 J of work. Meera walks (20 s, 150 W), Kabir runs (6 s, 500 W).
 */

type Entities = Record<string, Entity>;

const WEIGHT = 500;
const RISE = 6;
const WORK = WEIGHT * RISE; // 3000 J
const T_M = 20;
const T_K = 6;
const P_M = WORK / T_M; // 150 W
const P_K = WORK / T_K; // 500 W

const W = (p: number) => `${Math.round(p)} W`;

// ── The staircase ───────────────────────────────────────────────────────────
const GROUND = 400;
const TOP = 160;
const STEPS = 12;
const TREAD = 18;
const STAIR_X = 110;
const LANDING_END = 420;

function stairs(): Entities {
	const rise = (GROUND - TOP) / STEPS; // 20 units = 0.5 m
	const pts: number[] = [STAIR_X, GROUND];
	for (let i = 0; i < STEPS; i++) {
		const y = GROUND - (i + 1) * rise;
		pts.push(STAIR_X + i * TREAD, y, STAIR_X + (i + 1) * TREAD, y);
	}
	pts.push(LANDING_END, TOP, LANDING_END, GROUND);
	return {
		stairs: polygon(pts, { tone: 'muted', fill: 0.3, width: 2 }),
		ground: segment(30, GROUND, LANDING_END, GROUND, { width: 2, tone: 'muted' }),
		hMark: segment(437, TOP + 4, 437, GROUND - 4, { width: 2, arrow: 'both', tone: 'ink' }),
		hL: text(450, 280, `${RISE} m`, { size: 16, anchor: 'start' })
	};
}

type Where = 'bottom' | 'top';
const SPOT: Record<'M' | 'K', Record<Where, number>> = {
	M: { bottom: 42, top: 348 },
	K: { bottom: 100, top: 400 }
};
const NAME: Record<'M' | 'K', [string, Tone]> = { M: ['Meera', 'teal'], K: ['Kabir', 'accent'] };

/** A climber standing at the bottom or on the top landing, name under (bottom) or over (top). */
function climber(who: 'M' | 'K', where: Where): Entities {
	const x = SPOT[who][where];
	const floor = where === 'bottom' ? GROUND : TOP;
	const [name, tone] = NAME[who];
	return {
		[`p${who}`]: counter(x, floor - 22, { r: 22, style: 'person', tone }),
		[`n${who}`]: text(x, where === 'bottom' ? GROUND + 18 : TOP - 62, name, {
			size: 14,
			tone
		})
	};
}

const both = (where: Where): Entities => ({ ...climber('M', where), ...climber('K', where) });

// ── Step 1–2: the table of climbs ───────────────────────────────────────────
function climbs(work: boolean): Entities {
	const wk = work ? `${WORK} J` : '?';
	return {
		tbl: table(
			485,
			90,
			[
				['', 'Meera', 'Kabir'],
				['Weight', `${WEIGHT} N`, `${WEIGHT} N`],
				['Climb', `${RISE} m`, `${RISE} m`],
				['Time', `${T_M} s`, `${T_K} s`],
				['Work', wk, wk],
				['Power', '?', '?']
			],
			{ colW: [100, 95, 95], rowH: 40, header: true, size: 16, highlightRow: work ? 4 : undefined }
		)
	};
}

const hud = (work: number | string, pM: number | string, pK: number | string) => {
	const j = (v: number | string) => (typeof v === 'number' ? `${v} J` : v);
	const w = (v: number | string) => (typeof v === 'number' ? W(v) : v);
	return { work: j(work), pM: w(pM), pK: w(pK) };
};

// ── Step 4: change the time ─────────────────────────────────────────────────
const BAR_X = 490;
const BAR_W = 280;
const T_MAX = 30;
const P_MAX = 800;

function bar(key: string, y: number, name: string, value: string, frac: number, tone: Tone) {
	return {
		[`name${key}`]: text(BAR_X, y, name, { size: 16, anchor: 'start' }),
		[`val${key}`]: text(BAR_X + BAR_W, y, value, { size: 16, anchor: 'end', tone }),
		[`bar${key}`]: rect(BAR_X, y + 14, BAR_W, 24, { tone: 'muted', fill: 0, width: 1.5 }),
		[`fill${key}`]: rect(BAR_X, y + 14, BAR_W * frac, 24, { tone, fill: 0.6, width: 1.5 })
	};
}

function faster(t: number) {
	const p = WORK / t;
	const exact = Number.isInteger(p);
	const eq = `$P = ${WORK}\\ \\text{J} \\div ${t}\\ \\text{s} ${exact ? '=' : '\\approx'} ${Math.round(p)}\\ \\text{W}$`;
	return {
		scene: {
			entities: {
				...stairs(),
				...climber('K', 'top'),
				read: text(630, 110, eq, { size: 20, w: 300 }),
				...bar('T', 180, 'Time', `${t} s`, t / T_MAX, 'blue'),
				...bar('P', 270, 'Power', `${exact ? '' : '≈ '}${W(p)}`, p / P_MAX, 'accent')
			}
		},
		metrics: hud(WORK, P_M, `${exact ? '' : '≈ '}${W(p)}`)
	};
}

// ── Step 7: kettle or bulb ──────────────────────────────────────────────────
function kettle(): Entities {
	return {
		kBody: polygon([140, 280, 260, 280, 248, 170, 152, 170], {
			tone: 'teal',
			fill: 0.35,
			width: 2
		}),
		kLid: polygon([170, 170, 230, 170, 220, 155, 180, 155], { tone: 'teal', fill: 0.6, width: 2 }),
		kSpout: polygon([252, 210, 296, 172, 302, 180, 256, 232], {
			tone: 'teal',
			fill: 0.35,
			width: 2
		}),
		kHandle: polygon(
			[150, 185, 112, 195, 112, 255, 145, 262, 146, 248, 124, 244, 124, 205, 149, 199],
			{
				tone: 'teal',
				fill: 0.5,
				width: 2
			}
		)
	};
}

/** A light bulb: glass globe centred at (x, y), with a filament or an LED chip inside. */
function bulb(id: string, x: number, y: number, kind: 'filament' | 'led'): Entities {
	const inside: Entities =
		kind === 'filament'
			? {
					[`${id}Fil`]: polygon(
						[
							x - 12,
							y + 28,
							x - 12,
							y + 4,
							x - 8,
							y - 4,
							x - 4,
							y + 4,
							x,
							y - 4,
							x + 4,
							y + 4,
							x + 8,
							y - 4,
							x + 12,
							y + 4,
							x + 12,
							y + 28
						],
						{ open: true, tone: 'accent', width: 2 }
					)
				}
			: { [`${id}Chip`]: rect(x - 12, y + 2, 24, 14, { tone: 'accent', fill: 0.8, width: 1.5 }) };
	return {
		[`${id}Glass`]: circle(x, y, 38, { tone: 'unknown', filled: true }),
		[`${id}Base`]: rect(x - 16, y + 36, 32, 26, { tone: 'muted', fill: 0.6, width: 1.5 }),
		...inside
	};
}

function kettleOrBulb(revealed: boolean): Entities {
	const out: Entities = {
		...kettle(),
		kName: text(205, 320, 'Kettle: 2000 W', { size: 18 }),
		kTime: text(205, 348, 'on for 3 minutes', { size: 16, bold: false }),
		...bulb('bulb', 595, 215, 'led'),
		bName: text(595, 320, 'LED bulb: 10 W', { size: 18 }),
		bTime: text(595, 348, 'on for 10 hours', { size: 16, bold: false })
	};
	if (revealed) {
		out.kE = text(205, 395, '0.1 kWh', { size: 20, tone: 'result' });
		out.eq = text(400, 395, '=', { size: 28, tone: 'result' });
		out.bE = text(595, 395, '0.1 kWh', { size: 20, tone: 'result' });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'power',
	title: 'Power: how fast energy moves',
	summary:
		'Two friends climb the same stairs, one walking and one running. They do exactly the same work, so why is one of them far more out of breath?',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['work'],
	metrics: [
		{ key: 'work', label: 'Work (each)' },
		{ key: 'pM', label: 'Meera’s power' },
		{ key: 'pK', label: 'Kabir’s power' }
	],
	goals: [
		{ text: 'Explain why the same climb takes the same work, fast or slow', step: 2 },
		{ text: 'Work out power with $P = \\dfrac{E}{t}$, in watts', step: 3 },
		{ text: 'Use kilowatts, and know what horsepower means', step: 5 },
		{ text: 'Work out energy in kilowatt-hours from power and time', step: 6 }
	],
	steps: [
		{
			short: 'Up the stairs',
			chapter: 'problem',
			title: 'Same stairs, two speeds',
			body: [
				'Meera and Kabir weigh the same, 500 N each. They climb the same stairs, 6 m up to the second floor. Meera walks up in 20 s. Kabir races up in 6 s.',
				'At the top, Kabir is puffing hard and Meera isn’t. Did Kabir do more work? And if not, what was different?'
			],
			changes: [
				'+ staircase, 6 m high',
				'+ Meera and Kabir at the bottom',
				'+ table of their climbs'
			],
			metrics: hud('?', '?', '?'),
			scene: { entities: { ...stairs(), ...both('bottom'), ...climbs(false) } }
		},
		{
			short: 'Who works harder?',
			chapter: 'predict',
			title: 'Who did more work?',
			body: [
				'Remember: <b>work</b> is force × distance, the energy a force moves. To climb, each of them pushes up with a force equal to their weight, 500 N, through 6 m. Who did more work?'
			],
			revealBody: [
				'<b>They did the same work:</b> $500\\ \\text{N} \\times 6\\ \\text{m} = 3000\\ \\text{J}$ each. Work depends on the force and the distance, and the clock isn’t in the formula.',
				'Each of them moved 3000 J into their gravitational store. Kabir moved it much faster. That difference is what made him puff.'
			],
			changes: [
				'~ (after you answer) climbers move to the top',
				'~ (after you answer) work row: 3000 J each'
			],
			metrics: hud('?', '?', '?'),
			predict: {
				question: 'Who did more work climbing the stairs?',
				choices: [
					{
						text: 'Kabir: running is harder work',
						hint: 'Running feels harder, but work is force × distance. Both pushed with 500 N through 6 m.'
					},
					{
						text: 'Meera: she spent longer on the stairs',
						hint: 'Time isn’t part of work. Work is force × distance, and both used the same force over the same distance.'
					},
					{ text: 'They did the same work', correct: true },
					{
						text: 'Neither: they ended up standing still',
						hint: 'Work depends on the force and how far it moves, not on how fast you go at the end. Both rose 6 m.'
					}
				]
			},
			scene: { entities: { ...stairs(), ...both('bottom'), ...climbs(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: { ...stairs(), ...both('top'), ...climbs(true) } },
							metrics: hud(WORK, '?', '?')
						}
					: {}
		},
		{
			short: 'Joules per second',
			chapter: 'derive',
			title: 'Power is energy per second',
			body: [
				'Share each climb out over its seconds. Meera moved 3000 J in 20 s: $3000 \\div 20 = 150$ J every second. Kabir moved 3000 J in 6 s: <b>500 J every second</b>.',
				'The energy moved each second is called <b>power</b>: $P = \\dfrac{E}{t}$, where $E$ is the energy moved (or work done) and $t$ is the time. Joules ÷ seconds gives joules per second, called <b>watts</b> (W). Meera’s power was 150 W; Kabir’s was 500 W.'
			],
			callout: {
				kind: 'tip',
				text: 'Many books write $P = \\dfrac{W}{t}$, with $W$ for work done. Work done is energy moved, so it is the same rule. Don’t confuse that letter $W$ with the unit W (watt).'
			},
			changes: ['− table', '+ power worked out for each'],
			metrics: hud(WORK, P_M, P_K),
			scene: {
				entities: {
					...stairs(),
					...both('top'),
					calc: panel(
						485,
						70,
						290,
						[
							'Meera: $3000\\ \\text{J} \\div 20\\ \\text{s} = 150$ J/s',
							'Kabir: $3000\\ \\text{J} \\div 6\\ \\text{s} = 500$ J/s',
							'$P = \\dfrac{E}{t}$',
							'1 J/s = 1 watt (W)'
						],
						{ title: 'Joules each second', size: 16, lineH: 40 }
					),
					wM: text(560, 330, W(P_M), { size: 24, tone: 'teal' }),
					wK: text(700, 330, W(P_K), { size: 24, tone: 'accent' })
				}
			}
		},
		{
			short: 'Faster or slower',
			chapter: 'explore',
			title: 'Change the time, change the power',
			body: [
				'Kabir climbs again, and you choose his time. Drag the slider. The work stays 3000 J every time.',
				'<b>Less time means more power.</b> Halve the time and the power doubles: 10 s gives 300 W, 5 s gives 600 W. Take 30 s and he needs only 100 W.'
			],
			changes: ['− Meera', '− panel', '+ time slider and two bars'],
			metrics: faster(10).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Kabir’s time (s)', min: 4, max: 30, step: 1, value: 10 }]
			},
			scene: faster(10).scene,
			live: (v) => {
				const t = Math.min(T_MAX, Math.max(4, Math.round(Number(v.t)) || 10));
				return faster(t);
			}
		},
		{
			short: 'Watts around you',
			chapter: 'insight',
			title: 'Watts all around you',
			body: [
				'Every electrical thing has its power printed on it. A watt is small: one joule every second. So big powers use the <b>kilowatt</b> (kW): 1 kW = 1000 W.',
				'A kettle at 2 kW moves 2000 J into the water every second, four times Kabir’s sprint. A 10 W LED bulb moves 10 J each second.'
			],
			callout: {
				kind: 'concept',
				text: 'Engines are often rated in horsepower (hp). 1 hp is about 750 W. James Watt chose it to compare his steam engines with the horses they replaced. A small car engine of 75 kW is about 100 hp.'
			},
			changes: ['− stairs and bars', '+ table of everyday powers'],
			metrics: hud(WORK, P_M, P_K),
			scene: {
				entities: {
					watts: table(
						160,
						70,
						[
							['Thing', 'Power', 'Each second'],
							['LED bulb', '10 W', '10 J'],
							['Ceiling fan', '75 W', '75 J'],
							['Meera walking up', '150 W', '150 J'],
							['Kabir running up', '500 W', '500 J'],
							['Electric kettle', '2 kW', '2000 J']
						],
						{ colW: [220, 110, 150], rowH: 42, header: true, size: 17 }
					),
					kw: text(400, 375, '1 kW = 1000 W', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Your electricity bill',
			chapter: 'derive',
			title: 'What your electricity bill counts',
			body: [
				'The electricity company sells you energy, not power. If power is energy ÷ time, then <b>energy = power × time</b>: $E = P \\times t$.',
				'Joules are tiny, so the bill uses a bigger unit: the <b>kilowatt-hour</b> (kWh), often called a “unit”. It is the energy a 1 kW appliance moves in 1 hour: $1000\\ \\text{W} \\times 3600\\ \\text{s} = 3\\,600\\,000$ J.',
				'This home used 120 units. At ₹8 per unit, the bill is $120 \\times 8 = $ ₹960.'
			],
			callout: {
				kind: 'warn',
				text: 'A kilowatt (kW) is a power: how fast energy moves. A kilowatt-hour (kWh) is an energy: how much moved. They are different things, and the bill charges for kWh.'
			},
			changes: ['− table', '+ electricity bill', '+ what one kWh is'],
			metrics: hud(WORK, P_M, P_K),
			scene: {
				entities: {
					bill: panel(40, 110, 300, ['Units used: 120 kWh', 'Rate: ₹8 per unit', 'To pay: ₹960'], {
						title: 'Electricity bill',
						size: 18,
						lineH: 44,
						highlight: 2
					}),
					kwh: panel(
						380,
						90,
						390,
						[
							'$P = \\dfrac{E}{t}$, so $E = P \\times t$',
							'1 kW for 1 hour = 1 kWh',
							'$= 1000\\ \\text{W} \\times 3600\\ \\text{s}$',
							'$= 3\\,600\\,000\\ \\text{J}$'
						],
						{ title: 'One kilowatt-hour', size: 18, lineH: 44, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Kettle or bulb?',
			chapter: 'predict',
			title: 'Which uses more energy?',
			body: [
				'You boil a 2000 W kettle for 3 minutes. Your neighbour leaves a 10 W LED bulb on for 10 hours. Which uses more energy?'
			],
			revealBody: [
				'<b>They use the same.</b> Kettle: $2\\ \\text{kW} \\times 0.05\\ \\text{h} = 0.1$ kWh (3 minutes is 0.05 hours). Bulb: $0.01\\ \\text{kW} \\times 10\\ \\text{h} = 0.1$ kWh.',
				'The kettle moves energy 200 times as fast, but for one two-hundredth of the time. At ₹8 per unit, each costs 80 paise.'
			],
			changes: ['− bill', '+ kettle and bulb', '~ (after you answer) + 0.1 kWh under each'],
			metrics: hud(WORK, P_M, P_K),
			predict: {
				question: 'Which uses more energy?',
				choices: [
					{
						text: 'The kettle: it has much more power',
						hint: 'Power is how fast, not how much. The kettle is fast but only runs for 3 minutes. Work out power × time for each.'
					},
					{
						text: 'The bulb: it is on for much longer',
						hint: 'Time matters, but so does power: the kettle is 200 times as powerful. Work out power × time for each.'
					},
					{ text: 'Both use the same energy', correct: true }
				]
			},
			scene: { entities: kettleOrBulb(false) },
			live: ({ revealed }) => ({ scene: { entities: kettleOrBulb(revealed === true) } })
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Power</b> is how fast energy moves: $P = \\dfrac{E}{t}$.</li><li>It is measured in <b>watts</b>: 1 W = 1 J every second. 1 kW = 1000 W.</li><li>The same job done faster takes the <b>same work</b> but more power.</li><li>Energy = power × time. A bill counts <b>kilowatt-hours</b>: 1 kWh = 3 600 000 J.</li><li>1 horsepower is about 750 W.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: an old 60 W bulb gives no more light than a 10 W LED. Where do the other 50 watts go? That is efficiency.'
			},
			changes: ['− kettle and bulb', '+ stairs and climbers', '+ recap card'],
			metrics: hud(WORK, P_M, P_K),
			scene: {
				entities: {
					...stairs(),
					...both('top'),
					rules: panel(
						490,
						70,
						285,
						[
							'$P = \\dfrac{E}{t}$',
							'1 W = 1 J each second',
							'Faster: same work, more power',
							'$E = P \\times t$',
							'1 kWh = 3 600 000 J'
						],
						{ title: 'Rules', size: 16, lineH: 36 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two pumps fill the same tank on a roof. Pump A takes 2 minutes and pump B takes 4 minutes. Pump A…',
			choices: [
				{ text: 'does twice the work' },
				{ text: 'has twice the power', correct: true },
				{ text: 'has half the power' },
				{ text: 'does half the work' }
			],
			explain:
				'Both lift the same water, so the work is the same. A does it in half the time, so its power is twice as big.'
		},
		{
			kind: 'number',
			question:
				'A 2 kW room heater runs for 3 hours. How much energy does it use, in kilowatt-hours?',
			answer: 6,
			unit: 'kWh',
			explain: 'Energy = power × time = 2 kW × 3 h = 6 kWh, or 6 units on the bill.'
		}
	]
};

export default lesson;
