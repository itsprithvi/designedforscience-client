import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/04-alloys.md
 * Metal ions are circles with a "+" label; the rings are thick polygons
 * (circle has no stroke width). Ion ids g{row}{col} stay the same in steps
 * 2–3, so the copper swap and the push slide rather than pop.
 *
 * Numbers (python3): carat ÷ 24: 24 → 100 %, 22 → 91.67 % (916),
 * 18 → 75.0 % (750), 14 → 58.33 % (585). 10 g chain: 10.00, 9.17, 7.50,
 * 5.83 g of gold.
 */

type Entities = Record<string, Entity>;

// ── Step 1: rings ───────────────────────────────────────────────────────────
function ring(cx: number, cy: number, rx: number, ry: number, tilt = 0): number[] {
	const pts: number[] = [];
	for (let k = 0; k < 36; k++) {
		const a = (k / 36) * 2 * Math.PI;
		const x = rx * Math.cos(a);
		const y = ry * Math.sin(a) + tilt * Math.sin(2 * a);
		pts.push(Math.round((cx + x) * 10) / 10, Math.round((cy + y) * 10) / 10);
	}
	return pts;
}

// ── Steps 2, 3 and 8: layers of ions ────────────────────────────────────────
const COPPER: [number, number][] = [
	[0, 2],
	[1, 6],
	[2, 3],
	[3, 7]
];
const isCu = (r: number, c: number) => COPPER.some(([a, b]) => a === r && b === c);
const nearCu = (r: number, c: number) =>
	COPPER.some(([a, b]) => (a === r && Math.abs(b - c) === 1) || (b === c && Math.abs(a - r) === 1));

interface Block {
	ox: number;
	oy: number;
	s: number;
	cols: number;
	alloy: boolean;
	shift: number;
	prefix: string;
	ring?: boolean;
}

function block(b: Block): Entities {
	const out: Entities = {};
	const R = b.s * 0.46;
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < b.cols; c++) {
			const cu = b.alloy && isCu(r, c);
			const dy = b.alloy && !cu && nearCu(r, c) ? ((r + c) % 2 ? 0.11 : -0.11) * b.s : 0;
			const x = b.ox + c * b.s + (r < 2 ? b.shift : 0);
			const y = b.oy + r * b.s + dy;
			const rad = cu ? R * 0.68 : R;
			const tone: Tone = cu ? 'accent' : 'given';
			out[`${b.prefix}${r}${c}`] = circle(x, y, rad, { tone });
			if (b.s >= 40) out[`${b.prefix}${r}${c}p`] = text(x, y + 1, '+', { size: 16, tone });
			if (cu && b.ring)
				out[`${b.prefix}ring${r}`] = circle(x, y, R * 0.95, { tone: 'error', dashed: true });
		}
	return out;
}

function layerScene(alloy: boolean, push: number, revealed = false): Entities {
	const shift = alloy ? (revealed ? 6 : 0) : push * 48;
	return {
		title: text(390, 55, alloy ? 'gold + copper (an alloy)' : 'pure gold', { size: 20 }),
		sea: rect(130, 108, 530, 210, { tone: 'blue', fill: 0.08, width: 1.5 }),
		seaL: text(390, 92, 'sea of electrons', { size: 15, tone: 'blue' }),
		push: segment(55, 164, 122, 164, { arrow: 'end', width: 4, tone: 'accent' }),
		pushL: text(88, 140, 'push', { size: 16, tone: 'accent' }),
		...block({
			ox: 170,
			oy: 140,
			s: 48,
			cols: 9,
			alloy,
			shift,
			prefix: 'g',
			ring: alloy && revealed
		}),
		cap: text(
			390,
			365,
			alloy
				? revealed
					? 'The bumps jam the layers'
					: 'Copper atoms are smaller: the layers are bumpy'
				: 'The layers slide: the metal bends instead of breaking',
			{ size: 18, tone: alloy && revealed ? 'error' : 'ink' }
		)
	};
}

// ── Step 5: carat bar ───────────────────────────────────────────────────────
const HALL: Record<number, string> = { 14: '585', 18: '750', 22: '916', 24: '999' };
const HARD: Record<number, string> = {
	14: 'harder still',
	18: 'harder',
	22: 'good for jewellery',
	24: 'very soft'
};
const pct = (c: number) => (c === 24 ? '100' : ((c / 24) * 100).toFixed(1));

function caratScene(c: number) {
	const gold = (10 * c) / 24;
	const g = gold * 64;
	const entities: Entities = {
		eq: text(400, 80, `${c} carat = ${c} ÷ 24 = ${pct(c)} % gold`, { size: 22 }),
		hall: text(400, 120, `hallmark ${HALL[c] ?? ''}`, { size: 18, tone: 'muted' }),
		barG: rect(80, 220, g, 60, { tone: 'given', fill: 0.85, width: 2 }),
		barO: rect(80 + g, 220, 640 - g, 60, { tone: 'accent', fill: 0.6, width: 2 }),
		goldL: text(80, 200, `gold ${gold.toFixed(2)} g`, { size: 18, anchor: 'start', tone: 'given' }),
		otherL: text(720, 305, `other metals ${(10 - gold).toFixed(2)} g`, {
			size: 18,
			anchor: 'end',
			tone: 'accent'
		}),
		chain: text(400, 160, 'a 10 g gold chain', { size: 17, bold: false }),
		hard: text(400, 370, HARD[c] ?? '', { size: 22, tone: c === 24 ? 'error' : 'result' })
	};
	return {
		scene: { entities },
		metrics: {
			made: c === 24 ? 'pure gold' : 'gold + copper and silver',
			layers: c === 24 ? 'slide easily' : 'jammed',
			gold: `${c} carat = ${pct(c)} %`
		}
	};
}

// ── Step 6: iron and steel ──────────────────────────────────────────────────
function ironGrid(prefix: string, ox: number, carbon: boolean): Entities {
	const out: Entities = {};
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 5; c++)
			out[`${prefix}${r}${c}`] = circle(ox + c * 46, 150 + r * 46, 20, { tone: 'muted' });
	if (carbon)
		[
			[0, 1],
			[1, 3],
			[2, 0],
			[2, 2],
			[0, 3]
		].forEach(([r, c], i) => {
			out[`${prefix}C${i}`] = circle(ox + c! * 46 + 23, 150 + r! * 46 + 23, 7, {
				tone: 'ink',
				filled: true
			});
		});
	return out;
}

const lesson: LessonInput = {
	id: 'alloys',
	title: 'Alloys: why steel beats iron',
	summary:
		'A ring of pure 24 carat gold bends out of shape, so jewellers use 22 carat. Mixing in a little of another metal makes a metal stronger, and the reason is in its layers of atoms.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['metallic-bonding'],
	metrics: [
		{ key: 'made', label: 'Made of' },
		{ key: 'layers', label: 'Layers' },
		{ key: 'gold', label: 'Gold in it' }
	],
	goals: [
		{ text: 'Explain why a pure metal bends: its layers of atoms slide over each other', step: 2 },
		{
			text: 'Explain why an alloy is harder: different-sized atoms stop the layers sliding',
			step: 3
		},
		{ text: 'Turn carats into a percentage and a hallmark number', step: 4 },
		{ text: 'Describe steel and stainless steel, and name common alloys and their uses', step: 7 }
	],
	steps: [
		{
			short: '22 carat',
			chapter: 'problem',
			title: 'Why mix a cheaper metal into gold?',
			body: [
				'Pure gold is beautiful but very soft. A ring of pure 24 carat gold slowly bends and scratches as you wear it.',
				'So jewellers mix in a little copper or silver to make <b>22 carat gold</b>, stamped with the number 916. It has less gold in it, yet it is <b>harder</b>. How can adding a cheaper metal make gold stronger?'
			],
			callout: {
				kind: 'concept',
				text: 'An alloy is a metal mixed with small amounts of other elements, usually other metals.'
			},
			changes: ['+ a bent ring of pure gold', '+ a round ring of 22 carat gold', '+ the question'],
			metrics: { made: '?', layers: '?', gold: '?' },
			scene: {
				entities: {
					bent: polygon(ring(220, 200, 80, 42, 14), { tone: 'given', fill: 0, width: 9 }),
					round: polygon(ring(560, 200, 62, 62), { tone: 'given', fill: 0, width: 9 }),
					hall: rect(640, 120, 56, 30, { fill: 0, width: 2, tone: 'muted' }),
					hallT: text(668, 136, '916', { size: 16 }),
					l1: text(220, 300, '24 carat: pure gold', { size: 18 }),
					l1b: text(220, 326, 'bends out of shape', { size: 16, tone: 'error', bold: false }),
					l2: text(560, 300, '22 carat: gold + a little copper', { size: 18 }),
					l2b: text(560, 326, 'keeps its shape', { size: 16, tone: 'result', bold: false }),
					q: text(400, 400, 'Less gold, yet stronger. Why?', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Push the layers',
			chapter: 'explore',
			title: 'In a pure metal, layers of atoms slide',
			body: [
				'Zoom in on pure gold. Its atoms are all the same size, packed in neat <b>layers</b>, held together by a sea of shared electrons.',
				'Push on the metal. The top layers <b>slide</b> over the ones below, and the electrons keep holding them together. That is why a pure metal bends and can be hammered into shape without breaking.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why metals are malleable (can be hammered flat) and ductile (can be drawn into wire). It also means a pure metal is soft.'
			},
			changes: [
				'− rings',
				'+ layers of identical gold ions in a sea of electrons',
				'+ slider: push'
			],
			metrics: { made: 'pure gold', layers: 'slide easily', gold: '24 carat' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'push', label: 'Push', min: 0, max: 1, step: 0.25, value: 0 }]
			},
			scene: { entities: layerScene(false, 0) },
			live: (v) => ({ scene: { entities: layerScene(false, Number(v.push)) } })
		},
		{
			short: 'Mix in copper',
			chapter: 'predict',
			title: 'What happens when some atoms are a different size?',
			body: [
				'Now mix in some copper. Copper atoms are a little <b>smaller</b> than gold atoms, so the neat layers get bumpy. What happens when you push?'
			],
			revealBody: [
				'The layers <b>can’t slide</b> as easily. The different-sized atoms act like bumps that catch the layer above, so it takes a much bigger push to bend the metal.',
				'That is why 22 carat gold is harder than 24 carat gold, and why almost every metal we use is an alloy.'
			],
			changes: [
				'~ four gold ions become smaller copper ions',
				'~ the layers are bumpy',
				'~ (after you answer) a push barely moves them'
			],
			metrics: { made: 'gold + copper', layers: '?', gold: '22 carat' },
			predict: {
				question: 'You push the gold-copper alloy just as hard. What happens?',
				choices: [
					{
						text: 'The layers slide even more easily',
						hint: 'The small atoms don’t leave useful gaps; they make the layers bumpy, so they catch on each other.'
					},
					{ text: 'The layers can’t slide as easily', correct: true },
					{
						text: 'It stops conducting electricity',
						hint: 'The sea of electrons is still there, so the alloy still conducts.'
					},
					{
						text: 'The atoms join into a new compound with its own formula',
						hint: 'Nothing reacts. Gold and copper are just mixed, and you can mix them in any amount.'
					}
				]
			},
			scene: { entities: layerScene(true, 0) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: layerScene(true, 1, true) },
							metrics: { made: 'gold + copper', layers: 'jammed', gold: '22 carat' }
						}
					: {}
		},
		{
			short: 'Carats',
			chapter: 'derive',
			title: 'A carat is one part in 24',
			body: [
				'Carats count gold in <b>parts out of 24</b>. 22 carat gold is 22 parts gold and 2 parts other metals. To make it a percentage, divide by 24 and multiply by 100: 22 ÷ 24 = 0.9167 = <b>91.7 %</b>.',
				'The hallmark stamped on Indian jewellery gives the same thing in parts per thousand: 916 means 916 parts of gold in every 1000. The purest gold sold, marked 999, is 99.9 % gold.'
			],
			callout: {
				kind: 'tip',
				text: 'Any number of carats works the same way: 18 carat is 18 ÷ 24 = 0.75, so 75 % gold, hallmark 750.'
			},
			changes: ['− the block of atoms', '+ table of carats, percentages and hallmarks'],
			metrics: { made: 'gold + copper and silver', layers: 'jammed', gold: '22 carat = 91.7 %' },
			scene: {
				entities: {
					tab: table(
						100,
						60,
						[
							['carat', 'fraction of gold', 'percentage', 'hallmark'],
							['24', '24 ÷ 24', '100 %', '999'],
							['22', '22 ÷ 24', '91.7 %', '916'],
							['18', '18 ÷ 24', '75.0 %', '750'],
							['14', '14 ÷ 24', '58.3 %', '585']
						],
						{ colW: [110, 210, 150, 130], rowH: 46, size: 18, highlightRow: 2 }
					),
					work: text(400, 330, '22 ÷ 24 = 0.9167 → 91.7 % → 916 parts in 1000', {
						size: 19,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Pick a carat',
			chapter: 'explore',
			title: 'How much gold is in a 10 g chain?',
			body: [
				'Slide through the carats for a 10 g gold chain. The gold part of the bar shrinks as the carat number falls, and the metal gets <b>harder</b> as more copper and silver go in.',
				'At 22 carat, 9.17 g of the 10 g is gold. At 18 carat it is 7.50 g, which is why 18 carat jewellery costs less and is tougher, though not as yellow.'
			],
			callout: {
				kind: 'insight',
				text: 'The alloy can be any mix you like. That is the sign of a mixture, not a compound.'
			},
			changes: ['− table', '+ bar for a 10 g chain: gold and other metals', '+ slider: carat'],
			metrics: caratScene(22).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'carat',
						label: 'Carat',
						min: 14,
						max: 24,
						step: 1,
						value: 22,
						snaps: [14, 18, 22, 24]
					}
				]
			},
			scene: caratScene(22).scene,
			live: (v) => {
				const c = Number(v.carat);
				return caratScene([14, 18, 22, 24].includes(c) ? c : 22);
			}
		},
		{
			short: 'Iron into steel',
			chapter: 'insight',
			title: 'A pinch of carbon turns iron into steel',
			body: [
				'Pure iron is quite soft. Add a tiny amount of <b>carbon</b>, about 0.25 %, and you get mild steel. The small carbon atoms sit in the gaps between the iron atoms and pin the layers in place, so steel is much <b>stronger</b>.',
				'Add chromium and nickel and you get <b>stainless steel</b>. The chromium forms a thin, tight oxide skin, so it hardly rusts: perfect for pressure cookers, sinks and spoons.'
			],
			callout: {
				kind: 'insight',
				text: 'Carbon isn’t a metal, but a pinch of it makes the biggest difference of all. That is why steel, not iron, holds up bridges and buildings.'
			},
			changes: ['− bar', '+ pure iron and steel side by side', '+ carbon atoms in the gaps'],
			metrics: { made: 'iron + 0.25 % carbon', layers: 'pinned', gold: '?' },
			scene: {
				entities: {
					t1: text(212, 105, 'pure iron', { size: 20 }),
					t2: text(592, 105, 'steel', { size: 20 }),
					...ironGrid('a', 120, false),
					...ironGrid('b', 500, true),
					c1: text(212, 335, 'soft, bends easily', { size: 17, tone: 'error', bold: false }),
					c2: text(592, 335, 'strong and hard', { size: 17, tone: 'result', bold: false }),
					cL: text(592, 365, '• carbon atoms in the gaps', { size: 15, tone: 'muted' }),
					note: text(
						400,
						410,
						'mild steel: about 0.25 % carbon · stainless steel: iron + chromium + nickel',
						{ size: 15 }
					)
				}
			}
		},
		{
			short: 'Alloys everywhere',
			chapter: 'insight',
			title: 'Alloys you use every day',
			body: [
				'Almost every metal object around you is an alloy. Brass taps and diyas are copper with zinc. Bronze statues and bells are copper with tin. Solder, which joins wires in electronics, melts at a low temperature.',
				'Each alloy is mixed to get the right properties: harder, tougher, more resistant to rust, or easier to melt.'
			],
			callout: {
				kind: 'warn',
				text: 'An alloy is a mixture, not a compound. Its metals are not chemically joined, it has no fixed formula, and you can change the amounts: brass can be 60 % or 70 % copper.'
			},
			changes: ['− the atoms', '+ table of six alloys'],
			metrics: { made: 'metal + other elements', layers: 'jammed', gold: '?' },
			scene: {
				entities: {
					tab: table(
						50,
						50,
						[
							['alloy', 'made of', 'used for'],
							['steel', 'iron + a little carbon', 'bridges, cars, rods'],
							['stainless steel', 'iron, chromium, nickel', 'cookers, sinks, spoons'],
							['brass', 'copper + zinc', 'taps, diyas, keys'],
							['bronze', 'copper + tin', 'statues, bells, medals'],
							['solder', 'tin + other metals', 'joining wires'],
							['22 carat gold', 'gold + copper, silver', 'jewellery']
						],
						{ colW: [170, 270, 260], rowH: 44, size: 16 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In a pure metal, the atoms are all the same size, so the <b>layers slide</b>: pure metals are soft.</li><li>In an <b>alloy</b>, atoms of a different size make the layers bumpy, so they can’t slide as easily: alloys are harder.</li><li>An alloy is a mixture, not a compound: its make-up can vary.</li><li>Carats are parts of gold out of 24: 22 carat = 91.7 % gold, hallmark 916.</li><li>Steel is iron with a little carbon; stainless steel adds chromium and nickel and hardly rusts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: carbon itself. Why can this one element build millions of compounds, including every living thing?'
			},
			changes: ['− table', '+ pure metal and alloy side by side'],
			metrics: {
				made: 'metals mixed',
				layers: 'slide (pure) or jam (alloy)',
				gold: '22 carat = 91.7 %'
			},
			scene: {
				entities: {
					...block({ ox: 105, oy: 140, s: 34, cols: 8, alloy: false, shift: 0, prefix: 'p' }),
					...block({ ox: 475, oy: 140, s: 34, cols: 8, alloy: true, shift: 0, prefix: 'q' }),
					l1: text(224, 100, 'pure: layers slide', { size: 18 }),
					l2: text(594, 100, 'alloy: layers jam', { size: 18 }),
					k: text(400, 330, '22 carat = 22 ÷ 24 = 91.7 % gold', { size: 20, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A 12 g chain is made of 22 carat gold. How many grams of it are pure gold?',
			answer: 11,
			unit: 'g',
			explain: '22 carat means 22 parts gold out of 24: $12 \\times 22 \\div 24 = 11$ g.'
		},
		{
			kind: 'choice',
			question: 'Why is mild steel stronger than pure iron?',
			choices: [
				{
					text: 'Carbon atoms sit between the iron atoms and stop the layers sliding',
					correct: true
				},
				{ text: 'Carbon makes the iron atoms bigger' },
				{ text: 'Carbon joins with iron to make a compound that can’t bend' },
				{ text: 'Steel has no sea of electrons' }
			],
			explain:
				'The small carbon atoms pin the layers of iron atoms in place, so it takes a much bigger push to bend steel.'
		}
	]
};

export default lesson;
