import type { Entity } from '@dfs/engine';
import {
	angle,
	arc,
	circle,
	dot,
	panel,
	polygon,
	protractor,
	ray,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-geometry-and-measurement/01-points-lines-and-angles.md
 * The storyboard uses an 800 × 500 stage; y values are fitted to 800 × 450.
 * The two comparison angles keep their ids (angL…, angR…) so in step 8 their
 * arms stretch and shrink. Arms of the measured angle keep ids arm1/arm2.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

/** The two angles from step 1. `armL` / `armR` are the arm lengths of the left / right angle. */
function comparison(
	armL: number,
	armR: number,
	labels: [string, string],
	tone: 'unknown' | 'result'
): Entities {
	return {
		angL: angle(180, 330, 0, 40, { r: 50, label: labels[0], tone }),
		L1: ray(180, 330, 0, armL),
		L2: ray(180, 330, 40, armL),
		V1: dot(180, 330, { r: 6, tone: 'ink' }),
		angR: angle(540, 330, 0, 60, { r: 40, label: labels[1], tone }),
		R1: ray(540, 330, 0, armR),
		R2: ray(540, 330, 60, armR),
		V2: dot(540, 330, { r: 6, tone: 'ink' })
	};
}

/** 360 one-degree ticks around a circle, drawn as one path (each tick is drawn out and back). */
function degreeTicks(cx: number, cy: number, r: number) {
	const pts: number[] = [];
	for (let d = 0; d < 360; d++) {
		const len = d % 10 === 0 ? 12 : d % 5 === 0 ? 8 : 5;
		const c = Math.cos(rad(d));
		const s = Math.sin(rad(d));
		const bx = cx + r * c;
		const by = cy - r * s;
		pts.push(bx, by, cx + (r + len) * c, cy - (r + len) * s, bx, by);
	}
	pts.push(cx + r, cy);
	return polygon(pts, { open: true, width: 1 });
}

/** Where the measured angle sits in steps 6–7. */
const O = { x: 400, y: 240 };
const ARM = 185;

const kindOf = (a: number) =>
	a < 90
		? 'acute'
		: a === 90
			? 'right'
			: a < 180
				? 'obtuse'
				: a === 180
					? 'straight'
					: a < 360
						? 'reflex'
						: 'full turn';

/** Vertex O, protractor and the two arms at `a` degrees. */
function measured(a: number, label: string, tone: 'unknown' | 'result' | 'accent'): Entities {
	const out: Entities = {
		p: protractor(O.x, O.y, 150, { highlight: 'inner' }),
		arm1: ray(O.x, O.y, 0, ARM),
		arm2: ray(O.x, O.y, a, ARM),
		O: dot(O.x, O.y, { r: 6, tone: 'ink' })
	};
	if (a > 0 && a < 360) out.a = angle(O.x, O.y, 0, a, { r: 45, label, tone });
	return out;
}

const lesson: LessonInput = {
	id: 'points-lines-and-angles',
	title: 'Points, lines, rays and measuring angles',
	summary:
		'An angle is an amount of turn, not a length. See why, then measure any angle with a protractor.',
	minutes: 8,
	level: 'intermediate',
	version: 1,
	requires: ['what-is-a-number'],
	metrics: [
		{ key: 'turn', label: 'Turn' },
		{ key: 'kind', label: 'Kind' }
	],
	goals: [
		{ text: 'Tell a point, segment, line and ray apart', step: 3 },
		{ text: 'Know that an angle measures turn, in degrees', step: 5 },
		{ text: 'Measure an angle with a protractor', step: 6 },
		{ text: 'Name acute, right, obtuse, straight and reflex angles', step: 7 }
	],
	steps: [
		{
			short: 'Two openings',
			chapter: 'problem',
			title: 'Which opening is bigger?',
			body: [
				'Here are two corners, drawn with straight lines. One has long sides. One has short sides.',
				'Which one is the <b>bigger angle</b>? Make a guess and keep it in your head. By the end of this lesson you will be able to check it exactly.'
			],
			changes: ['+ two angles with unknown size'],
			metrics: { turn: '?', kind: '?' },
			scene: {
				entities: {
					...comparison(220, 90, ['?', '?'], 'unknown'),
					q: text(400, 80, 'Which angle is bigger?', { size: 26 })
				}
			}
		},
		{
			short: 'Point and segment',
			chapter: 'explore',
			title: 'Start with a dot',
			body: [
				'A <b>point</b> is an exact position. It has no size at all. We draw it as a small dot and give it a capital letter, like A.',
				'Join two points with a straight path and stop at both ends. That piece is a <b>line segment</b>, written AB. You can measure its length.'
			],
			callout: {
				kind: 'concept',
				text: 'A point marks a place. A segment is the straight path between two places.'
			},
			changes: ['− the two angles', '+ points A and B', '+ segment AB'],
			metrics: { turn: '?', kind: '?' },
			scene: {
				entities: {
					ab: segment(250, 260, 550, 260),
					A: dot(250, 260, { r: 7, tone: 'ink', label: 'A' }),
					B: dot(550, 260, { r: 7, tone: 'ink', label: 'B' })
				}
			}
		},
		{
			short: 'Line and ray',
			chapter: 'explore',
			title: 'Lines go on forever',
			body: [
				'Keep going past B and never stop, but keep the stop at A. That is a <b>ray</b>: it starts at one point and goes on forever in one direction, like a beam from a torch.',
				'Keep going in <b>both</b> directions and you get a <b>line</b>. A line has no ends, so it has no length you can measure. The arrows mean "this keeps going".'
			],
			changes: ['~ segment AB can extend into a ray or a line'],
			metrics: { turn: '?', kind: '?' },
			interact: {
				kind: 'toggle',
				key: 'shape',
				label: 'Extend AB',
				value: 'segment',
				options: [
					{ value: 'segment', label: 'segment' },
					{ value: 'ray', label: 'ray' },
					{ value: 'line', label: 'line' }
				]
			},
			scene: { entities: {} },
			live: (v) => {
				const s = String(v.shape);
				const ab =
					s === 'ray'
						? segment(250, 260, 770, 260, { arrow: 'end' })
						: s === 'line'
							? segment(30, 260, 770, 260, { arrow: 'both' })
							: segment(250, 260, 550, 260);
				return {
					scene: {
						entities: {
							ab,
							A: dot(250, 260, { r: 7, tone: 'ink', label: 'A' }),
							B: dot(550, 260, { r: 7, tone: 'ink', label: 'B' }),
							name: text(400, 340, `${s} AB`, { size: 24, tone: 'accent' })
						}
					}
				};
			}
		},
		{
			short: 'Two rays',
			chapter: 'explore',
			title: 'An angle is an amount of turn',
			body: [
				'Put two rays at the same starting point. That point is the <b>vertex</b>. The rays are the <b>arms</b>.',
				'Now turn one arm away from the other, like opening a door. The amount you turned is the <b>angle</b>. Turn a little: small angle. Turn a lot: big angle.'
			],
			callout: {
				kind: 'concept',
				text: 'An angle measures how far one arm has turned from the other. It is not a distance.'
			},
			changes: ['+ vertex O with two arms and an arc'],
			metrics: { turn: '?', kind: '?' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Turn arm 2', min: 0, max: 180, step: 1, value: 0 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const out: Entities = {
					arm1: ray(300, 360, 0, 300),
					arm2: ray(300, 360, a, 260, { tone: 'blue' }),
					O: dot(300, 360, { r: 6, tone: 'ink', label: 'O', labelPos: 'below' })
				};
				if (a > 0) out.a = angle(300, 360, 0, a, { r: 60 });
				return { scene: { entities: out }, metrics: { turn: '?', kind: '?' } };
			}
		},
		{
			short: 'Degrees',
			chapter: 'derive',
			title: 'Where does "degree" come from?',
			body: [
				'We need a unit for turn. People long ago agreed to cut <b>one full turn into 360 equal steps</b>. Each step is called one <b>degree</b>, written 1°.',
				'So a full turn is 360°. Half of it is 180°. A quarter of it is 90°. A 90° angle is the corner of a square page. It is called a <b>right angle</b>, and we mark it with a little square.'
			],
			callout: {
				kind: 'tip',
				text: '360 splits evenly into 2, 3, 4, 5, 6, 8, 9, 10 and 12 equal parts. That makes it handy.'
			},
			changes: ['+ 360 equal steps around a full turn'],
			metrics: { turn: '360°', kind: '?' },
			scene: {
				entities: {
					c: circle(240, 235, 150),
					ticks: degreeTicks(240, 235, 150),
					sweep: arc(240, 235, 185, 5, 355, { arrow: true, dashed: true }),
					a: angle(240, 235, 0, 90, { r: 40 }),
					arm1: ray(240, 235, 0, 150),
					arm2: ray(240, 235, 90, 150, { tone: 'blue' }),
					O: dot(240, 235, { r: 6, tone: 'ink' }),
					work: panel(460, 160, 310, [
						'full turn = 360°',
						'half turn = 360° ÷ 2 = 180°',
						'quarter turn = 360° ÷ 4 = 90°'
					])
				}
			}
		},
		{
			short: 'The protractor',
			chapter: 'technique',
			title: 'Measure an angle with a protractor',
			body: [
				'A <b>protractor</b> is a half circle marked from 0° to 180°. Put its centre on the vertex. Line up its straight edge with one arm.'
			],
			revealBody: [
				'It has two rows of numbers. Use the row that shows <b>0 on the arm you started from</b>, and count up to the other arm. Here that gives 50°.'
			],
			callout: {
				kind: 'warn',
				text: 'The other row shows 130 at the same place. Before you read, ask: "Is this angle smaller or bigger than a square corner?" This one is smaller, so it must be 50°, not 130°.'
			},
			changes: ['+ protractor on the angle'],
			metrics: { turn: '?', kind: '?' },
			predict: {
				question: 'What does this angle measure?',
				choices: [
					{ text: '50°', correct: true },
					{
						text: '130°',
						hint: 'Which row reads 0 on the bottom arm? Count from there. Also, is this corner smaller than a square corner?'
					}
				]
			},
			scene: { entities: measured(50, '?', 'unknown') },
			live: ({ revealed }) => ({
				scene: {
					entities: revealed ? measured(50, '50°', 'result') : measured(50, '?', 'unknown')
				},
				metrics: { turn: revealed ? '50°' : '?', kind: '?' }
			})
		},
		{
			short: 'Names for angles',
			chapter: 'explore',
			title: 'Five kinds of angle',
			body: [
				'Angles get names by size. Smaller than a right angle (less than 90°) is <b>acute</b>. Exactly 90° is a <b>right angle</b>. Between 90° and 180° is <b>obtuse</b>.',
				'Exactly 180° is a <b>straight angle</b>: the arms make one straight line. Between 180° and 360° is a <b>reflex</b> angle: the turn goes more than halfway round.'
			],
			changes: ['~ arm2 can now turn the whole way round'],
			metrics: { turn: '50°', kind: 'acute' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'a', label: 'Turn arm 2', min: 0, max: 360, step: 1, value: 50 }]
			},
			scene: { entities: {} },
			live: (v) => {
				const a = Number(v.a);
				const kind = kindOf(a);
				return {
					scene: {
						entities: {
							...measured(a, `${a}°`, 'accent'),
							kind: text(130, 400, kind, { size: 26, tone: 'accent' })
						}
					},
					metrics: { turn: `${a}°`, kind }
				};
			}
		},
		{
			short: 'Back to the question',
			chapter: 'predict',
			title: 'Do longer arms mean a bigger angle?',
			body: ['Back to the two angles from the start.'],
			revealBody: [
				'Measure them. The long-armed angle is <b>40°</b>. The short-armed angle is <b>60°</b>. The short one is bigger!',
				'Watch the arms grow and shrink. The turn between them never changes, so the angle never changes. <b>Arm length has nothing to do with angle size.</b>'
			],
			callout: {
				kind: 'warn',
				text: 'Long arms can make an angle look bigger, but an angle measures turn, not length. Stretching or shortening the arms changes nothing.'
			},
			changes: ['~ angL = 40°, angR = 60°', '~ arm lengths swap'],
			metrics: { turn: '?', kind: '?' },
			predict: {
				question: 'Which angle is bigger?',
				choices: [
					{
						text: 'the long-armed one',
						hint: 'Measure the turn between the arms, not how long they are.'
					},
					{ text: 'the short-armed one', correct: true },
					{ text: 'they are equal', hint: 'Put the protractor on each one. Do they read the same?' }
				]
			},
			scene: { entities: comparison(220, 90, ['?', '?'], 'unknown') },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: comparison(90, 220, ['40°', '60°'], 'result') },
							metrics: { turn: '40° and 60°', kind: 'acute' }
						}
					: {}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A point is a position; a segment has two ends; a ray has one end; a line has none.</li><li>An angle is the amount of turn between two arms that share a vertex.</li><li>One full turn is 360°, a half turn is 180°, a right angle is 90°.</li><li>Acute < 90° < obtuse < 180° < reflex < 360°.</li><li>On a protractor, count from the 0 on your starting arm.</li><li>Arm length never changes the size of an angle.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when two angles sit side by side, their sizes are linked. You will find the missing one without a protractor.'
			},
			changes: ['− the comparison angles', '+ summary icons'],
			metrics: { turn: '50°', kind: 'acute' },
			scene: {
				entities: {
					pt: dot(70, 250, { r: 7, tone: 'ink' }),
					seg: segment(150, 250, 270, 250),
					segA: dot(150, 250, { r: 6, tone: 'ink' }),
					segB: dot(270, 250, { r: 6, tone: 'ink' }),
					ry: ray(310, 250, 0, 120, { start: true }),
					ln: segment(460, 250, 590, 250, { arrow: 'both' }),
					p: protractor(690, 270, 70, { highlight: 'inner' }),
					arm1: ray(690, 270, 0, 85),
					arm2: ray(690, 270, 50, 85),
					a: angle(690, 270, 0, 50, { r: 24 }),
					O: dot(690, 270, { r: 5, tone: 'ink' }),
					c1: text(70, 320, 'point', { size: 18, bold: false }),
					c2: text(210, 320, 'segment', { size: 18, bold: false }),
					c3: text(370, 320, 'ray', { size: 18, bold: false }),
					c4: text(525, 320, 'line', { size: 18, bold: false }),
					c5: text(690, 320, 'angle: 50°', { size: 18, bold: false })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'An angle measures 205°. What kind of angle is it?',
			choices: [
				{ text: 'acute' },
				{ text: 'obtuse' },
				{ text: 'reflex', correct: true },
				{ text: 'right' }
			],
			explain:
				'205° is more than a half turn (180°) but less than a full turn (360°), so it is reflex.'
		},
		{
			kind: 'number',
			question: 'The minute hand of a clock moves from 12 to 3. How many degrees does it turn?',
			answer: 90,
			unit: '°',
			explain: '12 to 3 is a quarter of the clock face, and a quarter of 360° is 90°.'
		}
	]
};

export default lesson;
