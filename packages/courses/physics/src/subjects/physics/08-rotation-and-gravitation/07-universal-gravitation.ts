import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/08-rotation-and-gravitation/07-universal-gravitation.md
 * No physics kit yet: planets are filled circles, the 1 kg coconut is a teal
 * counter, Asha and the people are person counters, ships are polygons;
 * forces are arrowed segments pointing at the other mass's centre.
 * Persistent ids: earth, moon, coco (the 1 kg mass) with cocoF/cocoL (arrow,
 * label) and dA/dL (distance line), law/work panels.
 *
 * G = 6.67 × 10⁻¹¹ N m²/kg², Earth 6.0 × 10²⁴ kg, R = 6400 km. Pull on 1 kg at
 * n Earth radii: 9.8 / n² (2R → 2.45 N, 3R → 1.09 N, 60R → 0.00272 N). Moon:
 * v = 2π × 3.84 × 10⁸ / (27.3 × 86 400) = 1023 m/s, v²/r = 0.00272 m/s².
 */

type Entities = Record<string, Entity>;

const G0 = 9.8; // N on 1 kg at the surface
const R_KM = 6400;
const pull = (n: number) => G0 / (n * n);
/** "9.8 N", "2.45 N", "0.80 N" */
const newtons = (f: number) => `${f >= 9.5 ? f.toFixed(1) : f.toFixed(2)} N`;
/** "6400 km", "12 800 km" (a space between thousands from five digits on). */
function km(n: number) {
	const v = Math.round(n * R_KM);
	const s = String(v);
	return `${v >= 10000 ? `${s.slice(0, -3)} ${s.slice(-3)}` : s} km`;
}
/** "2R", "1.5R" */
const radii = (n: number) => `${n}R`;

/** A 1 kg mass n radii from an Earth at (cx, cy) of radius rp, pulled towards it. */
function mass(
	id: string,
	cx: number,
	cy: number,
	rp: number,
	n: number,
	scale: number,
	show: boolean,
	lbl?: string
): Entities {
	const x = cx + n * rp;
	const out: Entities = {
		[id]: counter(x, cy, { r: 10, tone: 'teal' })
	};
	if (show) {
		const len = pull(n) * scale;
		out[`${id}F`] = segment(x - 10, cy, x - 10 - len, cy, {
			width: 3,
			arrow: 'end',
			tone: 'error'
		});
		out[`${id}L`] = text(x + 4, cy - 30, lbl ?? newtons(pull(n)), {
			size: 16,
			tone: 'error',
			anchor: 'start'
		});
	} else out[`${id}L`] = text(x + 4, cy - 30, '?', { size: 24, tone: 'unknown', anchor: 'start' });
	return out;
}

const metricsOf = (m1: string, m2: string, r: string, F: string) => ({ m1, m2, r, F });
const EARTH_M = '6.0 × 10²⁴ kg';

// ── Step 1: a falling coconut ───────────────────────────────────────────────
const step1: Entities = {
	earth: circle(150, 250, 80, { tone: 'blue', filled: true, label: 'Earth' }),
	rad: segment(150, 250, 230, 250, { width: 2, tone: 'muted' }),
	radL: text(190, 270, '6400 km', { size: 15, tone: 'muted' }),
	coco: counter(150, 150, { r: 10, tone: 'teal' }),
	cocoT: text(150, 118, 'coconut, 1 kg', { size: 15, tone: 'muted' }),
	cocoF: segment(150, 160, 150, 160 + 9.8 * 8, { width: 3, arrow: 'end', tone: 'error' }),
	cocoL: text(162, 205, '9.8 N', { size: 16, tone: 'error', anchor: 'start' }),
	moon: circle(700, 250, 20, { tone: 'muted', filled: true, label: 'Moon' }),
	moonQ: text(655, 250, '?', { size: 28, tone: 'unknown' }),
	dA: segment(150, 390, 700, 390, { width: 1.5, arrow: 'both', tone: 'muted' }),
	dL: text(425, 412, '384 000 km = 60 × 6400 km (not to scale)', { size: 15, tone: 'muted' }),
	q1: text(500, 80, 'Does the same pull reach the Moon?', { size: 20 }),
	q2: text(500, 115, 'How strong is it there?', { size: 20, tone: 'unknown' })
};

// ── Step 2: twice as far ────────────────────────────────────────────────────
function twiceAsFar(revealed: boolean) {
	return {
		scene: {
			entities: {
				earth: circle(120, 240, 80, { tone: 'blue', filled: true }),
				...mass('coco', 120, 240, 80, 1, 8, true),
				...mass('m2', 120, 240, 80, 2, 8, revealed),
				dA: segment(120, 345, 280, 345, { width: 1.5, arrow: 'both', tone: 'muted' }),
				dL: text(200, 367, '12 800 km from the centre (2 × 6400 km)', {
					size: 15,
					tone: 'muted'
				}),
				t1: text(590, 190, 'Ground: 9.8 N on 1 kg', { size: 20 }),
				t2: text(590, 240, revealed ? '9.8 ÷ 4 = 2.45 N' : 'Twice as far: ? N', {
					size: 20,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: metricsOf('?', '1 kg', km(2), revealed ? newtons(pull(2)) : '?')
	};
}

// ── Step 3: farther and farther ─────────────────────────────────────────────
const GF: Frame = { x: 450, y: 60, w: 300, h: 300, xmin: 0, xmax: 6, ymin: 0, ymax: 10 };
const EX = 80;
const EY = 230;
const ER = 50;

function farEntities(n: number): Entities {
	return {
		earth: circle(EX, EY, ER, { tone: 'blue', filled: true }),
		...mass('coco', EX, EY, ER, n, 6, true),
		dA: segment(EX, EY + 60, EX + n * ER, EY + 60, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dL: text(EX + (n * ER) / 2 + 10, EY + 82, `${km(n)} (${radii(n)})`, {
			size: 15,
			tone: 'muted'
		})
	};
}

function farther(n: number) {
	const f = pull(n);
	return {
		scene: {
			entities: {
				...farEntities(n),
				graph: axes(GF, {
					xstep: 1,
					ystep: 2,
					xlabel: 'distance (Earth radii)',
					ylabel: 'pull on 1 kg (N)'
				}),
				curve: plot(
					GF,
					sample(GF, (x) => pull(x), 100, 1, 6),
					{ tone: 'error' }
				),
				now: point(GF, n, f, { tone: 'result', guides: true }),
				read: text(650, 95, `${radii(n)} → ${newtons(f)}`, { size: 20, tone: 'result' })
			}
		},
		metrics: metricsOf('?', '1 kg', km(n), newtons(f))
	};
}

// ── Step 6: who pulls whom ──────────────────────────────────────────────────
function asha(revealed: boolean) {
	const out: Entities = {
		earth: circle(400, 335, 85, { tone: 'blue', filled: true }),
		asha: counter(400, 222, { r: 26, style: 'person', tone: 'given' }),
		ashaT: text(400, 180, 'Asha, 50 kg', { size: 16, tone: 'muted' }),
		ashaF: segment(445, 200, 445, 260, { width: 3, arrow: 'end', tone: 'error' }),
		ashaL: text(457, 230, '490 N', { size: 16, tone: 'error', anchor: 'start' }),
		q1: text(40, 80, 'The Earth pulls Asha down with 490 N.', { size: 18, anchor: 'start' }),
		q2: text(40, 115, 'How hard does she pull the Earth?', {
			size: 18,
			anchor: 'start',
			tone: revealed ? 'muted' : 'unknown'
		})
	};
	if (revealed) {
		out.earthF = segment(400, 335, 400, 275, { width: 3, arrow: 'end', tone: 'error' });
		out.earthL = text(412, 305, '490 N', { size: 16, tone: 'error', anchor: 'start' });
		out.work = panel(
			545,
			180,
			225,
			[
				'Asha: $a = \\dfrac{490}{50}$',
				'$= 9.8\\ \\text{m/s}^2$',
				'Earth: $a = \\dfrac{490}{6.0 \\times 10^{24}}$',
				'$= 8.2 \\times 10^{-23}\\ \\text{m/s}^2$'
			],
			{ size: 16, highlight: 3 }
		);
	} else out.earthL = text(420, 300, '?', { size: 26, tone: 'unknown' });
	return {
		scene: { entities: out },
		metrics: metricsOf(EARTH_M, '50 kg', '6400 km', revealed ? '490 N' : '?')
	};
}

// ── Step 7: everything pulls ────────────────────────────────────────────────
type Pair = 'people' | 'ships' | 'moon';

const hull = (x0: number, x1: number) =>
	polygon([x0, 205, x1, 205, x1 - 16, 245, x0 + 16, 245], {
		tone: 'blue',
		fill: 0.5
	});

function pairs(key: Pair) {
	const dist = (x0: number, x1: number, label: string): Entities => ({
		dA: segment(x0, 310, x1, 310, { width: 1.5, arrow: 'both', tone: 'muted' }),
		dL: text((x0 + x1) / 2, 332, label, { size: 15, tone: 'muted' })
	});
	const card = (title: string, lines: string[]) =>
		panel(410, 130, 360, lines, { title, size: 16, highlight: 1 });
	if (key === 'people')
		return {
			scene: {
				entities: {
					pA: counter(130, 220, { r: 30, style: 'person', tone: 'given' }),
					pB: counter(290, 220, { r: 30, style: 'person', tone: 'teal' }),
					pAL: text(130, 275, '60 kg', { size: 16 }),
					pBL: text(290, 275, '60 kg', { size: 16 }),
					...dist(130, 290, '1 m'),
					work: card('Two people', [
						'$F = \\dfrac{6.67 \\times 10^{-11} \\times 60 \\times 60}{1^2}$',
						'$F = 2.4 \\times 10^{-7}$ N',
						'about the weight of one grain of sand'
					])
				}
			},
			metrics: metricsOf('60 kg', '60 kg', '1 m', '2.4 × 10⁻⁷ N')
		};
	if (key === 'ships')
		return {
			scene: {
				entities: {
					sA: hull(70, 190),
					sB: hull(230, 350),
					sAL: text(130, 180, '50 000 t', { size: 16 }),
					sBL: text(290, 180, '50 000 t', { size: 16 }),
					...dist(130, 290, '100 m'),
					work: card('Two ships', [
						'$F = \\dfrac{6.67 \\times 10^{-11} \\times (5.0 \\times 10^7)^2}{100^2}$',
						'$F = 17$ N',
						'the weight of a 1.7 kg bag of rice'
					])
				}
			},
			metrics: metricsOf('5.0 × 10⁷ kg', '5.0 × 10⁷ kg', '100 m', '17 N')
		};
	return {
		scene: {
			entities: {
				earth: circle(110, 230, 50, { tone: 'blue', filled: true }),
				earthT: text(110, 158, 'Earth', { size: 16 }),
				moon: circle(340, 230, 14, { tone: 'muted', filled: true }),
				moonT: text(340, 196, 'Moon', { size: 16 }),
				...dist(110, 340, '384 000 km (not to scale)'),
				work: card('Earth and Moon', [
					'$F = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24} \\times 7.4 \\times 10^{22}}{(3.84 \\times 10^8)^2}$',
					'$F = 2.0 \\times 10^{20}$ N',
					'the pull that keeps the Moon on its path'
				])
			}
		},
		metrics: metricsOf(EARTH_M, '7.4 × 10²² kg', '384 000 km', '2.0 × 10²⁰ N')
	};
}

const lesson: LessonInput = {
	id: 'universal-gravitation',
	title: 'Newton’s law of gravitation',
	summary:
		'The pull that drops a coconut from a palm tree also holds the Moon in the sky. Follow Newton’s test that proved it, and find the law that works for every pair of masses.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['newtons-second-law', 'mass-and-weight'],
	metrics: [
		{ key: 'm1', label: 'Mass 1' },
		{ key: 'm2', label: 'Mass 2' },
		{ key: 'r', label: 'Distance' },
		{ key: 'F', label: 'Force' }
	],
	goals: [
		{
			text: 'Predict that twice as far from the Earth’s centre gives a quarter of the pull',
			step: 2
		},
		{ text: 'See how the pull falls with distance: an inverse-square law', step: 3 },
		{ text: 'Follow Newton’s Moon test', step: 4 },
		{ text: 'Use $F = G\\dfrac{m_1 m_2}{r^2}$ to work out a pull', step: 5 },
		{ text: 'Know that both masses feel the same size of pull', step: 6 }
	],
	steps: [
		{
			short: 'A falling coconut',
			chapter: 'problem',
			title: 'Does the pull that drops a coconut reach the Moon?',
			body: [
				'A 1 kg coconut drops from a palm tree. The Earth pulls it down with 9.8 N: its weight.',
				'The Moon is 384 000 km away, and it goes round the Earth instead of flying off into space. Something must pull it. Newton asked: <b>is it the same pull that drops the coconut?</b> And if it is, how strong is it out there?'
			],
			callout: {
				kind: 'concept',
				text: 'Newton (1643–1727) is the scientist whose laws of motion you have already used. The newton, the unit of force, is named after him.'
			},
			changes: [
				'+ the Earth, with a 1 kg coconut',
				'+ the Moon, 384 000 km away',
				'+ the question'
			],
			metrics: metricsOf('?', '1 kg', '6400 km', '9.8 N'),
			scene: { entities: step1 }
		},
		{
			short: 'Twice as far',
			chapter: 'predict',
			title: 'Lift the coconut twice as far from the centre',
			body: [
				'Measure distance from the <b>centre</b> of the Earth. On the ground, the coconut is 6400 km from the centre, and the pull is 9.8 N.',
				'Now carry the same 1 kg up 6400 km, so it is 12 800 km from the centre: twice as far. How hard does the Earth pull it now?'
			],
			revealBody: [
				'<b>A quarter as hard</b>: 9.8 N ÷ 4 = 2.45 N. Twice as far from the centre gives one quarter of the pull.'
			],
			callout: {
				kind: 'warn',
				text: 'There is gravity in space. 6400 km up, the Earth still pulls every kilogram with 2.45 N. The pull gets weaker with distance, but it never switches off.'
			},
			changes: [
				'− the Moon',
				'~ the coconut sits on the ground with its 9.8 N pull',
				'+ a 1 kg mass twice as far from the centre',
				'~ (after you answer) + its 2.45 N arrow'
			],
			metrics: twiceAsFar(false).metrics,
			predict: {
				question: 'Twice as far from the centre, the pull on 1 kg is…',
				choices: [
					{
						text: '9.8 N: gravity is the same everywhere',
						hint: 'Then the Moon would be pulled as hard as a coconut. The pull does get weaker as you go out.'
					},
					{
						text: '4.9 N: half as much',
						hint: 'It falls faster than that. Think of the pull spreading out over a sphere: twice as far, four times the area.'
					},
					{ text: '2.45 N: a quarter as much', correct: true },
					{
						text: '0 N: there is no gravity up in space',
						hint: 'Gravity reaches far into space: it is what keeps the Moon going round the Earth.'
					}
				]
			},
			scene: twiceAsFar(false).scene,
			live: ({ revealed }) => twiceAsFar(revealed === true)
		},
		{
			short: 'Farther and farther',
			chapter: 'explore',
			title: 'The inverse-square law',
			body: [
				'Drag the slider to move the 1 kg mass out from the Earth. $R$ is the Earth’s radius, 6400 km.',
				'At 2R the pull is a quarter of 9.8 N. At 3R it is a ninth: 1.09 N. At 5R it is a twenty-fifth: 0.39 N. The pull goes as <b>one over the distance squared</b>, $F \\propto \\dfrac{1}{r^2}$. This is an <b>inverse-square law</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Every arrow is drawn to scale. Near the Earth the pull falls fast; far out it is small but never zero.'
			},
			changes: [
				'~ the Earth shrinks',
				'− the second mass',
				'+ graph of pull against distance',
				'+ distance slider'
			],
			metrics: farther(2).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'n', label: 'Distance (Earth radii)', min: 1, max: 6, step: 0.5, value: 2 }
				]
			},
			scene: farther(2).scene,
			live: (v) => farther(Number(v.n))
		},
		{
			short: 'The Moon test',
			chapter: 'derive',
			title: 'Newton’s Moon test',
			body: [
				'The Moon is 60 times as far from the Earth’s centre as the coconut. If gravity is inverse-square, each kilogram of Moon is pulled with $9.8 \\div 60^2 = 0.00272$ N, so the Moon should accelerate towards the Earth at <b>0.00272 m/s²</b>.',
				'Now measure it. The Moon goes once round its path in 27.3 days, at 1023 m/s. Anything moving in a circle accelerates towards the centre at $v^2/r$ (from circular motion): 0.00272 m/s². <b>They match.</b> The pull that drops the coconut is the pull that holds the Moon.'
			],
			callout: {
				kind: 'insight',
				text: 'The Moon is falling towards the Earth all the time. It moves sideways so fast that it keeps missing.'
			},
			changes: ['− graph and slider', '+ the Moon on its path, 60R away', '+ the Moon test'],
			metrics: metricsOf('?', '1 kg', '384 000 km', '0.00272 N'),
			scene: {
				entities: {
					earth: circle(165, 230, 14, { tone: 'blue', filled: true }),
					earthT: text(165, 268, 'Earth', { size: 15, tone: 'muted' }),
					path: circle(165, 230, 140, { dashed: true, tone: 'muted' }),
					moon: circle(305, 230, 9, { tone: 'muted', filled: true }),
					moonA: segment(294, 230, 264, 230, { width: 3, arrow: 'end', tone: 'error' }),
					moonAL: text(232, 260, '0.00272 m/s²', { size: 15, tone: 'error' }),
					moonV: segment(305, 219, 305, 165, { width: 3, arrow: 'end', tone: 'accent' }),
					moonVL: text(317, 190, '1023 m/s', { size: 15, tone: 'accent', anchor: 'start' }),
					scaleT: text(165, 410, 'not to scale', { size: 15, tone: 'muted' }),
					work: panel(
						400,
						70,
						370,
						[
							'$\\dfrac{9.8}{60^2} = 0.00272$ N on each kg',
							'Moon: $r = 3.84 \\times 10^8$ m',
							'once round in $T = 27.3$ days',
							'$v = \\dfrac{2\\pi r}{T} = 1023\\ \\text{m/s}$',
							'$a = \\dfrac{v^2}{r} = 0.00272\\ \\text{m/s}^2$ ✓'
						],
						{ title: 'Newton’s Moon test', size: 17, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'The law',
			chapter: 'derive',
			title: 'Gravity depends on both masses',
			body: [
				'Two coconuts weigh twice as much as one, so the pull grows with the small mass $m_2$. By Newton’s third law the coconut pulls the Earth just as hard, so the pull must grow with the Earth’s mass $m_1$ in the same way. Add the inverse square, and you get <b>Newton’s law of gravitation</b>:',
				'$F = G\\,\\dfrac{m_1 m_2}{r^2}$, where $G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2$ is the gravitational constant. With the Earth’s mass, $6.0 \\times 10^{24}$ kg, and its radius, $6.4 \\times 10^6$ m, it gives 9.8 N on a 1 kg coconut.'
			],
			callout: {
				kind: 'concept',
				text: 'Units: $\\dfrac{\\text{N m}^2}{\\text{kg}^2} \\times \\dfrac{\\text{kg} \\times \\text{kg}}{\\text{m}^2} = \\text{N}$. $G$ was first measured in 1798 by Henry Cavendish, with lead balls on a fine twisting wire. That is how we know the Earth’s mass.'
			},
			changes: [
				'− the Moon',
				'+ two masses pulling each other',
				'+ the law, checked on the coconut'
			],
			metrics: metricsOf(EARTH_M, '1 kg', '6400 km', '9.8 N'),
			scene: {
				entities: {
					earth: circle(140, 230, 60, { tone: 'blue', filled: true }),
					earthT: text(140, 312, '$m_1$', { size: 18, tone: 'accent' }),
					earthF: segment(200, 230, 255, 230, { width: 3, arrow: 'end', tone: 'error' }),
					earthL: text(228, 208, '$F$', { size: 18, tone: 'error' }),
					coco: counter(340, 230, { r: 10, tone: 'teal' }),
					cocoT: text(340, 262, '$m_2$', { size: 18, tone: 'accent' }),
					cocoF: segment(330, 230, 275, 230, { width: 3, arrow: 'end', tone: 'error' }),
					cocoL: text(302, 208, '$F$', { size: 18, tone: 'error' }),
					dA: segment(140, 345, 340, 345, { width: 1.5, arrow: 'both', tone: 'muted' }),
					dL: text(240, 367, '$r$ (centre to centre)', { size: 16, tone: 'muted' }),
					law: panel(
						410,
						70,
						360,
						[
							'$F = G\\,\\dfrac{m_1 m_2}{r^2}$',
							'$G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2$',
							'$F = \\dfrac{6.67 \\times 10^{-11} \\times 6.0 \\times 10^{24} \\times 1}{(6.4 \\times 10^6)^2}$',
							'$F = 9.77 \\approx 9.8\\ \\text{N}$ ✓'
						],
						{ title: 'Newton’s law of gravitation', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Who pulls whom?',
			chapter: 'predict',
			title: 'Does Asha pull the Earth?',
			body: [
				'Asha has a mass of 50 kg. The Earth pulls her down with $50 \\times 9.8 = 490$ N. Does Asha pull the Earth too? How hard?'
			],
			revealBody: [
				'<b>Asha pulls the Earth up with 490 N</b>, exactly as hard as it pulls her. The law has $m_1 m_2$, the same number for both.',
				'So why doesn’t the Earth jump up to meet her? Its mass is so huge that 490 N gives it an acceleration of only $8.2 \\times 10^{-23}$ m/s².'
			],
			changes: [
				'− the law panel',
				'+ Asha on the Earth with her 490 N weight',
				'~ (after you answer) + the Earth’s 490 N pull towards her'
			],
			metrics: asha(false).metrics,
			predict: {
				question: 'Asha pulls the Earth with…',
				choices: [
					{
						text: 'no force: a person is too small to pull a planet',
						hint: 'Every mass pulls every other mass. The law needs both masses, so if she is pulled, she pulls back.'
					},
					{
						text: 'a tiny force, far less than 490 N',
						hint: 'The pull is $G m_1 m_2 / r^2$ for both of them: one number, one size. Newton’s third law says the same.'
					},
					{ text: '490 N, the same as the Earth pulls her', correct: true }
				]
			},
			scene: asha(false).scene,
			live: ({ revealed }) => asha(revealed === true)
		},
		{
			short: 'Everything pulls',
			chapter: 'explore',
			title: 'Every pair of masses pulls',
			body: [
				'Switch between the pairs. Every two masses pull each other, not only planets. But $G$ is tiny, so the pull is only big enough to notice when at least one mass is enormous.',
				'Two people standing 1 m apart pull each other with less than a millionth of a newton. Two huge ships, 50 000 tonnes each (a tonne is 1000 kg), pull with about 17 N. The Earth and the Moon pull with <b>$2.0 \\times 10^{20}$ N</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Gravity is the weakest force you know, but it always pulls and never cancels. Add up enough mass, like a planet or a star, and it wins.'
			},
			changes: ['− Asha and the Earth', '+ three pairs to switch between'],
			metrics: pairs('people').metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				label: 'Pair',
				value: 'people',
				options: [
					{ value: 'people', label: 'Two people' },
					{ value: 'ships', label: 'Two ships' },
					{ value: 'moon', label: 'Earth and Moon' }
				]
			},
			scene: pairs('people').scene,
			live: (v) => {
				const k = String(v.pair);
				return pairs(k === 'ships' || k === 'moon' ? k : 'people');
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every two masses pull each other: $F = G\\,\\dfrac{m_1 m_2}{r^2}$, with $G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2$.</li><li><b>Inverse square:</b> twice as far from the centre, a quarter of the pull. Measure $r$ between the centres.</li><li>Both masses feel the <b>same size</b> of pull, in opposite directions.</li><li>The same pull drops a coconut and holds the Moon: the Moon test.</li><li>There is gravity in space; it weakens with distance but never switches off.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the pull waiting at every point around the Earth, its gravitational field, and the energy it takes to climb out.'
			},
			changes: ['− the pairs', '+ recap card'],
			metrics: metricsOf(EARTH_M, '1 kg', km(2), newtons(pull(2))),
			scene: {
				entities: {
					...farEntities(2),
					rules: panel(
						320,
						70,
						450,
						[
							'$F = G\\,\\dfrac{m_1 m_2}{r^2}$',
							'2 × the distance → ¼ of the pull',
							'Equal and opposite pulls',
							'Coconut and Moon: one law',
							'Gravity in space: weaker, never zero'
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
			question: 'Two people standing 1 m apart don’t feel pulled towards each other. Why?',
			choices: [
				{ text: 'Gravity only acts between planets and moons' },
				{ text: 'Their two pulls cancel each other out' },
				{ text: '$G$ is so tiny that the pull is far too weak to notice', correct: true },
				{ text: 'Gravity only acts on things that are falling' }
			],
			explain:
				'Every pair of masses attracts, but with $G = 6.67 \\times 10^{-11}$ N m²/kg² the pull between two people is less than a millionth of a newton.'
		},
		{
			kind: 'number',
			question:
				'Two masses attract each other with 10 N. One mass is doubled and the distance between them is also doubled. What is the new force?',
			answer: 5,
			unit: 'N',
			explain:
				'$F \\propto \\dfrac{m_1 m_2}{r^2}$: doubling a mass gives ×2, doubling the distance gives ÷4. $10 \\times 2 \\div 4 = 5$ N.'
		}
	]
};

export default lesson;
