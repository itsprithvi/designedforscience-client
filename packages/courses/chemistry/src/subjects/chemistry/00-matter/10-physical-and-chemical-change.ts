import type { Entity, Tone } from '@dfs/engine';
import { burner, molecule, particleBox } from '@dfs/kit-chem-2d';
import { card, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/10-physical-and-chemical-change.md
 * Builds on what-is-chemistry (same particles vs new particles). The candle
 * is the kit's candle scaled 2.2 × about its base. Wax is drawn as a short
 * skeletal zigzag (real wax chains are ~25 carbons long, H atoms hidden).
 *
 * Check (python3): 2Mg + O2 → 2MgO: 2 Mg and 2 O on each side.
 */

type Entities = Record<string, Entity>;

// ── Steps 1 and 6: the candle ───────────────────────────────────────────────
const PARTS: [string, string, string, Tone, number, number][] = [
	// id, label, tag, tag tone, label y, arrow target y
	['c1', '1. solid wax melts', ': physical', 'blue', 255, 252],
	['c2', '2. liquid wax turns to vapour', ': physical', 'blue', 205, 236],
	['c3', '3. wax vapour burns', ': chemical', 'error', 150, 165]
];

function candle(tagged: boolean): Entities {
	const out: Entities = {
		candle: burner('candle', 230, 400, { flame: 1, scale: 2.2, origin: [230, 400] })
	};
	for (const [id, label, tag, tone, y, ty] of PARTS) {
		out[`${id}A`] = segment(320, y, 252, ty, { arrow: 'end', width: 2, tone: 'muted' });
		out[id] = text(330, y, tagged ? label + tag : label, {
			size: 18,
			anchor: 'start',
			...(tagged ? { tone } : {})
		});
	}
	if (tagged)
		out.bottom = text(400, 410, 'Only burning makes new substances: carbon dioxide and water', {
			size: 17,
			tone: 'result'
		});
	else {
		out.bottom = text(470, 410, 'Which of these make a new substance?', { size: 19 });
		out.q = text(700, 320, '?', { size: 64, tone: 'unknown' });
	}
	return out;
}

// ── Step 2: same or new ─────────────────────────────────────────────────────
const WAX = {
	els: ['C', 'C', 'C', 'C', 'C', 'C', 'C'],
	xy: [0, 0, 30, 18, 60, 0, 90, 18, 120, 0, 150, 18, 180, 0],
	bonds: [0, 1, 1, 1, 2, 1, 2, 3, 1, 3, 4, 1, 4, 5, 1, 5, 6, 1]
};

function sameOrNew(burn: boolean) {
	const out: Entities = {
		arrow: segment(350, 220, 450, 220, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(400, 198, burn ? 'burns' : 'heat', { size: 17, tone: 'accent' }),
		verdict: text(
			400,
			60,
			burn
				? 'New particles: a chemical change'
				: 'Same wax particles, only moved: a physical change',
			{ size: 19, tone: burn ? 'error' : 'blue' }
		)
	};
	if (!burn) {
		out.solid = particleBox(60, 110, 260, 220, { n: 20, r: 12, heat: 0, tone: 'given', seed: 4 });
		out.liquid = particleBox(480, 110, 260, 220, { n: 20, r: 12, heat: 1, tone: 'given', seed: 4 });
		out.capL = text(190, 370, 'solid wax', { size: 18 });
		out.capR = text(610, 370, 'liquid wax', { size: 18 });
	} else {
		out.wax = molecule(100, 190, WAX, { mode: 'skeletal' });
		out.o1 = molecule(130, 290, 'oxygen', { r: 14, spread: 0.6 });
		out.o2 = molecule(250, 290, 'oxygen', { r: 14, spread: 0.6 });
		out.co1 = molecule(540, 180, 'carbon-dioxide', { r: 14, spread: 0.6 });
		out.co2 = molecule(680, 180, 'carbon-dioxide', { r: 14, spread: 0.6 });
		out.h1 = molecule(540, 285, 'water', { r: 14, spread: 0.6 });
		out.h2 = molecule(680, 285, 'water', { r: 14, spread: 0.6 });
		out.capL = text(190, 370, 'wax + oxygen', { size: 18 });
		out.capR = text(610, 370, 'carbon dioxide + water', { size: 18 });
	}
	return {
		scene: { entities: out },
		metrics: burn
			? { newSub: 'yes', kind: 'chemical', undo: 'no' }
			: { newSub: 'no', kind: 'physical', undo: 'yes' }
	};
}

// ── Step 3: smashed ─────────────────────────────────────────────────────────
const SHARDS: number[][] = [
	[500, 360, 530, 340, 545, 362],
	[555, 330, 585, 322, 575, 350],
	[595, 362, 610, 338, 632, 360],
	[640, 340, 668, 330, 660, 356],
	[520, 318, 540, 300, 548, 322],
	[610, 312, 630, 300, 636, 320],
	[675, 365, 690, 345, 705, 366]
];

function smashed(revealed: boolean): Entities {
	const out: Entities = {
		bottle: polygon(
			[188, 120, 212, 120, 212, 175, 250, 210, 250, 380, 150, 380, 150, 210, 188, 175],
			{ tone: 'teal', fill: 0.2, width: 2.5 }
		),
		arrow: segment(300, 260, 420, 260, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(360, 238, 'dropped', { size: 17, tone: 'accent' })
	};
	SHARDS.forEach((pts, i) => {
		out[`s${i}`] = polygon(pts, { tone: 'teal', fill: 0.25, width: 2 });
	});
	if (revealed) {
		out.still = text(600, 220, 'every piece is still glass', { size: 19, tone: 'result' });
		out.still2 = text(600, 252, 'a physical change', { size: 18, tone: 'blue' });
	} else out.q = text(600, 230, '?', { size: 64, tone: 'unknown' });
	return out;
}

// ── Step 4: magnesium ───────────────────────────────────────────────────────
function magnesium(): Entities {
	return {
		ribbon: rect(120, 143, 150, 14, { tone: 'muted', fill: 0.8, width: 1.5 }),
		ribbonL: text(195, 190, 'magnesium ribbon', { size: 16 }),
		arrow: segment(290, 150, 390, 150, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(340, 128, 'burns', { size: 17, tone: 'accent' }),
		ash: polygon([430, 165, 450, 140, 475, 132, 495, 145, 510, 165], {
			tone: 'muted',
			fill: 0.3,
			width: 2
		}),
		ashL: text(470, 190, 'white ash', { size: 16 }),
		eq: text(400, 245, '$\\ce{2Mg + O2 -> 2MgO}$', { size: 24 }),
		props: table(
			125,
			290,
			[
				['', 'magnesium', 'white ash'],
				['looks', 'shiny grey metal', 'white powder'],
				['bend it', 'it bends', 'it crumbles'],
				['electricity', 'carries it', 'doesn’t']
			],
			{ colW: [150, 200, 200], rowH: 32, size: 16 }
		)
	};
}

// ── Step 5: sort ────────────────────────────────────────────────────────────
const SIX: [string, string][] = [
	['k_ghee', 'melting ghee'],
	['k_egg', 'frying an egg'],
	['k_crumple', 'crumpling paper'],
	['k_burn', 'burning paper'],
	['k_banana', 'a banana ripening'],
	['k_lolly', 'making ice lollies']
];
const CHEMICAL = ['k_egg', 'k_burn', 'k_banana'];

function sortCards(picked: Set<string>, revealed: boolean) {
	const e: Entities = { top: text(400, 70, 'Tap every chemical change', { size: 20 }) };
	SIX.forEach(([id, name], i) => {
		const on = revealed ? CHEMICAL.includes(id) : picked.has(id);
		e[id] = card([160, 400, 640][i % 3]!, i < 3 ? 150 : 270, name, {
			w: 210,
			h: 64,
			size: 17,
			...(on ? { tone: 'result' as const } : {})
		});
	});
	if (revealed)
		e.found = text(400, 370, 'Chemical: a new substance with new properties', {
			size: 19,
			tone: 'result'
		});
	return {
		scene: { entities: e },
		metrics: revealed
			? { newSub: 'egg, paper, banana', kind: 'chemical', undo: 'no' }
			: { newSub: '?', kind: '?', undo: '?' }
	};
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const cols: [string, string, Tone, number, string[]][] = [
		[
			'phys',
			'Physical change',
			'blue',
			220,
			['same particles, moved', 'no new substance', 'melting, dissolving, smashing']
		],
		[
			'chem',
			'Chemical change',
			'error',
			580,
			['atoms swap partners', 'a new substance', 'burning, cooking, rusting']
		]
	];
	const out: Entities = {};
	for (const [id, name, tone, x, lines] of cols) {
		out[id] = card(x, 110, name, { w: 280, h: 60, size: 20, tone });
		lines.forEach((l, i) => {
			out[`${id}${i}`] = text(x, 180 + i * 36, l, { size: 17, bold: false });
		});
	}
	out.eq = text(400, 360, '$\\ce{2Mg + O2 -> 2MgO}$', { size: 24 });
	return out;
}

const lesson: LessonInput = {
	id: 'physical-and-chemical-change',
	title: 'Physical and chemical changes',
	summary:
		'A burning candle melts, turns to vapour and burns, all at once. Only one of those makes a new substance. Learn the one test that always tells them apart.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['changes-of-state', 'pure-substances-and-mixtures'],
	metrics: [
		{ key: 'newSub', label: 'New substance?' },
		{ key: 'kind', label: 'Kind of change' },
		{ key: 'undo', label: 'Easy to undo?' }
	],
	goals: [
		{ text: 'Define physical and chemical changes by what happens to the particles', step: 2 },
		{ text: 'Explain why a change that is hard to undo can still be physical', step: 3 },
		{ text: 'Use new properties as proof that a new substance was made', step: 4 },
		{ text: 'Sort everyday changes into physical and chemical', step: 5 },
		{ text: 'Find both kinds of change in a burning candle', step: 6 }
	],
	steps: [
		{
			short: 'A candle',
			chapter: 'problem',
			title: 'Which parts of a burning candle make something new?',
			body: [
				'Light a candle and watch closely. The top of the candle melts into a little pool. The liquid wax creeps up the wick and turns into a gas, wax vapour. The vapour burns in the flame, and slowly the candle gets shorter.',
				'Three changes are happening at once. <b>Which of them make a new substance?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'In the first lesson of this module you saw that melting moves particles and burning makes new ones. Now you will learn to tell the two apart for any change.'
			},
			changes: ['+ a burning candle', '+ three changes, labelled'],
			metrics: { newSub: '?', kind: '?', undo: '?' },
			scene: { entities: candle(false) }
		},
		{
			short: 'Same or new',
			chapter: 'explore',
			title: 'Same particles, or new ones?',
			body: [
				'Switch between the two. When wax melts, the <b>same wax particles</b> only move out of their fixed places. No new substance is made: this is a <b>physical change</b>. Cool it, and you have solid wax again.',
				'When wax burns, its atoms <b>swap partners</b> with oxygen from the air and build new particles: carbon dioxide and water. A change that makes a new substance is a <b>chemical change</b>, also called a chemical reaction.'
			],
			callout: {
				kind: 'insight',
				text: 'Wax particles are long chains of carbon and hydrogen atoms. Drawn here, the chain is shortened and its hydrogen atoms are left out.'
			},
			changes: [
				'− the candle',
				'+ wax as particles, before and after',
				'+ switch: melting or burning'
			],
			metrics: sameOrNew(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'wax',
				label: 'Wax',
				value: 'melt',
				options: [
					{ value: 'melt', label: 'Melting wax' },
					{ value: 'burn', label: 'Burning wax' }
				]
			},
			scene: sameOrNew(false).scene,
			live: (v) => sameOrNew(String(v.wax) === 'burn')
		},
		{
			short: 'Smashed',
			chapter: 'predict',
			title: 'A smashed bottle can’t be fixed. Is it chemical?',
			body: [
				'A glass bottle slips and smashes into pieces. Nobody can put it back together the way it was. What kind of change is that?'
			],
			revealBody: [
				'It is a <b>physical change</b>. Each piece is still glass: just as hard, just as clear, made of exactly the same particles. Nothing new was made; the glass was only broken up.',
				'Cutting vegetables, tearing paper and grinding spices into powder are physical changes for the same reason.'
			],
			callout: {
				kind: 'warn',
				text: '“Can I undo it?” is only a clue, not the test. Some physical changes are hard to undo, like smashing a bottle. The real test is always: was a new substance made?'
			},
			changes: [
				'− the particles',
				'+ a bottle and its broken pieces',
				'~ (after you answer) still glass'
			],
			metrics: { newSub: '?', kind: '?', undo: 'no' },
			predict: {
				question: 'Smashing a glass bottle is…',
				choices: [
					{
						text: 'a chemical change, because it can’t be undone',
						hint: 'Look at the pieces: are they a new substance, or the same glass in smaller bits?'
					},
					{ text: 'a physical change, because the pieces are still glass', correct: true },
					{
						text: 'a chemical change, because the bottle is destroyed',
						hint: 'The bottle’s shape is gone, but is its substance? Each piece is still glass.'
					},
					{
						text: 'not a change at all',
						hint: 'Its shape changed a lot. The question is whether the substance changed.'
					}
				]
			},
			scene: { entities: smashed(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: smashed(true) },
							metrics: { newSub: 'no', kind: 'physical', undo: 'no' }
						}
					: {}
		},
		{
			short: 'Proof',
			chapter: 'prove',
			title: 'New properties prove a new substance',
			body: [
				'A teacher holds a strip of magnesium ribbon in tongs and lights it. It burns with a dazzling white light and leaves a <b>white powder</b>.',
				'Compare them. The metal is shiny, bends and carries electricity. The powder is white, crumbles and doesn’t carry electricity. <b>New properties mean a new substance</b>: magnesium has joined with oxygen from the air to make magnesium oxide. Count the atoms: 2 magnesium and 2 oxygen on each side of the arrow.'
			],
			callout: {
				kind: 'tip',
				text: 'Never look straight at burning magnesium: the light is bright enough to hurt your eyes. It is a demonstration for a teacher, with tongs and a heatproof mat.'
			},
			changes: [
				'− bottle and pieces',
				'+ magnesium burning to white ash',
				'+ the equation',
				'+ property table'
			],
			metrics: { newSub: 'yes', kind: 'chemical', undo: 'no' },
			scene: { entities: magnesium() }
		},
		{
			short: 'Sort them',
			chapter: 'explore',
			title: 'Which changes are chemical?',
			body: [
				'Tap every <b>chemical change</b>. For each one, ask: is there a new substance, with new properties, at the end?'
			],
			revealBody: [
				'A fried egg turns white and firm, with a new taste. Burnt paper becomes ash and smoke. A ripe banana is sweet and soft because its starch has become sugars. Melted ghee, crumpled paper and ice lollies are the same substances in a new shape or state.'
			],
			changes: [
				'− magnesium, equation and table',
				'+ six everyday changes',
				'~ cards light up as you tap them'
			],
			metrics: sortCards(new Set(), false).metrics,
			interact: {
				kind: 'tap',
				key: 'chg',
				label: 'changes',
				targets: SIX.map((s) => s[0]),
				mode: 'many',
				answer: CHEMICAL,
				hints: [
					{
						targets: ['k_ghee'],
						text: 'Let it cool and it sets back into ghee: the same substance.'
					},
					{
						targets: ['k_crumple'],
						text: 'Crumpled paper is still paper. Only its shape changed.'
					},
					{
						targets: ['k_lolly'],
						text: 'Freezing only fixes the particles in place. A lolly melts back into the same juice.'
					}
				]
			},
			scene: sortCards(new Set(), false).scene,
			live: (v) => sortCards(new Set(tapped(v.chg)), v.revealed === true)
		},
		{
			short: 'Back to the candle',
			chapter: 'insight',
			title: 'A candle: two physical changes, one chemical',
			body: [
				'Now you can answer the candle question. Melting is a change of state, and so is liquid wax turning to vapour: <b>physical changes</b>. The wax particles are the same, only moved.',
				'Burning is the <b>chemical change</b>: wax vapour and oxygen become carbon dioxide and water vapour, invisible gases that drift away. That is why the candle gets shorter.'
			],
			callout: {
				kind: 'tip',
				text: 'Hold a cold, dry glass a safe distance above a candle flame and it mists up: some of the water made by the burning wax condenses on it.'
			},
			changes: [
				'− the cards',
				'+ the candle again',
				'~ each change is tagged physical or chemical'
			],
			metrics: { newSub: 'burning only', kind: 'both', undo: 'melting: yes; burning: no' },
			scene: { entities: candle(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>physical change</b> makes no new substance: the same particles are only moved, as in melting, dissolving, boiling or breaking.</li><li>A <b>chemical change</b> (a chemical reaction) makes a new substance: atoms swap partners to build new particles.</li><li>New properties, such as a new colour, feel or behaviour, prove that a new substance was made.</li><li>“Can I undo it?” is a clue, not the test: a smashed bottle is still glass.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the substances that can’t be broken down into anything simpler, the elements.'
			},
			changes: ['− the candle', '+ physical and chemical changes side by side'],
			metrics: {
				newSub: 'chemical only',
				kind: 'physical or chemical',
				undo: 'a clue, not the test'
			},
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is a chemical change?',
			choices: [
				{ text: 'Chopping onions' },
				{ text: 'Boiling water for chai' },
				{ text: 'Baking a cake', correct: true },
				{ text: 'Dissolving salt in water' }
			],
			explain:
				'Baking turns the batter into a new substance with a new taste and texture, and you can’t get the batter back. The others make no new substance.'
		},
		{
			kind: 'choice',
			question:
				'Riya says: “Ice melting is a chemical change, because the ice disappears.” What is wrong?',
			choices: [
				{ text: 'Nothing: melting is a chemical change' },
				{ text: 'The water particles are the same, so it is a physical change', correct: true },
				{ text: 'Melting is chemical only above 0 °C' },
				{ text: 'Ice disappears only when it burns' }
			],
			explain:
				'Melting only moves the same $\\ce{H2O}$ particles out of their fixed places. No new substance is made.'
		}
	]
};

export default lesson;
