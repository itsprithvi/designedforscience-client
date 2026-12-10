import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: herd immunity.
 *
 * Facts (simple, evenly mixed model):
 * - R₀: average number of people one case infects where no one is immune.
 *   With a share s still able to catch it, each case infects about R₀ × s.
 *   Outbreaks shrink when R₀ × s < 1, i.e. immune share > 1 − 1/R₀.
 * - Commonly quoted estimates (CDC / WHO teaching tables): measles R₀ 12–18
 *   → 92–94 %; polio 5–7 → 80–86 %. WHO aims for 95 % coverage with two
 *   doses of measles vaccine (no vaccine protects every single person, and
 *   people do not mix evenly).
 * - India's schedule gives the first measles–rubella dose at 9–12 months, so
 *   younger babies rely on the people around them. People with immune
 *   systems weakened by, for example, cancer treatment cannot have some
 *   (live) vaccines.
 * - Slider outcome: final size of an SIR outbreak, z = 1 − exp(−R z) (share
 *   of the non-immune who catch it, large population); 0 when R ≤ 1 (small
 *   chains can still happen). Rounds: expected new cases R^g from one case.
 * Built from generic shapes: the crowd of 100 people, the ring of contacts,
 * the round-by-round bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const tag = (x: number, y: number, w: number, s: string): Entities => ({
	tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.12, width: 1.5, dashed: true }),
	tagL: T(x + w / 2, y + 17, s, 15, { tone: 'error' })
});

// ── The crowd: 100 people on a 10 × 10 grid ────────────────────────────────
const GX = (c: number) => 60 + c * 32;
const GY = (r: number) => 90 + r * 32;
/** A fixed shuffled order, so the same people become immune as the share grows. */
const ORDER: number[] = (() => {
	const a = Array.from({ length: 100 }, (_, i) => i);
	let seed = 7;
	for (let i = a.length - 1; i > 0; i--) {
		seed = (seed * 1103515245 + 12345) % 2147483648;
		const j = seed % (i + 1);
		[a[i], a[j]] = [a[j]!, a[i]!];
	}
	return a;
})();
/** Index case: a person near the middle who is never made immune first. */
const ZERO = 44;

type State = 'immune' | 'ill' | 'open';
function crowd(states: State[]): Entities {
	const e: Entities = {};
	states.forEach((s, i) => {
		const tone: Tone = s === 'immune' ? 'blue' : s === 'ill' ? 'error' : 'muted';
		e[`p${i}`] = circle(GX(i % 10), GY(Math.floor(i / 10)), 11, { tone, filled: s !== 'open' });
	});
	return e;
}
/** States for an immune share (0–100) and a number of ill people. */
function states(immune: number, ill: number): State[] {
	const st: State[] = Array.from({ length: 100 }, (): State => 'open');
	const order = ORDER.filter((i) => i !== ZERO);
	for (let k = 0; k < Math.min(immune, 99); k++) st[order[k]!] = 'immune';
	if (immune >= 100) st[ZERO] = 'immune';
	let n = ill;
	if (n > 0 && st[ZERO] === 'open') {
		st[ZERO] = 'ill';
		n--;
	}
	// Spread to the open people nearest the index case first.
	const open = st
		.map((s, i) => [s, i] as const)
		.filter(([s]) => s === 'open')
		.map(([, i]) => i)
		.sort((a, b) => dist(a) - dist(b));
	for (let k = 0; k < Math.min(n, open.length); k++) st[open[k]!] = 'ill';
	return st;
}
const dist = (i: number) => Math.hypot((i % 10) - 4, Math.floor(i / 10) - 4);

const key = (y = 425): Entities => ({
	k1: circle(60, y, 9, { tone: 'blue', filled: true }),
	k1L: T(76, y, 'immune', 15, { anchor: 'start', bold: false }),
	k2: circle(160, y, 9, { tone: 'error', filled: true }),
	k2L: T(176, y, 'ill', 15, { anchor: 'start', bold: false }),
	k3: circle(250, y, 9, { tone: 'muted' }),
	k3L: T(266, y, 'can catch it', 15, { anchor: 'start', bold: false })
});

/** Final outbreak size: share of the non-immune who catch it (large population). */
function finalSize(R: number): number {
	if (R <= 1) return 0;
	let z = 1;
	for (let i = 0; i < 3000; i++) z = 1 - Math.exp(-R * z);
	return z;
}

// ── Ring of contacts around one case ────────────────────────────────────────
const RX = 600;
const RY = 245;
function ring(n: number, immune: number, ill: number): Entities {
	const e: Entities = {
		c0: circle(RX, RY, 18, { tone: 'error', filled: true }),
		c0L: T(RX, RY + 172, 'one case and its contacts', 14, { tone: 'error' })
	};
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2 - Math.PI / 2;
		const x = RX + 135 * Math.cos(a);
		const y = RY + 135 * Math.sin(a);
		const s: State = i < immune ? 'immune' : i < immune + ill ? 'ill' : 'open';
		const tone: Tone = s === 'immune' ? 'blue' : s === 'ill' ? 'error' : 'muted';
		e[`r${i}`] = circle(x, y, 13, {
			tone,
			filled: s !== 'open'
		});
		e[`ra${i}`] = segment(
			RX + 22 * Math.cos(a),
			RY + 22 * Math.sin(a),
			RX + 118 * Math.cos(a),
			RY + 118 * Math.sin(a),
			{
				tone: s === 'immune' ? 'blue' : 'error',
				width: s === 'immune' ? 1 : 2,
				dashed: s === 'immune',
				arrow: 'end'
			}
		);
	}
	return e;
}

// ── Step 5: the slider ──────────────────────────────────────────────────────
const BASE = 395;
const barH = (n: number) => Math.max(0, Math.min(155, 21 * (Math.log10(Math.max(n, 1e-6)) + 1)));
function play(immune: number, r0: number) {
	const s = 1 - immune / 100;
	const R = Math.round(r0 * s * 1000) / 1000;
	const z = finalSize(R);
	const ill = Math.round(100 * s * z);
	const shown = immune >= 100 ? 0 : Math.max(1, ill);
	const e: Entities = {
		...crowd(states(immune, shown)),
		...key(),
		p: panel(
			420,
			20,
			360,
			[
				`$R_0 = ${r0}$, immune: ${immune} %`,
				`$R = ${r0} \\times ${s.toFixed(2)} = ${R.toFixed(2)}$`,
				R > 1
					? 'R above 1: each round is bigger'
					: R < 1
						? 'R below 1: each round is smaller'
						: 'R = 1: each round about the same',
				R > 1
					? ill >= 1
						? `about ${ill} in 100 people catch it`
						: 'fewer than 1 in 100 catch it'
					: R < 1
						? 'the outbreak dies out'
						: 'the outbreak does not take off'
			],
			{ title: 'Each case infects about R people', size: 15, lineH: 30, highlight: 2 }
		),
		axis: segment(430, BASE, 770, BASE, { tone: 'muted', width: 2 }),
		axL: T(600, 425, 'new cases in rounds 1–5 (log scale)', 14, { bold: false })
	};
	for (let g = 1; g <= 5; g++) {
		const n = R ** g;
		const h = barH(n);
		e[`g${g}`] = rect(445 + (g - 1) * 65, BASE - h, 40, h, {
			tone: R > 1 ? 'error' : 'blue',
			fill: 0.5,
			width: 1.5
		});
	}
	return {
		scene: { entities: e },
		metrics: { immune: `${immune} %`, r: R.toFixed(2) }
	};
}

// ── Steps ───────────────────────────────────────────────────────────────────
function myth(): Entities {
	return {
		...crowd(states(10, 1)),
		...key(),
		...tag(420, 60, 360, 'common idea: it protects only you'),
		...tag2(420, 110, 360, 'common idea: all must be immune'),
		q: T(600, 220, 'Does your immunity', 18, { tone: 'unknown' }),
		q2: T(600, 248, 'protect anyone else?', 18, { tone: 'unknown' })
	};
}
function tag2(x: number, y: number, w: number, s: string): Entities {
	return {
		tag2Box: rect(x, y, w, 34, { tone: 'error', fill: 0.12, width: 1.5, dashed: true }),
		tag2L: T(x + w / 2, y + 17, s, 15, { tone: 'error' })
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['vaccines', 'vaccines-in-detail', 'pathogens-and-diseases'],
	lesson: {
		id: 'herd-immunity',
		title: 'Herd immunity: why your vaccine protects others',
		summary:
			'A baby too young for the measles vaccine can still be safe, if enough people around her are immune. Not everyone has to be. Slide the share of immune people and watch outbreaks grow or fizzle.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Explain what R₀ means', step: 3 },
			{ text: 'Work out the immune share that makes outbreaks shrink, 1 − 1/R₀', step: 4 },
			{ text: 'Predict how the immune share changes the size of an outbreak', step: 5 },
			{ text: 'Explain why pockets of low immunity still have outbreaks', step: 7 }
		],
		metrics: [
			{ key: 'immune', label: 'Share immune' },
			{ key: 'r', label: 'People each case infects (R)' }
		],
		steps: [
			{
				short: 'Only you?',
				chapter: 'problem',
				title: 'Does a vaccine protect only the person who gets it?',
				body: [
					'Two ideas are common. One: <b>a vaccine protects only the person who gets it</b>, so it is nobody else’s business. Two: a disease keeps spreading until <b>every single person</b> is immune.',
					'Both miss how infections travel: from person to person, in chains. Here 10 people in 100 are immune, and one person is ill.'
				],
				changes: ['+ a crowd of 100, 10 immune, 1 ill', '+ two "common idea" tags'],
				metrics: { immune: '10 %', r: '?' },
				scene: { entities: myth() }
			},
			{
				short: 'Chains break',
				chapter: 'insight',
				title: 'Break the chains, and the outbreak dies out',
				body: [
					'<b>When enough people are immune, each case passes the infection to fewer than one new person on average, so outbreaks fade out, even among people who are not immune.</b> This is <b>herd immunity</b>.',
					'Here 95 people in 100 are immune. The virus meets immune people almost everywhere it goes, so its chains of spread break before they grow.'
				],
				changes: ['~ 95 of 100 immune', '− the tags'],
				metrics: { immune: '95 %', r: 'below 1' },
				scene: {
					entities: {
						...crowd(states(95, 1)),
						...key(),
						h: T(600, 150, 'Most people the case meets', 17),
						h2: T(600, 176, 'are immune: the chain breaks', 17, { tone: 'blue' })
					}
				}
			},
			{
				short: 'R₀',
				chapter: 'derive',
				title: 'How many does one case infect?',
				body: [
					'Epidemiologists call it $R_0$: the average number of people one case infects where <b>no one is immune</b>. It depends on the germ and on how people mix.',
					'Measles is one of the most contagious diseases known: estimates of its $R_0$ are about <b>12–18</b>. Here one case meets 15 people who can all catch it.'
				],
				changes: ['~ nobody in the crowd immune', '+ one case and 15 contacts'],
				metrics: { immune: '0 %', r: '15' },
				scene: {
					entities: {
						...crowd(states(0, 1)),
						...key(),
						...ring(15, 0, 15),
						rL: T(RX, 40, 'measles-like: $R_0 = 15$', 17, { tone: 'error' })
					}
				}
			},
			{
				short: 'The threshold',
				chapter: 'derive',
				title: 'How many must be immune?',
				body: [
					'If a share $s$ can still catch it, each case infects about $R = R_0 \\times s$. The outbreak shrinks once $R < 1$, so the immune share must be above <b>$1 - 1/R_0$</b>.',
					'For $R_0 = 15$: $1 - 1/15 \\approx 93\\,\\%$. Here 14 of the 15 contacts are immune, and the case infects one person on average: the break-even point. For measles’ range of 12–18, the threshold is about <b>92–94 %</b>.'
				],
				changes: ['~ 14 of the 15 contacts immune', '+ the threshold working'],
				metrics: { immune: 'about 93 %', r: '1' },
				scene: {
					entities: {
						...crowd(states(93, 1)),
						...key(),
						...ring(15, 14, 1),
						rL: T(RX, 40, '$R = 15 \\times \\tfrac{1}{15} = 1$', 17, { tone: 'blue' })
					}
				}
			},
			{
				short: 'Slide immunity',
				chapter: 'explore',
				title: 'Grow or fizzle',
				body: [
					'Drag the share of people who are immune, and $R_0$ too. Above the threshold, each round of cases is smaller than the last and the outbreak dies out. Below it, cases multiply round after round.',
					'The crowd shows roughly how many catch it in the end, in a <b>simple model</b> where everyone mixes evenly. Notice that even below the threshold, each extra immune person makes the outbreak smaller.'
				],
				changes: ['− the ring', '+ sliders: share immune, $R_0$', '+ bars: new cases each round'],
				metrics: play(80, 15).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'p', label: 'Share immune (%)', min: 0, max: 100, step: 1, value: 80 },
						{ key: 'r0', label: 'R₀', min: 2, max: 18, step: 1, value: 15 }
					]
				},
				scene: play(80, 15).scene,
				live: (v) =>
					play(
						Math.max(0, Math.min(100, Math.round(Number(v.p)))),
						Math.max(2, Math.min(18, Math.round(Number(v.r0))))
					)
			},
			{
				short: 'Who it protects',
				chapter: 'insight',
				title: 'Where you meet it: babies and the vaccine schedule',
				body: [
					'In India the first measles–rubella dose is given at 9–12 months. Younger babies cannot have it, and some people, such as those whose immune system is weakened by cancer treatment, cannot have certain vaccines. <b>They are protected mainly by the people around them</b> (young babies also carry some antibodies from their mother, which fade over the first months).',
					'That is why the World Health Organization aims for <b>95 %</b> of people to have two doses of measles vaccine: no vaccine protects every single person, and people do not mix evenly.'
				],
				changes: ['− the sliders and bars', '+ a table of thresholds'],
				metrics: { immune: 'measles: about 92–94 % needed', r: '?' },
				scene: {
					entities: {
						...crowd(states(95, 1)),
						...key(),
						t: table(
							420,
							60,
							[
								['Disease', 'R₀ (estimate)', 'Immune needed'],
								['measles', '12–18', '92–94 %'],
								['polio', '5–7', '80–86 %']
							],
							{
								colW: [110, 130, 120],
								rowH: 46,
								header: true,
								size: 15,
								highlightCol: 2,
								tone: 'blue'
							}
						),
						n: T(600, 260, 'threshold $= 1 - 1/R_0$', 17, { tone: 'result' }),
						n2: T(600, 300, 'protects babies too young to be vaccinated', 15, { bold: false })
					}
				}
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What herd immunity does not say',
				body: [
					'It does not say everyone must be immune, and it does not say vaccination below the threshold is pointless: each immune person shrinks outbreaks. Nor does a good national average make everyone safe. Measles breaks out where many unvaccinated people live close together.',
					'Here, one town has 96 % immunity and its neighbour 70 %. The outbreak takes hold only in the second.'
				],
				callout: {
					kind: 'warn',
					text: 'A vaccine protects the person who gets it and, by breaking chains of infection, the people around them. Herd immunity is about averages: it lowers the risk for the unprotected; it does not remove it.'
				},
				changes: ['− the table', '+ two towns: 96 % and 70 % immune'],
				metrics: { immune: '96 % and 70 %', r: 'below 1 and above 1' },
				scene: {
					entities: {
						...crowd(
							Array.from({ length: 100 }, (_, i): State => {
								const c = i % 10;
								if (c < 5) return i === 22 || i === 71 ? 'open' : 'immune';
								// Town B: 15 of 50 not immune, 9 of them ill.
								const open = [5, 18, 27, 36, 39, 45, 47, 56, 58, 66, 68, 77, 85, 89, 97];
								const ill = [36, 45, 47, 56, 58, 66, 68, 77, 39];
								if (ill.includes(i)) return 'ill';
								return open.includes(i) ? 'open' : 'immune';
							})
						),
						...key(),
						div: segment(204, 70, 204, 400, { tone: 'ink', width: 2, dashed: true }),
						aT: T(124, 60, 'town A: 96 %', 16, { tone: 'blue' }),
						bT: T(284, 60, 'town B: 70 %', 16, { tone: 'error' }),
						...tag(420, 150, 360, 'myth: everyone must be immune'),
						m2: T(600, 230, 'needed: above 1 − 1/R₀, not 100 %', 16, { tone: 'result' }),
						m3: T(600, 270, 'low-immunity pockets still get outbreaks', 15, { bold: false })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>$R_0$ is how many people one case infects where no one is immune; measles is about 12–18.</li><li>If more than $1 - 1/R_0$ of people are immune, each case infects fewer than one other and outbreaks die out: <b>herd immunity</b>.</li><li>It protects people who cannot be vaccinated, such as young babies.</li><li>It does not need 100 %, and it can fail in local pockets with low immunity.</li></ul>'
				],
				changes: ['− the towns and the tag', '+ the rules'],
				metrics: { immune: 'above 1 − 1/R₀', r: 'below 1' },
				scene: {
					entities: {
						...crowd(states(95, 1)),
						...key(),
						p: panel(
							420,
							60,
							360,
							[
								'$R_0$: spread when no one is immune',
								'$R = R_0 \\times$ share not immune',
								'herd immunity: $R < 1$',
								'immune share above $1 - 1/R_0$'
							],
							{ title: 'Herd immunity', size: 15, lineH: 34 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'In a town where 95 % of people are immune to measles, how is a 3-month-old baby, too young for the vaccine, protected?',
				choices: [
					{ text: 'She is not protected at all' },
					{ text: 'Her own antibodies from earlier measles infections protect her' },
					{
						text: 'Outbreaks die out before reaching her, because almost everyone around her is immune',
						correct: true
					}
				],
				explain:
					'With 95 % immune, each case infects fewer than one other person on average, so chains of spread break before they reach her.'
			},
			{
				kind: 'choice',
				question:
					'A disease has $R_0 = 4$. In the simple model, roughly what share of people must be immune for outbreaks to shrink?',
				choices: [
					{ text: 'About 75 %', correct: true },
					{ text: 'About 25 %' },
					{ text: 'About 40 %' },
					{ text: '100 %: everyone' }
				],
				explain: 'The threshold is $1 - 1/R_0 = 1 - 1/4 = 0.75$, about 75 %.'
			},
			{
				kind: 'choice',
				question:
					'Measles needs about 92–94 % of people immune, polio about 80–86 %. Why the difference?',
				choices: [
					{ text: 'Polio vaccine works better than measles vaccine' },
					{
						text: 'One measles case infects more people on average: a higher $R_0$',
						correct: true
					},
					{ text: 'Measles is a bacterium and polio is a virus' }
				],
				explain:
					'The higher $R_0$, the smaller the share that may stay non-immune: $1 - 1/R_0$ rises as $R_0$ rises.'
			}
		]
	}
};

export default idea;
