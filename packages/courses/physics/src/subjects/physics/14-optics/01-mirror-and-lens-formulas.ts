import type { Entity } from '@dfs/engine';
import { arc, counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/14-optics/01-mirror-and-lens-formulas.md
 * No physics kit yet: the lens is a polygon, the concave mirror a large-radius
 * arc, rays are segments (paraxial: they bend or bounce at the lens or mirror
 * plane), and object/image are arrows. Scale: 6 units per cm along the axis,
 * 20 units per cm up and down (an affine stretch keeps rays meeting where they
 * should). Stable ids: obj, img, lens, mirror, F1, F2, r1a/r1b, r2a/r2b,
 * dimU/dimUL, dimV/dimVL, work.
 *
 * f = 10 cm: u = 15 → v = 30, m = 2 (flame 2 cm → image 4 cm); u = 12 → 60; u = 20 → 20;
 * u = 50 → 12.5. Concave mirror f = −10, u = −15 → v = −30. Projector u = −10.5 → v = 210, m = −20.
 */

type Entities = Record<string, Entity>;

const LX = 330; // lens
const MX = 600; // mirror vertex
const Y = 210; // principal axis
const SX = 6; // scene units per cm, along the axis
const SY = 20; // scene units per cm, up and down
const FL = 10; // focal length, cm
const H_OBJ = 2; // flame height, cm

/** Image distance (sizes) for a real image. */
const imageDist = (u: number) => (u * FL) / (u - FL);
/** "12.5", "30", "16.7" */
const cm = (x: number) => `${Number(x.toFixed(1))}`;

/** A biconvex lens outline centred on (x, Y). */
function lensShape(x: number, alpha = 1): Entity {
	const pts: number[] = [];
	const H = 110;
	const T = 11;
	for (let i = 0; i <= 12; i++) {
		const t = -1 + i / 6;
		pts.push(x + T * (1 - t * t), Y + H * t);
	}
	for (let i = 11; i >= 1; i--) {
		const t = -1 + i / 6;
		pts.push(x - T * (1 - t * t), Y + H * t);
	}
	return polygon(pts, { tone: 'blue', fill: 0.25, alpha });
}

/** Segment from P through T, carried on `extra` units past T and kept inside the stage. */
function through(px: number, py: number, tx: number, ty: number, extra = 30) {
	const dx = tx - px;
	const dy = ty - py;
	const len = Math.hypot(dx, dy) || 1;
	let t = 1 + extra / len;
	const fit = (lo: number, hi: number, p: number, d: number) => {
		if (d > 0 && p + t * d > hi) t = (hi - p) / d;
		if (d < 0 && p + t * d < lo) t = (lo - p) / d;
	};
	fit(25, 775, px, dx);
	fit(25, 425, py, dy);
	return [px, py, px + t * dx, py + t * dy] as const;
}

const ray = (
	pts: readonly [number, number, number, number],
	tone: 'given' | 'accent',
	arrowEnd: boolean
) =>
	segment(pts[0], pts[1], pts[2], pts[3], {
		tone,
		width: 2.5,
		...(arrowEnd ? { arrow: 'end' as const } : {})
	});

/** Dimension line with two arrow heads and a label above (or below). */
function dim(
	id: string,
	x1: number,
	x2: number,
	y: number,
	label: string,
	below = false
): Entities {
	return {
		[id]: segment(x1, y, x2, y, { arrow: 'both', width: 2, tone: 'muted' }),
		[`${id}L`]: text((x1 + x2) / 2, below ? y + 18 : y - 18, label, { size: 17 })
	};
}

const axis = (): Entities => ({ axis: segment(25, Y, 775, Y, { tone: 'muted', width: 1.5 }) });

/** Focal points of the lens (or one for the mirror), each a dot with "F" under it. */
function foci(x1: number, x2: number | null): Entities {
	return {
		F1: counter(x1, Y, { r: 5, tone: 'ink' }),
		F1L: text(x1, Y + 22, 'F', { size: 16 }),
		F2: counter(x2 ?? x1, Y, { r: 5, tone: 'ink', alpha: x2 === null ? 0 : 1 }),
		F2L: text(x2 ?? x1, Y + 22, 'F', { size: 16, alpha: x2 === null ? 0 : 1 })
	};
}

interface LensOpts {
	rays?: boolean;
	image?: boolean;
	uLabel?: string;
	vLabel?: string;
	imgLabel?: string;
	/** Put the image label under the image tip instead of beside it. */
	imgBelow?: boolean;
	flameLabel?: boolean;
}

/** The lens ray diagram for an object u cm in front. */
function lensDiagram(u: number, o: LensOpts = {}): Entities {
	const v = imageDist(u);
	const ox = LX - SX * u;
	const ix = LX + SX * v;
	const top = Y - SY * H_OBJ;
	const tip = Y + SY * H_OBJ * (v / u);
	const out: Entities = {
		...axis(),
		lens: lensShape(LX),
		mirror: arc(MX - 500, Y, 500, -12, 12, { tone: 'blue', alpha: 0 }),
		...foci(LX - SX * FL, LX + SX * FL),
		obj: segment(ox, Y, ox, top, { arrow: 'end', tone: 'accent', width: 4 }),
		...dim('dimU', ox, LX, 60, o.uLabel ?? `u = ${cm(u)} cm`)
	};
	if (o.flameLabel) out.objL = text(ox, top - 18, 'flame 2 cm', { size: 15, tone: 'accent' });
	if (o.rays !== false) {
		out.r1a = ray([ox, top, LX, top], 'given', false);
		out.r1b = ray(through(LX, top, ix, tip), 'given', true);
		out.r2a = ray([ox, top, LX, Y], 'accent', false);
		out.r2b = ray(through(LX, Y, ix, tip), 'accent', true);
	}
	if (o.image !== false) {
		out.img = segment(ix, Y, ix, tip, { arrow: 'end', tone: 'result', width: 4 });
		if (o.imgLabel)
			out.imgL = o.imgBelow
				? text(ix, tip + 40, o.imgLabel, { size: 15, tone: 'result' })
				: text(ix + 12, (Y + tip) / 2, o.imgLabel, { size: 15, anchor: 'start', tone: 'result' });
		Object.assign(out, dim('dimV', LX, ix, 60, o.vLabel ?? `v = ${cm(v)} cm`));
	}
	return out;
}

// ── steps 1–2 ───────────────────────────────────────────────────────────────
function candleScene(revealed: boolean) {
	const ix = LX + SX * 30;
	return {
		scene: {
			entities: {
				...lensDiagram(15, {
					rays: revealed,
					image: revealed,
					flameLabel: true,
					imgLabel: 'image 4 cm'
				}),
				screen: segment(revealed ? ix : 640, 110, revealed ? ix : 640, 330, {
					dashed: true,
					tone: 'muted',
					width: 3
				}),
				screenL: text(revealed ? ix : 640, 350, revealed ? 'screen' : 'screen?', {
					size: 15,
					tone: 'muted'
				}),
				...(revealed ? {} : { vQ: text(640, 90, 'v = ?', { size: 22, tone: 'unknown' }) })
			}
		},
		metrics: { u: '15 cm', v: revealed ? '30 cm' : '?', f: '10 cm', m: '?' }
	};
}

// ── step 3: slide the candle ────────────────────────────────────────────────
function slideScene(u: number) {
	const v = imageDist(u);
	return {
		scene: {
			entities: {
				...lensDiagram(u),
				read: text(650, 110, `u = ${cm(u)} cm → v = ${cm(v)} cm`, { size: 18, tone: 'result' })
			}
		},
		metrics: { u: `${cm(u)} cm`, v: `${cm(v)} cm`, f: '10 cm', m: '?' }
	};
}

// ── steps 4–5: the similar triangles at u = 15 ──────────────────────────────
const OX = LX - SX * 15; // 240
const IX = LX + SX * 30; // 510
const TOP = Y - SY * H_OBJ; // 170
const TIP = Y + SY * 4; // 290
const FX = LX + SX * FL; // 390

function triangles(pair: 'centre' | 'focus' | 'both'): Entities {
	const show = (p: 'centre' | 'focus') => (pair === 'both' ? 0.12 : pair === p ? 0.3 : 0);
	return {
		tc1: polygon([OX, Y, OX, TOP, LX, Y], {
			tone: 'accent',
			fill: show('centre'),
			alpha: show('centre') ? 1 : 0
		}),
		tc2: polygon([IX, Y, IX, TIP, LX, Y], {
			tone: 'accent',
			fill: show('centre'),
			alpha: show('centre') ? 1 : 0
		}),
		tf1: polygon([LX, Y, LX, TOP, FX, Y], {
			tone: 'given',
			fill: show('focus'),
			alpha: show('focus') ? 1 : 0
		}),
		tf2: polygon([FX, Y, IX, Y, IX, TIP], {
			tone: 'given',
			fill: show('focus'),
			alpha: show('focus') ? 1 : 0
		})
	};
}

function trianglePair(pair: 'centre' | 'focus') {
	const centre = pair === 'centre';
	return {
		scene: {
			entities: {
				...lensDiagram(15),
				...triangles(pair),
				hL: text(centre ? OX - 10 : LX - 16, (Y + TOP) / 2, '$h$', { size: 18, anchor: 'end' }),
				hiL: text(IX + 12, (Y + TIP) / 2, "$h'$", { size: 18, anchor: 'start' }),
				aL: text(centre ? 305 : (LX + FX) / 2, centre ? Y + 22 : 150, centre ? '$u$' : '$f$', {
					size: 18
				}),
				bL: text(centre ? 450 : 455, 192, centre ? '$v$' : '$v - f$', { size: 18 }),
				ratio: text(
					670,
					125,
					centre ? "$\\dfrac{h'}{h} = \\dfrac{v}{u}$" : "$\\dfrac{h'}{h} = \\dfrac{v - f}{f}$",
					{
						size: 26
					}
				),
				check: text(
					670,
					290,
					centre
						? '$\\dfrac{4}{2} = \\dfrac{30}{15} = 2$'
						: '$\\dfrac{4}{2} = \\dfrac{30 - 10}{10} = 2$',
					{
						size: 20,
						tone: 'result'
					}
				)
			}
		},
		metrics: { u: '15 cm', v: '30 cm', f: '10 cm', m: '?' }
	};
}

// ── steps 6–7: signs, and the concave mirror ────────────────────────────────
const SIGNED = { u: '−15 cm', v: '+30 cm', f: '+10 cm', m: '−2' };

const lightArrow = (): Entities => ({
	plus: segment(340, 405, 480, 405, { arrow: 'end', tone: 'result', width: 3 }),
	plusL: text(495, 405, '+ (the way light travels)', { size: 15, anchor: 'start', tone: 'result' }),
	minus: text(240, 405, '− against it', { size: 15, tone: 'muted' })
});

function signedLens(): Entities {
	return {
		...lensDiagram(15, {
			uLabel: 'u = −15 cm',
			vLabel: 'v = +30 cm',
			imgLabel: 'h′ = −4 cm',
			imgBelow: true
		}),
		...lightArrow(),
		work: panel(
			545,
			70,
			235,
			[
				'$\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$',
				'$\\dfrac{1}{30} - \\dfrac{1}{-15} = \\dfrac{1}{10}$ ✓',
				'$m = \\dfrac{v}{u} = \\dfrac{30}{-15} = -2$'
			],
			{ title: 'Lens, with signs', highlight: 0 }
		)
	};
}

function mirrorScene(): Entities {
	const ox = MX - SX * 15; // 510
	const ix = MX - SX * 30; // 420
	const fx = MX - SX * FL; // 540
	return {
		...axis(),
		lens: lensShape(LX, 0),
		mirror: arc(MX - 500, Y, 500, -12, 12, { tone: 'blue' }),
		mirrorL: text(690, 140, 'concave mirror', { size: 16, tone: 'blue' }),
		...foci(fx, null),
		obj: segment(ox, Y, ox, TOP, { arrow: 'end', tone: 'accent', width: 4 }),
		r1a: ray([ox, TOP, MX, TOP], 'given', false),
		r1b: ray(through(MX, TOP, ix, TIP), 'given', true),
		r2a: ray([ox, TOP, MX, Y], 'accent', false),
		r2b: ray(through(MX, Y, ix, TIP), 'accent', true),
		img: segment(ix, Y, ix, TIP, { arrow: 'end', tone: 'result', width: 4 }),
		imgL: text(ix, TIP + 40, 'h′ = −4 cm', { size: 15, tone: 'result' }),
		...dim('dimU', ox, MX, 60, 'u = −15 cm'),
		...dim('dimV', ix, MX, 360, 'v = −30 cm', true),
		...lightArrow(),
		work: panel(
			30,
			70,
			290,
			[
				'$\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$',
				'$\\dfrac{1}{-30} + \\dfrac{1}{-15} = \\dfrac{1}{-10}$ ✓',
				'$m = -\\dfrac{v}{u} = -2$'
			],
			{ title: 'Concave mirror, with signs', highlight: 0 }
		)
	};
}

// ── step 8: a projector (not to scale) ──────────────────────────────────────
function projector(revealed: boolean) {
	const L = 150;
	const S8 = 10; // units per cm near the lens
	const sx = L - S8 * 10.5; // 45
	return {
		scene: {
			entities: {
				...axis(),
				lens: lensShape(L),
				F1: counter(L - S8 * FL, Y, { r: 5, tone: 'ink', alpha: 0 }),
				F1L: text(L - S8 * FL, Y + 22, 'F', { size: 16, alpha: 0 }),
				F2: counter(L + S8 * FL, Y, { r: 5, tone: 'ink' }),
				F2L: text(L + S8 * FL, Y + 22, 'F', { size: 16 }),
				obj: segment(sx, Y, sx, Y - 50, { arrow: 'end', tone: 'accent', width: 4 }),
				objL: text(30, 95, 'slide 3.5 cm', { size: 15, anchor: 'start', tone: 'accent' }),
				screen: segment(720, 40, 720, 420, { width: 6, tone: 'ink' }),
				beamA1: segment(sx, Y - 50, L, 110, { tone: 'given', width: 2 }),
				beamB1: segment(sx, Y - 50, L, 310, { tone: 'given', width: 2 }),
				...(revealed
					? {
							beamA2: segment(L, 110, 705, 410, { tone: 'given', width: 2, arrow: 'end' }),
							beamB2: segment(L, 310, 705, 410, { tone: 'given', width: 2, arrow: 'end' })
						}
					: {}),
				...dim('dimU', sx, L, 60, 'u = −10.5 cm'),
				...dim('dimV', L, 720, 60, revealed ? 'v = +210 cm' : 'v = ?'),
				...(revealed
					? {
							img: segment(705, Y, 705, 410, { arrow: 'end', tone: 'result', width: 4 }),
							imgL: text(690, 330, 'picture 70 cm,', { size: 15, anchor: 'end', tone: 'result' }),
							imgL2: text(690, 352, 'upside down', { size: 15, anchor: 'end', tone: 'result' })
						}
					: {}),
				note: text(330, 400, 'not to scale', { size: 15, tone: 'muted' })
			}
		},
		metrics: {
			u: '−10.5 cm',
			v: revealed ? '+210 cm' : '?',
			f: '+10 cm',
			m: revealed ? '−20' : '?'
		}
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...lensDiagram(15, { uLabel: 'u = −15 cm', vLabel: 'v = +30 cm' }),
		rules: panel(
			540,
			60,
			240,
			[
				'Lens: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$',
				'Mirror: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$',
				'Lens: $m = \\frac{v}{u}$',
				'Mirror: $m = -\\frac{v}{u}$',
				'+ along the light',
				'Real object: $u < 0$',
				'$m < 0$: upside down'
			],
			{ title: 'Rules', size: 16, lineH: 30 }
		)
	};
}

const lesson: LessonInput = {
	id: 'mirror-and-lens-formulas',
	title: 'The mirror and lens formulas',
	summary:
		'A lens 15 cm from a candle — where do you put the screen, and how big is the flame? Two pairs of similar triangles give one rule for every lens and mirror.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['curved-mirrors', 'lenses'],
	metrics: [
		{ key: 'u', label: 'Object' },
		{ key: 'v', label: 'Image' },
		{ key: 'f', label: 'Focal length' },
		{ key: 'm', label: 'Magnification' }
	],
	goals: [
		{ text: 'Find where a lens forms an image, and how big, by drawing two rays', step: 2 },
		{ text: 'Prove $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$ from similar triangles', step: 5 },
		{
			text: 'Use the sign convention: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ and $m = \\frac{v}{u}$ for lenses',
			step: 6
		},
		{
			text: 'Use the mirror formula $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ for a concave mirror',
			step: 7
		}
	],
	steps: [
		{
			short: 'A candle and a lens',
			chapter: 'problem',
			title: 'Where does the sharp picture land?',
			body: [
				'A candle flame 2 cm tall stands 15 cm from a magnifying glass. The lens’s <b>focal length</b> $f$ is 10 cm: parallel light meets at a focus 10 cm behind it.',
				'On the far side you hold a sheet of paper as a screen. Somewhere the flame appears sharp on the paper, upside down. <b>How far from the lens is it, and how big?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'We call the object’s distance from the lens $u$ and the image’s distance $v$. Here $u = 15$ cm and $v$ is unknown.'
			},
			changes: ['+ lens, focal length 10 cm', '+ candle flame 15 cm away', '+ “v = ?”'],
			metrics: candleScene(false).metrics,
			scene: candleScene(false).scene
		},
		{
			short: 'Two rays',
			chapter: 'predict',
			title: 'Where is the image?',
			body: ['Use what you know about rays through a lens. Where does the sharp image form?'],
			revealBody: [
				'Ray 1 travels parallel to the axis, then bends through the focus. Ray 2 goes straight through the centre. They meet <b>30 cm</b> behind the lens, 4 cm below the axis.',
				'So the image is 30 cm away, upside down, and twice as tall as the flame. It is not at the focus, and not 15 cm away.'
			],
			changes: [
				'~ (after you answer) two rays, meeting 30 cm behind the lens',
				'+ upside-down image, 4 cm tall'
			],
			metrics: candleScene(false).metrics,
			predict: {
				question: 'The sharp image of the flame forms…',
				choices: [
					{
						text: 'at the focus, 10 cm from the lens',
						hint: 'Light from a very distant object meets at the focus. The flame is close, so its light spreads more and meets farther away.'
					},
					{
						text: '15 cm from the lens, as far as the flame',
						hint: 'That is a plane mirror’s rule. A lens bends light, so the distances are usually different.'
					},
					{ text: '30 cm from the lens', correct: true },
					{
						text: '5 cm from the lens (15 − 10)',
						hint: 'Subtracting the distances is a guess, not a rule. Draw the ray through the centre: where does it meet the bent ray?'
					}
				]
			},
			scene: candleScene(false).scene,
			live: ({ revealed }) => candleScene(revealed === true)
		},
		{
			short: 'Move the candle',
			chapter: 'explore',
			title: 'Slide the candle',
			body: [
				'Slide the candle away from the lens and watch the image. As the candle moves away, the image moves <b>closer</b> to the lens and gets smaller.',
				'At 20 cm (twice the focal length) the image is also 20 cm away and the same size. Far away, the image creeps towards the focus, 10 cm behind the lens.'
			],
			changes: ['+ object-distance slider', '+ readout'],
			metrics: slideScene(15).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'u', label: 'Object distance u (cm)', min: 12, max: 50, step: 1, value: 15 }
				]
			},
			scene: slideScene(15).scene,
			live: (v) => slideScene(Number(v.u))
		},
		{
			short: 'Similar triangles',
			chapter: 'derive',
			title: 'Two pairs of similar triangles',
			body: [
				'Each ray makes a pair of triangles with the same angles, so their sides are in the same ratio. Switch between the two pairs.',
				"Through the centre, the image is to the flame as $v$ is to $u$: $\\frac{h'}{h} = \\frac{v}{u}$. Through the focus, it is as $v - f$ is to $f$: $\\frac{h'}{h} = \\frac{v-f}{f}$."
			],
			callout: {
				kind: 'tip',
				text: 'Similar triangles have equal angles, so one is a scaled copy of the other. Check with our numbers: $\\frac{30}{15} = 2$ and $\\frac{30 - 10}{10} = 2$.'
			},
			changes: ['− slider', '+ shaded triangle pairs', '+ the ratio each pair gives'],
			metrics: trianglePair('centre').metrics,
			interact: {
				kind: 'toggle',
				key: 'pair',
				label: 'Triangles',
				value: 'centre',
				options: [
					{ value: 'centre', label: 'Through the centre' },
					{ value: 'focus', label: 'Through the focus' }
				]
			},
			scene: trianglePair('centre').scene,
			live: (v) => trianglePair(String(v.pair) === 'focus' ? 'focus' : 'centre')
		},
		{
			short: 'The lens formula',
			chapter: 'derive',
			title: 'One rule from two ratios',
			body: [
				"Both ratios equal $\\frac{h'}{h}$, so they equal each other. Split the right side, then divide every term by $v$, and the heights vanish: <b>$\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$</b>.",
				'Check: $\\frac{1}{15} + \\frac{1}{30} = \\frac{2}{30} + \\frac{1}{30} = \\frac{3}{30} = \\frac{1}{10}$. The image height follows from the first ratio: $\\frac{v}{u} = 2$, so the 2 cm flame makes a 4 cm image. This ratio is the <b>magnification</b> $m$.'
			],
			changes: ['− toggle', '+ the working, line by line'],
			metrics: { u: '15 cm', v: '30 cm', f: '10 cm', m: '2 (upside down)' },
			scene: {
				entities: {
					...lensDiagram(15),
					...triangles('both'),
					work: panel(
						545,
						70,
						235,
						[
							'$\\dfrac{v}{u} = \\dfrac{v-f}{f}$',
							'$\\dfrac{v}{u} = \\dfrac{v}{f} - 1$',
							'$\\dfrac{1}{u} = \\dfrac{1}{f} - \\dfrac{1}{v}$',
							'$\\dfrac{1}{u} + \\dfrac{1}{v} = \\dfrac{1}{f}$',
							'$\\dfrac{1}{15} + \\dfrac{1}{30} = \\dfrac{1}{10}$ ✓'
						],
						{ title: 'Lens formula', highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Signs for direction',
			chapter: 'technique',
			title: 'The sign convention',
			body: [
				'Images can form on either side of a lens or mirror, so physicists measure every distance <b>from the lens</b>, with a sign: + in the direction the light travels, − against it. Up is +, down is −.',
				'Now the flame is at $u = -15$ cm. Our rule used the size 15, which is $-u$, so it becomes $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$. The magnification $m = \\frac{v}{u} = -2$: the minus means upside down.',
				'Some books (and A Level) keep sizes instead and use “real is positive”. Both give the same answers; never mix the two.'
			],
			callout: {
				kind: 'warn',
				text: 'Don’t use the signs halfway. Put $u = +15$ cm into $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ and you get $v = 6$ cm, which is wrong. The sign goes in the number; the formula does the rest.'
			},
			changes: [
				'+ “+” direction arrow',
				'~ labels get signs: u = −15 cm',
				'+ the formula with signs'
			],
			metrics: SIGNED,
			scene: { entities: signedLens() }
		},
		{
			short: 'Mirrors too',
			chapter: 'insight',
			title: 'A concave mirror follows the same idea',
			body: [
				'A concave mirror does the same job by bouncing the light back. Switch between the lens and a concave mirror with the same focal length, 10 cm.',
				'Both put the image 30 cm away, upside down and twice as tall. The mirror’s image forms <b>in front</b> of it, where the light goes after bouncing, so $v = -30$ cm. Its focus is in front too: $f = -10$ cm.',
				'With signs the mirror’s rule is <b>$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$</b>, and $m = -\\frac{v}{u}$.'
			],
			callout: {
				kind: 'insight',
				text: 'For real images, both rules say the same thing with sizes: $\\frac{1}{15} + \\frac{1}{30} = \\frac{1}{10}$. The signs only keep track of which side things are on.'
			},
			changes: [
				'+ concave mirror with the same focal length',
				'+ lens / mirror switch',
				'+ the mirror formula'
			],
			metrics: SIGNED,
			interact: {
				kind: 'toggle',
				key: 'optic',
				label: 'Optic',
				value: 'lens',
				options: [
					{ value: 'lens', label: 'Lens' },
					{ value: 'mirror', label: 'Concave mirror' }
				]
			},
			scene: { entities: signedLens() },
			live: (v) =>
				String(v.optic) === 'mirror'
					? {
							scene: { entities: mirrorScene() },
							metrics: { u: '−15 cm', v: '−30 cm', f: '−10 cm', m: '−2' }
						}
					: { scene: { entities: signedLens() }, metrics: SIGNED }
		},
		{
			short: 'A projector',
			chapter: 'technique',
			title: 'Where does the screen go?',
			body: [
				'A classroom projector has a lens with $f = 10$ cm. The slide sits 10.5 cm from the lens. How far away must the screen be for a sharp picture?'
			],
			revealBody: [
				'$\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{10} + \\frac{1}{-10.5} = \\frac{0.5}{105}$, so $v = 210$ cm, about 2 m.',
				'$m = \\frac{v}{u} = \\frac{210}{-10.5} = -20$: the picture is 20 times bigger and upside down. That is why slides go in upside down.'
			],
			changes: [
				'− mirror',
				'+ projector: slide, lens and screen',
				'~ (after you answer) “v = 210 cm” and the picture on the screen'
			],
			metrics: projector(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The screen must be … cm from the lens.',
				answer: 210,
				tolerance: 3,
				hints: [
					{
						values: [5.1, 5.12, 5],
						text: 'You added the sizes: $\\frac{1}{10} + \\frac{1}{10.5}$. With signs, $u = -10.5$ cm, so $\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{10.5}$.'
					},
					{
						values: [-210],
						text: 'A sharp picture on a screen is on the far side of the lens, so $v$ is positive.'
					}
				],
				otherHint:
					'Use $\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}$ with $f = 10$ and $u = -10.5$, then turn $\\frac{1}{v}$ upside down.'
			},
			scene: projector(false).scene,
			live: ({ revealed }) => projector(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The ray through the centre and the ray through the focus give two pairs of <b>similar triangles</b>.</li><li>They prove the lens rule: with sizes, $\\frac{1}{u} + \\frac{1}{v} = \\frac{1}{f}$ for a real image.</li><li>Sign convention: distances from the lens, + along the light. Then <b>lens: $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$</b>, $m = \\frac{v}{u}$.</li><li><b>Mirror: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$</b>, $m = -\\frac{v}{u}$; a concave mirror has $f < 0$.</li><li>A real object has $u < 0$. A negative $m$ means upside down.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what decides a lens’s focal length, and what happens when you put two lenses together?'
			},
			changes: ['− projector', '+ recap card'],
			metrics: SIGNED,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A candle stands 30 cm from a converging lens of focal length 20 cm. How far behind the lens is the sharp image?',
			answer: 60,
			tolerance: 0.5,
			unit: 'cm',
			explain:
				'$\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{30} = \\frac{3 - 2}{60} = \\frac{1}{60}$, so $v = 60$ cm.'
		},
		{
			kind: 'choice',
			question: 'A candle is 24 cm from a converging lens of focal length 12 cm. Its image is…',
			choices: [
				{ text: 'at the focus, 12 cm away' },
				{ text: '24 cm away, upside down and the same size', correct: true },
				{ text: '48 cm away and twice as tall' },
				{ text: '24 cm away, upright and the same size' }
			],
			explain:
				'At twice the focal length, $\\frac{1}{24} + \\frac{1}{24} = \\frac{1}{12}$, so $v = 24$ cm and $m = v/u = 1$. A real image is upside down.'
		},
		{
			kind: 'choice',
			question:
				'In the sign convention (distances from the lens, + along the light), a real object in front of a lens has…',
			choices: [
				{ text: '$u$ negative', correct: true },
				{ text: '$u$ positive' },
				{ text: '$u = f$' },
				{ text: '$u = 0$' }
			],
			explain:
				'The light travels from the object to the lens, so the object lies against the direction of the light: $u < 0$.'
		}
	]
};

export default lesson;
