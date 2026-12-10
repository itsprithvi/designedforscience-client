import type { Entity } from '@dfs/engine';
import { bar, counter, group, interval, panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/02-fractions-ratios-percentages/15-ratios.md
 * Cups of paint are counters: blue b0…, yellow y0…, so they keep their ids
 * as batches are copied and regrouped. The colour swatch is a big solid
 * counter: green (result) for 2 : 3, blue-green (teal) for a bluer mix.
 * A two-colour bar is two `bar`s side by side (blue parts, then yellow).
 */

type Entities = Record<string, Entity>;

/** One batch ring `k` holding `nb` blue and `ny` yellow cups, centred at (cx, cy). */
function batch(
	k: number,
	cx: number,
	cy: number,
	o: { w?: number; gap?: number; r?: number; nb?: number; ny?: number; label?: string } = {}
): Entities {
	const { w = 210, gap = 36, r = 13, nb = 2, ny = 3, label } = o;
	const n = nb + ny;
	const out: Entities = {
		[`ring${k}`]: group(cx, cy, w, 56, { style: 'ring', tone: 'muted', label })
	};
	for (let i = 0; i < n; i++) {
		const x = cx + (i - (n - 1) / 2) * gap;
		if (i < nb) out[`b${k * nb + i}`] = counter(x, cy, { r, tone: 'blue' });
		else out[`y${k * ny + i - nb}`] = counter(x, cy, { r, tone: 'given' });
	}
	return out;
}

/** Solid colour swatch. */
const swatch = (x: number, y: number, r: number, bluer = false) =>
	counter(x, y, { r, tone: bluer ? 'teal' : 'result' });

/** A two-colour bar: `nb` blue parts then `ny` yellow parts, `w` wide in all. */
function mixBar(id: string, x: number, y: number, w: number, nb: number, ny: number): Entities {
	const wb = (w * nb) / (nb + ny);
	return {
		[`${id}B`]: bar(x, y, wb, nb, { h: 48, shaded: nb, tone: 'blue' }),
		[`${id}Y`]: bar(x + wb, y, w - wb, ny, { h: 48, shaded: ny, tone: 'given' })
	};
}

/** The wrong idea shown faded on a card with a red cross. */
function wrongCard(x: number, y: number, w: number, label: string): Entities {
	return {
		wrongCard: group(x, y, w, 60, { style: 'box', tone: 'muted', dashed: true }),
		wrongText: text(x, y, label, { size: 22, tone: 'muted' }),
		wrongCross: segment(x - w / 2 + 20, y + 22, x + w / 2 - 20, y - 22, {
			tone: 'error',
			width: 3
		})
	};
}

/** Step 5's two pots, before and after the reveal. */
function potsScene(revealed: boolean): Entities {
	const pot = (id: string, x: number, label: string, bluer: boolean): Entities => ({
		[id]: group(x, 130, 110, 120, {
			style: 'jar',
			tone: revealed ? (bluer ? 'teal' : 'result') : 'muted',
			filled: revealed,
			label,
			labelPos: 'bottom'
		}),
		...(revealed ? {} : { [`${id}Q`]: text(x, 140, '?', { size: 30, tone: 'unknown' }) })
	});
	return {
		...pot('potL', 230, '6 blue + 9 yellow', false),
		...pot('potR', 570, '6 blue + 7 yellow (Ravi)', true),
		l23: text(110, 294, '2 : 3', { size: 22, anchor: 'end' }),
		...mixBar('m23', 150, 270, 500, 2, 3),
		l67: text(110, 374, '6 : 7', { size: 22, anchor: 'end' }),
		...mixBar('m67', 150, 350, 500, 6, 7),
		...(revealed
			? { note: text(720, 374, 'nearly half blue', { size: 16, tone: 'teal', w: 120 }) }
			: {})
	};
}

const SHARE = { inr: '₹', usd: '\\$' } as const;

const lesson: LessonInput = {
	id: 'ratios',
	title: 'Ratios: mixing paint',
	summary:
		'Keep a colour exactly the same while making more of it, and learn to share money fairly in a ratio.',
	minutes: 10,
	level: 'beginner',
	version: 1,
	requires: ['equivalent-fractions'],
	metrics: [
		{ key: 'blue', label: 'Blue' },
		{ key: 'yellow', label: 'Yellow' },
		{ key: 'total', label: 'Total' },
		{ key: 'ratio', label: 'Ratio' }
	],
	goals: [
		{ text: 'A ratio compares amounts: “for every 2 blue, 3 yellow”', step: 2 },
		{ text: 'Equivalent ratios: multiply or divide both parts by the same number', step: 4 },
		{ text: 'A ratio’s parts are not fractions of the whole until you add the parts', step: 7 },
		{ text: 'Share an amount in a given ratio', step: 8 }
	],
	steps: [
		{
			short: 'The question',
			chapter: 'problem',
			title: 'Same green, more paint',
			body: [
				'A painter mixes 2 cups of blue with 3 cups of yellow to get a lovely green. She needs a lot more of exactly the same green.',
				'She has 6 cups of blue. How many cups of yellow should she add?'
			],
			changes: ['+ recipe card', '+ 6 blue cups and ? yellow', '+ question'],
			metrics: { blue: 6, yellow: '?', total: '?', ratio: '?' },
			scene: {
				entities: {
					card: group(150, 150, 250, 100, { style: 'box', tone: 'muted' }),
					card1: text(150, 132, '2 cups blue + 3 cups yellow', { size: 17 }),
					card2: text(150, 168, '= green', { size: 20, tone: 'result' }),
					pot: group(400, 150, 90, 110, { style: 'jar', tone: 'result', filled: true }),
					...Object.fromEntries(
						Array.from({ length: 6 }, (_, i) => [
							`b${i}`,
							counter(520 + i * 40, 120, { r: 14, tone: 'blue' })
						])
					),
					...Object.fromEntries(
						Array.from({ length: 4 }, (_, i) => [
							`y${i}`,
							counter(560 + i * 40, 190, { r: 14, tone: 'given', text: '?', opacity: 0.5 })
						])
					),
					q: text(400, 330, '6 blue : ? yellow', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'What a ratio says',
			chapter: 'explore',
			title: 'For every 2 blue, 3 yellow',
			body: [
				'The recipe compares two amounts: <b>for every 2 cups of blue, there are 3 cups of yellow</b>. We write this as the <b>ratio</b> 2 : 3 and say “2 to 3”.',
				'Order matters. “blue : yellow = 2 : 3” is not the same paint as 3 : 2. Always say which amount comes first.'
			],
			changes: ['+ one batch in a ring', '+ ratio label', '+ swatch'],
			metrics: { blue: 2, yellow: 3, total: 5, ratio: '2 : 3' },
			interact: {
				kind: 'toggle',
				key: 'order',
				label: 'blue : yellow',
				value: '2:3',
				options: [
					{ value: '2:3', label: '2 : 3' },
					{ value: '3:2', label: '3 : 2' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const swap = String(v.order) === '3:2';
				const nb = swap ? 3 : 2;
				const ny = swap ? 2 : 3;
				return {
					scene: {
						entities: {
							...batch(0, 300, 200, { w: 240, gap: 42, r: 15, nb, ny, label: '1 batch' }),
							rl: text(300, 310, `blue : yellow = ${nb} : ${ny}`, { size: 26 }),
							sw: swatch(600, 200, 60, swap),
							swl: text(600, 295, swap ? 'blue-green (bluer)' : 'the green', { size: 18 })
						}
					},
					metrics: { blue: nb, yellow: ny, total: 5, ratio: `${nb} : ${ny}` }
				};
			}
		},
		{
			short: 'More batches',
			chapter: 'explore',
			title: 'Double it, triple it',
			body: [
				'To make more of the same green, make <b>more whole batches</b>. Two batches use 4 blue and 6 yellow. Three batches use 6 blue and 9 yellow.',
				'The painter has 6 cups of blue, which is 3 batches. So she needs <b>9 cups of yellow</b>.'
			],
			changes: ['~ 1 ring → 3 identical rings', '+ table'],
			metrics: { blue: 6, yellow: 9, total: 15, ratio: '2 : 3' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'batches', label: 'Batches', min: 1, max: 5, value: 3 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const n = Math.min(5, Math.max(1, Math.round(Number(v.batches))));
				const spots = [
					[140, 90],
					[380, 90],
					[620, 90],
					[140, 180],
					[380, 180]
				] as const;
				const cols = Array.from({ length: n }, (_, i) => i + 1);
				return {
					scene: {
						entities: {
							...(Object.assign(
								{},
								...spots.slice(0, n).map(([x, y], k) => batch(k, x, y, { gap: 34 }))
							) as Entities),
							t: table(
								50,
								260,
								[
									['batches', ...cols.map(String)],
									['blue', ...cols.map((c) => String(2 * c))],
									['yellow', ...cols.map((c) => String(3 * c))]
								],
								{ colW: [100, ...cols.map(() => 56)], rowH: 40 }
							),
							sw: swatch(660, 320, 55),
							swl: text(660, 400, 'same green', { size: 18 })
						}
					},
					metrics: { blue: 2 * n, yellow: 3 * n, total: 5 * n, ratio: '2 : 3' }
				};
			}
		},
		{
			short: 'Why it works',
			chapter: 'derive',
			title: 'Equivalent ratios',
			body: [
				'Every batch has the same mix, so putting batches together can’t change the colour. Three batches multiply <b>both</b> amounts by 3: 2 : 3 becomes 6 : 9.',
				'Ratios that describe the same mix are called <b>equivalent ratios</b>. Like equivalent fractions, you get them by multiplying (or dividing) both numbers by the same number.'
			],
			callout: {
				kind: 'concept',
				text: '$a : b = (a \\times n) : (b \\times n)$. Same mix, more of it.'
			},
			changes: ['+ panel and × 3 arrows'],
			metrics: { blue: 6, yellow: 9, total: 15, ratio: '2 : 3' },
			scene: {
				entities: {
					...batch(0, 170, 90, { gap: 36 }),
					...batch(1, 170, 175, { gap: 36 }),
					...batch(2, 170, 260, { gap: 36 }),
					rule: panel(
						290,
						80,
						485,
						['2 : 3', '× 3 → 6 : 9', 'each batch is 2 : 3, so 3 batches are 6 : 9'],
						{ size: 16, highlight: 1 }
					),
					arrowB: text(590, 280, '2 blue → × 3 → 6 blue', { size: 20, tone: 'blue' }),
					arrowY: text(590, 330, '3 yellow → × 3 → 9 yellow', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'Add instead?',
			chapter: 'predict',
			title: 'Is 6 : 7 the same green?',
			body: [
				'Ravi has a different idea: “Start with 2 : 3 and add 4 cups to each. 6 : 7 should give the same green.”',
				'Will Ravi’s paint be the same colour?'
			],
			callout: {
				kind: 'warn',
				text: 'Adding the same amount to both parts changes a ratio. Multiply or divide both parts instead.'
			},
			changes: ['− panel and rings', '+ two pots', '+ comparison bars'],
			metrics: { blue: 6, yellow: 7, total: 13, ratio: '?' },
			predict: {
				question: 'Is 6 : 7 the same colour as 2 : 3?',
				choices: [
					{ text: 'No, it is bluer', correct: true },
					{
						text: 'Yes',
						hint: 'In 2 : 3, there is a lot more yellow than blue. In 6 : 7, blue and yellow are almost equal.'
					},
					{
						text: 'No, it is more yellow',
						hint: 'Compare: 6 : 9 would be the same green. 6 : 7 has less yellow than that.'
					}
				]
			},
			scene: { entities: potsScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: potsScene(true) },
							metrics: { blue: 6, yellow: 7, total: 13, ratio: '6 : 7' }
						}
					: {}
		},
		{
			short: 'Simplify',
			chapter: 'technique',
			title: 'Write a ratio in its simplest form',
			body: [
				'A tin says it holds 12 cups of blue and 18 of yellow. Is it our green? Divide both by their HCF, 6: 12 : 18 = <b>2 : 3</b>. Yes, it is the same mix.',
				'A ratio is in <b>simplest form</b> when its numbers are whole numbers with no common factor except 1.'
			],
			changes: ['− pots and bars', '+ 12 blue and 18 yellow in 6 rings', '+ panel'],
			metrics: { blue: 12, yellow: 18, total: 30, ratio: '2 : 3' },
			scene: {
				entities: {
					...(Object.assign(
						{},
						...[0, 1, 2, 3, 4, 5].map((k) =>
							batch(k, k % 2 ? 330 : 120, 90 + Math.floor(k / 2) * 80, { w: 190, gap: 32, r: 12 })
						)
					) as Entities),
					rings: text(225, 330, '6 rings of 2 blue + 3 yellow', { size: 18 }),
					calc: panel(
						460,
						90,
						310,
						['12 : 18', 'HCF of 12 and 18 = 6', '12 ÷ 6 : 18 ÷ 6 = 2 : 3'],
						{ highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Part of the whole',
			chapter: 'insight',
			title: 'What fraction of the paint is blue?',
			body: [
				'In the ratio 2 : 3, what fraction of the paint is blue? It is tempting to say $\\frac{2}{3}$. But one batch has $2 + 3 = 5$ cups in total.',
				'So blue is $\\frac{2}{5}$ of the paint and yellow is $\\frac{3}{5}$. The ratio compares <b>part to part</b>; a fraction compares <b>part to whole</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'To turn a ratio into fractions, add the parts first. In 2 : 3, blue is $\\frac{2}{5}$, not $\\frac{2}{3}$.'
			},
			changes: ['− counters', '+ 5-part bar', '+ wrong card'],
			metrics: { blue: 2, yellow: 3, total: 5, ratio: '2 : 3' },
			scene: {
				entities: {
					brace: interval(150, 650, 150, { style: 'brace', label: '5 parts' }),
					...mixBar('mix', 150, 160, 500, 2, 3),
					fb: text(250, 250, 'blue = $\\frac{2}{5}$', { size: 24, tone: 'blue' }),
					fy: text(500, 250, 'yellow = $\\frac{3}{5}$', { size: 24, tone: 'accent' }),
					...wrongCard(400, 355, 240, 'blue = $\\frac{2}{3}$?')
				}
			}
		},
		{
			short: 'Sharing',
			chapter: 'technique',
			title: 'Share ₹500 in the ratio 2 : 3',
			body: [
				'Ravi and Mia share ₹500 in the ratio 2 : 3. Draw a bar of $2 + 3 = 5$ equal parts. Each part is $500 \\div 5 = 100$.',
				'Ravi gets 2 parts: <b>₹200</b>. Mia gets 3 parts: <b>₹300</b>. Check: $200 + 300 = 500$ ✓, and 200 : 300 simplifies to 2 : 3 ✓.'
			],
			changes: ['~ bar → ₹500 shared in 5 parts'],
			// Blue = Ravi's share (blue bar), yellow = Mia's share (yellow bar), in either currency.
			metrics: { blue: 200, yellow: 300, total: 500, ratio: '2 : 3' },
			interact: {
				kind: 'toggle',
				key: 'money',
				label: 'Currency',
				value: 'inr',
				options: [
					{ value: 'inr', label: '₹' },
					{ value: 'usd', label: '\\$' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const c = SHARE[String(v.money) === 'usd' ? 'usd' : 'inr'];
				return {
					scene: {
						entities: {
							total: text(400, 110, `${c}500`, { size: 28 }),
							mixB: bar(150, 160, 200, 2, {
								h: 48,
								shaded: 2,
								tone: 'blue',
								partLabels: [`${c}100`, `${c}100`],
								below: 'Ravi'
							}),
							mixY: bar(350, 160, 300, 3, {
								h: 48,
								shaded: 3,
								tone: 'given',
								partLabels: [`${c}100`, `${c}100`, `${c}100`],
								below: 'Mia'
							}),
							ravi: text(250, 300, `Ravi ${c}200`, { size: 26, tone: 'blue' }),
							mia: text(500, 300, `Mia ${c}300`, { size: 26, tone: 'accent' })
						}
					}
				};
			}
		},
		{
			short: 'Same units',
			chapter: 'technique',
			title: 'Compare in the same units',
			body: [
				'A ratio compares amounts of the same kind, so write them in the <b>same units</b> first. Compare 50 cm with 2 m. One metre is 100 cm, so 2 m is 200 cm.',
				'50 : 200 simplifies to <b>1 : 4</b>. The picture agrees: four 50 cm pieces fit along the 2 m stick. Writing “50 : 2” would be wrong.'
			],
			callout: {
				kind: 'tip',
				text: 'Convert to the same unit, then drop the unit and simplify.'
			},
			changes: ['− money bar', '+ two sticks', '~ panel'],
			metrics: { blue: '—', yellow: '—', total: '—', ratio: '1 : 4' },
			scene: {
				entities: {
					short: bar(100, 70, 150, 1, { h: 36, shaded: 1, tone: 'accent', label: '50 cm' }),
					long: bar(100, 155, 600, 4, {
						h: 36,
						shaded: 4,
						tone: 'accent',
						label: '2 m',
						partLabels: ['50 cm', '50 cm', '50 cm', '50 cm']
					}),
					calc: panel(200, 230, 400, ['50 cm : 2 m', '2 m = 200 cm', '50 : 200', '÷ 50 → 1 : 4'], {
						highlight: 3
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A ratio $a : b$ means “for every $a$ of one, $b$ of the other”. Order matters.</li><li>Equivalent ratios: multiply or divide both parts by the same number.</li><li>Adding the same amount to both parts changes the ratio.</li><li>Simplest form: divide by the HCF.</li><li>Part of the whole: add the parts. In 2 : 3, the first is $\\frac{2}{5}$ of the total.</li><li>To share in a ratio: total ÷ number of parts, then give out parts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: proportion and the unitary method: finding the value of one first.'
			},
			metrics: { blue: 6, yellow: 9, total: 15, ratio: '2 : 3' },
			scene: {
				entities: {
					...batch(0, 150, 80, { w: 200, gap: 34 }),
					...batch(1, 400, 80, { w: 200, gap: 34 }),
					...batch(2, 650, 80, { w: 200, gap: 34 }),
					sw: swatch(400, 190, 45),
					...mixBar('mix', 150, 290, 500, 2, 3),
					frac: text(400, 385, 'blue $\\frac{2}{5}$, yellow $\\frac{3}{5}$', { size: 24 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'Share ₹720 between Ravi and Sita in the ratio 5 : 3. How much does Ravi get?',
			answer: 450,
			unit: '₹',
			explain:
				'There are 5 + 3 = 8 parts, each worth $720 \\div 8 = 90$. Ravi gets $5 \\times 90 = 450$.'
		},
		{
			kind: 'choice',
			question: 'What is 24 : 36 in its simplest form?',
			choices: [{ text: '4 : 6' }, { text: '12 : 18' }, { text: '2 : 3', correct: true }],
			explain: 'The HCF of 24 and 36 is 12; dividing both by 12 gives 2 : 3.'
		},
		{
			kind: 'choice',
			question:
				'In a class the ratio of boys to girls is 3 : 4. What fraction of the class are boys?',
			choices: [
				{ text: '$\\frac{3}{4}$' },
				{ text: '$\\frac{3}{7}$', correct: true },
				{ text: '$\\frac{4}{7}$' }
			],
			explain: 'Add the parts for the whole: 3 + 4 = 7. Boys are 3 of every 7 students.'
		}
	]
};

export default lesson;
