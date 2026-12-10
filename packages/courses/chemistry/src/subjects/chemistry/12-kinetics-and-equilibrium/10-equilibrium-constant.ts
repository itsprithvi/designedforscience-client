import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, rect, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/10-equilibrium-constant.md
 * H2 + I2 ⇌ 2HI at 450 °C. Flasks (mol/dm³): A 0.0010, 0.0020, 0.010; B 0.0080, 0.0010, 0.020;
 * C 0.0090, 0.0020, 0.030. HI/(H2·I2) = 5000, 2500, 1670; HI/(H2+I2) = 3.3, 2.2, 2.7;
 * HI²/(H2·I2) = 50, 50, 50. Literature Kc ≈ 54 (430 °C), 50 (450 °C), 46 (490 °C).
 * A ⇌ B, 20 particles: B = 20K/(1+K) → 0, 10, 18, 20 for K = 0.001, 1, 10, 1000.
 * Your turn: Q = 0.010² ÷ (0.0020 × 0.0020) = 25.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{H2 + I2 <=> 2HI}$';
const VIOLET = '#8e44ad';
const FLASKS = [
	['A', '0.0010', '0.0020', '0.010'],
	['B', '0.0080', '0.0010', '0.020'],
	['C', '0.0090', '0.0020', '0.030']
];
const HEAD = ['flask', '[$\\ce{H2}$]', '[$\\ce{I2}$]', '[$\\ce{HI}$]'];

// ── step 1 ──────────────────────────────────────────────────────────────────
function flasks(): Entities {
	const alphas = [0.26, 0.14, 0.26]; // violet follows [I2]: 0.0020, 0.0010, 0.0020
	const e: Entities = {
		eq: text(400, 40, EQ, { size: 22 }),
		q: text(620, 40, '?', { size: 24, tone: 'unknown' }),
		tab: table(130, 265, [HEAD, ...FLASKS], { colW: [120, 130, 130, 130], rowH: 32, size: 16 }),
		note: text(680, 200, 'all at 450 °C, sealed', { size: 15, tone: 'muted' })
	};
	['A', 'B', 'C'].forEach((n, i) => {
		const x = 120 + i * 180;
		e[`f${n}`] = glass('round', x, 220, {
			w: 90,
			h: 120,
			fill: 0.95,
			liquid: VIOLET,
			liquidAlpha: alphas[i]!,
			stopper: true
		});
		e[`fl${n}`] = text(x, 243, n, { size: 18 });
	});
	return e;
}

// ── step 2: try formulas ────────────────────────────────────────────────────
const FORMULAS: Record<string, { tex: string; head: string; vals: string[]; ok: boolean }> = {
	f1: {
		tex: '$[\\ce{HI}] \\div ([\\ce{H2}][\\ce{I2}])$',
		head: 'ratio',
		vals: ['5000', '2500', '1670'],
		ok: false
	},
	f2: {
		tex: '$[\\ce{HI}] \\div ([\\ce{H2}] + [\\ce{I2}])$',
		head: 'ratio',
		vals: ['3.3', '2.2', '2.7'],
		ok: false
	},
	f3: {
		tex: '$[\\ce{HI}]^2 \\div ([\\ce{H2}][\\ce{I2}])$',
		head: 'ratio',
		vals: ['50', '50', '50'],
		ok: true
	}
};

function pattern(which: string) {
	const key = FORMULAS[which] ? which : 'f1';
	const f = FORMULAS[key]!;
	return {
		scene: {
			entities: {
				tab: table(40, 90, [[...HEAD, f.head], ...FLASKS.map((r, i) => [...r, f.vals[i]!])], {
					colW: [80, 95, 95, 95, 90],
					rowH: 46,
					size: 16,
					...(f.ok ? { highlightCol: 4 } : {})
				}),
				eq: text(240, 60, EQ, { size: 18 }),
				form: text(620, 140, f.tex, { size: 22 }),
				verdict: text(620, 200, f.ok ? 'the same every time' : 'not constant', {
					size: 20,
					tone: f.ok ? 'result' : 'error'
				}),
				...(f.ok
					? { kc: text(620, 260, '$K_c$ = 50 at 450 °C', { size: 20, tone: 'result' }) }
					: {})
			}
		},
		metrics: { K: f.ok ? '50' : '?', T: '450 °C', Q: '—' }
	};
}

// ── step 3: why squared ─────────────────────────────────────────────────────
function whySquared(): Entities {
	return {
		eq: text(220, 90, '$\\ce{H2 + I2 <=> HI + HI}$', { size: 22 }),
		rates: panel(
			30,
			140,
			390,
			[
				'forward: $\\ce{H2}$ meets $\\ce{I2}$',
				'rate $= k_f[\\ce{H2}][\\ce{I2}]$',
				'backward: HI meets HI',
				'rate $= k_b[\\ce{HI}][\\ce{HI}] = k_b[\\ce{HI}]^2$'
			],
			{ size: 17, lineH: 46 }
		),
		eqm: panel(
			450,
			140,
			320,
			[
				'forward rate = backward rate',
				'$k_f[\\ce{H2}][\\ce{I2}] = k_b[\\ce{HI}]^2$',
				'$\\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = \\dfrac{k_f}{k_b} = K_c$'
			],
			{ title: 'At equilibrium', size: 17, lineH: 46, highlight: 2 }
		)
	};
}

// ── step 4: write Kc ────────────────────────────────────────────────────────
function writeKc(revealed: boolean) {
	const e: Entities = {
		eq: text(400, 70, '$\\ce{N2 + 3H2 <=> 2NH3}$', { size: 24 }),
		rule: panel(
			150,
			120,
			500,
			[
				'$\\ce{aA + bB <=> cC + dD}$',
				revealed ? '$K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$' : '$K_c = ?$'
			],
			{ size: 20, lineH: 50, ...(revealed ? { highlight: 1 } : {}) }
		)
	};
	if (revealed)
		e.haber = text(400, 330, '$K_c = \\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$', {
			size: 30,
			tone: 'result'
		});
	return {
		scene: { entities: e },
		metrics: {
			K: revealed ? '$[\\ce{NH3}]^2 \\div [\\ce{N2}][\\ce{H2}]^3$' : '?',
			T: '—',
			Q: '—'
		}
	};
}

// ── step 5: size of K ───────────────────────────────────────────────────────
const SIZES: Record<string, { b: number; verdict: string }> = {
	'0.001': { b: 0, verdict: 'almost all reactant' },
	'1': { b: 10, verdict: 'about half and half' },
	'10': { b: 18, verdict: 'mostly product' },
	'1000': { b: 20, verdict: 'almost all product' }
};
const SPOTS: [number, number][] = Array.from({ length: 20 }, (_, i) => [
	100 + (i % 5) * 65,
	115 + Math.floor(i / 5) * 60
]);

function sizeK(which: string) {
	const key = SIZES[which] ? which : '1';
	const s = SIZES[key]!;
	const e: Entities = {
		box: rect(60, 80, 340, 260, { tone: 'muted', fill: 0 }),
		eq: text(230, 50, '$\\ce{A <=> B}$', { size: 20 }),
		kExpr: text(230, 385, '$K_c = [B] \\div [A]$', { size: 18 }),
		kVal: text(600, 120, `$K_c$ = ${key}`, { size: 22 }),
		cnt: text(600, 180, `A: ${20 - s.b}, B: ${s.b}`, { size: 20 }),
		verdict: text(600, 240, s.verdict, { size: 20, tone: s.b >= 18 ? 'result' : 'ink' })
	};
	SPOTS.forEach(([x, y], i) => {
		const isB = i < s.b;
		e[`m${i}`] = counter(x, y, { r: 16, tone: isB ? 'accent' : 'blue', text: isB ? 'B' : 'A' });
	});
	return { scene: { entities: e }, metrics: { K: key, T: '—', Q: '—' } };
}

// ── step 6: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	const lines = [
		`${EQ}, $K_c$ = 50 at 450 °C`,
		'$[\\ce{H2}]$ = 0.0020, $[\\ce{I2}]$ = 0.0020, $[\\ce{HI}]$ = 0.010',
		revealed
			? '$Q = 1.0 \\times 10^{-4} \\div 4.0 \\times 10^{-6} = 25$'
			: '$Q = \\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]} = ?$',
		...(revealed ? ['$Q < K_c$: not at equilibrium', 'more HI forms until Q = 50'] : [])
	];
	const e: Entities = {
		fl: glass('round', 160, 300, {
			w: 120,
			h: 160,
			fill: 0.95,
			liquid: VIOLET,
			liquidAlpha: 0.25,
			stopper: true,
			label: '450 °C'
		}),
		work: panel(320, 60, 460, lines, {
			title: 'Your turn',
			size: 17,
			lineH: 46,
			highlight: revealed ? 4 : 2
		})
	};
	if (revealed) e.dir = text(160, 380, '→ goes forward', { size: 18, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { K: '50', T: '450 °C', Q: revealed ? '25, goes forward' : '?' }
	};
}

// ── step 7: only temperature ────────────────────────────────────────────────
function onlyT(): Entities {
	return {
		tab: table(
			60,
			100,
			[
				['temperature', '$K_c$'],
				['430 °C', 'about 54'],
				['450 °C', 'about 50'],
				['490 °C', 'about 46']
			],
			{ colW: [160, 140], rowH: 50, size: 17 }
		),
		eq: text(210, 330, EQ, { size: 18 }),
		rules: panel(
			420,
			70,
			360,
			[
				'Q < K: goes forward →',
				'Q = K: at equilibrium',
				'Q > K: goes backward ←',
				'starting amounts: K unchanged',
				'temperature: K changes'
			],
			{ size: 17, lineH: 46, highlight: 4 }
		)
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		kc: text(210, 130, '$K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$', { size: 28 }),
		gen: text(210, 230, '$\\ce{aA + bB <=> cC + dD}$', { size: 18 }),
		rules: panel(
			420,
			60,
			360,
			[
				'products on top, reactants below',
				'coefficients become powers',
				'big K: mostly products',
				'Q < K: forward; Q > K: backward',
				'K changes only with temperature'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'equilibrium-constant',
	title: 'The equilibrium constant K',
	summary:
		'Three flasks of hydrogen and iodine settle into three different mixtures, yet one number comes out the same every time. Find that number, Kc, and use it to tell which way a reaction will go.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['dynamic-equilibrium', 'concentration'],
	metrics: [
		{ key: 'K', label: '$K_c$' },
		{ key: 'T', label: 'Temperature' },
		{ key: 'Q', label: 'Q now' }
	],
	goals: [
		{ text: 'Find the combination of concentrations that stays constant at equilibrium', step: 2 },
		{ text: 'Write $K_c$ for any equation, with coefficients as powers', step: 4 },
		{ text: 'Read the size of $K_c$: mostly products or mostly reactants', step: 5 },
		{ text: 'Compare $Q$ with $K_c$ to tell which way a mixture will go', step: 6 }
	],
	steps: [
		{
			short: 'Three flasks',
			chapter: 'problem',
			title: 'Different mixtures: is there a pattern?',
			body: [
				'Seal hydrogen and violet iodine vapour in three flasks with different starting amounts, and heat them all to 450 °C. Each flask reaches equilibrium, making colourless hydrogen iodide: $\\ce{H2 + I2 <=> 2HI}$.',
				'The three mixtures end up completely different. The table shows the equilibrium concentrations. Is there anything they have in common?'
			],
			callout: {
				kind: 'concept',
				text: 'Square brackets mean concentration in mol/dm³ (mol/L). Here they are the concentrations once each flask has reached equilibrium.'
			},
			changes: ['+ three flasks at 450 °C', '+ their equilibrium concentrations', '+ the question'],
			metrics: { K: '?', T: '450 °C', Q: '?' },
			scene: { entities: flasks() }
		},
		{
			short: 'Find the pattern',
			chapter: 'explore',
			title: 'One ratio comes out the same',
			body: [
				'Try combining the three concentrations in different ways. Switch between the formulas and look down the last column.',
				'The first two give a different number for every flask. The third, with $[\\ce{HI}]$ <b>squared</b>, gives 50 every time. This number is the <b>equilibrium constant</b>, $K_c$. For this reaction at 450 °C, $K_c = 50$.'
			],
			callout: {
				kind: 'insight',
				text: 'Products go on top, reactants underneath. $K_c$ is the same whatever amounts you start with, as long as the temperature is the same.'
			},
			changes: ['− flasks', '+ a column for the ratio', '+ switch: which formula'],
			metrics: pattern('f1').metrics,
			interact: {
				kind: 'toggle',
				key: 'f',
				label: 'Formula',
				value: 'f1',
				options: [
					{ value: 'f1', label: 'HI ÷ (H₂ × I₂)' },
					{ value: 'f2', label: 'HI ÷ (H₂ + I₂)' },
					{ value: 'f3', label: 'HI² ÷ (H₂ × I₂)' }
				]
			},
			scene: pattern('f1').scene,
			live: (v) => pattern(String(v.f))
		},
		{
			short: 'Why squared?',
			chapter: 'derive',
			title: 'Equal rates give the square',
			body: [
				'Write $\\ce{2HI}$ as $\\ce{HI + HI}$. Going forward, an $\\ce{H2}$ molecule meets an $\\ce{I2}$. Going backward, two HI molecules must meet, so the backward rate depends on $[\\ce{HI}] \\times [\\ce{HI}] = [\\ce{HI}]^2$.',
				'At equilibrium the two rates are equal. Rearranging puts the concentrations on one side and two constants on the other. A ratio of two constants is <b>itself a constant</b>: $K_c$.'
			],
			callout: {
				kind: 'tip',
				text: 'This argument treats each direction as a single step. The rule $K_c$ = products ÷ reactants, with powers, holds for every reaction, whatever its mechanism.'
			},
			changes: ['− table', '+ forward and backward rates', '+ equal rates give $K_c$'],
			metrics: { K: '$k_f \\div k_b$', T: '450 °C', Q: '—' },
			scene: { entities: whySquared() }
		},
		{
			short: 'Write Kc',
			chapter: 'predict',
			title: 'Which is $K_c$ for making ammonia?',
			body: [
				'The same pattern works for every equilibrium: products on top, reactants underneath, each raised to the power of its number in the equation. Which expression is $K_c$ for $\\ce{N2 + 3H2 <=> 2NH3}$?'
			],
			revealBody: [
				'$K_c = \\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$. Each number in front of a formula becomes a <b>power</b>: three $\\ce{H2}$ molecules take part, so $[\\ce{H2}]$ appears three times.'
			],
			callout: {
				kind: 'warn',
				text: 'The numbers in the equation are powers, never multipliers. $2[\\ce{NH3}]$ is wrong; $[\\ce{NH3}]^2$ is right.'
			},
			changes: [
				'− rate panels',
				'+ the Haber equation',
				'~ (after you answer) the general rule and $K_c$ fill in'
			],
			metrics: writeKc(false).metrics,
			predict: {
				question: 'For $\\ce{N2 + 3H2 <=> 2NH3}$, $K_c$ = …',
				choices: [
					{
						text: '$\\dfrac{[\\ce{NH3}]}{[\\ce{N2}][\\ce{H2}]}$',
						hint: 'The numbers in the equation matter. How many $\\ce{H2}$ and $\\ce{NH3}$ take part?'
					},
					{
						text: '$\\dfrac{2[\\ce{NH3}]}{[\\ce{N2}] \\times 3[\\ce{H2}]}$',
						hint: 'Remember HI: two HI meant $[\\ce{HI}] \\times [\\ce{HI}]$. The numbers become powers.'
					},
					{ text: '$\\dfrac{[\\ce{NH3}]^2}{[\\ce{N2}][\\ce{H2}]^3}$', correct: true },
					{
						text: '$\\dfrac{[\\ce{N2}][\\ce{H2}]^3}{[\\ce{NH3}]^2}$',
						hint: 'Products go on top, reactants underneath.'
					}
				]
			},
			scene: writeKc(false).scene,
			live: ({ revealed }) => writeKc(revealed === true)
		},
		{
			short: 'Size of K',
			chapter: 'explore',
			title: 'A big K means mostly products',
			body: [
				'Take a simple reaction where A turns into B, with $K_c = [B] \\div [A]$. Switch $K_c$ and watch the box settle.',
				'When $K_c$ is large, the top of the fraction must be big: equilibrium lies to the right, with <b>mostly products</b>. When $K_c$ is tiny, it lies to the left, with mostly reactants. Around 1, there is a fair amount of both.'
			],
			callout: {
				kind: 'insight',
				text: 'For $\\ce{N2 + O2 <=> 2NO}$ at 25 °C, $K_c$ is about $10^{-30}$. That is why the nitrogen and oxygen in air don’t turn into nitrogen oxide.'
			},
			changes: ['− Haber expression', '+ box of A and B', '+ switch: size of $K_c$'],
			metrics: sizeK('1').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Size of Kc',
				value: '1',
				options: [
					{ value: '0.001', label: '0.001' },
					{ value: '1', label: '1' },
					{ value: '10', label: '10' },
					{ value: '1000', label: '1000' }
				]
			},
			scene: sizeK('1').scene,
			live: (v) => sizeK(String(v.k))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Is this flask at equilibrium yet?',
			body: [
				'The same ratio, worked out for any mixture, is called the <b>reaction quotient</b>, $Q$. A flask at 450 °C holds the concentrations on the card. Work out $Q$.'
			],
			revealBody: [
				'$Q = 0.010^2 \\div (0.0020 \\times 0.0020) = $ <b>25</b>. That is less than $K_c = 50$, so the mixture is not at equilibrium. It has too little HI, so the forward reaction runs faster until $Q$ rises to 50.'
			],
			changes: [
				'− box',
				'+ a flask and its concentrations',
				'~ (after you answer) Q and the direction appear'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Q = …',
				answer: 25,
				tolerance: 0.5,
				hints: [
					{ values: [2500], text: 'Square $[\\ce{HI}]$ first: $0.010^2 = 0.00010$.' },
					{
						values: [1.25, 2.5],
						text: 'Multiply the two bottom concentrations: $0.0020 \\times 0.0020$.'
					},
					{ values: [0.04], text: 'Products go on top: $[\\ce{HI}]^2$ on top.' }
				],
				otherHint: 'Work out $0.010^2$, then divide by $0.0020 \\times 0.0020$.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Only temperature',
			chapter: 'insight',
			title: 'Only temperature changes K',
			body: [
				'Start with any amounts you like: at 450 °C the flask always settles where the ratio is 50. Concentrations change; $K_c$ doesn’t.',
				'Change the <b>temperature</b>, though, and $K_c$ itself changes. For hydrogen iodide it is about 54 at 430 °C and about 46 at 490 °C. So a value of $K_c$ always comes with its temperature.'
			],
			callout: {
				kind: 'warn',
				text: 'Put only equilibrium concentrations into $K_c$. Starting amounts, or any other mixture, give $Q$, which tells you which way the reaction will move.'
			},
			changes: ['− your-turn flask', '+ K at three temperatures', '+ Q against K'],
			metrics: { K: '54, 50, 46', T: '430, 450, 490 °C', Q: 'compare with K' },
			scene: { entities: onlyT() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>For $\\ce{aA + bB <=> cC + dD}$: $K_c = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$, using equilibrium concentrations.</li><li>The numbers in the equation become <b>powers</b>.</li><li>Large $K_c$: mostly products. Small $K_c$: mostly reactants.</li><li>The same ratio for any mixture is $Q$: if $Q < K_c$ the reaction goes forward, if $Q > K_c$ it goes backward.</li><li>$K_c$ is constant at a given temperature and changes only when the temperature changes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Le Chatelier’s principle. Push an equilibrium and watch which way it moves.'
			},
			changes: ['− table and panel', '+ the general $K_c$', '+ rules'],
			metrics: { K: 'products ÷ reactants', T: 'fixed', Q: 'compare with K' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'For $\\ce{H2 + I2 <=> 2HI}$, $K_c$ is…',
			choices: [
				{ text: '$\\dfrac{2[\\ce{HI}]}{[\\ce{H2}][\\ce{I2}]}$' },
				{ text: '$\\dfrac{[\\ce{HI}]^2}{[\\ce{H2}][\\ce{I2}]}$', correct: true },
				{ text: '$\\dfrac{[\\ce{H2}][\\ce{I2}]}{[\\ce{HI}]^2}$' }
			],
			explain: 'Products go on top, and the 2 in front of HI becomes a power.'
		},
		{
			kind: 'number',
			question:
				'At equilibrium, $[\\ce{H2}] = 0.10$, $[\\ce{I2}] = 0.10$ and $[\\ce{HI}] = 0.80$ mol/dm³. What is $K_c$ for $\\ce{H2 + I2 <=> 2HI}$?',
			answer: 64,
			tolerance: 0.5,
			explain: '$K_c = 0.80^2 \\div (0.10 \\times 0.10) = 0.64 \\div 0.010 = 64$.'
		},
		{
			kind: 'choice',
			question: 'A mixture has $Q = 10$ while $K_c = 50$. What happens?',
			choices: [
				{ text: 'It goes backward' },
				{ text: 'It goes forward, making more products', correct: true },
				{ text: 'Nothing: it is at equilibrium' }
			],
			explain:
				'$Q < K_c$, so the mixture has too few products; the forward reaction runs until $Q = K_c$.'
		}
	]
};

export default lesson;
