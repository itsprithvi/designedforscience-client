import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-thermodynamics/08-gibbs-free-energy.md
 * The kiln, the ΔG graph, the four-case grid and the diamond are built from
 * math-2d polygons, rects, segments, counters and text.
 *
 * Numbers (checked with python3): limestone ΔH +178.3 kJ/mol, ΔS +160.6
 * J/(K mol). ΔG = 178.3 − 0.1606 T: 298 K +130.4; 900 K +33.8; 1200 K −14.4;
 * 1500 K −62.6; zero at 1110 K (837 °C). H2O2 −196.0 / +125.8 → −233.5;
 * O3 +285.4 / −137.8 → +326.5; cold pack 25.7 − 298 × 0.1087 = −6.7;
 * diamond → graphite −1.9 − 298 × 0.0033 = −2.9 kJ/mol.
 */

type Entities = Record<string, Entity>;

const DH = 178.3;
const DS = 0.1606;
const dG = (T: number) => DH - T * DS;
const fmt = (v: number) => (v >= 0 ? `+${v.toFixed(1)}` : `−${(-v).toFixed(1)}`);

// ── Step 1: the kiln ───────────────────────────────────────────────────────
function lumps(xs: number[], y: number, tone: Tone, prefix: string, r = 13): Entities {
	const out: Entities = {};
	xs.forEach((x, i) => (out[`${prefix}${i}`] = counter(x, y, { r, tone })));
	return out;
}

function kiln(): Entities {
	return {
		kiln: polygon([90, 140, 270, 140, 300, 390, 60, 390], { tone: 'muted', fill: 0.25 }),
		...lumps([130, 165, 200, 235], 250, 'muted', 'a'),
		...lumps([115, 150, 185, 220, 255], 285, 'muted', 'b'),
		...lumps([110, 150, 190, 230, 270], 360, 'error', 'f', 10),
		kilnL: text(180, 415, 'lime kiln, about 900 °C', { size: 16 }),
		eq: text(560, 80, '$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$', { size: 20 }),
		dh: text(560, 130, '$\\Delta H = +178.3$ kJ/mol: heat cost', { size: 17 }),
		ds: text(560, 170, '$\\Delta S = +160.6$ J/(K mol): spreading gain', { size: 17 }),
		cold: text(560, 240, 'At 25 °C: nothing happens', { size: 17 }),
		hot: text(560, 280, 'In the kiln: chuna forms', { size: 17 }),
		ask: text(560, 350, 'Where is the switch-over?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 2: the derivation ─────────────────────────────────────────────────
function derivation(): Entities {
	return {
		work: panel(
			40,
			60,
			440,
			[
				'$\\Delta S_\\text{total} = \\Delta S + \\Delta S_\\text{surr}$',
				'$\\Delta S_\\text{surr} = -\\Delta H \\div T$',
				'$\\Delta S_\\text{total} = \\Delta S - \\Delta H \\div T$',
				'Multiply by $-T$:',
				'$-T\\Delta S_\\text{total} = \\Delta H - T\\Delta S$',
				'Call this $\\Delta G$'
			],
			{ title: 'Total entropy decides', size: 18, highlight: 5 }
		),
		big: text(640, 180, '$\\Delta G = \\Delta H - T\\Delta S$', { size: 28, tone: 'result' }),
		rule: text(640, 240, 'it goes if $\\Delta G < 0$', { size: 18 })
	};
}

// ── Step 3: room temperature ───────────────────────────────────────────────
function shelf(revealed: boolean): Entities {
	const out: Entities = {
		shelf: segment(60, 300, 360, 300, { width: 4 }),
		...lumps([120, 160, 200, 240, 280], 285, 'muted', 'a'),
		shelfL: text(210, 340, 'limestone at 25 °C', { size: 16 }),
		work: panel(
			420,
			80,
			355,
			[
				'$\\Delta S = 160.6$ J $= 0.1606$ kJ',
				'$\\Delta G = 178.3 - 298 \\times 0.1606$',
				revealed ? '$= 178.3 - 47.9 = +130.4$ kJ/mol' : '$= ?$'
			],
			{ title: 'At 25 °C = 298 K', size: 17, highlight: 2 }
		)
	};
	if (revealed)
		out.verdict = text(600, 300, 'ΔG positive: it does not go', { size: 18, tone: 'error' });
	return out;
}

// ── Step 4: the ΔG graph ───────────────────────────────────────────────────
const gx = (T: number) => 80 + (T * 400) / 1500;
const gy = (G: number) => 380 - ((G + 100) * 320) / 300;

function graph(Traw: number) {
	const T = Math.max(300, Math.min(1500, Math.round(Traw / 100) * 100));
	const G = dG(T);
	const goes = G < 0;
	const out: Entities = {
		xAx: segment(80, 380, 485, 380, { width: 2 }),
		yAx: segment(80, 380, 80, 55, { width: 2, arrow: 'end' }),
		xL: text(280, 420, 'T (K)', { size: 15, tone: 'muted' }),
		yL: text(92, 50, 'ΔG (kJ/mol)', { size: 15, tone: 'muted', anchor: 'start' }),
		zero: segment(80, gy(0), 480, gy(0), { dashed: true, width: 1.5, tone: 'muted' }),
		line: segment(gx(0), gy(DH), gx(1500), gy(dG(1500)), { width: 3, tone: 'blue' }),
		cross: text(gx(1110) - 10, gy(0) + 22, '1110 K (837 °C)', {
			size: 15,
			tone: 'result',
			anchor: 'end'
		}),
		dot: counter(gx(T), gy(G), { r: 8, tone: goes ? 'result' : 'error' }),
		card: panel(
			520,
			80,
			255,
			[
				`$T\\Delta S$ = ${(T * DS).toFixed(1)}`,
				`$\\Delta G$ = ${fmt(G)} kJ/mol`,
				goes ? 'goes' : 'does not go'
			],
			{ title: `T = ${T} K (${T - 273} °C)`, size: 17, highlight: 2 }
		)
	};
	[0, 500, 1000, 1500].forEach((t, i) => {
		out[`tx${i}`] = text(gx(t), 398, String(t), { size: 14, tone: 'muted' });
	});
	[-100, 0, 100, 200].forEach((g, i) => {
		out[`ty${i}`] = text(72, gy(g), String(g).replace('-', '−'), {
			size: 14,
			tone: 'muted',
			anchor: 'end'
		});
	});
	return {
		scene: { entities: out },
		metrics: {
			temp: `${T} K (${T - 273} °C)`,
			dg: `${fmt(G)} kJ/mol`,
			go: goes ? 'yes' : 'no'
		}
	};
}

// ── Step 5: four cases ─────────────────────────────────────────────────────
const CELLS: [string, string, number, number][] = [
	['always', 'always goes', 260, 70],
	['cold', 'goes when cold', 400, 70],
	['hot', 'goes when hot', 260, 150],
	['never', 'never goes', 400, 150]
];

const CASES: Record<
	string,
	{ eq: string; vals: string; verdict: string; dg: string; go: string; temp: string }
> = {
	always: {
		eq: '$\\ce{2H2O2(l) -> 2H2O(l) + O2(g)}$',
		vals: 'ΔH = −196.0 kJ/mol · ΔS = +125.8 J/(K mol)',
		verdict: 'ΔG negative at every temperature (−233.5 kJ/mol at 298 K)',
		dg: '−233.5 kJ/mol',
		go: 'yes',
		temp: '298 K (25 °C)'
	},
	cold: {
		eq: '$\\ce{H2O(l) -> H2O(s)}$',
		vals: 'ΔH = −6.01 kJ/mol · ΔS = −22.0 J/(K mol)',
		verdict: 'goes below 273 K (0 °C)',
		dg: 'negative below 273 K',
		go: 'when cold',
		temp: 'below 273 K'
	},
	hot: {
		eq: '$\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$',
		vals: 'ΔH = +178.3 kJ/mol · ΔS = +160.6 J/(K mol)',
		verdict: 'goes above 1110 K (837 °C)',
		dg: 'negative above 1110 K',
		go: 'when hot',
		temp: 'above 1110 K'
	},
	never: {
		eq: '$\\ce{3O2(g) -> 2O3(g)}$',
		vals: 'ΔH = +285.4 kJ/mol · ΔS = −137.8 J/(K mol)',
		verdict: 'ΔG positive at every temperature (+326.5 kJ/mol at 298 K)',
		dg: '+326.5 kJ/mol',
		go: 'no',
		temp: '298 K (25 °C)'
	}
};

function grid(chosen: string | null, dy = 0): Entities {
	const out: Entities = {
		hS1: text(330, 55 + dy, 'ΔS +', { size: 16 }),
		hS2: text(470, 55 + dy, 'ΔS −', { size: 16 }),
		hH1: text(245, 110 + dy, 'ΔH −', { size: 16, anchor: 'end' }),
		hH2: text(245, 190 + dy, 'ΔH +', { size: 16, anchor: 'end' })
	};
	for (const [id, label, x, y] of CELLS) {
		const on = id === chosen;
		out[`c_${id}`] = rect(x, y + dy, 140, 80, {
			tone: on ? 'accent' : 'muted',
			fill: on ? 0.35 : 0.08,
			width: 2
		});
		out[`t_${id}`] = text(x + 70, y + dy + 40, label, { size: 15 });
	}
	return out;
}

function cases(key: string) {
	const k = CASES[key] ? key : 'always';
	const c = CASES[k]!;
	return {
		scene: {
			entities: {
				...grid(k),
				eq: text(400, 285, c.eq, { size: 20 }),
				vals: text(400, 330, c.vals, { size: 16 }),
				verdict: text(400, 375, c.verdict, { size: 16, tone: 'result' })
			}
		},
		metrics: { temp: c.temp, dg: c.dg, go: c.go }
	};
}

// ── Step 6: the cold pack ──────────────────────────────────────────────────
function coldPack(revealed: boolean): Entities {
	const out: Entities = {
		eq: text(400, 70, '$\\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$', { size: 20 }),
		dh: text(400, 130, '$\\Delta H = +25.7$ kJ/mol', { size: 18 }),
		ds: text(400, 170, '$\\Delta S = +108.7$ J/(K mol)', { size: 18 }),
		t: text(400, 210, '$T = 25$ °C', { size: 18 }),
		ask: text(400, 260, '$\\Delta G = ?$', { size: 20, tone: revealed ? 'result' : 'unknown' })
	};
	if (revealed)
		out.work = panel(
			170,
			290,
			460,
			['$\\Delta G = 25.7 - 298 \\times 0.1087 = 25.7 - 32.4$', '$= -6.7$ kJ/mol: it goes'],
			{ size: 17, highlight: 1 }
		);
	return out;
}

// ── Step 7: diamond and graphite ───────────────────────────────────────────
function diamond(): Entities {
	return {
		gem: polygon([120, 130, 200, 130, 230, 170, 160, 260, 90, 170], { tone: 'blue', fill: 0.25 }),
		gemTop: segment(90, 170, 230, 170, { width: 1.5, tone: 'blue' }),
		gemL: text(160, 290, 'diamond', { size: 16 }),
		go: segment(260, 195, 360, 195, { arrow: 'end', width: 2.5 }),
		lead: rect(390, 150, 80, 90, { tone: 'ink', fill: 0.7 }),
		leadL: text(430, 290, 'graphite', { size: 16 }),
		eq: text(280, 340, '$\\ce{C(diamond) -> C(graphite)}$', { size: 19 }),
		card: panel(
			520,
			110,
			255,
			['ΔH = −1.9 kJ/mol', 'ΔS = +3.3 J/(K mol)', 'ΔG = −2.9 kJ/mol', 'Speed: far too slow to see'],
			{ title: 'At 298 K', size: 16, highlight: 3 }
		)
	};
}

const lesson: LessonInput = {
	id: 'gibbs-free-energy',
	title: 'Gibbs free energy: will it go?',
	summary:
		'Limestone sits on a shelf for ever, yet in a kiln it turns into chuna. One number, ΔG = ΔH − TΔS, tells you whether a reaction will go, and at what temperature it starts.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['entropy'],
	metrics: [
		{ key: 'temp', label: 'Temperature' },
		{ key: 'dg', label: 'ΔG' },
		{ key: 'go', label: 'Will it go?' }
	],
	goals: [
		{ text: 'Derive ΔG = ΔH − TΔS from the total entropy', step: 2 },
		{
			text: 'Use the sign of ΔG to decide whether a reaction goes at a given temperature',
			step: 3
		},
		{ text: 'Find the temperature at which a reaction starts to go: T = ΔH ÷ ΔS', step: 4 },
		{ text: 'Sort reactions into the four cases of ΔH and ΔS signs', step: 5 }
	],
	steps: [
		{
			short: 'Lime kiln',
			chapter: 'problem',
			title: 'Why does limestone break down only when it is very hot?',
			body: [
				'Limestone, $\\ce{CaCO3}$, can stay unchanged in a wall for centuries. In a lime kiln at about 900 °C it breaks down into chuna (quicklime, $\\ce{CaO}$) and carbon dioxide.',
				'The reaction costs heat (ΔH positive) but makes a gas, so entropy rises (ΔS positive). One pulls each way. Who wins, and at what temperature does the winner change?'
			],
			callout: {
				kind: 'concept',
				text: 'Both numbers come from earlier lessons: ΔH from formation enthalpies, ΔS from standard entropies.'
			},
			changes: ['+ lime kiln', '+ the limestone reaction with ΔH and ΔS', '+ the question'],
			metrics: { temp: '?', dg: '?', go: '?' },
			scene: { entities: kiln() }
		},
		{
			short: 'One number',
			chapter: 'derive',
			title: 'From total entropy to ΔG',
			body: [
				'From the last lesson: a change goes on its own when the total entropy rises, and the surroundings gain $-\\Delta H \\div T$. So $\\Delta S_\\text{total} = \\Delta S - \\Delta H \\div T$.',
				'Multiply both sides by $-T$. That flips the sign, so “total entropy goes up” becomes “this quantity goes down”. It is called the <b>Gibbs free energy change</b>: $\\Delta G = \\Delta H - T\\Delta S$. <b>A reaction can go on its own when ΔG is negative.</b>'
			],
			callout: {
				kind: 'concept',
				text: 'ΔG needs only numbers about the reacting chemicals, ΔH and ΔS, plus the temperature. It is named after Josiah Willard Gibbs, who worked it out in the 1870s.'
			},
			changes: ['− kiln', '+ working from total entropy', '+ ΔG = ΔH − TΔS'],
			metrics: { temp: '?', dg: '?', go: '?' },
			scene: { entities: derivation() }
		},
		{
			short: 'At room temperature',
			chapter: 'predict',
			title: 'Does limestone break down at 25 °C?',
			body: [
				'At 25 °C, T = 298 K. Entropy is in joules, enthalpy in kilojoules, so first change ΔS to 0.1606 kJ/(K mol). Then put the numbers into ΔG = ΔH − TΔS.',
				'Does limestone break down on its own at room temperature?'
			],
			revealBody: [
				'$\\Delta G = 178.3 - 47.9 = $ <b>+130.4 kJ/mol</b>. Positive, so it doesn’t go. At 298 K the entropy gain, TΔS = 47.9 kJ/mol, is far too small to pay the heat cost of 178.3.'
			],
			changes: [
				'− working',
				'+ limestone on a shelf',
				'+ ΔG at 298 K',
				'~ (after you answer) ΔG = +130.4'
			],
			metrics: { temp: '298 K (25 °C)', dg: '?', go: '?' },
			predict: {
				question: 'At 25 °C, limestone…',
				choices: [
					{
						text: 'breaks down, because it makes a gas and entropy increases',
						hint: 'Entropy does increase, but count it with the heat cost: ΔG = 178.3 − 47.9. Is that negative?'
					},
					{ text: 'does not break down: ΔG is positive', correct: true },
					{
						text: 'can never break down by itself, because the reaction is endothermic',
						hint: '“Never” is too strong. ΔG at 298 K is positive, but TΔS grows with temperature. The next step shows what happens when it is hotter.'
					}
				]
			},
			scene: { entities: shelf(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: shelf(true) },
							metrics: { temp: '298 K (25 °C)', dg: '+130.4 kJ/mol', go: 'no' }
						}
					: {}
		},
		{
			short: 'Turn up the heat',
			chapter: 'explore',
			title: 'Above 1110 K, ΔG turns negative',
			body: [
				'ΔH and ΔS hardly change with temperature, so treat them as fixed. But the entropy term, TΔS, grows as T rises. Drag the temperature.',
				'ΔG falls in a straight line. It reaches zero where $T\\Delta S = \\Delta H$: $T = 178\\,300 \\div 160.6 = $ <b>1110 K (837 °C)</b>. Hotter than that, ΔG is negative and limestone breaks down. That is why lime kilns run at about 900 °C.'
			],
			callout: {
				kind: 'tip',
				text: 'The switch-over temperature is $T = \\Delta H \\div \\Delta S$, with both in joules (or both in kilojoules).'
			},
			changes: ['− shelf', '+ graph of ΔG against temperature', '+ slider: temperature'],
			metrics: { temp: '300 K (27 °C)', dg: '+130.1 kJ/mol', go: 'no' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Temperature (K)', min: 300, max: 1500, step: 100, value: 300 }
				]
			},
			scene: graph(300).scene,
			live: (v) => graph(Number(v.t))
		},
		{
			short: 'Four cases',
			chapter: 'technique',
			title: 'The signs of ΔH and ΔS decide',
			body: [
				'Switch between the four cases. When ΔH is negative and ΔS positive, both parts of ΔH − TΔS are negative: the reaction always goes. When ΔH is positive and ΔS negative, both are positive: it never goes on its own.',
				'In the other two cases, temperature decides. A big T makes the TΔS term win, so a reaction with positive ΔS goes when hot, and one with negative ΔS goes only when cold.'
			],
			callout: {
				kind: 'insight',
				text: '“Never” means never by itself. Ozone does form high in the air, but only because ultraviolet light from the Sun pushes energy in.'
			},
			changes: [
				'− graph',
				'+ grid of four cases',
				'+ one example for each',
				'+ switch: always, when cold, when hot, never'
			],
			metrics: { temp: '298 K (25 °C)', dg: '−233.5 kJ/mol', go: 'yes' },
			interact: {
				kind: 'toggle',
				key: 'case',
				label: 'Case',
				value: 'always',
				options: [
					{ value: 'always', label: 'Always' },
					{ value: 'cold', label: 'When cold' },
					{ value: 'hot', label: 'When hot' },
					{ value: 'never', label: 'Never' }
				]
			},
			scene: cases('always').scene,
			live: (v) => cases(String(v.case))
		},
		{
			short: 'Your turn: cold pack',
			chapter: 'technique',
			title: 'Will the cold pack work at 25 °C?',
			body: [
				'In the last lesson the cold pack dissolved on its own even though it takes in heat. Now check it with numbers. Find ΔG for dissolving ammonium nitrate at 25 °C.',
				'Hint: change ΔS to kJ/(K mol) and the temperature to kelvin first.'
			],
			revealBody: [
				'$\\Delta G = 25.7 - 298 \\times 0.1087 = 25.7 - 32.4 = $ <b>−6.7 kJ/mol</b>. Negative, so it dissolves on its own: the entropy gain beats the heat cost.'
			],
			changes: ['− grid', '+ cold-pack data', '~ (after you answer) the working'],
			metrics: { temp: '298 K (25 °C)', dg: '?', go: '?' },
			interact: {
				kind: 'input',
				prompt: 'ΔG in kJ/mol (include the sign)',
				answer: -6.7,
				tolerance: 0.1,
				hints: [
					{
						values: [6.7],
						text: 'Right size. TΔS (32.4) is bigger than ΔH (25.7), so ΔG is negative.'
					},
					{
						values: [-32366.9, -32367],
						text: 'ΔS is in joules. Use 0.1087 kJ/(K mol), not 108.7.'
					},
					{ values: [23.0], text: 'Use kelvin: 25 °C is 298 K.' }
				],
				otherHint: 'ΔG = 25.7 − 298 × 0.1087.'
			},
			scene: { entities: coldPack(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: coldPack(true) },
							metrics: { temp: '298 K (25 °C)', dg: '−6.7 kJ/mol', go: 'yes' }
						}
					: {}
		},
		{
			short: 'Will go, not fast',
			chapter: 'insight',
			title: 'Negative ΔG doesn’t mean fast',
			body: [
				'Diamond turning into graphite (the “lead” in a pencil) has ΔG = −2.9 kJ/mol at room temperature. So diamonds can turn into graphite on their own. Yet a diamond ring lasts for ever.',
				'ΔG says <b>whether</b> a reaction can go, not <b>how fast</b>. For diamond, the carbon atoms would have to break strong bonds first, and almost none have the energy. The change is far too slow to notice.'
			],
			callout: {
				kind: 'warn',
				text: 'A negative ΔG means “can go on its own”, not “goes quickly”. Methane and air have a hugely negative ΔG, yet a gas stove’s methane waits safely until a spark lights it. How fast is a separate question: kinetics.'
			},
			changes: ['− cold-pack data', '+ diamond and graphite', '+ ΔG card'],
			metrics: { temp: '298 K (25 °C)', dg: '−2.9 kJ/mol', go: 'yes, but very slowly' },
			scene: { entities: diamond() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>$\\Delta G = \\Delta H - T\\Delta S$</b>; it comes from the total entropy: $\\Delta G = -T\\Delta S_\\text{total}$.</li><li><b>ΔG negative: the reaction can go on its own.</b> ΔG positive: it can’t.</li><li>Change ΔS to kJ/(K mol) and T to kelvin before you calculate.</li><li>ΔH and ΔS signs give four cases; when they pull opposite ways, the switch-over is at $T = \\Delta H \\div \\Delta S$.</li><li>ΔG says whether, not how fast.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: internal energy and the first law. What exactly is the “heat” in ΔH, and what about work?'
			},
			changes: ['− diamond', '+ the ΔG equation and the four cases'],
			metrics: { temp: '1110 K (837 °C)', dg: '0 kJ/mol', go: 'switch-over' },
			scene: {
				entities: {
					big: text(400, 100, '$\\Delta G = \\Delta H - T\\Delta S$', {
						size: 30,
						tone: 'result'
					}),
					...grid(null, 80),
					sw: text(400, 360, 'switch-over: $T = \\Delta H \\div \\Delta S$', { size: 18 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A reaction has ΔH = −100 kJ/mol and ΔS = −200 J/(K mol). What is ΔG at 300 K in kJ/mol (include the sign)?',
			answer: -40,
			tolerance: 0.5,
			unit: 'kJ/mol',
			explain:
				'$\\Delta S = -0.200$ kJ/(K mol): $\\Delta G = -100 - 300 \\times (-0.200) = -100 + 60 = -40$ kJ/mol.'
		},
		{
			kind: 'choice',
			question:
				'For that same reaction (ΔH = −100 kJ/mol, ΔS = −200 J/(K mol)), above which temperature can it no longer go on its own?',
			choices: [{ text: '0.5 K' }, { text: '500 °C' }, { text: '500 K', correct: true }],
			explain:
				'ΔG = 0 at $T = \\Delta H \\div \\Delta S = 100 \\div 0.200 = 500$ K; hotter than that, $-T\\Delta S$ wins and ΔG turns positive.'
		},
		{
			kind: 'choice',
			question: 'A reaction has ΔH positive and ΔS negative. It can go on its own…',
			choices: [
				{ text: 'only at high temperature' },
				{ text: 'only at low temperature' },
				{ text: 'at no temperature', correct: true }
			],
			explain: 'Both terms make ΔG positive: $\\Delta H > 0$ and $-T\\Delta S > 0$.'
		}
	]
};

export default lesson;
