import type { Entity } from '@dfs/engine';
import { counter, numberLine, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/04-length-contraction.md
 * No physics kit yet: the column of air is a faint `rect` over a ground
 * `segment`, the muon a `counter`; the spaceship is a `polygon` (body and
 * pointed nose) whose points follow L = L₀/γ, with a ghost copy at rest.
 *
 * c = 3.00e8 m/s. Muon at 0.995c: γ = 10.01 ("10"); ground trip
 * 10 km / 2.985e8 m/s = 33.5 μs; muon's clock 3.35 μs; muon frame 999 m
 * ("1.0 km"). Survivors e^(−1.52) ≈ 1 in 5 (without relativity
 * e^(−15.2) ≈ 1 in 4 million). Scales: air 34 units per km, ship 5 per metre.
 */

type Entities = Record<string, Entity>;

const KM = 34; // scene units per km of air
const TOP = 60; // top of the air column

// ── Steps 1–2: the muon's column of air ────────────────────────────────────
/** The column, `depth` km deep, with the ground under it. */
function column(depth: number, depthLabel: string, ghost: boolean): Entities {
	const ground = TOP + depth * KM;
	const mid = (TOP + ground) / 2;
	return {
		colGhost: rect(90, TOP, 80, 10 * KM, { tone: 'blue', fill: 0.08, alpha: ghost ? 0.25 : 0 }),
		col: rect(90, TOP, 80, depth * KM, { tone: 'blue', fill: 0.12 }),
		ground: segment(40, ground, 200, ground, { width: 3 }),
		groundL:
			depth >= 10
				? text(120, ground + 22, 'ground', { size: 15 })
				: text(230, ground + 24, 'ground', { size: 15, anchor: 'start' }),
		muon: counter(130, 72, { r: 9, tone: 'accent' }),
		muonL: text(130, 42, 'muon', { size: 15, tone: 'accent' }),
		dim: segment(215, TOP, 215, ground, { width: 2, arrow: 'both' }),
		dimL: text(228, mid + 5, depthLabel, {
			size: 16,
			anchor: 'start',
			tone: depthLabel === '?' ? 'unknown' : depth < 10 ? 'result' : 'ink'
		})
	};
}

/** Speed arrow beside the column: down (ground frame) or up (muon frame). */
function speedArrow(up: boolean): Entities {
	return {
		vArrow: up
			? segment(55, 175, 55, 95, { width: 3, arrow: 'end', tone: 'accent' })
			: segment(55, 95, 55, 175, { width: 3, arrow: 'end', tone: 'accent' }),
		vArrowL: text(55, 200, '$0.995c$', { size: 15, tone: 'accent' })
	};
}

function muonView(revealed: boolean) {
	return {
		scene: {
			entities: {
				...column(revealed ? 1 : 10, revealed ? '1.0 km' : '?', revealed),
				...speedArrow(true),
				q1: text(540, 140, 'The muon’s clock ticks normally.', { size: 17 }),
				q2: text(540, 170, 'It reaches the ground before it breaks up.', { size: 17 }),
				q: revealed
					? text(540, 260, '1.0 km', { size: 36, tone: 'result' })
					: text(540, 260, 'how far?', { size: 36, tone: 'unknown' })
			}
		},
		metrics: {
			speed: '0.995c',
			gamma: '10.0',
			length: revealed ? '1.0 km' : '?',
			clock: revealed ? '3.35 μs' : '?'
		}
	};
}

// ── Steps 3, 6 and 8: the spaceship ────────────────────────────────────────
/** A ship `len` units long (nose included) with its tail at x and top at y. */
function ship(
	x: number,
	y: number,
	len: number,
	h: number,
	alpha = 1,
	tone: 'blue' | 'ink' = 'blue'
) {
	const nose = 0.15 * len;
	return polygon([x, y, x + len - nose, y, x + len, y + h / 2, x + len - nose, y + h, x, y + h], {
		tone,
		fill: 0.15,
		alpha
	});
}

/** Speed (fraction of c) → γ and length (m), as printed in the storyboard. */
const SPEEDS: [number, string, string][] = [
	[0, '1', '100'],
	[0.5, '1.15', '86.6'],
	[0.6, '1.25', '80'],
	[0.8, '1.67', '60'],
	[0.9, '2.29', '43.6'],
	[0.95, '3.20', '31.2'],
	[0.99, '7.09', '14.1'],
	[0.995, '10.0', '10.0']
];
const SNAPS = SPEEDS.map(([b]) => b);
const SHIP_S = 5; // scene units per metre
const SHIP_X = 150;

function nearest(b: number) {
	return SPEEDS.reduce((best, s) => (Math.abs(s[0] - b) < Math.abs(best[0] - b) ? s : best));
}

const speedText = (b: number) => (b === 0 ? '0' : `${b}c`);

/** The ghost at rest (y 80–130) and the moving ship (y 180–230) at speed b. */
function ships(b: number): Entities {
	const [, , len] = nearest(b);
	const L = Number(len) * SHIP_S;
	const arrowLen = 160 * b;
	return {
		gShip: ship(SHIP_X, 80, 500, 50, 0.3, 'ink'),
		gShipL: text(400, 60, 'at rest: 100 m', { size: 15, tone: 'muted' }),
		ship: ship(SHIP_X, 180, L, 50),
		shipL: text(SHIP_X + L + 15, 210, `${len} m`, { size: 16, anchor: 'start', tone: 'result' }),
		vel: segment(SHIP_X, 160, SHIP_X + Math.max(1, arrowLen), 160, {
			width: 3,
			arrow: 'end',
			alpha: b > 0 ? 1 : 0
		}),
		velL: text(SHIP_X + arrowLen + 12, 160, b > 0 ? speedText(b) : 'at rest', {
			size: 15,
			anchor: 'start'
		})
	};
}

function shipScene(raw: number) {
	const [b, g, len] = nearest(raw);
	return {
		scene: {
			entities: {
				...ships(b),
				ruler: numberLine({ x: SHIP_X, y: 290, width: 500, min: 0, max: 100, step: 10 }),
				rulerL: text(SHIP_X + 510, 290, 'm', { size: 15, anchor: 'start' }),
				work: text(400, 370, `$L = L_0 / \\gamma = 100 \\div ${g} = ${len}$ m`, { size: 20 }),
				work2: text(400, 405, 'proper length $L_0$ = 100 m (the ship at rest)', {
					size: 15,
					tone: 'muted'
				})
			}
		},
		metrics: { speed: speedText(b), gamma: g, length: `${len} m`, clock: '—' }
	};
}

// ── Steps 4–5: the two columns side by side ────────────────────────────────
function twoColumns(): Entities {
	const g = TOP + 10 * KM;
	const m = TOP + KM;
	return {
		aT: text(95, 38, 'ground’s view', { size: 15 }),
		aCol: rect(70, TOP, 50, 10 * KM, { tone: 'blue', fill: 0.12 }),
		aGround: segment(45, g, 145, g, { width: 3 }),
		aMuon: counter(95, g - 12, { r: 8, tone: 'accent' }),
		aClock: text(95, g + 22, 'muon’s clock: 3.35 μs', { size: 14 }),
		aDim: text(132, 230, '10 km', { size: 15, anchor: 'start' }),
		bT: text(245, 38, 'muon’s view', { size: 15 }),
		bCol: rect(220, TOP, 50, KM, { tone: 'blue', fill: 0.12 }),
		bGround: segment(195, m, 295, m, { width: 3 }),
		bMuon: counter(245, m - 12, { r: 8, tone: 'accent' }),
		bDim: text(245, m + 24, '1.0 km', { size: 15, tone: 'result' }),
		bClock: text(245, m + 50, 'clock: 3.35 μs', { size: 14 })
	};
}

const MUON_DONE = { speed: '0.995c', gamma: '10.0', length: '1.0 km', clock: '3.35 μs' };

const lesson: LessonInput = {
	id: 'length-contraction',
	title: 'Moving rulers shrink',
	summary:
		'A muon is born 10 km up and lives only 2.2 microseconds by its own clock. To the muon, its clock is perfectly normal. So how does it reach the ground?',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['time-dilation'],
	metrics: [
		{ key: 'speed', label: 'Speed' },
		{ key: 'gamma', label: '$\\gamma$' },
		{ key: 'length', label: 'Length' },
		{ key: 'clock', label: 'Muon’s clock' }
	],
	goals: [
		{ text: 'Predict how far away the ground is, measured by the muon', step: 2 },
		{ text: 'Use $L = L_0 / \\gamma$ to find the length of a moving object', step: 3 },
		{
			text: 'Show why length contraction must happen, from time dilation and an agreed speed',
			step: 4
		},
		{
			text: 'Say that only lengths along the motion shrink, and why we never notice it',
			step: 7
		}
	],
	steps: [
		{
			short: 'A muon’s long trip',
			chapter: 'problem',
			title: 'How does the muon reach the ground?',
			body: [
				'High in the sky, cosmic rays smash into air and make <b>muons</b>: tiny particles, like heavy electrons. A muon lives about 2.2 μs (millionths of a second) on average, then breaks up.',
				'Even at $0.995c$ (99.5% of the speed of light), 2.2 μs carries it only 660 m. Yet plenty of muons reach the ground, 10 km down. <b>How?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'From the ground, the answer is time dilation: the muon’s clock runs slow by $\\gamma = 1/\\sqrt{1 - v^2/c^2}$, which is 10 here. But how does the story look to the muon itself?'
			},
			changes: [
				'+ a 10 km column of air',
				'+ a muon at the top, falling at 0.995c',
				'+ the muon’s facts'
			],
			metrics: { speed: '0.995c', gamma: '10.0', length: '10 km', clock: '?' },
			scene: {
				entities: {
					...column(10, '10 km', false),
					...speedArrow(false),
					facts: panel(
						330,
						60,
						445,
						[
							'made 10 km up by a cosmic ray',
							'speed: $0.995c$',
							'lives about 2.2 μs (its own clock)',
							'in 2.2 μs it covers only 660 m'
						],
						{ title: 'The muon', size: 17, highlight: 3 }
					),
					q: text(552, 320, 'how does it get down?', { size: 30, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The muon’s view',
			chapter: 'predict',
			title: 'How far away is the ground, for the muon?',
			body: [
				'Ride along with the muon. To it, it is standing still and the Earth rushes up at $0.995c$. Its own clock ticks <b>normally</b>, and it lasts long enough to meet the ground. How deep is the air, measured by the muon?'
			],
			revealBody: [
				'The muon measures the air as only <b>1.0 km deep</b>, a tenth of 10 km. At $0.995c$ the ground covers 1.0 km in 3.35 μs on the muon’s clock, well within its lifetime.',
				'Both frames agree on the speed, $0.995c$, and on what happens. They disagree on the <b>distance</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'It is tempting to say “the muon’s clock is slow”. But in the muon’s own frame the muon is at rest, and a clock at rest ticks normally. Something else must give: the length.'
			},
			changes: [
				'− the facts panel',
				'~ drawn in the muon’s frame: the ground rushes up',
				'~ (after you answer) the air shrinks to 1 km'
			],
			metrics: muonView(false).metrics,
			predict: {
				question: 'Measured by the muon, the air is…',
				choices: [
					{
						text: '10 km deep, but the muon’s clock runs slow',
						hint: 'In its own frame the muon is at rest. Is a clock at rest slow?'
					},
					{
						text: '10 km deep, and the Earth comes up faster than light',
						hint: 'Nothing goes faster than light, in any frame. Both frames agree the speed is $0.995c$.'
					},
					{ text: '1.0 km deep', correct: true },
					{
						text: '10 km deep, and most muons break up on the way',
						hint: 'Experiments count the muons at the top of a mountain and at sea level: far more survive than 10 km at 2.2 μs allows.'
					}
				]
			},
			scene: muonView(false).scene,
			live: ({ revealed }) => muonView(revealed === true)
		},
		{
			short: 'Shrink a spaceship',
			chapter: 'explore',
			title: 'How short does a moving ship get?',
			body: [
				'Drag the slider to send a spaceship past you. At rest it is 100 m long: its <b>proper length</b> $L_0$, measured in its own frame.',
				'Moving, it measures shorter: <b>$L = L_0 / \\gamma$</b>. At $0.6c$ it is 80 m; at $0.8c$, 60 m; at $0.995c$, only 10 m. Below about $0.3c$ the change is hard to see.'
			],
			callout: {
				kind: 'tip',
				text: '$\\gamma$ is never less than 1, so a moving length is never longer than its proper length. Proper length is the longest anyone measures.'
			},
			changes: ['− the muon’s column', '+ a 100 m spaceship and a speed slider', '+ a ruler'],
			metrics: shipScene(0.8).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Speed (× c)', min: 0, max: 0.995, value: 0.8, snaps: SNAPS }]
			},
			scene: shipScene(0.8).scene,
			live: (v) => shipScene(Number(v.v))
		},
		{
			short: 'Why it must shrink',
			chapter: 'derive',
			title: 'Why L = L₀/γ',
			body: [
				'Both frames agree on the speed $v$. From the ground the trip takes $L_0 / v$ = 33.5 μs, and the muon’s slow clock shows $\\gamma$ times less: 3.35 μs.',
				'The muon agrees its clock read 3.35 μs at the ground. In its frame the ground came up at $v$ for that time, so the distance was $v \\times \\frac{L_0}{v\\gamma}$. The $v$s cancel: <b>$L = L_0 / \\gamma$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Units check: $\\text{m/s} \\times \\text{s} = \\text{m}$, and $\\gamma$ has no unit, so $L_0/\\gamma$ is a length.'
			},
			changes: ['− spaceship and ruler', '+ the two columns side by side', '+ working: L = L₀/γ'],
			metrics: MUON_DONE,
			scene: {
				entities: {
					...twoColumns(),
					work: panel(
						330,
						60,
						445,
						[
							'ground: trip $= \\dfrac{L_0}{v} = 33.5$ μs',
							'muon’s clock: $\\dfrac{L_0}{v\\gamma} = 3.35$ μs',
							'muon: distance $= v \\times$ its time',
							'$L = v \\times \\dfrac{L_0}{v\\gamma} = \\dfrac{L_0}{\\gamma} = 1.0$ km'
						],
						{ size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Two stories',
			chapter: 'insight',
			title: 'Two stories, one answer',
			body: [
				'The ground says the muon’s <b>clock</b> is slow. The muon says the <b>distance</b> is short. Each story uses its own frame, and both give the same 3.35 μs on the muon’s clock.',
				'So they agree on every result you can check. About 1 in 5 muons made 10 km up reach the ground. Without relativity it would be about 1 in 4 million.'
			],
			callout: {
				kind: 'insight',
				text: 'Time dilation and length contraction are two halves of one idea. Whichever frame you pick, the facts come out the same.'
			},
			changes: ['~ panel: what each frame says', '+ the result without relativity'],
			metrics: MUON_DONE,
			scene: {
				entities: {
					...twoColumns(),
					work: panel(
						330,
						60,
						445,
						[
							'ground: the muon’s clock runs slow',
							'muon: the air is only 1 km deep',
							'both: 3.35 μs on the muon’s clock',
							'both: about 1 in 5 muons arrive'
						],
						{ title: 'What each frame says', size: 17, highlight: 3 }
					),
					note: text(552, 300, 'Without relativity: about 1 in 4 million.', {
						size: 16,
						tone: 'muted'
					})
				}
			}
		},
		{
			short: 'Only along the way',
			chapter: 'insight',
			title: 'What shrinks, and what doesn’t?',
			body: [
				'Only lengths <b>along the motion</b> shrink. The ship is still 10 m tall. Its height is across the motion, and that doesn’t change.',
				'Inside, the crew feel nothing. Their own ruler says their ship is 100 m. To them, you are the one moving, so <b>your</b> rulers are the short ones.'
			],
			callout: {
				kind: 'warn',
				text: 'Nothing squashes the ship. No force acts and no atom is pressed closer by a push. Length contraction is a difference in how two frames measure space, and it works both ways.'
			},
			changes: [
				'− the two columns',
				'+ the ship at 0.8c with its height marked',
				'+ panel: what shrinks'
			],
			metrics: { speed: '0.8c', gamma: '1.67', length: '60 m', clock: '—' },
			scene: {
				entities: {
					...ships(0.8),
					shipL: text(465, 210, '60 m', { size: 16, anchor: 'start', alpha: 0 }),
					hDim: segment(132, 180, 132, 230, { width: 2, arrow: 'both', tone: 'result' }),
					hDimL: text(122, 210, '10 m', { size: 15, anchor: 'end', tone: 'result' }),
					lDim: segment(SHIP_X, 255, SHIP_X + 300, 255, { width: 2, arrow: 'both' }),
					lDimL: text(SHIP_X + 150, 280, '60 m along the motion', { size: 15 }),
					what: panel(
						480,
						170,
						295,
						[
							'along: 100 m → 60 m',
							'across: 10 m stays 10 m',
							'the crew’s ruler: 100 m',
							'the crew see your rulers shrink'
						],
						{ title: 'What shrinks?', size: 15, highlight: 1 }
					)
				}
			}
		},
		{
			short: 'Too small to see',
			chapter: 'insight',
			title: 'Why you have never seen it',
			body: [
				'At everyday speeds $v^2/c^2$ is tiny, so the shrink is about $L_0 \\times \\frac{v^2}{2c^2}$. A plane at 250 m/s gets shorter by about $10^{-11}$ m: a tenth of the width of one atom.',
				'That is why Newton’s world, with one length for everyone, works perfectly in daily life. The difference shows only near the speed of light, as for <b>muons</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Even the space station, at 7.7 km/s, shrinks by only about 40 nm (billionths of a metre): less than the width of a typical virus.'
			},
			changes: ['− the ship', '+ the small-speed rule', '+ panel: everyday shrinks'],
			metrics: { speed: '250 m/s', gamma: '1.000 000 000 000 3', length: '37.6 m', clock: '—' },
			scene: {
				entities: {
					rule: text(170, 200, 'shrink ≈ $L_0 \\times \\dfrac{v^2}{2c^2}$', { size: 24 }),
					ruleN: text(170, 270, '$v^2/c^2$ is tiny at everyday speeds', {
						size: 15,
						tone: 'muted'
					}),
					shrinks: panel(
						330,
						90,
						445,
						[
							'train, 400 m at 160 km/h: $4 \\times 10^{-12}$ m',
							'plane, 38 m at 250 m/s: $1 \\times 10^{-11}$ m',
							'space station, 109 m at 7.7 km/s: $4 \\times 10^{-8}$ m',
							'one atom: about $10^{-10}$ m across'
						],
						{ title: 'How much shorter?', size: 15, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A moving length is shorter: <b>$L = L_0 / \\gamma$</b>, with $\\gamma = 1/\\sqrt{1 - v^2/c^2}$.</li><li>The <b>proper length</b> $L_0$ is measured in the object’s own frame. It is the longest.</li><li>Only lengths along the motion shrink; height and width stay the same.</li><li>It works both ways, and nothing is squashed: it is how each frame measures space.</li><li>To the muon, the air is 1 km deep, not 10 km. Time dilation and length contraction tell one story.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if moving clocks and rulers change, what about energy? Pushing a particle towards $c$ takes more and more energy, and $E = mc^2$ appears.'
			},
			changes: ['− the formula and panel', '+ the two ships, smaller', '+ recap card'],
			metrics: MUON_DONE,
			scene: {
				entities: {
					gShip: ship(60, 130, 250, 25, 0.3, 'ink'),
					gShipL: text(185, 110, 'at rest: 100 m', { size: 15, tone: 'muted' }),
					ship: ship(60, 220, 150, 25),
					shipL: text(225, 233, '0.8c: 60 m', { size: 15, anchor: 'start', tone: 'result' }),
					rules: panel(
						360,
						70,
						415,
						[
							'$L = L_0 / \\gamma$',
							'Proper length $L_0$: the longest',
							'Only along the motion',
							'Both ways; nothing is squashed',
							'Muon: 10 km of air → 1.0 km'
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
				'A spaceship is 100 m long at rest. How long is it measured from Earth as it flies past at $0.8c$?',
			answer: 60,
			tolerance: 0.1,
			unit: 'm',
			explain:
				'$\\gamma = 1/\\sqrt{1 - 0.64} = 1/0.6 = \\tfrac53$, so $L = L_0/\\gamma = 100 \\times 0.6 = 60$ m.'
		},
		{
			kind: 'choice',
			question:
				'A ship flies past Earth at 0.9c. Measured from Earth, its height (at right angles to the motion)…',
			choices: [
				{ text: 'shrinks' },
				{ text: 'grows' },
				{ text: 'stays the same', correct: true },
				{ text: 'shrinks to zero' }
			],
			explain: 'Only lengths along the motion shrink; height and width are unchanged.'
		},
		{
			kind: 'choice',
			question: 'The proper length of a rod is the length measured…',
			choices: [
				{ text: 'by the fastest watcher' },
				{ text: 'in the rod’s own frame, where it is the longest', correct: true },
				{ text: 'from Earth' },
				{ text: 'where it is the shortest' }
			],
			explain:
				'In the rod’s own frame it is at rest; any other frame measures $L_0/\\gamma$, which is shorter.'
		}
	]
};

export default lesson;
