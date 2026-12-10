import type { Entity } from '@dfs/engine';
import {
	at,
	circle,
	counter,
	dot,
	grid,
	group,
	jump,
	numberLine,
	text,
	venn,
	type GridRegion
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-number-sense/14-hcf-and-lcm.md
 * The kit has no gear, so a gear is a `circle` with one `dot` per tooth
 * (ids keep the tooth number, so turning slides them round); the marked
 * tooth is red. Turning "click by click" is a slider.
 */

type Entities = Record<string, Entity>;

/**
 * A gear with `teeth` teeth around a circle of radius `r`, turned by
 * `clicks` teeth. `dir` 1 turns clockwise, −1 anticlockwise; tooth 0 (red)
 * starts at angle `start`.
 */
function gear(
	prefix: string,
	cx: number,
	cy: number,
	r: number,
	teeth: number,
	start: number,
	dir: 1 | -1,
	clicks: number,
	o: { dim?: boolean; tooth?: number } = {}
): Entities {
	const tr = o.tooth ?? 6;
	const out: Entities = {
		[`${prefix}body`]: circle(cx, cy, r, { tone: o.dim ? 'muted' : 'ink', filled: true }),
		[`${prefix}hub`]: dot(cx, cy, { r: 6, tone: o.dim ? 'muted' : 'ink' })
	};
	for (let k = 0; k < teeth; k++) {
		const a = start + (dir * (k + clicks) * 2 * Math.PI) / teeth;
		out[`${prefix}t${k}`] = dot(cx + (r + tr) * Math.cos(a), cy + (r + tr) * Math.sin(a), {
			r: tr,
			tone: k === 0 ? 'error' : 'muted'
		});
	}
	return out;
}

/** Two meshed gears (12 and 18 teeth), small one centred at (x, y), marks touching at 0 clicks. */
function gears(x: number, y: number, r: number, clicks = 0, dim = false, tooth = 6): Entities {
	const R = r * 1.5;
	const bx = x + r + tooth * 4 + R;
	return {
		...gear('gs', x, y, r, 12, 0, 1, clicks, { dim, tooth }),
		...gear('gl', bx, y, R, 18, Math.PI, -1, clicks, { dim, tooth })
	};
}

/** The 12 × 18 floor, optionally tiled with 6 × 6 squares. */
function floor(x: number, y: number, cell: number, tiled: boolean, hot = false) {
	const regions: GridRegion[] = [];
	if (tiled)
		for (let r = 0; r < 2; r++)
			for (let c = 0; c < 3; c++)
				regions.push({
					r0: r * 6,
					c0: c * 6,
					r1: r * 6 + 6,
					c1: c * 6 + 6,
					tone: hot && r === 0 && c === 0 ? 'result' : (r + c) % 2 ? 'teal' : 'blue',
					label: '6'
				});
	return grid(x, y, 12, 18, { cell, regions });
}

/** A row of factor chips; shared ones glow. */
function chipRow(prefix: string, values: number[], y: number, shared: number[]): Entities {
	const out: Entities = { [`${prefix}lbl`]: text(60, y, `${prefix.slice(1)}:`, { size: 20 }) };
	values.forEach((v, i) => {
		out[`${prefix}${v}`] = counter(110 + i * 44, y, {
			r: v === 6 ? 19 : 16,
			text: String(v),
			tone: shared.includes(v) ? 'result' : 'given'
		});
	});
	return out;
}

const V12_18 = { left: ['2'], both: ['2', '3'], right: ['3'] };
const LINE = { x: 410, width: 340, min: 0, max: 36 };

/** Landing dots and jumps of `s` up to `upto` on a line at y. */
function landings(prefix: string, s: number, y: number, upto: number): Entities {
	const out: Entities = {};
	for (let k = 1; k * s <= upto; k++) {
		out[`${prefix}j${k}`] = jump(at(LINE, (k - 1) * s), at(LINE, k * s), y, { tone: 'accent' });
		out[`${prefix}d${k}`] = dot(at(LINE, k * s), y, {
			r: 8,
			tone: k * s === 36 ? 'result' : 'given'
		});
	}
	return out;
}

const CARDS = {
	hcf: {
		x: 205,
		head: 'HCF',
		sub: 'cut or share into the biggest equal pieces',
		items: ['floor tiles', 'ribbons cut into equal lengths', 'sweets packed into identical bags'],
		rule: 'HCF ≤ smaller number'
	},
	lcm: {
		x: 595,
		head: 'LCM',
		sub: 'wait for things to line up again',
		items: ['gears', 'two buses leaving a stop', 'two flashing lights'],
		rule: 'LCM ≥ bigger number'
	}
} as const;

const PROBLEMS: Record<string, { name: string; card: 'hcf' | 'lcm'; item: number }> = {
	tiles: { name: 'Tiles', card: 'hcf', item: 0 },
	buses: { name: 'Buses', card: 'lcm', item: 1 },
	ribbons: { name: 'Ribbons', card: 'hcf', item: 1 },
	lights: { name: 'Lights', card: 'lcm', item: 2 }
};

const lesson: LessonInput = {
	id: 'hcf-and-lcm',
	title: 'HCF and LCM: Venn diagrams and gears',
	summary:
		'Put two prime recipes in a Venn diagram: the overlap gives the biggest shared factor, the whole picture gives the first shared multiple.',
	minutes: 9,
	level: 'beginner',
	version: 1,
	requires: ['prime-factorisation'],
	metrics: [
		{ key: 'a', label: 'First' },
		{ key: 'b', label: 'Second' },
		{ key: 'hcf', label: 'HCF' },
		{ key: 'lcm', label: 'LCM' }
	],
	goals: [
		{ text: 'Find the HCF of two numbers from their common factors', step: 2 },
		{
			text: 'Read the HCF from the overlap of a prime-factor Venn diagram, and explain why',
			step: 4
		},
		{ text: 'Read the LCM from the whole Venn diagram, and explain why', step: 6 },
		{ text: 'Know when a problem needs the HCF and when it needs the LCM', step: 9 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Biggest square tile? First time the gears line up?',
			body: [
				'Puzzle 1: a floor is 12 units by 18 units. What is the <b>biggest square tile</b> that covers it exactly, with no cutting?',
				'Puzzle 2: two gears with 12 and 18 teeth turn together. Their red teeth touch now. After how many clicks (teeth passing) do they touch again?'
			],
			changes: ['+ 12 × 18 floor', '+ two gears with marked teeth', '+ two questions'],
			metrics: { a: 12, b: 18, hcf: '?', lcm: '?' },
			scene: {
				entities: {
					floor: floor(40, 150, 16, false),
					floorLbl: text(184, 380, 'biggest square tile = ?', { size: 17, tone: 'unknown' }),
					...gears(520, 250, 50),
					gearLbl: text(600, 380, 'clicks until the marks meet again = ?', {
						size: 17,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Shared factors',
			chapter: 'explore',
			title: 'The tile side must divide both 12 and 18',
			body: [
				'A square tile of side 4 fits along 12, but not along 18. The side must be a factor of 12 <b>and</b> of 18: a <b>common factor</b>. Those are 1, 2, 3 and 6.',
				'The biggest is 6. Six-unit tiles cover the floor in 2 rows of 3. The biggest common factor is called the <b>HCF</b>, the highest common factor (also called GCD or GCF: greatest common divisor or factor).'
			],
			changes: ['+ factor chips of 12 and 18', '~ shared chips glow', '+ 6 × 6 tiles on the floor'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: '?' },
			scene: {
				entities: {
					...chipRow('c12', [1, 2, 3, 4, 6, 12], 50, [1, 2, 3, 6]),
					...chipRow('c18', [1, 2, 3, 6, 9, 18], 100, [1, 2, 3, 6]),
					floor: floor(40, 150, 16, true),
					floorLbl: text(184, 380, 'biggest square tile = 6', { size: 17, tone: 'result' }),
					...gears(520, 250, 50, 0, true)
				}
			}
		},
		{
			short: 'Venn diagram',
			chapter: 'explore',
			title: 'Put both prime recipes in one picture',
			body: [
				'From factor trees: $12 = 2 \\times 2 \\times 3$ and $18 = 2 \\times 3 \\times 3$.',
				'Match up the primes they share. Both have <b>one 2</b> and <b>one 3</b> in common, so those go in the overlap. 12 has an extra 2 left over. 18 has an extra 3 left over.'
			],
			callout: {
				kind: 'tip',
				text: '12 has two 2s but 18 has only one, so only one 2 is shared. The overlap never holds more copies than either number has.'
			},
			changes: ['− factor chips', '+ Venn of prime factors'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: '?' },
			scene: {
				entities: {
					recipes: text(520, 45, '$12 = 2 \\times 2 \\times 3$,   $18 = 2 \\times 3 \\times 3$', {
						size: 22,
						w: 460
					}),
					floor: floor(40, 170, 11, true),
					v: venn(520, 240, ['12', '18'], V12_18)
				}
			}
		},
		{
			short: 'HCF from the overlap',
			chapter: 'derive',
			title: 'Why the overlap multiplies to the HCF',
			body: [
				'A common factor is built only from bricks that <b>both</b> numbers have, so it uses bricks from the overlap. The biggest one uses <b>all</b> of them.',
				'The overlap holds 2 and 3, so the HCF is $2 \\times 3 = 6$. That matches the tiles.'
			],
			changes: ['~ overlap glows and multiplies to 6'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: '?' },
			scene: {
				entities: {
					recipes: text(520, 45, '$12 = 2 \\times 2 \\times 3$,   $18 = 2 \\times 3 \\times 3$', {
						size: 22,
						w: 460
					}),
					floor: floor(40, 170, 11, true, true),
					v: venn(520, 240, ['12', '18'], { ...V12_18, glow: 'both' }),
					prod: text(520, 400, 'HCF $= 2 \\times 3 = 6$', { size: 26, tone: 'result' })
				}
			}
		},
		{
			short: 'The gears',
			chapter: 'explore',
			title: 'The marks meet at a common multiple',
			body: [
				'The small gear’s mark comes back every 12 clicks: 12, 24, 36… The large gear’s mark comes back every 18 clicks: 18, 36…',
				'Both are back together at <b>36</b>, the first <b>common multiple</b>. This is the <b>LCM</b>, the lowest common multiple. The small gear has turned 3 times, the large one twice.'
			],
			changes: ['~ gears turn 36 clicks', '+ two number lines of multiples'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: 36 },
			// The storyboard animates the gears click by click; here a slider turns them.
			interact: {
				kind: 'slider',
				controls: [{ key: 'clicks', label: 'Clicks', min: 0, max: 36, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = Math.round(Number(v.clicks));
				const ts = Math.floor(c / 12);
				const tl = Math.floor(c / 18);
				const turns = (k: number) => `${k} turn${k === 1 ? '' : 's'}`;
				const labels = (vals: number[]) =>
					Object.fromEntries(vals.map((x) => [String(x), String(x)]));
				return {
					scene: {
						entities: {
							...gears(110, 170, 50, c),
							clicks: text(200, 300, `clicks: ${c}`, { size: 24 }),
							small: text(200, 345, `small gear: ${turns(ts)}`, { size: 18, tone: 'muted' }),
							large: text(200, 380, `large gear: ${turns(tl)}`, { size: 18, tone: 'muted' }),
							lblS: text(580, 75, 'small gear’s mark', { size: 16, tone: 'muted' }),
							lineS: numberLine({
								...LINE,
								y: 150,
								labelEvery: 0,
								labels: labels([0, 12, 24, 36])
							}),
							...landings('s', 12, 150, c),
							nowS: dot(at(LINE, c), 150, { r: 6, tone: 'blue' }),
							lblL: text(580, 215, 'large gear’s mark', { size: 16, tone: 'muted' }),
							lineL: numberLine({ ...LINE, y: 320, labelEvery: 0, labels: labels([0, 18, 36]) }),
							...landings('l', 18, 320, c),
							nowL: dot(at(LINE, c), 320, { r: 6, tone: 'blue' })
						}
					},
					metrics: { a: 12, b: 18, hcf: 6, lcm: c >= 36 ? 36 : '?' }
				};
			}
		},
		{
			short: 'LCM from the whole Venn',
			chapter: 'derive',
			title: 'Why the whole picture multiplies to the LCM',
			body: [
				'A common multiple must contain all the bricks of 12 <b>and</b> all the bricks of 18. The shared bricks can do both jobs, so you need them only once.',
				'So the smallest common multiple uses everything in the diagram, once each: $2 \\times 2 \\times 3 \\times 3 = 36$. It contains 12 ($36 = 12 \\times 3$) and 18 ($36 = 18 \\times 2$).'
			],
			changes: ['~ all Venn regions multiply to 36'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: 36 },
			scene: {
				entities: {
					v: venn(400, 220, ['12', '18'], { ...V12_18, r: 110, sep: 130 }),
					inL1: text(115, 205, 'contains', { size: 18, tone: 'muted' }),
					inL2: text(115, 235, '$2 \\times 2 \\times 3 = 12$ ✓', { size: 18, tone: 'result' }),
					inR1: text(685, 205, 'contains', { size: 18, tone: 'muted' }),
					inR2: text(685, 235, '$2 \\times 3 \\times 3 = 18$ ✓', { size: 18, tone: 'result' }),
					prod: text(
						400,
						385,
						'$2$ (only 12) $\\times$ $2 \\times 3$ (shared) $\\times$ $3$ (only 18) $= 36$',
						{ size: 20, tone: 'result', w: 700 }
					)
				}
			}
		},
		{
			short: 'Try 8 and 12',
			chapter: 'predict',
			title: 'What is the LCM of 8 and 12?',
			body: [
				'$8 = 2 \\times 2 \\times 2$ and $12 = 2 \\times 2 \\times 3$. They share two 2s. 8 has one more 2; 12 has a 3.'
			],
			revealBody: [
				'HCF: the overlap, $2 \\times 2 = 4$. LCM: everything, $2 \\times 2 \\times 2 \\times 3 = 24$. Check: 24 is $8 \\times 3$ and $12 \\times 2$.'
			],
			changes: ['~ Venn for 8 and 12'],
			metrics: { a: 8, b: 12, hcf: '?', lcm: '?' },
			predict: {
				question: 'What is the LCM of 8 and 12?',
				choices: [
					{ text: '96', hint: 'That is 8 × 12, which counts the shared 2 × 2 twice.' },
					{ text: '48', hint: '48 is a common multiple, but is there a smaller one? Try 24.' },
					{ text: '24', correct: true }
				]
			},
			scene: { entities: {} },
			live: ({ revealed }) => ({
				scene: {
					entities: {
						recipes: text(400, 45, '$8 = 2 \\times 2 \\times 2$,   $12 = 2 \\times 2 \\times 3$', {
							size: 22,
							w: 460
						}),
						v: venn(400, 220, ['8', '12'], {
							left: ['2'],
							both: ['2', '2'],
							right: ['3'],
							r: 110,
							sep: 130,
							glow: revealed ? 'both' : undefined
						}),
						...(revealed
							? {
									hcfEq: text(200, 390, 'HCF $= 2 \\times 2 = 4$', { size: 22, tone: 'result' }),
									lcmEq: text(590, 390, 'LCM $= 2 \\times 2 \\times 2 \\times 3 = 24$', {
										size: 22,
										tone: 'result'
									})
								}
							: {})
					}
				},
				metrics: revealed ? { a: 8, b: 12, hcf: 4, lcm: 24 } : { a: 8, b: 12, hcf: '?', lcm: '?' }
			})
		},
		{
			short: 'Not the product',
			chapter: 'insight',
			title: 'Multiplying the two numbers counts the overlap twice',
			body: [
				'It is tempting to say the LCM of 12 and 18 is $12 \\times 18 = 216$. That is a common multiple, but not the lowest. The gears line up at 36, long before 216.',
				'Multiplying uses the left circle and the right circle, so the overlap gets counted <b>twice</b>. That is why $12 \\times 18 = 216 = 36 \\times 6$: LCM × HCF.'
			],
			callout: {
				kind: 'warn',
				text: 'The LCM is the product only when the two numbers share no prime at all (HCF = 1), like 4 and 9 (LCM 36).'
			},
			changes: ['~ back to 12 and 18', '+ product with doubled overlap'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: 36 },
			scene: {
				entities: {
					title: text(400, 38, '$12 \\times 18 = 216$', { size: 30 }),
					v: venn(400, 180, ['12', '18'], {
						left: ['2', '2', '3'],
						both: [],
						right: ['2', '3', '3'],
						r: 85,
						sep: 230
					}),
					twice: text(400, 290, 'the shared $2 \\times 3$ is counted twice', {
						size: 18,
						tone: 'error'
					}),
					split: text(400, 325, '$216 = 36 \\times 6$ = LCM × HCF', { size: 24, tone: 'result' }),
					line: numberLine({
						x: 80,
						y: 385,
						width: 640,
						min: 0,
						max: 216,
						step: 36,
						labelEvery: 0,
						labels: { 0: '0', 36: '36', 216: '216' }
					}),
					...Object.fromEntries(
						[36, 72, 108, 144, 180, 216].map((m) => [
							`meet${m}`,
							dot(80 + (m / 216) * 640, 385, {
								r: 8,
								tone: m === 36 ? 'result' : m === 216 ? 'accent' : 'muted',
								label: m === 36 ? 'first meet' : m === 216 ? 'also meet' : undefined
							})
						])
					)
				}
			}
		},
		{
			short: 'Which one?',
			chapter: 'technique',
			title: 'Splitting up or lining up?',
			body: [
				'Ask what the problem is doing. If it <b>splits things into the biggest equal parts</b>, you want the HCF. It can’t be bigger than the smaller number.',
				'If it waits for <b>repeating things to line up again</b>, you want the LCM. It can’t be smaller than the bigger number.'
			],
			changes: ['− Venn', '+ HCF and LCM situation cards'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: 36 },
			// The storyboard has the learner flip each problem to HCF or LCM; here
			// a toggle picks the problem and lights up the card it belongs to.
			interact: {
				kind: 'toggle',
				key: 'problem',
				label: 'Problem',
				value: 'tiles',
				options: [
					{ value: 'tiles', label: 'Tiles' },
					{ value: 'buses', label: 'Buses' },
					{ value: 'ribbons', label: 'Ribbons' },
					{ value: 'lights', label: 'Lights' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const p = PROBLEMS[String(v.problem)] ?? PROBLEMS.tiles!;
				const out: Entities = {
					pick: text(400, 60, `${p.name} → ${p.card.toUpperCase()} ✓`, {
						size: 26,
						tone: 'result'
					})
				};
				for (const key of ['hcf', 'lcm'] as const) {
					const c = CARDS[key];
					const on = p.card === key;
					out[`${key}Card`] = group(c.x, 255, 350, 290, {
						style: 'box',
						tone: on ? 'result' : 'muted',
						filled: on
					});
					out[`${key}Head`] = text(c.x, 140, c.head, { size: 28 });
					out[`${key}Sub`] = text(c.x, 180, c.sub, { size: 14, bold: false });
					c.items.forEach((it, i) => {
						const hot = on && p.item === i;
						out[`${key}Item${i}`] = text(c.x, 230 + i * 35, it, {
							size: 17,
							bold: hot,
							tone: hot ? 'result' : 'ink'
						});
					});
					out[`${key}Rule`] = text(c.x, 365, c.rule, { size: 18, tone: 'accent' });
				}
				return { scene: { entities: out } };
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>HCF (or GCD/GCF): the biggest number that divides both.</li><li>LCM: the smallest number that both divide into.</li><li>Put the prime factors in a Venn diagram. HCF = multiply the overlap. LCM = multiply everything, once each.</li><li>HCF × LCM = the two numbers multiplied.</li><li>Splitting into equal parts → HCF. Lining up again → LCM.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: rounding and estimating, for when an exact answer is more than you need.'
			},
			changes: ['~ summary view'],
			metrics: { a: 12, b: 18, hcf: 6, lcm: 36 },
			scene: {
				entities: {
					floor: floor(40, 60, 8, true),
					...gears(90, 300, 40, 36, false, 5),
					v: venn(560, 220, ['12', '18'], { ...V12_18, r: 110, sep: 130, glow: 'both' }),
					hcfEq: text(560, 370, 'HCF = overlap = 6', { size: 22, tone: 'result' }),
					lcmEq: text(560, 405, 'LCM = everything = 36', { size: 22, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'What is the HCF of 18 and 24?',
			answer: 6,
			explain:
				'$18 = 2 \\times 3 \\times 3$ and $24 = 2 \\times 2 \\times 2 \\times 3$. They share one 2 and one 3: $2 \\times 3 = 6$.'
		},
		{
			kind: 'choice',
			question:
				'Two buses leave a stop together at 9:00. One comes back every 12 minutes, the other every 15 minutes. When are they next there together?',
			choices: [{ text: '9:27' }, { text: '10:00', correct: true }, { text: '9:03' }],
			explain: 'You need the LCM of 12 and 15, which is 60 minutes, so 10:00.'
		}
	]
};

export default lesson;
