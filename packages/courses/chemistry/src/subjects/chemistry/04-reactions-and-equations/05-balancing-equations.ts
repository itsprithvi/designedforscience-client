import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import { panel, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/05-balancing-equations.md
 * Molecules keep fixed ids in columns (h0…h3 hydrogen, w0…w3 water) and
 * fade in or out with atomAlpha, so the sliders add whole molecules.
 * Skeleton equations (before balancing) are plain text, always labelled
 * "not balanced"; every \ce equation shown is balanced.
 *
 * Checked (python3): 2H2 + O2 → 2H2O (H 4, O 2; 4 + 32 = 36 g = 2 × 18 g);
 * CH4 + 2O2 → CO2 + 2H2O; 2Mg + O2 → 2MgO; 4Al + 3O2 → 2Al2O3.
 */

type Entities = Record<string, Entity>;

const COL_Y = [100, 177, 254, 331];

// ── Steps 1–4: hydrogen + oxygen → water ────────────────────────────────────
function countTable(h: [number, number], o: [number, number]) {
	const bad = h[0] !== h[1] ? 1 : o[0] !== o[1] ? 2 : undefined;
	return table(
		590,
		150,
		[
			['', 'Left', 'Right'],
			['H', String(h[0]), String(h[1])],
			['O', String(o[0]), String(o[1])]
		],
		{ colW: [50, 60, 60], size: 18, ...(bad ? { highlightRow: bad, tone: 'error' as const } : {}) }
	);
}

const fmt = (n: number, f: string) => `${n === 1 ? '' : n}${f}`;

/** The hydrogen-burning picture with a hydrogen and b water molecules. */
function burning(a: number, c: number, extra: Entities = {}): Entities {
	const out: Entities = {};
	COL_Y.forEach((y, i) => {
		const ha = i < a ? 1 : 0;
		const wa = i < c ? 1 : 0;
		out[`h${i}`] = molecule(110, y, 'hydrogen', { r: 20, atomAlpha: [ha, ha] });
		out[`w${i}`] = molecule(520, y, 'water', { r: 20, atomAlpha: [wa, wa, wa] });
	});
	out.o0 = molecule(260, 200, 'oxygen', { r: 20 });
	out.go = segment(340, 200, 420, 200, { arrow: 'end', width: 3, tone: 'accent' });
	return { ...out, ...extra };
}

function tryNumbers(a: number, c: number) {
	const h: [number, number] = [2 * a, 2 * c];
	const o: [number, number] = [2, c];
	const ok = h[0] === h[1] && o[0] === o[1];
	return {
		scene: {
			entities: burning(a, c, {
				counts: countTable(h, o),
				line: text(
					400,
					400,
					ok
						? '$\\ce{2H2 + O2 -> 2H2O}$: balanced ✓'
						: `${fmt(a, 'H₂')} + O₂ → ${fmt(c, 'H₂O')}: not balanced`,
					{ size: 22, tone: ok ? 'result' : 'error' }
				)
			})
		},
		metrics: { atoms: `H ${h[0]} : ${h[1]}, O ${o[0]} : ${o[1]}`, balanced: ok ? 'yes' : 'no' }
	};
}

// ── Step 5: methane, stage by stage ─────────────────────────────────────────
const STAGES = [
	{ eq: 'CH₄ + O₂ → CO₂ + H₂O: not balanced', l: [1, 4, 2], r: [1, 2, 3] },
	{ eq: 'CH₄ + O₂ → CO₂ + 2H₂O: not balanced', l: [1, 4, 2], r: [1, 4, 4] },
	{ eq: '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', l: [1, 4, 4], r: [1, 4, 4] },
	{ eq: '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$', l: [1, 4, 4], r: [1, 4, 4] }
];

function method(stage: number) {
	const s = STAGES[stage - 1]!;
	const ok = stage >= 3;
	const els = ['C', 'H', 'O'];
	const bad = els.findIndex((_, i) => s.l[i] !== s.r[i]);
	return {
		scene: {
			entities: {
				eq: text(400, 70, s.eq, { size: 26, tone: ok ? 'result' : 'error' }),
				counts: table(
					70,
					130,
					[['', 'Left', 'Right'], ...els.map((e, i) => [e, String(s.l[i]), String(s.r[i])])],
					{
						colW: [70, 80, 80],
						size: 18,
						...(bad >= 0 ? { highlightRow: bad + 1, tone: 'error' as const } : {})
					}
				),
				steps: panel(
					360,
					120,
					400,
					[
						'1. Count each atom on both sides',
						'2. H: 4 vs 2 → write $\\ce{2H2O}$',
						'3. O: 2 vs 4 → write $\\ce{2O2}$',
						'4. Check: C 1 = 1, H 4 = 4, O 4 = 4'
					].slice(0, stage),
					{ title: 'Method', size: 17, highlight: stage - 1 }
				)
			}
		},
		metrics: {
			atoms: els.map((e, i) => `${e} ${s.l[i]} : ${s.r[i]}`).join(', '),
			balanced: ok ? 'yes' : 'no'
		}
	};
}

// ── Step 6: magnesium ───────────────────────────────────────────────────────
const single = (el: string, x: number, y: number, alpha = 1) =>
	molecule(x, y, { els: [el], xy: [0, 0], bonds: [] }, { r: 20, atomAlpha: [alpha] });
const mgo = (y: number) =>
	molecule(560, y, { els: ['Mg', 'O'], xy: [-22, 0, 22, 0], bonds: [] }, { r: 20 });

function magnesium(revealed: boolean) {
	return {
		scene: {
			entities: {
				mg0: single('Mg', 130, 170),
				mg1: single('Mg', 130, 260, revealed ? 1 : 0.15),
				ox: molecule(280, 215, 'oxygen', { r: 20 }),
				go: segment(360, 215, 440, 215, { arrow: 'end', width: 3, tone: 'accent' }),
				p0: mgo(170),
				p1: mgo(260),
				line: text(400, 390, revealed ? '$\\ce{2Mg + O2 -> 2MgO}$' : '? Mg + O₂ → 2MgO', {
					size: 24,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: revealed
			? { atoms: 'Mg 2 : 2, O 2 : 2', balanced: 'yes' }
			: { atoms: 'Mg ? : 2, O 2 : 2', balanced: '?' }
	};
}

const lesson: LessonInput = {
	id: 'balancing-equations',
	title: 'Balancing equations',
	summary:
		'Hydrogen burns to make water, but H₂ + O₂ → H₂O seems to lose an oxygen atom. Learn to fix it with whole molecules, and balance any equation step by step.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['chemical-formulas', 'conservation-of-mass'],
	metrics: [
		{ key: 'atoms', label: 'Atoms' },
		{ key: 'balanced', label: 'Balanced?' }
	],
	goals: [
		{ text: 'Count atoms on both sides and spot an unbalanced equation', step: 1 },
		{ text: 'Balance an equation by changing coefficients', step: 3 },
		{ text: 'Explain why only coefficients may change, never subscripts', step: 4 },
		{ text: 'Balance an equation step by step and check it', step: 5 },
		{ text: 'Use the LCM and HCF to get the smallest whole numbers', step: 7 }
	],
	steps: [
		{
			short: 'A hydrogen bus',
			chapter: 'problem',
			title: 'Where did an oxygen atom go?',
			body: [
				'A hydrogen bus burns hydrogen with oxygen, and water comes out of its exhaust. Written with formulas: $\\ce{H2}$ and $\\ce{O2}$ react to make $\\ce{H2O}$.',
				'Count the atoms. Hydrogen: 2 on the left, 2 on the right. Oxygen: <b>2 on the left, 1 on the right</b>. Did an oxygen atom disappear?'
			],
			callout: {
				kind: 'concept',
				text: 'An equation is balanced when every element has the same number of atoms on both sides.'
			},
			changes: [
				'+ hydrogen, oxygen and water molecules',
				'+ atom count table',
				'+ the unbalanced line'
			],
			metrics: { atoms: 'H 2 : 2, O 2 : 1', balanced: 'no' },
			scene: {
				entities: burning(1, 1, {
					counts: countTable([2, 2], [2, 1]),
					line: text(400, 400, 'H₂ + O₂ → H₂O: not balanced', { size: 22, tone: 'error' })
				})
			}
		},
		{
			short: 'How to fix it?',
			chapter: 'predict',
			title: 'Which change is allowed?',
			body: [
				'There are 2 oxygen atoms on the left and only 1 on the right. Which change fixes oxygen without breaking the rules?'
			],
			revealBody: [
				'Writing $\\ce{2H2O}$ adds a <b>whole water molecule</b>. Now there are 2 oxygen atoms on each side.',
				'But look at hydrogen: 2 on the left, 4 on the right. One fix can break another, so you keep counting.'
			],
			callout: {
				kind: 'warn',
				text: 'Never change a subscript to balance an equation. $\\ce{H2O2}$ is hydrogen peroxide, a bleach, not water. Only the numbers in front may change.'
			},
			changes: ['~ (after you answer) a second water molecule', '~ the counts: H 2 : 4, O 2 : 2'],
			metrics: { atoms: 'H 2 : 2, O 2 : 1', balanced: 'no' },
			predict: {
				question: 'How can you make the oxygen atoms match?',
				choices: [
					{
						text: 'Change $\\ce{H2O}$ to $\\ce{H2O2}$',
						hint: 'That turns water into hydrogen peroxide, a different substance. Subscripts must stay.'
					},
					{ text: 'Write $\\ce{2H2O}$: two water molecules', correct: true },
					{
						text: 'Write O instead of $\\ce{O2}$',
						hint: 'Oxygen gas is made of $\\ce{O2}$ molecules. You can’t write half a molecule.'
					},
					{
						text: 'Leave it: one oxygen atom gets used up',
						hint: 'Atoms are never destroyed: mass is conserved, so every atom must appear on both sides.'
					}
				]
			},
			scene: {
				entities: burning(1, 1, {
					counts: countTable([2, 2], [2, 1]),
					line: text(400, 400, 'H₂ + O₂ → H₂O: not balanced', { size: 22, tone: 'error' })
				})
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: burning(1, 2, {
									counts: countTable([2, 4], [2, 2]),
									line: text(400, 400, 'H₂ + O₂ → 2H₂O: still not balanced', {
										size: 22,
										tone: 'error'
									})
								})
							},
							metrics: { atoms: 'H 2 : 4, O 2 : 2', balanced: 'no' }
						}
					: {}
		},
		{
			short: 'Try the numbers',
			chapter: 'explore',
			title: 'Add whole molecules until both sides match',
			body: [
				'Move the sliders to add hydrogen molecules on the left and water molecules on the right. Each one comes whole, with all its atoms.',
				'Find the numbers that make both hydrogen and oxygen match. You should land on <b>2 hydrogen</b> molecules, <b>1 oxygen</b> and <b>2 water</b>: $\\ce{2H2 + O2 -> 2H2O}$.'
			],
			callout: {
				kind: 'tip',
				text: 'A number in front is a coefficient. A missing coefficient means 1, so $\\ce{O2}$ here means one oxygen molecule.'
			},
			changes: [
				'+ slider: hydrogen molecules',
				'+ slider: water molecules',
				'~ the molecules and counts follow the sliders'
			],
			metrics: tryNumbers(1, 2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'a', label: 'Hydrogen molecules', min: 1, max: 4, step: 1, value: 1 },
					{ key: 'c', label: 'Water molecules', min: 1, max: 4, step: 1, value: 2 }
				]
			},
			scene: tryNumbers(1, 2).scene,
			live: (v) => {
				const clamp = (x: unknown, d: number) =>
					Math.max(1, Math.min(4, Math.round(Number(x) || d)));
				return tryNumbers(clamp(v.a, 1), clamp(v.c, 2));
			}
		},
		{
			short: 'Why only the big numbers',
			chapter: 'derive',
			title: 'Coefficients count molecules; subscripts say what they are',
			body: [
				'Two rules decide what you may change. Atoms are never made or destroyed, so both sides need the <b>same atoms</b>. And each formula is fixed by what the substance is, so its <b>subscripts can’t change</b>.',
				'That leaves the coefficients: they add or remove whole molecules. Check the masses too: 2 × 2 g of hydrogen + 32 g of oxygen = 36 g, which is 2 × 18 g of water.'
			],
			callout: {
				kind: 'insight',
				text: 'A balanced equation is conservation of mass written in symbols: same atoms, so same mass.'
			},
			changes: ['− sliders and table', '+ the check panel', '~ the balanced equation'],
			metrics: { atoms: 'H 4 : 4, O 2 : 2', balanced: 'yes' },
			scene: {
				entities: burning(2, 2, {
					check: panel(590, 80, 180, ['H: 4 = 4', 'O: 2 = 2', '4 g + 32 g', '= 36 g'], {
						title: 'Check',
						size: 18,
						highlight: 3
					}),
					line: text(400, 400, '$\\ce{2H2 + O2 -> 2H2O}$', { size: 26, tone: 'result' })
				})
			}
		},
		{
			short: 'A step-by-step method',
			chapter: 'technique',
			title: 'Balance one element at a time, then check',
			body: [
				'Balance the burning of methane, the gas in a stove. Count each element on both sides, then fix <b>one element at a time</b>.',
				'Carbon matches. Hydrogen: 4 vs 2, so write 2 in front of $\\ce{H2O}$. That changes oxygen on the right to 4, so write 2 in front of $\\ce{O2}$. Finally, <b>count everything again</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Leave elements that appear on their own (like $\\ce{O2}$) until last: changing them doesn’t upset anything else.'
			},
			changes: [
				'− molecules and check panel',
				'+ methane equation',
				'+ count table',
				'+ method panel',
				'+ slider: stage'
			],
			metrics: method(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: method(1).scene,
			live: (v) => method(Math.max(1, Math.min(4, Math.round(Number(v.stage) || 1))))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How many magnesium atoms?',
			body: [
				'Magnesium burns in oxygen to make magnesium oxide. Oxygen already matches when you write $\\ce{2MgO}$: 2 on each side.',
				'What number must go in front of Mg?'
			],
			callout: { kind: 'tip', text: 'Always finish by counting every element on both sides.' },
			changes: [
				'− method',
				'+ magnesium, oxygen and two magnesium oxide units',
				'~ (after you answer) the second magnesium atom'
			],
			metrics: magnesium(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Number in front of Mg',
				answer: 2,
				hints: [
					{ values: [1], text: 'The right side has 2MgO, so it holds 2 magnesium atoms.' },
					{ values: [4], text: 'Count the Mg on the right: 2 × 1 = 2.' }
				],
				otherHint: 'Count Mg atoms on the right: 2MgO holds 2.'
			},
			scene: magnesium(false).scene,
			live: ({ revealed }) => magnesium(Boolean(revealed))
		},
		{
			short: 'Smallest whole numbers',
			chapter: 'insight',
			title: 'Use the LCM, then divide by the HCF',
			body: [
				'When the counts are 2 and 3, jump straight to their <b>lowest common multiple</b>, 6. Three $\\ce{O2}$ and two $\\ce{Al2O3}$ each hold 6 oxygen atoms. Then the 4 aluminium atoms on the right need 4Al on the left.',
				'Equations use the <b>smallest whole numbers</b>. If every coefficient shares a factor, divide by it (the highest common factor): 4, 2, 4 becomes 2, 1, 2.'
			],
			callout: {
				kind: 'insight',
				text: 'Doubling every coefficient keeps an equation balanced, but it describes the same reaction twice over. Chemists always write the smallest set.'
			},
			changes: ['− magnesium picture', '+ aluminium worked with the LCM', '+ dividing by the HCF'],
			metrics: { atoms: 'Al 4 : 4, O 6 : 6', balanced: 'yes' },
			scene: {
				entities: {
					sk: text(400, 60, 'Al + O₂ → Al₂O₃: not balanced', { size: 22, tone: 'error' }),
					lcm: panel(
						120,
						100,
						560,
						[
							'O: 2 on the left, 3 on the right',
							'LCM of 2 and 3 is 6',
							'$\\ce{3O2}$ and $\\ce{2Al2O3}$: 6 O on each side',
							'Al: 4 on the right, so write 4Al',
							'$\\ce{4Al + 3O2 -> 2Al2O3}$'
						],
						{ title: 'Aluminium burns', size: 18, highlight: 4 }
					),
					hcf1: text(400, 362, '4H₂ + 2O₂ → 4H₂O is balanced, but ÷ 2 (the HCF):', {
						size: 18
					}),
					hcf2: text(400, 400, '$\\ce{2H2 + O2 -> 2H2O}$', { size: 22, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Balanced means every element has the <b>same number of atoms</b> on both sides.</li><li>Change only the <b>coefficients</b> (whole molecules), never the subscripts.</li><li>Fix one element at a time, leave lone elements like $\\ce{O2}$ until last, and recount.</li><li>Use the LCM to jump to matching numbers, and the HCF to make them as small as possible.</li><li>A balanced equation keeps both atoms and mass the same.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: adding (s), (l), (g) and (aq) to say whether each substance is a solid, liquid, gas or solution.'
			},
			changes: ['− panel', '+ the balanced equation and its count'],
			metrics: { atoms: 'H 4 : 4, O 2 : 2', balanced: 'yes' },
			scene: {
				entities: {
					eq: text(400, 110, '$\\ce{2H2 + O2 -> 2H2O}$', { size: 34, tone: 'result' }),
					counts: table(
						285,
						170,
						[
							['', 'Left', 'Right'],
							['H', '4', '4'],
							['O', '2', '2']
						],
						{ colW: [70, 80, 80], size: 18 }
					),
					rule: text(400, 380, 'Change the big numbers. Never the small ones.', {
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
			question: 'Which equation for making ammonia is balanced?',
			choices: [
				{ text: '$\\ce{N2 + H2 -> NH3}$' },
				{ text: '$\\ce{N2 + 3H2 -> NH3}$' },
				{ text: '$\\ce{N2 + H2 -> 2NH3}$' },
				{ text: '$\\ce{N2 + 3H2 -> 2NH3}$', correct: true }
			],
			explain:
				'Count both sides: 2 N and 6 H on the left, 2 N and $2 \\times 3 = 6$ H on the right.'
		},
		{
			kind: 'choice',
			question:
				'To balance $\\ce{H2 + Cl2 -> HCl}$, a student writes $\\ce{H2 + Cl2 -> H2Cl2}$. What is wrong?',
			choices: [
				{ text: 'Nothing: the atoms match' },
				{ text: 'They changed a subscript, so it is a different substance', correct: true },
				{ text: 'They should have changed the $\\ce{H2}$ to $\\ce{H}$' },
				{ text: 'Chlorine can’t be balanced' }
			],
			explain:
				'Subscripts are fixed by what the substance is. Change only coefficients: $\\ce{H2 + Cl2 -> 2HCl}$.'
		},
		{
			kind: 'number',
			question:
				'To balance $\\ce{Na + Cl2 -> NaCl}$, you write 2 in front of Na. What number goes in front of NaCl?',
			answer: 2,
			explain: 'There are 2 Na and 2 Cl on the left, so you need 2 NaCl on the right.'
		}
	]
};

export default lesson;
