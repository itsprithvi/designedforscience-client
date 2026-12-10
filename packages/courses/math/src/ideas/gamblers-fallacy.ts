import type { Entity } from '@dfs/engine';
import { axes, bar, card, counter, grid, line, plot, sy, text, type Frame } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the gambler's fallacy and the law of large numbers.
 * The five heads are coins c0…c4 and the next toss is c5 in every step that
 * shows them. The long run is one seeded sequence of 10,000 fair tosses
 * that starts with the five heads, so it is the same on every load.
 */

type Entities = Record<string, Entity>;

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const MAX = 10000;
/** headsUpTo[n] = heads among the first n tosses (the first 5 are heads). */
const headsUpTo: number[] = [0];
{
	const rng = mulberry32(1925);
	for (let i = 0; i < MAX; i++) headsUpTo.push(headsUpTo[i]! + (i < 5 || rng() < 0.5 ? 1 : 0));
}
const SIZES = [10, 100, 1000, 10000];
const sep = (v: number) => v.toLocaleString('en-US');
const signed = (v: number) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
const share = (n: number) => `${((100 * headsUpTo[n]!) / n).toFixed(1)}%`;

/** The five heads and the next coin. */
function coins(next: 'unknown' | 'hidden' = 'unknown'): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++)
		out[`c${i}`] = counter(110 + i * 80, 130, { style: 'coin', r: 30, text: 'H', tone: 'given' });
	if (next === 'unknown')
		out.c5 = counter(560, 130, { style: 'coin', r: 30, text: '?', tone: 'unknown' });
	out.runL = text(270, 70, 'five heads in a row', { size: 18, tone: 'given' });
	return out;
}

const myth = (x: number, y: number, w: number, label: string): Entities => ({
	mythTag: text(x - w / 2 + 8, y - 38, 'common idea', {
		size: 14,
		tone: 'unknown',
		anchor: 'start'
	}),
	myth: card(x, y, label, { w, h: 50, size: 17, tone: 'unknown' })
});

/** Step 2: the next toss, still an even split. */
function split(): Entities {
	return {
		...coins('hidden'),
		c5: counter(560, 130, { style: 'coin', r: 30, text: '?', tone: 'muted' }),
		nextH: counter(500, 250, { style: 'coin', r: 26, text: 'H', tone: 'given' }),
		nextT: counter(620, 250, { style: 'coin', r: 26, text: 'T', tone: 'blue' }),
		nextHL: text(500, 300, '1/2', { size: 22, tone: 'given' }),
		nextTL: text(620, 300, '1/2', { size: 22, tone: 'blue' }),
		evenBar: bar(440, 340, 240, 2, {
			shaded: [0],
			tone: 'given',
			partLabels: ['H', 'T'],
			h: 40
		}),
		memo: text(270, 260, 'the coin has no memory', { size: 22, tone: 'result' })
	};
}

/** Step 3: all 64 equally likely 6-toss sequences; the two that start HHHHH are ringed. */
function sixtyFour(): Entities {
	return {
		all64: grid(60, 90, 8, 8, {
			cell: 36,
			tone: 'muted',
			regions: [
				{ r0: 7, r1: 8, c0: 6, c1: 7, tone: 'blue' },
				{ r0: 7, r1: 8, c0: 7, c1: 8, tone: 'given' }
			]
		}),
		allL: text(204, 60, '64 possible runs of 6 tosses', { size: 17 }),
		allL2: text(204, 410, 'each one: chance 1/64', { size: 17, tone: 'muted' }),
		hhhhht: card(560, 170, 'H H H H H T', { w: 260, h: 56, size: 22, tone: 'blue' }),
		hhhhhh: card(560, 260, 'H H H H H H', { w: 260, h: 56, size: 22, tone: 'given' }),
		eq1: text(560, 120, 'the only two that start with 5 heads', { size: 16, tone: 'ink' }),
		eq2: text(560, 330, 'each 1/64: equally likely', { size: 20, tone: 'result' })
	};
}

// Step 4: the share of heads as the run goes on.
const frameFor = (n: number): Frame => ({
	x: 70,
	y: 60,
	w: 430,
	h: 300,
	xmin: 0,
	xmax: n,
	ymin: 0,
	ymax: 1
});

function run(n: number): Entities {
	const F = frameFor(n);
	const pts: number[] = [];
	const every = Math.max(1, Math.round(n / 250));
	for (let k = 1; k <= n; k += every) pts.push(k, headsUpTo[k]! / k);
	pts.push(n, headsUpTo[n]! / n);
	const heads = headsUpTo[n]!;
	const tails = n - heads;
	return {
		ax: axes(F, { xstep: n / 5, ystep: 0.25, xlabel: 'tosses', ylabel: 'share of heads' }),
		halfLine: line(F, 0, 0.5, { dashed: true, tone: 'muted', width: 2 }),
		halfL: text(F.x + F.w - 4, sy(F, 0.5) - 14, '1/2', { size: 15, anchor: 'end', tone: 'muted' }),
		shareCurve: plot(F, pts, { tone: 'given', width: 2.5 }),
		rN: text(650, 90, `${sep(n)} tosses`, { size: 22, tone: 'ink' }),
		rH: text(650, 140, `heads ${sep(heads)} · tails ${sep(tails)}`, { size: 17, tone: 'ink' }),
		rGap: text(650, 190, `gap: ${signed(heads - tails)}`, { size: 20, tone: 'error' }),
		rShare: text(650, 250, `share of heads: ${share(n)}`, { size: 20, tone: 'result' }),
		rNote: text(650, 320, 'gap not pulled back to 0', { size: 15, tone: 'muted', bold: false })
	};
}

/** Step 5: the 5-head streak as a slice of ever longer runs. */
function dilution(): Entities {
	const out: Entities = {};
	SIZES.forEach((n, i) => {
		const y = 75 + i * 85;
		out[`dil${i}`] = bar(60, y, 420, 2, {
			widths: [5, n - 5],
			shaded: [0],
			tone: 'error',
			h: 34,
			label: `${sep(n)} tosses`
		});
		const expected = 0.5 + 2.5 / n;
		out[`dilP${i}`] = text(620, y + 17, `${+(expected * 100).toFixed(3)}%`, {
			size: 20,
			tone: 'result'
		});
	});
	out.dilH = text(620, 45, 'expected share of heads', { size: 16, tone: 'muted' });
	out.dilK = text(270, 425, 'red: the 5-head streak', { size: 15, tone: 'error' });
	return out;
}

/** Step 6: 26 blacks in a row at Monte Carlo, and the next spin. */
function monteCarlo(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 26; i++)
		out[`b${i}`] = counter(70 + (i % 13) * 40, 110 + Math.floor(i / 13) * 46, {
			r: 15,
			tone: 'ink'
		});
	out.bL = text(310, 60, 'black, 26 spins in a row (1913)', { size: 18 });
	out.bNext = counter(640, 133, { r: 22, text: '?', tone: 'unknown' });
	out.bNextL = text(640, 80, 'next spin', { size: 16, tone: 'unknown' });
	out.wheel = card(220, 290, '18 red · 18 black · 1 green zero', {
		w: 340,
		h: 50,
		size: 17,
		tone: 'muted'
	});
	out.red = card(590, 290, 'red: 18/37 ≈ 48.6%', { w: 260, h: 50, size: 18, tone: 'error' });
	out.redL = text(590, 345, 'every spin, streak or not', { size: 16, tone: 'error', bold: false });
	out.rare = text(400, 405, '26 blacks in a row from a given spin: about 1 in 137 million', {
		size: 16,
		tone: 'muted'
	});
	return out;
}

/** Step 7: both "due" and "hot" are wrong; the coin stays at 1/2. */
function twoMistakes(): Entities {
	return {
		...coins('hidden'),
		c5: counter(560, 130, { style: 'coin', r: 30, text: '?', tone: 'muted' }),
		due: card(170, 290, 'tails is "due"', {
			w: 220,
			h: 56,
			size: 19,
			tone: 'muted',
			crossed: true
		}),
		hot: card(410, 290, 'heads is "hot"', {
			w: 220,
			h: 56,
			size: 19,
			tone: 'muted',
			crossed: true
		}),
		fair: card(650, 290, 'still 1/2', { w: 200, h: 56, size: 22, tone: 'result' }),
		biased: text(400, 385, 'unless the coin is biased: then a long streak hints at more heads', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['probability-basics', 'probability-trees'],
	lesson: {
		id: 'gamblers-fallacy',
		title: 'The gambler\'s fallacy: tails is never "due"',
		summary:
			'Five heads in a row, so tails must be next? A coin has no memory. Here is what the law of averages really says.',
		level: 'advanced',
		minutes: 6,
		requires: [],
		version: 1,
		goals: [
			{ text: 'Explain why each fair toss is 1/2, whatever came before.', step: 2 },
			{ text: 'See that the gap between heads and tails is not corrected.', step: 4 },
			{ text: 'Explain the law of large numbers as dilution, not correction.', step: 5 }
		],
		metrics: [
			{ key: 'next', label: 'Next toss heads' },
			{ key: 'share', label: 'Share of heads' }
		],
		steps: [
			{
				short: 'Five heads',
				chapter: 'problem',
				title: 'Five heads in a row',
				body: [
					'You toss a fair coin five times and get heads every time. Before the sixth toss, a friend says: "Tails is due. The law of averages has to even things out."',
					"Many people feel this. It is called the <b>gambler's fallacy</b>: the belief that after a streak, the other result becomes more likely."
				],
				changes: ['+ five heads', '+ the next toss', '+ the common idea'],
				metrics: { next: '?', share: '5 of 5' },
				scene: {
					entities: {
						...coins(),
						...myth(400, 320, 480, 'after 5 heads, tails is "due"')
					}
				}
			},
			{
				short: 'No memory',
				chapter: 'insight',
				title: 'The coin has no memory',
				body: [
					'<b>Each toss of a fair coin is still 50/50, whatever came before.</b> The coin cannot see the last five results, and nothing in the toss changes because of them.',
					'Tosses like this are called <b>independent</b>: one result does not change the chances of the next.'
				],
				changes: ['~ next toss splits into H and T', '+ 50/50 bar'],
				metrics: { next: '1/2', share: '5 of 5' },
				scene: { entities: split() }
			},
			{
				short: '64 runs',
				chapter: 'derive',
				title: 'Count the possible runs',
				body: [
					'Six tosses can come out in $2^6 = 64$ ways, all equally likely, each with chance $\\frac{1}{64}$. Only two of them start with five heads: HHHHHT and HHHHHH.',
					'They are equally likely, so <b>after five heads, tails and heads are still 1/2 each</b>. A run of six heads is rare, but no rarer than five heads followed by one tail.'
				],
				changes: ['− coins', '+ 64 runs', '+ the two that start HHHHH'],
				metrics: { next: '1/2', share: '—' },
				scene: { entities: sixtyFour() }
			},
			{
				short: 'Keep tossing',
				chapter: 'explore',
				title: 'Watch a long run',
				body: [
					'This run starts with the five heads, then carries on with fair tosses. Drag the slider to see more of it.',
					'The <b>share</b> of heads creeps towards 1/2. But the <b>gap</b> (heads minus tails) is not pulled back to 0: it wanders, and in this run it ends at +50. In other runs it may end up either way.'
				],
				changes: ['− runs', '+ share of heads over time', '+ slider'],
				metrics: { next: '1/2', share: share(100) },
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Tosses', min: 10, max: 10000, value: 100, snaps: SIZES }]
				},
				scene: { entities: run(100) },
				live: (vars) => {
					const raw = Number(vars.n);
					const n = SIZES.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
					return { scene: { entities: run(n) }, metrics: { next: '1/2', share: share(n) } };
				}
			},
			{
				short: 'Diluted',
				chapter: 'derive',
				title: 'Diluted, not corrected',
				body: [
					'The <b>law of large numbers</b> says that over many fair tosses, the <b>share</b> of heads gets closer and closer to 1/2. It does not say the counts even out.',
					'After the 5 heads, the later tosses add, on average, as many heads as tails. So you expect 5 extra heads forever. But 5 extra out of 10,000 is tiny: expected share $\\frac{5 + 4997.5}{10000} = 50.025\\%$. <b>The streak is diluted, not cancelled.</b>'
				],
				callout: {
					kind: 'insight',
					text: 'Like a drop of ink in a bucket of water: the ink is still there, but there is so much water that you can no longer see it.'
				},
				changes: ['− graph', '+ the streak as a slice of each run', '+ expected shares'],
				metrics: { next: '1/2', share: '→ 1/2' },
				scene: { entities: dilution() }
			},
			{
				short: 'Monte Carlo, 1913',
				chapter: 'insight',
				title: 'Where you meet it: the casino',
				body: [
					'At the Monte Carlo Casino in August 1913, the roulette ball is reported to have landed on black 26 times in a row. Gamblers kept betting on red, sure it was due, and lost heavily.',
					'On a European wheel, red has <b>18 chances in 37, about 48.6%, on every spin</b>, streak or not. Lotteries see the same thing: people avoid numbers that came up last week, though every draw starts fresh.'
				],
				changes: ['− bars', '+ 26 blacks in a row', '+ the next spin'],
				metrics: { next: 'red 48.6%', share: '—' },
				scene: { entities: monteCarlo() }
			},
			{
				short: 'What it does not say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'The opposite belief is wrong too. After five heads, a fair coin is not "hot" either: heads is still 1/2, not more.',
					'One real exception: if you are not sure the coin is fair, a very long streak is <b>evidence</b> that it may be biased towards heads. Then heads, not tails, is the better bet.'
				],
				callout: {
					kind: 'warn',
					text: 'The law of averages is about shares over very many tries, not about the next try. Nothing pushes the results back towards 50/50; new tosses only outnumber the old ones.'
				},
				changes: ['− casino', '+ two crossed-out beliefs', '+ still 1/2'],
				metrics: { next: '1/2', share: '—' },
				scene: { entities: twoMistakes() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A fair coin has no memory: every toss is 1/2, after any streak.</li><li>HHHHHT and HHHHHH are equally likely.</li><li>Law of large numbers: the share of heads approaches 1/2 because early streaks get diluted, not corrected.</li><li>Roulette red is 18/37 on every spin, even after 26 blacks.</li></ul>'
				],
				changes: ['− beliefs', '+ the streak diluted'],
				metrics: { next: '1/2', share: '→ 1/2' },
				scene: { entities: dilution() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A fair coin has landed heads 5 times in a row. What is the chance the next toss is tails?',
				choices: [
					{ text: 'More than 1/2: tails is due' },
					{ text: 'Less than 1/2: heads is on a streak' },
					{ text: 'Exactly 1/2', correct: true }
				],
				explain:
					'Fair tosses are independent: the coin cannot remember the streak, so tails is still 1/2.'
			},
			{
				kind: 'choice',
				question:
					'After 10,000 tosses that began with 5 heads, the share of heads is very close to 50%. Why?',
				choices: [
					{ text: 'Extra tails came along to cancel the streak' },
					{ text: 'The 5 extra heads are tiny next to 10,000 tosses', correct: true },
					{ text: 'The coin became less likely to land heads' }
				],
				explain:
					'The later tosses are 50/50 on average, so the streak is not cancelled; it is diluted until it barely moves the share.'
			},
			{
				kind: 'choice',
				question: 'Which run of six fair tosses is more likely?',
				choices: [
					{ text: 'HHHHHH' },
					{ text: 'HTHHTT' },
					{ text: 'They are equally likely', correct: true }
				],
				explain: 'Every exact run of six fair tosses has the same chance: $\\frac{1}{64}$.'
			}
		]
	}
};

export default idea;
