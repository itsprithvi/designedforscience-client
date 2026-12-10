import type { Entity } from '@dfs/engine';
import { card, panel, rect, segment, text } from '@dfs/kit-math-2d';
import { burner, glass, particleBox } from '@dfs/kit-chem-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: why reactions happen (entropy and ΔG = ΔH − TΔS).
 * Built from generic shapes: the cold pack and the system/surroundings boxes
 * are math-2d `rect`s; the cost/gain bars are `rect`s, 60 scene units per kJ.
 * Particles, glassware and the candle are chem-2d.
 *
 * Numbers (python3): ice → water, ΔH = +6.01 kJ/mol, ΔS = +22.0 J/(mol K)
 * (6010 / 273.15 = 22.0), T in K = °C + 273.15. TΔS and ΔG:
 * −20 °C 5.57, +0.44; −10 °C 5.79, +0.22; 0 °C 6.01, 0.00; +10 °C 6.23,
 * −0.22; +20 °C 6.45, −0.44. (ΔH and ΔS taken as constant: a good
 * approximation over this range.) Ammonium nitrate dissolving:
 * ΔH about +26 kJ/mol (+25.7). Diamond → graphite: ΔG about −2.9 kJ/mol.
 */

type Entities = Record<string, Entity>;

const DH = 6.01;
const DS = 0.022;
const PXKJ = 60;

// ── Step 1: the popular picture ─────────────────────────────────────────────
function myth(): Entities {
	return {
		tag: card(400, 42, 'common idea', { w: 170, h: 36, tone: 'unknown', size: 16 }),
		claim: text(400, 92, '“a reaction only happens if it gives out heat”', {
			size: 19,
			tone: 'unknown'
		}),
		candle: burner('candle', 200, 340, { flame: 1 }),
		candleL: text(200, 375, 'a candle burns', { size: 16 }),
		candleL2: text(200, 405, 'gives out heat ✓', { size: 16, tone: 'result' }),
		pack: rect(500, 210, 200, 110, { tone: 'blue', fill: 0.25, width: 2.5 }),
		packT: text(600, 250, 'instant', { size: 17 }),
		packT2: text(600, 280, 'cold pack', { size: 17 }),
		packL: text(600, 375, 'squeeze it: it gets cold', { size: 16 }),
		packL2: text(600, 405, 'takes heat in: how can it happen?', { size: 16, tone: 'unknown' })
	};
}

// ── Step 2: the one-sentence idea ───────────────────────────────────────────
function idea(): Entities {
	return {
		world: rect(40, 60, 720, 300, { tone: 'muted', fill: 0.06, width: 2 }),
		worldL: text(400, 85, 'surroundings', { size: 16, tone: 'muted' }),
		sys: particleBox(300, 130, 200, 160, {
			n: 20,
			heat: 1,
			phase: 0,
			seed: 3,
			tone: 'blue',
			label: 'the reaction (system)'
		}),
		o1: segment(290, 210, 150, 210, { width: 2.5, arrow: 'end', tone: 'accent' }),
		o2: segment(510, 210, 650, 210, { width: 2.5, arrow: 'end', tone: 'accent' }),
		oL: text(150, 180, 'energy spreads', { size: 15, tone: 'accent' }),
		oL2: text(650, 180, 'matter spreads', { size: 15, tone: 'accent' }),
		rule: text(400, 395, 'total entropy goes up → it can happen by itself', {
			size: 19,
			tone: 'result'
		})
	};
}

// ── Step 3: what entropy counts ─────────────────────────────────────────────
function entropy(): Entities {
	const box = (id: string, x: number, heat: number, l: string, w: string) => ({
		[id]: particleBox(x, 90, 200, 180, { n: 16, heat, phase: 0, seed: 11, tone: 'blue' }),
		[`${id}L`]: text(x + 100, 300, l, { size: 17 }),
		[`${id}W`]: text(x + 100, 330, w, { size: 15, tone: 'muted', bold: false })
	});
	return {
		h: text(400, 50, 'entropy: how many ways the particles and their energy can be arranged', {
			size: 17,
			w: 740
		}),
		...box('ice', 50, 0, 'ice', 'few ways'),
		...box('water', 300, 1, 'water', 'more ways'),
		...box('steam', 550, 2, 'steam', 'far more ways'),
		up: segment(90, 370, 710, 370, { width: 3, arrow: 'end', tone: 'result' }),
		upL: text(400, 400, 'entropy rises', { size: 17, tone: 'result' })
	};
}

// ── Step 4: the bookkeeping ─────────────────────────────────────────────────
function books(): Entities {
	return {
		world: rect(40, 60, 300, 300, { tone: 'muted', fill: 0.06, width: 2 }),
		worldL: text(190, 85, 'surroundings', { size: 16, tone: 'muted' }),
		sys: particleBox(110, 150, 160, 140, { n: 14, heat: 1, phase: 0, seed: 3, tone: 'blue' }),
		sysL: text(190, 320, 'system', { size: 16 }),
		heat: segment(275, 220, 330, 220, { width: 2.5, arrow: 'end', tone: 'accent' }),
		heatL: text(300, 195, 'heat', { size: 15, tone: 'accent' }),
		sum: panel(
			370,
			60,
			400,
			[
				'system: its own $\\Delta S$',
				'surroundings: $-\\Delta H \\div T$',
				'total: $\\Delta S - \\Delta H \\div T > 0$',
				'× $(-T)$: $\\Delta G = \\Delta H - T\\Delta S < 0$'
			],
			{ title: 'Entropy bookkeeping', size: 17, lineH: 50, highlight: 3 }
		),
		note: text(570, 330, 'at constant temperature and pressure', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		rule: text(400, 400, 'ΔG negative ⇔ total entropy up ⇔ it can go', { size: 19, tone: 'result' })
	};
}

// ── Step 5: melt the ice ────────────────────────────────────────────────────
function melt(raw: number) {
	const c = Math.min(20, Math.max(-20, Math.round(raw / 5) * 5));
	const TdS = (c + 273.15) * DS;
	const G = DH - TdS;
	const g = Math.abs(G) < 0.005 ? 0 : G;
	const sign = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
	const verdict =
		g > 0
			? 'ΔG > 0: the ice stays frozen'
			: g < 0
				? 'ΔG < 0: the ice melts'
				: 'ΔG = 0: ice and water stay side by side';
	const e: Entities = {
		ice: particleBox(40, 80, 220, 220, {
			n: 25,
			heat: g > 0 ? 0 : g < 0 ? 1 : 0.5,
			phase: 0,
			seed: 5,
			tone: 'blue'
		}),
		iceL: text(150, 330, `${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c)} °C`, { size: 22 }),
		hL: text(300, 95, 'cost: heat taken in, ΔH = +6.01 kJ/mol', { size: 16, anchor: 'start' }),
		hB: rect(300, 110, DH * PXKJ, 36, { tone: 'error', fill: 0.45, width: 1.5 }),
		sL: text(300, 185, `gain: freedom of the water, TΔS = ${TdS.toFixed(2)} kJ/mol`, {
			size: 16,
			anchor: 'start'
		}),
		sB: rect(300, 200, TdS * PXKJ, 36, { tone: 'result', fill: 0.45, width: 1.5 }),
		gL: text(530, 285, `ΔG = 6.01 − ${TdS.toFixed(2)} = ${sign(g)} kJ/mol`, { size: 19 }),
		v: text(530, 330, verdict, { size: 18, tone: g < 0 ? 'result' : g > 0 ? 'blue' : 'ink' }),
		b: text(400, 405, 'TΔS grows with temperature; at 0 °C it just matches the cost', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
	return { scene: { entities: e } };
}

// ── Step 6: the instant cold pack ───────────────────────────────────────────
function coldPack(): Entities {
	return {
		eq: text(400, 45, '$\\ce{NH4NO3(s) -> NH4+(aq) + NO3^-(aq)}$', { size: 22 }),
		dh: text(400, 85, 'ΔH ≈ +26 kJ/mol: heat is taken in', { size: 17, tone: 'error' }),
		pack: rect(60, 140, 280, 190, { tone: 'blue', fill: 0.15, width: 2.5 }),
		bag: glass('beaker', 200, 300, {
			fill: 0.6,
			liquid: 'blue',
			solid: 0.06,
			solidColor: '#ccc',
			text: 'water'
		}),
		packL: text(200, 360, 'cold pack: break the inner pouch', { size: 15 }),
		i1: text(560, 160, 'ions spread out through the water', { size: 16, w: 330 }),
		i2: text(560, 200, '→ the system’s entropy rises a lot', { size: 16, tone: 'result', w: 330 }),
		i3: text(560, 255, 'heat flows in from your skin', { size: 16, w: 330 }),
		i4: text(560, 295, '→ surroundings’ entropy falls, but less', {
			size: 16,
			tone: 'error',
			w: 330
		}),
		i5: text(560, 350, 'total: up, so it happens by itself', { size: 18, tone: 'result', w: 330 }),
		also: text(400, 410, 'the same reason sweat evaporating cools you', {
			size: 16,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 7: myth versus reality ─────────────────────────────────────────────
function versus(): Entities {
	const rows: [string, string][] = [
		['only heat-giving changes happen', 'total entropy decides; some take heat in'],
		['giving out heat is enough', 'freezing gives out heat, not at 20 °C'],
		['“spontaneous” means fast', 'it says whether, not how fast'],
		['entropy just means mess', 'it counts ways to share out energy']
	];
	const out: Entities = {
		hm: text(200, 45, 'common idea', { size: 18, tone: 'unknown' }),
		hr: text(580, 45, 'what chemists mean', { size: 18, tone: 'result' })
	};
	rows.forEach(([m, r], i) => {
		const y = 110 + i * 85;
		out[`m${i}`] = card(200, y, m, { w: 300, h: 60, tone: 'unknown', size: 16, crossed: true });
		out[`ar${i}`] = segment(365, y, 405, y, { width: 2.5, arrow: 'end' });
		out[`r${i}`] = card(580, y, r, { w: 320, h: 64, tone: 'result', size: 15 });
	});
	return out;
}

const idea_: CaseStudyInput = {
	category: 'ideas',
	uses: ['exothermic-and-endothermic', 'entropy', 'gibbs-free-energy'],
	lesson: {
		id: 'why-reactions-happen',
		title: 'Why reactions happen: it isn’t the heat',
		summary:
			'Ice melts and cold packs get cold, all by themselves, while taking heat in. What really decides whether a change can happen is entropy, not heat.',
		level: 'intermediate',
		minutes: 7,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Describe entropy as the number of ways to arrange particles and energy', step: 3 },
			{ text: 'See why ΔG = ΔH − TΔS < 0 means total entropy goes up', step: 4 },
			{ text: 'Use ΔG to explain why ice melts above 0 °C but not below', step: 5 },
			{ text: 'Explain how a cold pack can take in heat and still work by itself', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'The usual picture',
				chapter: 'problem',
				title: 'What most people think makes reactions go',
				body: [
					'Burning, rusting, an explosion: the reactions we notice give out heat. So many people conclude that a reaction happens only if it is <b>exothermic</b>, giving out heat, the way a ball rolls only downhill.',
					'But squeeze an instant cold pack and it turns icy cold all by itself. It takes heat in from your hand. How can that happen?'
				],
				changes: ['+ a burning candle', '+ an instant cold pack', '+ the common idea, as a claim'],
				scene: { entities: myth() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'What really decides',
				body: [
					'<b>A change can happen by itself when it increases the total entropy: the spreading out of energy and matter in the reaction and its surroundings together.</b>',
					'Giving out heat is one way to do that: the heat spreads into the surroundings. But matter spreading out counts too, and sometimes it counts for more. Chemists call such a change <b>spontaneous</b>.'
				],
				changes: [
					'− the candle and pack',
					'+ a system inside its surroundings',
					'+ energy and matter spreading'
				],
				scene: { entities: idea() }
			},
			{
				short: 'What entropy is',
				chapter: 'explore',
				title: 'What entropy counts',
				body: [
					'Entropy, $S$, measures <b>how many ways</b> the particles and their energy can be arranged. Ice has its molecules locked in a lattice: few ways. Liquid water has more. Steam, with molecules flying anywhere in the space, has far more.',
					'Energy works the same way: heat spread over many particles can be shared out in vastly more ways than heat bottled up in a few.'
				],
				changes: ['− the surroundings', '+ ice, water and steam', '+ entropy arrow'],
				scene: { entities: entropy() }
			},
			{
				short: 'The bookkeeping',
				chapter: 'derive',
				title: 'Two entries in one account',
				body: [
					'A reaction changes its own entropy by $\\Delta S$. It also changes the surroundings’ entropy: heat given out ($\\Delta H$ negative) raises it by $-\\Delta H \\div T$, with $T$ in kelvin. Heat taken in lowers it.',
					'The total must go up. At constant temperature and pressure, multiply that condition by $-T$ and you get <b>$\\Delta G = \\Delta H - T\\Delta S$, which must be negative</b>. Gibbs free energy, $G$, is just a way to keep both entries in one number.'
				],
				changes: ['− the three boxes', '+ system and surroundings', '+ the bookkeeping card'],
				scene: { entities: books() }
			},
			{
				short: 'Melt the ice',
				chapter: 'explore',
				title: 'Why ice melts at 0 °C',
				body: [
					'Melting ice takes in heat: $\\Delta H = +6.01$ kJ/mol, a cost. But the molecules gain freedom: $\\Delta S = +22.0$ J/(mol K), and the gain counts as $T\\Delta S$, which grows with temperature.',
					'Change the temperature. Below 0 °C the cost wins and ΔG is positive: ice stays ice. Above 0 °C the gain wins and the ice melts, <b>while taking heat in</b>. At 0 °C they balance.'
				],
				callout: {
					kind: 'tip',
					text: 'Here ΔH and ΔS are taken as fixed; over 40 °C they change only a little.'
				},
				changes: [
					'− the bookkeeping',
					'+ ice or water',
					'+ cost and gain bars',
					'+ temperature slider'
				],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'c', label: 'Temperature (°C)', min: -20, max: 20, step: 5, value: -10 }
					]
				},
				scene: melt(-10).scene,
				live: (vars) => melt(Number(vars.c))
			},
			{
				short: 'The cold pack',
				chapter: 'explore',
				title: 'Where you meet it: the instant cold pack',
				body: [
					'Many instant cold packs hold solid ammonium nitrate and a pouch of water. Break the pouch and the solid dissolves, taking in about 26 kJ of heat per mole. The pack quickly turns cold.',
					'Why does it dissolve at all? The ions escape their tidy crystal and spread through the water: a <b>big rise in the system’s entropy</b>, more than the fall in the surroundings’ entropy as heat flows in. Total entropy rises, so ΔG is negative.'
				],
				callout: {
					kind: 'concept',
					text: 'Sweat cools you the same way: water evaporating takes in heat, but the escaping vapour gains a lot of entropy.'
				},
				changes: [
					'− the ice and bars',
					'+ the dissolving equation',
					'+ the cold pack and its entropy account'
				],
				scene: { entities: coldPack() }
			},
			{
				short: 'What it isn’t',
				chapter: 'insight',
				title: 'What this does not say',
				body: [
					'Giving out heat is neither needed nor enough. Water freezing gives out heat, but at 20 °C it does not happen: the entropy loss of the water wins.',
					'And “spontaneous” says nothing about speed. Diamond turning into graphite is spontaneous at room temperature and pressure, yet a diamond does not change in a lifetime. How fast is a separate question, decided by the energy hill.'
				],
				callout: {
					kind: 'warn',
					text: 'Exothermic is not the same as spontaneous. What decides is the total entropy, or ΔG = ΔH − TΔS, never ΔH alone.'
				},
				changes: ['− the cold pack', '+ four common ideas, crossed out', '+ what chemists mean'],
				scene: { entities: versus() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A change can happen by itself when the total entropy (system + surroundings) goes up.</li><li>Giving out heat helps, because the heat spreads out, but matter spreading out counts too.</li><li>$\\Delta G = \\Delta H - T\\Delta S$ keeps the account: negative means it can go.</li><li>Ice melting above 0 °C and cold packs take heat in, yet happen by themselves.</li></ul>'
				],
				changes: ['− the comparison', '+ ice melting at 20 °C'],
				scene: melt(20).scene
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'An instant cold pack gets colder as its solid dissolves. What does this tell you?',
				choices: [
					{ text: 'Dissolving cannot be spontaneous, so something must be pushing it' },
					{
						text: 'A change that takes in heat can still happen by itself if entropy rises enough',
						correct: true
					},
					{ text: 'The solid must be giving out heat after all' }
				],
				explain:
					'The ions spreading through the water raise the total entropy, so ΔG is negative even though heat is taken in.'
			},
			{
				kind: 'choice',
				question:
					'Ice does not melt at −10 °C but does at +10 °C. In ΔG = ΔH − TΔS, what makes the difference?',
				choices: [
					{ text: 'TΔS grows with temperature until it outweighs ΔH', correct: true },
					{ text: 'ΔH changes from positive to negative' },
					{ text: 'ΔS becomes negative below 0 °C' }
				],
				explain:
					'ΔH and ΔS hardly change; the higher T makes the entropy gain, TΔS, larger than the heat cost.'
			},
			{
				kind: 'choice',
				question:
					'Diamond turning into graphite is spontaneous at room temperature. Why do diamonds last?',
				choices: [
					{ text: 'The change takes in heat, so it cannot happen' },
					{ text: 'Diamonds are kept too cold' },
					{
						text: 'Spontaneous says only that it can go, not how fast; this change is extremely slow',
						correct: true
					}
				],
				explain:
					'ΔG tells you whether a change can happen; the speed depends on the energy hill, which is very high here.'
			}
		]
	}
};

export default idea_;
