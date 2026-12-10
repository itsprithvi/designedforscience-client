import type { Entity } from '@dfs/engine';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 9.
 * Facts: one ring a year where the climate has a clear growing season and a
 * resting season (lesson secondary-growth: early wood with wide vessels,
 * late wood narrow and thick-walled). Teak (Tectona grandis) sheds its
 * leaves in the dry season and is ring-porous, so its rings are clear.
 * Ring widths of teak in central India follow monsoon rainfall: S. K. Shah,
 * A. Bhattacharyya and V. Chaudhary (2007), "Reconstruction of June–September
 * precipitation based on tree-ring data of teak (Tectona grandis L.) from
 * Hoshangabad, Madhya Pradesh, India", Dendrochronologia 25: 57–64.
 * Missing and false (double) rings are why dendrochronologists cross-date
 * many trees instead of trusting one count.
 *
 * The ring widths below are made up for the picture (said so in the scene):
 * a reference series 1971–2020 from living trees, and a beam of 20 rings
 * whose pattern equals 1977–1996 (×1.2, a faster-growing tree). Slider:
 * the year of the beam's outermost ring, 1990–2020; at 1996 all 20 rings
 * line up (wide with wide, narrow with narrow, about each series' median).
 *
 * The log end, ring wedges and ring-width bars are built from generic shapes.
 */

type Entities = Record<string, Entity>;

/** Made-up ring widths (mm) for 1971–2020. */
const REF = [
	1.9, 2.3, 0.7, 1.6, 2.4, 2.0, 1.2, 2.5, 0.6, 1.8, 2.2, 1.0, 2.6, 1.7, 1.3, 2.1, 0.5, 1.9, 2.4,
	1.5, 0.8, 2.2, 1.6, 2.7, 1.1, 2.0, 1.4, 2.3, 1.8, 0.9, 2.1, 0.6, 1.7, 2.5, 1.2, 2.0, 1.6, 2.4,
	0.7, 1.9, 2.2, 1.3, 2.6, 1.0, 1.5, 2.3, 1.8, 0.8, 2.1, 1.7
];
const Y0 = 1971;
const BEAM_END = 1996;
const BEAM_N = 20;
const BEAM = REF.slice(BEAM_END - BEAM_N + 1 - Y0, BEAM_END + 1 - Y0).map(
	(w) => +(w * 1.2).toFixed(2)
);
const median = (a: number[]) => [...a].sort((p, q) => p - q)[Math.floor(a.length / 2)]!;
const REF_MED = median(REF);
const BEAM_MED = median(BEAM);

const BX = 100; // x of 1971's bar
const BW = 12; // bar spacing

/** End of a log: concentric rings, wide and narrow. */
function logEnd(cx: number, cy: number, r: number, label: string): Entities {
	const out: Entities = {
		bark: circle(cx, cy, r + 8, { tone: 'accent', filled: false }),
		heart: circle(cx, cy, r * 0.12, { tone: 'accent', filled: true }),
		cap: text(cx, cy + r + 32, label, { size: 15 })
	};
	let rr = r * 0.12;
	const widths = BEAM;
	const scale = (r * 0.88) / widths.reduce((a, b) => a + b, 0);
	widths.forEach((w, i) => {
		rr += w * scale;
		out[`ring${i}`] = circle(cx, cy, rr, { tone: w < 1.44 ? 'error' : 'accent' });
	});
	return out;
}

/** Bars for a ring-width series. */
function bars(
	id: string,
	widths: number[],
	firstYear: number,
	base: number,
	narrow: number,
	k: number,
	alpha = 1
): Entities {
	const out: Entities = {};
	widths.forEach((w, i) => {
		const x = BX + (firstYear - Y0 + i) * BW;
		out[`${id}${i}`] = {
			...rect(x - 4, base - w * k, 8, w * k, {
				tone: w < narrow ? 'error' : 'given',
				fill: 0.6,
				width: 1
			}),
			alpha
		};
	});
	return out;
}

function axisYears(base: number): Entities {
	const out: Entities = {
		ax: segment(BX - 10, base, BX + 50 * BW, base, { tone: 'muted', width: 1.5 })
	};
	for (const y of [1971, 1980, 1990, 2000, 2010, 2020])
		out[`yr${y}`] = text(BX + (y - Y0) * BW, base + 18, String(y), { size: 14, tone: 'muted' });
	return out;
}

// ── Step 4: slide the beam ─────────────────────────────────────────────────
function crossdate(end: number) {
	const start = end - BEAM_N + 1;
	let agree = 0;
	BEAM.forEach((w, i) => {
		const ref = REF[start - Y0 + i]!;
		if (w < BEAM_MED === ref < REF_MED) agree++;
	});
	const fit = agree === BEAM_N;
	return {
		scene: {
			entities: {
				refT: text(BX - 10, 50, 'living teak trees, dated year by year', {
					size: 15,
					anchor: 'start'
				}),
				...bars('r', REF, Y0, 170, 1.2, 40),
				...axisYears(170),
				beamT: text(BX - 10, 230, 'the beam: 20 rings, dates unknown', {
					size: 15,
					anchor: 'start'
				}),
				...bars('b', BEAM, start, 350, 1.44, 33),
				beamBox: rect(BX + (start - Y0) * BW - 7, 245, BEAM_N * BW + 2, 108, {
					tone: fit ? 'result' : 'unknown',
					fill: 0.06,
					width: fit ? 3 : 1.5,
					dashed: !fit
				}),
				score: text(400, 395, `rings that line up, wider or narrower than usual: ${agree} of 20`, {
					size: 16,
					tone: fit ? 'result' : 'ink'
				}),
				note: text(400, 422, 'ring widths made up for the picture; red = narrow', {
					size: 14,
					tone: 'muted'
				})
			}
		},
		metrics: { outer: String(end), match: `${agree} of 20` }
	};
}

const study: CaseStudyInput = {
	category: 'forest',
	uses: ['secondary-growth'],
	lesson: {
		id: 'tree-ring-clock',
		title: 'How tree rings tell the age of wood and past monsoons',
		summary:
			'An old teak beam has no date stamped on it, yet its rings can say the year its tree was felled, and teak rings across central India hold a record of past monsoons.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'outer', label: 'Outermost ring' },
			{ key: 'match', label: 'Pattern match' }
		],
		steps: [
			{
				short: 'An old beam',
				chapter: 'problem',
				title: 'When was this beam’s tree cut down?',
				body: [
					'A teak beam is pulled out of an old house in Madhya Pradesh. Nobody wrote down when it was made. Its end shows about twenty rings, some wide, some narrow.',
					'Counting them tells how many years the wood grew, not <b>which</b> years. <b>In what year was the tree felled?</b>'
				],
				changes: ['+ the end of the beam, with its rings'],
				metrics: { outer: '?', match: '?' },
				scene: {
					entities: {
						...logEnd(240, 210, 150, 'end of the teak beam'),
						q: panel(470, 110, 300, ['rings: 20', 'years of growth: 20', 'year it was felled: ?'], {
							title: 'What we know',
							size: 17,
							highlight: 2
						})
					}
				}
			},
			{
				short: 'One ring a year',
				chapter: 'insight',
				title: 'The cambium writes one ring each year',
				body: [
					'Just under the bark, the <b>vascular cambium</b> adds a layer of wood every growing season. Teak in central India grows through the monsoon and rests in the dry months, when it drops its leaves.',
					'In the growing season the cambium makes wood with wide vessels; as growth slows it makes narrower, thick-walled cells. The next year’s wide vessels start sharply against them, so each year shows as one <b>annual ring</b>.'
				],
				changes: ['~ the beam end: one ring highlighted', '+ what one ring is made of'],
				metrics: { outer: '?', match: '?' },
				scene: {
					entities: {
						...logEnd(240, 210, 150, 'each ring: one year'),
						one: circle(240, 210, 118, { tone: 'result', dashed: true }),
						info: panel(
							470,
							90,
							300,
							[
								'wet season: wide vessels, pale',
								'end of growth: dense cells, dark',
								'dry season: the cambium rests',
								'= one annual ring'
							],
							{ title: 'One teak ring', size: 16, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Rain in the rings',
				chapter: 'insight',
				title: 'Wide rings in wet years, narrow in dry ones',
				body: [
					'How much wood the cambium makes depends on the water it gets. A good monsoon gives a wide ring; a dry year, a narrow one. Every teak tree in a region lives through the same run of wet and dry years, so they share one pattern of wide and narrow rings.',
					'Scientists have used this. In 2007 Santosh Shah, Amalava Bhattacharyya and Vandana Chaudhary used teak rings from Hoshangabad, Madhya Pradesh, to reconstruct June–September rainfall for years long before many weather records.'
				],
				changes: ['− the beam end', '+ ring widths from living teak, year by year'],
				metrics: { outer: '?', match: '?' },
				scene: {
					entities: {
						refT: text(
							BX - 10,
							80,
							'ring widths of living teak, dated by counting in from the bark',
							{
								size: 15,
								anchor: 'start'
							}
						),
						...bars('r', REF, Y0, 260, 1.2, 60),
						...axisYears(260),
						key: text(250, 340, 'wide (amber): good monsoon', { size: 15, tone: 'given' }),
						key2: text(550, 340, 'narrow (red): dry year', { size: 15, tone: 'error' }),
						note: text(400, 380, 'widths made up for the picture', { size: 14, tone: 'muted' })
					}
				}
			},
			{
				short: 'Slide the beam',
				chapter: 'explore',
				title: 'Find where the beam’s pattern fits',
				body: [
					'Below the dated record of living trees is the beam’s own pattern. Drag the slider to try different years for the beam’s outermost ring.',
					'At most positions the wide and narrow rings fall out of step. At one position all twenty line up. That match is called <b>cross-dating</b>.'
				],
				changes: ['+ the beam’s ring pattern', '+ slider: the year of its outermost ring'],
				metrics: crossdate(2008).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'end', label: 'Outermost ring', min: 1990, max: 2020, step: 1, value: 2008 }
					]
				},
				scene: crossdate(2008).scene,
				live: (v) => crossdate(Number(v.end))
			},
			{
				short: 'Read the date',
				chapter: 'derive',
				title: 'The outermost ring gives the year',
				body: [
					'The beam fits only with its outermost ring in <b>1996</b>, so its rings grew from 1977 to 1996. If that last ring lay just under the bark, the tree was felled in 1996, or early the next year before growth began again.',
					'The same rings also say the tree went through dry years in 1979, 1987 and 1991: the narrowest rings in this made-up series.'
				],
				callout: {
					kind: 'warn',
					text: 'Counting rings on one piece of wood can mislead. A very dry year may leave a ring too thin to see, and a break in the rains can make two rings in one year. And if the carpenter trimmed off the outer wood, the date only says “felled after 1996”. That is why dating matches the pattern across many trees.'
				},
				changes: ['~ the beam fixed at 1996'],
				metrics: { outer: '1996', match: '20 of 20' },
				scene: crossdate(1996).scene
			},
			{
				short: 'Back in time',
				chapter: 'insight',
				title: 'Overlapping wood reaches back centuries',
				body: [
					'Once the beam is dated, its inner rings extend the record back to 1977. An older beam whose outer rings overlap this one can be dated in turn, and so on, back through old buildings and wood buried in the ground.',
					'Chains like this have dated timbers hundreds of years old, and in some places, such as Europe, run back many thousands of years.'
				],
				changes: ['− the bars', '+ overlapping pieces of wood, chained back in time'],
				metrics: { outer: '1996', match: '20 of 20' },
				scene: {
					entities: {
						ax: segment(60, 340, 740, 340, { tone: 'muted', width: 2, arrow: 'end' }),
						axT: text(740, 368, 'towards today', { size: 14, tone: 'muted', anchor: 'end' }),
						live: rect(500, 110, 230, 40, { tone: 'result', fill: 0.3, width: 2 }),
						liveT: text(615, 92, 'living trees', { size: 15, tone: 'result' }),
						beam: rect(350, 180, 220, 40, { tone: 'given', fill: 0.3, width: 2 }),
						beamT: text(460, 238, 'our beam', { size: 15, tone: 'given' }),
						old: rect(180, 250, 230, 40, { tone: 'accent', fill: 0.3, width: 2 }),
						oldT: text(295, 308, 'an older beam', { size: 15, tone: 'accent' }),
						more: text(110, 270, '…', { size: 30, tone: 'muted' }),
						o1: segment(500, 150, 500, 180, { tone: 'unknown', width: 2, dashed: true }),
						o2: segment(570, 150, 570, 180, { tone: 'unknown', width: 2, dashed: true }),
						o3: segment(350, 220, 350, 250, { tone: 'unknown', width: 2, dashed: true }),
						o4: segment(410, 220, 410, 250, { tone: 'unknown', width: 2, dashed: true }),
						oT: text(400, 400, 'overlaps (dashed) are where the patterns are matched', {
							size: 15,
							tone: 'unknown'
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Where there is a growing and a resting season, the <b>vascular cambium</b> lays down one <b>annual ring</b> a year: wide-vessel wood, then dense wood.</li><li>Ring width follows the year’s growing conditions; teak rings in central India follow monsoon rainfall.</li><li>Trees of a region share a pattern, so a beam is dated by sliding its pattern along a dated record: <b>cross-dating</b>, part of <b>dendrochronology</b>.</li><li>The outermost ring under the bark gives the felling year.</li><li>Botany used: secondary growth.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Count, then match: counting gives the number of years; matching the pattern turns them into calendar years.'
				},
				changes: ['− the chain', '+ the beam and the rules'],
				metrics: { outer: '1996', match: '20 of 20' },
				scene: {
					entities: {
						...logEnd(200, 210, 140, 'felled in 1996'),
						rules: panel(
							400,
							80,
							375,
							[
								'one ring per year (seasonal climate)',
								'wide ring: good year; narrow: dry',
								'trees of a region share the pattern',
								'match it to date the wood',
								'last ring under the bark: felling year'
							],
							{ title: 'Rules', size: 16 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'A beam has 70 rings with the bark still on. Cross-dating puts its innermost ring in 1803. In what year did its last ring grow?',
				answer: 1872,
				explain: 'Seventy rings are 70 years: 1803 is the first, so the last is 1803 + 69 = 1872.'
			},
			{
				kind: 'choice',
				question:
					'Most teak rings in a forest of central India are narrow for one particular year. What does that most likely record?',
				choices: [
					{ text: 'A year with a very good monsoon' },
					{ text: 'A year when the trees were young' },
					{ text: 'A dry year with a poor monsoon', correct: true },
					{ text: 'Two growing seasons in one year' }
				],
				explain:
					'Teak ring width follows the water available in the growing season, so a narrow ring in many trees points to a dry year.'
			},
			{
				kind: 'choice',
				question:
					'Why can a forest scientist not simply count the rings of one tree from a rainforest that is warm and wet all year to find its age?',
				choices: [
					{ text: 'Rainforest trees have no vascular cambium' },
					{
						text: 'Without a resting season, the wood may not form clear yearly rings',
						correct: true
					},
					{ text: 'Rainforest trees grow two rings every year, always' }
				],
				explain:
					'Annual rings form because growth slows and stops in a cold or dry season; without one, rings may be faint or not yearly.'
			}
		]
	}
};

export default study;
