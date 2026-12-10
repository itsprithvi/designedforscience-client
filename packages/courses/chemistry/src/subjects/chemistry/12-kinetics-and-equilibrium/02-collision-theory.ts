import type { Entity } from '@dfs/engine';
import { energyProfile, molecule } from '@dfs/kit-chem-2d';
import { counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/02-collision-theory.md
 * Collisions per second for one N2 molecule in air at 25 °C:
 * mean speed √(8kT/πm) = 475 m/s, z = √2·π·d²·v·n = 7.1 × 10⁹ s⁻¹ (d = 0.37 nm).
 * Fraction of collisions with E ≥ Ea ≈ e^(−Ea/RT): Ea = 50 kJ/mol, 298 K → 1.7 × 10⁻⁹
 * ("about 2 in a billion"). Model reaction CO + NO2 → CO2 + NO (C 1, N 1, O 3 each side).
 * Energy explorer: illustrative Ea = 60 kJ/mol, ΔH = −30 kJ/mol.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{CO + NO2 -> CO2 + NO}$';

// ── step 1: a match in air ──────────────────────────────────────────────────
const AIR: [string, number, number, number][] = [
	['oxygen', 110, 120, 20],
	['nitrogen', 250, 105, -30],
	['nitrogen', 120, 360, 60],
	['oxygen', 260, 370, -10],
	['nitrogen', 420, 140, 80],
	['oxygen', 430, 350, 30]
];

function matchScene(): Entities {
	const e: Entities = {
		stick: rect(80, 240, 230, 16, { tone: 'given', fill: 0.7 }),
		head: counter(330, 248, { r: 22, tone: 'error' }),
		headL: text(195, 285, 'match', { size: 15, tone: 'muted' })
	};
	AIR.forEach(([name, x, y, a], i) => {
		e[`air${i}`] = molecule(x, y, name as 'oxygen' | 'nitrogen', { r: 11, angle: a });
		const dx = 330 - x;
		const dy = 248 - y;
		const d = Math.hypot(dx, dy);
		e[`hit${i}`] = segment(
			x + (dx / d) * 32,
			y + (dy / d) * 32,
			x + (dx / d) * 75,
			y + (dy / d) * 75,
			{
				width: 2,
				arrow: 'end',
				tone: 'muted'
			}
		);
	});
	e.f1 = text(625, 150, 'Each air molecule is hit', { size: 17 });
	e.f2 = text(625, 180, 'about 7 billion times a second', { size: 17 });
	e.q = text(625, 260, 'So why no flame?', { size: 20, tone: 'unknown' });
	return e;
}

// ── step 2: a reaction is a rearrangement ───────────────────────────────────
// atoms: 0 C, 1 O (of CO), 2 N, 3 O (stays on N), 4 O (moves to C)
const RX: Record<string, { xy: number[]; bonds: number[]; note: string }> = {
	before: {
		xy: [-150, 10, -205, 10, 140, 0, 175, -40, 90, 10],
		bonds: [0, 1, 3, 2, 3, 2, 2, 4, 1, 0, 4, 0],
		note: 'two molecules fly towards each other'
	},
	hit: {
		xy: [30, 10, -25, 10, 140, 0, 175, -40, 85, 10],
		bonds: [0, 1, 3, 2, 3, 2, 2, 4, 0.5, 0, 4, 0.5],
		note: 'they collide: one bond breaks, one forms'
	},
	after: {
		xy: [-130, 10, -185, 10, 190, 0, 225, -40, -75, 10],
		bonds: [0, 1, 2, 2, 3, 2, 2, 4, 0, 0, 4, 2],
		note: 'new molecules fly apart'
	}
};

function rearrange(stage: string) {
	const s = RX[stage] ? stage : 'before';
	const r = RX[s]!;
	return {
		scene: {
			entities: {
				rx: molecule(
					400,
					200,
					{ els: ['C', 'O', 'N', 'O', 'O'], xy: r.xy, bonds: r.bonds },
					{ r: 18 }
				),
				eq: text(400, 330, EQ, { size: 20 }),
				note: text(400, 85, r.note, { size: 18, tone: s === 'hit' ? 'accent' : 'ink' }),
				keyC: text(400, 390, 'grey: carbon   red: oxygen   blue: nitrogen', {
					size: 15,
					tone: 'muted'
				})
			}
		},
		metrics: { hits: 'needed', energy: '?', way: '?' }
	};
}

// ── step 3: how many hits work? ─────────────────────────────────────────────
function howMany(revealed: boolean) {
	const e: Entities = {
		stick: rect(80, 240, 230, 16, { tone: 'given', fill: 0.7 }),
		head: counter(330, 248, { r: 22, tone: 'error' }),
		headL: text(195, 285, 'match', { size: 15, tone: 'muted' }),
		n1: text(600, 130, 'hits each second:', { size: 17 }),
		n2: text(600, 170, 'about 7 000 000 000', { size: 22, tone: 'blue' }),
		n3: text(600, 250, 'hits that make it burn:', { size: 17 }),
		n4: text(600, 290, revealed ? 'almost none' : '?', {
			size: 22,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) e.n5 = text(600, 360, 'Two hurdles stand in the way', { size: 17, tone: 'accent' });
	return {
		scene: { entities: e },
		metrics: { hits: '7 billion/s', energy: '?', way: '?' }
	};
}

// ── step 4: hard enough? (energy explorer) ──────────────────────────────────
const EA = 60;
/** Progress along the rising side where the profile reaches energy E (0 ≤ E ≤ EA). */
function climb(E: number) {
	const a = 0.18;
	const m = 0.5;
	const t = Math.acos(1 - (2 * E) / EA) / Math.PI;
	return a + (m - a) * t;
}

function energy(ERaw: number) {
	const E = Math.min(100, Math.max(0, Math.round(ERaw / 10) * 10));
	const ok = E >= EA;
	const X0 = 90;
	const W = 400;
	const Y0 = 70;
	const H = 300;
	const ey = Y0 + H - ((E + 70) / 170) * H;
	return {
		scene: {
			entities: {
				prof: energyProfile(X0, Y0, W, H, {
					min: -70,
					max: 100,
					reactants: 0,
					products: -30,
					peak: EA,
					showEa: true,
					eaLabel: '$E_a$',
					progress: ok ? 0.9 : E === 0 ? 0.1 : climb(E)
				}),
				rL: text(150, 266, '$\\ce{CO + NO2}$', { size: 15 }),
				pL: text(450, 319, '$\\ce{CO2 + NO}$', { size: 15 }),
				lvl: segment(X0 + 4, ey, X0 + W * 0.32, ey, { width: 2.5, tone: 'blue', dashed: true }),
				o1: text(640, 130, `collision energy: ${E} kJ/mol`, { size: 17 }),
				o2: text(640, 190, ok ? 'over the hill: they react' : 'not enough: they bounce apart', {
					size: 18,
					tone: ok ? 'result' : 'error'
				}),
				o3: text(640, 260, 'blue dot = the colliding pair', { size: 15, tone: 'muted' })
			}
		},
		metrics: { hits: 'yes', energy: ok ? `${E} ≥ 60: yes` : `${E} < 60: no`, way: '?' }
	};
}

// ── step 5: right way round? ────────────────────────────────────────────────
function orient(which: string) {
	const good = which !== 'oFirst';
	return {
		scene: {
			entities: {
				co: molecule(
					250,
					210,
					{ els: ['C', 'O'], xy: [0, 0, -55, 0], bonds: [0, 1, 3] },
					{
						r: 18,
						angle: good ? 0 : 180
					}
				),
				no2: molecule(
					470,
					210,
					{ els: ['N', 'O', 'O'], xy: [50, 0, 85, -40, 0, 0], bonds: [0, 1, 2, 0, 2, 1] },
					{
						r: 18
					}
				),
				go: segment(300, 260, 400, 260, { width: 2.5, arrow: 'end', tone: 'muted' }),
				o1: text(400, 90, good ? 'C hits the O of $\\ce{NO2}$' : 'O hits the O of $\\ce{NO2}$', {
					size: 18
				}),
				o2: text(
					400,
					330,
					good ? 'the O can jump across: reaction' : 'nothing to grab: they bounce apart',
					{
						size: 18,
						tone: good ? 'result' : 'error'
					}
				),
				o3: text(400, 380, 'same energy in both collisions', { size: 15, tone: 'muted' })
			}
		},
		metrics: { hits: 'yes', energy: 'yes', way: good ? 'yes' : 'no' }
	};
}

// ── step 6: the three conditions together ───────────────────────────────────
function funnel(): Entities {
	return {
		b1: rect(40, 80, 360, 50, { tone: 'blue', fill: 0.35 }),
		b1L: text(220, 105, 'collisions: 1 000 000 000', { size: 16 }),
		b2: rect(120, 175, 200, 50, { tone: 'accent', fill: 0.4 }),
		b2L: text(220, 200, 'hard enough: 2', { size: 16 }),
		b3: rect(160, 270, 120, 50, { tone: 'result', fill: 0.5 }),
		b3L: text(220, 295, 'react: 1', { size: 16 }),
		d1: segment(220, 132, 220, 170, { width: 2, arrow: 'end', tone: 'muted' }),
		d2: segment(220, 227, 220, 265, { width: 2, arrow: 'end', tone: 'muted' }),
		cap: text(220, 360, '$E_a$ = 50 kJ/mol, 25 °C, half the right way', {
			size: 15,
			tone: 'muted'
		}),
		work: panel(
			430,
			70,
			345,
			[
				'1. the particles must collide',
				'2. with energy $\\geq E_a$',
				'3. the right way round',
				'rate = how often they collide',
				'× fraction hard enough',
				'× fraction the right way round'
			],
			{ title: 'Collision theory', size: 16, lineH: 42, highlight: 4 }
		)
	};
}

// ── step 7: strike the match ────────────────────────────────────────────────
function strike(): Entities {
	return {
		prof: energyProfile(90, 70, 360, 300, {
			min: -130,
			max: 100,
			reactants: 0,
			products: -80,
			peak: 60,
			showEa: true,
			showDH: true,
			eaLabel: '$E_a$',
			dhLabel: 'heat out',
			progress: 0.9
		}),
		rL: text(150, 220, 'match + air', { size: 15 }),
		pL: text(405, 325, 'ash + gases', { size: 15 }),
		s1: text(640, 120, 'Striking: friction heats the head', { size: 16 }),
		s2: text(640, 160, 'a few particles get over $E_a$', { size: 16 }),
		s3: text(640, 220, 'Burning gives out heat', { size: 16 }),
		s4: text(640, 260, 'and pushes the next ones over', { size: 16 }),
		s5: text(640, 320, 'so it keeps going on its own', { size: 16, tone: 'result' })
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		prof: energyProfile(90, 70, 340, 300, {
			min: -70,
			max: 100,
			reactants: 0,
			products: -30,
			peak: 60,
			showEa: true
		}),
		rL: text(145, 266, 'reactants', { size: 15 }),
		pL: text(395, 319, 'products', { size: 15 }),
		rules: panel(
			460,
			60,
			315,
			[
				'Particles must collide',
				'with energy $\\geq E_a$',
				'and the right way round',
				'Most collisions fail',
				'$E_a$ decides the rate, not $\\Delta H$'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'collision-theory',
	title: 'Collision theory: hit hard, hit right',
	summary:
		'Air hits a match head billions of times a second, yet nothing happens until you strike it. Find out the two hurdles every collision must clear before particles react.',
	level: 'intermediate',
	minutes: 8,
	version: 1,
	requires: ['rate-of-reaction', 'kinetic-theory'],
	metrics: [
		{ key: 'hits', label: 'Collide?' },
		{ key: 'energy', label: 'Hard enough?' },
		{ key: 'way', label: 'Right way round?' }
	],
	goals: [
		{ text: 'Describe a reaction as bonds breaking and forming when particles collide', step: 2 },
		{ text: 'Explain activation energy: the least energy a collision needs to react', step: 4 },
		{ text: 'Explain why particles must collide the right way round', step: 5 },
		{ text: 'Use the three conditions to explain why most collisions fail', step: 6 }
	],
	steps: [
		{
			short: 'A match in air',
			chapter: 'problem',
			title: 'Why doesn’t a match light by itself?',
			body: [
				'A match head is surrounded by air. Oxygen molecules in the air are always flying about and crashing into it. Each air molecule is hit about <b>7 billion times every second</b>.',
				'Burning is a reaction between the match head and oxygen. With so many collisions, why does the match sit there doing nothing until you strike it?'
			],
			callout: {
				kind: 'concept',
				text: 'From kinetic theory: gas particles at room temperature fly at hundreds of metres per second, about 475 m/s for nitrogen.'
			},
			changes: ['+ match', '+ air molecules hitting it', '+ the question'],
			metrics: { hits: '?', energy: '?', way: '?' },
			scene: { entities: matchScene() }
		},
		{
			short: 'Bonds break and form',
			chapter: 'explore',
			title: 'A reaction happens in a collision',
			body: [
				'Take a simpler reaction: carbon monoxide meets nitrogen dioxide. Step through it. The molecules fly together, <b>collide</b>, and an oxygen atom jumps from one to the other.',
				'In every reaction, old bonds break and new bonds form. That can only happen when the particles <b>meet</b>. No collision, no reaction.'
			],
			callout: {
				kind: 'concept',
				text: 'This idea is called <b>collision theory</b>. Balls and sticks are a model: real atoms have no edges.'
			},
			changes: ['− match and air', '+ CO and NO₂ molecules', '+ switch: before, collide, after'],
			metrics: rearrange('before').metrics,
			interact: {
				kind: 'toggle',
				key: 's',
				label: 'Stage',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'hit', label: 'Collide' },
					{ value: 'after', label: 'After' }
				]
			},
			scene: rearrange('before').scene,
			live: (v) => rearrange(String(v.s))
		},
		{
			short: 'How many work?',
			chapter: 'predict',
			title: 'How many collisions lead to a reaction?',
			body: [
				'Back to the match. Air hits it billions of times a second. What fraction of those hits make it start to burn, at room temperature?'
			],
			revealBody: [
				'<b>Almost none.</b> If every hit worked, every match would burst into flame the moment it touched air.',
				'Colliding is needed, but it is not enough. A collision has to clear two more hurdles. You will meet them next.'
			],
			changes: [
				'− molecules',
				'+ match with the hit count',
				'~ (after you answer) the answer appears'
			],
			metrics: howMany(false).metrics,
			predict: {
				question: 'The fraction of hits that make the match burn is…',
				choices: [
					{
						text: 'all of them: every collision is a reaction',
						hint: 'Then the match would catch fire as soon as it met air. It doesn’t.'
					},
					{
						text: 'about half',
						hint: 'Half of 7 billion a second is still billions of reactions every second: it would burst into flame.'
					},
					{ text: 'almost none', correct: true }
				]
			},
			scene: howMany(false).scene,
			live: ({ revealed }) => howMany(revealed === true)
		},
		{
			short: 'Hard enough?',
			chapter: 'explore',
			title: 'Activation energy: the hill to climb',
			body: [
				'To break bonds, particles must hit <b>hard</b>. The least energy a collision needs to react is the <b>activation energy</b>, $E_a$. Think of it as a hill between reactants and products.',
				'Drag the slider to set the collision energy. Below 60 kJ/mol, the pair rolls back and the particles bounce apart unchanged. At 60 or more, they get over the top and react.'
			],
			callout: {
				kind: 'tip',
				text: 'kJ/mol means kilojoules for a mole of collisions. A profile like this one is called an energy profile.'
			},
			changes: ['− match', '+ energy profile with $E_a$', '+ slider: collision energy'],
			metrics: energy(30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'E', label: 'Collision energy (kJ/mol)', min: 0, max: 100, step: 10, value: 30 }
				]
			},
			scene: energy(30).scene,
			live: (v) => energy(Number(v.E))
		},
		{
			short: 'Right way round?',
			chapter: 'explore',
			title: 'Hitting the right spot',
			body: [
				'Energy is not the only hurdle. For CO to take an oxygen from $\\ce{NO2}$, its <b>carbon</b> end has to hit that oxygen. Switch the way the CO is facing.',
				'If the oxygen end of CO hits first, there is nothing to grab. Even a hard hit only makes them bounce apart. Particles must collide <b>the right way round</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The way the particles face each other when they hit is called their orientation.'
			},
			changes: ['− energy profile', '+ CO about to hit NO₂', '+ switch: which end first'],
			metrics: orient('cFirst').metrics,
			interact: {
				kind: 'toggle',
				key: 'o',
				label: 'Which end hits first',
				value: 'cFirst',
				options: [
					{ value: 'cFirst', label: 'Carbon end' },
					{ value: 'oFirst', label: 'Oxygen end' }
				]
			},
			scene: orient('cFirst').scene,
			live: (v) => orient(String(v.o))
		},
		{
			short: 'Three conditions',
			chapter: 'derive',
			title: 'Why most collisions fail',
			body: [
				'Put the hurdles together. A collision only leads to a reaction if the particles <b>collide</b>, with <b>energy at least $E_a$</b>, and <b>the right way round</b>.',
				'For a reaction with $E_a$ = 50 kJ/mol at 25 °C, only about 2 collisions in every billion are hard enough. If half of those face the right way, 1 in a billion reacts.',
				'So the rate depends on how often particles collide, times the fraction that clear each hurdle.'
			],
			callout: {
				kind: 'insight',
				text: 'Change how often particles collide, or how many are hard enough, and you change the rate. That is the next lesson.'
			},
			changes: [
				'− molecules',
				'+ funnel: collisions → hard enough → react',
				'+ the three conditions'
			],
			metrics: { hits: '1 billion', energy: '2 in a billion', way: 'about half' },
			scene: { entities: funnel() }
		},
		{
			short: 'Strike!',
			chapter: 'insight',
			title: 'What striking a match does',
			body: [
				'Striking rubs the head on the box. Friction heats it, so a few collisions get enough energy to climb over $E_a$.',
				'Burning gives out heat. That heat gives the next particles enough energy, and those give out more heat. Once started, the match <b>keeps itself going</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A reaction that gives out lots of heat is not always fast. Rusting gives out heat too, yet takes years. How fast depends on the <b>height of the hill</b>, $E_a$, not on the heat given out, $\\Delta H$.'
			},
			changes: ['− funnel', '+ energy profile for burning, with heat out', '+ how striking works'],
			metrics: { hits: 'yes', energy: 'yes, after striking', way: 'some' },
			scene: { entities: strike() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A reaction happens when particles <b>collide</b>: old bonds break and new ones form.</li><li>The collision must have at least the <b>activation energy</b>, $E_a$, the hill on the energy profile.</li><li>The particles must hit <b>the right way round</b>.</li><li>Most collisions fail, so the rate depends on how often they collide and what fraction clear both hurdles.</li><li>How fast a reaction goes depends on $E_a$, not on how much heat it gives out.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: heat it, crush it, concentrate it. Each one changes the collisions, and so the rate.'
			},
			changes: ['− match profile', '+ energy profile', '+ rules'],
			metrics: { hits: 'needed', energy: '≥ Ea', way: 'right way round' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two particles collide with more than enough energy, but the wrong way round. What happens?',
			choices: [
				{ text: 'They react, because they had enough energy' },
				{ text: 'They bounce apart without reacting', correct: true },
				{ text: 'They react, but more slowly' }
			],
			explain: 'A collision must clear both hurdles: enough energy and the right orientation.'
		},
		{
			kind: 'choice',
			question:
				'Reaction P has $E_a$ = 50 kJ/mol and ΔH = −500 kJ/mol. Reaction Q has $E_a$ = 150 kJ/mol and ΔH = −50 kJ/mol. Which is faster at room temperature?',
			choices: [
				{ text: 'Q: a smaller ΔH means less to give out' },
				{ text: 'they are equally fast' },
				{ text: 'P: its hill is lower', correct: true }
			],
			explain: 'The speed depends on the height of the hill, $E_a$, not on how much heat comes out.'
		},
		{
			kind: 'choice',
			question: 'The activation energy is…',
			choices: [
				{ text: 'the smallest energy a collision needs for the reaction to happen', correct: true },
				{ text: 'the heat given out by the reaction' },
				{ text: 'the energy of the products' }
			],
			explain: 'It is the hill on the energy profile that colliding particles must climb over.'
		}
	]
};

export default lesson;
