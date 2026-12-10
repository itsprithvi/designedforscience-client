import type { Entity, Tone } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { chart, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/07-solutions-and-solubility.md
 * Drawing style from the earlier 00-matter lessons: water particles blue,
 * the dissolving substance orange (accent). Salt particles s0…s8 keep their
 * ids as they leave the crystal for gaps between the water particles.
 *
 * Numbers (python3): salt dissolves 35.9 g per 100 g water at 20 °C (about
 * 36 g) and 39.2 g at 100 °C (about 39 g); sugar about 202 g at 20 °C (about
 * 200 g) and 487 g at 100 °C (about 490 g). Salt melts at 801 °C.
 * 100 + 10 = 110 g. 200 g water: 2 × 36 = 72 g; 72 ÷ 6 g per teaspoon = 12.
 * 250 g: 2.5 × 36 = 90 g. Slider 0–48 g in 4 g steps (36 = 9 × 4).
 */

type Entities = Record<string, Entity>;

const SALT = '#f2f2f2';

// ── Step 1 ──────────────────────────────────────────────────────────────────
function twoGlasses(): Entities {
	return {
		top: text(400, 60, 'Stirring teaspoons of salt into a glass of water (200 g)', { size: 18 }),
		gA: glass('beaker', 200, 330, {
			w: 150,
			h: 170,
			fill: 0.7,
			liquid: 'blue',
			label: 'teaspoons 1 to 11: vanish'
		}),
		gB: glass('beaker', 560, 330, {
			w: 150,
			h: 170,
			fill: 0.7,
			liquid: 'blue',
			solid: 0.07,
			solidColor: SALT,
			label: 'teaspoon 13: stays at the bottom'
		}),
		q: text(380, 230, '?', { size: 72, tone: 'unknown' })
	};
}

// ── Step 2: dissolving as particles ─────────────────────────────────────────
const jit = (i: number, k: number) => {
	const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return v - Math.floor(v) - 0.5;
};

const CRYSTAL: [number, number][] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) CRYSTAL.push([229 + c * 21, 352 - r * 21]);

/** Gaps between four water particles where a loose salt particle can sit. */
const GAPS: [number, number][] = [
	[6, 0],
	[2, 1],
	[8, 1],
	[0, 0],
	[5, 2],
	[7, 3],
	[1, 3],
	[4, 3],
	[3, 4]
].map(([c, r], i) => [90 + c! * 36 + 18 + jit(i, 7) * 3, 350 - r! * 36 - 18 + jit(i, 8) * 3]);

/** Salt particles leave the crystal top row first. */
const LEAVE_ORDER = [6, 7, 8, 3, 4, 5, 0, 1, 2];

const WATER: [number, number][] = [];
for (let r = 0; r < 5; r++)
	for (let c = 0; c < 10; c++) {
		const i = r * 10 + c;
		const p: [number, number] = [90 + c * 36 + jit(i, 1) * 4, 350 - r * 36 + jit(i, 2) * 4];
		if (CRYSTAL.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > 23)) WATER.push(p);
	}

function dissolving(stops: number, ox = 0): Entities {
	const out: Entities = {
		box: polygon([ox + 60, 80, ox + 60, 370, ox + 440, 370, ox + 440, 80], {
			open: true,
			fill: 0,
			width: 2.5
		})
	};
	WATER.forEach(([x, y], i) => {
		out[`w${i}`] = counter(ox + x, y, { r: 12, tone: 'blue' });
	});
	const gone = Math.max(0, Math.min(3, stops)) * 3;
	LEAVE_ORDER.forEach((s, k) => {
		const [x, y] = k < gone ? GAPS[k]! : CRYSTAL[s]!;
		out[`s${s}`] = counter(ox + x, y, { r: 10, tone: 'accent' });
	});
	return out;
}

function knockedLoose(stops: number) {
	return {
		scene: {
			entities: {
				...dissolving(stops),
				n1: text(615, 150, 'salt: the solute', { size: 20, tone: 'accent' }),
				n2: text(615, 200, 'water: the solvent', { size: 20, tone: 'blue' }),
				n3: text(615, 250, 'salt water: a solution', { size: 20, tone: 'result' }),
				left: text(615, 330, `salt particles loose: ${Math.min(3, stops) * 3} of 9`, {
					size: 17,
					bold: false
				})
			}
		}
	};
}

// ── Step 3: kitchen scales ──────────────────────────────────────────────────
function scale(id: string, cx: number, reading: string, tone?: Tone): Entities {
	return {
		[`${id}P`]: rect(cx - 80, 330, 160, 12, { tone: 'muted', fill: 0.6, width: 2 }),
		[`${id}B`]: rect(cx - 70, 342, 140, 56, { tone: 'muted', fill: 0.2, width: 2 }),
		[`${id}R`]: text(cx, 370, reading, { size: 20, ...(tone ? { tone } : {}) })
	};
}

function weighing(revealed: boolean): Entities {
	const out: Entities = {
		...scale('sA', 150, '100 g'),
		...scale('sB', 360, '10 g'),
		...scale('sC', 620, revealed ? '110 g' : '? g', revealed ? 'result' : 'unknown'),
		bA: glass('beaker', 150, 330, { fill: 0.6, liquid: 'blue' }),
		heap: polygon([320, 330, 345, 306, 375, 304, 400, 330], { tone: 'muted', fill: 0.35 }),
		bC: glass('beaker', 620, 330, { fill: 0.62, liquid: 'blue' }),
		lA: text(150, 175, 'water', { size: 17 }),
		lB: text(360, 270, 'salt', { size: 17 }),
		lC: text(620, 175, 'salt water', { size: 17 }),
		arrow: segment(430, 290, 520, 290, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(475, 270, 'stir in', { size: 16, tone: 'accent' })
	};
	if (revealed)
		out.still = text(400, 90, 'Every salt particle is still there', { size: 20, tone: 'result' });
	return out;
}

// ── Step 4: dissolving vs melting ───────────────────────────────────────────
function notMelting(): Entities {
	return {
		dT: text(200, 100, 'dissolving', { size: 22 }),
		dS: text(200, 132, 'salt + water, no heating needed', { size: 16, bold: false }),
		cup: glass('beaker', 200, 360, { fill: 0.6, liquid: 'blue' }),
		dTemp: text(200, 195, '25 °C', { size: 22, tone: 'blue' }),
		mT: text(590, 100, 'melting', { size: 22 }),
		mS: text(590, 132, 'salt on its own, very hot', { size: 16, bold: false }),
		flame: burner('bunsen', 590, 420, { flame: 1, air: true }),
		pot: polygon([548, 200, 632, 200, 616, 248, 564, 248], {
			tone: 'muted',
			fill: 0.3,
			width: 2.5
		}),
		melt: polygon([553, 214, 627, 214, 616, 246, 564, 246], {
			tone: 'accent',
			fill: 0.85,
			width: 0
		}),
		mTemp: text(700, 225, '801 °C', { size: 22, tone: 'accent' })
	};
}

// ── Step 5: saturated ───────────────────────────────────────────────────────
const M = { x: 470, y: 110, w: 50, h: 240, max: 48 };
const my = (g: number) => M.y + M.h - (g / M.max) * M.h;

function saturating(added: number) {
	const g = Math.max(0, Math.min(48, Math.round(added / 4) * 4));
	const dissolved = Math.min(36, g);
	const extra = g - dissolved;
	const out: Entities = {
		cup: glass('beaker', 220, 360, {
			w: 180,
			h: 200,
			fill: 0.7,
			liquid: 'blue',
			solid: extra * 0.006,
			solidColor: SALT,
			label: '100 g of water at 20 °C'
		}),
		meter: rect(M.x, M.y, M.w, M.h, { fill: 0, width: 2 }),
		level: rect(M.x, my(dissolved), M.w, Math.max(0.01, M.h * (dissolved / M.max)), {
			tone: 'accent',
			fill: 0.55,
			width: 0
		}),
		limit: segment(M.x - 12, my(36), M.x + M.w + 12, my(36), {
			dashed: true,
			width: 2,
			tone: 'error'
		}),
		limitL: text(M.x + M.w + 20, my(36), 'limit: 36 g', {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		meterL: text(M.x + M.w / 2, 378, 'dissolved', { size: 16 }),
		r1: text(570, 240, `added: ${g} g`, { size: 18, anchor: 'start' }),
		r2: text(570, 275, `dissolved: ${dissolved} g`, { size: 18, anchor: 'start' }),
		r3: text(570, 310, `at the bottom: ${extra} g`, { size: 18, anchor: 'start' })
	};
	if (g >= 36)
		out.sat = text(570, 350, 'saturated!', { size: 22, anchor: 'start', tone: 'result' });
	return {
		scene: { entities: out },
		metrics: { parts: 'salt in water', mass: '110 g', limit: g >= 36 ? '36 g' : '?' }
	};
}

// ── Step 6: scaling ─────────────────────────────────────────────────────────
function scaling(revealed: boolean): Entities {
	const lines = [
		'100 g of water: 36 g of salt',
		'200 g of water: 2 × 36 = 72 g',
		'1 teaspoon of salt ≈ 6 g',
		'72 ÷ 6 = 12 teaspoons'
	];
	if (revealed) lines.push('250 g: 2.5 × 36 = 90 g');
	return {
		b1: glass('beaker', 140, 330, { fill: 0.55, liquid: 'blue' }),
		b2: glass('beaker', 340, 330, { w: 150, h: 170, fill: 0.62, liquid: 'blue' }),
		l1: text(140, 358, '100 g of water', { size: 16 }),
		l1b: text(140, 384, 'holds 36 g of salt', { size: 16, bold: false }),
		l2: text(340, 358, '200 g of water', { size: 16 }),
		l2b: text(340, 384, 'holds 72 g', { size: 16, bold: false }),
		work: panel(450, 110, 320, lines, {
			title: 'Scaling',
			size: 16,
			highlight: revealed ? 4 : 3
		})
	};
}

// ── Step 7: solubility chart ────────────────────────────────────────────────
function solubility(hot: boolean) {
	const vals = hot ? [39, 490, 0] : [36, 200, 0];
	return {
		scene: {
			entities: {
				bars: chart(120, 110, 480, 250, ['salt', 'sugar', 'sand'], [vals], {
					max: 600,
					ticks: 100,
					yLabel: 'grams per 100 g of water',
					catTones: ['muted', 'accent', 'given'],
					marks: hot ? ['39 g', 'about 490 g', '0 g'] : ['36 g', 'about 200 g', '0 g']
				}),
				tT: text(700, 200, hot ? '100 °C' : '20 °C', { size: 30, tone: hot ? 'error' : 'blue' }),
				tL: text(700, 240, hot ? 'hot water' : 'cool water', { size: 18 })
			}
		},
		metrics: {
			parts: 'salt, sugar, sand in water',
			mass: '110 g',
			limit: hot ? '39 g (hot water)' : '36 g'
		}
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...dissolving(3),
		cap: text(250, 400, 'solute + solvent → solution', { size: 18 }),
		k1: text(615, 160, 'mass is never lost', { size: 19 }),
		k2: text(615, 220, 'saturated: can’t take more', { size: 19 }),
		k3: text(615, 280, 'salt at 20 °C: 36 g per 100 g', { size: 17 })
	};
}

const KNOWN = { parts: 'salt in water', mass: '110 g', limit: '36 g' };

const lesson: LessonInput = {
	id: 'solutions-and-solubility',
	title: 'Dissolving: solute, solvent, solution',
	summary:
		'Stir salt into a glass of water and it vanishes, until about the twelfth teaspoon sits stubbornly at the bottom. What is dissolving, and why does it stop?',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['pure-substances-and-mixtures', 'diffusion'],
	metrics: [
		{ key: 'parts', label: 'Solute + solvent' },
		{ key: 'mass', label: 'Mass of solution' },
		{ key: 'limit', label: 'Salt in 100 g water' }
	],
	goals: [
		{
			text: 'Describe dissolving as solvent particles knocking solute particles loose, and name the solute, solvent and solution',
			step: 2
		},
		{ text: 'Show that no mass is lost when something dissolves', step: 3 },
		{ text: 'Tell dissolving apart from melting', step: 4 },
		{ text: 'Say what a saturated solution and solubility are', step: 5 },
		{ text: 'Use a solubility to work out how much will dissolve in any amount of water', step: 6 },
		{ text: 'Compare solubilities and say how hot water changes them', step: 7 }
	],
	steps: [
		{
			short: 'Twelve spoons',
			chapter: 'problem',
			title: 'Where does the salt go, and why does it stop?',
			body: [
				'Stir a teaspoon of salt into a glass of water. It vanishes. Add another, and another: they vanish too.',
				'But at about the twelfth teaspoon, the salt <b>stops vanishing</b>. However long you stir, the extra salt sits at the bottom. Where did the first salt go, and why does it stop?'
			],
			callout: {
				kind: 'concept',
				text: 'You met particles spreading on their own (diffusion) and uniform mixtures. Dissolving puts the two together.'
			},
			changes: [
				'+ a glass where the salt vanishes',
				'+ a glass with salt at the bottom',
				'+ the question'
			],
			metrics: { parts: '?', mass: '?', limit: '?' },
			scene: { entities: twoGlasses() }
		},
		{
			short: 'Knocked loose',
			chapter: 'explore',
			title: 'Water particles knock the salt apart',
			body: [
				'Drag the slider. Moving water particles bump into the crystal and <b>knock salt particles loose</b>, one by one. The loose salt particles then wander off between the water particles, as in diffusion, until they are spread evenly.',
				'The substance that dissolves (salt) is the <b>solute</b>. The liquid it dissolves in (water) is the <b>solvent</b>. The uniform mixture they make is a <b>solution</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Stirring and warming help, because they move the loose particles away faster and bring fresh water to the crystal.'
			},
			changes: [
				'− the two glasses',
				'+ water particles and a salt crystal',
				'+ solute, solvent, solution',
				'+ slider: stirring'
			],
			metrics: { parts: 'salt in water', mass: '?', limit: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'stir', label: 'Stirring', min: 0, max: 3, step: 1, value: 0 }]
			},
			scene: knockedLoose(0).scene,
			live: (v) => knockedLoose(Math.round(Number(v.stir) || 0))
		},
		{
			short: 'Weigh it',
			chapter: 'predict',
			title: '100 g of water plus 10 g of salt weighs…?',
			body: [
				'A beaker of water weighs 100 g on a kitchen scale (not counting the beaker). You stir in 10 g of salt until it has all dissolved. What does the salt water weigh now?'
			],
			revealBody: [
				'It weighs <b>110 g</b>. The salt hasn’t gone anywhere. Its particles are spread out between the water particles, far too small to see, but every one of them is still there and still has its mass.',
				'You can prove it: leave the salt water in the sun until the water evaporates, and 10 g of salt is left behind.'
			],
			callout: {
				kind: 'warn',
				text: 'Dissolved does not mean disappeared. Mass is never lost when something dissolves: mass of solution = mass of solute + mass of solvent.'
			},
			changes: [
				'− the particles',
				'+ water, salt and the solution on three scales',
				'~ (after you answer) the reading: 110 g'
			],
			metrics: { parts: 'salt in water', mass: '?', limit: '?' },
			predict: {
				question: '100 g of water + 10 g of dissolved salt weighs…',
				choices: [
					{
						text: '100 g: the dissolved salt weighs nothing',
						hint: 'The water tastes salty, so the salt particles are still in it. Do particles lose their mass when they spread out?'
					},
					{
						text: 'a bit less than 110 g: dissolving makes it lighter',
						hint: 'Nothing escapes from the glass when salt dissolves. Count the particles: all of them are still in the beaker.'
					},
					{ text: '110 g', correct: true },
					{
						text: 'more than 110 g',
						hint: 'Nothing new was added. Only the salt and the water are in the beaker.'
					}
				]
			},
			scene: { entities: weighing(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: weighing(true) },
							metrics: { parts: 'salt in water', mass: '110 g', limit: '?' }
						}
					: {}
		},
		{
			short: 'Not melting',
			chapter: 'insight',
			title: 'Dissolving is not melting',
			body: [
				'When salt <b>dissolves</b>, two substances are involved: water particles pull the salt particles apart and carry them off. It happens in cool water, with no heating.',
				'When salt <b>melts</b>, only salt is involved. You have to heat it to 801 °C, so hot it glows, before its particles shake free of each other and the salt becomes a liquid.'
			],
			callout: {
				kind: 'warn',
				text: 'People often say sugar “melts” in tea. It dissolves. Melting needs one substance and enough heat; dissolving needs a solute and a solvent.'
			},
			changes: ['− the scales', '+ salt dissolving at 25 °C', '+ salt melting at 801 °C'],
			metrics: { parts: 'salt in water', mass: '110 g', limit: '?' },
			scene: { entities: notMelting() }
		},
		{
			short: 'Full up',
			chapter: 'explore',
			title: 'A saturated solution can’t take any more',
			body: [
				'Drag the slider to add salt to 100 g of water at room temperature (20 °C). Up to 36 g, every grain dissolves. After that, the extra salt <b>stays at the bottom</b>, however much you stir.',
				'A solution that can’t dissolve any more of the solute is <b>saturated</b>. The most that dissolves in 100 g of solvent at a given temperature is the <b>solubility</b>: for salt in water at 20 °C, about 36 g.'
			],
			callout: {
				kind: 'insight',
				text: 'In a saturated solution particles still leave the crystal at the bottom, but just as many stick back on, so the amount dissolved stays the same.'
			},
			changes: [
				'− burner and molten salt',
				'+ 100 g of water',
				'+ dissolved-salt meter',
				'+ slider: salt added'
			],
			metrics: saturating(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'salt', label: 'Salt added (g)', min: 0, max: 48, step: 4, value: 0 }]
			},
			scene: saturating(0).scene,
			live: (v) => saturating(Number(v.salt) || 0)
		},
		{
			short: 'Scale it up',
			chapter: 'derive',
			title: 'Twice the water dissolves twice the salt',
			body: [
				'Each bit of water can hold only so much salt, so <b>twice the water holds twice the salt</b>. A glass of 200 g of water holds 2 × 36 = 72 g.',
				'A teaspoon of salt is about 6 g, and 72 ÷ 6 = 12. That is why the salt stopped vanishing at about the twelfth teaspoon.',
				'How much salt can 250 g of water at 20 °C dissolve?'
			],
			revealBody: ['250 g is 2.5 times 100 g, so it holds 2.5 × 36 = <b>90 g</b> of salt.'],
			changes: [
				'− the meter',
				'+ 100 g and 200 g of water',
				'+ scaling panel',
				'~ (after you answer) the 250 g line'
			],
			metrics: KNOWN,
			interact: {
				kind: 'input',
				prompt: 'Salt that 250 g of water can dissolve (g)',
				answer: 90,
				tolerance: 0.5,
				hints: [
					{ values: [36], text: 'That is for 100 g of water. 250 g is 2.5 times as much.' },
					{ values: [72], text: 'That is for 200 g of water. You have 250 g.' }
				],
				otherHint: 'Multiply 36 g by 250 ÷ 100.'
			},
			scene: { entities: scaling(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: scaling(true) } } : {})
		},
		{
			short: 'Hot and cold',
			chapter: 'explore',
			title: 'Each solute has its own solubility',
			body: [
				'Switch between cool and hot water. Every solute has its own solubility. About 200 g of sugar dissolves in 100 g of cool water, but only 36 g of salt. Sand doesn’t dissolve at all: it is <b>insoluble</b>.',
				'In hot water, more than twice as much sugar dissolves, about 490 g. That is how a cook makes thick chashni (sugar syrup). But hot water dissolves <b>only a little more salt</b>: 39 g instead of 36 g.'
			],
			callout: {
				kind: 'tip',
				text: 'Water is not the only solvent. Nail-polish remover dissolves nail polish, which water can’t touch.'
			},
			changes: [
				'− beakers and panel',
				'+ solubility chart for salt, sugar and sand',
				'+ switch: cool or hot water'
			],
			metrics: solubility(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'water',
				label: 'Water',
				value: 'cool',
				options: [
					{ value: 'cool', label: 'Cool water (20 °C)' },
					{ value: 'hot', label: 'Hot water (100 °C)' }
				]
			},
			scene: solubility(false).scene,
			live: (v) => solubility(String(v.water) === 'hot')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Dissolving: solvent particles knock <b>solute</b> particles loose and they spread out evenly, making a <b>solution</b>.</li><li>Nothing is lost: mass of solution = mass of solute + mass of <b>solvent</b>.</li><li>Dissolving is not melting: it needs a solute and a solvent, not great heat.</li><li>A <b>saturated</b> solution can’t dissolve any more. The most that dissolves in 100 g of solvent is the <b>solubility</b> (salt at 20 °C: about 36 g).</li><li>Twice the solvent dissolves twice as much; hot water dissolves much more sugar but only a little more salt.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do you get the salt, or the pure water, back out of salt water?'
			},
			changes: ['− the chart', '+ the finished solution', '+ three rules'],
			metrics: KNOWN,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You stir 50 g of salt into 100 g of water at 20 °C (solubility about 36 g). What happens?',
			choices: [
				{ text: 'All 50 g dissolves if you stir long enough' },
				{ text: 'About 36 g dissolves and about 14 g stays at the bottom', correct: true },
				{ text: 'None of it dissolves' },
				{ text: 'The salt melts into the water' }
			],
			explain:
				'100 g of water at 20 °C can hold only about 36 g of salt. Then the solution is saturated, and the other 14 g stays undissolved.'
		},
		{
			kind: 'number',
			question:
				'You dissolve 30 g of sugar in 200 g of water to make sherbet. What is the mass of the sherbet?',
			answer: 230,
			unit: 'g',
			explain: 'Nothing is lost when sugar dissolves: $200 + 30 = 230$ g.'
		}
	]
};

export default lesson;
