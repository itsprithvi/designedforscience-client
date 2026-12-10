import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 10, `tiger-census`.
 * Uses populations (population; births, deaths, immigration, emigration;
 * mark–recapture N ≈ M × C / R; stripes make camera photos into marks;
 * 2022: minimum 3,167 tigers, mean estimate about 3,682) and
 * conservation-in-india (estimates 1,411 in 2006 to 3,682 in 2022).
 *
 * Sources (checked): NTCA–WII "Status of Tigers, Co-predators and Prey in
 * India 2022" (2023): minimum 3,167 tigers (3,080 different tigers
 * camera-trapped); mean estimate
 * 3,682 (range about 3,167–3,925); camera traps at 32,588 locations.
 * Mark–recapture (Lincoln–Petersen) N = M × C / R assumes a closed
 * population during the survey (no births, deaths, arrivals or departures),
 * equal chances of capture and permanent marks; unequal catchability
 * usually biases the simple estimate low (Krebs, Ecological Methodology).
 * Tiger stripe patterns are unique to each animal and to each flank, so
 * cameras are set in pairs facing each other across a trail.
 * Worked example (README anchor): M = 40, C = 50, R = 20 → 2000 / 20 = 100.
 * Slider R = 10…40: N = 2000 / R (200 … 50); N(10) − N(11) = 200 − 181.8.
 * Built from generic shapes: the reserve, camera pairs, trail, stripe
 * cards and marked/unmarked counters; the tiger is the kit's `tiger`.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

const M = 40;
const C = 50;
const R = 20;

// ── A reserve with camera pairs ────────────────────────────────────────────
function reserve(): Entities {
	const e: Entities = {
		forest: polygon([60, 120, 160, 70, 330, 80, 420, 140, 400, 330, 260, 390, 100, 360, 50, 240], {
			tone: 'result',
			fill: 0.15,
			width: 2
		}),
		fL: T(235, 410, 'a tiger reserve (schematic)', 15, { tone: 'result' })
	};
	const spots: [number, number][] = [
		[130, 150],
		[220, 130],
		[320, 150],
		[110, 240],
		[200, 220],
		[300, 240],
		[370, 220],
		[160, 310],
		[260, 320],
		[340, 300]
	];
	spots.forEach(([x, y], i) => {
		e[`ca${i}`] = rect(x - 12, y - 6, 9, 12, { tone: 'ink', fill: 0.7, width: 1 });
		e[`cb${i}`] = rect(x + 3, y - 6, 9, 12, { tone: 'ink', fill: 0.7, width: 1 });
	});
	e.camL = T(235, 50, 'each pair: two cameras facing each other', 15);
	return e;
}

// ── Step 2: one trail, two flanks ──────────────────────────────────────────
function stripes(p: string, x: number, y: number, tone: Tone, other: boolean): Entities {
	// Two different patterns: the flanks are not mirror images of each other.
	const pat = other
		? [
				[-30, -24, -34, 14],
				[-14, -24, -6, 24],
				[4, -10, 10, 22],
				[22, -24, 28, -2],
				[30, 6, 36, 24]
			]
		: [
				[-28, -24, -20, 22],
				[-4, -24, -10, 10],
				[14, -24, 22, 2],
				[26, 4, 34, 24]
			];
	const e: Entities = { [`${p}r`]: rect(x - 45, y - 30, 90, 60, { tone, fill: 0.2, width: 1.5 }) };
	pat.forEach(([a, b, c, d], i) => {
		e[`${p}s${i}`] = segment(x + a!, y + b!, x + c!, y + d!, { tone: 'ink', width: 4 });
	});
	return e;
}
function trail(): Entities {
	return {
		path: rect(80, 205, 640, 60, { tone: 'given', fill: 0.15, width: 0 }),
		tiger: animal(400, 235, 'tiger', { s: 0.8 }),
		camA: rect(385, 110, 30, 22, { tone: 'ink', fill: 0.7, width: 1 }),
		camAL: T(400, 90, 'camera A: left flank', 15),
		camB: rect(385, 340, 30, 22, { tone: 'ink', fill: 0.7, width: 1 }),
		camBL: T(400, 385, 'camera B: right flank', 15),
		...stripes('l', 150, 120, 'given', false),
		lL: T(150, 170, 'left flank', 14, { tone: 'muted' }),
		...stripes('r', 650, 340, 'given', true),
		rL: T(650, 390, 'right flank', 14, { tone: 'muted' })
	};
}

// ── Step 3: the share that is marked ───────────────────────────────────────
function share(): Entities {
	const e: Entities = {
		t2: T(220, 60, `round 2: ${C} tigers photographed (C)`, 16, { tone: 'given' })
	};
	for (let i = 0; i < C; i++) {
		const col = i % 10;
		const row = Math.floor(i / 10);
		e[`k${i}`] = counter(60 + col * 36, 110 + row * 40, {
			r: 13,
			tone: i < R ? 'accent' : 'given'
		});
	}
	e.kL = T(220, 330, `${R} of them already seen in round 1 (R)`, 16, { tone: 'accent' });
	e.work = panel(
		428,
		70,
		330,
		[
			`marked share in round 2: $${R} \\div ${C} = 0.4$`,
			`so the ${M} marked (M) are 0.4 of all`,
			`$N = ${M} \\div 0.4 = 100$`,
			'$N \\approx \\dfrac{M \\times C}{R} = \\dfrac{40 \\times 50}{20} = 100$'
		],
		{ title: 'Mark–recapture', size: 16, highlight: 3 }
	);
	return e;
}

// ── Step 4: slider on R ────────────────────────────────────────────────────
const GX = 90;
const GY = 360;
const GW = 360;
const GH = 270;
const gx = (r: number) => Math.round((GX + ((r - 10) / 30) * GW) * 10) / 10;
const gy = (n: number) => Math.round((GY - (n / 220) * GH) * 10) / 10;
function matches(r: number) {
	const n = (M * C) / r;
	const next = r < 40 ? n - (M * C) / (r + 1) : 0;
	const pts: number[] = [];
	for (let q = 10; q <= 40; q += 1) pts.push(gx(q), gy((M * C) / q));
	return {
		scene: {
			entities: {
				ax: segment(GX, GY, GX + GW, GY, { width: 1.5, tone: 'muted' }),
				ay: segment(GX, GY, GX, GY - GH - 10, { width: 1.5, tone: 'muted' }),
				yL: T(GX - 10, 64, 'estimate N', 15, { anchor: 'start', tone: 'accent' }),
				xL: T(GX + GW / 2, GY + 44, 'R: round-2 tigers already seen', 15, { tone: 'muted' }),
				x10: T(gx(10), GY + 20, '10', 14, { tone: 'muted' }),
				x20: T(gx(20), GY + 20, '20', 14, { tone: 'muted' }),
				x40: T(gx(40), GY + 20, '40', 14, { tone: 'muted' }),
				y100: T(GX - 8, gy(100), '100', 14, { anchor: 'end', tone: 'muted' }),
				y200: T(GX - 8, gy(200), '200', 14, { anchor: 'end', tone: 'muted' }),
				curve: polygon(pts, { open: true, tone: 'accent', width: 3 }),
				now: counter(gx(r), gy(n), { r: 8, tone: 'accent' }),
				work: panel(
					500,
					90,
					270,
					[
						`M = ${M}, C = ${C}, R = ${r}`,
						`$N \\approx ${M} \\times ${C} \\div ${r}$`,
						`$= ${Math.round(n)}$ tigers`,
						r < 40 ? `one more match: ${Math.round(next)} fewer` : 'every tiger seen twice'
					],
					{ title: 'Estimate', size: 16, highlight: 2 }
				)
			} as Entities
		},
		metrics: { m: `${M} · ${C} · ${r}`, n: `about ${Math.round(n)}` }
	};
}
const clampR = (v: unknown) => Math.max(10, Math.min(40, Math.round(Number(v) || R)));

// ── Step 6: India’s count ──────────────────────────────────────────────────
function india(): Entities {
	const data: [string, number][] = [
		['2006', 1411],
		['2010', 1706],
		['2014', 2226],
		['2018', 2967],
		['2022', 3682]
	];
	const base = 330;
	const k = 230 / 4000;
	const e: Entities = {
		ax: segment(80, base, 520, base, { width: 2 }),
		t: T(300, 50, 'India: mean tiger estimates', 17)
	};
	data.forEach(([y, v], i) => {
		const x = 100 + i * 84;
		e[`b${i}`] = rect(x, Math.round(base - v * k), 60, Math.round(v * k), {
			tone: i === 4 ? 'accent' : 'given',
			fill: 0.5,
			width: 1.5
		});
		e[`v${i}`] = T(x + 30, Math.round(base - v * k - 16), v.toLocaleString('en-IN'), 15);
		e[`y${i}`] = T(x + 30, base + 20, y, 15);
	});
	e.p = panel(550, 90, 220, ['minimum: 3,167', 'estimated: 3,682', 'cameras: 32,588 sites'], {
		title: '2022',
		size: 16,
		highlight: 1
	});
	e.note = T(400, 400, 'minimum = tigers actually recorded; estimate adds those missed', 15, {
		bold: false,
		w: 700
	});
	return e;
}

const START = { m: `${M} · ${C} · ${R}`, n: '?' };
const DONE = { m: `${M} · ${C} · ${R}`, n: 'about 100' };

const study: CaseStudyInput = {
	category: 'wild',
	uses: ['populations', 'conservation-in-india'],
	lesson: {
		id: 'tiger-census',
		title: 'How India counts its tigers',
		summary:
			'Nobody can line up India’s tigers and count them. Instead, cameras photograph them twice, and the share of familiar faces in the second round tells you how many you never saw.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'm', label: 'M · C · R' },
			{ key: 'n', label: 'Tigers estimated' }
		],
		steps: [
			{
				short: 'Two rounds',
				chapter: 'problem',
				title: 'How many tigers live in this reserve?',
				body: [
					'Rangers tie pairs of camera traps to trees along forest trails across a reserve. In a first round of weeks, the cameras catch <b>40</b> different tigers. In a second round they catch <b>50</b>, and <b>20</b> of those were already seen in the first round (example numbers).',
					'Nobody has seen every tiger, and some may never have walked past a camera. <b>How many tigers live in the reserve?</b>'
				],
				changes: ['+ a reserve with camera pairs', '+ the counts from two rounds'],
				metrics: START,
				scene: {
					entities: {
						...reserve(),
						info: panel(
							460,
							100,
							310,
							[
								'round 1: 40 tigers (M)',
								'round 2: 50 tigers (C)',
								'seen in both: 20 (R)',
								'tigers in the reserve: ?'
							],
							{ title: 'Camera traps', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Stripes as marks',
				chapter: 'derive',
				title: 'Every tiger carries its own barcode',
				body: [
					'From the populations lesson: a tiger needs no tag, because its <b>stripe pattern</b> is its own and stays the same for life. The left and right flanks differ too, so cameras are set in pairs facing each other across the trail and photograph both sides at once.',
					'Software compares stripe patterns, and biologists check the matches. A tiger photographed in round 1 counts as <b>marked</b>; meeting it again in round 2 is a <b>recapture</b>.'
				],
				changes: ['− the reserve', '+ one trail, two cameras', '+ the two flanks’ stripe patterns'],
				metrics: START,
				scene: { entities: trail() }
			},
			{
				short: 'The share marked',
				chapter: 'derive',
				title: 'The second round is a sample',
				body: [
					'Of the 50 tigers in round 2, 20 were already marked: $20 \\div 50 = 0.4$. If round 2 is a fair sample, about 0.4 of <b>all</b> the reserve’s tigers are marked. The marked tigers number 40, so the whole population is about $40 \\div 0.4 = 100$.',
					'That is the <b>mark–recapture</b> formula: $N \\approx \\dfrac{M \\times C}{R} = \\dfrac{40 \\times 50}{20} = 100$. Only 70 different tigers were ever photographed; the estimate says about 30 more were missed.'
				],
				changes: ['− the trail', '+ round 2 as 50 counters, 20 marked', '+ the working'],
				metrics: DONE,
				scene: { entities: share() }
			},
			{
				short: 'Few matches',
				chapter: 'explore',
				title: 'Why a few matches make a shaky count',
				body: [
					'Drag the slider: change how many round-2 tigers were already marked, keeping M = 40 and C = 50. Fewer matches give a bigger estimate, because each match stands for more unseen tigers.',
					'With only 10 matches, one more match lowers the estimate from 200 to about 182. With few recaptures, a single photo changes the answer a lot. That is why surveys put out many cameras: India used 32,588 camera sites in 2022.'
				],
				changes: ['− the counters', '+ slider: matches R', '+ the estimate N against R'],
				metrics: matches(R).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'r',
							label: 'Tigers seen in both rounds (R)',
							min: 10,
							max: 40,
							step: 1,
							value: R
						}
					]
				},
				scene: matches(R).scene,
				live: (v) => matches(clampR(v.r))
			},
			{
				short: 'Fine print',
				chapter: 'insight',
				title: 'What the formula assumes',
				body: [
					'The formula only works if the reserve holds <b>the same tigers</b> in both rounds. From the populations lesson, four things change a population: births, deaths, immigration and emigration. Surveys are kept short, within one season, so that these barely change the count.',
					'It also assumes every tiger is equally likely to be photographed, and that marks are never lost (stripes are not). Today’s surveys use models that also use where each camera was, which makes the estimate more reliable.'
				],
				callout: {
					kind: 'warn',
					text: 'Not all tigers are equally easy to photograph. One that avoids trails is rarely seen; a bold one walks past cameras again and again and inflates the matches. Unequal chances of capture usually make the simple formula undercount.'
				},
				changes: ['− the graph', '+ the four assumptions'],
				metrics: DONE,
				scene: {
					entities: {
						a: panel(
							60,
							60,
							680,
							[
								'closed: no births, deaths, arrivals or departures during the survey',
								'equal chances: every tiger as likely to pass a camera',
								'lasting marks: stripes do not change',
								'fair sample: round 2 mixes marked and unmarked tigers'
							],
							{ title: 'The formula assumes', size: 17, highlight: 1 }
						),
						shy: animal(240, 350, 'tiger', {
							s: 0.5,
							facing: 'left',
							alpha: 0.4,
							label: 'shy: seldom photographed'
						}),
						bold: animal(560, 350, 'tiger', { s: 0.5, label: 'bold: photographed often' })
					}
				}
			},
			{
				short: 'India’s count',
				chapter: 'insight',
				title: 'Minimum and estimate',
				body: [
					'India’s 2022 survey gave a firm minimum of <b>3,167</b> tigers, almost all of them individually photographed (3,080 different tigers caught on camera). Mark–recapture and spatial models then estimated the tigers the cameras missed, and areas without cameras, for a mean of about <b>3,682</b>.',
					'From about 1,411 in 2006, that rise reflects real recovery under Project Tiger and the 1972 Act’s protection, plus wider and better surveys, as the conservation lesson notes.'
				],
				changes: ['− the assumptions', '+ the estimates since 2006', '+ minimum and mean for 2022'],
				metrics: { m: '2022 survey', n: 'about 3,682 (at least 3,167)' },
				scene: { entities: india() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Stripes make every camera photo a <b>mark</b>; two rounds give M, C and R.</li><li><b>Mark–recapture</b>: $N \\approx M \\times C / R$; 40 × 50 / 20 = 100 tigers.</li><li>Few recaptures give an uncertain estimate, so many cameras are needed.</li><li>It assumes a <b>closed</b> population and equal chances of capture; shy tigers tend to be undercounted.</li><li>Zoology used: populations; conservation in India.</li></ul>'
				],
				changes: ['− the estimates', '+ the reserve again', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...reserve(),
						rules: panel(
							460,
							100,
							310,
							[
								'stripes = marks',
								'$N \\approx M \\times C \\div R$',
								'more cameras, steadier N',
								'closed population'
							],
							{ title: 'Counting tigers', size: 17, highlight: 1 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'Cameras photograph 30 different tigers in round 1 and 45 in round 2; 15 of the round-2 tigers were seen in round 1. Estimate the population.',
				answer: 90,
				tolerance: 0,
				unit: 'tigers',
				explain: 'N ≈ M × C / R = 30 × 45 / 15 = 90.'
			},
			{
				kind: 'choice',
				question: 'Why are the two camera rounds run within one season instead of a year apart?',
				choices: [
					{ text: 'Tigers change their stripes each year' },
					{ text: 'So births, deaths and movements barely change who is there', correct: true },
					{ text: 'Cameras only work in winter' },
					{ text: 'The formula needs exactly 50 tigers per round' }
				],
				explain:
					'Mark–recapture assumes a closed population: the same animals in both rounds, with no births, deaths, arrivals or departures in between.'
			},
			{
				kind: 'choice',
				question:
					'India’s 2022 report gives 3,167 tigers and about 3,682 tigers. What is the difference?',
				choices: [
					{ text: '3,167 were counted in 2018; 3,682 in 2022' },
					{ text: '3,167 are adults; 3,682 includes cubs' },
					{
						text: '3,167 is a firm minimum of tigers actually recorded; 3,682 also estimates those the cameras missed',
						correct: true
					}
				],
				explain:
					'The 3,167 are tigers actually recorded (3,080 of them individually photographed), a firm minimum; the mean estimate adds tigers that models predict were missed.'
			}
		]
	}
};

export default study;
