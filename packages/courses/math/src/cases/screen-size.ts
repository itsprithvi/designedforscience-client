import type { Entity } from '@dfs/engine';
import { counter, grid, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/screen-size.md
 * A TV is drawn from rects (bezel, screen), a neck and a foot, standing on a
 * cabinet whose top is at y = CAB. Its picture is 16:9, so a diagonal of d
 * inches gives width 16d/√337 and height 9d/√337. The 55-inch TV keeps the
 * ids a* (steps 1–4, 6) and the 65-inch keeps b* (steps 4–7).
 */

type Entities = Record<string, Entity>;

const CAB = 365;
const DIAG_UNITS = Math.hypot(16, 9); // √337 ≈ 18.358
const dims = (d: number) => ({ w: (d * 16) / DIAG_UNITS, h: (d * 9) / DIAG_UNITS });
const area = (d: number) => dims(d).w * dims(d).h;
const fmt1 = (v: number) => v.toFixed(1);
const fmtInt = (v: number) => Math.round(v).toLocaleString('en-US');

interface Box {
	left: number;
	top: number;
	w: number;
	h: number;
}

/** The screen rectangle of a d-inch TV at s scene units per inch, centred at cx. */
function screenBox(cx: number, d: number, s: number): Box {
	const { w, h } = dims(d);
	return { left: cx - (w * s) / 2, top: CAB - 30 - h * s, w: w * s, h: h * s };
}

/** A TV: bezel, screen, neck and foot, plus its diagonal (optional label). */
function tv(p: string, b: Box, diagLabel?: string, showDiag = true): Entities {
	const cx = b.left + b.w / 2;
	const out: Entities = {
		[`${p}bezel`]: rect(b.left - 7, b.top - 7, b.w + 14, b.h + 14, {
			tone: 'ink',
			fill: 0,
			width: 6
		}),
		[`${p}screen`]: rect(b.left, b.top, b.w, b.h, { tone: 'blue', fill: 0.25, width: 0 }),
		[`${p}neck`]: rect(cx - 8, b.top + b.h + 7, 16, 17, { tone: 'ink', fill: 0.8, width: 1 }),
		[`${p}foot`]: rect(cx - 50, CAB - 6, 100, 6, { tone: 'ink', fill: 0.8, width: 1 })
	};
	if (showDiag)
		out[`${p}diag`] = segment(b.left + 6, b.top + b.h - 6, b.left + b.w - 6, b.top + 6, {
			tone: 'accent',
			width: 3,
			arrow: 'both',
			label: diagLabel
		});
	return out;
}

/** A 16 × 9 grid of squares laid over a screen. */
const screenGrid = (id: string, b: Box): Entities => ({
	[id]: grid(b.left, b.top, 9, 16, {
		cell: b.w / 16,
		regions: [{ r0: 0, r1: 9, c0: 0, c1: 16, tone: 'blue' }]
	})
});

const cabinet = (x: number, w: number) => ({
	cabinet: rect(x, CAB, w, 45, { tone: 'accent', fill: 0.3 })
});
const lamp = () => ({ lamp: counter(715, 320, { style: 'lamp', r: 44 }) });

// Steps 1–3: the 55-inch at 7 units per inch.
const A1 = screenBox(310, 55, 7);
const A3 = screenBox(290, 55, 7);
// Steps 4 and 6: 55 and 65 side by side at 5 units per inch.
const A4 = screenBox(200, 55, 5);
const B4 = screenBox(560, 65, 5);

const SLIDER_CX = 250;

function sliderScene(d: number): Entities {
	const b = screenBox(SLIDER_CX, d, 5);
	const g = screenBox(SLIDER_CX, 55, 5);
	const { w, h } = dims(d);
	return {
		...cabinet(40, 440),
		...tv('b', b, `${d} inches`),
		ghost: rect(g.left, g.top, g.w, g.h, { tone: 'accent', fill: 0, dashed: true, width: 2 }),
		ghostL: text(500, 320, 'dashed outline: 55-inch', {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		}),
		readout: table(
			500,
			60,
			[
				['Diagonal', `${d} in`],
				['Width', `${fmt1(w)} in`],
				['Height', `${fmt1(h)} in`],
				['Area', `${fmtInt(w * h)} sq in`],
				['vs 55-inch', `× ${(area(d) / area(55)).toFixed(2)}`]
			],
			{ colW: [130, 140], rowH: 44, header: false, size: 18, highlightRow: 4 }
		)
	};
}

const sliderMetrics = (d: number) => ({
	diag: `${d} in`,
	width: `${fmt1(dims(d).w)} in`,
	height: `${fmt1(dims(d).h)} in`,
	area: `${fmtInt(area(d))} sq in`
});

function predictScene(revealed: boolean): Entities {
	const out: Entities = {
		...cabinet(40, 720),
		...tv('a', A4, '55 inches'),
		...tv('b', B4, '65 inches'),
		aArea: text(A4.left + A4.w / 2, A4.top - 30, revealed ? 'area ≈ 1,290 sq in' : 'area = ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		}),
		bArea: text(B4.left + B4.w / 2, B4.top - 30, revealed ? 'area ≈ 1,805 sq in' : 'area = ?', {
			size: 18,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed) {
		out.ghost = rect(B4.left, B4.top + B4.h - A4.h, A4.w, A4.h, {
			tone: 'accent',
			fill: 0,
			dashed: true,
			width: 2
		});
		out.times = text(400, 70, 'about 1.40 times the picture', { size: 22, tone: 'result' });
	}
	return out;
}

const W65 = fmt1(dims(65).w);
const H65 = fmt1(dims(65).h);

const lesson: CaseStudyInput['lesson'] = {
	id: 'screen-size',
	title: 'What "55-inch TV" really measures',
	summary:
		"A TV's size is one slanted line. Find its width and height, and see why 65 inches is so much more than 55.",
	level: 'intermediate',
	minutes: 6,
	version: 1,
	metrics: [
		{ key: 'diag', label: 'Diagonal' },
		{ key: 'width', label: 'Width' },
		{ key: 'height', label: 'Height' },
		{ key: 'area', label: 'Area' }
	],
	steps: [
		{
			short: 'The 55-inch TV',
			chapter: 'problem',
			title: 'How wide is a 55-inch TV?',
			body: [
				'TVs are sold by one number. This one is a <b>55-inch</b> TV. An inch is an old unit of length still used for screens: 1 inch = 2.54 cm.',
				'But the 55 inches is not the width. It is the slanted line from one corner of the picture to the opposite corner, called the <b>diagonal</b>. So how wide and how tall is the picture?'
			],
			changes: ['+ cabinet, TV and lamp', '+ 55-inch diagonal', '+ width = ?, height = ?'],
			metrics: { diag: '55 in', width: '?', height: '?', area: '?' },
			scene: {
				entities: {
					...cabinet(60, 560),
					...tv('a', A1, '55 inches'),
					...lamp(),
					wL: text(A1.left + A1.w / 2, A1.top - 30, 'width = ?', { size: 20, tone: 'unknown' }),
					hL: text(A1.left - 18, A1.top + A1.h / 2, 'height = ?', {
						size: 20,
						tone: 'unknown',
						anchor: 'end'
					}),
					inch: text(690, 80, '1 inch = 2.54 cm', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: '16 by 9',
			chapter: 'explore',
			title: 'The shape is fixed: 16 by 9',
			body: [
				'Almost every TV picture has the same shape. For every <b>16</b> steps across, it goes <b>9</b> steps up. We write this ratio as <b>16 : 9</b>, read "16 to 9".',
				'Cover the screen with squares and you get 16 columns and 9 rows. The squares are the same on any 16 : 9 TV. Only their size changes.'
			],
			callout: {
				kind: 'concept',
				text: 'A ratio compares two amounts. 16 : 9 says the width is 16 parts when the height is 9 of the same parts.'
			},
			changes: ['+ 16 × 9 grid of squares', '+ labels 16 and 9', '− width = ?, height = ?'],
			metrics: { diag: '55 in', width: '16 parts', height: '9 parts', area: '?' },
			scene: {
				entities: {
					...cabinet(60, 560),
					...screenGrid('aGrid', A1),
					...tv('a', A1, '55 inches'),
					...lamp(),
					wL: text(A1.left + A1.w / 2, A1.top - 30, '16 squares across', {
						size: 20,
						tone: 'accent'
					}),
					hL: text(A1.left - 18, A1.top + A1.h / 2, '9 up', {
						size: 20,
						tone: 'accent',
						anchor: 'end'
					}),
					inch: text(690, 80, '1 inch = 2.54 cm', { size: 18, tone: 'muted' })
				}
			}
		},
		{
			short: 'Pythagoras',
			chapter: 'derive',
			title: 'How long is the diagonal in squares?',
			body: [
				'The width, the height and the diagonal make a <b>right triangle</b>. Pythagoras says the diagonal is $\\sqrt{16^2 + 9^2} = \\sqrt{337} \\approx 18.36$ squares.',
				'Those 18.36 squares make 55 inches, so one square is $55 \\div 18.36 \\approx 3.0$ inches. The width is 16 squares, about <b>47.9 inches</b> (121.8 cm), and the height is 9 squares, about <b>27.0 inches</b> (68.5 cm).'
			],
			callout: {
				kind: 'insight',
				text: 'The diagonal alone does not fix the size: you need the shape too. An old, squarer 4 : 3 TV with a 55-inch diagonal is 44 inches wide and 33 inches tall.'
			},
			changes: ['+ right triangle', '+ panel', '~ width, height filled in'],
			metrics: { diag: '55 in', width: '47.9 in', height: '27.0 in', area: '?' },
			scene: {
				entities: {
					...cabinet(60, 380),
					...screenGrid('aGrid', A3),
					tri: polygon(
						[A3.left, A3.top + A3.h, A3.left + A3.w, A3.top + A3.h, A3.left + A3.w, A3.top],
						{ tone: 'accent', fill: 0.3, width: 3 }
					),
					...tv('a', A3, '55 = 18.36 squares'),
					rAngle: polygon(
						[
							A3.left + A3.w - 16,
							A3.top + A3.h,
							A3.left + A3.w - 16,
							A3.top + A3.h - 16,
							A3.left + A3.w,
							A3.top + A3.h - 16
						],
						{ open: true, tone: 'ink', width: 2 }
					),
					wL: text(A3.left + A3.w / 2, A3.top - 30, '16 squares ≈ 47.9 in', {
						size: 20,
						tone: 'result'
					}),
					hL: text(A3.left - 18, A3.top + A3.h / 2, '27.0 in', {
						size: 20,
						tone: 'result',
						anchor: 'end'
					}),
					hL2: text(A3.left - 18, A3.top + A3.h / 2 + 26, '(9 squares)', {
						size: 14,
						tone: 'muted',
						anchor: 'end'
					}),
					work: panel(
						472,
						40,
						308,
						[
							'$d^2 = 16^2 + 9^2 = 256 + 81 = 337$',
							'$d = \\sqrt{337} \\approx 18.36$ squares',
							'1 square $= 55 \\div 18.36 \\approx 2.996$ in',
							'width $= 16 \\times 2.996 \\approx 47.9$ in',
							'height $= 9 \\times 2.996 \\approx 27.0$ in'
						],
						{ size: 16 }
					)
				}
			}
		},
		{
			short: '55 or 65?',
			chapter: 'predict',
			title: 'How much more picture is 65 inches?',
			body: [
				'The shop also has a 65-inch TV. Its diagonal is 10 inches longer, which is about 18% more than 55 inches.'
			],
			revealBody: [
				'The 55-inch picture is about 47.9 × 27.0, roughly <b>1,290 square inches</b>. The 65-inch is about 56.7 × 31.9, roughly <b>1,805 square inches</b>. That is about <b>1.40 times</b> as much: 40% more picture.'
			],
			predict: {
				question: 'Compared with the 55-inch, the 65-inch has…',
				choices: [
					{
						text: 'about 18% more picture',
						hint: '18% is the diagonal. The picture grows wider and taller at the same time.'
					},
					{ text: 'about 40% more picture', correct: true },
					{
						text: 'twice as much picture',
						hint: 'Twice the picture needs a diagonal about 1.41 times as long: around 78 inches.'
					},
					{
						text: 'almost the same: it is only 10 inches',
						hint: '10 inches on the diagonal stretches both the width and the height.'
					}
				]
			},
			changes: [
				'+ second TV, 65 inches',
				'+ area = ? under each',
				'~ (after the reveal) the 55-inch outline sits inside the 65-inch'
			],
			metrics: { diag: '65 in', width: `${W65} in`, height: `${H65} in`, area: '?' },
			scene: { entities: predictScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: predictScene(true) },
							metrics: {
								diag: '65 in',
								width: `${W65} in`,
								height: `${H65} in`,
								area: '1,805 sq in'
							}
						}
					: {}
		},
		{
			short: 'Try any size',
			chapter: 'explore',
			title: 'Slide the screen size',
			body: [
				'Slide through the sizes shops really sell. Watch the last row of the table: how many 55-inch pictures fit in this one.',
				'A 75-inch TV sounds a little bigger than a 55-inch. It has about <b>1.86 times</b> the picture.'
			],
			changes: ['− 55-inch TV', '+ dashed 55-inch outline', '+ table', '+ slider'],
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'd',
						label: 'Screen size (inches)',
						min: 32,
						max: 85,
						step: 1,
						value: 65,
						snaps: [32, 43, 50, 55, 65, 75, 85]
					}
				]
			},
			metrics: sliderMetrics(65),
			scene: { entities: sliderScene(65) },
			live: (vars) => {
				const d = Number(vars.d);
				return { scene: { entities: sliderScene(d) }, metrics: sliderMetrics(d) };
			}
		},
		{
			short: 'Why the square',
			chapter: 'derive',
			title: 'Scale the lengths, square the area',
			body: [
				'The two screens are the <b>same shape</b>, like similar triangles: every length of the 65-inch is $65 \\div 55 \\approx 1.18$ times the 55-inch length.',
				'Both have 16 × 9 = 144 squares. Each square is 1.18 times wider <b>and</b> 1.18 times taller, so it holds $1.18 \\times 1.18 \\approx 1.40$ times as much. Scale lengths by $k$ and areas scale by $k^2$.'
			],
			callout: {
				kind: 'warn',
				text: "Don't compare screens by the diagonal alone. 18% longer on the diagonal means about 40% more picture, because the area grows by the square of the scale."
			},
			changes: ['− slider and table', '+ two gridded screens', '+ panel'],
			metrics: { diag: '65 in', width: `${W65} in`, height: `${H65} in`, area: '1,805 sq in' },
			scene: {
				entities: {
					...cabinet(40, 720),
					...tv('a', A4, undefined, false),
					...screenGrid('aGrid', A4),
					...tv('b', B4, undefined, false),
					...screenGrid('bGrid', B4),
					aL: text(A4.left + A4.w / 2, A4.top - 26, '55-inch: 144 squares', {
						size: 16,
						tone: 'accent'
					}),
					bL: text(B4.left + B4.w / 2, B4.top - 26, '65-inch: 144 bigger squares', {
						size: 16,
						tone: 'accent'
					}),
					work: panel(
						200,
						20,
						400,
						[
							'lengths: $65 \\div 55 \\approx 1.18$',
							'area: $1.18 \\times 1.18 \\approx 1.40$',
							'exactly: $(65 \\div 55)^2 = 1.397$'
						],
						{ highlight: 1, size: 18 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A screen\'s size is its diagonal, corner to corner.</li><li>The 16 : 9 shape plus Pythagoras gives the width and height: a 55-inch TV is about 47.9 × 27.0 inches.</li><li>Same shape, lengths × k → area × k². A 65-inch has about 1.40 times the picture of a 55-inch.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: "Maths used: ratios, Pythagoras' theorem and similar triangles."
			},
			changes: ['− grids and panel', '+ one labelled TV'],
			metrics: { diag: '65 in', width: `${W65} in`, height: `${H65} in`, area: '1,805 sq in' },
			scene: {
				entities: recapScene()
			}
		}
	]
};

function recapScene(): Entities {
	const b = screenBox(330, 65, 6);
	return {
		...cabinet(60, 560),
		...tv('b', b, '65 inches'),
		...lamp(),
		wL: text(b.left + b.w / 2, b.top - 30, `width ≈ ${W65} in`, { size: 20, tone: 'result' }),
		hL: text(b.left - 18, b.top + b.h / 2, `${H65} in`, {
			size: 20,
			tone: 'result',
			anchor: 'end'
		}),
		hL2: text(b.left - 18, b.top + b.h / 2 + 26, 'height', {
			size: 14,
			tone: 'muted',
			anchor: 'end'
		})
	};
}

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['ratios', 'pythagoras-theorem', 'similar-triangles'],
	lesson
};

export default study;
