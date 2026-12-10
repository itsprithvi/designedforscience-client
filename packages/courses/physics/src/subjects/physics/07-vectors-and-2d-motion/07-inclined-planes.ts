import type { Entity, Tone } from '@dfs/engine';
import { angle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/07-inclined-planes.md
 * No physics kit yet: the ramp is a polygon triangle whose corners are
 * computed from its angle, the truck bed a rect, the crate a tilted polygon
 * and every force a segment with an arrow head, drawn from the crate's centre
 * (friction from its up-slope face, the resultant from its down-slope face).
 * Ramp foot (50, 325), 420 units long; crate centre 215 units up it; arrows
 * 1.3 units per newton. Persistent ids: ramp, truck, crate, rampAng, fW, fR,
 * fF, cIn, cDown (the two parts of the weight), angC, net.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const G = 9.8;
const MASS = 10; // kg
const W = MASS * G; // 98 N
const GRIP = 0.5; // grip limit fraction (static)
const SLIDE = 0.3; // sliding friction fraction
const TH = 30; // degrees, the ramp
const rad = (d: number) => (d * Math.PI) / 180;
const down = (t: number) => W * Math.sin(rad(t));
const into = (t: number) => W * Math.cos(rad(t));
const f1 = (x: number) => x.toFixed(1);
const r1 = (x: number) => Number(x.toFixed(1));
const CRIT = (Math.atan(GRIP) * 180) / Math.PI; // 26.57°

const D30 = r1(down(TH)); // 49
const R30 = r1(into(TH)); // 84.9
const FR30 = r1(SLIDE * R30); // 25.5
const NET30 = r1(D30 - FR30); // 23.5
const A_SMOOTH = r1(D30 / MASS); // 4.9
const A_ROUGH = Number((NET30 / MASS).toFixed(2)); // 2.35

// ---- Layout ----
const FX = 50;
const FY = 325;
const LEN = 420;
const AT = 215; // crate centre, along the ramp
const CW = 86; // crate length along the ramp
const CH = 60; // crate height
const K = 1.3; // scene units per newton
const TRUCK_R = 470;

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, dashed = false) =>
	segment(x1, y1, x2, y2, { width: dashed ? 3 : 4, arrow: 'end', tone, dashed });

interface Opts {
	t: number;
	/** Show the weight. */
	w?: boolean;
	/** Normal reaction label: none, '$R$' or with its value. */
	r?: 'none' | 'short' | 'value';
	/** Friction up the slope, in newtons. */
	f?: number;
	/** The two parts of the weight: in words, or as W sin / W cos. */
	parts?: 'words' | 'symbols';
	/** Resultant down the slope, in newtons. */
	net?: number;
	status?: string;
}

function slope(o: Opts): Entities {
	const t = o.t;
	const c = Math.cos(rad(t));
	const s = Math.sin(rad(t));
	const u: [number, number] = [c, -s]; // up the slope
	const n: [number, number] = [-s, -c]; // out of the slope
	const tx = FX + LEN * c;
	const ty = FY - LEN * s;
	const bx = FX + AT * c; // middle of the crate's base
	const by = FY - AT * s;
	const P = (x: number, y: number, a: number, b: number): [number, number] => [
		x + a * u[0] + b * n[0],
		y + a * u[1] + b * n[1]
	];
	const [cx, cy] = P(bx, by, 0, CH / 2);
	const e: Entities = {
		ground: segment(30, FY, 490, FY, { width: 3, tone: 'muted' }),
		ramp: polygon([FX, FY, tx, FY, tx, ty], { tone: 'given', fill: 0.25, width: 2 }),
		truck: rect(tx, ty, TRUCK_R - tx, FY - ty, { tone: 'muted', fill: 0.3, width: 2 }),
		crate: polygon(
			[
				...P(bx, by, -CW / 2, 0),
				...P(bx, by, CW / 2, 0),
				...P(bx, by, CW / 2, CH),
				...P(bx, by, -CW / 2, CH)
			],
			{ tone: 'accent', fill: 0.3, width: 2 }
		)
	};
	if (t > 0)
		e.rampAng = angle(FX, FY, 0, t, {
			r: 54,
			label: `${Number(t.toFixed(1))}°`,
			tone: 'accent'
		});
	if (o.w) {
		e.fW = arrow(cx, cy, cx, cy + W * K, 'accent');
		e.fWL = text(cx - 12, cy + W * K - 30, '$W$', { size: 18, tone: 'accent', anchor: 'end' });
	}
	if (o.r && o.r !== 'none') {
		const L = into(t) * K;
		const [rx, ry] = [cx + L * n[0], cy + L * n[1]];
		e.fR = arrow(cx, cy, rx, ry, 'blue');
		e.fRL = text(rx - 8, ry - 8, o.r === 'value' ? `$R$ = ${f1(into(t))} N` : '$R$', {
			size: 18,
			tone: 'blue',
			anchor: 'end'
		});
	}
	if (o.f !== undefined && o.f > 0) {
		const [sx, sy] = P(cx, cy, CW / 2, 0);
		const [ex, ey] = P(sx, sy, o.f * K, 0);
		e.fF = arrow(sx, sy, ex, ey, 'error');
		e.fFL = text(ex + 8, ey - 14, '$F$', { size: 18, tone: 'error', anchor: 'start' });
	}
	if (o.parts) {
		const Li = into(t) * K;
		const [px, py] = [cx - Li * n[0], cy - Li * n[1]];
		const [qx, qy] = [cx, cy + W * K]; // tip of W
		e.cIn = arrow(cx, cy, px, py, 'accent', true);
		e.cDown = arrow(px, py, qx, qy, 'accent', true);
		e.cRight = angle(px, py, 90 + t, 180 + t, { r: 22, tone: 'accent' });
		e.angC = angle(cx, cy, 270, 270 + t, { r: 36, label: `${t}°`, tone: 'accent' });
		const words = o.parts === 'words';
		e.cInL = text(px + 8, py - 20, words ? 'into the slope' : '$W\\cos\\theta$', {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		});
		e.cDownL = text((px + qx) / 2, FY + 20, words ? 'down the slope' : '$W\\sin\\theta$', {
			size: 16,
			tone: 'accent'
		});
	}
	if (o.net !== undefined) {
		const [sx, sy] = P(cx, cy, -CW / 2, 0);
		const [ex, ey] = P(sx, sy, -o.net * K, 0);
		e.net = arrow(sx, sy, ex, ey, 'result', true);
		e.netL = text(ex - 10, ey + 4, `${o.net} N`, { size: 17, tone: 'result', anchor: 'end' });
	}
	if (o.status) e.status = text(200, 50, o.status, { size: 20, tone: 'result' });
	return e;
}

// ---- Step 2: the ramp's push ----
function push(revealed: boolean): Entities {
	return {
		...slope({ t: TH, w: true, r: revealed ? 'short' : 'none' }),
		q1: text(640, 200, revealed ? '$R$ is less than 98 N' : 'The ramp’s push $R$ = ? N', {
			size: 22,
			tone: revealed ? 'result' : 'ink'
		})
	};
}

// ---- Step 5: tilt the ramp ----
function tilt(t: number) {
	const d = down(t);
	const R = into(t);
	const grip = GRIP * R;
	const slides = d > grip;
	const f = slides ? SLIDE * R : d;
	return {
		scene: {
			entities: {
				...slope({ t, w: true, r: 'short', f, status: slides ? 'slides ↙' : 'holds' }),
				work: panel(
					485,
					100,
					295,
					[
						`down: $98 \\sin ${t}° = ${f1(d)}$ N`,
						`grip: $0.5 \\times ${f1(R)} = ${f1(grip)}$ N`,
						slides
							? `${f1(d)} N > ${f1(grip)} N: it slides`
							: `${f1(d)} N ≤ ${f1(grip)} N: it holds`
					],
					{ title: `Ramp at ${t}°`, size: 16, highlight: 2 }
				)
			}
		},
		metrics: {
			W: `${W} N`,
			down: `${f1(d)} N`,
			R: `${f1(R)} N`,
			a: slides ? '?' : '0 m/s²'
		}
	};
}

// ---- Step 7: sliding down ----
function sliding(rough: boolean) {
	const net = rough ? NET30 : D30;
	return {
		scene: {
			entities: {
				...slope({ t: TH, w: true, r: 'short', f: rough ? FR30 : undefined, net }),
				work: panel(
					485,
					100,
					295,
					rough
						? [
								`down the slope: ${D30} N`,
								`friction: $${SLIDE} \\times ${R30} = ${FR30}$ N`,
								`resultant: $${D30} - ${FR30} = ${NET30}$ N`,
								`$a = ${NET30} \\div ${MASS} = ${A_ROUGH}\\ \\text{m/s}^2$`
							]
						: [
								`down the slope: ${D30} N`,
								'friction: 0 N',
								`resultant: ${D30} N`,
								`$a = ${D30} \\div ${MASS} = ${A_SMOOTH}\\ \\text{m/s}^2$`
							],
					{ title: rough ? 'Rough ramp' : 'Smooth ramp', size: 16, highlight: 3 }
				)
			}
		},
		metrics: {
			W: `${W} N`,
			down: `${D30} N`,
			R: `${R30} N`,
			a: `${rough ? A_ROUGH : A_SMOOTH} m/s²`
		}
	};
}

const START = { W: `${W} N`, down: '?', R: '?', a: '?' };
const SPLIT = { W: `${W} N`, down: `${D30} N`, R: `${R30} N`, a: '?' };
const DONE = { ...SPLIT, a: `${A_ROUGH} m/s²` };

const lesson: LessonInput = {
	id: 'inclined-planes',
	title: 'Forces on a slope',
	summary:
		'A crate of mangoes is let go halfway up a loading ramp. Will it stay or slide back down? Split its weight in two and find out.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['resolving-vectors', 'friction', 'free-body-diagrams'],
	metrics: [
		{ key: 'W', label: 'Weight' },
		{ key: 'down', label: 'Down the slope' },
		{ key: 'R', label: 'Normal reaction' },
		{ key: 'a', label: 'Acceleration' }
	],
	goals: [
		{
			text: 'Draw the forces on a crate on a slope: weight, normal reaction and friction',
			step: 2
		},
		{ text: 'Split the weight into parts down the slope and into the slope', step: 4 },
		{ text: 'Explain why the normal reaction on a slope is less than the weight', step: 4 },
		{ text: 'Find the angle at which something starts to slide', step: 6 },
		{ text: 'Work out the acceleration down a smooth or rough slope', step: 7 }
	],
	steps: [
		{
			short: 'Halfway up the ramp',
			chapter: 'problem',
			title: 'Will the crate stay put or slide back down?',
			body: [
				'A 10 kg crate of mangoes is being pushed up a wooden ramp into a truck. The ramp is tilted at 30°. Halfway up, the loaders let go. The crate’s weight is $W = 10 \\times 9.8 = 98$ N.',
				'<b>Will the crate stay put, or slide back down?</b> And how hard does the ramp push on it?'
			],
			changes: ['+ ramp at 30° and truck', '+ the crate', '+ the questions'],
			metrics: START,
			scene: {
				entities: {
					...slope({ t: TH }),
					crateL: text(150, 130, '10 kg crate of mangoes', { size: 17 }),
					q1: text(640, 120, 'Will it slide?', { size: 22 }),
					q2: text(640, 170, '?', { size: 40, tone: 'unknown' }),
					q3: text(640, 250, 'Push of the ramp?', { size: 22 }),
					q4: text(640, 300, '? N', { size: 40, tone: 'unknown' })
				}
			}
		},
		{
			short: 'The ramp’s push',
			chapter: 'predict',
			title: 'How hard does the ramp push on the crate?',
			body: [
				'The ramp pushes on the crate with a <b>normal reaction</b> $R$, at right angles to its surface (that is what “normal” means). On a flat floor, $R$ balances the weight. How big is $R$ on this 30° ramp?'
			],
			revealBody: [
				'<b>Less than 98 N.</b> The ramp can only push at right angles to its surface, and only part of the weight presses into the ramp. The rest of the weight pulls the crate down the slope.',
				'$R$ only has to balance the part that presses in. To find how big that part is, split the weight in two. (Friction, along the slope, comes in step 5.)'
			],
			changes: [
				'− the questions',
				'+ the weight, 98 N straight down',
				'~ (after you answer) + the normal reaction R'
			],
			metrics: START,
			predict: {
				question: 'On the 30° ramp, the normal reaction R is…',
				choices: [
					{
						text: '98 N: the normal reaction always equals the weight',
						hint: 'That is true on a flat floor. On a slope the weight doesn’t press straight into the surface.'
					},
					{ text: 'less than 98 N', correct: true },
					{
						text: 'more than 98 N: the slope adds to the push',
						hint: 'The ramp pushes back only as hard as the crate presses into it, and only part of the weight presses in.'
					},
					{
						text: 'it depends on whether the crate slides',
						hint: 'Sliding or not, the crate never moves into or away from the ramp, so the forces at right angles to it balance either way.'
					}
				]
			},
			scene: { entities: push(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: push(true) }, metrics: { ...START, R: 'less than 98 N' } }
					: {}
		},
		{
			short: 'Split the weight',
			chapter: 'technique',
			title: 'Split the weight along and into the slope',
			body: [
				'The weight always points <b>straight down</b>. But the crate can only move along the slope, and $R$ is at right angles to it. So split the weight into two components in those directions, as in the lesson on resolving vectors: one <b>down the slope</b> and one <b>into the slope</b>.',
				'Look at the angle between the weight and the into-slope part: it is 30°, the same as the ramp’s angle. Tilt the ramp more and both angles grow together.'
			],
			callout: {
				kind: 'tip',
				text: 'Why the same angle: the into-slope line is at 90° to the ramp, and the weight is at 90° to the ground. Turn both lines by 90° and the angle between them does not change.'
			},
			changes: [
				'+ the two parts of the weight, tip to tail',
				'+ the 30° angle at the crate',
				'+ along and across directions'
			],
			metrics: { ...START, R: 'less than 98 N' },
			scene: {
				entities: {
					...slope({ t: TH, w: true, r: 'short', parts: 'words' }),
					work: panel(
						485,
						110,
						295,
						['along the slope', 'at right angles to the slope', 'Split $W$ into these two'],
						{ title: 'Tilted directions', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Sin down, cos in',
			chapter: 'derive',
			title: 'Down the slope $W\\sin\\theta$, into it $W\\cos\\theta$',
			body: [
				'The weight and its two parts make a right-angled triangle, with $W$ as the longest side. The side opposite the angle θ is $W\\sin\\theta$; the side next to it is $W\\cos\\theta$.',
				'Down the slope: $98 \\times \\sin 30° = 49$ N. Into the slope: $98 \\times \\cos 30° = 84.9$ N. The crate doesn’t sink into the ramp, so the ramp pushes back with <b>$R = 84.9$ N</b>, less than its weight.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t mix up sin and cos. Check with a flat floor, θ = 0°: nothing pulls along it, and $\\sin 0° = 0$; all the weight presses in, and $\\cos 0° = 1$.'
			},
			changes: ['~ the parts get their sizes', '~ R = 84.9 N', '+ sin and cos working'],
			metrics: SPLIT,
			scene: {
				entities: {
					...slope({ t: TH, w: true, r: 'value', parts: 'symbols' }),
					work: panel(
						485,
						70,
						295,
						[
							'Down the slope: $W\\sin\\theta$',
							`$= ${W} \\times \\sin ${TH}° = ${D30}\\ \\text{N}$`,
							'Into the slope: $W\\cos\\theta$',
							`$= ${W} \\times \\cos ${TH}° = ${R30}\\ \\text{N}$`,
							`So $R = ${R30}\\ \\text{N}$`
						],
						{ title: 'Right-angled triangle', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Tilt the ramp',
			chapter: 'explore',
			title: 'Steeper: more pull down, less grip',
			body: [
				'This ramp’s grip limit is 0.5 of how hard the surfaces press together, so it is $0.5 \\times R$ (the rule from the friction lesson). Drag the slider to tilt the ramp.',
				'Steeper means a bigger pull down the slope <b>and</b> a smaller $R$, so less grip. At 25° the crate holds. At 30° the pull down the slope, 49 N, beats the grip limit, 42.4 N, so <b>the crate slides</b>.'
			],
			changes: [
				'− the parts of the weight',
				'+ friction up the slope',
				'+ grip panel',
				'+ slider for the ramp’s angle'
			],
			metrics: tilt(TH).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'angle', label: 'Ramp angle (°)', min: 0, max: 45, step: 5, value: TH }]
			},
			scene: tilt(TH).scene,
			live: (v) => tilt(Number(v.angle))
		},
		{
			short: 'The sliding angle',
			chapter: 'derive',
			title: 'It slides when $\\tan\\theta$ beats the grip fraction',
			body: [
				'Exactly where does the crate start to slide? When the pull down the slope equals the grip limit: $W\\sin\\theta = 0.5 \\times W\\cos\\theta$. Divide both sides by $W\\cos\\theta$, and the weight cancels: $\\tan\\theta = 0.5$, so $\\theta = 26.6°$.',
				'The weight cancelled, so a full crate and an empty one start to slide at the <b>same angle</b>. In general, things start to slide when $\\tan\\theta$ reaches the grip fraction $\\mu$.'
			],
			callout: {
				kind: 'tip',
				text: 'This is a way to measure $\\mu$: tilt a board slowly until a block on it starts to slide, and find tan of that angle.'
			},
			changes: ['~ ramp at 26.6°', '~ the panel shows the sliding angle'],
			metrics: {
				W: `${W} N`,
				down: `${f1(down(CRIT))} N`,
				R: `${f1(into(CRIT))} N`,
				a: '0 m/s²'
			},
			scene: {
				entities: {
					...slope({ t: CRIT, w: true, r: 'short', f: down(CRIT), status: 'about to slide' }),
					work: panel(
						485,
						100,
						295,
						[
							'$W\\sin\\theta = 0.5 \\times W\\cos\\theta$',
							'so $\\tan\\theta = 0.5$',
							`$\\theta = ${f1(CRIT)}°$, for any mass`
						],
						{ title: 'On the edge of sliding', size: 16, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Sliding down',
			chapter: 'technique',
			title: 'How fast does it speed up?',
			body: [
				'At 30° the crate slides. Add up the forces along the slope, counting down the slope as +. On a smooth ramp only the 49 N part of the weight acts, so $a = 49 \\div 10 = 4.9$ m/s².',
				'On the rough ramp, sliding friction is $0.3 \\times 84.9 = 25.5$ N up the slope. The resultant is $49 - 25.5 = 23.5$ N, so $a = 23.5 \\div 10 = 2.35$ m/s². Across the slope, $R$ and the into-slope part still cancel.'
			],
			callout: {
				kind: 'insight',
				text: 'On a smooth slope, $a = W\\sin\\theta \\div m = g\\sin\\theta$ for any mass. At 90° that is $g$: free fall. At 0° it is zero.'
			},
			changes: [
				'~ ramp back to 30°',
				'+ the resultant along the slope',
				'+ toggle: smooth or rough ramp'
			],
			metrics: sliding(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'ramp',
				label: 'Ramp',
				value: 'rough',
				options: [
					{ value: 'smooth', label: 'Smooth ramp' },
					{ value: 'rough', label: 'Rough ramp' }
				]
			},
			scene: sliding(true).scene,
			live: (v) => sliding(String(v.ramp) !== 'smooth')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>On a slope, split the weight into a part <b>down the slope</b>, $W\\sin\\theta$, and a part <b>into the slope</b>, $W\\cos\\theta$.</li><li>The normal reaction balances the part pressing in: $R = W\\cos\\theta$, <b>less than the weight</b>.</li><li>Friction acts along the slope. The grip limit is $\\mu R$.</li><li>It starts to slide when $\\tan\\theta$ reaches $\\mu$, whatever the mass.</li><li>Sliding: resultant $= W\\sin\\theta -$ friction, and $a = $ resultant $\\div m$. Smooth: $a = g\\sin\\theta$.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: tie the crate to a rope over a pulley, and follow two bodies that move together.'
			},
			changes: ['− the toggle', '+ the split weight again', '+ recap card'],
			metrics: DONE,
			scene: {
				entities: {
					...slope({ t: TH, w: true, r: 'short', parts: 'symbols' }),
					rules: panel(
						485,
						70,
						295,
						[
							'Down the slope: $W\\sin\\theta$',
							'Into the slope: $W\\cos\\theta$',
							'$R = W\\cos\\theta$',
							'Slides when $\\tan\\theta > \\mu$',
							'Smooth: $a = g\\sin\\theta$'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A ramp’s grip fraction is $\\mu = 1$. A crate on it starts to slide when the ramp is tilted to…',
			choices: [{ text: '30°' }, { text: '45°', correct: true }, { text: '60°' }, { text: '90°' }],
			explain: 'Sliding starts when $\\tan\\theta = \\mu = 1$, and $\\tan 45° = 1$.'
		},
		{
			kind: 'number',
			question:
				'A 5 kg block slides down a smooth (frictionless) ramp tilted at 30°. What is its acceleration down the slope? (Take $g = 9.8$ m/s².)',
			answer: 4.9,
			tolerance: 0.05,
			unit: 'm/s²',
			explain:
				'Down the slope the force is $mg\\sin 30°$, so $a = g\\sin 30° = 9.8 \\times 0.5 = 4.9$ m/s². The mass cancels.'
		}
	]
};

export default lesson;
