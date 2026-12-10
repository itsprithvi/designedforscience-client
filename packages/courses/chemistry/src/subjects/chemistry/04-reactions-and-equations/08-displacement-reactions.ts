import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, counter, panel, polygon, rect, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/08-displacement-reactions.md
 * The nail is two rects (shank and head); its copper coat is a third rect
 * whose fill opacity grows with the time slider. The bucket is a polygon.
 * The swap cards in step 6 keep ids (pA…pD) so they slide to new partners.
 *
 * Checked (python3 atom counts): Fe + CuSO4 → FeSO4 + Cu (Fe 1, Cu 1, S 1,
 * O 4); Cu + 2AgNO3 → Cu(NO3)2 + 2Ag (Cu 1, Ag 2, N 2, O 6); AgNO3 + NaCl
 * → AgCl + NaNO3; Fe + 2AgNO3 → Fe(NO3)2 + 2Ag; practice Zn + CuSO4,
 * Mg + 2AgNO3 → Mg(NO3)2 + 2Ag, BaCl2 + Na2SO4 → BaSO4 + 2NaCl.
 */

type Entities = Record<string, Entity>;

const BLUE = '#3d7fd6';
const GREEN = '#9cc79a';
const PALE_GREEN = '#b8d8b0';

/** Mix two #rrggbb colours: t = 0 gives a, t = 1 gives b. */
function mixHex(a: string, b: string, t: number): string {
	const p = (h: string, i: number) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
	const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t));
	return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/** A nail standing in a beaker; `coat` 0–1 is how much copper covers it. */
function nail(x: number, coat: number, tone: Tone = 'muted'): Entities {
	return {
		nHead: rect(x - 16, 122, 32, 8, { fill: 0.6, width: 2, tone }),
		nShank: rect(x - 6, 130, 12, 215, { fill: 0.5, width: 2, tone }),
		nCoat: rect(x - 6, 200, 12, 145, { fill: 0.85 * coat, width: 0, tone: 'accent' })
	};
}

// ── Step 1: the spray bucket ────────────────────────────────────────────────
function bucket(): Entities {
	return {
		bucket: polygon([250, 150, 550, 150, 510, 360, 290, 360], { fill: 0, width: 3, tone: 'muted' }),
		spray: polygon([258, 190, 542, 190, 510, 352, 290, 352], { fill: 0.5, width: 0, tone: 'blue' }),
		bL: text(400, 378, 'iron bucket of copper sulfate spray', { size: 17 }),
		q: text(400, 408, 'Why do farmers never do this?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: the nail in copper sulfate ──────────────────────────────────────
function soaking(min: number) {
	const t = min / 20;
	return {
		scene: {
			entities: {
				beaker: glass('beaker', 300, 360, {
					w: 200,
					h: 220,
					fill: 0.75,
					liquid: mixHex(BLUE, GREEN, t),
					liquidAlpha: 0.55,
					label: 'copper sulfate solution'
				}),
				...nail(300, t),
				facts: panel(
					470,
					110,
					300,
					[
						`Time: ${min} minutes`,
						t >= 1 ? 'Nail: red-brown coat' : t > 0 ? 'Nail: turning brown' : 'Nail: grey iron',
						t >= 1 ? 'Solution: pale green' : t > 0 ? 'Solution: fading blue' : 'Solution: blue'
					],
					{ title: 'What you see', size: 17, lineH: 38, highlight: 0 }
				)
			}
		},
		metrics: {
			pair: 'Fe vs Cu',
			winner: t >= 1 ? 'iron' : '?',
			result: t > 0 ? 'yes' : '?'
		}
	};
}

// ── Steps 3 and 6: partner-swap cards ───────────────────────────────────────
type Piece = { id: string; label: string; tone?: Tone };
const pieceCard = (p: Piece, x: number, y: number) =>
	card(x, y, p.label, { w: 70, h: 52, size: 18, ...(p.tone ? { tone: p.tone } : {}) });

const SINGLE: Piece[] = [
	{ id: 'pA', label: 'Fe', tone: 'given' },
	{ id: 'pB', label: 'Cu', tone: 'result' },
	{ id: 'pC', label: '$\\ce{SO4}$' }
];
const DOUBLE: Piece[] = [
	{ id: 'pA', label: 'Ag', tone: 'given' },
	{ id: 'pC', label: '$\\ce{NO3}$' },
	{ id: 'pB', label: 'Na', tone: 'result' },
	{ id: 'pD', label: 'Cl' }
];

function swap(kind: 'single' | 'double', after: boolean): Entities {
	const out: Entities = {};
	if (kind === 'single') {
		// Before: Fe + [Cu SO4]; after: [Fe SO4] + Cu.
		const pos: Record<string, [number, number]> = after
			? { pA: [250, 190], pC: [322, 190], pB: [560, 190] }
			: { pA: [240, 190], pB: [478, 190], pC: [550, 190] };
		SINGLE.forEach((p) => (out[p.id] = pieceCard(p, ...pos[p.id]!)));
		out.plus = text(after ? 440 : 360, 190, '+', { size: 30 });
		out.eq = text(400, 300, after ? '$\\ce{Fe + CuSO4 -> FeSO4 + Cu}$' : '$\\ce{Fe + CuSO4}$', {
			size: 26,
			tone: after ? 'result' : 'ink'
		});
		out.pat = text(400, 360, after ? 'single displacement: $\\ce{A + BC -> AC + B}$' : '', {
			size: 20
		});
	} else {
		const pos: Record<string, [number, number]> = after
			? { pA: [210, 190], pD: [282, 190], pB: [490, 190], pC: [562, 190] }
			: { pA: [210, 190], pC: [282, 190], pB: [490, 190], pD: [562, 190] };
		DOUBLE.forEach((p) => (out[p.id] = pieceCard(p, ...pos[p.id]!)));
		out.plus = text(386, 190, '+', { size: 30 });
		out.eq = text(
			400,
			300,
			after ? '$\\ce{AgNO3 + NaCl -> AgCl + NaNO3}$' : '$\\ce{AgNO3 + NaCl}$',
			{ size: 26, tone: after ? 'result' : 'ink' }
		);
		out.pat = text(400, 360, after ? 'double displacement: $\\ce{AB + CD -> AD + CB}$' : '', {
			size: 20
		});
	}
	return out;
}

function swapStep(v: string) {
	const [kind, when] = v.split('-') as ['single' | 'double', string];
	const after = when === 'after';
	return {
		scene: { entities: swap(kind === 'double' ? 'double' : 'single', after) },
		metrics:
			kind === 'double'
				? {
						pair: 'Ag⁺ and Na⁺ swap partners',
						winner: '—',
						result: after ? 'white solid, AgCl' : '?'
					}
				: { pair: 'Fe vs Cu', winner: 'iron', result: after ? 'yes' : '?' }
	};
}

// ── Step 4: copper in iron sulfate ──────────────────────────────────────────
function copperInIron(revealed: boolean): Entities {
	return {
		beaker: glass('beaker', 300, 360, {
			w: 200,
			h: 220,
			fill: 0.75,
			liquid: PALE_GREEN,
			liquidAlpha: 0.55,
			label: 'iron sulfate solution'
		}),
		wire: rect(294, 120, 12, 225, { fill: 0.75, width: 2, tone: 'accent' }),
		wireL: text(300, 100, 'copper wire', { size: 16 }),
		res: text(600, 200, revealed ? 'no change, even after a day' : '?', {
			size: revealed ? 20 : 60,
			tone: revealed ? 'ink' : 'unknown'
		}),
		res2: text(600, 260, revealed ? 'Cu + FeSO₄ → no reaction' : '', { size: 20, tone: 'error' })
	};
}

// ── Step 5: copper in silver nitrate ────────────────────────────────────────
function silverTree(): Entities {
	const out: Entities = {
		beaker: glass('beaker', 200, 370, {
			w: 200,
			h: 230,
			fill: 0.75,
			liquid: BLUE,
			liquidAlpha: 0.3,
			label: 'turns blue: copper ions'
		}),
		wire: rect(194, 120, 12, 235, { fill: 0.75, width: 2, tone: 'accent' }),
		wireL: text(200, 100, 'copper wire', { size: 16 })
	};
	const xs = [178, 222, 172, 228, 182, 218, 176, 224];
	xs.forEach((x, i) => {
		out[`ag${i}`] = counter(x, 220 + i * 17, { r: 8, tone: 'muted' });
	});
	out.agL = text(58, 290, 'silver', { size: 16 });
	out.facts = panel(
		360,
		90,
		410,
		[
			'Copper ion: $\\ce{Cu^2+}$, charge 2+',
			'Silver ion: $\\ce{Ag+}$, charge 1+',
			'1 copper takes the place of 2 silver',
			'$\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$',
			'Check: Cu 1, Ag 2, N 2, O 6'
		],
		{ title: 'Balance the swap', size: 17, lineH: 42, highlight: 3 }
	);
	return out;
}

// ── Step 7: which will react? ───────────────────────────────────────────────
const TESTS: { id: string; label: string; yes: boolean; note: string }[] = [
	{ id: 't_feag', label: 'iron in silver nitrate', yes: true, note: 'Fe > Ag: silver forms' },
	{ id: 't_agcu', label: 'silver in copper sulfate', yes: false, note: 'Ag < Cu: no change' },
	{ id: 't_cuag', label: 'copper in silver nitrate', yes: true, note: 'Cu > Ag: silver forms' },
	{ id: 't_cufe', label: 'copper in iron sulfate', yes: false, note: 'Cu < Fe: no change' }
];
const TX = [220, 580];
const TY = [180, 300];

function contests(picked: string[], revealed: boolean) {
	const out: Entities = {
		ladder: text(400, 70, 'You found: Fe beats Cu, and Cu beats Ag', { size: 20 }),
		ladder2: text(400, 105, 'more reactive  Fe > Cu > Ag  less reactive', {
			size: 18,
			tone: 'accent'
		})
	};
	TESTS.forEach((t, i) => {
		const x = TX[i % 2]!;
		const y = TY[Math.floor(i / 2)]!;
		const tone = revealed
			? t.yes
				? 'result'
				: undefined
			: picked.includes(t.id)
				? 'given'
				: undefined;
		out[t.id] = card(x, y, t.label, { w: 300, h: 60, size: 17, ...(tone ? { tone } : {}) });
		if (revealed)
			out[`n${i}`] = text(x, y + 52, t.note, { size: 15, tone: t.yes ? 'result' : 'muted' });
	});
	return {
		scene: { entities: out },
		metrics: revealed
			? { pair: 'Fe, Cu, Ag', winner: 'Fe > Cu > Ag', result: '2 of 4' }
			: { pair: 'Fe, Cu, Ag', winner: 'Fe > Cu > Ag', result: '?' }
	};
}

const lesson: LessonInput = {
	id: 'displacement-reactions',
	title: 'Displacement: the stronger metal wins',
	summary:
		'Farmers never mix blue copper sulfate spray in an iron bucket. Find out why: a more reactive metal pushes a less reactive one out of its compound and takes its place.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['balancing-equations', 'metals-and-non-metals'],
	metrics: [
		{ key: 'pair', label: 'Metals' },
		{ key: 'winner', label: 'More reactive' },
		{ key: 'result', label: 'Reaction?' }
	],
	goals: [
		{ text: 'Describe what happens to an iron nail in copper sulfate solution', step: 2 },
		{ text: 'Write a displacement as A + BC → AC + B', step: 3 },
		{ text: 'Explain why displacement only goes one way', step: 4 },
		{ text: 'Balance a displacement using the charges of the ions', step: 5 },
		{ text: 'Tell single displacement from double displacement', step: 6 },
		{ text: 'Predict whether a displacement will happen', step: 7 }
	],
	steps: [
		{
			short: 'The blue spray bucket',
			chapter: 'problem',
			title: 'Why not an iron bucket?',
			body: [
				'Grape and potato farmers spray their plants with a blue mixture made from copper sulfate (neela thotha) to stop fungus. The instructions always say: <b>never mix it in an iron bucket</b>.',
				'A bucket is only a container. What could the iron possibly do to a blue solution?'
			],
			callout: {
				kind: 'tip',
				text: 'Copper sulfate is harmful if swallowed and stings the eyes. In a lab, wear goggles and wash your hands afterwards.'
			},
			changes: ['+ iron bucket of blue spray', '+ the question'],
			metrics: { pair: '?', winner: '?', result: '?' },
			scene: { entities: bucket() }
		},
		{
			short: 'Nail in blue',
			chapter: 'explore',
			title: 'Leave an iron nail in copper sulfate',
			body: [
				'Stand a clean iron nail in blue copper sulfate solution. Drag the slider to let time pass.',
				'After 20 minutes the nail has a <b>red-brown coat</b>, and the blue colour has faded to <b>pale green</b>. Both are new substances, so a reaction has happened.'
			],
			callout: {
				kind: 'insight',
				text: 'This is the answer to the bucket: the iron of the bucket reacts with the spray. The bucket is eaten away, and the spray loses its copper.'
			},
			changes: [
				'− the bucket',
				'+ nail in a beaker of copper sulfate',
				'+ panel of what you see',
				'+ slider: time'
			],
			metrics: soaking(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'min', label: 'Minutes', min: 0, max: 20, step: 5, value: 0 }]
			},
			scene: soaking(0).scene,
			live: (v) => soaking(Math.max(0, Math.min(20, Math.round((Number(v.min) || 0) / 5) * 5)))
		},
		{
			short: 'Who took whose place',
			chapter: 'insight',
			title: 'Iron pushes copper out',
			body: [
				'The red-brown coat is <b>copper</b>. The pale green solution is iron sulfate. Iron has taken copper’s place next to the sulfate, and the copper is left on its own.',
				'This is a <b>displacement</b> reaction: a more reactive metal displaces, or pushes out, a less reactive one from its compound. Iron wins, so iron is more reactive than copper.'
			],
			callout: {
				kind: 'concept',
				text: 'Reactive means eager to form compounds. The more reactive metal ends up in the compound; the less reactive one is left as the plain metal.'
			},
			changes: ['− beaker and slider', '+ partner-swap cards', '+ the equation and its pattern'],
			metrics: { pair: 'Fe vs Cu', winner: 'iron', result: 'yes' },
			scene: { entities: swap('single', true) }
		},
		{
			short: 'Swap it back?',
			chapter: 'predict',
			title: 'Copper wire in iron sulfate',
			body: [
				'Now turn it round. Put a clean copper wire into pale green iron sulfate solution and wait. What happens?'
			],
			revealBody: [
				'<b>Nothing.</b> Copper is less reactive than iron, so it can’t push iron out of its compound.',
				'Displacement only goes one way: the stronger metal wins every time, whichever one starts in the solution.'
			],
			callout: {
				kind: 'warn',
				text: 'A metal can displace only a less reactive metal, never a more reactive one. Copper in iron sulfate, or silver in copper sulfate: no reaction.'
			},
			changes: ['− swap cards', '+ copper wire in iron sulfate', '~ (after you answer) no change'],
			metrics: { pair: 'Cu vs Fe', winner: 'iron', result: '?' },
			predict: {
				question: 'A copper wire sits in iron sulfate solution. What happens?',
				choices: [
					{
						text: 'Copper pushes iron out: the wire gets a grey coat',
						hint: 'Iron beat copper in the last experiment. A weaker metal can’t push out a stronger one.'
					},
					{ text: 'Nothing happens', correct: true },
					{
						text: 'The wire slowly dissolves away completely',
						hint: 'Copper would have to form copper sulfate for that, and iron is holding on to the sulfate.'
					},
					{
						text: 'It works, but more slowly than iron in copper sulfate',
						hint: 'It is not a matter of speed. Wait a day or a year: copper never takes iron’s place.'
					}
				]
			},
			scene: { entities: copperInIron(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: copperInIron(true) },
							metrics: { pair: 'Cu vs Fe', winner: 'iron', result: 'no' }
						}
					: {}
		},
		{
			short: 'Balance the swap',
			chapter: 'derive',
			title: 'Why one copper replaces two silvers',
			body: [
				'Copper wire in colourless silver nitrate grows shiny <b>silver crystals</b>, and the solution turns blue. Copper is more reactive than silver.',
				'In the solution, metals are ions. A copper ion is $\\ce{Cu^2+}$; a silver ion is $\\ce{Ag+}$. Charges must stay balanced, so <b>one copper</b> takes the place of <b>two silver</b>: $\\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Silver nitrate stains skin black. This is a lovely demonstration in a dish, with gloves and goggles, but never touch the solution.'
			},
			changes: [
				'− iron sulfate beaker',
				'+ copper wire growing silver',
				'+ panel balancing the swap'
			],
			metrics: { pair: 'Cu vs Ag', winner: 'copper', result: 'yes' },
			scene: { entities: silverTree() }
		},
		{
			short: 'Single or double',
			chapter: 'explore',
			title: 'One swap or two?',
			body: [
				'Switch between the cards. In <b>single displacement</b>, a metal on its own swaps into a compound: $\\ce{A + BC -> AC + B}$.',
				'In <b>double displacement</b>, two compounds swap partners: $\\ce{AB + CD -> AD + CB}$. You met one in state symbols: silver nitrate and salt water swap to make white silver chloride.'
			],
			callout: {
				kind: 'insight',
				text: 'A double displacement between two solutions usually shows itself as a precipitate, a solid that forms in the mixture.'
			},
			changes: ['− wire and panel', '+ swap cards', '+ toggle: single or double, before or after'],
			metrics: swapStep('single-before').metrics,
			interact: {
				kind: 'toggle',
				key: 'swap',
				label: 'Swap',
				value: 'single-before',
				options: [
					{ value: 'single-before', label: 'Single: before' },
					{ value: 'single-after', label: 'Single: after' },
					{ value: 'double-before', label: 'Double: before' },
					{ value: 'double-after', label: 'Double: after' }
				]
			},
			scene: swapStep('single-before').scene,
			live: (v) => swapStep(String(v.swap ?? 'single-before'))
		},
		{
			short: 'Will it react?',
			chapter: 'technique',
			title: 'Predict from what you found',
			body: [
				'You found that iron beats copper, and copper beats silver. So iron must beat silver too. Tap every pair where the metal will <b>displace</b> the one in the solution.'
			],
			revealBody: [
				'Iron and copper are both above silver, so both push silver out. Silver can’t push out copper, and copper can’t push out iron.'
			],
			callout: {
				kind: 'tip',
				text: 'Ask one question: is the solid metal more reactive than the metal in the solution? Yes means a reaction; no means nothing happens.'
			},
			changes: ['− swap cards', '+ the order found so far', '+ four pairs to judge'],
			metrics: contests([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every pair that reacts',
				targets: TESTS.map((t) => t.id),
				mode: 'many',
				answer: ['t_feag', 't_cuag'],
				hints: [
					{ targets: ['t_agcu'], text: 'Silver is below copper. It can’t push copper out.' },
					{ targets: ['t_cufe'], text: 'You tried this one: copper in iron sulfate does nothing.' }
				]
			},
			scene: contests([], false).scene,
			live: (v) => contests(tapped(v.picked), Boolean(v.revealed))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>In <b>displacement</b>, a more reactive metal pushes a less reactive one out of its compound.</li><li>Single displacement: $\\ce{A + BC -> AC + B}$, like $\\ce{Fe + CuSO4 -> FeSO4 + Cu}$.</li><li>It only goes one way: copper does nothing in iron sulfate.</li><li>Balance with the charges: one $\\ce{Cu^2+}$ replaces two $\\ce{Ag+}$.</li><li>Double displacement: two compounds swap partners, often making a precipitate.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what really passes from iron to copper in displacement, and the two words for it, oxidation and reduction.'
			},
			changes: ['− the four pairs', '+ the iron and copper swap', '+ the rule'],
			metrics: { pair: 'Fe, Cu, Ag', winner: 'Fe > Cu > Ag', result: 'stronger metal wins' },
			scene: {
				entities: {
					...swap('single', true),
					rule: text(400, 405, 'The more reactive metal ends up in the compound.', {
						size: 20,
						tone: 'accent'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Metal X pushes copper out of copper sulfate, but does nothing in iron sulfate. What is the order of reactivity?',
			choices: [
				{ text: 'X, then iron, then copper' },
				{ text: 'Iron, then X, then copper', correct: true },
				{ text: 'Copper, then X, then iron' },
				{ text: 'Iron, then copper, then X' }
			],
			explain: 'X beats copper, so it is above copper. It can’t beat iron, so it is below iron.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a double displacement?',
			choices: [
				{ text: '$\\ce{Fe + CuSO4 -> FeSO4 + Cu}$' },
				{ text: '$\\ce{2Mg + O2 -> 2MgO}$' },
				{ text: '$\\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$', correct: true },
				{ text: '$\\ce{CaCO3 -> CaO + CO2}$' }
			],
			explain:
				'Two compounds swap partners: barium joins sulfate and sodium joins chloride. The iron reaction is a single displacement.'
		}
	]
};

export default lesson;
