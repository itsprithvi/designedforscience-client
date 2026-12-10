import type { Entity } from '@dfs/engine';
import { ELEMENTS, atom, molecule, periodicTable, shellAngles, shellsOf } from '@dfs/kit-chem-2d';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/03-bonding/01-why-atoms-bond.md
 * Atoms use shells of radius 30, 52, 74, 96 (r0 30, gap 22) throughout the
 * bonding module. Metals and positive ions are `accent`, non-metals and
 * negative ions `teal`.
 *
 * Numbers: fewest to move = outer electrons (1–3, lose), 8 − outer (5–7, gain);
 * sodium's 2nd ionisation energy 4562 kJ/mol ÷ 1st 496 kJ/mol = 9.2.
 */

type Entities = Record<string, Entity>;

const R = { r0: 30, gap: 22 };

/** Outer electrons, full-shell size and the fewest electrons to move, for Z = 1–20. */
function outerInfo(z: number) {
	const sh = shellsOf(z);
	const outer = sh[sh.length - 1]!;
	const cap = sh.length === 1 ? 2 : 8;
	const full = outer === cap;
	const change = full
		? 'none'
		: z === 1
			? 'gain or lose 1'
			: outer <= 3
				? `lose ${outer}`
				: outer === 4
					? 'gain or lose 4'
					: `gain ${8 - outer}`;
	return { sh, outer, cap, full, change };
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function saltGrid(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 4; i++)
		for (let j = 0; j < 4; j++)
			out[`s${i}${j}`] = counter(611 + i * 26, 111 + j * 26, {
				r: 11,
				tone: (i + j) % 2 ? 'teal' : 'accent'
			});
	return out;
}

// ── Step 3 ──────────────────────────────────────────────────────────────────
function slideScene(z: number) {
	const el = ELEMENTS[z - 1]!;
	const info = outerInfo(z);
	return {
		scene: {
			entities: {
				head: text(190, 70, `Z = ${z}: ${el.name.toLowerCase()}`, { size: 20 }),
				atom: atom(190, 235, info.sh, { ...R, nucleus: el.symbol, outerTone: 'accent' }),
				arr: text(190, 370, info.sh.join(', '), { size: 18, tone: 'muted' }),
				pt: periodicTable(420, 40, {
					layout: 'main',
					periods: 4,
					cell: 40,
					show: 'symbol',
					highlight: [el.symbol]
				}),
				work: panel(
					420,
					232,
					340,
					[
						`Outer electrons: ${info.outer}`,
						`Full outer shell holds: ${info.cap}`,
						`Fewest to move: ${info.change}`
					],
					{ size: 18, highlight: 2 }
				)
			}
		},
		metrics: { outer: info.outer, full: info.full ? 'yes' : 'no', change: info.change }
	};
}

// ── Step 4 ──────────────────────────────────────────────────────────────────
const NA_OUT_RIGHT = [shellAngles(2, 30), shellAngles(8, 52), [30]];

function sodiumScene(revealed: boolean): Entities {
	const out: Entities = {
		atom: atom(220, 225, revealed ? [2, 8] : [2, 8, 1], {
			...R,
			nucleus: 'Na',
			nucleusTone: 'accent',
			outerTone: 'accent',
			angles: NA_OUT_RIGHT
		}),
		work: panel(
			430,
			120,
			330,
			['Lose 1: 2, 8, 1 → 2, 8', 'Gain 7: 2, 8, 1 → 2, 8, 8', 'Which is easier?'],
			{
				size: 18,
				...(revealed ? { highlight: 0 } : {})
			}
		)
	};
	if (revealed) {
		out.lost = counter(400, 110, { r: 7, tone: 'blue', label: 'electron' });
		out.lostArrow = segment(300, 175, 388, 118, { tone: 'blue', width: 2.5, arrow: 'end' });
		out.note1 = text(220, 340, '2, 8 like neon', { size: 18, tone: 'result' });
		out.note2 = text(220, 370, 'still 11 protons: still sodium', { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 7 ──────────────────────────────────────────────────────────────────
type Way = 'give' | 'share' | 'pool';

const WAY_CAPTION: Record<Way, string> = {
	give: 'Give and take: ionic bond',
	share: 'Share: covalent bond',
	pool: 'Pool: metallic bond'
};

const WAY_METRICS: Record<Way, Record<string, string>> = {
	give: { outer: '1 and 7', full: 'both, after', change: 'Na gives 1' },
	share: { outer: '1 and 1', full: 'both, shared', change: 'share 1 each' },
	pool: { outer: 'metal: 1–3', full: 'yes, as ions', change: 'pooled' }
};

function wayScene(way: Way): Entities {
	const out: Entities = {};
	if (way === 'give') {
		out.na = atom(200, 200, [2, 8, 1], {
			...R,
			nucleus: 'Na',
			nucleusTone: 'accent',
			angles: [shellAngles(2, 30), shellAngles(8, 52), [0]]
		});
		out.cl = atom(520, 200, [2, 8, 7], { ...R, nucleus: 'Cl', nucleusTone: 'teal' });
		out.give = segment(284, 200, 434, 200, { tone: 'accent', width: 2.5, arrow: 'end' });
		out.naL = text(200, 310, 'sodium 2, 8, 1', { size: 16, tone: 'muted' });
		out.clL = text(520, 310, 'chlorine 2, 8, 7', { size: 16, tone: 'muted' });
	} else if (way === 'share') {
		out.h1 = atom(330, 210, [1], { r0: 70, gap: 22, nucleus: 'H', angles: [[25]] });
		out.h2 = atom(450, 210, [1], { r0: 70, gap: 22, nucleus: 'H', angles: [[205]] });
		out.hL = text(390, 320, 'two hydrogen atoms: $\\ce{H2}$', { size: 16, tone: 'muted' });
	} else {
		[280, 400, 520].forEach((x, i) => {
			out[`m${i}`] = counter(x, 170, { r: 24, tone: 'accent', text: '+' });
			out[`m${i + 3}`] = counter(x, 270, { r: 24, tone: 'accent', text: '+' });
		});
		const free: [number, number][] = [
			[340, 170],
			[460, 170],
			[220, 220],
			[340, 220],
			[460, 220],
			[580, 220],
			[340, 270],
			[460, 270]
		];
		free.forEach(([x, y], i) => (out[`e${i}`] = counter(x, y, { r: 7, tone: 'blue' })));
		out.poolL = text(400, 330, 'metal ions in a sea of electrons', { size: 16, tone: 'muted' });
	}
	out.cap = text(400, 385, WAY_CAPTION[way], { size: 20 });
	return out;
}

const lesson: LessonInput = {
	id: 'why-atoms-bond',
	title: 'Why atoms bond: the full outer shell',
	summary:
		'Almost every atom around you is joined to others, but the helium in a balloon never is. The outer shell explains both.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['noble-gases', 'electron-shells'],
	metrics: [
		{ key: 'outer', label: 'Outer electrons' },
		{ key: 'full', label: 'Full outer shell' },
		{ key: 'change', label: 'Fewest to move' }
	],
	goals: [
		{ text: 'See that the noble gases have full outer shells and almost never react', step: 2 },
		{ text: 'Count the outer electrons of any of the first 20 elements', step: 3 },
		{
			text: 'Work out the fewest electrons an atom must lose or gain to get a full outer shell',
			step: 5
		},
		{ text: 'Explain why sodium loses one electron and not two', step: 6 },
		{
			text: 'Name the three ways atoms reach full outer shells: give and take, share, pool',
			step: 7
		}
	],
	steps: [
		{
			short: 'Alone or joined?',
			chapter: 'problem',
			title: 'Why do most atoms join up, but not helium?',
			body: [
				'Look around you. Water, salt, sugar and air are all made of atoms <b>joined to other atoms</b>. A water molecule is two hydrogen atoms joined to one oxygen atom.',
				'The helium in a balloon is different. Its atoms float about alone. Helium almost never joins any other atom. What makes helium so different?'
			],
			callout: {
				kind: 'concept',
				text: 'A bond is what holds two atoms together. In this module you meet the three main kinds.'
			},
			changes: ['+ helium balloon', '+ water molecule', '+ salt crystal', '+ the question'],
			metrics: { outer: '?', full: '?', change: '?' },
			scene: {
				entities: {
					balloon: circle(140, 140, 70, { tone: 'blue', filled: true }),
					string: segment(140, 210, 140, 290, { width: 2, tone: 'muted' }),
					he0: counter(110, 112, { r: 15, tone: 'given', text: 'He' }),
					he1: counter(172, 130, { r: 15, tone: 'given', text: 'He' }),
					he2: counter(132, 178, { r: 15, tone: 'given', text: 'He' }),
					heL: text(140, 330, 'helium', { size: 18 }),
					heF: text(140, 362, '$\\ce{He}$', { size: 18 }),
					water: molecule(400, 160, 'water', { mode: 'ball' }),
					wL: text(400, 330, 'water', { size: 18 }),
					wF: text(400, 362, '$\\ce{H2O}$', { size: 18 }),
					...saltGrid(),
					sL: text(650, 330, 'salt', { size: 18 }),
					sF: text(650, 362, '$\\ce{NaCl}$', { size: 18 }),
					q: text(400, 410, 'Joined to other atoms, or alone. Why?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The noble gases',
			chapter: 'explore',
			title: 'The loners all have full outer shells',
			body: [
				'Helium, neon and argon are <b>noble gases</b>, the elements of group 18. They almost never react. Helium and neon form no stable compounds at all.',
				'Look at their electrons. The <b>outer shell</b>, the shell farthest from the nucleus, is full in every one. The first shell is full with 2 electrons. In our 2, 8, 8 model, each shell after it is full with 8.'
			],
			callout: {
				kind: 'concept',
				text: 'The outer-shell electrons are the ones that meet other atoms, so they decide how an atom bonds. A later lesson refines shells into orbitals; the counting stays the same.'
			},
			changes: [
				'− balloon, water and salt',
				'+ helium, neon and argon atoms',
				'~ outer shells outlined'
			],
			metrics: { outer: 2, full: 'yes', change: 'none' },
			scene: {
				entities: {
					he: atom(140, 190, [2], { ...R, nucleus: 'He', outerTone: 'result' }),
					ne: atom(380, 190, [2, 8], { ...R, nucleus: 'Ne', outerTone: 'result' }),
					ar: atom(630, 190, [2, 8, 8], { ...R, nucleus: 'Ar', outerTone: 'result' }),
					heL: text(140, 300, 'helium: 2', { size: 18 }),
					neL: text(380, 300, 'neon: 2, 8', { size: 18 }),
					arL: text(630, 300, 'argon: 2, 8, 8', { size: 18 }),
					full: text(400, 370, 'Every outer shell is full.', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'Count the outer shell',
			chapter: 'explore',
			title: 'Every other atom has a gap to fill',
			body: [
				'Slide through the first 20 elements. Watch the outer shell. Only helium, neon and argon have it full. <b>Every other atom has a gap</b>, or a few lonely electrons in a new shell.',
				'An atom can reach a full outer shell in two ways. It can <b>lose</b> the electrons in its outer shell, so the full shell under it becomes the outside. Or it can <b>gain</b> electrons until the outer shell holds 8.'
			],
			callout: {
				kind: 'tip',
				text: 'Hydrogen’s only shell is the first one, so hydrogen is full with 2 electrons, not 8.'
			},
			changes: [
				'− the noble gases',
				'+ one atom you choose',
				'+ periodic table',
				'+ outer-shell panel',
				'+ slider for the atomic number'
			],
			metrics: slideScene(11).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'z', label: 'Atomic number Z', min: 1, max: 20, step: 1, value: 11 }]
			},
			scene: slideScene(11).scene,
			live: (v) => slideScene(Number(v.z))
		},
		{
			short: 'Sodium’s choice',
			chapter: 'predict',
			title: 'What is the easiest way for sodium to fill its shell?',
			body: [
				'Sodium is 2, 8, 1. It could lose its 1 outer electron. Or it could gain 7 more to make 8. Which happens?'
			],
			revealBody: [
				'Sodium <b>loses one electron</b>. Moving 1 electron is far easier than moving 7. Its outer shell is now the full 2, 8 shell, the same arrangement as neon.',
				'It is still sodium. It still has 11 protons, and the number of protons decides the element. With 11 protons and only 10 electrons it now carries a charge: you meet it as an ion in the next lesson.'
			],
			changes: [
				'− periodic table and slider',
				'+ a sodium atom',
				'+ the two choices',
				'~ (after you answer) sodium’s outer electron leaves'
			],
			metrics: { outer: 1, full: 'no', change: '?' },
			predict: {
				question: 'Sodium is 2, 8, 1. To get a full outer shell, it most easily…',
				choices: [
					{
						text: 'gains 7 electrons to make 8',
						hint: 'Moving 7 electrons takes far more energy than moving 1.'
					},
					{ text: 'loses its 1 outer electron', correct: true },
					{
						text: 'loses 1 electron and becomes neon',
						hint: 'It gets neon’s arrangement, 2, 8, but it still has 11 protons. The protons decide the element, so it is still sodium.'
					},
					{
						text: 'does nothing: 1 electron already fills a shell',
						hint: 'Only the first shell is full with so few, and it needs 2. Sodium’s outer shell is the third one, which is full with 8.'
					}
				]
			},
			scene: { entities: sodiumScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: sodiumScene(true) },
							metrics: { outer: 1, full: 'no', change: 'lose 1' }
						}
					: {}
		},
		{
			short: 'The pattern',
			chapter: 'derive',
			title: 'Count the electrons to move, group by group',
			body: [
				'The outer electrons follow the group number. Groups 1 and 2 have 1 and 2. Groups 13 to 18 have 3 to 8: take 10 off the group number.',
				'Now count the cheapest way to a full shell. With 1, 2 or 3 outer electrons, <b>losing</b> them is fewer moves. With 5, 6 or 7, <b>gaining</b> 3, 2 or 1 is fewer. That is why metals, on the left, lose electrons and non-metals, on the right, gain them.'
			],
			callout: {
				kind: 'insight',
				text: 'Group 14 sits in the middle: carbon would have to move 4 electrons either way. It shares instead, as you will see.'
			},
			changes: ['− sodium', '+ table of groups: outer electrons and fewest to move'],
			metrics: { outer: '1 to 8', full: 'only group 18', change: 'lose 1–3 or gain 1–3' },
			scene: {
				entities: {
					groups: table(
						35,
						70,
						[
							['Group', '1', '2', '13', '14', '15', '16', '17', '18'],
							['Example', 'Na', 'Mg', 'Al', 'C', 'N', 'O', 'Cl', 'Ar'],
							['Outer electrons', '1', '2', '3', '4', '5', '6', '7', '8'],
							[
								'Fewest to move',
								'lose 1',
								'lose 2',
								'lose 3',
								'4',
								'gain 3',
								'gain 2',
								'gain 1',
								'none'
							]
						],
						{ colW: [170, 70, 70, 70, 70, 70, 70, 70, 70], rowH: 44, size: 16, highlightRow: 3 }
					),
					metals: text(400, 300, 'Left side, metals: lose electrons', {
						size: 18,
						tone: 'accent'
					}),
					nonmetals: text(400, 340, 'Right side, non-metals: gain electrons', {
						size: 18,
						tone: 'teal'
					})
				}
			}
		},
		{
			short: 'Why not two?',
			chapter: 'prove',
			title: 'The second electron costs nine times as much',
			body: [
				'Scientists can measure the energy needed to pull electrons off sodium. Call the first one 1 unit of energy. Pulling off the <b>second</b> electron takes about <b>9 units</b>.',
				'The second electron sits in the full shell, much closer to the nucleus, held far more tightly. So sodium gives up its one outer electron and stops there. The same counting explains why magnesium loses 2 and aluminium loses 3.'
			],
			callout: {
				kind: 'warn',
				text: 'Atoms don’t “want” a full shell; they don’t want anything. A full outer shell is a low-energy arrangement, and things settle into low energy, like a ball rolling downhill. “Wants a full shell” is only a shortcut.'
			},
			changes: [
				'− the table',
				'+ energy bars for the 1st and 2nd electron',
				'+ sodium with its full inner shell outlined'
			],
			metrics: { outer: 1, full: 'no', change: 'lose 1' },
			scene: {
				entities: {
					axisCap: text(235, 40, 'energy to pull it off', { size: 16, tone: 'muted' }),
					base: segment(90, 380, 380, 380, { width: 2 }),
					bar1: rect(120, 350, 80, 30, { tone: 'accent', fill: 0.6 }),
					bar2: rect(260, 100, 80, 280, { tone: 'error', fill: 0.6 }),
					v1: text(160, 332, '1 unit', { size: 16 }),
					v2: text(300, 80, 'about 9 units', { size: 16 }),
					b1L: text(160, 405, '1st electron', { size: 16 }),
					b2L: text(300, 405, '2nd electron', { size: 16 }),
					atom: atom(590, 210, [2, 8, 1], {
						...R,
						nucleus: 'Na',
						nucleusTone: 'accent',
						angles: NA_OUT_RIGHT
					}),
					inner: circle(590, 210, 52, { tone: 'error' }),
					innerL1: text(590, 320, 'the 2nd electron would', { size: 16, tone: 'muted' }),
					innerL2: text(590, 345, 'come from a full shell', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Three ways to fill',
			chapter: 'insight',
			title: 'Give, share or pool',
			body: [
				'Atoms reach full outer shells in three ways. A metal can <b>give</b> electrons to a non-metal that takes them. Two non-metals, which both gain, can <b>share</b> electrons instead. Metal atoms can <b>pool</b> their outer electrons into a sea shared by all.',
				'Switch between the three. Each kind of bond has its own lesson in this module.'
			],
			callout: {
				kind: 'concept',
				text: 'Shared electrons count for both atoms. Each hydrogen in $\\ce{H2}$ has 2 electrons in its shell, so each shell is full.'
			},
			changes: ['− the energy bars', '+ switch: give, share, pool'],
			metrics: WAY_METRICS.give,
			interact: {
				kind: 'toggle',
				key: 'way',
				value: 'give',
				options: [
					{ value: 'give', label: 'Metal + non-metal' },
					{ value: 'share', label: 'Non-metal + non-metal' },
					{ value: 'pool', label: 'Metal + metal' }
				]
			},
			scene: { entities: wayScene('give') },
			live: (v) => {
				const way = String(v.way) as Way;
				return { scene: { entities: wayScene(way) }, metrics: WAY_METRICS[way] };
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>outer shell</b> decides how an atom bonds.</li><li>Noble gases have full outer shells (2, or 8), so they almost never react.</li><li>Other atoms lose or gain the <b>fewest</b> electrons: 1–3 lose, 5–7 gain.</li><li>Losing more is far harder: sodium’s 2nd electron costs 9 times the 1st.</li><li>Three ways to a full shell: give and take (ionic), share (covalent), pool (metallic).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sodium gives, chlorine takes. What holds them together afterwards?'
			},
			changes: ['− the toggle picture', '+ neon', '+ the three kinds of bond'],
			metrics: { outer: '1–8', full: 'noble gases', change: 'lose 1–3 or gain 1–3' },
			scene: {
				entities: {
					ne: atom(300, 120, [2, 8], { ...R, nucleus: 'Ne', outerTone: 'result' }),
					neL: text(530, 120, 'full outer shell: stable', { size: 20, tone: 'result' }),
					c1a: text(150, 260, 'give and take', { size: 18 }),
					c1b: text(150, 295, 'ionic', { size: 18, tone: 'accent' }),
					c1c: text(150, 330, '$\\ce{NaCl}$', { size: 18 }),
					c2a: text(400, 260, 'share', { size: 18 }),
					c2b: text(400, 295, 'covalent', { size: 18, tone: 'teal' }),
					c2c: text(400, 330, '$\\ce{H2}$, $\\ce{H2O}$', { size: 18 }),
					c3a: text(650, 260, 'pool', { size: 18 }),
					c3b: text(650, 295, 'metallic', { size: 18, tone: 'blue' }),
					c3c: text(650, 330, 'copper wire', { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Aluminium is 2, 8, 3. What is the easiest way for it to get a full outer shell?',
			choices: [
				{ text: 'Gain 5 electrons' },
				{ text: 'Lose 3 electrons', correct: true },
				{ text: 'Lose 1 electron' },
				{ text: 'Gain 3 electrons' }
			],
			explain:
				'Moving 3 electrons is far easier than moving 5. Losing all 3 leaves the full 2, 8 shell on the outside.'
		},
		{
			kind: 'number',
			question:
				'Oxygen is 2, 6. How many electrons must an oxygen atom gain to fill its outer shell?',
			answer: 2,
			unit: 'electrons',
			explain: 'Its outer shell is full with 8: $8 - 6 = 2$. Gaining 2 is far easier than losing 6.'
		}
	]
};

export default lesson;
