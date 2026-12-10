import type { Entity, Tone } from '@dfs/engine';
import { angle, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/banked-road.md
 * No physics kit yet: the banked road is seen from behind the car, as a
 * polygon embankment rising to the right (the centre of the bend is to the
 * left). The car is a body polygon, a cabin polygon and two counter wheels,
 * tilted with the road; forces are segments with arrow heads from the car's
 * middle, 0.01 scene units per newton. The parts of R are drawn tip to tail:
 * up (R cos θ) from the car, then sideways (R sin θ) to R's tip, above the
 * car. Road foot (70, 340), 400 units long; car centred 200 units up it.
 * Persistent ids: road, roadTop, flat, bank, body, cab, wh0, wh1, fW, fR,
 * cUp, cIn.
 *
 * Numbers (checked with python3), car 1000 kg, bend r = 50 m, g = 9.8 m/s²:
 * W = 9800 N. At 15°: R = 9800 ÷ cos 15° = 10 146 N; inward R sin 15° =
 * 2626 N; v = √(50 × 9.8 × tan 15°) = √131.3 = 11.46 m/s = 41 km/h.
 * Other banks: 5° 6.55 m/s, 10° 9.30, 20° 13.35, 25° 15.12, 30° 16.82
 * (61 km/h). Needed inward force mv²/r: 8 m/s 1280 N, 15 m/s 4500 N.
 * Flat dry road (centripetal-force lesson, μ = 0.8): 19.8 m/s.
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const G = 9.8;
const M = 1000; // kg
const W = M * G; // 9800 N
const R_BEND = 50; // m
const TH = 15; // degrees
const rad = (d: number) => (d * Math.PI) / 180;
const speed = (t: number) => Math.sqrt(R_BEND * G * Math.tan(rad(t)));
const push = (t: number) => W / Math.cos(rad(t));
const inward = (t: number) => W * Math.tan(rad(t));
const f1 = (x: number) => x.toFixed(1);
const fmtN = (n: number) => {
	const r = Math.round(n);
	return r >= 10000 ? `${Math.floor(r / 1000)} ${String(r % 1000).padStart(3, '0')}` : `${r}`;
};
const V15 = f1(speed(TH)); // 11.5
const KMH15 = Math.round(speed(TH) * 3.6); // 41

// ---- Layout ----
const FX = 70;
const FY = 340;
const LEN = 400;
const AT = 200;
const K = 0.01; // scene units per newton

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, dashed = false) =>
	segment(x1, y1, x2, y2, { width: dashed ? 3 : 4, arrow: 'end', tone, dashed });

interface Opts {
	t: number;
	/** Show the weight. */
	w?: boolean;
	/** Show the road's push R. */
	r?: boolean;
	/** Show R's two parts, up and towards the centre. */
	parts?: boolean;
	/** Which way the car drifts along the slope: up (out) or down (in). */
	drift?: 'up' | 'down';
}

function road(o: Opts): Entities {
	const t = o.t;
	const c = Math.cos(rad(t));
	const s = Math.sin(rad(t));
	const u: [number, number] = [c, -s]; // up the slope, away from the centre
	const n: [number, number] = [-s, -c]; // out of the road surface
	const tx = FX + LEN * c;
	const ty = FY - LEN * s;
	const bx = FX + AT * c;
	const by = FY - AT * s;
	const P = (a: number, b: number): [number, number] => [
		bx + a * u[0] + b * n[0],
		by + a * u[1] + b * n[1]
	];
	const [cx, cy] = P(0, 32);
	const e: Entities = {
		toward: arrow(250, 64, 40, 64, 'muted'),
		towardL: text(40, 38, 'towards the centre of the bend', {
			size: 15,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		road: polygon([FX, 410, FX, FY, tx, ty, tx, 410], { tone: 'muted', fill: 0.25, width: 1.5 }),
		roadTop: segment(FX, FY, tx, ty, { width: 4, tone: 'ink' }),
		flat: segment(FX, FY, FX + 170, FY, { width: 2, dashed: true, tone: 'muted' }),
		body: polygon([...P(-55, 12), ...P(55, 12), ...P(55, 44), ...P(-55, 44)], {
			tone: 'given',
			fill: 0.55,
			width: 2
		}),
		cab: polygon([...P(-38, 44), ...P(38, 44), ...P(28, 66), ...P(-28, 66)], {
			tone: 'given',
			fill: 0.25,
			width: 2
		}),
		wh0: counter(...P(-38, 11), { r: 11, tone: 'ink' }),
		wh1: counter(...P(38, 11), { r: 11, tone: 'ink' })
	};
	if (t > 0)
		e.bank = angle(FX, FY, 0, t, { r: 60, label: `${Number(t.toFixed(1))}°`, tone: 'accent' });
	if (o.w) {
		e.fW = arrow(cx, cy, cx, cy + W * K, 'accent');
		e.fWL = text(cx + 12, cy + W * K - 14, '$W$', { size: 18, tone: 'accent', anchor: 'start' });
	}
	const L = push(t) * K;
	const [rx, ry] = [cx + L * n[0], cy + L * n[1]];
	if (o.r) {
		e.fR = arrow(cx, cy, rx, ry, 'blue');
		e.fRL = text((cx + rx) / 2 - 14, (cy + ry) / 2 - 6, '$R$', {
			size: 18,
			tone: 'blue',
			anchor: 'end'
		});
	}
	if (o.parts && t > 0) {
		e.cUp = arrow(cx, cy, cx, ry, 'blue', true);
		e.cUpL = text(cx + 10, (cy + ry) / 2 - 6, '$R\\cos\\theta$', {
			size: 16,
			tone: 'blue',
			anchor: 'start'
		});
		e.cIn = arrow(cx, ry, rx, ry, 'result', true);
		e.cInL = text((cx + rx) / 2, ry - 22, '$R\\sin\\theta$', { size: 16, tone: 'result' });
	}
	if (o.drift === 'up') {
		// Up the bank, labelled at its tip (clear of R's parts above the car).
		const [ax, ay] = P(62, 24);
		const [zx, zy] = P(112, 24);
		e.drift = arrow(ax, ay, zx, zy, 'error', true);
		e.driftL = text(zx + 8, zy, 'slides out', { size: 16, tone: 'error', anchor: 'start' });
	}
	if (o.drift === 'down') {
		const [ax, ay] = P(-62, 24);
		const [zx, zy] = P(-150, 24);
		e.drift = arrow(ax, ay, zx, zy, 'error', true);
		const [lx, ly] = P(-106, 62);
		e.driftL = text(lx, ly, 'slides in', { size: 16, tone: 'error' });
	}
	return e;
}

// ---- Step 2: what pushes the car inwards? ----
function guess(revealed: boolean): Entities {
	return {
		...road({ t: TH, w: true, r: revealed }),
		q1: text(630, 160, revealed ? 'The road’s push $R$' : 'What pushes the car', {
			size: 20,
			tone: revealed ? 'result' : 'ink'
		}),
		q2: text(630, 196, revealed ? 'tilts towards the centre' : 'towards the centre?', {
			size: 20,
			tone: revealed ? 'result' : 'ink'
		})
	};
}

// ---- Step 5: change the bank ----
function bankAt(t: number) {
	const v = speed(t);
	const tan = Math.tan(rad(t)).toFixed(3);
	return {
		scene: {
			entities: {
				...road({ t, w: true, r: true, parts: true }),
				work: panel(
					480,
					110,
					300,
					t === 0
						? ['$\\tan 0° = 0$', 'no sideways part of $R$', 'with no grip it cannot turn']
						: [
								`$\\tan ${t}° = ${tan}$`,
								`$v = \\sqrt{50 \\times 9.8 \\times ${tan}}$`,
								`$= ${f1(v)}$ m/s, ${Math.round(v * 3.6)} km/h`
							],
					{ title: `Bank at ${t}°`, size: 17, highlight: 2 }
				)
			}
		},
		metrics: {
			th: `${t}°`,
			R: `${fmtN(push(t))} N`,
			F: `${fmtN(inward(t))} N`,
			v: `${f1(v)} m/s`
		}
	};
}

// ---- Step 6: too slow or too fast ----
const SPEEDS = {
	slow: { v: 8, label: '8 m/s' },
	right: { v: Number(V15), label: `${V15} m/s` },
	fast: { v: 15, label: '15 m/s' }
};

function offSpeed(key: string) {
	const { v, label } = SPEEDS[key as keyof typeof SPEEDS] ?? SPEEDS.right;
	const need = key === 'right' ? inward(TH) : (M * v * v) / R_BEND;
	const drift = key === 'slow' ? 'down' : key === 'fast' ? 'up' : undefined;
	const verdict =
		key === 'slow'
			? 'too much inward push: slides in'
			: key === 'fast'
				? 'not enough inward push: slides out'
				: 'just right: no grip needed';
	return {
		scene: {
			entities: {
				...road({ t: TH, w: true, r: true, parts: true, drift }),
				work: panel(
					480,
					110,
					300,
					[
						`needed: $\\dfrac{mv^2}{r} = ${fmtN(need)}$ N`,
						`$R\\sin\\theta$ gives ${fmtN(inward(TH))} N`,
						verdict
					],
					{ title: `Car at ${label}`, size: 16, highlight: 2 }
				)
			}
		},
		metrics: {
			th: `${TH}°`,
			R: `${fmtN(push(TH))} N`,
			F: `${fmtN(inward(TH))} N`,
			v: `${V15} m/s`
		}
	};
}

const START = { th: `${TH}°`, R: '?', F: '?', v: '?' };
const SPLIT = { th: `${TH}°`, R: `${fmtN(push(TH))} N`, F: `${fmtN(inward(TH))} N`, v: '?' };
const DONE = { ...SPLIT, v: `${V15} m/s` };

const study: CaseStudyInput = {
	category: 'transport',
	uses: ['centripetal-force', 'inclined-planes'],
	lesson: {
		id: 'banked-road',
		title: 'Why mountain roads tilt on bends',
		summary:
			'On a sharp ghat-road bend the road leans in, like a cycle track. With no grip at all, a car can still get round at one speed. Here is how the tilt does the turning.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'th', label: 'Bank angle' },
			{ key: 'R', label: 'Road’s push' },
			{ key: 'F', label: 'Inward force' },
			{ key: 'v', label: 'Speed with no grip' }
		],
		steps: [
			{
				short: 'A tilted bend',
				chapter: 'problem',
				title: 'How fast can a car take a bend with no grip?',
				body: [
					'On a mountain road, a sharp bend has a radius of 50 m. The road is not flat: it is <b>tilted 15°</b>, higher on the outside of the bend. Engineers call this banking.',
					'Spilt oil has made the road so slippery there is no grip at all. Is there a speed at which a car can still get round? $v$ = ?'
				],
				changes: [
					'+ the road, tilted 15° (seen from behind the car)',
					'+ the car',
					'+ the question'
				],
				metrics: START,
				scene: {
					entities: {
						...road({ t: TH }),
						info: panel(
							480,
							110,
							300,
							['bend radius: $r$ = 50 m', 'tilted at $\\theta$ = 15°', 'no grip: spilt oil'],
							{ title: 'The bend', size: 17 }
						),
						q: text(630, 300, '$v$ = ? m/s', { size: 34, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'With no friction, what turns the car?',
				body: [
					'To go round a bend, a car needs a resultant force <b>towards the centre</b>, the centripetal force. On a flat road that force is friction. Here there is no friction. Only two forces act: the car’s weight $W$ and the road’s push $R$.'
				],
				revealBody: [
					'<b>The road’s push.</b> A road can only push at right angles to its surface. Tilt the road and its push tilts too, leaning <b>towards the centre</b> of the bend.',
					'So part of $R$ points sideways, towards the centre. That part can turn the car, with no friction at all.'
				],
				changes: ['− the question', '+ the weight', '~ (after you answer) + the road’s push R'],
				metrics: START,
				predict: {
					question: 'On the tilted, slippery road, what pushes the car towards the centre?',
					choices: [
						{
							text: 'Nothing: with no friction, the car must skid',
							hint: 'On a flat road that is true. But on a tilted road one of the two forces is no longer straight up or down.'
						},
						{ text: 'The road’s push, which tilts towards the centre', correct: true },
						{
							text: 'The weight: it pulls the car down the slope',
							hint: 'The weight points straight down, not sideways. It cannot pull the car towards the centre.'
						},
						{
							text: 'An outward force balances it, so nothing is needed',
							hint: 'There is no outward force (the centripetal force lesson). Going round a bend needs a real force towards the centre.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: guess(true) } } : {})
			},
			{
				short: 'Split the push',
				chapter: 'technique',
				title: 'Split the road’s push into up and in',
				body: [
					'The car does not rise or sink, so the forces up and down balance: the <b>up part</b> of the push, $R\\cos\\theta$, equals the weight. For a 1000 kg car, $W = 1000 \\times 9.8 = 9800$ N.',
					'So $R = 9800 \\div \\cos 15° = 10\\,146$ N. Its sideways part, $R\\sin\\theta = 10\\,146 \\times \\sin 15° = 2626$ N, points towards the centre. That is the <b>centripetal force</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Don’t use $R = W\\cos\\theta$ from the slope lesson here. The crate on the ramp did not move into or out of the slope. The car on the bend is accelerating sideways, towards the centre. So split $R$ into up and sideways instead: $R = W \\div \\cos\\theta$, more than the weight.'
				},
				changes: ['+ R’s up part', '+ R’s sideways part', '+ the working'],
				metrics: SPLIT,
				scene: {
					entities: {
						...road({ t: TH, w: true, r: true, parts: true }),
						work: panel(
							480,
							100,
							300,
							[
								'up: $R\\cos\\theta = W = 9800$ N',
								'$R = 9800 \\div \\cos 15°$',
								'$= 10\\,146$ N',
								'in: $R\\sin\\theta = 2626$ N'
							],
							{ title: 'Car 1000 kg', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'The no-grip speed',
				chapter: 'derive',
				title: '$v = \\sqrt{rg\\tan\\theta}$',
				body: [
					'The sideways part must be exactly the centripetal force: $R\\sin\\theta = mv^2/r$. The up part balances the weight: $R\\cos\\theta = mg$. Divide the first by the second: $R$ and $m$ cancel, and $\\tan\\theta = v^2/(rg)$.',
					`So $v = \\sqrt{rg\\tan\\theta} = \\sqrt{50 \\times 9.8 \\times \\tan 15°} = ${V15}$ m/s, about <b>${KMH15} km/h</b>. The mass cancelled, so the same speed works for a scooter or a loaded lorry.`
				],
				callout: {
					kind: 'tip',
					text: 'Check the units: $\\text{m} \\times \\text{m/s}^2 = \\text{m}^2/\\text{s}^2$, and its square root is m/s. $\\tan\\theta$ has no unit.'
				},
				changes: ['~ the working: from forces to speed'],
				metrics: DONE,
				scene: {
					entities: {
						...road({ t: TH, w: true, r: true, parts: true }),
						work: panel(
							480,
							50,
							300,
							[
								'in: $R\\sin\\theta = \\dfrac{mv^2}{r}$',
								'up: $R\\cos\\theta = mg$',
								'divide: $\\tan\\theta = \\dfrac{v^2}{rg}$',
								'$v = \\sqrt{50 \\times 9.8 \\times \\tan 15°}$',
								`$= ${V15}$ m/s, about ${KMH15} km/h`
							],
							{ title: 'No grip needed', size: 16, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Change the tilt',
				chapter: 'explore',
				title: 'Steeper bank, faster bend',
				body: [
					'Drag the slider to tilt the road more or less. A steeper bank tilts the push further towards the centre, so the sideways part grows and the car can go <b>faster</b>.',
					'At 0° the road is flat. The push is straight up, there is no sideways part, and with no grip the car cannot turn at all.'
				],
				callout: {
					kind: 'insight',
					text: 'Compare the flat bend in the centripetal force lesson: there, a dry road’s grip ($\\mu = 0.8$) allowed 19.8 m/s on the same 50 m bend. On real roads, banking and grip work together.'
				},
				changes: ['~ the bank angle follows the slider', '~ the working'],
				metrics: bankAt(TH).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'th', label: 'Bank angle (°)', min: 0, max: 30, step: 1, value: TH }]
				},
				scene: bankAt(TH).scene,
				live: (vars) => bankAt(Math.min(30, Math.max(0, Math.round(Number(vars.th)))))
			},
			{
				short: 'Too slow, too fast',
				chapter: 'insight',
				title: 'What happens at other speeds?',
				body: [
					'The tilt gives exactly the inward force needed at one speed. Slower than that, the push is <b>more than needed</b>: with no grip the car slides down the bank, inwards. Faster, it is <b>not enough</b>: the car slides up and out.',
					'On a normal road, friction makes up the difference, up or down the slope. Switch the speed to see which way the car would slide.'
				],
				callout: {
					kind: 'tip',
					text: 'Real roads tilt gently, usually less than about 6°, so a slow lorry on a wet day does not slide inwards. Indoor cycle-racing tracks tilt by up to about 45° on their bends.'
				},
				changes: ['+ which way the car would slide', '+ toggle: car’s speed'],
				metrics: offSpeed('fast').metrics,
				interact: {
					kind: 'toggle',
					key: 'speed',
					label: 'Car’s speed',
					value: 'fast',
					options: [
						{ value: 'slow', label: '8 m/s' },
						{ value: 'right', label: `${V15} m/s` },
						{ value: 'fast', label: '15 m/s' }
					]
				},
				scene: offSpeed('fast').scene,
				live: (vars) => offSpeed(String(vars.speed))
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A tilted road pushes at right angles to its surface, so its push leans <b>towards the centre</b> of the bend.</li><li>Up part: $R\\cos\\theta = mg$. Sideways part: $R\\sin\\theta = mv^2/r$, the centripetal force.</li><li>With no grip, the one safe speed is $v = \\sqrt{rg\\tan\\theta}$, for any mass: 11.5 m/s on a 50 m bend banked at 15°.</li><li>Slower or faster, friction must help.</li><li>Physics used: centripetal force; forces on a slope.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'A cyclist or a bird leans into a turn for the same reason: tilting makes the push from the road, or the lift from the wings, point partly towards the centre.'
				},
				changes: ['− the toggle', '+ rules'],
				metrics: DONE,
				scene: {
					entities: {
						...road({ t: TH, w: true, r: true, parts: true }),
						rules: panel(
							480,
							100,
							300,
							[
								'up: $R\\cos\\theta = mg$',
								'in: $R\\sin\\theta = \\dfrac{mv^2}{r}$',
								'$v = \\sqrt{rg\\tan\\theta}$',
								'50 m, 15°: 11.5 m/s'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
