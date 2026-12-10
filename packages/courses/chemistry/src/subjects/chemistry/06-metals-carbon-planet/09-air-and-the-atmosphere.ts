import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import {
	axes,
	card,
	circle,
	grid,
	panel,
	point,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/09-air-and-the-atmosphere.md
 * The Earth, Sun, ground, arrows and the LPG cylinder are circles, rects and
 * segments (no kit entity). The air grid is a math-2d grid with regions.
 *
 * Checked (python3): CO2 record 280, 296, 311, 339, 370, 414 ppm → rises of
 * 6, 11, 21, 32, 48 % over 1750. 2C4H10 + 13O2 → 8CO2 + 10H2O; 352 ÷ 116 =
 * 3.03; 14.2 kg → 43.1 kg CO2, 50.9 kg O2 used, 22.0 kg water.
 */

type Entities = Record<string, Entity>;
const AIR = { n2: '78 %', o2: '21 %', co2: '420 ppm' };

// ── Step 2: the air grid ────────────────────────────────────────────────────
const AIR_GRID = grid(60, 70, 10, 10, {
	cell: 28,
	regions: [
		{ r0: 0, c0: 0, r1: 7, c1: 10, tone: 'blue' },
		{ r0: 7, c0: 0, r1: 8, c1: 8, tone: 'blue' },
		{ r0: 7, c0: 8, r1: 8, c1: 10, tone: 'error' },
		{ r0: 8, c0: 0, r1: 9, c1: 10, tone: 'error' },
		{ r0: 9, c0: 0, r1: 10, c1: 9, tone: 'error' },
		{ r0: 9, c0: 9, r1: 10, c1: 10, tone: 'muted' }
	]
});

// ── Step 3 and 7: the greenhouse picture ────────────────────────────────────
function greenhouse(revealed: boolean): Entities {
	const out: Entities = {
		sun: circle(90, 85, 38, { tone: 'accent', filled: true }),
		ground: rect(20, 370, 760, 50, { tone: 'given', fill: 0.35, width: 2 }),
		groundL: text(110, 395, 'warm ground', { size: 16 }),
		sl1: segment(125, 115, 290, 365, { arrow: 'end', width: 3, tone: 'accent' }),
		sl2: segment(140, 100, 370, 365, { arrow: 'end', width: 3, tone: 'accent' }),
		slL: text(195, 250, 'sunlight', { size: 16, anchor: 'end', tone: 'accent' }),
		m0: molecule(470, 200, 'carbon-dioxide', { mode: 'ball', r: 10, spread: 0.6 }),
		m1: molecule(600, 215, 'carbon-dioxide', { mode: 'ball', r: 10, spread: 0.6 }),
		m2: molecule(720, 195, 'carbon-dioxide', { mode: 'ball', r: 10, spread: 0.6 }),
		mL: text(690, 250, '$\\ce{CO2}$ in the air', { size: 17 }),
		irUp: segment(540, 365, 540, revealed ? 225 : 95, {
			arrow: 'end',
			dashed: true,
			width: 3,
			tone: 'error'
		}),
		irL: text(530, 320, 'infrared', { size: 16, anchor: 'end', tone: 'error' })
	};
	if (revealed) {
		out.back = segment(580, 235, 580, 365, { arrow: 'end', dashed: true, width: 3, tone: 'error' });
		out.backL = text(592, 290, 'some heat', { size: 16, anchor: 'start', tone: 'error' });
		out.backL2 = text(592, 312, 'comes back down', { size: 16, anchor: 'start', tone: 'error' });
		out.out = segment(660, 180, 660, 70, { arrow: 'end', dashed: true, width: 1.5, tone: 'error' });
		out.outL = text(645, 80, 'some escapes', { size: 16, anchor: 'end', tone: 'error' });
	} else out.q = text(540, 70, '?', { size: 28, tone: 'unknown' });
	return out;
}

// ── Step 4: the record ──────────────────────────────────────────────────────
const YEARS = [1750, 1900, 1950, 1980, 2000, 2020];
const PPM = [280, 296, 311, 339, 370, 414];
const F: Frame = { x: 100, y: 80, w: 420, h: 270, xmin: 1750, xmax: 2030, ymin: 250, ymax: 450 };
function recordScene(year: number) {
	let k = 0;
	YEARS.forEach((y, i) => {
		if (Math.abs(y - year) < Math.abs(YEARS[k]! - year)) k = i;
	});
	const entities: Entities = {
		ax: axes(F, { xstep: 50, ystep: 50, xlabel: 'year', ylabel: 'carbon dioxide (ppm)' })
	};
	for (let i = 0; i <= k; i++)
		entities[`p${i}`] = point(F, YEARS[i]!, PPM[i]!, {
			r: i === k ? 9 : 5,
			tone: i === k ? 'result' : 'muted'
		});
	const rise = Math.round((PPM[k]! / 280 - 1) * 100);
	Object.assign(entities, {
		yr: text(570, 160, `${YEARS[k]}`, { size: 24, anchor: 'start' }),
		pp: text(570, 205, `${PPM[k]} ppm`, { size: 22, anchor: 'start' }),
		rs: text(570, 250, k === 0 ? 'the starting level' : `+${rise} % since 1750`, {
			size: 18,
			anchor: 'start',
			tone: 'result'
		})
	});
	return { scene: { entities }, metrics: { ...AIR, co2: `${PPM[k]} ppm` } };
}

// ── Step 6: pollutants ──────────────────────────────────────────────────────
type Pol = 'co' | 'soot' | 'so2' | 'nox';
const POL: Record<Pol, { name: string; lines: string[] }> = {
	co: {
		name: 'carbon monoxide, CO',
		lines: [
			'From: incomplete burning in engines and stoves',
			'$\\ce{2CH4 + 3O2 -> 2CO + 4H2O}$',
			'Harm: poison; stops blood carrying oxygen',
			'Cut it: catalytic converters, fresh air for stoves'
		]
	},
	soot: {
		name: 'soot and fine dust (PM2.5)',
		lines: [
			'From: diesel engines, burning crop stubble and wood',
			'$\\ce{CH4 + O2 -> C + 2H2O}$',
			'Harm: tiny specks go deep into lungs; winter smog',
			'Cut it: CNG buses, filters, no stubble burning'
		]
	},
	so2: {
		name: 'sulfur dioxide, $\\ce{SO2}$',
		lines: [
			'From: sulfur in coal and diesel burning',
			'$\\ce{S + O2 -> SO2}$',
			'Harm: acid rain; eats marble, harms lakes and trees',
			'Cut it: low-sulfur fuel, scrubbers in power stations'
		]
	},
	nox: {
		name: 'nitrogen oxides, $\\ce{NO}$ and $\\ce{NO2}$',
		lines: [
			'From: hot engines make $\\ce{N2}$ and $\\ce{O2}$ react',
			'$\\ce{N2 + O2 -> 2NO}$',
			'Harm: acid rain, smog, breathing problems',
			'Cut it: catalytic converter: $\\ce{2CO + 2NO -> 2CO2 + N2}$'
		]
	}
};
function polScene(k: Pol) {
	return {
		scene: {
			entities: {
				name: card(400, 85, POL[k].name, { w: 560, h: 64, size: 22, tone: 'error' }),
				info: panel(60, 150, 680, POL[k].lines, { size: 17, lineH: 46, highlight: 1 })
			}
		},
		metrics: AIR
	};
}

const lesson: LessonInput = {
	id: 'air-and-the-atmosphere',
	title: 'Air, the greenhouse effect and pollution',
	summary:
		'Carbon dioxide is only 4 parts in every 10,000 of the air, yet it is warming the whole planet. Find out how, and what else burning puts into the air.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['combustion'],
	metrics: [
		{ key: 'n2', label: 'Nitrogen' },
		{ key: 'o2', label: 'Oxygen' },
		{ key: 'co2', label: 'Carbon dioxide' }
	],
	goals: [
		{
			text: 'Describe air as a mixture: 78 % nitrogen, 21 % oxygen, about 1 % argon and 0.04 % carbon dioxide',
			step: 2
		},
		{
			text: 'Explain the greenhouse effect: greenhouse gases absorb infrared from the warm ground',
			step: 3
		},
		{ text: 'Read the rise in carbon dioxide since 1750 as a percentage', step: 4 },
		{ text: 'Work out the mass of carbon dioxide made by burning a fuel', step: 5 },
		{
			text: 'Name the main air pollutants from burning, where they come from and how to cut them',
			step: 6
		}
	],
	steps: [
		{
			short: 'A thin blanket',
			chapter: 'problem',
			title: 'How can a tiny bit of gas warm a planet?',
			body: [
				'Every winter, smog hides the sky over many cities. And across the whole Earth, the average temperature has risen by about <b>1.1 °C</b> since the 1800s, enough to melt glaciers and make heatwaves worse.',
				'Carbon dioxide is only about 4 parts in every 10,000 of the air. How can so little gas warm a whole planet? And what else does burning put into the air?'
			],
			callout: {
				kind: 'concept',
				text: 'The atmosphere is the layer of air around the Earth. Compared with the size of the Earth, it is as thin as the skin on an apple.'
			},
			changes: ['+ the Earth and its thin layer of air', '+ the two facts', '+ the question'],
			metrics: { n2: '?', o2: '?', co2: '?' },
			scene: {
				entities: {
					q: text(400, 60, 'How can so little gas warm the whole planet?', {
						size: 21,
						tone: 'unknown'
					}),
					earth: circle(400, 270, 120, { tone: 'blue', filled: true }),
					atm: circle(400, 270, 132, { tone: 'teal', dashed: true }),
					atmP: segment(510, 160, 560, 120, { width: 2, tone: 'teal' }),
					atmL: text(568, 120, 'air', { size: 18, anchor: 'start', tone: 'teal' }),
					c1: text(560, 250, 'carbon dioxide:', { size: 17, anchor: 'start' }),
					c2: text(560, 278, '4 parts in 10,000', { size: 17, anchor: 'start' }),
					c3: text(560, 306, 'of the air', { size: 17, anchor: 'start' }),
					w1: text(240, 250, 'warmed by about', { size: 17, anchor: 'end', tone: 'error' }),
					w2: text(240, 278, '1.1 °C since', { size: 17, anchor: 'end', tone: 'error' }),
					w3: text(240, 306, 'the 1800s', { size: 17, anchor: 'end', tone: 'error' })
				}
			}
		},
		{
			short: 'What air is made of',
			chapter: 'insight',
			title: 'Air is a mixture of gases',
			body: [
				'Air is a <b>mixture</b>. Out of every 100 particles, about 78 are nitrogen, 21 are oxygen and about 1 is argon. There is also some water vapour, which changes with the weather.',
				'Carbon dioxide is only about <b>0.04 %</b>, or about 420 parts per million. On this grid it would fill one twenty-fifth of a single square.'
			],
			callout: {
				kind: 'concept',
				text: 'ppm means parts per million: 420 ppm is 420 out of every 1,000,000 particles, which is 0.042 %.'
			},
			changes: ['− the Earth', '+ a 100-square grid of air', '+ the key'],
			metrics: AIR,
			scene: {
				entities: {
					air: AIR_GRID,
					k1: text(380, 110, 'nitrogen, $\\ce{N2}$: 78 %', {
						size: 19,
						anchor: 'start',
						tone: 'blue'
					}),
					k2: text(380, 160, 'oxygen, $\\ce{O2}$: 21 %', {
						size: 19,
						anchor: 'start',
						tone: 'error'
					}),
					k3: text(380, 210, 'argon and others: about 1 %', {
						size: 19,
						anchor: 'start',
						tone: 'muted'
					}),
					k4: text(380, 280, 'carbon dioxide, $\\ce{CO2}$: 0.04 %', {
						size: 19,
						anchor: 'start',
						tone: 'result'
					}),
					k5: text(380, 312, '= 1/25 of one square', {
						size: 17,
						anchor: 'start',
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Heat going out',
			chapter: 'predict',
			title: 'What does carbon dioxide do to heat?',
			body: [
				'Sunlight passes through the air and warms the ground. The warm ground then gives off <b>infrared</b>, invisible heat radiation, upwards. What does the carbon dioxide in the air do to it?'
			],
			revealBody: [
				'Carbon dioxide molecules <b>absorb infrared</b> and give it out again in all directions, so some of the heat comes back down. The air near the ground stays warmer. This is the <b>greenhouse effect</b>.',
				'Nitrogen and oxygen let infrared pass straight through. Carbon dioxide, water vapour and methane absorb it: they are <b>greenhouse gases</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The greenhouse effect itself is not bad: without it, Earth’s average temperature would be about −18 °C instead of 15 °C. The problem is adding more greenhouse gas, which traps more heat.'
			},
			changes: [
				'− the grid',
				'+ the Sun, the ground, carbon dioxide and the infrared arrow',
				'~ (after you answer) some infrared is sent back down'
			],
			metrics: AIR,
			predict: {
				question: 'The warm ground gives off infrared. What does carbon dioxide in the air do?',
				choices: [
					{
						text: 'It blocks sunlight from coming in',
						hint: 'Sunlight passes through carbon dioxide almost untouched: that is why the ground warms at all.'
					},
					{ text: 'It absorbs the infrared going out and sends some back down', correct: true },
					{
						text: 'It makes a hole in the ozone layer that lets extra heat in',
						hint: 'The ozone hole is a different problem, caused by other gases (CFCs). It lets in ultraviolet; it does not trap heat.'
					},
					{
						text: 'Nothing: there is too little of it to matter',
						hint: 'A little can matter if it absorbs strongly. Carbon dioxide absorbs infrared strongly; nitrogen and oxygen don’t.'
					}
				]
			},
			scene: { entities: greenhouse(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: greenhouse(true) } } : {})
		},
		{
			short: 'The CO₂ record',
			chapter: 'explore',
			title: 'Carbon dioxide since 1750',
			body: [
				'Air bubbles trapped in old ice show that carbon dioxide stayed near <b>280 ppm</b> for thousands of years. Then people began burning coal, oil and gas on a huge scale.',
				'Drag through the years. By 2020 it had reached about 414 ppm: 134 ppm more, a rise of <b>48 %</b>. Today it is about 420 ppm.'
			],
			callout: {
				kind: 'insight',
				text: 'Burning fossil fuels puts carbon back into the air that plants and sea creatures locked away over millions of years. We are releasing it in about two centuries.'
			},
			changes: [
				'− the greenhouse picture',
				'+ graph of carbon dioxide against year',
				'+ slider: year'
			],
			metrics: recordScene(2020).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'year',
						label: 'Year',
						min: 1750,
						max: 2020,
						step: 1,
						value: 2020,
						snaps: YEARS
					}
				]
			},
			scene: recordScene(2020).scene,
			live: (v) => recordScene(Number(v.year) || 2020)
		},
		{
			short: 'One cylinder’s worth',
			chapter: 'derive',
			title: 'How much carbon dioxide does one LPG cylinder make?',
			body: [
				'A full LPG cylinder for an Indian kitchen holds <b>14.2 kg</b> of gas. Treat it as butane, $\\ce{C4H10}$. How much carbon dioxide does it make when all of it burns?',
				'Every carbon atom in the fuel becomes one $\\ce{CO2}$ molecule, and each picks up two oxygen atoms from the air. So the carbon dioxide weighs about three times as much as the fuel: about <b>43 kg</b> from one cylinder.'
			],
			callout: {
				kind: 'insight',
				text: 'The extra mass is oxygen taken from the air: about 51 kg of it. Check: 14.2 + 51 = 65 kg of reactants, and 43 + 22 = 65 kg of products.'
			},
			changes: [
				'− the graph',
				'+ an LPG cylinder and the carbon dioxide it makes',
				'+ the calculation'
			],
			metrics: AIR,
			scene: {
				entities: {
					cyl: rect(70, 90, 100, 170, { tone: 'error', fill: 0.3, width: 2.5 }),
					cylL: text(120, 175, '14.2 kg', { size: 20 }),
					cylL2: text(120, 205, 'of LPG', { size: 17 }),
					arr: segment(190, 165, 270, 165, { arrow: 'end', width: 3 }),
					co2: text(285, 165, 'about 43 kg of $\\ce{CO2}$', {
						size: 24,
						anchor: 'start',
						tone: 'result'
					}),
					h2o: text(285, 210, 'and about 22 kg of water', {
						size: 18,
						anchor: 'start',
						tone: 'muted'
					}),
					work: panel(
						60,
						278,
						680,
						[
							'$\\ce{2C4H10 + 13O2 -> 8CO2 + 10H2O}$',
							'2 × 58.0 = 116 g of butane → 8 × 44.0 = 352 g of $\\ce{CO2}$',
							'1 kg of butane → 352 ÷ 116 = 3.03 kg of $\\ce{CO2}$',
							'14.2 kg → 14.2 × 3.03 ≈ 43 kg of $\\ce{CO2}$'
						],
						{ size: 17, lineH: 33, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Other pollutants',
			chapter: 'explore',
			title: 'What else burning puts into the air',
			body: [
				'Burning does more than add carbon dioxide. Switch between four pollutants to see where each comes from, what it does and how to cut it.',
				'Sulfur dioxide and nitrogen oxides dissolve in rain to make <b>acid rain</b>. Soot and fine dust make the winter <b>smog</b> over many cities.'
			],
			callout: {
				kind: 'tip',
				text: 'A catalytic converter in a car’s exhaust turns two pollutants into gases that are far less harmful: carbon monoxide becomes carbon dioxide, and nitrogen monoxide becomes nitrogen.'
			},
			changes: [
				'− the cylinder and panel',
				'+ a card and panel for one pollutant',
				'+ switch: four pollutants'
			],
			metrics: AIR,
			interact: {
				kind: 'toggle',
				key: 'pol',
				label: 'Pollutant',
				value: 'co',
				options: [
					{ value: 'co', label: 'Carbon monoxide' },
					{ value: 'soot', label: 'Soot' },
					{ value: 'so2', label: 'Sulfur dioxide' },
					{ value: 'nox', label: 'Nitrogen oxides' }
				]
			},
			scene: polScene('co').scene,
			live: (v) => {
				const k = String(v.pol);
				return polScene(k === 'soot' || k === 'so2' || k === 'nox' ? k : 'co');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Air is a mixture: 78 % nitrogen, 21 % oxygen, about 1 % argon and about 0.04 % carbon dioxide (420 ppm).</li><li>Greenhouse gases (carbon dioxide, water vapour, methane) absorb infrared from the warm ground and send some back: the <b>greenhouse effect</b>.</li><li>Burning fossil fuels has raised carbon dioxide from 280 ppm to about 420 ppm, and Earth has warmed by about 1.1 °C.</li><li>Burning a fuel makes more mass of carbon dioxide than the fuel itself, because oxygen joins it.</li><li>Carbon monoxide, soot, sulfur dioxide and nitrogen oxides pollute the air; the last two cause acid rain.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: water, the other thing we can’t live without, and how a city cleans river water until it is safe to drink.'
			},
			changes: ['− card and panel', '+ the greenhouse picture and the chain of cause'],
			metrics: AIR,
			scene: {
				entities: {
					...greenhouse(true),
					sum: text(400, 38, 'more $\\ce{CO2}$ → more heat sent back → a warmer Earth', {
						size: 18,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which gas makes up most of the air?',
			choices: [
				{ text: 'Oxygen' },
				{ text: 'Carbon dioxide' },
				{ text: 'Argon' },
				{ text: 'Nitrogen', correct: true }
			],
			explain: 'About 78 of every 100 particles in air are nitrogen; oxygen is about 21.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a greenhouse gas?',
			choices: [
				{ text: 'Nitrogen' },
				{ text: 'Methane', correct: true },
				{ text: 'Oxygen' },
				{ text: 'Argon' }
			],
			explain:
				'Methane absorbs infrared from the warm ground, like carbon dioxide and water vapour. Nitrogen, oxygen and argon let it pass straight through.'
		}
	]
};

export default lesson;
