import type { Entity, Tone } from '@dfs/engine';
import {
	circle,
	counter,
	panel,
	polygon,
	rect,
	ruler,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/03-measuring-length.md
 * No physics kit yet, so the instruments are built from math-2d pieces:
 * - vernier calliper: a small outline (beam, fixed jaw, sliding jaw, housing)
 *   at 6 units per mm, plus a zoomed main scale (40 units per mm) and a
 *   sliding vernier scale whose 10 steps span 9 mm (36 units each);
 * - screw gauge: frame, anvil, spindle, sleeve and thimble at 70 units per
 *   mm; the thimble's edge marks (0.01 mm each) are drawn around the line.
 * Ids stay fixed (mt0…mt16 main ticks, vt0…vt10 vernier ticks, th-5…th5
 * thimble marks) so scales slide instead of popping.
 *
 * Checked: vernier least count 1 − 0.9 = 0.1 mm; marble 15 + 7 × 0.1 =
 * 15.7 mm (line 7 at 15.7 + 6.3 = 22 mm); screw gauge 0.5 ÷ 50 = 0.01 mm;
 * wire 0.5 + 23 × 0.01 = 0.73 mm; parallax ±2 mm around 8.4 cm.
 */

type Entities = Record<string, Entity>;

/** "15.7", "1", "0.73": no float noise, no trailing zeros. */
const num = (v: number) => String(Number(v.toFixed(4)));

// ── Step 1: a marble between two blocks on a ruler ─────────────────────────
const MARBLE = 15.7; // mm
const R1X = 80; // ruler's 0 mark
const R1 = 16; // units per mm
const x1 = (mm: number) => R1X + mm * R1;

function marbleOnRuler(): Entities {
	const left = x1(10);
	const right = x1(10 + MARBLE);
	const r = (MARBLE / 2) * R1;
	return {
		rule: ruler(R1X, 300, 640, 0, 4, { major: 1, minor: 10 }),
		ruleU: text(R1X + 652, 323, 'cm', { size: 16, anchor: 'start', tone: 'muted' }),
		blockA: rect(left - 60, 90, 60, 200, { tone: 'given', fill: 0.5 }),
		blockB: rect(right, 90, 60, 200, { tone: 'given', fill: 0.5 }),
		marble: counter((left + right) / 2, 298 - r, { style: 'marble', r, tone: 'blue' }),
		guideA: segment(left, 290, left, 318, { dashed: true, tone: 'accent', width: 2 }),
		guideB: segment(right, 290, right, 318, { dashed: true, tone: 'accent', width: 2 }),
		blockAL: text(left - 30, 72, 'block', { size: 15, tone: 'muted' }),
		blockBL: text(right + 30, 72, 'block', { size: 15, tone: 'muted' })
	};
}

// ── Step 2: parallax, seen from the side ───────────────────────────────────
const TIP_X = 380; // the 8.4 cm point on a 7–10 cm ruler, 200 units per cm
const TIP_Y = 185;
const SCALE_Y = 240;
const EYE_Y = 70;
/** Sight-line stretch from the tip down to the scale; eyes sit so the error is 2 mm (40 units). */
const STRETCH = (SCALE_Y - EYE_Y) / (TIP_Y - EYE_Y);
const EYE_D = 40 / (STRETCH - 1);

type EyeKey = 'left' | 'above' | 'right';
const EYES: Record<EyeKey, { x: number; read: string; note: string; tone: Tone }> = {
	left: { x: TIP_X - EYE_D, read: '8.6 cm', note: 'too big', tone: 'error' },
	above: { x: TIP_X, read: '8.4 cm', note: 'correct', tone: 'result' },
	right: { x: TIP_X + EYE_D, read: '8.2 cm', note: 'too small', tone: 'error' }
};

function parallax(key: EyeKey) {
	const eye = EYES[key];
	const hit = eye.x + (TIP_X - eye.x) * STRETCH;
	const out: Entities = {
		rule: ruler(100, SCALE_Y, 600, 7, 10, { major: 1, minor: 10 }),
		ruleU: text(712, SCALE_Y + 23, 'cm', { size: 16, anchor: 'start', tone: 'muted' }),
		pencil: polygon([30, 170, 340, 170, TIP_X, TIP_Y, 340, 200, 30, 200], {
			tone: 'given',
			fill: 0.5
		}),
		pencilL: text(180, 185, 'pencil', { size: 15 })
	};
	(Object.keys(EYES) as EyeKey[]).forEach((k) => {
		const on = k === key;
		out[`eye_${k}`] = circle(EYES[k].x, EYE_Y, 15, { alpha: on ? 1 : 0.25 });
		out[`pup_${k}`] = counter(EYES[k].x, EYE_Y, { r: 6, tone: 'ink', alpha: on ? 1 : 0.25 });
	});
	out.eyeL = text(eye.x, 38, 'your eye', { size: 14, tone: 'muted' });
	out.sight = segment(eye.x, EYE_Y + 15, hit, SCALE_Y, {
		dashed: true,
		width: 2,
		tone: eye.tone
	});
	out.read = text(400, 335, `You read ${eye.read}: ${eye.note}`, { size: 22, tone: eye.tone });
	return {
		scene: { entities: out },
		metrics: { tool: 'Ruler', step: '1 mm', reading: eye.read }
	};
}

// ── Steps 3–4: the vernier calliper ────────────────────────────────────────
const SX0 = 80; // x of the first main-scale mark in the zoom
const SU = 40; // zoom: units per mm
const LINE_Y = 255; // where the main and vernier scales meet
const MZ = 70; // small calliper: x of the main-scale zero
const MU = 6; // small calliper: units per mm

/** The small calliper with its jaws `gap` mm apart (and the marble if it is held). */
function calliper(gap: number, marble: boolean): Entities {
	const jaw = MZ + gap * MU;
	return {
		beam: rect(50, 34, 350, 16, { tone: 'muted', fill: 0.35 }),
		jawA: rect(MZ - 16, 34, 16, 121, { tone: 'muted', fill: 0.6 }),
		jawB: rect(jaw, 34, 16, 121, { tone: 'blue', fill: 0.5 }),
		house: rect(jaw, 26, 70, 32, { tone: 'blue', fill: 0.3 }),
		...(marble
			? {
					ball: counter(MZ + (MARBLE / 2) * MU, 102, {
						style: 'marble',
						r: (MARBLE / 2) * MU,
						tone: 'blue'
					})
				}
			: {})
	};
}

/** Zoomed main scale from m0 to m0 + 16 mm, and the vernier with its zero at `zero` mm. */
function scales(m0: number, zero: number): { entities: Entities; line: number; mark: number } {
	const tenths = Math.round(zero * 10);
	const line = tenths % 10; // the vernier line that lines up
	const mark = (tenths + 9 * line) / 10; // …with this main-scale mark (mm)
	const vz = SX0 + (zero - m0) * SU;
	const out: Entities = {
		mainBar: rect(60, 210, 680, LINE_Y - 210, { tone: 'given', fill: 0.3 }),
		mainCap: text(60, 175, 'main scale', { size: 14, anchor: 'start', tone: 'muted' }),
		mainUnit: text(760, 233, 'mm', { size: 14, tone: 'muted' }),
		vBar: rect(vz - 16, LINE_Y, 392, 45, { tone: 'blue', fill: 0.2 }),
		vCap: text(vz - 16, 340, 'vernier scale', { size: 14, anchor: 'start', tone: 'blue' })
	};
	for (let i = 0; i <= 16; i++) {
		const mm = m0 + i;
		const x = SX0 + i * SU;
		const hot = mm === mark;
		const len = mm % 10 === 0 ? 30 : mm % 5 === 0 ? 22 : 14;
		out[`mt${i}`] = segment(x, LINE_Y, x, LINE_Y - len, {
			width: hot ? 3.5 : 1.5,
			tone: hot ? 'result' : 'ink'
		});
		if (mm % 5 === 0) out[`ml${mm}`] = text(x, 196, String(mm), { size: 15 });
	}
	for (let k = 0; k <= 10; k++) {
		const x = vz + k * 0.9 * SU;
		const hot = k === line || (line === 0 && k === 10);
		out[`vt${k}`] = segment(x, LINE_Y, x, LINE_Y + (k % 5 === 0 ? 22 : 14), {
			width: hot ? 3.5 : 1.5,
			tone: hot ? 'result' : 'blue'
		});
		if (k % 5 === 0) out[`vl${k}`] = text(x, 316, String(k), { size: 15, tone: 'blue' });
	}
	return { entities: out, line, mark };
}

function vernierTrick(gap: number) {
	const { entities, line } = scales(0, gap);
	const g = gap.toFixed(1);
	const say =
		Math.round(gap * 10) === 0
			? 'Jaws closed: the zeros line up'
			: line === 0
				? `Jaws open ${g} mm: the zero sits on the ${num(gap)} mm mark`
				: `Jaws open ${g} mm: line ${line} lines up`;
	return {
		scene: {
			entities: {
				...calliper(gap, false),
				work: panel(
					430,
					30,
					340,
					[
						'10 vernier steps = 9 mm',
						'1 vernier step = 0.9 mm',
						'$1\\ \\text{mm} - 0.9\\ \\text{mm} = 0.1\\ \\text{mm}$'
					],
					{ title: 'Least count', size: 17, highlight: 2 }
				),
				...entities,
				say: text(400, 378, say, { size: 20, tone: 'result' })
			}
		},
		metrics: { tool: 'Vernier calliper', step: '0.1 mm', reading: `${g} mm` }
	};
}

function readMarble(revealed: boolean) {
	const { entities } = scales(10, MARBLE);
	return {
		scene: {
			entities: {
				...calliper(MARBLE, true),
				work: panel(
					430,
					30,
					340,
					revealed
						? ['Main scale: 15 mm', 'Line 7: 7 × 0.1 mm = 0.7 mm', `Marble: ${num(MARBLE)} mm`]
						: ['Main scale: ?', 'Vernier line: ?'],
					{ title: 'Reading', size: 17, ...(revealed ? { highlight: 2 } : {}) }
				),
				...entities,
				say: revealed
					? text(400, 378, `Marble: ${num(MARBLE)} mm`, { size: 20, tone: 'result' })
					: text(400, 378, 'Read the zero first, then find the line', { size: 20, tone: 'muted' })
			}
		},
		metrics: {
			tool: 'Vernier calliper',
			step: '0.1 mm',
			reading: revealed ? `${num(MARBLE)} mm` : '?'
		}
	};
}

// ── Steps 5–6: the screw gauge ─────────────────────────────────────────────
const GU = 70; // units per mm
const ANVIL = 110; // x of the anvil's face
const ZERO = 370; // x of the sleeve's 0 mark
const CY = 230; // the sleeve's reference line
const WIRE = 0.73; // mm

/** The screw gauge opened to `gap` mm. `wire` puts a wire in the gap; `reading` is the bottom panel. */
function gauge(gap: number, wire: boolean, reading: string[]): Entities {
	const n = Math.round(gap * 100); // hundredths of a mm
	const mark = n % 50; // thimble mark on the line
	const edge = ZERO + gap * GU;
	const out: Entities = {
		least: panel(440, 20, 330, ['1 turn = 0.5 mm', '50 marks: 1 mark = 0.01 mm'], {
			title: 'Least count',
			size: 17
		}),
		frame: polygon([100, 250, 100, 350, 340, 350, 340, 260], {
			open: true,
			width: 10,
			tone: 'muted'
		}),
		anvil: rect(ANVIL - 20, 210, 20, 40, { tone: 'muted', fill: 0.6 }),
		anvilL: text(100, 190, 'anvil', { size: 15, tone: 'muted' }),
		spindle: rect(ANVIL + gap * GU, 213, 330 - ANVIL - gap * GU, 34, { tone: 'muted', fill: 0.25 }),
		block: rect(330, 200, 20, 60, { tone: 'muted', fill: 0.6 }),
		sleeve: rect(350, 205, edge + 20 - 350, 50, { tone: 'given', fill: 0.3 }),
		sleeveL: text(352, 312, 'sleeve', { size: 15, anchor: 'start', tone: 'muted' }),
		refLine: segment(350, CY, edge, CY, { width: 1.5 })
	};
	for (let k = 0; ZERO + k * GU <= edge + 0.5; k++) {
		const x = ZERO + k * GU;
		out[`mm${k}`] = segment(x, CY, x, CY - 18, { width: 1.5 });
		if (x <= edge - 10) out[`mmL${k}`] = text(x, 192, String(k), { size: 15 });
	}
	for (let k = 0; ZERO + (k + 0.5) * GU <= edge + 0.5; k++) {
		const x = ZERO + (k + 0.5) * GU;
		out[`half${k}`] = segment(x, CY, x, CY + 18, { width: 1.5 });
	}
	if (wire)
		out.wire = circle(ANVIL + (gap * GU) / 2, CY, (gap * GU) / 2, { filled: true, tone: 'accent' });
	out.thimble = rect(edge, 170, 140, 120, { tone: 'blue', fill: 0.25 });
	out.ratchet = rect(edge + 140, 205, 30, 50, { tone: 'muted', fill: 0.4 });
	out.thimbleL = text(edge + 70, 155, 'thimble', { size: 15, tone: 'blue' });
	for (let j = -5; j <= 5; j++) {
		const d = (((mark + j) % 50) + 50) % 50;
		const y = CY - j * 10;
		const hot = j === 0;
		out[`th${j}`] = segment(edge, y, edge + (d % 5 === 0 ? 22 : 12), y, {
			width: hot ? 3 : 1.5,
			tone: hot ? 'result' : 'ink'
		});
		if (d % 5 === 0) out[`thL${j}`] = text(edge + 40, y, String(d), { size: 14 });
	}
	out.read = panel(420, 318, 350, reading, { size: 17 });
	return out;
}

/** Sleeve and thimble parts of a gap, e.g. 1.25 mm → [1, 25]. */
function parts(gap: number): [number, number] {
	const n = Math.round(gap * 100);
	return [Math.floor(n / 50) / 2, n % 50];
}

function turnGauge(gap: number) {
	const [s, m] = parts(gap);
	return {
		scene: {
			entities: gauge(gap, false, [
				`Sleeve ${num(s)} mm + thimble ${m} × 0.01 mm`,
				`Gap: ${gap.toFixed(2)} mm`
			])
		},
		metrics: { tool: 'Screw gauge', step: '0.01 mm', reading: `${gap.toFixed(2)} mm` }
	};
}

function readWire(revealed: boolean) {
	const [s, m] = parts(WIRE);
	return {
		scene: {
			entities: gauge(
				WIRE,
				true,
				revealed
					? [`Sleeve ${num(s)} mm + thimble ${m} × 0.01 mm`, `Wire: ${WIRE.toFixed(2)} mm`]
					: ['Sleeve: ? mm', 'Thimble: ? × 0.01 mm']
			)
		},
		metrics: {
			tool: 'Screw gauge',
			step: '0.01 mm',
			reading: revealed ? `${WIRE.toFixed(2)} mm` : '?'
		}
	};
}

const lesson: LessonInput = {
	id: 'measuring-length',
	title: 'Rulers, vernier callipers and screw gauges',
	summary:
		'A ruler says a marble is “between 15 and 16 mm”. Two clever scales read it to 0.1 mm, and a wire to 0.01 mm.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['si-units'],
	metrics: [
		{ key: 'tool', label: 'Tool' },
		{ key: 'step', label: 'Smallest step' },
		{ key: 'reading', label: 'Reading' }
	],
	goals: [
		{ text: 'Read a ruler correctly, with your eye straight above the mark', step: 2 },
		{ text: 'Read a vernier calliper to 0.1 mm', step: 4 },
		{ text: 'Read a screw gauge to 0.01 mm', step: 6 },
		{ text: 'Choose the right tool for the job', step: 7 }
	],
	steps: [
		{
			short: 'Between two marks',
			chapter: 'problem',
			title: 'How wide is the marble?',
			body: [
				'A ruler is marked in millimetres (mm): 10 of them make a centimetre. To measure a marble, hold it between two blocks and read where the blocks’ faces meet the ruler.',
				'The left face is at 1.0 cm. The right face is between 2.5 cm and 2.6 cm. So the marble is between 15 mm and 16 mm wide. How can you read it more finely than the smallest mark?'
			],
			callout: {
				kind: 'concept',
				text: 'The smallest step a tool can read is called its least count. A ruler’s least count is 1 mm.'
			},
			changes: ['+ ruler', '+ marble between two blocks', '+ the question'],
			metrics: { tool: 'Ruler', step: '1 mm', reading: '?' },
			scene: {
				entities: {
					...marbleOnRuler(),
					q1: text(665, 150, 'How wide?', { size: 24 }),
					q2: text(665, 215, '? mm', { size: 48, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Where you look',
			chapter: 'explore',
			title: 'Read a ruler the right way',
			body: [
				'The pencil’s tip lies a little above the ruler’s marks. So where you put your eye changes the mark you see behind the tip.',
				'Switch the eye. From the left you read 8.6 cm, and from the right 8.2 cm. Only from <b>straight above</b> do you read the true length, 8.4 cm.'
			],
			callout: {
				kind: 'warn',
				text: 'Looking at a scale from the side gives the wrong reading. This is called parallax error. Always put your eye straight above the mark (or level with it, for a scale on a wall).'
			},
			changes: [
				'− marble and blocks',
				'+ pencil on a ruler, seen from the side',
				'+ three places for your eye'
			],
			metrics: parallax('left').metrics,
			interact: {
				kind: 'toggle',
				key: 'eye',
				label: 'Your eye',
				value: 'left',
				options: [
					{ value: 'left', label: 'Eye to the left' },
					{ value: 'above', label: 'Eye straight above' },
					{ value: 'right', label: 'Eye to the right' }
				]
			},
			scene: parallax('left').scene,
			live: (v) => {
				const k = String(v.eye);
				return parallax(k === 'above' || k === 'right' ? k : 'left');
			}
		},
		{
			short: 'The vernier trick',
			chapter: 'derive',
			title: 'How a sliding scale reads 0.1 mm',
			body: [
				'A <b>vernier calliper</b> grips an object between two jaws. One jaw slides, and it carries a small second scale: the <b>vernier scale</b>.',
				'The vernier fits 10 steps into 9 mm, so each step is 0.9 mm: <b>0.1 mm shorter</b> than a millimetre. Open the jaws 0.3 mm and line 3 lands on the 3 mm mark, because 0.3 mm + 3 × 0.9 mm = 3 mm. Drag the slider and watch which line lines up.'
			],
			callout: {
				kind: 'insight',
				text: 'The line that lines up tells you how many tenths of a millimetre to add. So a vernier calliper’s least count is 0.1 mm.'
			},
			changes: [
				'− pencil and eyes',
				'+ vernier calliper',
				'+ zoomed main and vernier scales',
				'+ jaw slider'
			],
			metrics: vernierTrick(0.3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'gap', label: 'Jaw gap (mm)', min: 0, max: 2, step: 0.1, value: 0.3 }]
			},
			scene: vernierTrick(0.3).scene,
			live: (v) => vernierTrick(Number(v.gap))
		},
		{
			short: 'Read the marble',
			chapter: 'predict',
			title: 'How wide is the marble?',
			body: [
				'Now the marble sits between the jaws. Read two things. First, where is the vernier’s <b>zero</b> on the main scale? Second, which vernier line lines up exactly with a main-scale mark?'
			],
			revealBody: [
				'The zero is just past <b>15 mm</b>, and <b>line 7</b> lines up. Each line is worth 0.1 mm, so the marble is 15 mm + 7 × 0.1 mm = <b>15.7 mm</b>.',
				'The ruler could only say “between 15 and 16 mm”. The vernier says 15.7 mm.'
			],
			callout: {
				kind: 'tip',
				text: 'Read the main scale at the vernier’s zero. Then add the lined-up line × 0.1 mm.'
			},
			changes: [
				'+ marble in the jaws',
				'~ scales move to 10–26 mm',
				'~ (after you answer) the reading fills in'
			],
			metrics: readMarble(false).metrics,
			predict: {
				question: 'How wide is the marble?',
				choices: [
					{
						text: '16 mm',
						hint: '16 mm is the nearest main-scale mark. The vernier tells you how far past 15 mm the zero is.'
					},
					{
						text: '22 mm',
						hint: '22 mm is the mark that line 7 meets. Read the main scale at the vernier’s zero, not at the line that lines up.'
					},
					{ text: '15.7 mm', correct: true },
					{
						text: '15.07 mm',
						hint: 'Each vernier line is worth 0.1 mm, so line 7 means 0.7 mm, not 0.07 mm.'
					}
				]
			},
			scene: readMarble(false).scene,
			live: ({ revealed }) => readMarble(revealed === true)
		},
		{
			short: 'The screw gauge',
			chapter: 'explore',
			title: 'A screw that reads 0.01 mm',
			body: [
				'For something thinner, like a wire, use a <b>screw gauge</b> (also called a micrometer). Turning the <b>thimble</b> screws the spindle towards the anvil, or away from it.',
				'One full turn moves it <b>0.5 mm</b>. The thimble has 50 marks round its edge, so one mark is 0.5 mm ÷ 50 = <b>0.01 mm</b>. Drag the slider to turn it.'
			],
			callout: {
				kind: 'concept',
				text: 'To read it, add two parts. The sleeve shows whole and half millimetres; the thimble mark on the line adds hundredths of a millimetre.'
			},
			changes: ['− calliper and scales', '+ screw gauge', '+ thimble slider'],
			metrics: turnGauge(1.25).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'gap', label: 'Gap (mm)', min: 0, max: 2.5, step: 0.01, value: 1.25 }]
			},
			scene: turnGauge(1.25).scene,
			live: (v) => turnGauge(Number(v.gap))
		},
		{
			short: 'Read the wire',
			chapter: 'predict',
			title: 'How thick is the wire?',
			body: [
				'A copper wire is gripped between the anvil and the spindle. Read the sleeve first, then the thimble mark on the line. How thick is the wire?'
			],
			revealBody: [
				'The sleeve shows the half-millimetre mark below the line: <b>0.5 mm</b>. Thimble mark 23 is on the line: 23 × 0.01 mm = 0.23 mm. So the wire is 0.5 mm + 0.23 mm = <b>0.73 mm</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Before you measure, close the gauge with nothing inside. If it doesn’t read 0.00 mm, that “zero error” must be taken off every reading.'
			},
			changes: [
				'+ wire in the gauge',
				'~ gap → 0.73 mm',
				'~ (after you answer) the reading fills in'
			],
			metrics: readWire(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The wire is … mm thick.',
				answer: WIRE,
				tolerance: 0.001,
				hints: [
					{
						values: [0.23],
						text: 'You missed the half-millimetre mark below the line. Add 0.5 mm.'
					},
					{
						values: [23, 23.5],
						text: 'Thimble marks are hundredths of a millimetre: 23 marks = 0.23 mm.'
					}
				],
				otherHint: 'Sleeve: 0.5 mm. Thimble: 23 × 0.01 mm = 0.23 mm. Add them.'
			},
			scene: readWire(false).scene,
			live: ({ revealed }) => readWire(revealed === true)
		},
		{
			short: 'Pick the tool',
			chapter: 'insight',
			title: 'The right tool for the job',
			body: [
				'Each tool reads a step 10 times smaller than the one before: a ruler reads 1 mm, a vernier calliper 0.1 mm and a screw gauge 0.01 mm.',
				'Choose the tool to suit the job. A screw gauge can’t hold a book, and a ruler can’t measure a hair: a human hair is only about 0.07 mm thick.'
			],
			changes: ['− screw gauge', '+ table of the three tools'],
			metrics: { tool: 'Screw gauge', step: '0.01 mm', reading: '0.73 mm' },
			scene: {
				entities: {
					tools: table(
						90,
						100,
						[
							['Tool', 'Smallest step', 'Good for'],
							['Ruler', '1 mm', 'books, pencils, rooms'],
							['Vernier calliper', '0.1 mm', 'marbles, coins, pipes'],
							['Screw gauge', '0.01 mm', 'wires, paper, hair']
						],
						{ colW: [210, 160, 250], rowH: 50, size: 17 }
					),
					hair: text(400, 350, 'A human hair: about 0.07 mm', { size: 20, tone: 'accent' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Read a scale with your eye <b>straight above</b> the mark, or you get parallax error.</li><li>The <b>least count</b> is the smallest step a tool can read: ruler 1 mm, vernier calliper 0.1 mm, screw gauge 0.01 mm.</li><li>Vernier: main scale at the vernier’s zero, plus <b>lined-up line × 0.1 mm</b>.</li><li>Screw gauge: sleeve (whole and half mm), plus <b>thimble mark × 0.01 mm</b>.</li><li>Check the zero first, and pick the tool that suits the size.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: measuring time. How do clocks, pendulums and stopwatches split a second?'
			},
			changes: ['− table', '+ recap card'],
			metrics: { tool: 'Screw gauge', step: '0.01 mm', reading: '0.73 mm' },
			scene: {
				entities: {
					rules: panel(
						90,
						70,
						620,
						[
							'Eye straight above the mark: no parallax',
							'Ruler 1 mm · vernier 0.1 mm · screw gauge 0.01 mm',
							'Vernier: main scale at its zero + line × 0.1 mm',
							'Screw gauge: sleeve + thimble mark × 0.01 mm',
							'Check the zero; pick the tool to suit the size'
						],
						{ title: 'Rules', size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You need the thickness of a thread, about 0.3 mm. Which tool is best?',
			choices: [
				{ text: 'a metre ruler' },
				{ text: 'a screw gauge', correct: true },
				{ text: 'a vernier calliper' },
				{ text: 'a tape measure' }
			],
			explain: 'Only the screw gauge reads to 0.01 mm, fine enough for something this thin.'
		},
		{
			kind: 'number',
			question:
				'On a vernier calliper, the vernier’s zero is just past 23 mm on the main scale, and line 4 lines up. What is the reading, in mm?',
			answer: 23.4,
			unit: 'mm',
			explain: 'Main scale plus lined-up line × 0.1 mm: 23 mm + 4 × 0.1 mm = 23.4 mm.'
		}
	]
};

export default lesson;
