import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: special relativity, simplified (time dilation).
 * No physics kit: the spaceship is a `polygon`, clocks are a `circle` with two
 * hand `segment`s, the light clock is two mirror `segment`s with the light's
 * path as an open `polygon`, ticks and muons are `counter`s, the atmosphere
 * is a `rect`. Ids stay fixed (ship*, mirror*, mu0…mu9) so things slide.
 *
 * Numbers (checked with python3), c = 3.00e8 m/s:
 * γ = 1/√(1 − v²/c²): 10% → 1.005, 50% → 1.155, 87% → 2.03, 99% → 7.09.
 * Airliner 250 m/s: v²/2c² = 3.5e-13. GPS at 3.87 km/s: v²/2c² = 8.3e-11,
 * × 86 400 s = 7.2 μs a day slow.
 * Muon: mean life at rest 2.2 μs; at 0.995c, γ = 10.0, so the mean distance
 * before decaying is 0.995 × 3e8 × 2.2e-6 = 657 m without time dilation and
 * 6.57 km with it. Surviving 15 km: e^(−15/0.657) = 1.2e-10 (about 1 in
 * 10 billion) vs e^(−15/6.57) = 0.10 (about 1 in 10). The 10 drawn muons
 * decay at the deciles of that exponential: −L ln(1 − (i + 0.5)/10).
 */

type Entities = Record<string, Entity>;

// ── Small pieces ────────────────────────────────────────────────────────────
function tag(id: string, x: number, y: number, w: number, words: string): Entities {
	return {
		[id]: rect(x, y, w, 52, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${id}K`]: text(x + w / 2, y + 15, 'COMMON IDEA', { size: 14, tone: 'error' }),
		[`${id}T`]: text(x + w / 2, y + 36, words, { size: 15, tone: 'error', bold: false })
	};
}

function clock(id: string, x: number, y: number, tone: Tone = 'ink', r = 18): Entities {
	return {
		[id]: circle(x, y, r, { tone }),
		[`${id}H`]: segment(x, y, x, y - r * 0.7, { width: 2.5, tone }),
		[`${id}M`]: segment(x, y, x + r * 0.55, y + r * 0.25, { width: 2, tone })
	};
}

/** A small spaceship with its clock, nose to the right, centred at (x, y). */
function ship(x: number, y: number): Entities {
	return {
		ship: polygon(
			[x - 90, y - 26, x + 50, y - 26, x + 95, y, x + 50, y + 26, x - 90, y + 26, x - 70, y],
			{ tone: 'blue', fill: 0.2, width: 2.5 }
		),
		...clock('sclk', x, y, 'accent', 16)
	};
}

/** You, standing, with your own clock above you. */
function you(x: number, y: number): Entities {
	return {
		youP: counter(x, y, { r: 34, style: 'person', tone: 'ink' }),
		...clock('yclk', x, y - 70, 'ink')
	};
}

/** A row of n tick dots starting at x. */
function ticks(id: string, n: number, x: number, y: number, tone: Tone, max = 10): Entities {
	const out: Entities = {};
	for (let i = 0; i < max; i++)
		out[`${id}${i}`] = counter(x + i * 30, y, { r: 9, tone, alpha: i < n ? 1 : 0 });
	return out;
}

// ── Step 3: the light clock ─────────────────────────────────────────────────
const TOP = 130;
const BOT = 330;
function mirrors(id: string, x: number, alpha = 1): Entities {
	return {
		[`${id}T`]: segment(x - 30, TOP, x + 30, TOP, { width: 5, tone: 'ink', alpha }),
		[`${id}B`]: segment(x - 30, BOT, x + 30, BOT, { width: 5, tone: 'ink', alpha })
	};
}

// ── Step 5: the stretch factor ──────────────────────────────────────────────
const G: Frame = { x: 80, y: 60, w: 380, h: 300, xmin: 0, xmax: 1, ymin: 0, ymax: 8 };
const gamma = (b: number) => 1 / Math.sqrt(1 - b * b);

function stretch(pct: number) {
	const b = pct / 100;
	const g = gamma(b);
	const mins = 60 / g;
	return {
		scene: {
			entities: {
				ax: axes(G, {
					xstep: 0.25,
					ystep: 1,
					xlabel: 'speed (fraction of light’s)',
					ylabel: 'stretch factor γ'
				}),
				curve: plot(G, sample(G, gamma, 120, 0, 0.992), { tone: 'blue', width: 2.5 }),
				now: point(G, b, g, { tone: 'error', guides: true }),
				rv: text(490, 100, `speed: ${pct}% of light’s`, { size: 17, anchor: 'start' }),
				rg: text(490, 150, `γ = ${g.toFixed(3)}`, {
					size: 22,
					anchor: 'start',
					tone: 'error',
					bold: true
				}),
				r1: text(490, 210, 'while 60 min pass for you,', {
					size: 16,
					anchor: 'start',
					tone: 'muted'
				}),
				r2: text(490, 240, 'the moving clock shows', {
					size: 16,
					anchor: 'start',
					tone: 'muted'
				}),
				r3: text(490, 280, `${mins.toFixed(1)} min`, {
					size: 22,
					anchor: 'start',
					tone: 'result',
					bold: true
				})
			}
		}
	};
}

// ── Step 6: muons ───────────────────────────────────────────────────────────
const SKY_TOP = 80;
const GROUND = 380;
const PER_KM = (GROUND - SKY_TOP) / 15;

function muons(mode: string) {
	const slowed = mode === 'with';
	const L = slowed ? 6.57 : 0.657; // km, mean distance before decaying
	const out: Entities = {
		air: rect(320, SKY_TOP, 400, GROUND - SKY_TOP, { tone: 'blue', fill: 0.08, width: 0 }),
		ground: rect(320, GROUND, 400, 30, { tone: 'given', fill: 0.4, width: 0 }),
		topL: text(310, SKY_TOP, '15 km up', { size: 15, anchor: 'end', tone: 'muted' }),
		groundL: text(310, GROUND + 12, 'ground', { size: 15, anchor: 'end', tone: 'muted' }),
		madeL: text(520, 50, 'muons made by cosmic rays, at 99.5% of light’s speed', {
			size: 15,
			tone: 'muted'
		})
	};
	let reached = 0;
	for (let i = 0; i < 10; i++) {
		const d = -L * Math.log(1 - (i + 0.5) / 10);
		const x = 345 + i * 39;
		const ok = d >= 15;
		if (ok) reached++;
		const y = ok ? GROUND - 12 : SKY_TOP + d * PER_KM;
		out[`tr${i}`] = segment(x, SKY_TOP, x, y, { width: 2, dashed: true, tone: 'muted' });
		out[`mu${i}`] = counter(x, y, { r: 9, tone: ok ? 'result' : 'error', crossed: !ok });
	}
	out.l1 = text(40, 150, 'life at rest: 2.2 μs', { size: 16, anchor: 'start' });
	out.l2 = text(40, 185, slowed ? 'slowed 10 times: ' : 'not slowed: ', {
		size: 16,
		anchor: 'start'
	});
	out.l3 = text(40, 215, slowed ? 'goes about 6.6 km' : 'goes about 660 m', {
		size: 16,
		anchor: 'start'
	});
	out.l4 = text(40, 270, slowed ? 'about 1 in 10' : 'about 1 in 10 billion', {
		size: 18,
		anchor: 'start',
		tone: slowed ? 'result' : 'error',
		bold: true
	});
	out.l5 = text(40, 298, 'reach the ground', { size: 16, anchor: 'start' });
	out.count = text(520, 421, `reaching the ground here: ${reached} of 10`, {
		size: 15,
		tone: slowed ? 'result' : 'error'
	});
	return { scene: { entities: out } };
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['speed-of-light', 'time-dilation'],
	lesson: {
		id: 'special-relativity',
		title: 'Special relativity: moving clocks really run slow',
		summary:
			'“Time slows down near light speed” sounds like a trick of the eye, or something that never touches real life. It is neither: it keeps particles alive and your phone’s map accurate.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [],
		goals: [
			{ text: 'Say what special relativity says about moving clocks, in one sentence', step: 2 },
			{ text: 'See why light’s fixed speed forces a moving clock to tick slower', step: 3 },
			{ text: 'Use the stretch factor γ at different speeds', step: 5 },
			{ text: 'Explain why muons reach the ground and why it isn’t an illusion', step: 7 }
		],
		steps: [
			{
				short: 'Only an illusion?',
				chapter: 'problem',
				title: 'What most people think',
				body: [
					'You have probably heard that <b>“time slows down near the speed of light”</b>. Most people file it away as one of two things.',
					'Either it’s a trick of perception: the clock only <i>looks</i> slow because its light takes time to reach you. Or it’s real but only matters for science-fiction spaceships, so it never touches everyday life.'
				],
				changes: ['+ you and your clock', '+ a spaceship flying past with its clock'],
				scene: {
					entities: {
						...tag('tagL', 40, 40, 340, 'moving clocks only look slow'),
						...tag('tagR', 400, 40, 360, 'it never matters in real life'),
						...you(150, 300),
						youL: text(150, 360, 'you', { size: 16 }),
						...ship(540, 230),
						go: segment(470, 170, 640, 170, { width: 3, arrow: 'end', tone: 'blue' }),
						goL: text(555, 145, 'flying past, very fast', { size: 15, tone: 'blue' })
					}
				}
			},
			{
				short: 'Clocks really slow',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>Light’s speed is the same for every observer, and because of that, a clock moving past you really does tick slower than yours, as you measure it.</b>',
					'At 87% of light’s speed, the moving clock ticks about half as fast. This isn’t about the clock’s gears: every process on the ship, hearts and atoms included, runs slow by the same factor.'
				],
				changes: ['− the tags', '+ ticks counted on each clock'],
				scene: {
					entities: {
						...you(110, 300),
						youL: text(110, 360, 'you', { size: 16 }),
						...ship(540, 140),
						go: segment(470, 80, 640, 80, { width: 3, arrow: 'end', tone: 'blue' }),
						goL: text(555, 55, '87% of light’s speed', { size: 15, tone: 'blue' }),
						tY: text(250, 260, 'your clock: 10 ticks', { size: 16, anchor: 'start' }),
						...ticks('ty', 10, 260, 290, 'ink'),
						tS: text(250, 340, 'ship’s clock, as you measure it: 5 ticks', {
							size: 16,
							anchor: 'start',
							tone: 'accent'
						}),
						...ticks('ts', 5, 260, 370, 'accent')
					}
				}
			},
			{
				short: 'The light clock',
				chapter: 'explore',
				title: 'Why: the light clock',
				body: [
					'Picture a clock made of light bouncing between two mirrors: one trip up and down is one tick. At rest, the light goes straight up and down.',
					'Now the clock flies past you. You see the light take a <b>longer, slanted path</b>. Light’s speed is the same for you, so a longer path takes longer: each tick lasts longer by your watch.'
				],
				changes: ['− you and the ship', '+ a light clock at rest', '+ the same clock moving'],
				scene: {
					entities: {
						...mirrors('mA', 120),
						pathA: polygon([110, BOT - 4, 110, TOP + 4, 130, TOP + 4, 130, BOT - 4], {
							open: true,
							tone: 'accent',
							width: 3
						}),
						restL: text(120, 370, 'at rest: straight', { size: 16 }),
						...mirrors('m0', 330, 0.35),
						...mirrors('m1', 500, 0.35),
						...mirrors('m2', 670),
						pathB: polygon([330, BOT - 4, 500, TOP + 4, 670, BOT - 4], {
							open: true,
							tone: 'accent',
							width: 3
						}),
						goB: segment(400, 75, 600, 75, { width: 3, arrow: 'end', tone: 'blue' }),
						movL: text(500, 370, 'moving past you: slanted, so longer', { size: 16 }),
						sameL: text(500, 405, 'same light speed, longer path: slower tick', {
							size: 16,
							tone: 'result',
							bold: true
						})
					}
				}
			},
			{
				short: 'How much slower',
				chapter: 'derive',
				title: 'How much slower: Pythagoras',
				body: [
					'Take half a tick. In the clock’s own frame the light goes straight up, a distance $ct_0$. You see the mirror move $vt$ sideways while the light goes $ct$ along the slant.',
					'Pythagoras gives <b>$t = \\gamma t_0$</b>, with $\\gamma = 1/\\sqrt{1 - v^2/c^2}$. Since $v$ is less than $c$, $\\gamma$ is bigger than 1: the tick you measure is longer.'
				],
				changes: ['− the two clocks', '+ the slanted path as a right triangle', '+ the working'],
				scene: {
					entities: {
						tri: polygon([90, 340, 330, 340, 330, 110], {
							tone: 'accent',
							fill: 0.12,
							width: 3,
							sideLabels: ['$vt$', '$ct_0$', '$ct$']
						}),
						work: panel(
							410,
							70,
							365,
							[
								'$(ct)^2 = (ct_0)^2 + (vt)^2$',
								'$t^2 (c^2 - v^2) = c^2 t_0^2$',
								'$t = \\dfrac{t_0}{\\sqrt{1 - v^2/c^2}} = \\gamma\\, t_0$',
								'$\\gamma$ (gamma): the stretch factor'
							],
							{ title: 'Half a tick', size: 17, lineH: 44, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Try a speed',
				chapter: 'explore',
				title: 'Tiny at everyday speeds, huge near light’s',
				body: [
					'Drag the slider. Up to about 10% of light’s speed, $\\gamma$ hardly moves from 1. Near light’s speed it shoots up: at 99%, a moving clock ticks about 7 times slower.',
					'At everyday speeds the effect is never zero, only tiny. For an airliner at 250 m/s, $\\gamma$ is bigger than 1 by about $3.5 \\times 10^{-13}$: far too small to feel, but atomic clocks can measure it.'
				],
				changes: ['− the triangle', '+ graph of γ against speed', '+ speed slider'],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'v', label: 'Speed (% of light’s)', min: 0, max: 99, step: 1, value: 87 }
					]
				},
				scene: stretch(87).scene,
				live: (vars) => {
					const v = Math.round(Math.min(99, Math.max(0, Number(vars.v) || 0)));
					return stretch(v);
				}
			},
			{
				short: 'Muons and GPS',
				chapter: 'explore',
				title: 'Where you meet it: muons and GPS',
				body: [
					'Cosmic rays hitting the upper air make <b>muons</b>, particles that live only 2.2 μs on average when at rest. Even at nearly light’s speed, that is only about 660 m of travel. Switch time dilation on and off: in this simplified picture, from 15 km up, how many reach the ground?',
					'Muons do pour onto the ground every second, as detectors confirm. A GPS satellite moving at 3.87 km/s has its clock slowed by about <b>7 μs a day</b>, a correction GPS has to include.'
				],
				changes: ['− the graph', '+ the atmosphere and ten muons', '+ time dilation on/off'],
				interact: {
					kind: 'toggle',
					key: 'td',
					label: 'Time dilation',
					value: 'with',
					options: [
						{ value: 'without', label: 'Off' },
						{ value: 'with', label: 'On (γ ≈ 10)' }
					]
				},
				scene: muons('with').scene,
				live: (vars) => muons(String(vars.td))
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'It isn’t an illusion. Physicists allow for the time light takes to reach them, and the slowing is still there. Muons in particle accelerators, circling near light’s speed, live many times longer than at rest, just as $\\gamma$ predicts.',
					'And it’s mutual: the ship’s crew measures <i>your</i> clock running slow. Both are right, because they disagree about which distant events happen “at the same time”.'
				],
				callout: {
					kind: 'warn',
					text: 'Not a trick of the eye, and not only for spaceships: it is real, it applies at every speed (just tiny at everyday ones), and every process slows, not only clocks. If a traveller turns round and comes home, she really has aged less than you.'
				},
				changes: ['− the muons', '+ the common idea, crossed out', '+ what experiments show'],
				scene: {
					entities: {
						...tag('tagL', 40, 60, 340, 'moving clocks only look slow'),
						x1: segment(60, 55, 360, 117, { width: 4, tone: 'error' }),
						x2: segment(60, 117, 360, 55, { width: 4, tone: 'error' }),
						...ship(210, 230),
						shipL: text(210, 290, 'every process on board slows', { size: 15, tone: 'muted' }),
						facts: panel(
							420,
							80,
							355,
							[
								'light-delay removed: still slow',
								'fast muons live longer',
								'GPS: 7 μs a day from speed',
								'mutual: each sees the other slow'
							],
							{ title: 'What experiments show', size: 16, lineH: 40, highlight: 0 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Light’s speed is the same for every observer.</li><li>So a clock moving past you really ticks slower, as you measure it, by $\\gamma = 1/\\sqrt{1 - v^2/c^2}$.</li><li>Tiny at everyday speeds, huge near light’s: muons from the upper air reach the ground, and GPS corrects about 7 μs a day.</li><li>It isn’t an illusion, and it’s mutual between two observers moving past each other.</li></ul>'
				],
				changes: ['− the experiments', '+ the moving light clock', '+ the rules'],
				scene: {
					entities: {
						...mirrors('m0', 60, 0.35),
						...mirrors('m1', 175, 0.35),
						...mirrors('m2', 290),
						pathB: polygon([60, BOT - 4, 175, TOP + 4, 290, BOT - 4], {
							open: true,
							tone: 'accent',
							width: 3
						}),
						rules: panel(
							380,
							90,
							395,
							[
								'light’s speed: same for all',
								'moving clocks tick slower by $\\gamma$',
								'tiny at everyday speeds',
								'real: muons, GPS, accelerators',
								'mutual, and not an illusion'
							],
							{ title: 'Special relativity', size: 16, lineH: 40, highlight: 1 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A ship passes you at 87% of light’s speed. After you correct for the time its light takes to reach you, its clock ticks…',
				choices: [
					{ text: 'at the same rate as yours: the slowing was only the light delay' },
					{ text: 'about half as fast as yours', correct: true },
					{ text: 'about twice as fast as yours' }
				],
				explain:
					'At 87% of light’s speed γ is about 2, and the slowing remains after the light delay is removed: it is real, not a trick of the eye.'
			},
			{
				kind: 'choice',
				question: 'Why do so many muons made high in the atmosphere reach the ground?',
				choices: [
					{ text: 'They travel faster than light' },
					{ text: 'The air slows them down so they last longer' },
					{ text: 'Air pressure stops them from decaying' },
					{ text: 'Moving so fast, they age slower, as we measure them', correct: true }
				],
				explain:
					'Their 2.2 μs life is stretched by γ (about 10 at 99.5% of light’s speed), so they cover kilometres instead of a few hundred metres.'
			},
			{
				kind: 'choice',
				question: 'What does special relativity say about clocks at everyday speeds?',
				choices: [
					{
						text: 'They slow too, by a tiny amount that atomic clocks can measure',
						correct: true
					},
					{ text: 'Nothing happens below half the speed of light' },
					{ text: 'They speed up slightly' }
				],
				explain:
					'γ is above 1 at any speed; for a GPS satellite at 3.87 km/s it slows the clock by about 7 μs a day.'
			}
		]
	}
};

export default study;
