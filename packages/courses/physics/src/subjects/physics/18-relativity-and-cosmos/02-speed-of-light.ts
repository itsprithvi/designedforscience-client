import type { Entity } from '@dfs/engine';
import {
	card,
	circle,
	counter,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-relativity-and-cosmos/02-speed-of-light.md
 * No physics kit yet: the spaceship is a `polygon` hull with a window
 * `counter`, the torch beam a thick accent `segment`, and Michelson and
 * Morley's interferometer is built from `counter`, `segment`s and `rect`s.
 * Ids stay fixed (ship*, beam*, f0…f4) so things slide between steps.
 *
 * c = 3.00 × 10⁸ m/s. Speed bars: 270 scene units per c.
 */

type Entities = Record<string, Entity>;

const C_BAR = 270;
const sci = (v: number) => `${v.toFixed(2)} × 10⁸ m/s`;

/** A spaceship centred at (cx, cy); s scales it. */
function ship(cx: number, cy: number, s = 1, prefix = 'ship'): Entities {
	const p = (dx: number, dy: number) => [cx + dx * s, cy + dy * s];
	return {
		[prefix]: polygon(
			[
				...p(-60, -18),
				...p(-75, -34),
				...p(-40, -18),
				...p(35, -18),
				...p(60, 0),
				...p(35, 18),
				...p(-40, 18),
				...p(-75, 34),
				...p(-60, 18)
			],
			{ tone: 'blue', fill: 0.15 }
		),
		[`${prefix}Win`]: counter(cx + 15 * s, cy, { r: 6 * s, tone: 'blue' })
	};
}

/** Torch beam from the nose of a ship at (cx, cy) to x2. */
function beam(cx: number, cy: number, x2: number, s = 1): Entities {
	return {
		beam: segment(cx + 64 * s, cy, x2, cy, { width: 4, arrow: 'end', tone: 'accent' })
	};
}

/** Velocity arrow over a ship at (cx, cy): 200 units per c. */
function shipArrow(cx: number, cy: number, v: number): Entities {
	const len = Math.max(1, v * 200);
	return {
		shipV: segment(cx - 60, cy - 50, cx - 60 + len, cy - 50, {
			width: 3,
			arrow: 'end',
			alpha: v > 0 ? 1 : 0
		}),
		shipVL: text(cx - 60, cy - 72, v > 0 ? `ship: ${v}c` : 'ship: at rest', {
			size: 16,
			anchor: 'start'
		})
	};
}

/** You, on Earth: a stick figure with feet on the ground at (x, 380). */
function earthling(x: number): Entities {
	return {
		ground: segment(20, 380, 780, 380, { width: 2.5 }),
		pHead: counter(x, 292, { r: 11, tone: 'ink' }),
		pBody: segment(x, 305, x, 350, { width: 3 }),
		pLeg1: segment(x, 350, x - 10, 378, { width: 3 }),
		pLeg2: segment(x, 350, x + 10, 378, { width: 3 }),
		pArm: segment(x, 320, x + 18, 335, { width: 3 }),
		pL: text(x, 405, 'you, on Earth', { size: 15, anchor: 'start', tone: 'muted' })
	};
}

/** Steps 1–2: the ship passing Earth. */
function torchScene(): Entities {
	return {
		...earthling(60),
		...ship(230, 200),
		...shipArrow(230, 200, 0.5),
		...beam(230, 200, 440),
		beamL: text(360, 230, 'light: $c$, on the ship', { size: 15, tone: 'accent' })
	};
}

// ── Step 2: three answers ──────────────────────────────────────────────────
const ANSWERS = ['4.50 × 10⁸ m/s', '3.00 × 10⁸ m/s', 'between the two'];
function answerCards(revealed: boolean): Entities {
	const out: Entities = {};
	ANSWERS.forEach((a, i) => {
		out[`c${i}`] = card(625, 150 + i * 72, a, {
			w: 270,
			h: 56,
			size: 18,
			tone: 'unknown',
			back: a,
			backTone: i === 1 ? 'result' : 'muted',
			flip: revealed ? 1 : 0
		});
	});
	return out;
}

function guess(revealed: boolean) {
	return {
		scene: { entities: { ...torchScene(), ...answerCards(revealed) } },
		metrics: {
			src: '0.5c',
			add: revealed ? sci(4.5) : '?',
			meas: revealed ? sci(3) : '?'
		}
	};
}

// ── Step 3: speed up the ship ──────────────────────────────────────────────
const BAR_X = 200;
function bars(v: number) {
	const add = 1 + v;
	const addW = add * C_BAR;
	return {
		scene: {
			entities: {
				...ship(200, 130),
				...shipArrow(200, 130, v),
				...beam(200, 130, 420),
				addB: rect(BAR_X, 210, addW, 34, { tone: 'error', fill: 0.3 }),
				addL: text(BAR_X - 10, 227, 'adding speeds', { size: 15, anchor: 'end', tone: 'error' }),
				addV: text(BAR_X + addW + 10, 227, add === 1 ? 'c' : `${Math.round(add * 10) / 10}c`, {
					size: 16,
					anchor: 'start',
					tone: 'error'
				}),
				measB: rect(BAR_X, 275, C_BAR, 34, { tone: 'result', fill: 0.3 }),
				measL: text(BAR_X - 10, 292, 'measured', { size: 15, anchor: 'end', tone: 'result' }),
				measV: text(BAR_X + C_BAR + 10, 292, 'c', { size: 16, anchor: 'start', tone: 'result' }),
				scale: numberLine({
					x: BAR_X,
					y: 345,
					width: 2 * C_BAR,
					min: 0,
					max: 2,
					step: 0.5,
					labels: { 0: '0', 0.5: '0.5c', 1: 'c', 1.5: '1.5c', 2: '2c' }
				}),
				scaleL: text(470, 405, 'speed of the light, seen from Earth', { size: 15, tone: 'muted' })
			}
		},
		metrics: { src: `${v}c`, add: sci(3 * add), meas: sci(3) }
	};
}

// ── Step 4: Michelson and Morley ───────────────────────────────────────────
type Case = 'ether' | 'seen';
const GAP = 48;
function interferometer(k: Case) {
	const shift = k === 'ether' ? 0.4 : 0;
	const stripes: Entities = {};
	for (let i = 0; i < 5; i++)
		stripes[`f${i}`] = rect(484 + (i + shift) * GAP, 114, 20, 82, { tone: 'accent', fill: 0.55 });
	return {
		scene: {
			entities: {
				head: text(
					400,
					40,
					k === 'ether' ? 'If light moved through an ether' : 'What Michelson and Morley saw',
					{ size: 20 }
				),
				lamp: counter(60, 300, { r: 12, tone: 'accent' }),
				lampL: text(60, 335, 'lamp', { size: 14, tone: 'muted' }),
				bIn: segment(74, 300, 200, 300, { width: 2.5, tone: 'accent' }),
				bAlong: segment(200, 300, 374, 300, { width: 2.5, tone: 'accent', arrow: 'both' }),
				bAcross: segment(200, 300, 200, 126, { width: 2.5, tone: 'accent', arrow: 'both' }),
				bOut: segment(200, 300, 200, 372, { width: 2.5, tone: 'accent', arrow: 'end' }),
				split: segment(184, 316, 216, 284, { width: 4, tone: 'blue' }),
				mirA: segment(380, 275, 380, 325, { width: 6, tone: 'blue' }),
				mirB: segment(175, 120, 225, 120, { width: 6, tone: 'blue' }),
				alongL: text(290, 280, 'along', { size: 14, tone: 'muted' }),
				acrossL: text(212, 210, 'across', { size: 14, anchor: 'start', tone: 'muted' }),
				eye: counter(200, 388, { r: 9, tone: 'ink' }),
				eyeL: text(186, 390, 'eye', { size: 14, anchor: 'end', tone: 'muted' }),
				earthV: segment(250, 372, 380, 372, { width: 3, arrow: 'end', tone: 'blue' }),
				earthL: text(315, 400, 'Earth moves at 30 km/s', { size: 14, tone: 'blue' }),
				winT: text(615, 90, 'stripes where the beams meet', { size: 15 }),
				win: rect(470, 110, 290, 90, { tone: 'ink', fill: 0 }),
				...stripes,
				mark: segment(590, 104, 590, 206, { width: 2, dashed: true }),
				work: panel(
					470,
					240,
					290,
					['Earth’s speed: 30 km/s', 'Ether idea: stripes shift 0.4', 'Measured: less than 0.02'],
					{ size: 16, highlight: k === 'ether' ? 1 : 2 }
				)
			}
		},
		metrics: { src: '30 km/s (Earth)', add: 'c ± 30 km/s', meas: 'c, every way' }
	};
}

// ── Step 6: one flash, two spheres ─────────────────────────────────────────
function spheres(revealed: boolean) {
	const lines = [
		'light has gone 300 m',
		'the ship has moved 150 m',
		'each: the light is 300 m from me'
	];
	return {
		scene: {
			entities: {
				station: counter(250, 250, { r: 9, tone: 'blue' }),
				stationL: text(250, 275, 'Earth', { size: 14, tone: 'blue' }),
				...ship(310, 250, 0.3),
				sE: circle(250, 250, 120, { tone: 'blue' }),
				sS: circle(310, 250, 120, { tone: 'accent', dashed: true }),
				sEL: text(250, 100, 'Earth: the light is a sphere around me', { size: 15, tone: 'blue' }),
				sSL: text(310, 400, 'ship: no, around me', { size: 15, tone: 'accent' }),
				work: panel(
					470,
					120,
					305,
					revealed ? [...lines, 'so their rulers and clocks disagree'] : lines,
					{
						title: '1.0 μs after the flash',
						size: 16,
						...(revealed ? { highlight: 3 } : {})
					}
				)
			}
		},
		metrics: { src: '0.5c', add: '—', meas: sci(3) }
	};
}

const lesson: LessonInput = {
	id: 'speed-of-light',
	title: 'Light’s speed is the same for everyone',
	summary:
		'A spaceship flying at half the speed of light switches on its torch. Speeds should add, so Earth should see the light go 1.5 times faster. It doesn’t.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['frames-of-reference', 'electromagnetic-waves'],
	metrics: [
		{ key: 'src', label: 'Light source moving' },
		{ key: 'add', label: 'Adding speeds says' },
		{ key: 'meas', label: 'Light measured at' }
	],
	goals: [
		{ text: 'Predict the speed of light from a moving torch, measured from Earth', step: 2 },
		{ text: 'See that adding speeds fails for light at every speed of the source', step: 3 },
		{
			text: 'Explain why Maxwell’s laws and the principle of relativity together demand the same $c$ for everyone',
			step: 5
		},
		{ text: 'Conclude that moving watchers must disagree about distances and times', step: 6 }
	],
	steps: [
		{
			short: 'A torch on a spaceship',
			chapter: 'problem',
			title: 'How fast is the torch’s light?',
			body: [
				'In the last lesson, speeds added up: throw a ball forward at 20 m/s from a train doing 30 m/s, and the platform sees it go 50 m/s.',
				'Now a spaceship flies past Earth at half the speed of light, $0.5c$, where $c = 3.00 \\times 10^8$ m/s. The astronaut shines a torch forward and measures the light: $3.00 \\times 10^8$ m/s. <b>How fast is that light, measured from Earth?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'No spaceship goes this fast yet, but particles in accelerators do. The question can be tested.'
			},
			changes: ['+ a spaceship at half the speed of light', '+ its torch beam', '+ you, on Earth'],
			metrics: { src: '0.5c', add: '?', meas: '?' },
			scene: {
				entities: {
					...torchScene(),
					q: text(625, 230, 'from Earth: ?', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Add the speeds?',
			chapter: 'predict',
			title: 'What does Earth measure?',
			body: [
				'The torch’s light leaves the ship at $3.00 \\times 10^8$ m/s, and the ship moves at $1.50 \\times 10^8$ m/s. What speed does Earth measure for the light?'
			],
			revealBody: [
				'Earth measures <b>$3.00 \\times 10^8$ m/s</b>: exactly the same as the astronaut. The ship’s speed adds nothing.',
				'This has been tested many times. In 1964 at CERN, particles flying at 99.975% of the speed of light gave off flashes of light. The flashes still travelled at $3.00 \\times 10^8$ m/s, not almost twice that.'
			],
			callout: {
				kind: 'warn',
				text: 'Light from a moving torch is not faster. The speed of light in empty space doesn’t depend on how fast the torch moves, or how fast you move.'
			},
			changes: [
				'− the question mark',
				'+ three possible answers',
				'~ (after you answer) the cards flip'
			],
			metrics: guess(false).metrics,
			predict: {
				question: 'From Earth, the light travels at…',
				choices: [
					{
						text: '4.50 × 10⁸ m/s: add the two speeds, as for a ball on a train',
						hint: 'That rule works for balls and trains. Light is different: measurements of light from very fast particles never find it faster.'
					},
					{ text: '3.00 × 10⁸ m/s, the same as on the ship', correct: true },
					{
						text: 'a bit more than 3.00 × 10⁸ m/s: the ship gives the light a small push',
						hint: 'Measurements find no push at all, not even a small one. The light’s speed is exactly the same.'
					}
				]
			},
			scene: guess(false).scene,
			live: ({ revealed }) => guess(revealed === true)
		},
		{
			short: 'Faster ship?',
			chapter: 'explore',
			title: 'Speed up the ship',
			body: [
				'Drag the ship’s speed from 0 up to $0.9c$. Adding speeds says the light should go faster and faster: up to $1.9c$.',
				'But the measured speed never moves. Whether the torch stands still or races along at $0.9c$, its light goes at <b>exactly $c$</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The ship sees its light leave at $c$, and Earth sees the same light go at $c$. Both are right at once, for every speed of the ship.'
			},
			changes: ['− cards', '+ a speed slider', '+ bars: adding speeds and measured'],
			metrics: bars(0.5).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'v', label: 'Ship’s speed (× c)', min: 0, max: 0.9, step: 0.1, value: 0.5 }
				]
			},
			scene: bars(0.5).scene,
			live: (v) => bars(Math.round(Math.max(0, Math.min(0.9, Number(v.v))) * 10) / 10)
		},
		{
			short: 'Looking for the ether',
			chapter: 'explore',
			title: 'Racing light along and across Earth’s motion',
			body: [
				'In the 1880s, people thought light was a wave in an invisible “ether” filling space. Earth moves through it at 30 km/s, so light should go a little slower against the ether wind and faster with it, as sound does in wind.',
				'Michelson and Morley split a beam in two: one half went along Earth’s motion and back, the other across and back. Where they met, they made bright and dark stripes (interference). <b>Switch between the two cases.</b> The ether idea said turning the apparatus would shift the stripes by 0.4 of a stripe. They saw less than 0.02: <b>no shift</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Light went at the same speed along Earth’s motion and across it. There is no ether wind to measure.'
			},
			changes: [
				'− ship and bars',
				'+ Michelson and Morley’s apparatus',
				'+ the stripes, and a switch: ether idea or 1887 result'
			],
			metrics: interferometer('ether').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Show',
				value: 'ether',
				options: [
					{ value: 'ether', label: 'Ether idea' },
					{ value: 'seen', label: '1887 result' }
				]
			},
			scene: interferometer('ether').scene,
			live: (v) => interferometer(String(v.k) === 'seen' ? 'seen' : 'ether')
		},
		{
			short: 'Why must it be?',
			chapter: 'derive',
			title: 'Two ideas that force the same $c$',
			body: [
				'In the electromagnetic waves lesson, Maxwell’s laws gave the speed of light from two numbers, $\\mu_0$ and $\\varepsilon_0$, measured with magnets and charges. Nothing in them says how fast the lab is moving.',
				'In the last lesson you saw that the laws of physics are <b>the same in every steady frame</b>. So Maxwell’s laws work on the ship too, and they give the astronaut the same $c$. Both ideas together demand it: <b>every steady watcher measures the same speed of light</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'In 1905 Einstein made these his two starting points (postulates): the laws of physics are the same in every inertial frame, and light in empty space goes at $c$ for every inertial watcher.'
			},
			changes: [
				'− apparatus',
				'+ working: Maxwell’s $c$ and the principle of relativity',
				'+ two labs, one $c$'
			],
			metrics: { src: 'any', add: '—', meas: 'c for everyone' },
			scene: {
				entities: {
					work: panel(
						60,
						40,
						680,
						[
							'Maxwell: $c = 1/\\sqrt{\\mu_0 \\varepsilon_0}$',
							'$= 1/\\sqrt{(4\\pi \\times 10^{-7})(8.85 \\times 10^{-12})} = 3.00 \\times 10^8$ m/s',
							'$\\mu_0$, $\\varepsilon_0$ come from magnets and charges: no lab speed in them',
							'Last lesson: the laws are the same in every steady frame',
							'So every steady watcher measures the same $c$'
						],
						{ size: 17, highlight: 4, lineH: 40 }
					),
					labE: card(225, 360, 'lab on Earth: $c$', { w: 270, h: 56, size: 18, tone: 'blue' }),
					labS: card(575, 360, 'lab on the ship: $c$', {
						w: 270,
						h: 56,
						size: 18,
						tone: 'blue'
					})
				}
			}
		},
		{
			short: 'Something must give',
			chapter: 'predict',
			title: 'One flash, two centres',
			body: [
				'The flash spreads out at $c$. After 1.0 μs, Earth measures the light 300 m away in every direction, so it is a sphere centred on Earth. But the ship measures the same light going at $c$ too, so for the ship it is a sphere centred on the ship, 150 m away. <b>Both are right. What has to give?</b>'
			],
			revealBody: [
				'Speed is distance ÷ time. If two watchers moving past each other measure the same speed for the same light, they must <b>measure distances and times differently</b>. They even disagree about whether two far-apart events happen at the same moment.',
				'Their rulers and clocks don’t agree. The next two lessons work out exactly how: moving clocks run slow, and moving rulers shrink.'
			],
			changes: [
				'− panel and cards',
				'+ one flash, seen as two spheres',
				'~ (after you answer) the conclusion'
			],
			metrics: spheres(false).metrics,
			predict: {
				question: 'Earth and the ship both measure the flash going at $c$. That means…',
				choices: [
					{
						text: 'one of them has measured wrong',
						hint: 'Each measured carefully in their own frame, and all experiments agree with both. Neither is the true frame (last lesson).'
					},
					{
						text: 'light slows down for the moving ship',
						hint: 'Step 2 showed the opposite: the speed of light is the same for every watcher.'
					},
					{ text: 'they must measure distances and times differently', correct: true },
					{
						text: 'the flash makes two separate spheres of light',
						hint: 'There is one flash and one light. The two watchers describe the same light differently.'
					}
				]
			},
			scene: spheres(false).scene,
			live: ({ revealed }) => spheres(revealed === true)
		},
		{
			short: 'Adding speeds, properly',
			chapter: 'technique',
			title: 'Einstein’s rule for adding speeds',
			body: [
				"Speeds do combine, but by a rule Einstein found: $u = (u' + v)/(1 + u'v/c^2)$, where $u'$ is the speed on the ship and $v$ is the ship’s speed. For a ball and a train, $u'v/c^2$ is about $10^{-14}$, so the old rule $u = u' + v$ is right to 13 decimal places.",
				"Now put in light, $u' = c$: $u = (c + v)/(1 + v/c) = c$. Whatever the ship’s speed, light comes out at $c$. And two speeds below $c$, like $0.5c$ and $0.5c$, always combine to <b>less than $c$</b>."
			],
			callout: {
				kind: 'tip',
				text: 'Check a rule by its extremes: slow things must give the everyday answer, and light must give $c$. Einstein’s rule passes both.'
			},
			changes: ['− spheres', '+ Einstein’s rule', '+ table: three examples'],
			metrics: { src: 'any', add: 'Einstein’s rule', meas: 'c' },
			scene: {
				entities: {
					rule: text(400, 95, "$u = \\dfrac{u' + v}{1 + u'v/c^2}$", { size: 28 }),
					tab: table(
						125,
						180,
						[
							['', "$u'$", '$v$', 'add', 'Einstein'],
							['ball from a train', '20 m/s', '30 m/s', '50 m/s', '50 m/s'],
							['probe from a rocket', '$0.5c$', '$0.5c$', '$c$', '$0.8c$'],
							['light from a rocket', '$c$', '$0.5c$', '$1.5c$', '$c$']
						],
						{ colW: [190, 110, 110, 110, 110], rowH: 46, size: 17, highlightRow: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				"<ul class=\"takeaways\"><li>Light in empty space goes at <b>$c = 3.00 \\times 10^8$ m/s for every watcher</b>, however fast the torch or the watcher moves.</li><li>Adding speeds, $u = u' + v$, fails for light; experiments from Michelson and Morley to CERN agree.</li><li>Maxwell’s laws give $c$, and the laws are the same in every steady frame, so <b>$c$ must be the same</b>.</li><li>So watchers moving past each other must <b>disagree about distances and times</b>.</li><li>Einstein’s rule $u = (u' + v)/(1 + u'v/c^2)$ never gives more than $c$.</li></ul>"
			],
			callout: {
				kind: 'next',
				text: 'Next: a clock made of light shows how much a moving clock slows down.'
			},
			changes: ['− table', '+ the ship again', '+ recap card'],
			metrics: { src: 'any', add: '—', meas: 'c for everyone' },
			scene: {
				entities: {
					...ship(130, 180, 0.8),
					...beam(130, 180, 320, 0.8),
					cS: text(190, 225, '$c$ on the ship', { size: 16, tone: 'accent' }),
					cE: text(190, 255, '$c$ from Earth', { size: 16, tone: 'accent' }),
					rules: panel(
						350,
						50,
						425,
						[
							'$c$ is the same for every steady watcher',
							'Adding speeds fails for light',
							'No ether wind: same $c$ every way',
							'Same laws + Maxwell’s $c$ → same $c$',
							'So distances and times differ'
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
				'A ship moving at $0.5c$ fires a probe forward at $0.5c$ (measured on the ship). Using Einstein’s rule, how fast is the probe, measured from Earth, in units of $c$?',
			answer: 0.8,
			tolerance: 0.001,
			explain: '$u = \\frac{0.5c + 0.5c}{1 + 0.5 \\times 0.5} = \\frac{c}{1.25} = 0.8c$, not $c$.'
		},
		{
			kind: 'choice',
			question:
				'A car drives at 30 m/s with its headlights on. Someone at the roadside measures the headlights’ light at…',
			choices: [
				{ text: '$c + 30$ m/s' },
				{ text: '$c - 30$ m/s' },
				{ text: '$c$ exactly', correct: true },
				{ text: '$c$ only if the car stops' }
			],
			explain: 'Light in empty space goes at $c$ for every watcher, however fast the source moves.'
		}
	]
};

export default lesson;
