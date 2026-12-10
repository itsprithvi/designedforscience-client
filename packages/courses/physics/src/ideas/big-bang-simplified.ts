import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the Big Bang, simplified. The id `big-bang` is a lesson, so this
 * one is `big-bang-simplified`.
 * No physics kit: galaxies are `counter`s (g0…g11, the same ids in every
 * step so they slide as space stretches), space is a square grid of
 * `segment`s that scales with them, the explosion is a star `polygon`,
 * light waves are `plot`s of a sine, the microwave background is a `circle`
 * with arrow `segment`s coming in to you.
 *
 * Numbers: H₀ is about 70 km/s per megaparsec (measurements give 67 to 73);
 * 1 Mpc is about 3.26 million light-years. The cosmic microwave background
 * was released about 380 000 years after the start, at about 3000 K, and is
 * now 2.725 K: stretched about 3000 ÷ 2.725 = 1100 times. It is the same in
 * every direction to about 1 part in 100 000. Age about 13.8 billion years.
 * Step 4: galaxies at 1, 2 and 3 units; stretched by a they sit at a, 2a,
 * 3a, so they have moved (a − 1), 2(a − 1), 3(a − 1): speed ∝ distance.
 */

type Entities = Record<string, Entity>;

const CX = 400;
const CY = 225;

// ── Small pieces ────────────────────────────────────────────────────────────
function tag(id: string, x: number, y: number, w: number, words: string): Entities {
	return {
		[id]: rect(x, y, w, 52, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${id}K`]: text(x + w / 2, y + 15, 'COMMON IDEA', { size: 14, tone: 'error' }),
		[`${id}T`]: text(x + w / 2, y + 36, words, { size: 15, tone: 'error', bold: false })
	};
}

/** Galaxy positions relative to the middle, before stretching. */
const BASE: [number, number][] = [
	[-120, -60],
	[-35, -66],
	[45, -55],
	[120, -60],
	[-112, 2],
	[-44, 16],
	[40, -14],
	[118, -4],
	[-120, 60],
	[-46, 56],
	[42, 62],
	[115, 58]
];
const TONES: Tone[] = ['blue', 'accent', 'teal'];

function galaxy(i: number, x: number, y: number, o: { home?: boolean; alpha?: number } = {}) {
	return counter(x, y, {
		r: o.home ? 13 : 9,
		tone: o.home ? 'result' : TONES[i % 3],
		alpha: o.alpha ?? 1
	});
}

/** All galaxies stretched by a about the point (cx, cy) of the BASE pattern. */
function galaxies(a: number, home = -1): Entities {
	const out: Entities = {};
	BASE.forEach(([x, y], i) => {
		out[`g${i}`] = galaxy(i, CX + a * x, CY + a * y, { home: i === home });
	});
	return out;
}

/** Space as a square grid that stretches with a. */
function space(a: number, alpha = 1): Entities {
	const out: Entities = {};
	const step = 40 * a;
	const n = 3;
	const hw = Math.min(360, (n + 0.5) * step);
	const hh = Math.min(190, 2.25 * step);
	for (let k = -n; k <= n; k++) {
		const x = CX + k * step;
		out[`sv${k + n}`] = segment(x, CY - hh, x, CY + hh, {
			width: 1,
			tone: 'muted',
			alpha: Math.abs(k * step) <= 360 ? alpha * 0.6 : 0
		});
	}
	for (let k = -2; k <= 2; k++) {
		const y = CY + k * step;
		out[`sh${k + 2}`] = segment(CX - hw, y, CX + hw, y, {
			width: 1,
			tone: 'muted',
			alpha: Math.abs(k * step) <= 190 ? alpha * 0.6 : 0
		});
	}
	return out;
}

// ── Step 1: the explosion myth ──────────────────────────────────────────────
function blast(): Entities {
	const by = CY + 20;
	const out: Entities = {
		boom: polygon(
			Array.from({ length: 16 }, (_, i) => {
				const r = i % 2 ? 24 : 50;
				const a = (i * Math.PI) / 8;
				return [CX + r * Math.cos(a), by + r * Math.sin(a)];
			}).flat(),
			{ tone: 'accent', fill: 0.5, width: 2 }
		),
		boomL: text(CX, by, 'centre', { size: 14, tone: 'error' })
	};
	BASE.forEach(([x, y], i) => {
		const gx = CX + 2.4 * x;
		const gy = Math.max(105, by + 2.4 * y);
		const d = Math.hypot(gx - CX, gy - by) || 1;
		const ux = (gx - CX) / d;
		const uy = (gy - by) / d;
		out[`g${i}`] = galaxy(i, gx, gy);
		out[`fly${i}`] = segment(CX + 58 * ux, by + 58 * uy, gx - 20 * ux, gy - 20 * uy, {
			width: 2,
			tone: 'muted',
			arrow: 'end'
		});
	});
	return out;
}

// ── Step 3: pick your home galaxy ───────────────────────────────────────────
const HOMES: Record<string, number> = { a: 5, b: 3, c: 10 };
const LATER = 1.5;

function fromHome(key: string) {
	const h = HOMES[key] ?? 5;
	const [hx, hy] = BASE[h]!;
	const out: Entities = {};
	BASE.forEach(([x, y], i) => {
		const bx = CX + (x - hx);
		const by = CY + (y - hy);
		const lx = CX + LATER * (x - hx);
		const ly = CY + LATER * (y - hy);
		out[`g${i}`] = galaxy(i, lx, ly, { home: i === h });
		out[`ghost${i}`] = counter(bx, by, { r: 7, tone: 'muted', alpha: i === h ? 0 : 0.45 });
		const len = Math.hypot(lx - bx, ly - by);
		out[`mv${i}`] = segment(bx, by, lx, ly, {
			width: 2,
			tone: 'error',
			arrow: 'end',
			alpha: i === h || len < 1 ? 0 : 1
		});
	});
	out.homeL = text(CX, CY - 28, 'you are here', { size: 15, tone: 'result', bold: true });
	out.key = text(CX, 425, 'grey: earlier · coloured: later · arrows: how far each moved', {
		size: 15,
		tone: 'muted'
	});
	return { scene: { entities: out } };
}

// ── Step 4: stretch it ──────────────────────────────────────────────────────
const UNIT = 105;
const X0 = 90;
const LY = 190;

function stretch(a: number) {
	const out: Entities = {
		line: segment(X0 - 20, LY, 770, LY, { width: 1.5, tone: 'muted' }),
		home: counter(X0, LY, { r: 13, tone: 'result' }),
		homeL: text(X0, LY + 34, 'you', { size: 15, tone: 'result' })
	};
	const rows: string[] = [];
	[1, 2, 3].forEach((k) => {
		const x = X0 + k * UNIT * a;
		out[`ghost${k}`] = counter(X0 + k * UNIT, LY, { r: 7, tone: 'muted', alpha: 0.45 });
		out[`gal${k}`] = counter(x, LY, { r: 10, tone: TONES[k % 3] });
		out[`galL${k}`] = text(x, LY - 30, String.fromCharCode(64 + k), { size: 16, bold: true });
		out[`mv${k}`] = segment(X0 + k * UNIT, LY + 22, x, LY + 22, {
			width: 2.5,
			tone: 'error',
			arrow: 'end',
			alpha: a > 1.02 ? 1 : 0
		});
		const moved = k * (a - 1);
		rows.push(
			`${String.fromCharCode(64 + k)}: ${k} → ${(k * a).toFixed(1)}, moved ${moved.toFixed(1)}`
		);
	});
	out.work = panel(150, 270, 500, rows, {
		title: `Every distance × ${a.toFixed(1)}`,
		size: 16,
		lineH: 34,
		highlight: 2
	});
	return { scene: { entities: out } };
}

// ── Step 5: stretched light ─────────────────────────────────────────────────
const W1: Frame = { x: 60, y: 90, w: 420, h: 80, xmin: 0, xmax: 6, ymin: -1.2, ymax: 1.2 };
const W2: Frame = { x: 60, y: 250, w: 420, h: 80, xmin: 0, xmax: 6, ymin: -1.2, ymax: 1.2 };

// ── Step 6: the microwave background ────────────────────────────────────────
function glow(): Entities {
	const out: Entities = {
		sky: circle(230, 225, 175, { tone: 'accent', dashed: true }),
		you: counter(230, 225, { r: 12, tone: 'result' }),
		youL: text(230, 258, 'you', { size: 15, tone: 'result' })
	};
	for (let i = 0; i < 8; i++) {
		const a = (i * Math.PI) / 4;
		out[`in${i}`] = segment(
			230 + 165 * Math.cos(a),
			225 + 165 * Math.sin(a),
			230 + 40 * Math.cos(a),
			225 + 40 * Math.sin(a),
			{ width: 2.5, tone: 'accent', arrow: 'end' }
		);
	}
	return out;
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['expanding-universe', 'big-bang'],
	lesson: {
		id: 'big-bang-simplified',
		title: 'The Big Bang wasn’t an explosion in space',
		summary:
			'Picture the Big Bang and you probably see a bomb going off in the dark. The real idea has no centre and no blast: space itself has been stretching, everywhere at once.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [],
		goals: [
			{ text: 'Say what the Big Bang theory says, in one sentence', step: 2 },
			{ text: 'See why every galaxy sees the others moving away, so there is no centre', step: 3 },
			{ text: 'Explain why farther galaxies move away faster (Hubble’s law)', step: 4 },
			{ text: 'Describe the cosmic microwave background and what it tells us', step: 6 }
		],
		steps: [
			{
				short: 'A big explosion?',
				chapter: 'problem',
				title: 'What most people think',
				body: [
					'Ask people to picture the Big Bang and most describe <b>a giant explosion</b>: everything packed at one point in empty space, then blasted outward, with galaxies still flying away from where it happened.',
					'It is a vivid picture, and the name helps it along. But almost every part of it is wrong.'
				],
				changes: ['+ an explosion at one point', '+ galaxies flung outward'],
				scene: {
					entities: {
						...tag('tag', 160, 30, 480, 'an explosion at one point, into empty space'),
						...blast()
					}
				}
			},
			{
				short: 'Space stretches',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>The universe was once far hotter and denser, and space itself has been stretching ever since, everywhere at once, carrying galaxies apart.</b>',
					'Think of the galaxies as dots on a grid that keeps growing. Nothing flies out from a centre; every distance gets bigger. Grey dots show where the galaxies sat earlier.'
				],
				changes: ['− the explosion', '+ space as a growing grid', '~ galaxies spread with it'],
				scene: {
					entities: {
						...space(2),
						...Object.fromEntries(
							BASE.map(([x, y], i) => [
								`ghost${i}`,
								counter(CX + x * 1.25, CY + y * 1.25, { r: 7, tone: 'muted', alpha: 0.45 })
							])
						),
						...galaxies(2.4),
						cap: text(CX, 425, 'same pattern, every distance bigger: no centre, no blast', {
							size: 15,
							tone: 'muted'
						})
					}
				}
			},
			{
				short: 'No centre',
				chapter: 'explore',
				title: 'Every galaxy sees the same thing',
				body: [
					'Pick a galaxy to live in. From there, watch where the others go as space stretches by half again: <b>every other galaxy moves away, and the farther ones move farther</b>.',
					'Switch to another galaxy: you see exactly the same pattern. No galaxy is special, so there is no centre to point to.'
				],
				changes: ['− the grid', '+ one galaxy marked as home', '+ arrows: how far each moved'],
				interact: {
					kind: 'toggle',
					key: 'home',
					label: 'You live in',
					value: 'a',
					options: [
						{ value: 'a', label: 'Middle galaxy' },
						{ value: 'b', label: 'Corner galaxy' },
						{ value: 'c', label: 'Bottom galaxy' }
					]
				},
				scene: fromHome('a').scene,
				live: (vars) => fromHome(String(vars.home))
			},
			{
				short: 'Farther is faster',
				chapter: 'derive',
				title: 'Why farther galaxies recede faster',
				body: [
					'Line up galaxies A, B and C at 1, 2 and 3 units from you. Drag the slider to stretch space. Every distance is multiplied by the same number, so <b>C moves three times as far as A in the same time</b>: it recedes three times as fast.',
					'That is Hubble’s law: speed = $H_0 \\times$ distance. Measured, $H_0$ is about 70 km/s for every megaparsec (about 3.26 million light-years) of distance.'
				],
				changes: ['− the galaxy field', '+ three galaxies in a line', '+ stretch slider'],
				interact: {
					kind: 'slider',
					controls: [{ key: 'a', label: 'Stretch', min: 1, max: 2, step: 0.1, value: 1.5 }]
				},
				scene: stretch(1.5).scene,
				live: (vars) => {
					const a = Math.min(2, Math.max(1, Number(vars.a) || 1));
					return stretch(Math.round(a * 10) / 10);
				}
			},
			{
				short: 'Stretched light',
				chapter: 'explore',
				title: 'Light gets stretched too',
				body: [
					'Light crossing the universe is stretched along with space: its waves get longer, shifting toward the red end of the spectrum. This is <b>redshift</b>.',
					'Light from farther galaxies has travelled longer while space grew, so it is more redshifted. In the 1920s Lemaître and then Hubble found redshift growing roughly in proportion to distance: the first evidence for expansion.'
				],
				changes: [
					'− the line of galaxies',
					'+ a light wave as sent',
					'+ the same wave as received'
				],
				scene: {
					entities: {
						w1L: text(60, 70, 'as sent by a distant galaxy', { size: 16, anchor: 'start' }),
						w1: plot(
							W1,
							sample(W1, (x) => Math.sin(2 * Math.PI * x), 160),
							{
								tone: 'blue',
								width: 2.5
							}
						),
						w2L: text(60, 230, 'as it reaches us: stretched, redder', {
							size: 16,
							anchor: 'start',
							tone: 'error'
						}),
						w2: plot(
							W2,
							sample(W2, (x) => Math.sin((2 * Math.PI * x) / 1.5), 160),
							{
								tone: 'error',
								width: 2.5
							}
						),
						sp: segment(495, 130, 495, 290, { width: 2.5, arrow: 'end', tone: 'muted' }),
						spL: text(510, 210, 'space grew 1.5 times', { size: 16, anchor: 'start' }),
						spL2: text(510, 238, 'so the wave is 1.5 times longer', {
							size: 15,
							anchor: 'start',
							tone: 'muted'
						}),
						note: text(400, 390, 'more distant: longer trip, more stretch, redder', {
							size: 17,
							tone: 'result',
							bold: true
						})
					}
				}
			},
			{
				short: 'The afterglow',
				chapter: 'explore',
				title: 'Where you meet it: the afterglow',
				body: [
					'About 380 000 years after the start, the universe had cooled to about 3000 K and became transparent. The light set free then still fills all of space. Stretched about 1100 times since, it now arrives as <b>microwaves at about 2.7 K</b>, the cosmic microwave background.',
					'It comes from every direction, the same to about 1 part in 100 000 once our own motion is allowed for: just what a hot, dense, evenly spread early universe predicts, and not what a blast from one point would give.'
				],
				changes: ['− the waves', '+ you, with light arriving from all around', '+ the facts'],
				scene: {
					entities: {
						...glow(),
						facts: panel(
							445,
							80,
							330,
							[
								'set free at about 3000 K',
								'stretched about 1100 times',
								'now 2.7 K: microwaves',
								'same from every direction',
								'found in 1965 by radio antenna'
							],
							{ title: 'Cosmic microwave background', size: 16, lineH: 40, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'There was no explosion at a point and no empty space for matter to fly into: <b>the expansion happens everywhere</b>, and there is no centre. Distant galaxies aren’t mainly rushing through space; the space between us is growing.',
					'And not everything stretches. Galaxies, the Solar System, you and your atoms are held together by gravity and other forces, so they keep their size.'
				],
				callout: {
					kind: 'warn',
					text: 'The Big Bang theory describes how the universe grew from a hot, dense state to today. It doesn’t say everything came from one point in space, and it doesn’t tell us what, if anything, came “before”: our physics breaks down there.'
				},
				changes: [
					'− the afterglow',
					'+ the explosion idea, crossed out',
					'+ two galaxies whose gap grows'
				],
				scene: {
					entities: {
						...tag('tag', 160, 40, 480, 'an explosion at one point, into empty space'),
						x1: segment(180, 35, 620, 97, { width: 4, tone: 'error' }),
						x2: segment(180, 97, 620, 35, { width: 4, tone: 'error' }),
						...space(1.2, 0.7),
						g5: galaxy(5, 190, 240),
						g6: galaxy(6, 610, 240),
						gap: segment(215, 240, 585, 240, { width: 2.5, arrow: 'both', tone: 'error' }),
						gapL: text(400, 215, 'this gap grows', { size: 16, tone: 'error' }),
						ownL: text(190, 290, 'galaxy keeps its size', { size: 15, tone: 'result' }),
						ownR: text(610, 290, 'galaxy keeps its size', { size: 15, tone: 'result' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The universe was once hotter and denser, and space has been stretching everywhere since: no explosion, no centre.</li><li>Every galaxy sees the others receding, farther ones faster: speed ≈ 70 km/s per megaparsec of distance.</li><li>Stretching space redshifts light, and has cooled the early glow to 2.7 K microwaves.</li><li>Things held together, from galaxies to atoms, don’t expand.</li></ul>'
				],
				changes: ['− the gap', '+ the galaxies again', '+ the rules'],
				scene: {
					entities: {
						...Object.fromEntries(
							BASE.map(([x, y], i) => [`g${i}`, galaxy(i, 200 + 1.2 * x, CY + 1.4 * y)])
						),
						rules: panel(
							400,
							80,
							375,
							[
								'space stretches everywhere',
								'no centre, no blast',
								'farther galaxies: faster',
								'stretched light: redshift',
								'afterglow: 2.7 K microwaves'
							],
							{ title: 'The Big Bang', size: 16, lineH: 40, highlight: 0 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Which way should a telescope point to see where the Big Bang happened?',
				choices: [
					{ text: 'Toward the centre of the Milky Way' },
					{ text: 'Away from the Sun' },
					{
						text: 'Nowhere special: it happened everywhere, and its glow comes from all directions',
						correct: true
					}
				],
				explain:
					'The expansion has no centre; the cosmic microwave background arrives almost equally from every direction.'
			},
			{
				kind: 'choice',
				question:
					'Galaxy P is 100 megaparsecs away and galaxy Q is 200 megaparsecs away. Compared with P, Q moves away from us…',
				choices: [
					{ text: 'about twice as fast', correct: true },
					{ text: 'at the same speed' },
					{ text: 'half as fast' },
					{ text: 'four times as fast' }
				],
				explain:
					'Hubble’s law: speed is proportional to distance, about 7000 km/s for P and 14 000 km/s for Q.'
			},
			{
				kind: 'choice',
				question: 'Space is expanding. Is the Solar System getting bigger because of it?',
				choices: [
					{ text: 'Yes, by the same fraction as the gaps between galaxies' },
					{ text: 'No: gravity holds it together, so it keeps its size', correct: true },
					{ text: 'It shrinks, because space pushes on it' }
				],
				explain:
					'Expansion only shows up between things not bound together; gravity keeps planets, stars and galaxies at their sizes.'
			}
		]
	}
};

export default study;
