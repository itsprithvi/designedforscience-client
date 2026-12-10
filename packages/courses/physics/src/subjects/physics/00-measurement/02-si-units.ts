import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	counter,
	grid,
	panel,
	polygon,
	rect,
	ruler,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/02-si-units.md
 * The fuel tanks (tN…, tL…) and plane come back in step 4 with the same ids,
 * so the loaded tank fills in place. The bench (bench, legA, legB) keeps its
 * ids from step 2 to step 7: it slides up in step 7 and shrinks to a sliver
 * on the kilometre ruler. Feet are rectangles a0…a5 (Asha) and r0…r14 (the
 * second row), 4 scene units per centimetre, so the 1.5 m bench is 600 units.
 *
 * Checked: 22,300 lb × 0.45359 kg/lb = 10,115 kg (about 10,100 kg, 45 % of
 * 22,300 kg); 150 cm ÷ foot = 15, 10, 7.5, 6, 5, 3 feet for 10–50 cm feet.
 */

type Entities = Record<string, Entity>;

const LB = 0.45359237; // kilograms in one pound
const NEEDED = 22300;
const loadedKg = NEEDED * LB; // 10,115 kg
/** "10,100": rounded to the nearest hundred, with a thousands comma. */
const hundreds = (v: number) => (Math.round(v / 100) * 100).toLocaleString('en-US');
const NEEDED_S = NEEDED.toLocaleString('en-US'); // "22,300"

// ── Steps 1 and 4: two fuel tanks and a plane ──────────────────────────────
const TANK_TOP = 120;
const TANK_H = 240;

/** A tank at x (100 wide) filled to `frac`, with a name above and lines below. */
function tank(
	id: string,
	x: number,
	frac: number,
	name: string,
	lines: [string, Tone][]
): Entities {
	const fuelH = (TANK_H - 8) * frac;
	const out: Entities = {
		[`${id}Fuel`]: rect(x + 4, TANK_TOP + TANK_H - 4 - fuelH, 92, fuelH, {
			tone: 'given',
			fill: 0.6,
			width: 0
		}),
		[`${id}Box`]: rect(x, TANK_TOP, 100, TANK_H, { fill: 0, width: 2.5 }),
		[`${id}Name`]: text(x + 50, 100, name, { size: 17, tone: 'muted' })
	};
	lines.forEach(([line, tone], i) => {
		out[`${id}L${i}`] = text(x + 50, 385 + i * 25, line, { size: 18, tone });
	});
	return out;
}

const plane: Entities = {
	plTail: polygon([520, 340, 500, 300, 525, 300, 555, 340], { tone: 'muted', fill: 0.35 }),
	plBody: polygon([520, 340, 730, 340, 760, 351, 730, 362, 530, 362], {
		tone: 'muted',
		fill: 0.35
	}),
	plWing: polygon([620, 352, 680, 352, 640, 395, 615, 395], { tone: 'muted', fill: 0.35 })
};

function tanks(revealed: boolean): Entities {
	return {
		...tank('tN', 120, 1, 'needed', [[`${NEEDED_S} kg`, 'ink']]),
		...tank(
			'tL',
			320,
			revealed ? loadedKg / NEEDED : 0,
			'loaded',
			revealed
				? [
						[`${NEEDED_S} lb`, 'ink'],
						[`= ${hundreds(loadedKg)} kg`, 'result']
					]
				: [[`${NEEDED_S} lb`, 'ink']]
		),
		...plane
	};
}

// ── Steps 2, 3 and 7: the bench and rows of feet ───────────────────────────
const BX = 100;
const PER_CM = 4; // scene units per centimetre
const BENCH_CM = 150;

/** A bench `w` units long with its top at y. */
function bench(y: number, w = BENCH_CM * PER_CM): Entities {
	const legW = Math.max(0.3, Math.min(15, w * 0.025));
	return {
		bench: rect(BX, y, w, 20, { tone: 'given', fill: 0.6 }),
		legA: rect(BX + w * 0.03, y + 20, legW, 50, { tone: 'given', fill: 0.6 }),
		legB: rect(BX + w * 0.97 - legW, y + 20, legW, 50, { tone: 'given', fill: 0.6 })
	};
}

/** Feet of `footCm` heel to toe from the bench's left end, top at y; the last may be part of a foot. */
function feet(id: string, y: number, footCm: number, tone: Tone): Entities {
	const count = BENCH_CM / footCm;
	const w = footCm * PER_CM;
	const out: Entities = {};
	for (let i = 0; i < Math.ceil(count - 1e-9); i++) {
		const part = Math.min(1, count - i);
		out[`${id}${i}`] = rect(BX + i * w + 1, y, part * w - 2, 30, {
			tone,
			fill: i % 2 ? 0.25 : 0.5
		});
	}
	return out;
}

/** "7.5", "15" */
const num = (v: number) => String(Number(v.toFixed(4)));
const footCount = (cm: number) => num(BENCH_CM / cm);

const ashaRow: Entities = {
	ashaL: text(BX, 72, 'Asha: 6 feet of 25 cm', { size: 18, anchor: 'start', tone: 'accent' }),
	...feet('a', 95, 25, 'accent')
};
const benchLabel = (y: number) =>
	text(BX + 610, y + 10, 'bench', { size: 15, anchor: 'start', tone: 'muted' });

function twoFeet(revealed: boolean) {
	return {
		scene: {
			entities: {
				...ashaRow,
				...bench(140),
				benchL: benchLabel(140),
				...(revealed ? feet('r', 222, 20, 'blue') : {}),
				ravL: text(BX, 285, `Ravi: ${revealed ? '7.5' : '?'} feet of 20 cm`, {
					size: 18,
					anchor: 'start',
					tone: revealed ? 'blue' : 'unknown'
				})
			}
		},
		metrics: { number: revealed ? '7.5' : '?', unit: '20 cm foot', si: '?' }
	};
}

function anyFoot(cm: number) {
	const n = footCount(cm);
	return {
		scene: {
			entities: {
				...ashaRow,
				...bench(140),
				benchL: benchLabel(140),
				...feet('r', 222, cm, 'blue'),
				ravL: text(BX, 285, `Your foot, ${cm} cm: ${n} feet`, {
					size: 18,
					anchor: 'start',
					tone: 'blue'
				}),
				work: panel(220, 315, 360, [`${n} × ${cm} cm = 150 cm = 1.5 m`], {
					title: 'number × unit',
					size: 18
				})
			}
		},
		metrics: { number: n, unit: `${cm} cm foot`, si: '1.5 m' }
	};
}

// ── Step 7: one bench, four units ──────────────────────────────────────────
type UnitKey = 'm' | 'cm' | 'mm' | 'km';
const UNITS: Record<
	UnitKey,
	{ to: number; major: number; minor: number; value: string; line?: number }
> = {
	m: { to: 1.5, major: 0.5, minor: 5, value: '1.5' },
	cm: { to: 150, major: 10, minor: 10, value: '150', line: 1 },
	mm: { to: 1500, major: 500, minor: 10, value: '1500', line: 2 },
	km: { to: 1, major: 0.1, minor: 10, value: '0.0015', line: 0 }
};

function sizes(key: UnitKey) {
	const u = UNITS[key];
	const km = key === 'km';
	return {
		scene: {
			entities: {
				...bench(100, km ? 0.9 : BENCH_CM * PER_CM),
				benchL: text(BX, 80, 'bench', { size: 15, anchor: 'start', tone: 'muted' }),
				...(km
					? {
							tiny: text(BX + 8, 110, '← the bench', { size: 15, anchor: 'start', tone: 'accent' })
						}
					: {}),
				rule: ruler(BX, 185, 600, 0, u.to, { major: u.major, minor: u.minor }),
				ruleU: text(BX + 612, 208, key, { size: 16, anchor: 'start', tone: 'muted' }),
				big: text(230, 310, key === 'm' ? '1.5 m' : `1.5 m = ${u.value} ${key}`, {
					size: 28,
					tone: 'result'
				}),
				pre: panel(480, 260, 280, ['1 km = 1000 m', '1 m = 100 cm', '1 m = 1000 mm'], {
					title: 'Prefixes',
					size: 18,
					...(u.line === undefined ? {} : { highlight: u.line })
				})
			}
		},
		metrics: { number: u.value, unit: key, si: '1.5 m' }
	};
}

// ── Step 8: writing units ──────────────────────────────────────────────────
const WRITING: [wrong: string, right: string][] = [
	['5 Kg', '5 kg'],
	['10 secs', '10 s'],
	['3 mtrs', '3 m'],
	['2.5kg', '2.5 kg']
];

function writing(): Entities {
	const out: Entities = {
		hWrong: text(250, 80, 'Wrong', { size: 20, tone: 'error' }),
		hRight: text(550, 80, 'Right', { size: 20, tone: 'result' })
	};
	WRITING.forEach(([wrong, right], i) => {
		const y = 130 + i * 72;
		out[`w${i}`] = card(250, y, wrong, { w: 180, h: 54, size: 20, tone: 'error' });
		out[`wa${i}`] = segment(350, y, 450, y, { arrow: 'end', width: 2 });
		out[`g${i}`] = card(550, y, right, { w: 180, h: 54, size: 20, tone: 'result' });
	});
	return out;
}

const SI_ROWS = [
	['Quantity', 'Unit', 'Symbol'],
	['length', 'metre', 'm'],
	['mass', 'kilogram', 'kg'],
	['time', 'second', 's'],
	['temperature', 'kelvin', 'K'],
	['electric current', 'ampere', 'A'],
	['amount of substance', 'mole', 'mol'],
	['brightness of light', 'candela', 'cd']
];

const lesson: LessonInput = {
	id: 'si-units',
	title: 'Units: why the whole world uses the metre',
	summary:
		'A plane ran out of fuel because 22,300 meant pounds, not kilograms. See why every measurement needs a unit, and why the world agreed on one set.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-is-physics'],
	metrics: [
		{ key: 'number', label: 'Number' },
		{ key: 'unit', label: 'Unit' },
		{ key: 'si', label: 'In SI units' }
	],
	goals: [
		{ text: 'Explain why a measurement needs a number and a unit', step: 2 },
		{ text: 'See that a smaller unit gives a bigger number', step: 3 },
		{ text: 'Name the SI units for length, mass and time', step: 5 },
		{ text: 'Build units like m² and m/s, and use the prefixes kilo, centi and milli', step: 7 }
	],
	steps: [
		{
			short: 'Same number',
			chapter: 'problem',
			title: `Was ${NEEDED_S} enough fuel?`,
			body: [
				`In 1983 a passenger plane in Canada was about to take off. Its fuel gauges were broken, so the crew worked out the fuel by hand. They needed <b>${NEEDED_S} kg</b> of fuel in the tanks.`,
				`A mix-up in the sums meant the tanks were filled to ${NEEDED_S} <b>pounds</b> (lb), an older unit, instead of ${NEEDED_S} kg. Same number, different unit. Was it the same amount of fuel?`
			],
			callout: {
				kind: 'concept',
				text: 'Kilograms (kg) and pounds (lb) both measure mass: how much stuff there is.'
			},
			changes: ['+ two fuel tanks', '+ the question'],
			metrics: { number: NEEDED_S, unit: 'lb', si: '?' },
			scene: {
				entities: {
					...tanks(false),
					tQ: text(370, 240, '?', { size: 56, tone: 'unknown' }),
					q1: text(610, 150, 'Same number.', { size: 24 }),
					q2: text(610, 185, 'Same amount of fuel?', { size: 24 })
				}
			}
		},
		{
			short: 'Two feet, one bench',
			chapter: 'predict',
			title: 'Measure a bench with your feet',
			body: [
				'Asha measures a bench by walking heel to toe beside it. It is <b>6 of her feet</b> long. Her foot is 25 cm long (cm means centimetre).',
				'Ravi’s foot is smaller: 20 cm. He measures the same bench with his feet. What number will he get?'
			],
			revealBody: [
				'Ravi gets <b>7.5 feet</b>. His foot is smaller, so more of them fit along the bench.',
				'Neither of them is wrong. The bench did not change; only the unit did. A number on its own means nothing until you say <b>what you counted</b>.'
			],
			changes: [
				'− tanks and plane',
				'+ bench measured with Asha’s feet',
				'~ (after you answer) Ravi’s feet appear'
			],
			metrics: twoFeet(false).metrics,
			predict: {
				question: 'Ravi’s foot is smaller than Asha’s. Along the same bench, Ravi will count…',
				choices: [
					{
						text: 'fewer than 6 feet, because his foot is smaller',
						hint: 'A smaller foot covers less of the bench each time, so he needs more steps, not fewer.'
					},
					{
						text: 'exactly 6 feet, because it is the same bench',
						hint: 'The bench is the same, but his unit is smaller. Do more or fewer small feet fit along it?'
					},
					{ text: 'more than 6 feet', correct: true }
				]
			},
			scene: twoFeet(false).scene,
			live: ({ revealed }) => twoFeet(revealed === true)
		},
		{
			short: 'Any size of foot',
			chapter: 'explore',
			title: 'Smaller unit, bigger number',
			body: [
				'Now try any size of foot. Drag the slider and watch how many feet fit along the bench.',
				'A small foot gives a big number. A big foot gives a small number. But <b>number × unit</b> is always the same: 6 × 25 cm = 7.5 × 20 cm = 150 cm, which is 1.5 m.'
			],
			callout: {
				kind: 'insight',
				text: 'Every measurement is a number and a unit together. Change the unit and the number has to change too.'
			},
			changes: ['~ Ravi’s row → a foot of any size', '+ number × unit working', '+ foot slider'],
			metrics: anyFoot(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'foot',
						label: 'Foot length (cm)',
						min: 10,
						max: 50,
						value: 20,
						snaps: [10, 15, 20, 25, 30, 50]
					}
				]
			},
			scene: anyFoot(20).scene,
			live: (v) => anyFoot(Number(v.foot))
		},
		{
			short: 'Back to the plane',
			chapter: 'derive',
			title: `${NEEDED_S} lb is not ${NEEDED_S} kg`,
			body: [
				`One pound is less than half a kilogram: 1 lb = 0.454 kg. So ${NEEDED_S} lb is ${NEEDED_S} × 0.454 kg. The “lb” on the top and bottom cancel, like a number divided by itself, and you get about <b>${hundreds(loadedKg)} kg</b>.`,
				'The tanks held less than half the fuel the crew needed. The engines stopped about 12,500 m up. The pilots glided to an old airfield at Gimli, and all 69 people on board survived.'
			],
			callout: {
				kind: 'tip',
				text: 'Write the unit at every step of a calculation. Then a pound can’t quietly turn into a kilogram.'
			},
			changes: [
				'− bench',
				'+ tanks again',
				'~ “?” → the loaded tank is 45 % full',
				'+ unit-changing working'
			],
			metrics: { number: NEEDED_S, unit: 'lb', si: `${hundreds(loadedKg)} kg` },
			scene: {
				entities: {
					...tanks(true),
					work: panel(
						460,
						100,
						300,
						[
							'1 lb = 0.454 kg',
							'$22\\,300\\ \\text{lb} \\times \\frac{0.454\\ \\text{kg}}{1\\ \\text{lb}}$',
							`≈ ${hundreds(loadedKg)} kg`
						],
						{ title: 'Change the unit', highlight: 2 }
					)
				}
			}
		},
		{
			short: 'One set of units',
			chapter: 'insight',
			title: 'SI: the units the whole world agreed on',
			body: [
				'Canada was changing from pounds to kilograms then, so two units were in use at once. To stop mix-ups like this, countries agreed in 1960 on one set of units for science: <b>SI</b>, from the French for International System of Units.',
				'SI has <b>seven base units</b>. In this module you use three: the <b>metre</b> (m) for length, the <b>kilogram</b> (kg) for mass and the <b>second</b> (s) for time.'
			],
			callout: {
				kind: 'concept',
				text: 'The base units are now fixed by nature, not by a metal bar. A metre is the distance light travels in 1/299,792,458 of a second, so anyone, anywhere, can make an exact metre.'
			},
			changes: [
				'− tanks and plane',
				'+ table of the seven SI base units',
				'+ how the metre was fixed'
			],
			metrics: { number: '1.5', unit: 'm', si: '1.5 m' },
			scene: {
				entities: {
					si: table(40, 70, SI_ROWS, { colW: [250, 130, 90], rowH: 40, size: 16 }),
					metre: panel(
						530,
						130,
						240,
						['1799 · a metal bar in Paris', '1960 · SI agreed', '1983 · fixed by light'],
						{ title: 'The metre', size: 15 }
					)
				}
			}
		},
		{
			short: 'Building new units',
			chapter: 'derive',
			title: 'Units multiply and divide like numbers',
			body: [
				'Other units are built from the base units. A floor 3 m long and 2 m wide holds 6 squares, each 1 m by 1 m. Its area is $3\\ \\text{m} \\times 2\\ \\text{m} = 6\\ \\text{m}^2$: the metres multiply too, giving square metres.',
				'A runner covers 100 m in 20 s. Her speed is $100\\ \\text{m} \\div 20\\ \\text{s} = 5\\ \\text{m/s}$, said “5 metres per second”. The unit tells you what the number means: 5 metres in each second.'
			],
			changes: ['− table', '+ a 3 m × 2 m floor', '+ a 100 m run', '+ unit working'],
			metrics: { number: '6', unit: 'm²', si: '6 m²' },
			scene: {
				entities: {
					floor: grid(90, 140, 2, 3, {
						cell: 80,
						shaded: 6,
						topLabel: '3 m',
						leftLabel: '2 m'
					}),
					floorL: text(210, 330, '6 squares of 1 m²', { size: 17 }),
					track: segment(440, 160, 740, 160, { arrow: 'end', width: 3 }),
					runner: counter(460, 128, { style: 'person', r: 20 }),
					trackD: text(600, 135, '100 m', { size: 18 }),
					trackT: text(600, 188, '20 s', { size: 18 }),
					work: panel(
						430,
						230,
						330,
						[
							'$3\\ \\text{m} \\times 2\\ \\text{m} = 6\\ \\text{m}^2$',
							'$100\\ \\text{m} \\div 20\\ \\text{s} = 5\\ \\text{m/s}$'
						],
						{ title: 'Units do sums too' }
					)
				}
			}
		},
		{
			short: 'Bigger and smaller',
			chapter: 'technique',
			title: 'One unit, many sizes',
			body: [
				'A metre is too big for an ant and too small for a road trip. So SI adds a <b>prefix</b>, a word in front: <b>kilo</b> means 1000, <b>centi</b> means one hundredth and <b>milli</b> means one thousandth.',
				'Switch the unit for the bench. It is 1.5 m, or 150 cm, or 1500 mm, or 0.0015 km. A smaller unit gives a bigger number, just like the feet.'
			],
			changes: ['− floor and track', '+ bench and ruler', '+ unit switch'],
			metrics: sizes('m').metrics,
			interact: {
				kind: 'toggle',
				key: 'unit',
				label: 'Unit',
				value: 'm',
				options: [
					{ value: 'm', label: 'm' },
					{ value: 'cm', label: 'cm' },
					{ value: 'mm', label: 'mm' },
					{ value: 'km', label: 'km' }
				]
			},
			scene: sizes('m').scene,
			live: (v) => {
				const k = String(v.unit);
				return sizes(k === 'cm' || k === 'mm' || k === 'km' ? k : 'm');
			}
		},
		{
			short: 'Writing units',
			chapter: 'technique',
			title: 'Write units the SI way',
			body: [
				'Unit symbols are short and exact: <b>kg</b>, not Kg or kgs; <b>s</b>, not sec. A symbol never takes an s for the plural, and it has a space after the number: 2.5 kg, not 2.5kg.'
			],
			callout: {
				kind: 'warn',
				text: 'Capital and small letters change the meaning. m is a metre, but M means mega (a million). And 5 ms means 5 milliseconds, not 5 metres.'
			},
			changes: ['− bench and ruler', '+ wrong and right ways to write units'],
			metrics: { number: '1.5', unit: 'm', si: '1.5 m' },
			scene: { entities: writing() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A measurement is a <b>number and a unit</b>. The number alone means nothing.</li><li>A smaller unit gives a bigger number: number × unit stays the same.</li><li><b>SI</b> is the set of units the world agreed on. Its base units include the metre (m), kilogram (kg) and second (s).</li><li>Other units are built from them: m² for area, m/s for speed.</li><li>kilo = 1000, centi = one hundredth, milli = one thousandth. Write symbols exactly: kg, s, m.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a ruler measures to the nearest millimetre. How do you measure a marble or a wire more finely?'
			},
			changes: ['− cards', '+ recap card'],
			metrics: { number: '1.5', unit: 'm', si: '1.5 m' },
			scene: {
				entities: {
					head: text(400, 70, 'measurement = number × unit', { size: 28, tone: 'result' }),
					rules: panel(
						110,
						120,
						580,
						[
							'Always write the number and the unit',
							'Smaller unit → bigger number',
							'SI: metre (m), kilogram (kg), second (s)',
							'Built units: m² for area, m/s for speed',
							'kilo = 1000, centi = 1/100, milli = 1/1000'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is written the SI way?',
			choices: [
				{ text: '2.5 Kg' },
				{ text: '2.5kg' },
				{ text: '2.5 kg', correct: true },
				{ text: '2.5 kgs' }
			],
			explain:
				'The symbol is a small k and g, with a space after the number and no s for the plural.'
		},
		{
			kind: 'number',
			question: 'A table top is 2 m long and 1.5 m wide. What is its area, in square metres?',
			answer: 3,
			unit: 'm²',
			explain: '$2\\ \\text{m} \\times 1.5\\ \\text{m} = 3\\ \\text{m}^2$: the metres multiply too.'
		},
		{
			kind: 'number',
			question: 'A pencil is 15 cm long. How long is it in millimetres?',
			answer: 150,
			unit: 'mm',
			explain:
				'There are 10 mm in each centimetre, so 15 × 10 = 150 mm. A smaller unit gives a bigger number.'
		}
	]
};

export default lesson;
