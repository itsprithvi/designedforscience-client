import type { Entity } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/11-oscillations-and-waves/09-doppler-effect.md
 * No physics kit yet: the ambulance is rects (body, cab), circle wheels, a
 * counter light and a red "+" text; listeners are person counters; crests
 * spreading from the siren are circles, each centred where the siren was when
 * it sent that crest (36 scene units apart at rest, 73.5 units per metre).
 * Persistent ids: src (siren), r1–r4 (rings), you, youL, panel ids per step.
 *
 * v = 343 m/s, f = 700 Hz, vs = 25 m/s: λ = 0.49 m; ahead λ' = 318/700 = 0.454 m,
 * f' = 755 Hz; behind λ' = 368/700 = 0.526 m, f' = 652 Hz. Passing (step 5):
 * listener 10 m from the road, f' = 700 × 343 / (343 − 25 cos θ). Moving
 * listener at 25 m/s: 751 Hz towards, 649 Hz away.
 */

type Entities = Record<string, Entity>;

const V = 343; // m/s, sound in still air
const F = 700; // Hz, the siren
const VS = 25; // m/s, the ambulance
const RING = 36; // scene units between crests at rest

const ahead = (vs: number) => Math.round((F * V) / (V - vs));
const behind = (vs: number) => Math.round((F * V) / (V + vs));
const both = (vs: number) =>
	vs === 0 ? '700 Hz all round' : `${ahead(vs)} Hz ahead, ${behind(vs)} Hz behind`;

// ── The ambulance (side view) ───────────────────────────────────────────────
/** Ambulance with its wheels on the ground at y = gy, body centred near x. */
function ambulance(x: number, gy: number): Entities {
	return {
		ambB: rect(x - 70, gy - 65, 120, 50, { tone: 'given', fill: 0.15, width: 2 }),
		ambC: rect(x + 50, gy - 50, 32, 35, { tone: 'given', fill: 0.45, width: 2 }),
		ambX: text(x - 10, gy - 40, '+', { size: 32, tone: 'error', bold: true }),
		ambW1: circle(x - 40, gy - 11, 11, { filled: true }),
		ambW2: circle(x + 55, gy - 11, 11, { filled: true }),
		ambS: counter(x - 10, gy - 73, { r: 7, tone: 'error' })
	};
}

function roadside(revealed: boolean): Entities {
	const e: Entities = {
		top: text(400, 45, 'siren: 700 Hz, all the time', { size: 20 }),
		ground: segment(30, 320, 770, 320, { width: 4, tone: 'muted' }),
		...ambulance(220, 320),
		go: segment(250, 200, 320, 200, { arrow: 'end', width: 3, tone: 'blue' }),
		goL: text(285, 178, '25 m/s', { size: 16, tone: 'blue' }),
		you: counter(620, 290, { r: 26, style: 'person' }),
		youL: text(620, 348, 'you', { size: 16 })
	};
	if (revealed) {
		e.come = text(200, 115, 'while it comes: 755 Hz', { size: 19, tone: 'result' });
		e.gone = text(600, 115, 'after it passes: 652 Hz', { size: 19, tone: 'result' });
		e.q = text(400, 400, 'a steady high note, then a steady low note', {
			size: 20,
			tone: 'result'
		});
	} else {
		e.come = text(200, 115, 'while it comes: ? Hz', { size: 19, tone: 'unknown' });
		e.gone = text(600, 115, 'after it passes: ? Hz', { size: 19, tone: 'unknown' });
		e.q = text(400, 400, 'What do you hear, and why?', { size: 20, tone: 'unknown' });
	}
	return e;
}

// ── Rings from a moving siren ───────────────────────────────────────────────
/** The siren at (x0, cy) and the crests it sent 1–4 periods ago. */
function rings(x0: number, cy: number, vs: number): Entities {
	const d = (RING * vs) / V;
	const out: Entities = { src: counter(x0, cy, { r: 7, tone: 'error' }) };
	for (let n = 1; n <= 4; n++) out[`r${n}`] = circle(x0 - n * d, cy, n * RING, { tone: 'blue' });
	return out;
}

function bunching(vs: number) {
	const still = vs === 0;
	const lamA = ((V - vs) / F).toFixed(3);
	const lamB = ((V + vs) / F).toFixed(3);
	return {
		scene: {
			entities: {
				top: text(300, 35, still ? 'siren standing still' : `siren moving right at ${vs} m/s →`, {
					size: 18
				}),
				...rings(300, 215, vs),
				pB: counter(45, 215, { r: 20, style: 'person' }),
				pBL: text(45, 255, 'behind', { size: 15 }),
				pA: counter(490, 215, { r: 20, style: 'person' }),
				pAL: text(490, 255, 'ahead', { size: 15 }),
				note: text(270, 400, 'each ring is one crest, sent out every 1/700 s', {
					size: 16,
					tone: 'muted'
				}),
				hear: panel(
					530,
					80,
					245,
					[
						`ahead: $\\lambda$ = ${lamA} m`,
						`ahead: $f$ = ${ahead(vs)} Hz`,
						`behind: $\\lambda$ = ${lamB} m`,
						`behind: $f$ = ${behind(vs)} Hz`
					],
					{ title: 'What each listener hears', size: 16, lineH: 34 }
				),
				sq1: text(652, 300, still ? 'the same all round: 700 Hz' : 'ahead: squashed, higher', {
					size: 17,
					tone: 'result'
				}),
				...(still
					? {}
					: { sq2: text(652, 340, 'behind: stretched, lower', { size: 17, tone: 'result' }) })
			}
		},
		metrics: { vs: `${vs} m/s`, vo: '0 m/s', f: both(vs) }
	};
}

// ── Step 4: one period to scale ─────────────────────────────────────────────
const PX = 900; // scene units per metre
const X0 = 50;
const vT = V / F; // 0.49 m
const sT = VS / F; // 0.0357 m
const xs = X0 + sT * PX; // 82
const xc = X0 + vT * PX; // 491

function onePeriod(): Entities {
	return {
		top: text(275, 45, 'in one period $T$, the time between two crests:', { size: 17 }),
		ghost: counter(X0, 130, { r: 7, tone: 'error', opacity: 0.35 }),
		src: counter(xs, 130, { r: 7, tone: 'error' }),
		c1: segment(xc, 95, xc, 165, { width: 3, tone: 'blue' }),
		c1L: text(xc + 6, 80, 'first crest', { size: 15, tone: 'blue', anchor: 'end' }),
		c2: segment(xs, 95, xs, 165, { width: 3, tone: 'blue' }),
		c2L: text(xs + 30, 80, 'next crest', { size: 15, tone: 'blue' }),
		aV: segment(X0, 192, xc, 192, { arrow: 'both', width: 2 }),
		aVL: text((X0 + xc) / 2, 214, '$vT = 0.490$ m', { size: 16 }),
		aS: segment(X0, 252, xs, 252, { arrow: 'both', width: 2 }),
		aSL: text(xs + 12, 252, '$v_sT = 0.036$ m', { size: 16, anchor: 'start' }),
		aL: segment(xs, 302, xc, 302, { arrow: 'both', width: 2, tone: 'result' }),
		aLL: text((xs + xc) / 2, 326, "$\\lambda' = (v - v_s)T = 0.454$ m", {
			size: 16,
			tone: 'result'
		}),
		work: panel(
			520,
			60,
			255,
			[
				"$\\lambda' = \\frac{v - v_s}{f}$",
				"$f' = \\frac{v}{\\lambda'} = f\\frac{v}{v - v_s}$",
				'ahead: $700 \\times \\frac{343}{318} = 755$ Hz',
				'behind: $700 \\times \\frac{343}{368} = 652$ Hz'
			],
			{ title: 'The new frequency', size: 16, lineH: 32 }
		),
		bottom: text(275, 395, 'closer crests ahead: a higher note', { size: 18, tone: 'result' })
	};
}

// ── Step 5: driving past ────────────────────────────────────────────────────
const D = 10; // m from the road
const G: Frame = { x: 100, y: 200, w: 600, h: 170, xmin: -100, xmax: 100, ymin: 620, ymax: 780 };
/** Note heard with the ambulance x m along the road (negative: still coming). */
const heard = (x: number) => {
	const cos = x === 0 ? 0 : -x / Math.hypot(x, D);
	return (F * V) / (V - VS * cos);
};
const roadX = (x: number) => 400 + 3 * x;

function passing(x: number) {
	const ax = roadX(x);
	const f = heard(x);
	const where =
		x === 0
			? 'ambulance: level with you'
			: x < 0
				? `ambulance: ${-x} m before you`
				: `ambulance: ${x} m past you`;
	const level = (id: string, hz: number): Entities => ({
		[id]: segment(G.x, sy(G, hz), G.x + G.w, sy(G, hz), {
			dashed: true,
			width: 1.2,
			tone: 'muted'
		}),
		[`${id}L`]: text(62, sy(G, hz), `${hz} Hz`, { size: 14, tone: 'muted' })
	});
	return {
		scene: {
			entities: {
				edge1: segment(40, 75, 760, 75, { width: 3, tone: 'muted' }),
				edge2: segment(40, 115, 760, 115, { width: 3, tone: 'muted' }),
				ambB: rect(ax - 20, 83, 30, 24, { tone: 'given', fill: 0.15, width: 2 }),
				ambC: rect(ax + 10, 86, 12, 18, { tone: 'given', fill: 0.45, width: 2 }),
				ambS: counter(ax - 5, 95, { r: 5, tone: 'error' }),
				ray: segment(ax, 107, 400, 134, { dashed: true, width: 1.5, tone: 'muted' }),
				you: counter(400, 150, { r: 16, style: 'person' }),
				youL: text(422, 150, 'you', { size: 15, anchor: 'start' }),
				where: text(160, 160, where, { size: 16 }),
				hearT: text(640, 160, `you hear ${Math.round(f)} Hz`, { size: 17, tone: 'result' }),
				yL: text(100, 188, 'note you hear', { size: 14, tone: 'muted', anchor: 'start' }),
				...level('l1', 755),
				...level('l2', 700),
				...level('l3', 652),
				axis: segment(G.x, 370, G.x + G.w, 370, { width: 2 }),
				curve: plot(G, sample(G, heard, 400), { tone: 'accent', width: 3 }),
				dot: counter(sx(G, x), sy(G, f), { r: 6, tone: 'ink' }),
				w1: text(180, 392, 'coming', { size: 14, tone: 'muted' }),
				w2: text(400, 392, 'passing you', { size: 14, tone: 'muted' }),
				w3: text(620, 392, 'gone past', { size: 14, tone: 'muted' })
			}
		},
		metrics: { vs: '25 m/s', vo: '0 m/s', f: `${Math.round(f)} Hz` }
	};
}

// ── Step 6: a moving listener ───────────────────────────────────────────────
function listener(towards: boolean) {
	const f = towards ? 751 : 649;
	return {
		scene: {
			entities: {
				top: text(400, 35, 'a factory siren stands still: 700 Hz', { size: 18 }),
				...rings(170, 215, 0),
				you: counter(420, 215, { r: 22, style: 'person' }),
				youL: text(420, 262, 'you, on a scooter', { size: 15 }),
				go: towards
					? segment(400, 172, 345, 172, { arrow: 'end', width: 3, tone: 'blue' })
					: segment(440, 172, 488, 172, { arrow: 'end', width: 3, tone: 'blue' }),
				goL: text(420, 148, '25 m/s', { size: 15, tone: 'blue' }),
				work: panel(
					500,
					70,
					270,
					towards
						? [
								'$\\lambda$ is still 0.49 m',
								'you meet crests more often',
								"$f' = f\\frac{v + v_o}{v}$",
								'$= 700 \\times \\frac{368}{343} = 751$ Hz'
							]
						: [
								'$\\lambda$ is still 0.49 m',
								'you meet crests more slowly',
								"$f' = f\\frac{v - v_o}{v}$",
								'$= 700 \\times \\frac{318}{343} = 649$ Hz'
							],
					{ title: towards ? 'Riding towards it' : 'Riding away', size: 15, lineH: 32 }
				),
				bottom: text(400, 400, `you hear ${f} Hz`, { size: 20, tone: 'result' })
			}
		},
		metrics: { vs: '0 m/s', vo: '25 m/s', f: `${f} Hz` }
	};
}

const lesson: LessonInput = {
	id: 'doppler-effect',
	title: 'The Doppler effect: the passing siren',
	summary:
		'An ambulance races past and its siren drops from a high “eee” to a low “ooo”, yet the siren never changes its note. Watch the waves bunch up in front of it and spread out behind it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['travelling-waves', 'relative-velocity'],
	metrics: [
		{ key: 'vs', label: 'Siren speed' },
		{ key: 'vo', label: 'Your speed' },
		{ key: 'f', label: 'You hear' }
	],
	goals: [
		{
			text: 'Predict what you hear as a siren comes towards you and then goes away',
			step: 2
		},
		{
			text: 'See why the waves bunch up in front of a moving source and spread out behind it',
			step: 3
		},
		{ text: "Show that a source moving towards you gives $f' = f\\frac{v}{v - v_s}$", step: 4 },
		{ text: 'Follow the note you hear as a siren drives past you', step: 5 },
		{
			text: 'Find the note heard by a listener who moves towards or away from a source',
			step: 6
		}
	],
	steps: [
		{
			short: 'The passing siren',
			chapter: 'problem',
			title: 'Why does the siren’s note drop?',
			body: [
				'You wait at the side of a road. An ambulance races towards you at <b>25 m/s</b> (90 km/h), its siren sounding a steady <b>700 Hz</b>. As it comes, the siren sounds high. The moment it passes you, the note drops.',
				'The siren itself never changes: the paramedics inside hear 700 Hz all the time. So what do you hear, and why is it different?'
			],
			callout: {
				kind: 'concept',
				text: 'We take the air to be still, and sound to travel through it at 343 m/s, as at 20 °C.'
			},
			changes: ['+ road and ambulance', '+ you, at the roadside', '+ the questions'],
			metrics: { vs: '25 m/s', vo: '0 m/s', f: '?' },
			scene: { entities: roadside(false) }
		},
		{
			short: 'Coming and going',
			chapter: 'predict',
			title: 'What does the siren sound like?',
			body: [
				'The ambulance keeps a steady 25 m/s. While it drives towards you, and then away from you, what do you hear?'
			],
			revealBody: [
				'While it comes, you hear a <b>steady higher note</b>, about 755 Hz. It does not keep rising. As it passes, the note falls quickly, and as it drives away you hear a <b>steady lower note</b>, about 652 Hz.',
				'This change of frequency, caused by motion, is called the <b>Doppler effect</b>, after Christian Doppler, who first explained it in 1842.'
			],
			changes: ['~ (after you answer) the two notes and the answer'],
			metrics: { vs: '25 m/s', vo: '0 m/s', f: '?' },
			predict: {
				question: 'As the ambulance comes and then goes, you hear…',
				choices: [
					{
						text: '700 Hz all the time: it only gets louder, then softer',
						hint: 'Listen to a real siren go past: the note drops. Something about the motion changes the frequency, not only the loudness.'
					},
					{
						text: 'a note that rises higher and higher as it gets closer',
						hint: 'The ambulance keeps the same speed, so whatever it does to the note stays the same until it passes.'
					},
					{
						text: 'a steady higher note while it comes, then a steady lower note as it goes',
						correct: true
					},
					{
						text: 'a lower note while it comes, because the sound has further to travel',
						hint: 'How far the sound travels changes how long it takes to arrive, not how often the crests arrive.'
					}
				]
			},
			scene: { entities: roadside(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: roadside(true) },
							metrics: { vs: '25 m/s', vo: '0 m/s', f: '755 Hz, then 652 Hz' }
						}
					: {}
		},
		{
			short: 'Bunched-up waves',
			chapter: 'explore',
			title: 'The waves bunch up in front',
			body: [
				'Each ring is one crest of the siren’s sound, spreading out at 343 m/s from the place where the siren was when it sent it. Drag the speed.',
				'When the siren stands still, the rings share one centre and the crests are 0.49 m apart everywhere. When it moves, it <b>chases its own waves</b> in front and runs away from them behind. Ahead, the crests are squashed closer together: a shorter wavelength, so a <b>higher note</b>. Behind, they are stretched: a lower note.'
			],
			callout: {
				kind: 'warn',
				text: 'The siren never changes: it always sends out 700 crests a second, and each crest travels at 343 m/s. Only the spacing of the crests in the air changes. The note is higher ahead because the crests are closer together, not because they move faster, and not because the sound is louder.'
			},
			changes: [
				'− road and ambulance',
				'+ the rings from the moving siren',
				'+ the two listeners',
				'+ speed slider'
			],
			metrics: bunching(VS).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'vs',
						label: 'Siren speed (m/s)',
						min: 0,
						max: 150,
						step: 25,
						value: 25,
						snaps: [0, 25, 50, 100, 150]
					}
				]
			},
			scene: bunching(VS).scene,
			live: (v) => bunching(Number(v.vs))
		},
		{
			short: 'How much higher?',
			chapter: 'derive',
			title: 'Working out the new frequency',
			body: [
				"Follow one period, $T = \\frac{1}{f}$. The first crest moves ahead a distance $vT$. Meanwhile the siren moves after it a distance $v_sT$, and then sends out the next crest. So the gap between the two crests is $\\lambda' = (v - v_s)T = \\frac{v - v_s}{f}$.",
				"Sound still moves at $v$, so the crests reach you at a frequency $f' = \\frac{v}{\\lambda'} = f\\frac{v}{v - v_s}$. Behind the siren the gap is $(v + v_s)T$, so $f' = f\\frac{v}{v + v_s}$."
			],
			callout: {
				kind: 'insight',
				text: 'The ambulance moves only 3.6 cm in each period, but the crests are only 49 cm apart, so that is a 7% squash: 755 Hz instead of 700 Hz. Your ear easily hears that as a different note.'
			},
			changes: ['− the rings', '+ one period, drawn to scale', '+ the working'],
			metrics: { vs: '25 m/s', vo: '0 m/s', f: both(VS) },
			scene: { entities: onePeriod() }
		},
		{
			short: 'It drives past',
			chapter: 'explore',
			title: 'The note as it passes you',
			body: [
				'Now drive the ambulance past you. Only the part of its velocity <b>towards you</b> squashes the waves you hear.',
				'Far away it comes almost straight at you: a steady 755 Hz. Close to you it is moving sideways, so less of its speed is towards you, and the note falls fast: <b>700 Hz exactly as it passes</b>. Then it drives away, and the note settles at 652 Hz.'
			],
			callout: {
				kind: 'tip',
				text: 'The nearer you stand to the road, the faster the note drops as it passes. We ignore the short time the sound takes to reach you.'
			},
			changes: [
				'− the strip of air and the working',
				'+ road seen from above',
				'+ graph of the note you hear',
				'+ position slider'
			],
			metrics: passing(-50).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'x', label: 'Ambulance position (m)', min: -100, max: 100, step: 10, value: -50 }
				]
			},
			scene: passing(-50).scene,
			live: (v) => passing(Number(v.x))
		},
		{
			short: 'You move instead',
			chapter: 'insight',
			title: 'Riding towards a siren',
			body: [
				'Now the siren stands still and <b>you</b> ride a scooter at 25 m/s. The rings are evenly spaced, 0.49 m apart, so the wavelength is not squashed.',
				"But riding towards the siren, you run into the crests. Relative to you they come at $v + v_o = 343 + 25 = 368$ m/s, so you meet more of them each second: $f' = f\\frac{v + v_o}{v} = 751$ Hz. Riding away, they catch you more slowly: 649 Hz."
			],
			callout: {
				kind: 'insight',
				text: 'At the same 25 m/s, a moving siren gives 755 Hz but a moving listener gives 751 Hz. For sound they are not quite the same, because the waves travel through the air, and what counts is how each one moves through it.'
			},
			changes: [
				'− the road and graph',
				'+ a siren standing still',
				'+ you, moving',
				'+ towards / away switch'
			],
			metrics: listener(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'dir',
				label: 'You ride',
				value: 'towards',
				options: [
					{ value: 'towards', label: 'Towards the siren' },
					{ value: 'away', label: 'Away from the siren' }
				]
			},
			scene: listener(true).scene,
			live: (v) => listener(String(v.dir) !== 'away')
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				"<ul class=\"takeaways\"><li>A source moving through the air <b>squashes the waves ahead</b> of it and stretches them behind. Its own frequency never changes.</li><li>Source moving towards you: $f' = f\\frac{v}{v - v_s}$; away: $f' = f\\frac{v}{v + v_s}$.</li><li>You moving towards the source: $f' = f\\frac{v + v_o}{v}$; away: $f' = f\\frac{v - v_o}{v}$.</li><li>Coming closer: higher note. Going away: lower note. At a steady speed each note stays steady.</li><li>Only the part of the velocity along the line to the listener counts.</li></ul>"
			],
			callout: {
				kind: 'next',
				text: 'Next module: electric fields and circuits. Much later, the Doppler effect for light shows that distant galaxies are rushing away from us.'
			},
			changes: ['− the scooter', '+ the moving siren’s rings', '+ recap card'],
			metrics: { vs: '25 m/s', vo: '0 m/s', f: both(VS) },
			scene: {
				entities: {
					top: text(220, 45, 'siren moving right →', { size: 16 }),
					...rings(230, 225, 100),
					rules: panel(
						400,
						50,
						370,
						[
							"Towards you: $f' = f\\frac{v}{v - v_s}$",
							"Away: $f' = f\\frac{v}{v + v_s}$",
							"You move: $f' = f\\frac{v \\pm v_o}{v}$",
							'Closer: higher; away: lower',
							'The source’s note never changes'
						],
						{ title: 'Rules', size: 16, lineH: 32 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'An ambulance drives <b>away</b> from you. Compared with when it stands still, the sound waves reaching you have…',
			choices: [
				{ text: 'a shorter wavelength and a higher note' },
				{ text: 'a longer wavelength and a lower note', correct: true },
				{ text: 'the same wavelength, but a lower note' },
				{ text: 'a longer wavelength, but the same note' }
			],
			explain:
				'The siren runs away from the crests it sends back towards you, so they are stretched further apart: a longer wavelength, a lower frequency.'
		},
		{
			kind: 'number',
			question:
				'A 600 Hz siren comes straight towards you at 43 m/s. Sound travels at 343 m/s. What frequency do you hear?',
			answer: 686,
			tolerance: 1,
			unit: 'Hz',
			explain: "$f' = f\\dfrac{v}{v - v_s} = 600 \\times \\dfrac{343}{300} = 686$ Hz."
		}
	]
};

export default lesson;
