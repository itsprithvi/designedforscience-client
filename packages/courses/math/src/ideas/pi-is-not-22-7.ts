import type { Entity } from '@dfs/engine';
import {
	arc,
	card,
	circle,
	dot,
	numberLine,
	panel,
	polygon,
	segment,
	slots,
	table,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: π is circumference ÷ diameter for every circle; 22/7 and 3.14
 * are only approximations, and π is irrational.
 *
 * The rolling wheel (steps 2, 3, recap) is a circle of diameter 100 scene
 * units on a number line marked in diameters. A spoke and a rim dot show the
 * turn; the part of the rim that has touched the ground is painted (arc) and
 * laid out on the line (segment). Archimedes' squeeze (step 4) draws regular
 * polygons inside and outside the circle with the generic polygon entity.
 */

type Entities = Record<string, Entity>;

/** A red "common idea" tag: what many people believe, not a fact. */
const tag = (x: number, y: number, w = 160) =>
	card(x, y, 'common idea', { tone: 'error', w, h: 34, size: 16 });

// ── Rolling wheel ──
const R = 50;
const X0 = 90;
const GROUND = 340;
const CY = GROUND - R;

function rollScene(t: number): Entities {
	const phi = 2 * Math.PI * t;
	const cx = X0 + R * phi;
	const deg = 360 * t;
	const out: Entities = {
		ground: numberLine({
			x: X0,
			y: GROUND,
			width: 400,
			min: 0,
			max: 4,
			step: 1,
			labelEvery: 0,
			labels: { '0': '0', '1': '1 d', '2': '2 d', '3': '3 d', '4': '4 d' }
		}),
		wheel: circle(cx, CY, R, { tone: t >= 1 ? 'accent' : 'ink' }),
		spoke: segment(cx, CY, cx - R * Math.sin(phi), CY + R * Math.cos(phi), {
			tone: 'ink',
			width: 2
		}),
		hub: dot(cx, CY, { r: 5, tone: 'ink' }),
		mark: dot(cx - R * Math.sin(phi), CY + R * Math.cos(phi), { r: 8, tone: 'accent' })
	};
	if (t > 0) out.laid = segment(X0, GROUND, X0 + R * phi, GROUND, { tone: 'accent', width: 7 });
	if (t > 0 && t < 1) out.paint = arc(cx, CY, R, 270 - deg, 270, { tone: 'accent' });
	return out;
}

const rollPanel = (t: number) =>
	panel(
		530,
		110,
		240,
		[
			`turned: ${Math.round(t * 100)}% of a turn`,
			`rolled: ${(t * Math.PI).toFixed(2)} d`,
			t >= 1 ? 'C ÷ d = 3.14159…' : 'C ÷ d = ?'
		],
		{ title: 'Wheel, diameter d', highlight: t >= 1 ? 2 : 1, size: 18 }
	);

// ── Archimedes' squeeze ──
const PC = { x: 210, y: 235, r: 150 };

function ngon(n: number, radius: number, offset: number): number[] {
	const pts: number[] = [];
	for (let k = 0; k < n; k++) {
		const a = ((90 + offset + (360 * k) / n) * Math.PI) / 180;
		pts.push(PC.x + radius * Math.cos(a), PC.y - radius * Math.sin(a));
	}
	return pts;
}

// The 1e-9 nudge stops float noise turning 6 × sin 30° = 3 into 2.9999.
const floor4 = (v: number) => (Math.floor(v * 1e4 + 1e-9) / 1e4).toFixed(4);
const ceil4 = (v: number) => (Math.ceil(v * 1e4 - 1e-9) / 1e4).toFixed(4);

function squeezeScene(n: number): Entities {
	const inner = n * Math.sin(Math.PI / n);
	const outer = n * Math.tan(Math.PI / n);
	return {
		outerP: polygon(ngon(n, PC.r / Math.cos(Math.PI / n), 180 / n), {
			tone: 'error',
			fill: 0.12,
			width: 2
		}),
		circ: circle(PC.x, PC.y, PC.r, { tone: 'accent' }),
		innerP: polygon(ngon(n, PC.r, 0), { tone: 'blue', fill: 0.15, width: 2 }),
		readout: table(
			420,
			100,
			[
				['sides', String(n)],
				['inside: perimeter ÷ d', floor4(inner)],
				['outside: perimeter ÷ d', ceil4(outer)]
			],
			{ colW: [240, 110], rowH: 48, header: false, size: 18, highlightRow: 0 }
		),
		between: text(595, 290, `${floor4(inner)} < π < ${ceil4(outer)}`, {
			size: 24,
			tone: 'result'
		}),
		arch: text(595, 340, 'Archimedes went up to 96 sides', { size: 16, tone: 'muted' })
	};
}

// ── Digits ──
const FRAC = ['3', '.', '1', '4', '2', '8', '5', '7', '1', '4', '2', '8', '…'];
const PI = ['3', '.', '1', '4', '1', '5', '9', '2', '6', '5', '3', '5', '…'];
const fracTones = FRAC.map((_, i) => (i >= 2 && i <= 7 ? 'blue' : i >= 8 && i <= 11 ? 'teal' : ''));
const piTones = PI.map((_, i) => (i === 4 ? 'error' : ''));
const digitOpts = { w: 44, h: 50, gap: 8, size: 24 } as const;

const lesson: CaseStudyInput['lesson'] = {
	id: 'pi-is-not-22-7',
	title: 'π is not 22/7',
	summary:
		'You were told π is 22/7, or 3.14. Both are handy, both are slightly wrong, and π itself never ends. Roll a wheel and see where it comes from.',
	level: 'intermediate',
	minutes: 6,
	requires: [],
	version: 1,
	goals: [
		{ text: 'Say what π is: circumference ÷ diameter, for every circle', step: 2 },
		{ text: 'See why 22/7 is an upper bound found by Archimedes, not π itself', step: 4 },
		{ text: 'Tell an irrational number from a repeating decimal', step: 5 },
		{ text: 'Judge when 3.14 or 22/7 is good enough', step: 6 }
	],
	metrics: [],
	steps: [
		{
			short: 'π = 22/7?',
			chapter: 'problem',
			title: 'What is π, really?',
			body: [
				'At school many of us were told "take π as 22/7" or "π is 3.14". It is easy to leave school thinking that <b>π simply is 22/7</b>, or 3.14.',
				'But 22/7 = 3.142857… and 3.14 are different numbers. They cannot both be π. So what is π, and where does it come from?'
			],
			changes: ['+ a circle', '+ two "values" of π, tagged "common idea"'],
			scene: {
				entities: {
					circ: circle(220, 230, 130, { tone: 'accent' }),
					dia: segment(90, 230, 350, 230, { tone: 'ink', width: 2.5, label: 'diameter' }),
					f1: text(560, 120, 'π = 22/7', { size: 36 }),
					myth: tag(560, 185),
					f2: text(560, 250, 'π = 3.14', { size: 36 }),
					q: text(560, 330, 'Which one is it?', { size: 20, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Roll a circle',
			chapter: 'insight',
			title: 'π is a ratio you can roll out',
			body: [
				'Roll any circle along the ground for one full turn. The distance it travels is its <b>circumference</b>, the length all the way round.',
				'<b>π is how many diameters fit into the circumference, and it is the same number for every circle:</b> a coin, a wheel or the Equator. It comes out a little more than 3: 3.14159…'
			],
			callout: {
				kind: 'insight',
				text: 'π = circumference ÷ diameter. It is defined by circles, not by 22/7 or 3.14.'
			},
			changes: [
				'− the two "values"',
				'+ a wheel rolled one full turn',
				'+ a ruler marked in diameters'
			],
			scene: { entities: { ...rollScene(1), info: rollPanel(1) } }
		},
		{
			short: 'Roll it yourself',
			chapter: 'explore',
			title: 'Turn the wheel',
			body: [
				'Drag the slider to roll the wheel. The coloured strip is the part of the rim that has touched the ground. After a full turn the strip is the whole circumference: just past the 3 d mark.',
				'A bicycle wheel about 70 cm across moves about $3.14 \\times 70 \\approx 220$ cm, or 2.2 m, each turn. A bike computer counts wheel turns and multiplies by this length.'
			],
			changes: ['+ turn slider', '~ wheel rolls back to half a turn'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 't',
						label: 'How much of a turn',
						min: 0,
						max: 1,
						step: 0.05,
						value: 0.5
					}
				]
			},
			scene: { entities: { ...rollScene(0.5), info: rollPanel(0.5) } },
			live: (vars) => {
				const t = Math.min(1, Math.max(0, Number(vars.t)));
				return { scene: { entities: { ...rollScene(t), info: rollPanel(t) } } };
			}
		},
		{
			short: 'Squeeze it',
			chapter: 'derive',
			title: 'Trap π between two shapes',
			body: [
				"A circle is hard to measure, but shapes with straight sides are easy. Put one just inside the circle and one just outside. The circle's length is between their perimeters (the lengths around them).",
				'Add more sides and the trap closes. About 2,250 years ago Archimedes did this with <b>96 sides</b> and showed π is between $\\tfrac{223}{71} \\approx 3.1408$ and $\\tfrac{22}{7} \\approx 3.1429$. So 22/7 began as an <b>upper limit</b> for π, not as π.'
			],
			changes: ['− wheel', '+ circle with polygons inside and outside', '+ sides slider'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Number of sides',
						min: 6,
						max: 96,
						step: 6,
						value: 6,
						snaps: [6, 12, 24, 48, 96]
					}
				]
			},
			scene: { entities: squeezeScene(6) },
			live: (vars) => {
				const snaps = [6, 12, 24, 48, 96];
				const v = Number(vars.n);
				const n = snaps.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
				return { scene: { entities: squeezeScene(n) } };
			}
		},
		{
			short: 'Digits forever',
			chapter: 'derive',
			title: 'The decimals of π never repeat',
			body: [
				'Any fraction, like 22/7, gives a decimal that either stops or repeats a block forever: 22/7 = 3.<b>142857</b>142857… They part ways with π already at the third decimal place.',
				'π is <b>irrational</b>: no fraction of whole numbers equals it exactly. So its decimals never stop and never settle into a repeating block. Johann Lambert proved this in the 1760s.'
			],
			changes: [
				'− circle and polygons',
				'+ the digits of 22/7 and of π',
				'+ the first difference marked'
			],
			scene: {
				entities: {
					l1: text(400, 75, '22/7 =', { size: 20 }),
					row1: slots(66, 100, FRAC, { ...digitOpts, tones: fracTones }),
					c1: text(400, 180, '142857 repeats forever', { size: 16, tone: 'blue' }),
					l2: text(400, 235, 'π =', { size: 20 }),
					row2: slots(66, 260, PI, { ...digitOpts, tones: piTones }),
					c2: text(400, 340, 'never stops, never repeats', { size: 16, tone: 'muted' }),
					c3: text(400, 390, 'They differ at the 3rd decimal place', {
						size: 18,
						tone: 'error'
					})
				}
			}
		},
		{
			short: 'Good enough?',
			chapter: 'explore',
			title: 'How wrong are 3.14 and 22/7?',
			body: [
				"Earth's Equator is about 12,756 km across. Times π, that is about <b>40,075 km</b> round. With 3.14 you would be about 20 km short; with 22/7, about 16 km too long.",
				"For a school sum or a pizza that hardly matters. For spacecraft it does: NASA's Jet Propulsion Laboratory has said it uses π to 15 decimal places (3.141592653589793) for its most precise navigation."
			],
			changes: ['− digits', '+ Earth with its diameter', '+ table of results'],
			scene: {
				entities: {
					earth: circle(170, 230, 130, { tone: 'blue' }),
					eDia: segment(40, 230, 300, 230, {
						tone: 'ink',
						width: 2.5,
						arrow: 'both',
						label: '12,756 km'
					}),
					eL: text(170, 395, "Earth's Equator", { size: 18 }),
					results: table(
						340,
						110,
						[
							['π taken as', 'Equator', 'error'],
							['3.14', '40,055 km', '20 km short'],
							['22/7', '40,091 km', '16 km long'],
							['π', '40,075 km', 'none']
						],
						{ colW: [130, 150, 150], rowH: 48, size: 18, highlightRow: 3 }
					),
					nasa: text(555, 360, 'NASA: 15 decimals for spacecraft', { size: 16, tone: 'muted' })
				}
			}
		},
		{
			short: 'Myths',
			chapter: 'insight',
			title: 'What π is NOT',
			body: [
				'π is <b>not</b> 22/7 and not 3.14. Those are approximations: close, quick to use, and slightly off. Write π ≈ 22/7, with "≈" for "about", never π = 22/7.',
				'A second mix-up: "irrational" does not mean unknown or random. Every digit of π is fixed and can be computed; people have worked out more than 100 trillion of them. And no one has proved that every string of digits turns up in π.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: "π = 22/7." 22/7 = 3.142857… is a little too big, and 3.14 a little too small. π itself is circumference ÷ diameter, and its decimals never end.'
			},
			changes: ['− Earth and table', '+ myth cards, crossed out', '+ true statements'],
			scene: {
				entities: {
					hBad: text(200, 70, 'myth', { size: 18, tone: 'error' }),
					bad1: card(200, 150, 'π = 22/7', {
						w: 220,
						h: 60,
						size: 24,
						crossed: true,
						tone: 'error'
					}),
					bad2: card(200, 260, 'π = 3.14', {
						w: 220,
						h: 60,
						size: 24,
						crossed: true,
						tone: 'error'
					}),
					hGood: text(570, 70, 'fact', { size: 18, tone: 'result' }),
					good1: card(570, 130, 'π = C ÷ d', { w: 260, h: 56, size: 22, tone: 'result' }),
					good2: card(570, 215, 'π ≈ 22/7 (a bit big)', {
						w: 260,
						h: 56,
						size: 20,
						tone: 'result'
					}),
					good3: card(570, 300, 'π ≈ 3.14 (a bit small)', {
						w: 260,
						h: 56,
						size: 20,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>π is circumference ÷ diameter, the same for every circle: 3.14159…</li><li>22/7 (a bit too big) and 3.14 (a bit too small) are handy approximations, not π.</li><li>π is irrational: its decimals never end and never repeat.</li><li>Archimedes trapped π with 96-sided shapes; 22/7 was his upper limit.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Maths used: circles and π, and irrational numbers.'
			},
			changes: ['− cards', '+ the rolled wheel again'],
			scene: {
				entities: {
					...rollScene(1),
					big: text(640, 160, 'C ÷ d = π', { size: 32, tone: 'result' }),
					sub: text(640, 210, '= 3.14159…', { size: 22, tone: 'muted' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A coin is 2 cm across and a roundabout is 20 m across. Compare circumference ÷ diameter for the two.',
			choices: [
				{ text: 'Bigger for the roundabout' },
				{ text: 'Bigger for the coin' },
				{ text: 'The same: π for both', correct: true }
			],
			explain:
				'Every circle is a scaled copy of every other, so circumference ÷ diameter is π for all of them.'
		},
		{
			kind: 'choice',
			question: 'Which statement about 22/7 is true?',
			choices: [
				{ text: 'It is exactly π' },
				{ text: 'It is slightly bigger than π', correct: true },
				{ text: 'It is slightly smaller than π' },
				{ text: 'It is π rounded to 2 decimal places' }
			],
			explain:
				'22/7 = 3.142857…, while π = 3.141592…, so 22/7 is about 0.0013 too big; π to 2 decimal places is 3.14.'
		},
		{
			kind: 'choice',
			question: "Why can't π's decimals end in a repeating block like 142857 142857…?",
			choices: [
				{
					text: 'Because a repeating decimal is always a fraction, and π is not one',
					correct: true
				},
				{ text: 'Because nobody has computed enough digits yet' },
				{ text: 'Because π is a very large number' }
			],
			explain:
				'Decimals that stop or repeat always come from fractions; π is irrational, so its digits can never fall into a repeat.'
		}
	]
};

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['circles-and-pi', 'irrational-numbers-and-surds'],
	lesson
};

export default idea;
