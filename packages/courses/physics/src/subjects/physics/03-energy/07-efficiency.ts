import type { Entity } from '@dfs/engine';
import { chart, circle, panel, polygon, rect, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-energy/07-efficiency.md
 * No physics kit yet: the Sankey diagram is three polygons (ids snIn, snUse,
 * snWaste): an input band, a useful band that carries straight on with an
 * arrowhead, and a wasted band that bends down. The input band is always
 * 120 units wide, so the widths show each machine's shares.
 *
 * Numbers are per second: filament bulb 60 J → 3 J light (5%), LED 10 J →
 * 3 J light (30%), electric motor 85%, car engine 25%, scooter 800 W → 600 W
 * (75%).
 */

type Entities = Record<string, Entity>;

interface Flow {
	title: string;
	inName: string;
	input: number;
	useName: string;
	useful: number;
	wasteName: string;
	/** false: show the wasted amount as "?" */
	showWaste?: boolean;
	unit: 'J' | 'W';
}

const X0 = 40;
const XS = 200;
const XU = 400;
const YT = 150;
const WIN = 120;
const RI = 24;
const YEND = 372;
const HEAD = 26;

function sankey(f: Flow): Entities {
	const wu = (WIN * f.useful) / f.input;
	const ww = WIN - wu;
	const ro = RI + ww;
	const cy = YT + wu + ro;
	const r1 = (v: number) => Number(v.toFixed(1));
	const outer: number[] = [];
	const inner: number[] = [];
	for (let i = 0; i <= 9; i++) {
		const a = (i / 9) * (Math.PI / 2);
		outer.push(r1(XS + ro * Math.sin(a)), r1(cy - ro * Math.cos(a)));
	}
	for (let i = 9; i >= 0; i--) {
		const a = (i / 9) * (Math.PI / 2);
		inner.push(r1(XS + RI * Math.sin(a)), r1(cy - RI * Math.cos(a)));
	}
	const waste = f.input - f.useful;
	const u = f.unit;
	return {
		snTitle: text(X0, 95, f.title, { size: 16, anchor: 'start', tone: 'muted' }),
		snIn: rect(X0, YT, XS - X0, WIN, { tone: 'blue', fill: 0.5, width: 1.5 }),
		snUse: polygon(
			[
				XS,
				YT,
				XU,
				YT,
				XU,
				YT - 8,
				XU + 28,
				r1(YT + wu / 2),
				XU,
				r1(YT + wu + 8),
				XU,
				r1(YT + wu),
				XS,
				r1(YT + wu)
			],
			{ tone: 'result', fill: 0.5, width: 1.5 }
		),
		snWaste: polygon(
			[
				...outer,
				r1(XS + ro),
				YEND,
				r1(XS + ro + 8),
				YEND,
				r1(XS + (RI + ro) / 2),
				YEND + HEAD,
				XS + RI - 8,
				YEND,
				XS + RI,
				YEND,
				...inner
			],
			{ tone: 'error', fill: 0.45, width: 1.5 }
		),
		snInL: text(X0, 128, `${f.inName}: ${f.input} ${u}`, {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		}),
		snUseL: text(XU + 40, 128, `${f.useName}: ${f.useful} ${u}`, {
			size: 16,
			anchor: 'end',
			tone: 'result'
		}),
		snWasteL: text(XS + RI - 12, 322, f.wasteName, { size: 16, anchor: 'end', tone: 'error' }),
		snWasteV: text(XS + RI - 12, 348, f.showWaste === false ? `? ${u}` : `${waste} ${u}`, {
			size: 16,
			anchor: 'end',
			tone: f.showWaste === false ? 'unknown' : 'error'
		})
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

const pct = (useful: number, input: number) => `${Math.round((100 * useful) / input)}%`;

const hud = (
	input: number | string,
	useful: number | string,
	wasted: number | string,
	eff: number | string
) => {
	const j = (v: number | string) => (typeof v === 'number' ? `${v} J` : v);
	return {
		input: j(input),
		useful: j(useful),
		wasted: j(wasted),
		eff: typeof eff === 'number' ? `${eff}%` : eff
	};
};

// ── The machines ────────────────────────────────────────────────────────────
type MachineKey = 'filament' | 'led' | 'motor' | 'car';
const MACHINES: Record<MachineKey, Flow & { name: string; inStore: string }> = {
	filament: {
		name: 'Filament bulb',
		title: 'Filament bulb, each second',
		inName: 'Electrical',
		inStore: 'electrical',
		input: 60,
		useName: 'Light',
		useful: 3,
		wasteName: 'Heating',
		unit: 'J'
	},
	led: {
		name: 'LED bulb',
		title: 'LED bulb, each second',
		inName: 'Electrical',
		inStore: 'electrical',
		input: 10,
		useName: 'Light',
		useful: 3,
		wasteName: 'Heating',
		unit: 'J'
	},
	motor: {
		name: 'Electric motor',
		title: 'Electric motor, each second',
		inName: 'Electrical',
		inStore: 'electrical',
		input: 100,
		useName: 'Kinetic',
		useful: 85,
		wasteName: 'Heating and sound',
		unit: 'J'
	},
	car: {
		name: 'Car engine',
		title: 'Car engine, each second',
		inName: 'Chemical',
		inStore: 'chemical (petrol)',
		input: 100,
		useName: 'Kinetic',
		useful: 25,
		wasteName: 'Heating and sound',
		unit: 'J'
	}
};
const F = MACHINES.filament;
const LED = MACHINES.led;

function machine(key: MachineKey) {
	const m = MACHINES[key];
	const waste = m.input - m.useful;
	return {
		scene: {
			entities: {
				...sankey(m),
				info: panel(
					490,
					110,
					285,
					[
						`In: ${m.inStore} ${m.input} J`,
						`Useful: ${m.useName.toLowerCase()} ${m.useful} J`,
						`Wasted: ${waste} J`,
						`Efficiency: ${pct(m.useful, m.input)}`
					],
					{ title: m.name, size: 16, lineH: 40, highlight: 3 }
				)
			}
		},
		metrics: hud(m.input, m.useful, waste, pct(m.useful, m.input))
	};
}

// ── Step 4: the LED ─────────────────────────────────────────────────────────
function ledStep(revealed: boolean) {
	return {
		scene: {
			entities: {
				...sankey({ ...LED, showWaste: revealed }),
				effQ: text(632, 210, revealed ? 'Efficiency = 30%' : 'Efficiency = ?', {
					size: 24,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: revealed ? hud(10, 3, 7, 30) : hud(10, 3, '?', '?')
	};
}

// ── Step 7: the scooter ─────────────────────────────────────────────────────
const SCOOTER: Flow = {
	title: 'Scooter motor',
	inName: 'Electrical',
	input: 800,
	useName: 'Kinetic',
	useful: 600,
	wasteName: 'Heating and sound',
	unit: 'W'
};

function scooter(revealed: boolean) {
	return {
		scene: {
			entities: {
				...sankey(SCOOTER),
				effQ: text(632, 210, revealed ? 'Efficiency = 75%' : 'Efficiency = ?', {
					size: 24,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: hud(800, 600, 200, revealed ? 75 : '?')
	};
}

const lesson: LessonInput = {
	id: 'efficiency',
	title: 'Efficiency: where the wasted energy goes',
	summary:
		'An old 60 W bulb and a 10 W LED give the same light. Follow the energy through each with a Sankey diagram and find out why no machine ever reaches 100%.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['conservation-of-energy', 'power'],
	metrics: [
		{ key: 'input', label: 'Energy in' },
		{ key: 'useful', label: 'Useful out' },
		{ key: 'wasted', label: 'Wasted' },
		{ key: 'eff', label: 'Efficiency' }
	],
	goals: [
		{ text: 'Draw and read a Sankey diagram', step: 2 },
		{ text: 'Work out efficiency as a percentage', step: 3 },
		{ text: 'Compare the efficiency of real machines', step: 5 },
		{ text: 'Explain why no machine is 100% efficient', step: 6 }
	],
	steps: [
		{
			short: 'Two bulbs',
			chapter: 'problem',
			title: 'Same light, six times the energy?',
			body: [
				'An old filament bulb is marked 60 W. A modern LED bulb is marked 10 W. Put them side by side and they light the room equally well.',
				'So the old bulb takes in 60 J every second, and the LED takes in 10 J, to give the same light. Where do the other 50 J go? Touch the old bulb (carefully) and you’ll have a clue.'
			],
			changes: ['+ filament bulb, 60 W', '+ LED bulb, 10 W', '+ the question'],
			metrics: hud('?', '?', '?', '?'),
			scene: {
				entities: {
					...bulb('bF', 130, 190, 'filament'),
					hot: text(130, 125, 'hot!', { size: 18, tone: 'error' }),
					nameF: text(130, 288, 'Filament bulb', { size: 16 }),
					powF: text(130, 314, '60 W', { size: 18, tone: 'blue' }),
					...bulb('bL', 350, 190, 'led'),
					nameL: text(350, 288, 'LED bulb', { size: 16 }),
					powL: text(350, 314, '10 W', { size: 18, tone: 'blue' }),
					same: text(240, 372, 'same light', { size: 18, tone: 'result' }),
					q1: text(615, 170, 'Where do the other', { size: 22 }),
					q2: text(615, 204, '50 J each second go?', { size: 22 }),
					qT: text(615, 290, '?', { size: 64, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Follow the energy',
			chapter: 'insight',
			title: 'A picture of where energy goes',
			body: [
				'This is a <b>Sankey diagram</b>. The arrow’s width shows how much energy flows. In from the left: 60 J of electrical energy each second. Out to the right: only 3 J as light. The other <b>57 J heats</b> the bulb and the air around it.',
				'Energy is never made or destroyed, so the outputs must add up to the input: $3\\ \\text{J} + 57\\ \\text{J} = 60\\ \\text{J}$. The heating isn’t what we bought the bulb for, so we call it <b>wasted energy</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'In a Sankey diagram the useful output goes straight on, and the wasted output bends away, usually downwards. The widths always add up.'
			},
			changes: ['− bulbs', '+ Sankey diagram for the filament bulb', '+ the outputs add up'],
			metrics: hud(60, 3, 57, '?'),
			scene: {
				entities: {
					...sankey(F),
					sum: text(632, 200, '3 J + 57 J = 60 J', { size: 24, tone: 'result' }),
					sum2: text(632, 250, 'Nothing is lost:', { size: 17, bold: false }),
					sum3: text(632, 276, 'it is all accounted for.', { size: 17, bold: false })
				}
			}
		},
		{
			short: 'Useful out ÷ in',
			chapter: 'derive',
			title: 'Efficiency: how much is useful',
			body: [
				'<b>Efficiency</b> is the share of the input energy that comes out as something useful:',
				'$\\text{efficiency} = \\dfrac{\\text{useful energy out}}{\\text{total energy in}} \\times 100\\%$',
				'For the filament bulb: $3 \\div 60 = 0.05$, and $0.05 \\times 100\\% = $ <b>5%</b>. Only 5 joules in every 100 become light. Joules ÷ joules: the units cancel, so efficiency is a pure number, written as a percentage.'
			],
			changes: ['− “3 J + 57 J = 60 J”', '+ efficiency worked out'],
			metrics: hud(60, 3, 57, 5),
			scene: {
				entities: {
					...sankey(F),
					calc: panel(
						490,
						90,
						285,
						[
							'useful out ÷ total in',
							'$\\dfrac{3\\ \\text{J}}{60\\ \\text{J}} = 0.05$',
							'$0.05 \\times 100\\% = 5\\%$',
							'J ÷ J: no unit'
						],
						{ title: 'Efficiency', size: 17, lineH: 46, highlight: 2 }
					),
					res: text(632, 370, 'Filament bulb: 5%', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'The LED',
			chapter: 'predict',
			title: 'How efficient is the LED?',
			body: [
				'The LED gives the same 3 J of light each second, but takes in only 10 J. What is its efficiency?'
			],
			revealBody: [
				'<b>30%.</b> $3 \\div 10 = 0.3$, and $0.3 \\times 100\\% = 30\\%$. The other 7 J still heats the LED, which is why it feels warm, not hot.',
				'Same light, but from one sixth of the energy. That is why an LED costs so much less to run.'
			],
			changes: [
				'− panel',
				'~ Sankey redrawn for the LED',
				'~ (after you answer) heating 7 J, efficiency 30%'
			],
			metrics: ledStep(false).metrics,
			predict: {
				question: 'The LED’s efficiency is…',
				choices: [
					{
						text: '5%: same light as the old bulb, so the same efficiency',
						hint: 'Efficiency compares the light with the energy put in. The LED puts in 10 J, not 60 J.'
					},
					{ text: '30%', correct: true },
					{
						text: '70%',
						hint: '70% is the share that is wasted: 7 J of the 10 J. Efficiency is the useful share.'
					},
					{
						text: '100%: LEDs don’t waste any energy',
						hint: 'An LED does get warm. Some of its 10 J heats it, so not all of it becomes light.'
					}
				]
			},
			scene: ledStep(false).scene,
			live: ({ revealed }) => ledStep(revealed === true)
		},
		{
			short: 'Real machines',
			chapter: 'explore',
			title: 'How efficient are real machines?',
			body: [
				'Switch between machines and compare the arrows. A good electric motor turns 85% of its input into movement. A petrol car engine turns only about 25% of the fuel’s energy into movement; the rest heats the engine, the exhaust and the air.',
				'Whatever the machine, the useful and wasted arrows always add up to the input.'
			],
			callout: {
				kind: 'concept',
				text: 'The wasted energy nearly always ends up in the same place: the thermal stores of the surroundings, spread out so thinly that it is hard to use again.'
			},
			changes: [
				'~ Sankey for any machine',
				'+ panel for the chosen machine',
				'+ choice of machine'
			],
			metrics: machine('motor').metrics,
			interact: {
				kind: 'toggle',
				key: 'm',
				label: 'Machine',
				value: 'motor',
				options: [
					{ value: 'filament', label: 'Filament bulb' },
					{ value: 'led', label: 'LED bulb' },
					{ value: 'motor', label: 'Electric motor' },
					{ value: 'car', label: 'Car engine' }
				]
			},
			scene: machine('motor').scene,
			live: (v) => {
				const k = String(v.m);
				return machine(k in MACHINES ? (k as MachineKey) : 'motor');
			}
		},
		{
			short: 'Never 100%',
			chapter: 'insight',
			title: 'Why no machine is 100% efficient',
			body: [
				'Every real machine has moving parts that rub, or currents that warm wires, or both. Rubbing (friction) heats the parts; sound shakes the air and ends up warming it. A little energy always slips away into the thermal stores of the surroundings.',
				'You can make that share smaller, with oil, smooth bearings or thick wires, but never zero. So <b>every real machine is less than 100% efficient</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Wasted energy is not destroyed; it is still there, spread out as heat. And no machine can be more than 100% efficient: getting out more energy than you put in would mean making energy from nothing.'
			},
			changes: ['− Sankey and panel', '+ chart of efficiencies', '+ where the waste comes from'],
			metrics: hud(100, 85, 15, 85),
			scene: {
				entities: {
					effChart: chart(
						80,
						110,
						320,
						240,
						['Filament', 'LED', 'Motor', 'Car'],
						[[5, 30, 85, 25]],
						{
							max: 100,
							ticks: 25,
							values: true,
							yLabel: 'Efficiency (%)',
							catTones: ['error', 'result', 'result', 'error']
						}
					),
					waste: panel(
						460,
						90,
						315,
						[
							'Parts rub: friction heats them',
							'Currents warm the wires',
							'Moving parts make sound',
							'All of it ends up as heat'
						],
						{ title: 'Where the waste comes from', size: 16, lineH: 40, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'With power',
			chapter: 'technique',
			title: 'Efficiency from power',
			body: [
				'Power is energy per second, so efficiency works with power too: useful power out ÷ total power in.',
				'An electric scooter’s motor takes in 800 W from the battery. 600 W of that goes into moving the scooter. What is its efficiency, as a percentage?'
			],
			revealBody: [
				'<b>75%.</b> $\\dfrac{600\\ \\text{W}}{800\\ \\text{W}} = 0.75$, and $0.75 \\times 100\\% = 75\\%$. Each second, 800 J go in, 600 J move the scooter, and 200 J heat the motor and make it hum.'
			],
			changes: [
				'− chart and panel',
				'+ Sankey for a scooter, in watts',
				'~ (after you answer) efficiency 75%'
			],
			metrics: scooter(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Efficiency: … %',
				answer: 75,
				tolerance: 0.5,
				hints: [
					{
						values: [133, 133.3, 133.33],
						text: 'You divided the input by the output. Put the useful power on top: 600 ÷ 800.'
					},
					{
						values: [200],
						text: '200 W is the wasted power. Efficiency is useful ÷ input, as a percentage.'
					},
					{ values: [25], text: '25% is the wasted share. What share is useful?' },
					{ values: [0.75], text: 'Right fraction! Now turn it into a percentage: × 100.' }
				],
				otherHint: 'Divide the useful power by the input power, 600 ÷ 800, then multiply by 100.'
			},
			scene: scooter(false).scene,
			live: ({ revealed }) => scooter(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>Sankey diagram</b> shows where energy goes; arrow widths show how much.</li><li>Useful out + wasted out = total in: no energy is lost.</li><li><b>Efficiency</b> $= \\dfrac{\\text{useful out}}{\\text{total in}} \\times 100\\%$, for energy or for power.</li><li>An LED (30%) beats a filament bulb (5%) for the same light.</li><li>No real machine is 100% efficient: some energy always ends up as heat.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: levers and pulleys let a small force lift a big load. Do they give you free energy? Efficiency says no.'
			},
			changes: ['− scooter', '+ filament bulb’s Sankey', '+ recap card'],
			metrics: hud(60, 3, 57, 5),
			scene: {
				entities: {
					...sankey(F),
					rules: panel(
						490,
						90,
						285,
						[
							'Width = amount of energy',
							'In = useful + wasted',
							'Efficiency = useful ÷ in',
							'× 100 for a percentage',
							'Never 100%: heat escapes'
						],
						{ title: 'Rules', size: 16, lineH: 36 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A motor takes in 500 J and gives out 400 J of useful kinetic energy. What is its efficiency, in %?',
			answer: 80,
			unit: '%',
			explain: '$\\dfrac{400}{500} \\times 100\\% = 80\\%$.'
		},
		{
			kind: 'choice',
			question: 'A shop says its new fan is 110% efficient. Why can’t that be true?',
			choices: [
				{ text: 'Fans can only be 50% efficient' },
				{ text: 'It would give out more energy than it takes in', correct: true },
				{ text: 'Efficiency has no upper limit' },
				{ text: 'It would use no energy at all' }
			],
			explain: 'Useful out can never be more than total in, so no machine can beat 100%.'
		}
	]
};

export default lesson;
