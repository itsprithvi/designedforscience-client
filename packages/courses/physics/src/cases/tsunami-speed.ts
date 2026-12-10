import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	point,
	polygon,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/tsunami-speed.md
 * No physics kit yet: the ocean is a cross-section squashed sideways. A
 * water polygon (surface at y = S) sits on a ground polygon whose sea floor
 * is deep (y = F) on the left and shelves up to the coast at x 720, where
 * the land rises. The tsunami is an open polygon: one hump on the surface
 * (id wave), long and low out at sea, short and tall near the shore (id
 * shore). Steps 3–4 swap the ocean for the formula and a graph of √(gd).
 *
 * Numbers (checked with python3): v = √(9.8 × 4000) = √39 200 = 198.0 m/s
 * = 712.8 km/h; 1 600 000 ÷ 198 = 8081 s = 2.24 h. 10 m: √98 = 9.90 m/s
 * (35.6 km/h), 400 times shallower so √400 = 20 times slower. Period 15 min
 * = 900 s (typical): λ = 198 × 900 = 178 km, 9.9 × 900 = 8.9 km. Graph
 * snaps: 1000 m → 99.0 m/s, 4000 m → 198 m/s (4 × the depth, 2 × the speed);
 * 6000 m → 242 m/s; 10 m → 1 600 km in 44.9 h. A 100 m wind wave in deep
 * water: √(9.8 × 100 ÷ 2π) = 12.5 m/s.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const DIST = 1_600_000; // m to the coast
const speed = (d: number) => Math.sqrt(G * d);

// ── The ocean, squashed sideways ────────────────────────────────────────────
/** Sea floor as [x, fraction of the full depth]: deep, then a shelf, then the coast. */
const FLOOR: [number, number][] = [
	[30, 1],
	[470, 1],
	[620, 0.19],
	[700, 0.06],
	[720, 0]
];
const COAST = 720;

function ocean(S: number, F: number): Entities {
	const floor = FLOOR.flatMap(([x, f]) => [x, S + f * (F - S)]);
	const back = FLOOR.slice()
		.reverse()
		.flatMap(([x, f]) => [x, S + f * (F - S)]);
	return {
		ground: polygon([...floor, 745, S - 22, 775, S - 30, 775, F + 18, 30, F + 18], {
			tone: 'muted',
			fill: 0.35,
			width: 1.5
		}),
		water: polygon([30, S, COAST, S, ...back.slice(2)], { tone: 'blue', fill: 0.25, width: 1.5 })
	};
}

/** One hump on the surface y = S, from x0 to x1, h units tall. */
function hump(x0: number, x1: number, h: number, S: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 40; i++) {
		const x = x0 + ((x1 - x0) * i) / 40;
		pts.push(x, S - h * Math.sin((Math.PI * i) / 40) ** 2);
	}
	return pts;
}
const wave = (x0: number, x1: number, h: number, S: number) =>
	polygon(hump(x0, x1, h, S), { open: true, tone: 'blue', width: 3.5 });

// ── Steps 1–2: the deep ocean ───────────────────────────────────────────────
const S1 = 170;
const F1 = 330;

function deep(top: string, topTone: 'unknown' | 'result', x0: number): Entities {
	return {
		top: text(400, 45, top, { size: 20, tone: topTone }),
		...ocean(S1, F1),
		wave: wave(x0, x0 + 240, 8, S1),
		quake: circle(150, F1, 7, { tone: 'error', filled: true }),
		quakeL: text(150, F1 + 42, 'earthquake', { size: 15, tone: 'error' }),
		dist: segment(150, S1 - 50, COAST, S1 - 50, { arrow: 'both', width: 2, tone: 'given' }),
		distL: text(435, S1 - 72, '1,600 km', { size: 17, tone: 'given' }),
		coastL: text(750, S1 - 50, 'coast', { size: 15, tone: 'muted' }),
		depth: segment(420, S1 + 4, 420, F1 - 4, { arrow: 'both', width: 2, tone: 'given' }),
		depthL: text(432, (S1 + F1) / 2, 'about 4000 m deep', { size: 16, anchor: 'start' }),
		note: text(400, 410, 'not to scale: the real ocean is 400 times wider than it is deep', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── Step 3: the formula ─────────────────────────────────────────────────────
const RX = 430;
const RW = 340;

function formula(): Entities {
	return {
		eq: text(210, 100, '$v = \\sqrt{gd}$', { size: 40 }),
		eqG: text(210, 175, '$g$ = 9.8 m/s², $d$ = depth of water', { size: 17 }),
		eqW1: text(210, 225, 'for waves much longer', { size: 17, tone: 'muted' }),
		eqW2: text(210, 253, 'than the water is deep', { size: 17, tone: 'muted' }),
		eqU: text(210, 330, 'units: $\\sqrt{\\text{m/s}^2 \\times \\text{m}} = \\text{m/s}$', {
			size: 17
		}),
		calc: panel(
			RX,
			60,
			RW,
			[
				'deep ocean: $d = 4000$ m',
				'$v = \\sqrt{9.8 \\times 4000} = \\sqrt{39\\,200}$',
				'$v \\approx 198$ m/s',
				'$198 \\times 3.6 \\approx 713$ km/h',
				'time: $1\\,600\\,000 \\div 198 \\approx 8100$ s',
				'$8100 \\div 3600 \\approx 2.2$ h'
			],
			{ title: 'Across the deep ocean', size: 16, lineH: 34, highlight: 2 }
		)
	};
}

// ── Step 4: change the depth ────────────────────────────────────────────────
const FV: Frame = { x: 90, y: 60, w: 320, h: 290, xmin: 0, xmax: 6000, ymin: 0, ymax: 250 };
const DEPTHS = [10, 50, 100, 200, 500, 1000, 2000, 4000, 6000];

const hours = (s: number) => {
	const h = s / 3600;
	return h < 10 ? `${h.toFixed(1)} h` : `${Math.round(h)} h`;
};
const ms = (v: number) => (v < 100 ? v.toFixed(1) : String(Math.round(v)));
function like(v: number): string {
	if (v < 15) return 'like a sprinter';
	if (v < 50) return 'like a car on a motorway';
	if (v < 120) return 'like a high-speed train';
	return 'nearly as fast as a jet airliner';
}

function depthAt(d: number) {
	const v = speed(d);
	return {
		scene: {
			entities: {
				ax: axes(FV, {
					xstep: 1000,
					ystep: 50,
					xlabel: 'depth of water (m)',
					ylabel: 'speed (m/s)'
				}),
				curve: plot(FV, sample(FV, speed, 160), { tone: 'blue', width: 3 }),
				here: point(FV, d, v, { tone: 'result' }),
				dL: text(470, 90, `depth: ${d} m`, { size: 20, anchor: 'start' }),
				vL: text(470, 140, `speed: ${ms(v)} m/s`, { size: 20, anchor: 'start', tone: 'result' }),
				kmhL: text(470, 180, `= ${Math.round(v * 3.6)} km/h`, {
					size: 20,
					anchor: 'start',
					tone: 'result'
				}),
				tL: text(470, 240, `1,600 km takes ${hours(DIST / v)}`, { size: 20, anchor: 'start' }),
				likeL: text(470, 290, like(v), { size: 17, anchor: 'start', tone: 'muted' })
			}
		},
		metrics: { d: `${d} m`, v: `${ms(v)} m/s`, lam: '?', t: hours(DIST / v) }
	};
}

// ── Steps 5–6: into shallow water ───────────────────────────────────────────
const S2 = 250;
const F2 = 340;

function shallow(): Entities {
	return {
		...ocean(S2, F2),
		wave: wave(60, 400, 6, S2),
		shore: wave(610, 700, 40, S2)
	};
}

function columns(): Entities {
	const col = (id: string, x: number, lines: string[]): Entities =>
		Object.fromEntries(
			lines.map((l, i) => [
				`${id}${i}`,
				text(x, 70 + i * 36, l, {
					size: i === 0 ? 18 : 17,
					bold: i === 0,
					tone: i === 0 ? 'ink' : 'result'
				})
			])
		);
	return {
		...col('dc', 230, [
			'deep ocean: 4000 m',
			'$v \\approx 198$ m/s',
			'$\\lambda \\approx 178$ km',
			'height: often under 1 m'
		]),
		...col('sc', 610, [
			'near shore: 10 m',
			'$v \\approx 9.9$ m/s',
			'$\\lambda \\approx 8.9$ km',
			'height: several metres'
		]),
		period: text(400, 400, 'same period, about 15 min (900 s), so $\\lambda = vT$', { size: 17 })
	};
}

const doneMetrics = { d: '4000 → 10 m', v: '198 → 9.9 m/s', lam: '178 → 8.9 km', t: '2.2 h' };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['travelling-waves', 'wave-speed'],
	lesson: {
		id: 'tsunami-speed',
		title: 'Why a tsunami crosses an ocean in hours',
		summary:
			'Out at sea a tsunami is a low hump you could sail over, yet it races along at the speed of a jet. Find out why the depth sets its speed, and why it piles up at the coast.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'd', label: 'Depth' },
			{ key: 'v', label: 'Speed' },
			{ key: 'lam', label: 'Wavelength' },
			{ key: 't', label: '1,600 km takes' }
		],
		steps: [
			{
				short: 'A wave at sea',
				chapter: 'problem',
				title: 'How long until the wave reaches the coast?',
				body: [
					'An earthquake under the sea jolts the sea floor and lifts a huge hump of water: a <b>tsunami</b> (Japanese for “harbour wave”). The coast is 1,600 km away, across ocean about 4000 m deep.',
					'Out at sea the wave is often less than 1 m tall. How long does it take to reach the coast, and why does it grow so tall when it gets there?'
				],
				changes: ['+ the ocean, seen from the side', '+ the tsunami leaving the earthquake'],
				metrics: { d: '4000 m', v: '?', lam: '?', t: '?' },
				scene: { entities: deep('it reaches the coast in ? hours', 'unknown', 60) }
			},
			{
				short: 'How fast?',
				chapter: 'predict',
				title: 'How fast does it cross the ocean?',
				body: [
					'The wave is long and low, and the ocean under it is about 4000 m deep. Make a guess before you work it out.'
				],
				revealBody: [
					'<b>About 200 m/s</b>: over 700 km/h, close to the speed of a jet airliner. The next step shows where that number comes from.'
				],
				changes: ['~ the wave moves out', '~ (after you answer) its speed'],
				metrics: { d: '4000 m', v: '?', lam: '?', t: '?' },
				predict: {
					question: 'How fast does the tsunami cross the deep ocean, 4000 m deep?',
					choices: [
						{
							text: 'About 10 m/s, as fast as a sprinter',
							hint: 'That is how fast it goes near the shore, where the water is shallow. Out in the deep ocean it is about 20 times faster.'
						},
						{
							text: 'About 30 m/s, like a car on a motorway',
							hint: 'Faster than that. The deeper the water under a tsunami, the faster it travels, and 4000 m is very deep.'
						},
						{
							text: 'About 340 m/s, the speed of sound',
							hint: 'That is sound in air. A water wave is slower: its speed is set by gravity and the depth of the water.'
						},
						{ text: 'About 200 m/s, as fast as a jet plane', correct: true }
					]
				},
				scene: { entities: deep('speed across the deep ocean: ? m/s', 'unknown', 180) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: deep('speed across the deep ocean: about 200 m/s', 'result', 180)
								},
								metrics: { d: '4000 m', v: '≈ 200 m/s', lam: '?', t: '?' }
							}
						: {}
			},
			{
				short: 'Depth sets the speed',
				chapter: 'derive',
				title: 'v = √(gd): the depth sets the speed',
				body: [
					'A tsunami is hundreds of kilometres from crest to crest: far longer than the ocean is deep. So the water moves all the way down to the sea floor, and gravity pulls the hump back level.',
					'For waves like this, the speed depends only on $g$ and the depth $d$: <b>$v = \\sqrt{gd}$</b>. (Proving it takes physics beyond this course, but the units check.) At 4000 m, $v = \\sqrt{9.8 \\times 4000} \\approx 198$ m/s. 1,600 km takes about 8100 s: <b>2.2 hours</b>.'
				],
				callout: {
					kind: 'insight',
					text: 'In 2004, a tsunami from an earthquake off Sumatra crossed the Bay of Bengal and reached Sri Lanka about 2 hours later.'
				},
				changes: ['− the ocean', '+ the formula', '+ the speed and time worked out'],
				metrics: { d: '4000 m', v: '198 m/s', lam: '?', t: '2.2 h' },
				scene: { entities: formula() }
			},
			{
				short: 'Change the depth',
				chapter: 'explore',
				title: 'Deeper water, faster wave',
				body: [
					'Drag the slider to change the depth of the water. The point slides along the graph of $v = \\sqrt{gd}$.',
					'Deeper water means a faster wave, but the curve flattens: 4 times the depth gives only 2 times the speed. Compare 1000 m with 4000 m.'
				],
				changes: ['− the formula', '+ a graph of speed against depth', '+ depth you choose'],
				metrics: depthAt(4000).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'd', label: 'Depth (m)', min: 10, max: 6000, value: 4000, snaps: DEPTHS }
					]
				},
				scene: depthAt(4000).scene,
				live: (vars) => {
					const want = Number(vars.d) || 4000;
					const d = DEPTHS.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a));
					return depthAt(d);
				}
			},
			{
				short: 'Slower and taller',
				chapter: 'derive',
				title: 'Slower, shorter, taller',
				body: [
					'Near the coast the sea is only about 10 m deep: $v = \\sqrt{9.8 \\times 10} \\approx 9.9$ m/s. The water is 400 times shallower, so the wave is $\\sqrt{400} = 20$ times slower.',
					'The crests still come once every period, typically about 15 minutes (900 s): the water changes a wave’s speed, not its frequency. So the wavelength $\\lambda = vT$ shrinks from $198 \\times 900 \\approx 178$ km to $9.9 \\times 900 \\approx 8.9$ km.',
					'The back of the wave catches up with its slower front. The same energy is squeezed into a wave 20 times shorter, so it <b>piles up</b>, often several metres tall.'
				],
				callout: {
					kind: 'warn',
					text: 'Slower is not slow. At 9.9 m/s, about 36 km/h, the wave still outruns almost anyone. If the sea suddenly pulls far back from the beach, go to high ground at once.'
				},
				changes: ['− the graph', '+ the ocean again', '+ the wave near the shore'],
				metrics: doneMetrics,
				scene: { entities: { ...shallow(), ...columns() } }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A tsunami is so long that it feels the sea floor: its speed is $v = \\sqrt{gd}$.</li><li>Over 4000 m of ocean: about 198 m/s (713 km/h), so 1,600 km takes about 2.2 hours.</li><li>Near the shore, 10 m deep: 9.9 m/s, 20 times slower.</li><li>The period stays the same, so $\\lambda = vT$ shrinks from 178 km to 8.9 km, and the wave piles up.</li><li>Physics used: travelling waves; wave speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Wind waves are only about 100 m long or less, far shorter than the ocean is deep, so $\\sqrt{gd}$ doesn’t apply to them out at sea. A 100 m wind wave moves at only about 12 m/s.'
				},
				changes: ['− the numbers', '+ the rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...shallow(),
						rules: panel(
							110,
							20,
							470,
							[
								'$v = \\sqrt{gd}$: the depth sets the speed',
								'deep ocean: about 200 m/s, as fast as a jet',
								'same period, so $\\lambda = vT$ shrinks near shore',
								'slower and shorter means taller'
							],
							{ title: 'Tsunami speed', size: 16, lineH: 32 }
						)
					}
				}
			}
		]
	}
};

export default study;
