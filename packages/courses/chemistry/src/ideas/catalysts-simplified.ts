import type { Entity } from '@dfs/engine';
import {
	axes,
	card,
	grid,
	panel,
	plot,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import { energyProfile, glass } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: what a catalyst does (id has -simplified: `catalysts` is a lesson).
 * The energy hills are the chem-2d `energyProfile` (with its dashed
 * `catalysed` hump). Built from generic shapes: the surface cycle (`card`s +
 * `segment` arrows) and the catalytic converter (a `rect` pipe with a math-2d
 * `grid` as the honeycomb).
 *
 * Numbers (python3): speed-up from lowering the barrier by d kJ/mol at 25 °C,
 * same Arrhenius factor A: exp(1000 d / (8.314 × 298.15)):
 * 10 → 56.6, 20 → 3,200, 30 → 181,000, 40 → 10,250,000.
 * A one-year reaction (31,536,000 s) then takes 6.4 days, 2.7 hours,
 * 2.9 minutes, 3.1 seconds. Toy hill: reactants 40, products 10, peak 120
 * (Ea 80 kJ/mol, ΔH −30 kJ/mol), in this picture only.
 * Same-equilibrium graph: product share 0.6 (1 − e^−kt), k = 0.5 or 3;
 * 95 % of the way after ln 20 / k = 6.0 or 1.0 time units.
 * Equations: 2H₂O₂ → 2H₂O + O₂; 2CO + O₂ → 2CO₂; 2CO + 2NO → 2CO₂ + N₂.
 */

type Entities = Record<string, Entity>;

const RT = 8.314 * 298.15;
const YEAR = 365 * 24 * 3600;
const speedUp = (d: number) => Math.exp((1000 * d) / RT);

function sig2(v: number): string {
	if (v < 100) return String(Math.round(v));
	const p = Math.pow(10, Math.floor(Math.log10(v)) - 1);
	return (Math.round(v / p) * p).toLocaleString('en-US');
}

function duration(s: number): string {
	const one = (v: number) => (v < 10 ? v.toFixed(1) : String(Math.round(v)));
	if (s >= 2 * 86400 && s < 300 * 86400) return `${one(s / 86400)} days`;
	if (s >= 300 * 86400) return '1 year';
	if (s >= 2 * 3600) return `${one(s / 3600)} hours`;
	if (s >= 120) return `${one(s / 60)} minutes`;
	return `${one(s)} seconds`;
}

const PROFILE = { min: -20, max: 140, reactants: 40, products: 10, peak: 120 };

// ── Step 1: the popular picture ─────────────────────────────────────────────
function myth(): Entities {
	return {
		tag: card(400, 40, 'common idea', { w: 170, h: 36, tone: 'unknown', size: 16 }),
		eq: text(400, 88, '$\\ce{2H2O2 -> 2H2O + O2}$', { size: 22 }),
		b1: glass('beaker', 130, 300, {
			fill: 0.6,
			liquid: 'blue',
			bubbles: 1,
			label: 'hydrogen peroxide'
		}),
		b2: glass('beaker', 330, 300, {
			fill: 0.6,
			liquid: 'blue',
			bubbles: 12,
			solid: 0.08,
			solidColor: '#333',
			label: '+ black $\\ce{MnO2}$'
		}),
		slow: text(130, 145, 'slow', { size: 17, tone: 'muted' }),
		fast: text(330, 145, 'fizzes fast', { size: 17, tone: 'result' }),
		m1: text(600, 190, '“the powder makes more oxygen”', { size: 18, tone: 'unknown' }),
		m2: text(600, 240, '“the powder gets used up”', { size: 18, tone: 'unknown' }),
		q: text(600, 315, 'What is the black powder', { size: 18, tone: 'unknown' }),
		q2: text(600, 345, 'really doing?', { size: 18, tone: 'unknown' })
	};
}

// ── Steps 2, 3 and 8: the energy hill ───────────────────────────────────────
function hill(d: number, opts: { ea?: boolean; dh?: boolean } = {}): Entities {
	return {
		hill: energyProfile(90, 70, 380, 300, {
			...PROFILE,
			catalysed: d > 0 ? PROFILE.peak - d : undefined,
			productsLabel: 'products',
			showEa: opts.ea ?? true,
			showDH: opts.dh ?? false,
			eaLabel: '$E_a$',
			yLabel: 'Energy'
		}),
		// own label: the kit centres it on the axis line
		hillR: text(98, 278, 'reactants', { size: 15, anchor: 'start' })
	};
}

function idea(): Entities {
	return {
		...hill(40, { dh: true }),
		k1: text(500, 110, 'solid: the usual route', { size: 16, anchor: 'start' }),
		k2: text(500, 145, 'dashed: the catalysed route', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		}),
		s1: text(500, 215, 'same start', { size: 17, anchor: 'start' }),
		s2: text(500, 250, 'same finish', { size: 17, anchor: 'start' }),
		s3: text(500, 285, 'same ΔH', { size: 17, anchor: 'start' }),
		s4: text(500, 320, 'lower hill → faster', { size: 17, anchor: 'start', tone: 'result' })
	};
}

function barrier(raw: number) {
	const d = Math.min(40, Math.max(0, Math.round(raw / 10) * 10));
	const f = speedUp(d);
	const e: Entities = {
		...hill(d),
		info: panel(
			500,
			80,
			270,
			[
				`barrier: 80 → ${80 - d} kJ/mol`,
				`speed-up at 25 °C: ×${sig2(f)}`,
				'a reaction that took 1 year',
				`now takes: ${d === 0 ? '1 year' : duration(YEAR / f)}`
			],
			{ title: 'Lower the hill', size: 16, lineH: 44, highlight: d > 0 ? 3 : undefined }
		),
		note: text(635, 330, 'if nothing else changes', { size: 15, tone: 'muted', bold: false })
	};
	return { scene: { entities: e } };
}

// ── Step 4: same equilibrium, sooner ────────────────────────────────────────
const G: Frame = { x: 110, y: 70, w: 440, h: 280, xmin: 0, xmax: 10, ymin: 0, ymax: 1 };

function sooner(raw: string) {
	const on = raw === 'on';
	const k = on ? 3 : 0.5;
	const y = (t: number) => 0.6 * (1 - Math.exp(-k * t));
	const lvl = G.y + G.h - 0.6 * G.h;
	const e: Entities = {
		ax: axes(G, { xstep: 2, ystep: 0.2, xlabel: 'time', ylabel: 'share that is product' }),
		eqm: segment(G.x, lvl, G.x + G.w, lvl, { width: 2, dashed: true, tone: 'muted' }),
		eqmL: text(570, lvl, 'equilibrium', { size: 16, anchor: 'start' }),
		eqmL2: text(570, lvl + 26, '60 % product', { size: 16, anchor: 'start' }),
		c: plot(G, sample(G, y, 80), { tone: on ? 'result' : 'blue', width: 3 }),
		t95: text(
			330,
			418,
			on
				? 'with a catalyst: 95 % of the way there after 1 time unit'
				: 'no catalyst: 95 % of the way there after 6 time units',
			{ size: 17, tone: on ? 'result' : 'blue' }
		)
	};
	return { scene: { entities: e } };
}

// ── Step 5: the catalyst comes back ─────────────────────────────────────────
function cycle(): Entities {
	const pos: [number, number, string][] = [
		[250, 110, '1. molecules stick to the surface'],
		[550, 110, '2. old bonds weaken, new ones form'],
		[550, 270, '3. products let go'],
		[250, 270, '4. the surface is free again']
	];
	const out: Entities = {};
	pos.forEach(([x, y, l], i) => {
		out[`c${i}`] = card(x, y, l, { w: 240, h: 70, tone: i === 3 ? 'result' : 'blue', size: 16 });
	});
	out.a0 = segment(375, 110, 425, 110, { width: 2.5, arrow: 'end' });
	out.a1 = segment(550, 150, 550, 230, { width: 2.5, arrow: 'end' });
	out.a2 = segment(425, 270, 375, 270, { width: 2.5, arrow: 'end' });
	out.a3 = segment(250, 230, 250, 150, { width: 2.5, arrow: 'end' });
	out.mid = text(400, 190, 'round and round', { size: 16, tone: 'muted' });
	out.mass = text(400, 365, '$\\ce{MnO2}$ filtered off and dried: same mass as you put in', {
		size: 17,
		tone: 'result'
	});
	out.poison = text(400, 405, 'but some substances stick for good and block it: “poisoning”', {
		size: 16,
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 6: the catalytic converter ─────────────────────────────────────────
function converter(): Entities {
	return {
		pipeIn: rect(40, 145, 150, 40, { tone: 'muted', fill: 0.15, width: 2 }),
		body: rect(190, 105, 300, 120, { tone: 'muted', fill: 0.1, width: 2.5 }),
		comb: grid(220, 115, 4, 12, { cell: 20, shaded: 48, tone: 'accent' }),
		pipeOut: rect(490, 145, 150, 40, { tone: 'muted', fill: 0.15, width: 2 }),
		inA: segment(60, 165, 170, 165, { width: 2.5, arrow: 'end' }),
		outA: segment(510, 165, 620, 165, { width: 2.5, arrow: 'end', tone: 'result' }),
		inL: text(115, 75, 'CO, NO, unburnt fuel', { size: 15, tone: 'error' }),
		outL: text(600, 75, '$\\ce{CO2}$, $\\ce{N2}$, $\\ce{H2O}$', { size: 16, tone: 'result' }),
		combL: text(340, 255, 'honeycomb coated with Pt, Pd, Rh', { size: 15 }),
		e1: text(400, 305, '$\\ce{2CO + O2 -> 2CO2}$', { size: 20 }),
		e2: text(400, 345, '$\\ce{2CO + 2NO -> 2CO2 + N2}$', { size: 20 }),
		hot: text(400, 395, 'works well only once hot; leaded petrol poisons it', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 7: myth versus reality ─────────────────────────────────────────────
function versus(): Entities {
	const rows: [string, string][] = [
		['makes more product', 'the same amount, sooner'],
		['gets used up', 'comes out unchanged (unless poisoned)'],
		['makes any reaction go', 'speeds up reactions that can already go'],
		['changes the energy given out', 'same start, same finish, same ΔH']
	];
	const out: Entities = {
		hm: text(200, 45, 'common idea', { size: 18, tone: 'unknown' }),
		hr: text(580, 45, 'what a catalyst does', { size: 18, tone: 'result' })
	};
	rows.forEach(([m, r], i) => {
		const y = 110 + i * 85;
		out[`m${i}`] = card(200, y, m, { w: 300, h: 60, tone: 'unknown', size: 16, crossed: true });
		out[`ar${i}`] = segment(365, y, 405, y, { width: 2.5, arrow: 'end' });
		out[`r${i}`] = card(580, y, r, { w: 320, h: 60, tone: 'result', size: 16 });
	});
	return out;
}

function recap(): Entities {
	return {
		...hill(40, { dh: true }),
		r1: text(620, 150, 'lower hill', { size: 18, tone: 'result' }),
		r2: text(620, 200, 'same equilibrium', { size: 18 }),
		r3: text(620, 250, 'reached sooner', { size: 18 }),
		r4: text(620, 300, 'catalyst comes back', { size: 18 })
	};
}

const idea_: CaseStudyInput = {
	category: 'ideas',
	uses: ['collision-theory', 'catalysts', 'dynamic-equilibrium'],
	lesson: {
		id: 'catalysts-simplified',
		title: 'Catalysts: a shortcut, not an ingredient',
		summary:
			'A catalyst does not make more product, and it is not used up. It finds a lower hill, so the same reaction gets to the same place much faster.',
		level: 'intermediate',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Explain a catalyst as a lower-energy route for the same reaction', step: 2 },
			{ text: 'See how a small drop in the barrier makes a reaction much faster', step: 3 },
			{ text: 'See that a catalyst reaches the same equilibrium, only sooner', step: 4 },
			{ text: 'Explain why a catalyst is not used up, and what poisons one', step: 5 }
		],
		metrics: [],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'What most people think a catalyst does',
				body: [
					'Hydrogen peroxide slowly breaks down into water and oxygen. Add a pinch of black manganese(IV) oxide, $\\ce{MnO2}$, and it fizzes with oxygen at once. The powder is a <b>catalyst</b>.',
					'Most people picture a catalyst as an extra ingredient: it gives you more product, and it gets used up along the way. Both ideas are wrong.'
				],
				callout: {
					kind: 'tip',
					text: 'Safety: hydrogen peroxide stronger than the 3 % first-aid kind can burn skin and eyes, and the fizzing gets hot. This demonstration needs goggles and a teacher.'
				},
				changes: ['+ two beakers of hydrogen peroxide', '+ the common idea, as a claim'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What a catalyst really does',
				body: [
					'<b>A catalyst gives a reaction a different route with a lower energy hill, so it goes faster, and the catalyst comes out at the end unchanged.</b>',
					'To react, molecules must collide with enough energy to get over the hill: the activation energy, $E_a$. The catalysed route (dashed) has a lower hill. Start and finish stay where they were, so the energy given out, ΔH, is the same.'
				],
				changes: ['− the beakers', '+ energy hill with and without a catalyst'],
				scene: { entities: idea() }
			},
			{
				short: 'Lower the hill',
				chapter: 'explore',
				title: 'A little lower, a lot faster',
				body: [
					'Lower the hill with the slider. Only collisions with enough energy get over it, and that share rises steeply as the hill drops.',
					'At 25 °C, every 10 kJ/mol taken off the barrier makes the reaction about <b>57 times faster</b> (if nothing else changes). Take off 40 kJ/mol and a reaction that needed a year is done in seconds.'
				],
				changes: ['~ the dashed hill moves with the slider', '+ speed-up and time card'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'd', label: 'Barrier lowered by (kJ/mol)', min: 0, max: 40, step: 10, value: 20 }
					]
				},
				scene: barrier(20).scene,
				live: (vars) => barrier(Number(vars.d))
			},
			{
				short: 'Same end, sooner',
				chapter: 'explore',
				title: 'More product? No: the same, sooner',
				body: [
					'Many reactions stop at an equilibrium, with some reactants left. Switch the catalyst on and off and watch the curve.',
					'A catalyst lowers the hill for the <b>backward</b> reaction by exactly as much as for the forward one, so it speeds both up equally. The mixture reaches the same equilibrium, with the same amount of product, just sooner. Here it is 60 % product, in this picture.'
				],
				changes: ['− the hill', '+ product–time graph', '+ catalyst switch'],
				interact: {
					kind: 'toggle',
					key: 'cat',
					label: 'Catalyst',
					value: 'off',
					options: [
						{ value: 'off', label: 'none' },
						{ value: 'on', label: 'added' }
					]
				},
				scene: sooner('off').scene,
				live: (vars) => sooner(String(vars.cat))
			},
			{
				short: 'It comes back',
				chapter: 'derive',
				title: 'Why the catalyst isn’t used up',
				body: [
					'Many catalysts are solid surfaces. Reactant molecules stick to the surface, their bonds weaken and rearrange, and the products let go. The surface ends as it began, ready for the next molecules.',
					'So a catalyst takes part, but is <b>regenerated</b> every cycle. Filter off the $\\ce{MnO2}$ from the peroxide, dry it, and it weighs the same. Real catalysts do wear out slowly: some substances stick for good and block them, which chemists call poisoning.'
				],
				changes: ['− the graph', '+ the four-step surface cycle', '+ the mass check'],
				scene: { entities: cycle() }
			},
			{
				short: 'Your car’s catalyst',
				chapter: 'explore',
				title: 'Where you meet it: the catalytic converter',
				body: [
					'Under most petrol cars is a catalytic converter: a ceramic honeycomb coated with a few grams of platinum, palladium and rhodium. Hot exhaust flows through its tiny channels.',
					'On the metal, poisonous carbon monoxide and nitrogen monoxide become carbon dioxide and nitrogen, and unburnt fuel burns to carbon dioxide and water. The metals are not used up, but lead poisons them, which is one reason leaded petrol was phased out.'
				],
				callout: {
					kind: 'concept',
					text: 'Your body runs on catalysts too: enzymes. Each usually speeds up one particular reaction enormously, at body temperature.'
				},
				changes: ['− the cycle', '+ exhaust pipe and honeycomb', '+ two balanced equations'],
				scene: { entities: converter() }
			},
			{
				short: 'What it isn’t',
				chapter: 'insight',
				title: 'What a catalyst does not do',
				body: [
					'A catalyst does not make more product, and it does not shift an equilibrium. It does not change ΔH, and it is not a reactant that gets used up.',
					'It also cannot make a reaction happen that would not go on its own. It only speeds up reactions that can already go, sometimes from “too slow to notice” to “instant”.'
				],
				callout: {
					kind: 'warn',
					text: 'A catalyst changes how fast, never how far. The same equilibrium is reached, only sooner.'
				},
				changes: ['− the converter', '+ four common ideas, crossed out', '+ what a catalyst does'],
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A catalyst gives the same reaction a route over a lower energy hill.</li><li>A small drop in the hill can make a reaction thousands of times faster.</li><li>Forward and backward speed up equally: same equilibrium, same ΔH, reached sooner.</li><li>The catalyst is regenerated, though real ones can be slowly poisoned.</li></ul>'
				],
				changes: ['− the comparison', '+ the hill and four one-liners'],
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A catalyst is added to a reaction that stops at an equilibrium. What happens to the amount of product at the end?',
				choices: [
					{ text: 'There is more product' },
					{ text: 'There is the same amount, reached sooner', correct: true },
					{ text: 'There is less product, because the catalyst uses some up' }
				],
				explain:
					'A catalyst speeds up the forward and backward reactions equally, so the equilibrium mixture is the same; it only arrives faster.'
			},
			{
				kind: 'choice',
				question:
					'After the hydrogen peroxide stops fizzing, the $\\ce{MnO2}$ is filtered off and dried. Its mass is…',
				choices: [
					{ text: 'much less, because it reacted with the peroxide' },
					{ text: 'more, because it soaked up oxygen' },
					{ text: 'about the same as at the start', correct: true }
				],
				explain: 'The catalyst takes part in each cycle but is regenerated, so it is not used up.'
			},
			{
				kind: 'choice',
				question:
					'A catalyst lowers the energy hill for a forward reaction by 20 kJ/mol. What about the backward reaction?',
				choices: [
					{ text: 'Its hill is lowered by the same 20 kJ/mol', correct: true },
					{ text: 'Its hill is raised by 20 kJ/mol' },
					{ text: 'Its hill does not change' },
					{ text: 'It stops happening' }
				],
				explain:
					'Both directions cross the same peak, so lowering the peak lowers both barriers equally.'
			}
		]
	}
};

export default idea_;
