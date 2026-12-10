import type { Entity } from '@dfs/engine';
import {
	burner,
	glass,
	molecule,
	particleBox,
	periodicTable,
	preset,
	type MoleculeSpec
} from '@dfs/kit-chem-2d';
import { card, circle, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/01-what-is-chemistry.md
 *
 * The first lesson of the course, so it sets the drawing style the others
 * reuse:
 * - water is blue: `glass(..., { liquid: 'blue' })` for the glass you can
 *   see, `particleBox(..., { tone: 'blue' })` for its particles (heat 0 ice,
 *   1 water, 2 steam), and the ball-model water `molecule` (red O, white H)
 *   for one particle;
 * - a zoom is drawn as two dashed muted lines from the thing to its close-up;
 * - a reaction is ONE `molecule` holding every atom (here C, 4 H, 4 O), whose
 *   positions and bond orders change between steps, so atoms slide to their
 *   new partners and no atom ever appears or disappears.
 *
 * Checked: CH4 + 2O2 -> CO2 + 2H2O has 1 C, 4 H, 4 O on each side.
 */

type Entities = Record<string, Entity>;

// ── The burning reaction: one molecule of 9 atoms ──────────────────────────
// Atoms: 0 C · 1–4 H · 5, 6 O (first O2, later in CO2) · 7, 8 O (second O2,
// later one in each water). Bond slots are the same in both pictures; only
// their orders change (0 hides a bond).
const RX_ELS = ['C', 'H', 'H', 'H', 'H', 'O', 'O', 'O', 'O'];
const RX_BONDS = [
	[0, 1],
	[0, 2],
	[0, 3],
	[0, 4],
	[5, 6],
	[7, 8],
	[0, 5],
	[0, 6],
	[7, 1],
	[7, 2],
	[8, 3],
	[8, 4]
];
const BEFORE_ORDERS = [1, 1, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0];
const AFTER_ORDERS = [0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 1];

/** Methane + two oxygen, centred near (190, 220 + dy). Absolute scene positions. */
function reactantsXY(dx = 0, dy = 0): number[] {
	const p = [
		[120, 220],
		[120, 170],
		[170, 220],
		[120, 270],
		[70, 220],
		[212, 178],
		[268, 178],
		[212, 266],
		[268, 266]
	];
	return p.flatMap(([x, y]) => [x! + dx, y! + dy]);
}

/** Carbon dioxide + two water, centred near (600, 220 + dy). */
function productsXY(dx = 0, dy = 0): number[] {
	// Water offsets from the water preset at bond length 50: H at (±39.5, +30.6) from O.
	const w = (ox: number, oy: number) => [
		[ox - 39.5, oy + 30.6],
		[ox + 39.5, oy + 30.6]
	];
	const [h1, h2] = w(530, 250);
	const [h3, h4] = w(670, 250);
	const p = [[600, 165], h1!, h2!, h3!, h4!, [545, 165], [655, 165], [530, 250], [670, 250]];
	return p.flatMap(([x, y]) => [x! + dx, y! + dy]);
}

const rxSpec = (xy: number[], orders: number[]): MoleculeSpec => ({
	els: RX_ELS,
	xy,
	bonds: RX_BONDS.flatMap(([a, b], i) => [a!, b!, orders[i]!])
});

const reactants = (dx = 0, dy = 0) =>
	molecule(0, 0, rxSpec(reactantsXY(dx, dy), BEFORE_ORDERS), { r: 20 });
const products = (dx = 0, dy = 0) =>
	molecule(0, 0, rxSpec(productsXY(dx, dy), AFTER_ORDERS), { r: 20 });

const EQUATION = '$\\ce{CH4 + 2O2 -> CO2 + 2H2O}$';

// ── Step 1: two changes ─────────────────────────────────────────────────────
function twoChanges(): Entities {
	return {
		cup: glass('beaker', 190, 330, { w: 150, h: 160, fill: 0.5, liquid: 'blue' }),
		ice: rect(166, 228, 46, 40, { tone: 'blue', fill: 0.25, width: 2 }),
		cupL: text(190, 372, 'Ice in water', { size: 18 }),
		flame: burner('bunsen', 590, 350, { flame: 1, air: true }),
		flameL: text(590, 372, 'Cooking-gas flame', { size: 18 }),
		where: text(590, 130, '?', { size: 60, tone: 'unknown' }),
		q: text(400, 418, 'Where does each one go? Can you get it back?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

// ── Step 2: the zoom strip ──────────────────────────────────────────────────
const zoomLine = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { dashed: true, width: 1.5, tone: 'muted' });

function zoom(stop: number) {
	const out: Entities = {
		cup: glass('beaker', 100, 300, { fill: 0.6, liquid: 'blue' }),
		cupL: text(100, 345, 'a glass', { size: 17 })
	};
	if (stop >= 2) {
		out.spot = circle(120, 262, 6, { tone: 'muted', dashed: true });
		out.z1a = zoomLine(126, 258, 222, 198);
		out.z1b = zoomLine(126, 266, 222, 242);
		out.drop = circle(250, 220, 36, { tone: 'blue', filled: true });
		out.dropL = text(250, 345, 'one drop', { size: 17 });
	}
	if (stop >= 3) {
		out.z2a = zoomLine(286, 214, 340, 165);
		out.z2b = zoomLine(286, 226, 340, 275);
		out.box = particleBox(340, 165, 200, 110, { n: 28, r: 10, heat: 1, tone: 'blue', seed: 2 });
		out.boxL = text(440, 345, '×100 million', { size: 17 });
	}
	if (stop >= 4) {
		out.z3a = zoomLine(540, 205, 612, 180);
		out.z3b = zoomLine(540, 235, 612, 258);
		out.one = molecule(680, 220, preset('water', 60), { r: 26 });
		out.oneL = text(680, 345, 'one particle', { size: 17 });
	}
	const made = stop >= 4 ? 'particles of atoms' : stop === 3 ? 'particles' : '?';
	return { scene: { entities: out }, metrics: { made, back: '?', newSub: '?' } };
}

// ── Step 3: ice and water ───────────────────────────────────────────────────
function melting(state: 'ice' | 'water') {
	const ice = state === 'ice';
	return {
		scene: {
			entities: {
				box: particleBox(60, 110, 320, 280, {
					n: 24,
					r: 13,
					heat: ice ? 0 : 1,
					tone: 'blue',
					seed: 3,
					phase: ice ? 0.25 : 0.75
				}),
				boxL: text(220, 86, ice ? 'Ice' : 'Water', { size: 22 }),
				one: molecule(590, 165, preset('water', 60), { r: 26 }),
				oneL: text(590, 235, 'the same $\\ce{H2O}$ particle', { size: 18 }),
				s1: text(
					590,
					290,
					ice ? 'Particles held in fixed places' : 'Particles touch, but slide past',
					{ size: 17, bold: false }
				),
				s2: text(590, 318, ice ? 'They vibrate on the spot' : 'each other, so water flows', {
					size: 17,
					bold: false
				})
			}
		},
		metrics: { made: 'particles of atoms', back: 'yes', newSub: 'no' }
	};
}

// ── Step 4: the gas burns ───────────────────────────────────────────────────
function burning(revealed: boolean): Entities {
	const out: Entities = {
		rx: revealed ? products() : reactants(),
		arrow: segment(320, 220, 440, 220, { arrow: 'end', width: 3, tone: 'accent', label: 'burns' })
	};
	if (!revealed) out.rxL = text(190, 330, 'methane + oxygen', { size: 18 });
	if (revealed) out.pxL = text(600, 340, 'carbon dioxide + water', { size: 18 });
	else out.what = text(600, 220, '?', { size: 72, tone: 'unknown' });
	return out;
}

// ── Step 6: sort the changes ────────────────────────────────────────────────
const CHANGES: [string, string, number, number][] = [
	['cIce', 'Ice melting', 160, 170],
	['cRoti', 'Roti cooking', 400, 170],
	['cRust', 'Iron rusting', 640, 170],
	['cSugar', 'Sugar dissolving', 160, 300],
	['cCurd', 'Milk turning to curd', 400, 300],
	['cBoil', 'Water boiling', 640, 300]
];
const NEW_SUB = ['cRoti', 'cRust', 'cCurd'];

function sortScene(found: string[], done: boolean): Entities {
	const out: Entities = {
		ask: text(400, 80, 'Tap every change that makes a new substance', { size: 20 })
	};
	for (const [id, label, x, y] of CHANGES)
		out[id] = card(x, y, label, {
			w: 210,
			h: 70,
			size: 16,
			...(found.includes(id) ? { tone: 'result' as const } : {})
		});
	if (done)
		out.done = text(400, 405, 'New particles: these never turn back', {
			size: 18,
			tone: 'result'
		});
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		head: text(400, 50, 'Chemistry: what stuff is made of, and how it changes', { size: 20 }),
		box: particleBox(90, 110, 240, 170, { n: 24, r: 11, heat: 1, tone: 'blue', seed: 3 }),
		boxL: text(210, 318, 'Melting: same particles,', { size: 17 }),
		boxL2: text(210, 342, 'turns back', { size: 17, bold: false }),
		rx: products(0, -20),
		pxL: text(600, 318, 'Burning: new particles,', { size: 17 }),
		pxL2: text(600, 342, 'never turns back', { size: 17, bold: false }),
		eq: text(400, 400, EQUATION, { size: 24 })
	};
}

const lesson: LessonInput = {
	id: 'what-is-chemistry',
	title: 'Chemistry: what stuff is and how it changes',
	summary:
		'Melted ice turns back into ice, but burnt gas never comes back. Meet the science of what stuff is made of and how it changes.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'made', label: 'Made of' },
		{ key: 'back', label: 'Turns back?' },
		{ key: 'newSub', label: 'New substance?' }
	],
	goals: [
		{
			text: 'Say that everything is made of tiny particles, and particles are built from atoms',
			step: 2
		},
		{ text: 'Explain why melted ice can always turn back into ice', step: 3 },
		{ text: 'Show that burning makes new particles without losing a single atom', step: 5 },
		{ text: 'Sort everyday changes into “new substance” and “same substance”', step: 6 }
	],
	steps: [
		{
			short: 'Two changes',
			chapter: 'problem',
			title: 'Ice comes back. Does the gas?',
			body: [
				'Drop an ice cube into water and it melts away. Light the gas on a stove and the gas burns away. Both seem to vanish.',
				'Put the water in a freezer and you get your ice back. But can you ever get the gas back from the flame? To find out, you need <b>chemistry</b>: the science of what stuff is made of and how it changes.'
			],
			callout: {
				kind: 'concept',
				text: 'Welcome! This course shows you what everything around you is made of, and why things change.'
			},
			changes: ['+ ice in a glass of water', '+ a gas flame', '+ the question'],
			metrics: { made: '?', back: '?', newSub: '?' },
			scene: { entities: twoChanges() }
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'Zoom into a glass of water',
			body: [
				'Drag the slider to zoom in. A drop of water looks smooth. But zoom in about 100 million times and you find it is made of tiny <b>particles</b>, always jiggling about.',
				'Zoom in on one particle. It is built from 3 even smaller pieces called <b>atoms</b>: 1 oxygen atom (red) and 2 hydrogen atoms (white).'
			],
			callout: {
				kind: 'concept',
				text: 'Chemists write one water particle as $\\ce{H2O}$: H for hydrogen, O for oxygen, and the small 2 means two hydrogen atoms.'
			},
			changes: [
				'− ice and flame',
				'+ a glass of water',
				'+ zoom slider: a drop, its particles, one particle'
			],
			metrics: zoom(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'zoom', label: 'Zoom', min: 1, max: 4, step: 1, value: 1 }]
			},
			scene: zoom(1).scene,
			live: (v) => zoom(Math.max(1, Math.min(4, Math.round(Number(v.zoom) || 1))))
		},
		{
			short: 'Ice melts',
			chapter: 'insight',
			title: 'Melting moves particles. It doesn’t change them.',
			body: [
				'Switch between ice and water. Both are made of <b>the same $\\ce{H2O}$ particles</b>. Melting only lets them leave their fixed places and slide past each other.',
				'Cool the water and the particles settle back into place. That is why you can always turn water back into ice.'
			],
			callout: {
				kind: 'warn',
				text: 'The particles themselves do not melt or go soft. One particle has no solid or liquid form; only a crowd of particles does.'
			},
			changes: ['− zoom strip', '+ one box of water particles', '+ switch: ice or water'],
			metrics: melting('ice').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'State',
				value: 'ice',
				options: [
					{ value: 'ice', label: 'Ice' },
					{ value: 'water', label: 'Water' }
				]
			},
			scene: melting('ice').scene,
			live: (v) => melting(String(v.state) === 'water' ? 'water' : 'ice')
		},
		{
			short: 'Gas burns',
			chapter: 'predict',
			title: 'What happens to the gas particles?',
			body: [
				'Piped cooking gas (and biogas) is mostly <b>methane</b>. Each methane particle is 1 carbon atom and 4 hydrogen atoms: $\\ce{CH4}$. To burn, it needs oxygen particles, $\\ce{O2}$, from the air. What happens in the flame?'
			],
			revealBody: [
				'The atoms <b>swap partners</b>. They pull apart and join up again as new particles: carbon dioxide, $\\ce{CO2}$, and water, $\\ce{H2O}$.',
				'Carbon dioxide and water are <b>new substances</b>: new kinds of stuff that were not there before. Turn off the flame and the methane does not come back.'
			],
			changes: [
				'− the particle box',
				'+ one methane and two oxygen particles',
				'~ (after you answer) the atoms regroup into carbon dioxide and water'
			],
			metrics: { made: 'particles of atoms', back: '?', newSub: '?' },
			predict: {
				question: 'In the flame, the methane particles…',
				choices: [
					{
						text: 'vanish into nothing',
						hint: 'A cold window near a gas stove mists up with water drops. Something is made, not lost.'
					},
					{
						text: 'melt and turn into a liquid',
						hint: 'Methane only turns liquid far colder than any freezer, at −162 °C. A flame makes it hotter, not colder.'
					},
					{
						text: 'break up, and their atoms join oxygen atoms to make new particles',
						correct: true
					},
					{
						text: 'turn into heat and light',
						hint: 'The flame does give out heat and light, but the atoms are still there afterwards, in new particles that drift into the air.'
					}
				]
			},
			scene: { entities: burning(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: burning(true) },
							metrics: { made: 'particles of atoms', back: 'no', newSub: 'yes' }
						}
					: {}
		},
		{
			short: 'Count the atoms',
			chapter: 'prove',
			title: 'New particles, same atoms',
			body: [
				'Count the atoms on each side. Before: 1 carbon, 4 hydrogen and 4 oxygen. After: 1 carbon, 4 hydrogen and 4 oxygen. <b>No atom is lost and none is made.</b>',
				'Only the partners changed. Chemists write the whole story in one line, called an equation: $\\ce{CH4 + 2O2 -> CO2 + 2H2O}$. The big 2 in front of $\\ce{O2}$ means two oxygen particles.'
			],
			callout: {
				kind: 'warn',
				text: 'Burning does not destroy stuff. The gas only seems to vanish because carbon dioxide and water vapour are invisible gases that drift away into the air.'
			},
			changes: [
				'+ the starting particles, beside the new ones',
				'+ the equation',
				'+ atom count table'
			],
			metrics: { made: 'particles of atoms', back: 'no', newSub: 'yes' },
			scene: {
				entities: {
					rb: reactants(0, -100),
					arrow: segment(320, 120, 440, 120, { arrow: 'end', width: 3, tone: 'accent' }),
					rx: products(0, -100),
					eq: text(400, 238, EQUATION, { size: 24 }),
					count: table(
						180,
						278,
						[
							['Atom', 'Before', 'After'],
							['carbon (C)', '1', '1'],
							['hydrogen (H)', '4', '4'],
							['oxygen (O)', '4', '4']
						],
						{ colW: [200, 120, 120], rowH: 34, header: true, size: 17 }
					)
				}
			}
		},
		{
			short: 'Sort the changes',
			chapter: 'explore',
			title: 'Which changes make a new substance?',
			body: [
				'Tap every change that makes a <b>new substance</b>. Ask yourself: are the particles only moving around, or are atoms swapping partners to build new particles?',
				'A clue: if you can easily get the starting stuff back, the change did not make a new substance.'
			],
			revealBody: [
				'Cooking, rusting and curdling all build new particles. A cooked roti never turns back into dough, and curd never turns back into milk.'
			],
			changes: [
				'− molecules, equation and table',
				'+ six everyday changes',
				'~ cards turn green as you find them'
			],
			metrics: { made: 'particles of atoms', back: 'no', newSub: 'yes' },
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every change that makes a new substance',
				mode: 'many',
				targets: CHANGES.map((c) => c[0]),
				answer: NEW_SUB,
				hints: [
					{
						targets: ['cIce', 'cBoil'],
						text: 'Cool it down and you get the water back: the same $\\ce{H2O}$ particles, only moved around.'
					},
					{
						targets: ['cSugar'],
						text: 'Let the water dry up in the sun and the sugar is left behind. It is still sugar.'
					}
				]
			},
			scene: { entities: sortScene([], false) },
			live: (v) => {
				const found = tapped(v.picked).filter((id) => NEW_SUB.includes(id));
				const done = v.revealed === true || NEW_SUB.every((id) => found.includes(id));
				return { scene: { entities: sortScene(done ? NEW_SUB : found, done) } };
			}
		},
		{
			short: '118 building blocks',
			chapter: 'insight',
			title: 'Everything is built from 118 kinds of atom',
			body: [
				'Water, methane, sugar, rotis and you are all built from atoms. There are only 118 kinds of atom, called <b>elements</b>, and chemists arrange them in this chart: the periodic table.',
				'Every particle in this lesson used just three of them: hydrogen (H), carbon (C) and oxygen (O).'
			],
			callout: {
				kind: 'concept',
				text: 'Each box is one element. You will meet them properly in the next modules.'
			},
			changes: ['− the six cards', '+ the periodic table', '+ H, C and O lit up'],
			metrics: { made: 'particles of atoms', back: 'no', newSub: 'yes' },
			scene: {
				entities: {
					table: periodicTable(58, 50, {
						layout: 'full',
						cell: 38,
						periods: 7,
						show: 'symbol',
						highlight: ['H', 'C', 'O'],
						fadeOthers: true,
						tones: { H: 'given', C: 'given', O: 'given' }
					}),
					note: text(400, 375, 'Hydrogen, carbon and oxygen: every atom in this lesson', {
						size: 18
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Chemistry is the science of <b>substances</b>: what they are made of and how they change.</li><li>Everything is made of tiny <b>particles</b>, and particles are built from <b>atoms</b>.</li><li>In melting and boiling, the same particles only move around, so you can get the stuff back.</li><li>When something burns, atoms swap partners and make <b>new substances</b>. No atom is lost.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do we know particles are real, and how small are they?'
			},
			changes: ['− periodic table', '+ melting and burning side by side'],
			metrics: {
				made: 'particles of atoms',
				back: 'melt: yes, burn: no',
				newSub: 'melt: no, burn: yes'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these changes makes a new substance?',
			choices: [
				{ text: 'Butter melting in a hot pan' },
				{ text: 'Water boiling in a kettle' },
				{ text: 'A matchstick burning', correct: true },
				{ text: 'Sugar dissolving in chai' }
			],
			explain:
				'Burning makes atoms swap partners and build new particles, such as carbon dioxide and water. Melting, boiling and dissolving only move the same particles around.'
		},
		{
			kind: 'number',
			question:
				'Two methane particles burn: $\\ce{2CH4 + 4O2 -> 2CO2 + 4H2O}$. How many hydrogen atoms end up in the water that is made?',
			answer: 8,
			unit: 'atoms',
			explain:
				'Each methane particle has 4 hydrogen atoms, so 2 × 4 = 8. No atom is lost, so all 8 end up in the 4 water particles (4 × 2 = 8).'
		}
	]
};

export default lesson;
