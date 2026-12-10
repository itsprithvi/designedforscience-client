import type { Entity } from '@dfs/engine';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/electricity-bill.md
 * No physics kit yet: the air conditioner is a rect with segment vents and
 * blue segment arrows of cold air; the bill is a panel; a bulb is a filled
 * glow circle, an outline circle and a rect cap; the monthly units are two
 * horizontal rect bars (37 scene units per kWh).
 *
 * Numbers (checked with python3; ₹7 a unit is a typical rate):
 * 1 kWh = 1000 J/s × 3600 s = 3,600,000 J. AC 1.5 kW × 8 h = 12 kWh a day,
 * × 30 = 360 kWh → ₹2,520. 6 h a day for 30 days: 60 W bulb 10.8 kWh (₹75.60),
 * 10 W LED 1.8 kWh (₹12.60); six bulbs save 6 × 9 = 54 units = ₹378.
 * One unit: 10 W for 100 h, 1 kW for 1 h, 1.5 kW for 40 min.
 */

type Entities = Record<string, Entity>;

const RATE = 7; // ₹ a unit, a typical rate
const HOURS = 6; // bulb hours a day
const DAYS = 30;
const BAR_PX = 37; // scene units per kWh

// ── The air conditioner and the bill ────────────────────────────────────────
function ac(): Entities {
	const e: Entities = {
		acL: text(210, 62, 'air conditioner: 1.5 kW', { size: 18 }),
		acBox: rect(60, 90, 300, 90, { tone: 'muted', fill: 0.15, width: 2.5 }),
		acLed: circle(330, 110, 5, { tone: 'result', filled: true }),
		acT: text(210, 300, 'runs 8 hours a night', { size: 17, tone: 'blue' })
	};
	for (let i = 0; i < 3; i++)
		e[`vent${i}`] = segment(85, 140 + 12 * i, 335, 140 + 12 * i, { width: 2, tone: 'muted' });
	for (let i = 0; i < 4; i++) {
		const x = 110 + 66 * i;
		e[`air${i}`] = segment(x, 195, x, 255, { width: 3, arrow: 'end', tone: 'blue' });
	}
	return e;
}

function bill(units: string, pay: string): Entities {
	return {
		bill: panel(
			440,
			80,
			320,
			['AC this month: ' + units, 'rate: ₹7 a unit (typical)', 'AC adds: ' + pay],
			{ title: 'Electricity bill', size: 18, lineH: 44, highlight: 2 }
		)
	};
}

function problem(revealed: boolean): Entities {
	return {
		...ac(),
		...(revealed ? bill('360 units', '₹2,520') : bill('? units', '₹ ?')),
		q: text(
			400,
			395,
			revealed ? '12 units a night, for 30 nights' : 'What is a “unit”, and how many?',
			{
				size: 20,
				tone: revealed ? 'result' : 'unknown'
			}
		)
	};
}

// ── Step 5: filament bulb or LED ────────────────────────────────────────────
type Bulb = 'old' | 'led';
const BULBS: Record<Bulb, { name: string; watts: number }> = {
	old: { name: '60 W filament bulb', watts: 60 },
	led: { name: '10 W LED bulb', watts: 10 }
};

const monthKwh = (w: number) => (w / 1000) * HOURS * DAYS;
const kwh = (v: number) => `${Math.round(v * 10) / 10} kWh`;
const rupees = (v: number) => `₹${(Math.round(v * 100) / 100).toFixed(2)}`;

function bulbs(b: Bulb) {
	const { name, watts } = BULBS[b];
	const kw = watts / 1000;
	const day = kw * HOURS;
	const month = monthKwh(watts);
	const old = b === 'old';
	const bar = (id: string, y: number, w: number, label: string, on: boolean): Entities => ({
		[`${id}L`]: text(185, y + 13, label, { size: 16, anchor: 'end', tone: on ? 'ink' : 'muted' }),
		[`${id}B`]: rect(200, y, monthKwh(w) * BAR_PX, 26, {
			tone: 'accent',
			fill: on ? 0.75 : 0.2,
			width: on ? 2 : 1
		}),
		[`${id}V`]: text(212 + monthKwh(w) * BAR_PX, y + 13, kwh(monthKwh(w)), {
			size: 16,
			anchor: 'start',
			tone: on ? 'ink' : 'muted'
		})
	});
	return {
		scene: {
			entities: {
				glow: circle(150, 150, old ? 62 : 52, { tone: 'given', filled: true }),
				bulb: circle(150, 150, 36, { tone: 'ink' }),
				cap: rect(134, 186, 32, 26, { tone: 'muted', fill: 0.5, width: 2 }),
				name: text(150, 250, name, { size: 17 }),
				work: panel(
					320,
					50,
					450,
					[
						`power: ${watts} W $= ${kw}$ kW`,
						`a day: $${kw} \\times 6 = ${Math.round(day * 100) / 100}$ kWh`,
						`a month: $${Math.round(day * 100) / 100} \\times 30 = ${Math.round(month * 10) / 10}$ kWh`,
						`cost: ${Math.round(month * 10) / 10} × ₹7 = ${rupees(month * RATE)}`
					],
					{ title: '6 hours a day', size: 17, lineH: 40, highlight: 3 }
				),
				...bar('o', 320, 60, 'filament', old),
				...bar('l', 370, 10, 'LED', !old)
			}
		},
		metrics: {
			P: `${watts} W`,
			h: '6 h a day',
			units: kwh(month),
			cost: rupees(month * RATE)
		}
	};
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['electrical-power', 'power'],
	lesson: {
		id: 'electricity-bill',
		title: 'What your electricity bill is counting',
		summary:
			'Your bill charges for “units”. Find out what a unit is, why a 1.5 kW air conditioner can add ₹2,520 to a month’s bill, and what an LED bulb saves.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'P', label: 'Power' },
			{ key: 'h', label: 'Running time' },
			{ key: 'units', label: 'Units a month' },
			{ key: 'cost', label: 'Cost a month' }
		],
		steps: [
			{
				short: 'The summer bill',
				chapter: 'problem',
				title: 'Why did the bill jump?',
				body: [
					'In summer, Ravi’s family runs a <b>1.5 kW</b> air conditioner for 8 hours every night. The next bill is much bigger than usual.',
					'The bill doesn’t charge for watts or hours. It charges for <b>units</b>. What is a unit, and how many did the AC use in 30 days?'
				],
				changes: ['+ air conditioner, 1.5 kW', '+ the bill: ? units'],
				metrics: { P: '1.5 kW', h: '8 h a night', units: '?', cost: '?' },
				scene: { entities: problem(false) }
			},
			{
				short: 'One unit',
				chapter: 'insight',
				title: 'A unit is a kilowatt-hour',
				body: [
					'Power is energy per second: 1 W is 1 joule every second. A joule is tiny, so electricity meters count a bigger amount of energy: the <b>kilowatt-hour</b> (kWh), which bills call a <b>unit</b>.',
					'One unit is the energy used by 1 kW running for 1 hour: $1000 \\times 3600 = 3{,}600{,}000$ J. A small LED takes 100 hours to use one unit; the AC takes only 40 minutes.'
				],
				changes: ['− the AC and bill', '+ what one unit is', '+ table: time to use one unit'],
				metrics: { P: '1.5 kW', h: '8 h a night', units: '?', cost: '?' },
				scene: {
					entities: {
						big: text(400, 65, '1 unit = 1 kWh', { size: 30 }),
						one: panel(
							40,
							120,
							340,
							['1 kW for 1 hour', '$= 1000$ J/s $\\times 3600$ s', '$= 3{,}600{,}000$ J'],
							{ title: 'One unit', size: 18, lineH: 44, highlight: 2 }
						),
						times: table(
							420,
							120,
							[
								['appliance', 'one unit takes'],
								['10 W LED', '100 hours'],
								['1 kW iron', '1 hour'],
								['1.5 kW AC', '40 minutes']
							],
							{ colW: [160, 170], rowH: 44, size: 17, highlightRow: 3, tone: 'accent' }
						),
						rule: text(400, 385, 'units = power in kW × hours', { size: 20, tone: 'result' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How many units in a month?',
				body: ['The AC uses 1.5 kW. It runs 8 hours a night, every night, for 30 nights.'],
				revealBody: [
					'<b>360 units</b>: 12 a night for 30 nights. At a typical ₹7 a unit, the AC adds <b>₹2,520</b> to the bill.'
				],
				changes: [
					'− the unit table',
					'+ the AC and bill again',
					'~ (after you answer) the bill fills in'
				],
				metrics: { P: '1.5 kW', h: '8 h a night', units: '?', cost: '?' },
				predict: {
					question: 'How many units does the AC use in the month?',
					choices: [
						{
							text: '12 units',
							hint: 'That is one night: 1.5 kW × 8 h. The bill covers 30 nights.'
						},
						{ text: '360 units', correct: true },
						{
							text: '360,000 units',
							hint: 'That uses watts: 1500 × 8 × 30. A unit is a kilowatt-hour, so use 1.5 kW.'
						},
						{
							text: '45 units',
							hint: '1.5 × 30 leaves out the hours. Each night it runs for 8 hours, not 1.'
						}
					]
				},
				scene: { entities: problem(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: problem(true) },
								metrics: { P: '1.5 kW', h: '8 h a night', units: '360 kWh', cost: '₹2,520' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Power × hours × days',
				body: [
					'Energy = power × time. In kilowatts and hours: $1.5\\ \\text{kW} \\times 8\\ \\text{h} = 12$ kWh each night. Over 30 nights, $12 \\times 30 = 360$ kWh, so <b>360 units</b>.',
					'Each unit costs about ₹7 (a typical rate), so the AC adds 360 × ₹7 = <b>₹2,520</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Kilowatts and kilowatt-hours are different things. A 1.5 kW AC doesn’t use 1.5 units: it uses 1.5 units <b>every hour</b> it runs. Power (kW) is how fast energy is used; units (kWh) are how much.'
				},
				changes: ['− the AC', '+ the working', '~ the bill'],
				metrics: { P: '1.5 kW', h: '8 h a night', units: '360 kWh', cost: '₹2,520' },
				scene: {
					entities: {
						calc: panel(
							40,
							80,
							370,
							[
								'a night: $1.5 \\times 8 = 12$ kWh',
								'a month: $12 \\times 30 = 360$ kWh',
								'360 kWh = 360 units',
								'cost: 360 × ₹7 = ₹2,520'
							],
							{ title: 'Energy = power × time', size: 18, lineH: 44, highlight: 3 }
						),
						...bill('360 units', '₹2,520'),
						rule: text(400, 385, 'kW: how fast. kWh: how much.', { size: 20, tone: 'result' })
					}
				}
			},
			{
				short: 'Bulb or LED',
				chapter: 'explore',
				title: 'Swap a bulb',
				body: [
					'Smaller appliances add up the same way. Switch between an old <b>60 W filament bulb</b> and a <b>10 W LED</b> that gives about the same light, both on for 6 hours a day.',
					'The filament bulb uses 10.8 units a month; the LED only 1.8. Most of the filament bulb’s energy comes out as heat, not light.'
				],
				callout: {
					kind: 'tip',
					text: 'Swapping six old bulbs for LEDs saves 6 × 9 = 54 units a month: about ₹378 at ₹7 a unit.'
				},
				changes: ['− the AC and bill', '+ a bulb and its working', '+ bulb switch'],
				metrics: bulbs('old').metrics,
				interact: {
					kind: 'toggle',
					key: 'bulb',
					label: 'Bulb',
					value: 'old',
					options: [
						{ value: 'old', label: '60 W filament' },
						{ value: 'led', label: '10 W LED' }
					]
				},
				scene: bulbs('old').scene,
				live: (vars) => bulbs(String(vars.bulb) === 'led' ? 'led' : 'old')
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Power is energy per second: 1 W = 1 J/s.</li><li>One unit on the bill is 1 kWh: 1 kW for 1 hour, 3.6 million joules.</li><li>Units = power in kW × hours: the 1.5 kW AC, 8 hours a night for 30 nights, uses 360 units, about ₹2,520.</li><li>A 10 W LED uses a sixth of a 60 W bulb’s energy: 1.8 units a month instead of 10.8.</li><li>Physics used: electrical power; power.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'To cut a bill, look at power × hours. Appliances that heat or cool, such as ACs, geysers and irons, use far more units than lights, fans and chargers.'
				},
				changes: ['− the bulb', '+ the AC and its bill', '+ the rule'],
				metrics: { P: '1.5 kW', h: '8 h a night', units: '360 kWh', cost: '₹2,520' },
				scene: {
					entities: {
						...ac(),
						...bill('360 units', '₹2,520'),
						rule: text(400, 395, 'units = kW × hours', { size: 20, tone: 'result' })
					}
				}
			}
		]
	}
};

export default study;
