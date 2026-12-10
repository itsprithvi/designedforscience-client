import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/13-magnetism-and-induction/04-amperes-law.md
 * No physics kit yet: a wire seen end-on is a copper counter with a dot (out of
 * the screen) or a cross (into it), as in 03-field-of-a-current. Ampère paths
 * are dashed closed polygons with arrow heads; a solenoid cut along its length
 * is two rows of end-on wires with straight field lines between them.
 *
 * μ0 = 4π × 10⁻⁷ T m/A. Long wire, 10 A: B × 2πr = 1.26 × 10⁻⁵ T m for every r.
 * Square of side 6 cm: mid-side 6.7 × 10⁻⁵ T, corner 4.7 × 10⁻⁵ T at 45°; total μ0 I.
 * Coil 1000 turns/m, 2.0 A → 2.51 × 10⁻³ T. MRI 3000 turns, 1.5 m, 1.5 T → 597 A.
 * Toroid 500 turns, 2.0 A, r = 10 cm → 2.0 × 10⁻³ T.
 */

type Entities = Record<string, Entity>;

const r1 = (v: number) => Math.round(v * 10) / 10;
/** Long-wire field in tesla for a current in A and a distance in cm. */
const wireB = (I: number, rCm: number) => (2e-7 * I) / (rCm / 100);
const SUM = '$1.26 \\times 10^{-5}$ T m';

/** "$1.0 \times 10^{-4}$ T" (two significant figures). */
function sci(x: number, unit = 'T'): string {
	let exp = Math.floor(Math.log10(x));
	let mant = (x / 10 ** exp).toFixed(1);
	if (mant === '10.0') {
		exp += 1;
		mant = '1.0';
	}
	return `$${mant} \\times 10^{${exp}}$ ${unit}`;
}

// ── pieces ──────────────────────────────────────────────────────────────────
type Sense = 'out' | 'in';
/** A wire seen end-on: copper disc with a dot (out of the screen) or a cross (into it). */
function wire(id: string, x: number, y: number, sense: Sense, r = 10): Entities {
	const out: Entities = { [id]: counter(x, y, { r, tone: 'accent' }) };
	if (sense === 'out') out[`${id}Dot`] = counter(x, y, { r: r * 0.3, tone: 'ink' });
	else {
		const d = r * 0.5;
		out[`${id}X1`] = segment(x - d, y - d, x + d, y + d, { width: 2.5 });
		out[`${id}X2`] = segment(x - d, y + d, x + d, y - d, { width: 2.5 });
	}
	return out;
}

/** A closed circular path round (cx, cy), walked anticlockwise on the screen. */
function ringPath(cx: number, cy: number, r: number, tone: Tone = 'result', arrowsOn = true) {
	const n = 48;
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(r1(cx + r * Math.cos(a)), r1(cy - r * Math.sin(a)));
	}
	const arrows = new Array<number>(n).fill(0);
	if (arrowsOn) {
		arrows[18] = 1;
		arrows[42] = 1;
	}
	return polygon(pts, {
		tone,
		fill: 0,
		width: tone === 'result' ? 2.5 : 1.5,
		dashed: true,
		arrows
	});
}

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone, lab?: string) =>
	segment(x1, y1, x2, y2, { arrow: 'end', tone, width: 3, ...(lab ? { label: lab } : {}) });

// ── steps 1, 7: the MRI scanner ─────────────────────────────────────────────
function scanner(): Entities {
	const out: Entities = {
		top: text(255, 60, 'MRI scanner, cut open along its length', { size: 16 }),
		wallT: rect(40, 100, 430, 75, { tone: 'muted', fill: 0.25, width: 1.5 }),
		wallB: rect(40, 285, 430, 75, { tone: 'muted', fill: 0.25, width: 1.5 }),
		bed: segment(50, 276, 460, 276, { tone: 'muted', width: 4 }),
		head: counter(108, 255, { r: 13, tone: 'given' }),
		body: rect(124, 243, 200, 24, { tone: 'given', fill: 0.6, width: 1.5 }),
		field: arrow(70, 200, 440, 200, 'blue'),
		fieldL: text(255, 224, 'B = 1.5 T, the same all through the tube', {
			size: 15,
			tone: 'blue'
		}),
		bot: text(255, 392, 'coil wires, cut through', { size: 15, tone: 'muted' })
	};
	for (let k = 0; k < 14; k++) {
		const x = 65 + 30 * k;
		out[`cT${k}`] = counter(x, 137, { r: 7, tone: 'accent' });
		out[`cB${k}`] = counter(x, 322, { r: 7, tone: 'accent' });
	}
	return out;
}

function problemScene(): Entities {
	return {
		...scanner(),
		work: panel(
			500,
			120,
			270,
			['field inside: 1.5 T', '30 000 × Earth’s field', '3000 turns, 1.5 m long', 'current: ?'],
			{ title: 'The MRI magnet', highlight: 3, size: 16 }
		)
	};
}

function mriProblem(revealed: boolean) {
	return {
		scene: {
			entities: {
				...scanner(),
				work: panel(
					500,
					110,
					270,
					revealed
						? [
								'$n = 3000 \\div 1.5 = 2000$ per m',
								'$I = \\dfrac{1.5}{4\\pi \\times 10^{-7} \\times 2000}$',
								'$I \\approx 600$ A'
							]
						: [
								'$B = \\mu_0 n I$, so $I = \\dfrac{B}{\\mu_0 n}$',
								'3000 turns, 1.5 m long, 1.5 T',
								'$I = \\ ?$'
							],
					{ title: 'Find the current', highlight: 2, size: 16 }
				)
			}
		},
		metrics: {
			I: revealed ? 'about 600 A' : '?',
			n: revealed ? '2000 per m' : '?',
			sum: '—',
			B: '1.5 T'
		}
	};
}

// ── step 2: walk round a circle ─────────────────────────────────────────────
const W = { x: 220, y: 230 };
const S2 = 18; // scene units per cm
const U2 = 0.5; // scene units per μT
const IL = () => text(30, 36, 'I = 10 A, out of the screen', { size: 15, anchor: 'start' });

function circleScene(rCm: number) {
	const B = wireB(10, rCm);
	const px = W.x + S2 * rCm;
	const len = B * 1e6 * U2;
	return {
		scene: {
			entities: {
				IL: IL(),
				path: ringPath(W.x, W.y, S2 * rCm),
				...wire('w', W.x, W.y, 'out'),
				P: counter(px, W.y, { r: 5, tone: 'ink' }),
				bArr: arrow(px, W.y - 6, px, W.y - 6 - len, 'blue'),
				bL: text(px + 10, r1(W.y - 6 - len / 2), '$B$', {
					size: 16,
					tone: 'blue',
					anchor: 'start'
				}),
				work: panel(
					450,
					80,
					320,
					[
						`$r =$ ${rCm.toFixed(1)} cm`,
						`$B =$ ${sci(B)}`,
						`path: $2\\pi r =$ ${(2 * Math.PI * rCm).toPrecision(3)} cm`,
						`$B \\times 2\\pi r =$ ${SUM}`,
						'$= \\mu_0 I$, for every circle'
					],
					{ title: 'Walk round a circle', highlight: 3, size: 16 }
				)
			}
		},
		metrics: { I: '10 A', n: '—', sum: SUM, B: sci(B) }
	};
}

// ── step 3: a square path ───────────────────────────────────────────────────
const S3 = 30; // scene units per cm
const U3 = 0.6; // scene units per μT

function squareScene(revealed: boolean) {
	const mid = wireB(10, 3) * 1e6 * U3; // 40 units
	const corner = (wireB(10, 3 * Math.SQRT2) * 1e6 * U3) / Math.SQRT2; // 20 units each way
	return {
		scene: {
			entities: {
				IL: IL(),
				ghost: ringPath(W.x, W.y, S3 * 3, 'muted', false),
				path: polygon([310, 320, 310, 140, 130, 140, 130, 320], {
					tone: 'result',
					fill: 0,
					width: 2.5,
					dashed: true,
					arrows: [1, 1, 1, 1]
				}),
				...wire('w', W.x, W.y, 'out'),
				...(revealed
					? {
							midArr: arrow(318, 250, 318, 250 - mid, 'blue'),
							midL: text(326, 262, 'along', { size: 14, tone: 'blue', anchor: 'start' }),
							midL2: text(326, 280, 'the path', { size: 14, tone: 'blue', anchor: 'start' }),
							cArr: arrow(310, 140, r1(310 - corner), r1(140 - corner), 'blue'),
							cL: text(278, 104, 'weaker, slanting', { size: 14, tone: 'blue', anchor: 'end' })
						}
					: {}),
				work: panel(
					440,
					90,
					336,
					revealed
						? [
								'square path: 24 cm, longer',
								'corners: $B$ weaker, and slanting',
								'only $B_\\parallel$ counts',
								'total: $\\mu_0 I$ again'
							]
						: [
								'circle, $r = 3$ cm: $\\sum B_\\parallel \\Delta l = \\mu_0 I$',
								'square, 6 cm sides: ?'
							],
					{ title: 'Walk round a square', highlight: revealed ? 3 : 1, size: 16 }
				)
			}
		},
		metrics: { I: '10 A', n: '—', sum: revealed ? SUM : '?', B: 'varies on the path' }
	};
}

// ── step 4: what counts ─────────────────────────────────────────────────────
type PathCase = 'one' | 'beside' | 'cable';

function countsScene(c: PathCase) {
	const lines: Record<PathCase, string[]> = {
		one: [
			'through the path: 10 A',
			'$\\sum B_\\parallel \\Delta l = \\mu_0 \\times 10$ A',
			`$=$ ${SUM}`
		],
		beside: [
			'through the path: 0 A',
			'$B$ on the path: not zero',
			'$\\sum B_\\parallel \\Delta l = 0$'
		],
		cable: ['through it: 10 A − 10 A = 0', '$\\sum B_\\parallel \\Delta l = 0$']
	};
	const title: Record<PathCase, string> = {
		one: 'Path round the wire',
		beside: 'Path beside the wire',
		cable: 'Path round a cable'
	};
	let ents: Entities;
	if (c === 'one') ents = { path: ringPath(220, 230, 100), ...wire('w', 220, 230, 'out') };
	else if (c === 'beside')
		ents = {
			path: ringPath(260, 230, 90),
			...wire('w', 90, 230, 'out'),
			nearArr: arrow(178, 224, 178, 179, 'blue'),
			nearL: text(168, 172, 'against you', { size: 14, tone: 'blue', anchor: 'end' }),
			farArr: arrow(358, 224, 358, 208, 'blue'),
			farL: text(368, 204, 'with you,', { size: 14, tone: 'blue', anchor: 'start' }),
			farL2: text(368, 222, 'weaker', { size: 14, tone: 'blue', anchor: 'start' })
		};
	else
		ents = {
			path: ringPath(220, 230, 100),
			...wire('w', 200, 230, 'out'),
			...wire('w2', 240, 230, 'in')
		};
	return {
		scene: {
			entities: {
				IL: text(30, 36, c === 'cable' ? '10 A out, 10 A back' : 'I = 10 A, out of the screen', {
					size: 15,
					anchor: 'start'
				}),
				...ents,
				work: panel(480, 100, 290, lines[c], {
					title: title[c],
					highlight: lines[c].length - 1,
					size: 16
				})
			}
		},
		metrics: { I: '10 A', n: '—', sum: c === 'one' ? SUM : '0', B: 'varies on the path' }
	};
}

// ── steps 5, 6, 9: a solenoid cut along its length ──────────────────────────
const AX = 230; // the coil's axis
const S5 = 20; // scene units per cm
const TOP = AX - 4 * S5; // top row of wires, 4 cm above the axis
const BOT = AX + 4 * S5;

function coilPicture(h: number): Entities {
	const yb = AX - S5 * h;
	const out: Entities = {
		topL: text(40, 60, 'top row: current out of the screen', { size: 15, anchor: 'start' }),
		botL: text(40, 405, 'bottom row: current into the screen', { size: 15, anchor: 'start' }),
		path: polygon([170, yb, 350, yb, 350, 110, 170, 110], {
			tone: 'result',
			fill: 0,
			width: 2.5,
			dashed: true,
			arrows: [1, 1, 1, 1]
		}),
		lL: text(260, 92, '$l$', { size: 18, tone: 'result' })
	};
	[185, 215, 245, 275].forEach((y, i) => {
		out[`f${i}`] = segment(60, y, 470, y, { tone: 'blue', width: 1.8, arrow: 'end' });
	});
	for (let k = 0; k < 14; k++) {
		const x = 65 + 30 * k;
		Object.assign(out, wire(`t${k}`, x, TOP, 'out', 9), wire(`b${k}`, x, BOT, 'in', 9));
	}
	return out;
}

const B_COIL = '$2.5 \\times 10^{-3}$ T';
const M_COIL = { I: '2.0 A', n: '1000 per m', sum: '$\\mu_0 n l I$', B: B_COIL };

function deriveScene(): Entities {
	return {
		...coilPicture(0),
		work: panel(
			500,
			70,
			280,
			[
				'bottom side, inside: $B \\times l$',
				'short sides: across $B$, 0',
				'top side, outside: $B \\approx 0$',
				'current through: $n l \\times I$',
				'$B l = \\mu_0 n l I$',
				'$B = \\mu_0 n I$'
			],
			{ title: 'Ampère round the rectangle', highlight: 5, size: 16 }
		)
	};
}

function evenScene(h: number) {
	const inside = h > -4;
	return {
		scene: {
			entities: {
				...coilPicture(h),
				work: panel(
					500,
					90,
					280,
					inside
						? [`bottom side: $h =$ ${h} cm`, 'current through: still $n l I$', `$B =$ ${B_COIL}`]
						: [
								'bottom side: below the coil',
								'both rows: out + in $= 0$',
								'$B$ below the coil $= 0$'
							],
					{ title: '1000 turns per metre, 2.0 A', highlight: 2, size: 16 }
				)
			}
		},
		metrics: inside ? M_COIL : { ...M_COIL, sum: '0', B: '0' }
	};
}

// ── step 8: the toroid ──────────────────────────────────────────────────────
const T8 = { x: 230, y: 235, rin: 70, rout: 150, r: 110 };

function toroidScene(): Entities {
	const out: Entities = {
		inner: circle(T8.x, T8.y, T8.rin, { tone: 'muted' }),
		outer: circle(T8.x, T8.y, T8.rout, { tone: 'muted' }),
		outL: text(30, 50, '$B = 0$ outside', { size: 15, anchor: 'start' }),
		holeL: text(T8.x, T8.y + 34, '$B = 0$', { size: 15 }),
		turnsL: text(T8.x, 412, '$N$ turns, current $I$', { size: 15, tone: 'accent' }),
		path: ringPath(T8.x, T8.y, T8.r),
		rLine: segment(
			T8.x,
			T8.y,
			r1(T8.x + T8.r * Math.cos(Math.PI / 8)),
			r1(T8.y - T8.r * Math.sin(Math.PI / 8)),
			{
				dashed: true,
				width: 2,
				label: '$r$'
			}
		),
		...work8()
	};
	for (let i = 0; i < 16; i++) {
		const a = (2 * Math.PI * (i + 0.5)) / 16;
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`k${i}`] = segment(
			r1(T8.x + (T8.rin - 8) * c),
			r1(T8.y - (T8.rin - 8) * s),
			r1(T8.x + (T8.rout + 8) * c),
			r1(T8.y - (T8.rout + 8) * s),
			{ tone: 'accent', width: 3 }
		);
	}
	return out;
}

function work8(): Entities {
	return {
		work: panel(
			412,
			70,
			366,
			[
				'path inside: $N I$ through it',
				'$B \\times 2\\pi r = \\mu_0 N I$',
				'$B = \\dfrac{\\mu_0 N I}{2\\pi r}$',
				'in the hole and outside: $B = 0$',
				'500 turns, 2.0 A, $r = 10$ cm:',
				'$B = 2.0 \\times 10^{-3}$ T'
			],
			{ title: 'Toroid', highlight: 5, size: 16 }
		)
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...coilPicture(0),
		rules: panel(
			500,
			60,
			280,
			[
				'$\\sum B_\\parallel \\Delta l = \\mu_0 I_{\\text{enc}}$',
				'Long wire: $B = \\dfrac{\\mu_0 I}{2\\pi r}$',
				'Long coil: $B = \\mu_0 n I$',
				'Toroid: $B = \\dfrac{\\mu_0 N I}{2\\pi r}$',
				'$n$ = turns per metre'
			],
			{ title: 'Rules', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'amperes-law',
	title: 'Ampère’s law and the solenoid',
	summary:
		'An MRI scanner needs a field of 1.5 T, the same everywhere inside its tube. Walk round a current, add up the field, and find how a long coil makes it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['field-of-a-current'],
	metrics: [
		{ key: 'I', label: 'Current' },
		{ key: 'n', label: 'Turns/metre' },
		{ key: 'sum', label: 'Sum round path' },
		{ key: 'B', label: 'Field' }
	],
	goals: [
		{
			text: 'Use Ampère’s law, $\\sum B_\\parallel \\Delta l = \\mu_0 I_{\\text{enc}}$, for any closed path round a current',
			step: 4
		},
		{
			text: 'Derive the field inside a long solenoid, $B = \\mu_0 n I$, and explain why it is the same everywhere inside',
			step: 6
		},
		{ text: 'Calculate the field of a solenoid or a toroid', step: 8 }
	],
	steps: [
		{
			short: 'An MRI scanner',
			chapter: 'problem',
			title: 'How does a coil make an even field?',
			body: [
				'In a hospital MRI scanner you lie inside a long tube. A coil of wire wound round the tube makes a field of 1.5 T, about 30 000 times Earth’s.',
				'For a sharp picture the field must be <b>the same everywhere in the tube</b>, near the walls and in the middle. How can a coil do that, and what current does it need?'
			],
			callout: {
				kind: 'concept',
				text: 'MRI stands for magnetic resonance imaging. It makes pictures of the inside of your body without X-rays.'
			},
			changes: [
				'+ an MRI scanner, cut open',
				'+ the coil’s wires in its walls',
				'+ question: current = ?'
			],
			metrics: { I: '?', n: '?', sum: '?', B: '1.5 T' },
			scene: { entities: problemScene() }
		},
		{
			short: 'Walk round a wire',
			chapter: 'explore',
			title: 'Add up the field round a circle',
			body: [
				'Look along a long wire again, with the current coming out of the screen. Walk once round a circle centred on the wire. At each small step $\\Delta l$, multiply the field along your path by the step, and add them all up.',
				'On a circle, $B$ is the same all the way round and points along the path, so the total is $B \\times 2\\pi r$. Drag the circle bigger: $B$ falls, but the path grows just as fast. <b>The total stays $1.26 \\times 10^{-5}$ T m, which is $\\mu_0 I$.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'Read it the other way round: $B \\times 2\\pi r = \\mu_0 I$ gives $B = \\dfrac{\\mu_0 I}{2\\pi r}$, the long-wire rule from the last lesson, in one line, with no pieces to add up.'
			},
			changes: ['− the scanner', '+ a wire, end-on, and a circular path', '+ radius slider'],
			metrics: circleScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'r', label: 'Path radius (cm)', min: 1, max: 10, step: 1, value: 2 }]
			},
			scene: circleScene(2).scene,
			live: (v) => circleScene(Number(v.r))
		},
		{
			short: 'A square path',
			chapter: 'predict',
			title: 'What about a square?',
			body: [
				'Now walk round a square instead, 6 cm on each side, with the wire in the middle. At each step, take only the part of $B$ that points along your path, $B_\\parallel$, and add up $B_\\parallel \\Delta l$.',
				'<b>How does the total compare with the circle’s?</b>'
			],
			revealBody: [
				'It is <b>the same</b>: $\\mu_0 I$. The square’s path is longer, 24 cm against 18.8 cm. But at the corners the field is weaker ($4.7 \\times 10^{-5}$ T against $6.7 \\times 10^{-5}$ T) and slants across the path, so only part of it counts.',
				'The gains and losses cancel exactly. It works for any closed path round the wire, whatever its shape.'
			],
			changes: [
				'~ the circle becomes a square path',
				'+ (after you answer) field arrows on the square'
			],
			metrics: squareScene(false).metrics,
			predict: {
				question: 'Round the square, $\\sum B_\\parallel \\Delta l$ is…',
				choices: [
					{ text: 'the same as round the circle: $\\mu_0 I$', correct: true },
					{
						text: 'bigger: the square’s path is longer',
						hint: 'The path is longer, but at the corners the field is weaker and slants across the path. Only the part along the path counts.'
					},
					{
						text: 'smaller: the corners are farther from the wire',
						hint: 'The corners do have a weaker field, but the square’s path is longer too. The two effects cancel.'
					}
				]
			},
			scene: squareScene(false).scene,
			live: ({ revealed }) => squareScene(revealed === true)
		},
		{
			short: 'What counts',
			chapter: 'insight',
			title: 'Only the current through the path counts',
			body: [
				'This is <b>Ampère’s law</b>, found by André-Marie Ampère: walk round any closed path and add up $B_\\parallel \\Delta l$. You get $\\mu_0$ times the current passing through the path: <b>$\\sum B_\\parallel \\Delta l = \\mu_0 I_{\\text{enc}}$</b>. $I_{\\text{enc}}$, the enclosed current, is the current through the path.',
				'Switch the path. Beside the wire, the field runs against you on the near side and with you, but weaker, on the far side: the total is zero. Round both wires of a cable, 10 A out and 10 A back, the current through is zero, and so is the total.'
			],
			callout: {
				kind: 'warn',
				text: 'A total of zero does not mean there is no field on the path. Beside the wire, the field is there all the way round; its pluses and minuses cancel.'
			},
			changes: ['− the square', '+ toggle: round the wire, beside it, round a cable'],
			metrics: countsScene('one').metrics,
			interact: {
				kind: 'toggle',
				key: 'path',
				label: 'Path',
				value: 'one',
				options: [
					{ value: 'one', label: 'round the wire' },
					{ value: 'beside', label: 'beside the wire' },
					{ value: 'cable', label: 'round a cable' }
				]
			},
			scene: countsScene('one').scene,
			live: (v) => countsScene(String(v.path) as PathCase)
		},
		{
			short: 'Inside a long coil',
			chapter: 'derive',
			title: 'The field inside a solenoid',
			body: [
				'Now a long coil, a <b>solenoid</b>, cut along its length. The top row of wires carries current out of the screen, the bottom row into it. Inside, their fields add up; outside, they nearly cancel. Treat the coil as long, much longer than it is wide, with no field outside.',
				'Walk round the rectangle. Only its inside side counts: $B \\times l$. Through it pass $n l$ turns, where <b>$n$ is the number of turns per metre</b>, each carrying $I$. So $B l = \\mu_0 n l I$, and $l$ cancels: <b>$B = \\mu_0 n I$</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Near the very ends of a coil the field falls to about half. $B = \\mu_0 n I$ is for the long middle part.'
			},
			changes: ['− the single wire', '+ a long coil, cut along its length', '+ a rectangular path'],
			metrics: M_COIL,
			scene: { entities: deriveScene() }
		},
		{
			short: 'Same everywhere inside',
			chapter: 'explore',
			title: 'Why the field inside is even',
			body: [
				'Drag the bottom of the rectangle up and down inside the coil. The same row of turns passes through it wherever it is, so <b>$B$ is the same everywhere inside</b>, near the wires or on the axis. For 1000 turns per metre and 2.0 A, $B = 4\\pi \\times 10^{-7} \\times 1000 \\times 2.0 = 2.5 \\times 10^{-3}$ T.',
				'Drag it below the coil: now both rows pass through, one out and one in, for a total of zero. So the field below the coil is zero too.'
			],
			callout: {
				kind: 'insight',
				text: 'Nothing in $B = \\mu_0 n I$ depends on where you are inside, or on how wide the coil is. That even field is why an MRI magnet is a long coil.'
			},
			changes: ['+ slider for the bottom of the path'],
			metrics: evenScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Bottom of the path (cm)',
						min: -6,
						max: 3,
						value: 0,
						snaps: [-6, -5, -3, -2, -1, 0, 1, 2, 3]
					}
				]
			},
			scene: evenScene(0).scene,
			live: (v) => evenScene(Number(v.h))
		},
		{
			short: 'The MRI current',
			chapter: 'technique',
			title: 'What current does the MRI need?',
			body: [
				'Back to the MRI. Suppose its coil has 3000 turns on a length of 1.5 m, and the field inside must be 1.5 T. What current does the coil need?'
			],
			revealBody: [
				'$n = 3000 \\div 1.5 = 2000$ turns per metre, so $I = \\dfrac{B}{\\mu_0 n} = \\dfrac{1.5}{4\\pi \\times 10^{-7} \\times 2000} \\approx 600$ A.',
				'Ordinary copper wire would overheat. So the coil is made of <b>superconducting</b> wire, cooled by liquid helium to about −269 °C, which carries the current with no resistance at all.'
			],
			callout: {
				kind: 'warn',
				text: '$n$ is turns per metre, not the total number of turns. Spread the same 3000 turns over 3 m and $n$ halves, so the field halves too.'
			},
			changes: [
				'− the coil cut-away',
				'+ the MRI scanner again',
				'~ (after you answer) the working fills in'
			],
			metrics: mriProblem(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'I = … A',
				answer: 597,
				tolerance: 10,
				hints: [
					{
						values: [398],
						text: 'Use turns per metre: $n = 3000 \\div 1.5 = 2000$, not 3000.'
					},
					{
						values: [3750],
						text: 'That uses $2 \\times 10^{-7}$, the long-wire number. For a coil, use $\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A.'
					},
					{
						values: [265],
						text: '$n$ is turns divided by length: $3000 \\div 1.5$, not $3000 \\times 1.5$.'
					}
				],
				otherHint:
					'Work out $n = 3000 \\div 1.5$, then $I = 1.5 \\div (4\\pi \\times 10^{-7} \\times n)$.'
			},
			scene: mriProblem(false).scene,
			live: ({ revealed }) => mriProblem(revealed === true)
		},
		{
			short: 'A coil in a ring',
			chapter: 'insight',
			title: 'Bend the coil into a ring: the toroid',
			body: [
				'Bend a long coil round into a ring, and you have a <b>toroid</b>. Walk round a circle of radius $r$ inside the ring: every turn passes through it once, so the current through is $N I$.',
				'So $B \\times 2\\pi r = \\mu_0 N I$, which gives <b>$B = \\dfrac{\\mu_0 N I}{2\\pi r}$</b>. A path in the hole has no current through it. A path round the outside has each turn passing through it twice, once each way. Both give zero field.'
			],
			callout: {
				kind: 'insight',
				text: 'A toroid keeps all its field inside the ring, with no N or S end. Tokamaks, machines built to test nuclear fusion, hold their very hot gas in a toroid’s field.'
			},
			changes: ['− the scanner', '+ a toroid seen from above', '+ a circular path inside the ring'],
			metrics: {
				I: '2.0 A',
				n: '— (500 turns in all)',
				sum: '$\\mu_0 N I$',
				B: '$2.0 \\times 10^{-3}$ T'
			},
			scene: { entities: toroidScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ampère’s law: walk round any closed path and <b>$\\sum B_\\parallel \\Delta l = \\mu_0 I_{\\text{enc}}$</b>.</li><li>Only current through the path counts. A total of zero does not mean zero field.</li><li>Long straight wire: $B = \\dfrac{\\mu_0 I}{2\\pi r}$, in one line.</li><li>Long coil (solenoid): <b>$B = \\mu_0 n I$</b>, the same everywhere inside and about zero outside; $n$ is turns per metre.</li><li>Toroid: $B = \\dfrac{\\mu_0 N I}{2\\pi r}$ inside the ring, zero elsewhere.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: two wires side by side each sit in the other’s field. Find out why they attract.'
			},
			changes: ['− toroid', '+ the coil and the recap card'],
			metrics: M_COIL,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A solenoid 0.25 m long has 500 turns and carries 3.0 A. Field inside, in mT to 2 decimal places? ($\\mu_0 = 4\\pi \\times 10^{-7}$ T m/A)',
			answer: 7.54,
			tolerance: 0.02,
			unit: 'mT',
			explain:
				'$n = 500/0.25 = 2000$ turns per metre, so $B = \\mu_0 n I = 4\\pi \\times 10^{-7} \\times 2000 \\times 3.0 = 7.54 \\times 10^{-3}$ T.'
		},
		{
			kind: 'choice',
			question:
				'You draw a closed path that no current passes through, so $\\sum B_\\parallel \\Delta l = 0$. What can you say about the field on the path?',
			choices: [
				{ text: 'It must be zero everywhere on the path' },
				{ text: 'It can still be non-zero; the pieces just add to zero', correct: true },
				{ text: 'It must point along the path everywhere' },
				{ text: 'It must be the same everywhere on the path' }
			],
			explain:
				'A wire outside the path still makes a field on it, but the parts along and against the walk cancel round the loop.'
		},
		{
			kind: 'choice',
			question: 'Just outside the middle of a long solenoid, the magnetic field is…',
			choices: [
				{ text: 'about zero', correct: true },
				{ text: 'the same as inside, $\\mu_0 n I$' },
				{ text: 'twice the field inside' },
				{ text: 'half the field inside' }
			],
			explain:
				'Ampère’s law with a rectangle half inside, half outside shows the field is all inside; outside it is close to zero.'
		}
	]
};

export default lesson;
