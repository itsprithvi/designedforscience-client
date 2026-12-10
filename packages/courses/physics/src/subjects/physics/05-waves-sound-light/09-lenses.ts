import type { Entity } from '@dfs/engine';
import { counter, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/09-lenses.md
 * No physics kit yet: lenses are polygons, rays are segments that bend at the
 * lens plane (thin-lens drawing), object and image are arrows. Scale: 8 units
 * per cm along the axis, 20 units per cm up and down (an affine stretch keeps
 * rays meeting where they should). The image is placed with uf/(u − f); the
 * two rays drawn from the object's top cross exactly there.
 *
 * f = 10 cm: u = 15 → 30 cm (×2), 20 → 20 (×1), 30 → 15 (×0.5), 40 → 13.3 (×0.33).
 * Magnifier u = 5 → image 10 cm on the object's side, ×2.
 */

type Entities = Record<string, Entity>;
type Seg = readonly [number, number, number, number];

const LX = 380; // lens centre
const Y = 220; // axis
const SX = 8; // units per cm along the axis
const SY = 20; // units per cm up and down
const FL = 10; // focal length, cm
const H_OBJ = 2; // object height, cm
const T_THIN = 11; // half-thickness of the f = 10 cm lens

/** "13.3", "30", "0.33" */
const fmt = (x: number, dp = 1) => `${Number(x.toFixed(dp))}`;
const imageDist = (u: number) => (u * FL) / (u - FL);

/** Lens outline centred on (x, cy): converging (thick middle) or diverging (thin middle). */
function lensShape(x: number, cy: number, kind: 'conv' | 'div', T = T_THIN, H = 110): Entity {
	const pts: number[] = [];
	const half = (t: number) => (kind === 'conv' ? T * (1 - t * t) + 1 : 3 + 11 * t * t);
	for (let i = 0; i <= 12; i++) {
		const t = -1 + i / 6;
		pts.push(x + half(t), cy + H * t);
	}
	for (let i = 12; i >= 0; i--) {
		const t = -1 + i / 6;
		pts.push(x - half(t), cy + H * t);
	}
	return polygon(pts, { tone: 'blue', fill: 0.25 });
}

/** Segment from P through Q, carried on `extra` units past Q and kept inside the stage. */
function through(px: number, py: number, qx: number, qy: number, extra = 140, xmax = 775): Seg {
	const dx = qx - px;
	const dy = qy - py;
	const len = Math.hypot(dx, dy) || 1;
	let t = 1 + extra / len;
	const fit = (lo: number, hi: number, p: number, d: number) => {
		if (d > 0 && p + t * d > hi) t = (hi - p) / d;
		if (d < 0 && p + t * d < lo) t = (lo - p) / d;
	};
	fit(25, xmax, px, dx);
	fit(25, 425, py, dy);
	return [px, py, px + t * dx, py + t * dy];
}

const ray = (s: Seg, tone: 'given' | 'accent', o: { arrow?: boolean; dashed?: boolean } = {}) =>
	segment(s[0], s[1], s[2], s[3], {
		tone,
		width: o.dashed ? 2 : 2.5,
		...(o.arrow ? { arrow: 'end' as const } : {}),
		...(o.dashed ? { dashed: true, alpha: 0.7 } : {})
	});

const axis = (): Entities => ({ axis: segment(25, Y, 775, Y, { tone: 'muted', width: 1.5 }) });

/** A focal-point dot with its label under the axis. */
const mark = (id: string, x: number, name: string): Entities => ({
	[id]: counter(x, Y, { r: 5, tone: 'ink' }),
	[`${id}L`]: text(x, Y + 22, name, { size: 16 })
});

function dim(id: string, x1: number, x2: number, y: number, label: string): Entities {
	return {
		[id]: segment(x1, y, x2, y, { arrow: 'both', width: 2, tone: 'muted' }),
		[`${id}L`]: text((x1 + x2) / 2, y - 18, label, { size: 16 })
	};
}

// ── Step 1: three jobs ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		jobs: table(
			30,
			70,
			[
				['Hold the lens…', 'You see…'],
				['close to a stamp', 'the stamp, bigger and upright'],
				['at arm’s length, facing a tree', 'the tree, small and upside down'],
				['in sunshine, over paper', 'a tiny, bright, hot spot']
			],
			{ colW: [270, 280], rowH: 52, header: true, size: 16 }
		),
		lens: lensShape(680, 190, 'conv', 14, 95),
		handle: segment(683, 290, 705, 400, { width: 12, tone: 'ink' }),
		lensL: text(680, 70, 'magnifying glass', { size: 16, tone: 'blue' }),
		q: text(300, 345, 'How can one lens do all three?', { size: 20, tone: 'unknown' })
	};
}

// ── Steps 2–3: parallel light ───────────────────────────────────────────────
const HEIGHTS = [-80, -40, 0, 40, 80];

function parallel(kind: 'conv' | 'div', f: number, startX = 30, T = T_THIN): Entities {
	const fx = kind === 'conv' ? LX + SX * f : LX - SX * f;
	const out: Entities = { ...axis(), lens: lensShape(LX, Y, kind, T) };
	HEIGHTS.forEach((h, k) => {
		const y = Y + h;
		out[`p${k}a`] = segment(startX, y, LX, y, { tone: 'given', width: 2.5 });
		if (kind === 'conv') out[`p${k}b`] = ray(through(LX, y, fx, Y, 150), 'given', { arrow: true });
		else {
			out[`p${k}b`] = ray(through(fx, Y, LX, y, 260), 'given', { arrow: true });
			if (h !== 0)
				out[`p${k}c`] = segment(LX, y, fx, Y, {
					tone: 'given',
					width: 1.5,
					dashed: true,
					alpha: 0.7
				});
		}
	});
	Object.assign(out, mark('F2', fx, 'F'));
	const a = Math.min(LX, fx);
	const b = Math.max(LX, fx);
	Object.assign(out, dim('dimF', a, b, 375, `focal length $f$ = ${f} cm`));
	if (kind === 'div')
		out.seemL = text(150, 335, 'they seem to come from F', { size: 16, tone: 'given' });
	return out;
}

function focusScene(kind: 'conv' | 'div') {
	return {
		scene: { entities: parallel(kind, FL) },
		metrics:
			kind === 'conv'
				? { obj: 'very far (the Sun)', img: '10 cm, at F', size: 'a tiny spot', kind: '?' }
				: { obj: 'very far (the Sun)', img: 'none: rays spread from F', size: 'none', kind: '?' }
	};
}

function wedgeScene(fat: boolean) {
	return {
		scene: {
			entities: {
				...parallel('conv', fat ? 5 : FL, 30, fat ? 2 * T_THIN : T_THIN),
				wedge: polygon([95, 335, 55, 425, 135, 425], { tone: 'blue', fill: 0.25 }),
				w1: segment(25, 390, 70.6, 390, { tone: 'error', width: 2.5 }),
				w2: segment(70.6, 390, 121.7, 395, { tone: 'error', width: 2.5 }),
				w3: segment(121.7, 395, 180, 425, { tone: 'error', width: 2.5, arrow: 'end' }),
				wedgeL: text(200, 412, 'a wedge bends light towards its thick end', {
					size: 15,
					anchor: 'start'
				}),
				shapeL: text(400, 60, 'steep wedges at the edges, nearly flat in the middle', {
					size: 16,
					tone: 'blue'
				})
			}
		},
		metrics: {
			obj: 'very far (the Sun)',
			img: fat ? '5 cm, at F' : '10 cm, at F',
			size: 'a tiny spot',
			kind: '?'
		}
	};
}

// ── Steps 4–5: two rays ─────────────────────────────────────────────────────
const foci = (): Entities => ({
	...mark('F1', LX - SX * FL, 'F'),
	...mark('F2', LX + SX * FL, 'F'),
	...mark('G1', LX - 2 * SX * FL, '2F'),
	...mark('G2', LX + 2 * SX * FL, '2F')
});

interface Diagram {
	screen?: boolean;
	readout?: boolean;
}

function twoRays(u: number, o: Diagram = {}) {
	const v = imageDist(u);
	const m = v / u;
	const ox = LX - SX * u;
	const ix = LX + SX * v;
	const top = Y - SY * H_OBJ;
	const tip = Y + SY * H_OBJ * m;
	const e: Entities = {
		...axis(),
		lens: lensShape(LX, Y, 'conv'),
		...foci(),
		obj: segment(ox, Y, ox, top, { arrow: 'end', tone: 'accent', width: 4 }),
		objL: text(ox, top - 20, 'candle', { size: 15, tone: 'accent' }),
		r1a: segment(ox, top, LX, top, { tone: 'given', width: 2.5 }),
		r1b: ray(through(LX, top, ix, tip, 70), 'given', { arrow: true }),
		r2a: segment(ox, top, LX, Y, { tone: 'accent', width: 2.5 }),
		r2b: ray(through(LX, Y, ix, tip, 70), 'accent', { arrow: true }),
		img: segment(ix, Y, ix, tip, { arrow: 'end', tone: 'result', width: 4 }),
		imgL: text(ix, tip + 36, 'image', { size: 15, tone: 'result' }),
		...dim('dimU', ox, LX, 62, `${fmt(u)} cm`),
		...dim('dimV', LX, ix, 62, `${fmt(v)} cm`),
		r1L: text(LX - 14, top - 16, 'ray 1', { size: 15, tone: 'given', anchor: 'end' }),
		r2L: text(LX - 50, 262, 'ray 2', { size: 15, tone: 'accent' })
	};
	if (o.screen) {
		e.screen = segment(ix, 110, ix, 330, { dashed: true, tone: 'muted', width: 3 });
		e.screenL = text(ix + 12, 115, 'screen', { size: 15, tone: 'muted', anchor: 'start' });
	}
	if (o.readout)
		e.read = text(400, 410, `candle ${fmt(u)} cm → image ${fmt(v)} cm, ×${fmt(m, 2)}`, {
			size: 18,
			tone: 'result'
		});
	return {
		scene: { entities: e },
		metrics: {
			obj: `${fmt(u)} cm`,
			img: `${fmt(v)} cm`,
			size: `×${fmt(m, 2)}`,
			kind: 'real, upside down'
		}
	};
}

// ── Step 6: the magnifying glass ────────────────────────────────────────────
const U_MAG = 5;

function magnifier(revealed: boolean, question = true): Entities {
	const ox = LX - SX * U_MAG; // 340
	const top = Y - SY * H_OBJ; // 180
	const ix = LX - SX * 10; // 300: image 10 cm on the stamp's side
	const tip = Y - SY * 4; // 140: twice as tall, upright
	const e: Entities = {
		...axis(),
		lens: lensShape(LX, Y, 'conv'),
		...foci(),
		obj: segment(ox, Y, ox, top, { arrow: 'end', tone: 'accent', width: 4 }),
		objL: text(ox + 6, Y + 50, 'stamp', { size: 15, tone: 'accent' })
	};
	if (question) e.q = text(400, 45, 'Where is the image?', { size: 20, tone: 'unknown' });
	if (revealed) {
		const fx = LX + SX * FL;
		e.r1a = segment(ox, top, LX, top, { tone: 'given', width: 2.5 });
		e.r1b = ray(through(LX, top, fx, Y, 200, 700), 'given', { arrow: true });
		e.r2a = segment(ox, top, LX, Y, { tone: 'accent', width: 2.5 });
		e.r2b = ray(through(ox, top, LX, Y, 120, 700), 'accent', { arrow: true });
		e.b1 = ray([LX, top, ix, tip], 'given', { dashed: true });
		e.b2 = ray([LX, Y, ix, tip], 'accent', { dashed: true });
		e.img = segment(ix, Y, ix, tip, { arrow: 'end', tone: 'result', width: 4, dashed: true });
		e.imgL = text(ix - 10, tip - 20, 'image: upright, ×2', { size: 15, tone: 'result' });
		e.eyeL = text(620, 110, '← your eye looks back this way', { size: 15, tone: 'muted' });
	}
	return e;
}

const MAG_METRICS = {
	obj: '5 cm',
	img: '10 cm, on the stamp’s side',
	size: '×2',
	kind: 'virtual, upright'
};

const lesson: LessonInput = {
	id: 'lenses',
	title: 'Lenses: how a magnifying glass makes an image',
	summary:
		'The same magnifying glass makes a stamp look bigger, turns a far tree upside down and burns a spot of sunlight on paper. Follow two rays and see how.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['refraction'],
	metrics: [
		{ key: 'obj', label: 'Object' },
		{ key: 'img', label: 'Image' },
		{ key: 'size', label: 'Image size' },
		{ key: 'kind', label: 'Image is' }
	],
	goals: [
		{
			text: 'Say what the focus and focal length of a converging lens are, and how a diverging lens differs',
			step: 2
		},
		{
			text: 'Explain why a lens brings light to a point: each part bends light like a glass wedge',
			step: 3
		},
		{
			text: 'Find an image with two rays: parallel then through F, and straight through the centre',
			step: 4
		},
		{
			text: 'Tell real images from virtual ones, and know which object distances give which',
			step: 7
		}
	],
	steps: [
		{
			short: 'One lens, three jobs',
			chapter: 'problem',
			title: 'One lens, three different pictures',
			body: [
				'Pick up a magnifying glass. Close to a stamp, the stamp looks bigger and the right way up. At arm’s length, the tree outside the window looks small and <b>upside down</b>. In sunshine it makes a tiny, bright spot that can scorch paper.',
				'The glass is the same every time. Only the distances change. <b>How can one lens do all three?</b>'
			],
			changes: ['+ three things a magnifying glass does', '+ magnifying glass'],
			metrics: { obj: '?', img: '?', size: '?', kind: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Parallel light',
			chapter: 'explore',
			title: 'Light meets at the focus',
			body: [
				'Sunlight arrives as parallel rays. A lens that is <b>thicker in the middle</b> bends them all towards one point, the <b>focus</b> F. That is the tiny bright spot that scorches paper. Its distance from the lens is the <b>focal length</b>, $f$: here 10 cm.',
				'A lens that is <b>thinner in the middle</b> spreads parallel rays out, as if they came from a focus in front of it. Thick-middle lenses are <b>converging</b>; thin-middle lenses are <b>diverging</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Never look at the Sun through a lens. It focuses sunlight onto your eye in the same way as onto paper.'
			},
			changes: [
				'− table',
				'+ axis and lens',
				'+ parallel rays meeting at F',
				'+ switch: converging or diverging'
			],
			metrics: focusScene('conv').metrics,
			interact: {
				kind: 'toggle',
				key: 'lens',
				label: 'Lens',
				value: 'conv',
				options: [
					{ value: 'conv', label: 'Converging' },
					{ value: 'div', label: 'Diverging' }
				]
			},
			scene: focusScene('conv').scene,
			live: (v) => focusScene(String(v.lens) === 'div' ? 'div' : 'conv')
		},
		{
			short: 'A stack of wedges',
			chapter: 'derive',
			title: 'Why a lens brings light to a point',
			body: [
				'Look at a lens edge-on. Near the middle its two faces are almost parallel, like a window, so light goes nearly straight through. Near the top and bottom, the faces slope steeply, like a wedge.',
				'A glass wedge bends light towards its thick end, and a steeper wedge bends it more. So the farther a ray is from the middle, the more it bends, and all the rays <b>meet at one point</b>.',
				'Switch to a fatter lens. Its faces slope more steeply everywhere, so it bends light more and the focus moves closer: $f = 5$ cm. <b>Fatter lens, shorter focal length.</b>'
			],
			changes: ['− diverging lens', '+ glass wedge', '+ switch: this lens or a fatter lens'],
			metrics: wedgeScene(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'fat',
				label: 'Lens',
				value: 'this',
				options: [
					{ value: 'this', label: 'This lens' },
					{ value: 'fat', label: 'A fatter lens' }
				]
			},
			scene: wedgeScene(false).scene,
			live: (v) => wedgeScene(String(v.fat) === 'fat')
		},
		{
			short: 'Two rays',
			chapter: 'technique',
			title: 'Find the image with two rays',
			body: [
				'To find where a lens makes a picture of an object, follow two rays from the top of the object. <b>Ray 1</b> starts parallel to the axis, so the lens sends it through F. <b>Ray 2</b> goes through the centre, where the faces are parallel, so it carries on straight.',
				'Where they cross is the top of the <b>image</b>. A candle 30 cm away makes an image 15 cm behind the lens: upside down and half the size. Hold paper there and the picture appears on it. Light really arrives there, so it is a <b>real image</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The axis is the line through the middle of the lens, at right angles to it. 2F marks twice the focal length, 20 cm, on each side.'
			},
			changes: [
				'− wedge and switch',
				'+ candle 30 cm away',
				'+ ray 1 and ray 2',
				'+ upside-down image on a screen'
			],
			metrics: twoRays(30).metrics,
			scene: twoRays(30, { screen: true }).scene
		},
		{
			short: 'Move the candle',
			chapter: 'explore',
			title: 'Slide the candle closer',
			body: [
				'Slide the candle towards the lens and watch the image. It moves <b>farther away and grows</b>. At 20 cm (2F) the image is also 20 cm away and the same size. At 15 cm it is 30 cm away and twice as big.',
				'A far object makes a small image near F: that is how a camera, and your eye, work. An object between F and 2F makes a big image far away: that is how a projector works.'
			],
			callout: {
				kind: 'warn',
				text: 'The image is not always at the focus. Only light from very far away meets at F. From 15 cm away, the image is 30 cm behind the lens.'
			},
			changes: ['− screen', '+ distance slider', '+ readout'],
			metrics: twoRays(30).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'u', label: 'Candle distance (cm)', min: 15, max: 40, step: 1, value: 30 }
				]
			},
			scene: twoRays(30, { readout: true }).scene,
			live: (v) => twoRays(Number(v.u), { readout: true })
		},
		{
			short: 'Closer than F',
			chapter: 'predict',
			title: 'What if the object is closer than F?',
			body: [
				'Now hold the lens close to a stamp, closer than the focus: 5 cm away. Where is the image?'
			],
			revealBody: [
				'After the lens the two rays <b>spread apart</b>. They never meet, so no picture forms on a screen. But your eye traces them back, and they seem to come from one point, 10 cm in front of the lens.',
				'That is where you see the stamp: <b>the right way up and twice as big</b>. This is how a magnifying glass works.'
			],
			changes: [
				'− slider',
				'+ stamp 5 cm from the lens',
				'~ (after you answer) the rays spread; traced back, they meet in an upright image'
			],
			metrics: { obj: '5 cm', img: '?', size: '?', kind: '?' },
			predict: {
				question: 'With the stamp 5 cm from the lens (closer than F), the image is…',
				choices: [
					{
						text: 'upside down, on the far side of the lens',
						hint: 'That happens when the object is farther than F. Draw ray 1 through F and ray 2 through the centre: do they meet on the far side?'
					},
					{
						text: 'upright and bigger, seen through the lens on the stamp’s side',
						correct: true
					},
					{
						text: 'small, at the focus',
						hint: 'Only light from very far away meets at the focus. The stamp is very close.'
					},
					{
						text: 'nowhere: there is no image',
						hint: 'The rays don’t meet on a screen, but your eye still sees them coming from somewhere. Trace them backwards.'
					}
				]
			},
			scene: { entities: magnifier(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: magnifier(true) }, metrics: MAG_METRICS } : {}
		},
		{
			short: 'Real or virtual',
			chapter: 'insight',
			title: 'Real and virtual images',
			body: [
				'A <b>real image</b> forms where rays really meet: you can catch it on a screen, and it is upside down. A <b>virtual image</b> is where rays only seem to come from: you see it by looking through the lens, but a screen placed there stays blank.',
				'That answers the puzzle. The same lens gives a small upside-down tree, a big upright stamp or a bright spot of sunlight, depending only on <b>how far away the object is</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'A magnifying glass doesn’t always magnify the right way up. Hold it farther than its focal length from a page and the letters turn upside down.'
			},
			changes: ['− ray diagram', '+ table: object distance → image'],
			metrics: MAG_METRICS,
			scene: {
				entities: {
					kinds: table(
						30,
						60,
						[
							['Object', 'Image', 'Used in'],
							['far away (beyond 2F)', 'smaller, upside down, real', 'camera, eye'],
							['between F and 2F', 'bigger, upside down, real', 'projector'],
							['closer than F', 'bigger, upright, virtual', 'magnifying glass'],
							['anywhere, diverging lens', 'smaller, upright, virtual', 'glasses for short sight']
						],
						{ colW: [230, 260, 250], rowH: 52, header: true, size: 16 }
					),
					rule: text(400, 370, 'Real: catch it on a screen. Virtual: see it through the lens.', {
						size: 19
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>converging</b> lens (thick middle) brings parallel light to a <b>focus</b> F, one <b>focal length</b> $f$ away.</li><li>A <b>diverging</b> lens (thin middle) spreads light as if it came from a focus in front.</li><li>Each part of a lens bends light like a wedge. A fatter lens has a shorter focal length.</li><li>Find an image with two rays: parallel, then through F; and straight through the centre.</li><li>Object beyond F: <b>real</b>, upside-down image. Closer than F: <b>virtual</b>, upright and bigger.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the lens inside your eye, and how glasses fix blurry sight.'
			},
			changes: ['− table', '+ the magnifier and the rule'],
			metrics: MAG_METRICS,
			scene: {
				entities: {
					...magnifier(true, false),
					rule: text(
						400,
						45,
						'Beyond F: real and upside down. Closer than F: virtual and upright.',
						{
							size: 17
						}
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A lens is thinner in the middle than at its edges. It…',
			choices: [
				{ text: 'brings parallel light to a real focus' },
				{ text: 'spreads light out, as if from a focus in front', correct: true },
				{ text: 'doesn’t bend light' },
				{ text: 'makes only real images' }
			],
			explain: 'A thin-middle lens is diverging: it spreads light out.'
		},
		{
			kind: 'choice',
			question:
				'A candle is placed far from a converging lens, beyond F. The image on a screen is…',
			choices: [
				{ text: 'real and upside down', correct: true },
				{ text: 'virtual and upright' },
				{ text: 'upright and bigger' },
				{ text: 'there is no image' }
			],
			explain: 'An object beyond F gives a real, upside-down image that can land on a screen.'
		},
		{
			kind: 'choice',
			question:
				'Two converging lenses: one is fat and strongly curved, the other thin. The fat one has…',
			choices: [
				{ text: 'a longer focal length' },
				{ text: 'a shorter focal length', correct: true },
				{ text: 'no focus' },
				{ text: 'the same focal length' }
			],
			explain: 'A fatter lens bends light more, so it brings it to a focus closer to the lens.'
		}
	]
};

export default lesson;
