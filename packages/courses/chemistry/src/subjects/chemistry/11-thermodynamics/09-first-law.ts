import type { Entity } from '@dfs/engine';
import { burner, glass, particleBox } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/09-first-law.md
 * The cylinder is math-2d segments with a sliding rect piston (stable id)
 * over a particleBox whose height follows the piston; the bomb calorimeter
 * is a steel rect inside a glass beaker of water.
 *
 * Numbers (checked with python3): ΔU = q + w: 100 + 0, 0 + 100, 100 + 100;
 * expansion 100 kPa × 0.40 dm³ = 40 J → ΔU = +60 J. RT = 8.31 × 298 =
 * 2476 J. Methane Δn −2: ΔU = −890.3 + 4.95 = −885.3 kJ/mol. Ethanol Δn −1:
 * −1366.7 + 2.48 = −1364.2 kJ/mol.
 */

type Entities = Record<string, Entity>;

// ── The cylinder ───────────────────────────────────────────────────────────
interface CylOpts {
	top: number;
	heat?: boolean;
	push?: boolean;
	up?: boolean;
	ghost?: boolean;
}

function cylinder(o: CylOpts): Entities {
	const out: Entities = {
		wallL: segment(120, 100, 120, 360, { width: 3 }),
		wallR: segment(320, 100, 320, 360, { width: 3 }),
		base: segment(120, 360, 320, 360, { width: 3 }),
		gas: particleBox(122, o.top + 16, 196, 342 - o.top, {
			n: 14,
			heat: 2,
			tone: 'error',
			outline: false,
			seed: 3
		}),
		piston: rect(122, o.top, 196, 16, { tone: 'ink', fill: 0.7 })
	};
	if (o.heat) {
		[170, 220, 270].forEach((x, i) => {
			out[`h${i}`] = segment(x, 410, x, 372, { arrow: 'end', width: 2.5, tone: 'error' });
		});
		out.heatL = text(340, 395, 'heat in', { size: 16, tone: 'error', anchor: 'start' });
	}
	if (o.push) {
		out.push = segment(160, o.top - 60, 160, o.top - 6, { arrow: 'end', width: 3, tone: 'accent' });
		out.pushL = text(175, o.top - 40, 'push', { size: 16, tone: 'accent', anchor: 'start' });
	}
	if (o.up) {
		out.push = segment(160, o.top - 6, 160, o.top - 60, { arrow: 'end', width: 3, tone: 'accent' });
		out.pushL = text(175, 70, 'pushes the air back: 40 J', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		});
	}
	if (o.ghost) {
		out.ghost = rect(122, 170, 196, 16, { tone: 'muted', fill: 0, dashed: true, width: 1.5 });
		out.dim = segment(345, 170, 345, o.top, { arrow: 'both', width: 2 });
		out.dimL = text(357, (170 + o.top) / 2, '$d$', { size: 18, anchor: 'start' });
		out.area = text(220, 92, 'area $A$', { size: 16 });
	}
	return out;
}

function energyCard(q: string, w: string, du: string, title = 'Energy of the gas'): Entity {
	return panel(
		420,
		100,
		355,
		[`Heat in, $q$: ${q}`, `Work done on it, $w$: ${w}`, `Change, $\\Delta U$: ${du}`],
		{
			title,
			size: 17,
			highlight: 2
		}
	);
}

const MODES: Record<
	string,
	{ top: number; heat: boolean; push: boolean; q: string; w: string; du: string }
> = {
	heat: { top: 170, heat: true, push: false, q: '+100 J', w: '0 J', du: '+100 J' },
	push: { top: 220, heat: false, push: true, q: '0 J', w: '+100 J', du: '+100 J' },
	both: { top: 220, heat: true, push: true, q: '+100 J', w: '+100 J', du: '+200 J' }
};

function heatOrPush(key: string) {
	const m = MODES[key] ?? MODES.heat!;
	return {
		scene: {
			entities: {
				...cylinder({ top: m.top, heat: m.heat, push: m.push }),
				card: energyCard(m.q, m.w, m.du)
			}
		},
		metrics: { q: m.q, w: m.w, du: m.du }
	};
}

function expand(revealed: boolean): Entities {
	return {
		...cylinder({ top: 110, heat: true, up: true }),
		card: energyCard('+100 J', revealed ? '−40 J' : '?', revealed ? '+60 J' : '?')
	};
}

// ── Step 1 and step 6: open air and the bomb ───────────────────────────────
function bomb(x: number, w: number, h: number, base: number): Entities {
	return {
		bath: glass('beaker', x, base, { w, h, fill: 0.85, liquid: 'blue' }),
		bomb: rect(x - 40, base - 120, 80, 100, { tone: 'ink', fill: 0.55, width: 2.5 })
	};
}

function problem(): Entities {
	return {
		eq: text(400, 40, '$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$', { size: 18 }),
		openT: text(180, 85, 'Open air', { size: 18 }),
		flame: burner('bunsen', 180, 330, { flame: 1, air: true }),
		openQ: text(180, 380, 'heat out: 890.3 kJ/mol', { size: 17 }),
		bombT: text(600, 85, 'Sealed steel bomb', { size: 18 }),
		...bomb(600, 200, 200, 340),
		bombQ: text(600, 395, 'heat out: ?', { size: 18, tone: 'unknown' })
	};
}

function cups(): Entities {
	return {
		h: text(400, 200, '$H = U + pV$', { size: 26, tone: 'result' }),
		openT: text(200, 80, 'Open: constant pressure', { size: 17 }),
		cup: glass('beaker', 200, 320, { w: 140, h: 150, fill: 0.6, liquid: 'blue' }),
		openW: text(200, 355, 'gas can push the air back', { size: 15 }),
		openQ: text(200, 395, 'heat measured = ΔH', { size: 17, tone: 'result' }),
		bombT: text(600, 80, 'Sealed: constant volume', { size: 17 }),
		bath: glass('beaker', 600, 320, { w: 140, h: 150, fill: 0.85, liquid: 'blue' }),
		bomb: rect(570, 220, 60, 80, { tone: 'ink', fill: 0.55, width: 2.5 }),
		bombW: text(600, 355, 'nothing can move: $w = 0$', { size: 15 }),
		bombQ: text(600, 395, 'heat measured = ΔU', { size: 17, tone: 'result' })
	};
}

// ── Steps 7–8 ──────────────────────────────────────────────────────────────
function methane(): Entities {
	return {
		eq: text(400, 60, '$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$', { size: 20 }),
		gl: text(250, 105, 'gas: 1 + 2 = 3 mol', { size: 15, tone: 'muted' }),
		gr: text(570, 105, 'gas: 1 mol (water is liquid)', { size: 15, tone: 'muted' }),
		work: panel(
			110,
			140,
			580,
			[
				'$\\Delta H - \\Delta U = p\\Delta V = \\Delta n_\\text{gas} RT$',
				'$\\Delta n_\\text{gas} = 1 - 3 = -2$',
				'$RT = 8.31 \\times 298 = 2476$ J $= 2.48$ kJ',
				'$\\Delta U = -890.3 - (-2)(2.48)$',
				'$\\Delta U = -885.3$ kJ/mol'
			],
			{ title: 'From ΔH to ΔU', size: 18, highlight: 4 }
		)
	};
}

function ethanol(revealed: boolean): Entities {
	const out: Entities = {
		eq: text(400, 70, '$\\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$', { size: 20 }),
		dh: text(400, 130, '$\\Delta_c H^\\circ = -1366.7$ kJ/mol', { size: 18 }),
		rt: text(400, 170, '$RT = 2.48$ kJ/mol at 298 K', { size: 18 }),
		ask: text(400, 220, '$\\Delta U = ?$', { size: 20, tone: revealed ? 'result' : 'unknown' })
	};
	if (revealed)
		out.work = panel(
			150,
			260,
			500,
			[
				'$\\Delta n_\\text{gas} = 2 - 3 = -1$',
				'$\\Delta U = -1366.7 - (-1)(2.48)$',
				'$= -1364.2$ kJ/mol'
			],
			{ size: 18, highlight: 2 }
		);
	return out;
}

const CH4 = { q: '−890.3 kJ (open air)', w: '+4.95 kJ', du: '−885.3 kJ/mol' };

const lesson: LessonInput = {
	id: 'first-law',
	title: 'Internal energy and the first law',
	summary:
		'Burn methane in open air and in a sealed steel bomb and you get slightly different amounts of heat. Follow heat and work in and out of a gas, and find out what ΔH really measures.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['calorimetry'],
	metrics: [
		{ key: 'q', label: 'Heat q' },
		{ key: 'w', label: 'Work w' },
		{ key: 'du', label: 'ΔU' }
	],
	goals: [
		{ text: 'Name the two ways to change a system’s internal energy: heat and work', step: 2 },
		{ text: 'Use the first law, ΔU = q + w, with the right signs', step: 4 },
		{ text: 'Find the work done when a gas expands: w = −pΔV', step: 5 },
		{
			text: 'Explain why ΔH is the heat at constant pressure and ΔU the heat at constant volume, and convert between them with Δn RT',
			step: 7
		}
	],
	steps: [
		{
			short: 'Bomb or open air',
			chapter: 'problem',
			title: 'Same reaction, different heat?',
			body: [
				'Burn 1 mol of methane in open air, as on a gas stove, and 890.3 kJ of heat comes out. Burn it in a <b>bomb calorimeter</b>, a sealed steel container sunk in water, and you measure a little less.',
				'The reaction starts and ends with the same substances. So why should the heat be different? To find out, we need the second way energy can move: work.'
			],
			callout: {
				kind: 'concept',
				text: 'Bomb calorimeters are how food labels get their calorie values: a small sample burns in pure oxygen inside the thick steel bomb.'
			},
			changes: ['+ the methane equation', '+ burning in open air', '+ burning in a sealed bomb'],
			metrics: { q: '?', w: '?', du: '?' },
			scene: { entities: problem() }
		},
		{
			short: 'Heat or push',
			chapter: 'explore',
			title: 'Two ways to give a gas energy',
			body: [
				'The <b>internal energy</b>, $U$, of a system is all the energy inside it: the motion of its particles and the energy held in their bonds. Like enthalpy, it can’t be measured itself, only its change, $\\Delta U$.',
				'Switch between the three. You can raise the gas’s energy by <b>heating</b> it, or by <b>doing work</b> on it: pushing the piston in squeezes the particles and speeds them up. A bicycle pump gets warm this way.'
			],
			callout: {
				kind: 'insight',
				text: 'Heat is energy that flows because of a temperature difference. Work is energy passed on by a force moving something, like a piston.'
			},
			changes: [
				'− burner and bomb',
				'+ gas in a cylinder with a piston',
				'+ energy card',
				'+ switch: heat, push, both'
			],
			metrics: { q: '+100 J', w: '0 J', du: '+100 J' },
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Give it energy',
				value: 'heat',
				options: [
					{ value: 'heat', label: 'Heat it' },
					{ value: 'push', label: 'Push the piston' },
					{ value: 'both', label: 'Both' }
				]
			},
			scene: heatOrPush('heat').scene,
			live: (v) => heatOrPush(String(v.mode))
		},
		{
			short: 'The first law',
			chapter: 'derive',
			title: 'ΔU = q + w',
			body: [
				'Energy can’t be made or destroyed, so the gas’s internal energy changes by exactly what goes in as heat plus what goes in as work: <b>$\\Delta U = q + w$</b>. This is the <b>first law of thermodynamics</b>.',
				'As with ΔH, everything is counted from the system’s point of view. Heat flowing in or work done on the system is positive. Heat flowing out, or work the system does on its surroundings, is negative.'
			],
			callout: {
				kind: 'warn',
				text: 'Some physics and engineering books write ΔU = q − w, where w is the work done <b>by</b> the gas. It is the same law with w counted the other way. NCERT and IUPAC use ΔU = q + w, as here.'
			},
			changes: ['~ the cylinder shows heat and push together', '~ the card becomes the first law'],
			metrics: { q: '+100 J', w: '+100 J', du: '+200 J' },
			scene: {
				entities: {
					...cylinder({ top: 220, heat: true, push: true }),
					card: panel(
						420,
						100,
						355,
						[
							'Energy can’t be made or destroyed',
							'Heat into the gas: $q$',
							'Work done on the gas: $w$',
							'$\\Delta U = q + w$',
							'Energy in: +   energy out: −'
						],
						{ title: 'The first law', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Gas pushes back',
			chapter: 'predict',
			title: 'The gas expands: what is ΔU?',
			body: [
				'Now heat the gas with 100 J, but let the piston move. The gas expands and pushes the piston up against the air outside, doing 40 J of work on the air.',
				'What is the change in the gas’s internal energy?'
			],
			revealBody: [
				'The gas did the work, so 40 J of energy left it: $w = -40$ J. Then $\\Delta U = q + w = 100 - 40 = $ <b>+60 J</b>. Only 60 J of the heat stays in the gas.'
			],
			changes: [
				'~ the piston rises',
				'~ the push arrow turns upward: the gas pushes the air',
				'~ (after you answer) w and ΔU'
			],
			metrics: { q: '+100 J', w: '?', du: '?' },
			predict: {
				question:
					'The gas takes in 100 J of heat and does 40 J of work pushing the air back. ΔU is…',
				choices: [
					{
						text: '+140 J: heat and work both add energy',
						hint: 'Here the gas does the work, so energy leaves it: w = −40 J.'
					},
					{
						text: '+100 J: only heat changes the energy',
						hint: 'Work counts too. Pushing the air back used up 40 J of the gas’s energy.'
					},
					{ text: '+60 J', correct: true }
				]
			},
			scene: { entities: expand(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: expand(true) },
							metrics: { q: '+100 J', w: '−40 J', du: '+60 J' }
						}
					: {}
		},
		{
			short: 'Work of expanding',
			chapter: 'derive',
			title: 'Work done by a gas: $p\\Delta V$',
			body: [
				'The air presses on the piston with force $F = pA$: pressure times area. Moving the piston a distance $d$ takes work $F \\times d = pAd$. But $A \\times d$ is the extra volume, $\\Delta V$. So a gas expanding against pressure $p$ does work $p\\Delta V$.',
				'That work leaves the gas, so <b>$w = -p\\Delta V$</b>. Against 100 kPa (about the air’s pressure), growing by 0.40 dm³: $w = -100 \\times 0.40 = -40$ J.'
			],
			callout: {
				kind: 'tip',
				text: 'From the ideal gas lesson: 1 kPa × 1 dm³ = 1 J. So kPa times dm³ gives joules directly.'
			},
			changes: [
				'+ the piston’s old place, dashed',
				'+ distance d and area A',
				'~ the card becomes the work working'
			],
			metrics: { q: '+100 J', w: '−40 J', du: '+60 J' },
			scene: {
				entities: {
					...cylinder({ top: 110, ghost: true }),
					card: panel(
						420,
						80,
						355,
						[
							'Force on the piston: $F = pA$',
							'Work = force × distance = $pAd$',
							'$Ad = \\Delta V$, so the gas does $p\\Delta V$',
							'Work done on the gas: $w = -p\\Delta V$',
							'$w = -100 \\text{ kPa} \\times 0.40 \\text{ dm}^3$',
							'$= -40$ J'
						],
						{ title: 'Work against the air', size: 16, highlight: 5 }
					)
				}
			}
		},
		{
			short: 'ΔH: heat at fixed p',
			chapter: 'insight',
			title: 'Open cup measures ΔH; sealed bomb measures ΔU',
			body: [
				'Enthalpy is defined as $H = U + pV$. In an open beaker the pressure stays fixed, so $\\Delta H = \\Delta U + p\\Delta V$. And by the first law, the heat is $q = \\Delta U - w = \\Delta U + p\\Delta V$. They are the same: <b>at constant pressure, the heat is ΔH</b>. That is why the coffee-cup calorimeter gave ΔH.',
				'In a sealed steel bomb the volume can’t change, so no work is done: $w = 0$ and <b>the heat is ΔU</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'This is the “heat flow at constant pressure” from the first lesson of this module. Now you know why: enthalpy adds the work of pushing the air back to the internal energy.'
			},
			changes: ['− cylinder', '+ H = U + pV', '+ open cup and sealed bomb side by side'],
			metrics: { q: '+100 J', w: '−40 J', du: '+60 J' },
			scene: { entities: cups() }
		},
		{
			short: 'Bomb versus air',
			chapter: 'derive',
			title: 'ΔH − ΔU = Δn(gas) RT',
			body: [
				'For gases, $pV = nRT$, so the volume change is set by the change in moles of gas: $p\\Delta V = \\Delta n_\\text{gas} RT$. Burning methane turns 3 mol of gas into 1 mol, so $\\Delta n_\\text{gas} = -2$.',
				'$\\Delta U = \\Delta H - \\Delta n_\\text{gas} RT = -890.3 + 4.95 = $ <b>−885.3 kJ/mol</b>: the heat the bomb measures. In open air the gas shrinks and the atmosphere pushes in, doing 4.95 kJ of work on the system, which comes out as extra heat: 890.3 kJ.'
			],
			callout: {
				kind: 'insight',
				text: 'The difference is under 1 %. When the moles of gas don’t change, ΔH and ΔU are equal.'
			},
			changes: [
				'− cups',
				'+ the methane equation with gas moles counted',
				'+ working from ΔH to ΔU'
			],
			metrics: CH4,
			scene: { entities: methane() }
		},
		{
			short: 'Your turn: ethanol',
			chapter: 'technique',
			title: 'What does a bomb measure for ethanol?',
			body: [
				'Ethanol’s enthalpy of combustion is −1366.7 kJ/mol. What heat change would a bomb calorimeter measure, that is, what is ΔU?',
				'Hint: count the moles of gas on each side. Ethanol and water are liquids.'
			],
			revealBody: [
				'Gas goes from 3 mol to 2 mol: $\\Delta n_\\text{gas} = -1$. $\\Delta U = -1366.7 + 2.48 = $ <b>−1364.2 kJ/mol</b>, a little less heat than in open air.'
			],
			changes: ['− methane working', '+ ethanol data', '~ (after you answer) the working'],
			metrics: { q: '?', w: '?', du: '?' },
			interact: {
				kind: 'input',
				prompt: 'ΔU in kJ/mol (include the sign)',
				answer: -1364.2,
				tolerance: 0.1,
				hints: [
					{ values: [-1369.2], text: 'Check the sign: Δn is −1, so −Δn RT = +2.48.' },
					{
						values: [-1371.7],
						text: 'Water is a liquid at 298 K. Count only CO₂ and O₂: 2 − 3 = −1.'
					},
					{ values: [1109.3], text: 'RT is 2476 J, which is 2.48 kJ. Use kJ throughout.' }
				],
				otherHint: 'ΔU = ΔH − Δn(gas) RT, with Δn(gas) = 2 − 3.'
			},
			scene: { entities: ethanol(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: ethanol(true) },
							metrics: { q: '−1366.7 kJ (open air)', w: '+2.48 kJ', du: '−1364.2 kJ/mol' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Internal energy</b>, U: all the energy inside a system. It changes by heat and by work.</li><li><b>First law:</b> $\\Delta U = q + w$, counting energy into the system as positive.</li><li>A gas expanding against pressure p does work: $w = -p\\Delta V$.</li><li>$H = U + pV$: at constant pressure the heat is ΔH; at constant volume (a bomb) it is ΔU.</li><li>$\\Delta H = \\Delta U + \\Delta n_\\text{gas} RT$; they are equal when the moles of gas don’t change.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'This finishes energetics. Next module: how fast reactions go, and how far.'
			},
			changes: ['− ethanol data', '+ the four rules'],
			metrics: CH4,
			scene: {
				entities: {
					r1: text(400, 100, '$\\Delta U = q + w$', { size: 28, tone: 'result' }),
					r2: text(400, 180, '$w = -p\\Delta V$', { size: 22 }),
					r3: text(400, 250, '$\\Delta H = \\Delta U + p\\Delta V$: heat at constant pressure', {
						size: 20
					}),
					r4: text(400, 320, '$\\Delta H = \\Delta U + \\Delta n_\\text{gas} RT$', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A gas takes in 200 J of heat and does 50 J of work pushing back the air. What is ΔU of the gas, in J (include the sign)?',
			answer: 150,
			tolerance: 0.5,
			unit: 'J',
			explain:
				'$\\Delta U = q + w = +200 + (-50) = +150$ J: the work done by the gas is energy leaving it.'
		},
		{
			kind: 'choice',
			question:
				'A gas expands by 1.0 dm³ against a pressure of 100 kPa. The work done on the gas, $w$, is…',
			choices: [{ text: '−100 J', correct: true }, { text: '+100 J' }, { text: '−100 kJ' }],
			explain:
				'$w = -p\\Delta V = -100 \\times 1.0 = -100$ J (kPa × dm³ = J). The gas loses energy as it pushes.'
		},
		{
			kind: 'choice',
			question: 'For which reaction are ΔH and ΔU equal?',
			choices: [
				{ text: '$\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$' },
				{ text: '$\\ce{H2(g) + Cl2(g) -> 2HCl(g)}$', correct: true },
				{ text: '$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$' }
			],
			explain:
				'2 mol of gas becomes 2 mol of gas, so $\\Delta n_\\text{gas} = 0$ and $\\Delta H = \\Delta U$.'
		}
	]
};

export default lesson;
