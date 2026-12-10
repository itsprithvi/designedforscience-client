import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	axes,
	circle,
	plot,
	polygon,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `the-eye`.
 * The kit has no eye, so a horizontal section is built here (light comes in
 * from the LEFT). Eyeball centre (500, 225), radius 130; cornea is an arc
 * through the sclera at ±22°; the optic nerve leaves below the axis and the
 * fovea sits on the axis, as in most textbook drawings.
 *
 * Facts: about 120 million rods and 6 million cones per eye (NCERT gives
 * these figures in older editions; Campbell similar). Dark adaptation: the
 * pupil widens within seconds; cones adapt in about 10 min, rods keep
 * improving for 20–30 min or more. Rods need rhodopsin, made from vitamin A.
 * The adaptation curve in step 7 is a sketch of its shape, not data.
 */

type Entities = Record<string, Entity>;
type Rays = 'none' | 'image' | 'normal' | 'short' | 'long' | 'shortFix' | 'longFix' | 'near';

const E = { x: 500, y: 225, r: 130 };

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

interface EyeOpts {
	pupil?: number;
	lensRx?: number;
	inner?: boolean;
	nerve?: boolean;
	rays?: Rays;
	labels?: string[];
	hi?: string;
}

function eye(o: EyeOpts = {}): Entities {
	const p = o.pupil ?? 22;
	const lr = o.lensRx ?? 15;
	const L = new Set(o.labels ?? []);
	const tone = (part: string, base: Tone): Tone => (o.hi === part ? 'accent' : base);
	const out: Entities = {
		sclera: arc(E.x, E.y, E.r, -158, 158, { tone: 'muted' }),
		cornea: arc(404.9, 225, 54.9, 117.5, 242.5, { tone: tone('cornea', 'teal') })
	};
	if (o.inner !== false) {
		out.irisT = segment(383, 178, 389, 225 - p, { tone: tone('iris', 'unknown'), width: 7 });
		out.irisB = segment(383, 272, 389, 225 + p, { tone: tone('iris', 'unknown'), width: 7 });
		out.lens = polygon(oval(412, 225, lr, 40), { tone: tone('lens', 'blue'), fill: 0.2, width: 2 });
		out.ligT = segment(412, 185, 414, 140, { tone: 'muted', width: 1.5 });
		out.ligB = segment(412, 265, 414, 310, { tone: 'muted', width: 1.5 });
		out.cilT = polygon(oval(416, 138, 10, 6, 12), { tone: 'error', fill: 0.4, width: 1.2 });
		out.cilB = polygon(oval(416, 312, 10, 6, 12), { tone: 'error', fill: 0.4, width: 1.2 });
		out.retina = arc(E.x, E.y, 121, -146, 146, { tone: tone('retina', 'error') });
		out.fovea = circle(621, 225, 4, { tone: 'error', filled: true });
	}
	if (o.nerve !== false && o.inner !== false) {
		out.nerve = polygon([616, 252, 700, 285, 690, 315, 610, 280], {
			tone: tone('nerve', 'given'),
			fill: 0.5,
			width: 2
		});
	}
	// Rays
	const r = o.rays ?? 'none';
	const ray = (id: string, pts: number[], tone: Tone = 'result', dashed = false) =>
		(out[id] = polygon(pts, { open: true, tone, width: 2, dashed }));
	if (r === 'image') {
		out.obj = segment(150, 300, 150, 150, { tone: 'result', width: 5, arrow: 'end' });
		ray('r1', [150, 150, 410, 205, 616, 262]);
		ray('r2', [150, 150, 410, 245, 616, 262]);
		ray('r3', [150, 300, 410, 205, 616, 190], 'blue', true);
		ray('r4', [150, 300, 410, 245, 616, 190], 'blue', true);
		out.img = segment(612, 190, 612, 262, { tone: 'result', width: 5, arrow: 'end' });
	}
	const par = (fx: number, after?: number, glasses?: 'concave' | 'convex') => {
		[195, 225, 255].forEach((y, i) => {
			const yIn =
				glasses === 'concave'
					? y + (y - 225) * 0.25
					: glasses === 'convex'
						? y - (y - 225) * 0.25
						: y;
			const pts = glasses ? [60, y, 300, y, 405, yIn] : [60, y, 405, y];
			const fy = 225;
			if (after !== undefined) {
				// carry on past the focus to the retina
				const t = (after - 405) / (fx - 405);
				pts.push(405 + (fx - 405) * t, yIn + (fy - yIn) * t);
			} else pts.push(fx, fy);
			ray(`p${i}`, pts);
			if (after !== undefined && fx > after)
				ray(`q${i}`, [pts[pts.length - 2]!, pts[pts.length - 1]!, fx, fy], 'result', true);
		});
		if (glasses === 'concave')
			out.glass = polygon([292, 175, 308, 175, 302, 225, 308, 275, 292, 275, 298, 225], {
				tone: 'blue',
				fill: 0.3,
				width: 2
			});
		if (glasses === 'convex')
			out.glass = polygon(oval(300, 225, 10, 52), { tone: 'blue', fill: 0.3, width: 2 });
	};
	if (r === 'normal') par(617);
	if (r === 'near') {
		out.near = circle(250, 225, 7, { tone: 'result', filled: true });
		[195, 225, 255].forEach((y, i) => ray(`p${i}`, [250, 225, 405, y, 617, 225]));
	}
	if (r === 'short') par(570, 617);
	if (r === 'long') par(680, 615);
	if (r === 'shortFix') par(617, undefined, 'concave');
	if (r === 'longFix') par(617, undefined, 'convex');
	if (r === 'short') out.f = circle(570, 225, 6, { tone: 'accent', filled: true });
	if (r === 'long') out.f = circle(680, 225, 6, { tone: 'accent', filled: true });
	// Labels
	if (L.has('cornea')) {
		out.lCornea = text(300, 120, 'cornea', { size: 16, anchor: 'end' });
		out.lCorneaL = lead(304, 124, 356, 196);
	}
	if (L.has('sclera')) {
		out.lSclera = text(545, 60, 'white of the eye (sclera)', { size: 16, anchor: 'start' });
		out.lScleraL = lead(545, 66, 535, 102);
	}
	if (L.has('iris')) {
		out.lIris = text(340, 66, 'iris', { size: 16, anchor: 'end' });
		out.lIrisL = lead(344, 70, 384, 188);
	}
	if (L.has('pupil')) {
		out.lPupil = text(300, 360, 'pupil (a hole)', { size: 16, anchor: 'end' });
		out.lPupilL = lead(304, 352, 386, 232);
	}
	if (L.has('lens')) {
		out.lLens = text(440, 405, 'lens', { size: 16 });
		out.lLensL = lead(438, 390, 414, 262);
	}
	if (L.has('retina')) {
		out.lRetina = text(690, 92, 'retina', { size: 16, anchor: 'start', tone: 'error' });
		out.lRetinaL = lead(688, 98, 586, 140);
	}
	if (L.has('fovea')) {
		out.lFovea = text(660, 205, 'fovea', { size: 16, anchor: 'start' });
		out.lFoveaL = lead(658, 210, 626, 223);
	}
	if (L.has('nerve')) {
		out.lNerve = text(700, 345, 'optic nerve', { size: 16 });
	}
	if (L.has('blind')) {
		out.lBlind = text(590, 400, 'blind spot', { size: 16, tone: 'accent' });
		out.lBlindL = lead(596, 384, 614, 270);
		out.blind = circle(614, 264, 8, { tone: 'accent' });
	}
	return out;
}

// ── Step 1: the dark room ─────────────────────────────────────────────────
function room(x: number, id: string, seen: number): Entities {
	return {
		[`${id}r`]: polygon([x, 90, x + 300, 90, x + 300, 330, x, 330], {
			tone: 'ink',
			fill: 0.85,
			width: 2
		}),
		[`${id}c`]: polygon([x + 40, 250, x + 140, 250, x + 140, 320, x + 40, 320], {
			tone: 'muted',
			fill: 0.5 * seen,
			width: seen ? 1.5 : 0.1
		}),
		[`${id}d`]: polygon([x + 200, 140, x + 260, 140, x + 260, 320, x + 200, 320], {
			tone: 'muted',
			fill: 0.5 * seen,
			width: seen ? 1.5 : 0.1
		}),
		[`${id}w`]: polygon([x + 170, 130, x + 230, 130, x + 230, 180, x + 170, 180], {
			tone: 'blue',
			fill: 0.4 * seen,
			width: seen ? 1.5 : 0.1
		})
	};
}

function darkRoom(): Entities {
	return {
		...room(60, 'a', 0),
		...room(440, 'b', 1),
		at: text(210, 365, 'lights off: black', { size: 17 }),
		bt: text(590, 365, 'a few minutes later', { size: 17 }),
		arr: segment(372, 210, 428, 210, { arrow: 'end', width: 3, tone: 'accent' }),
		q: text(400, 410, 'what changed: the room or you?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 6: rods and cones ────────────────────────────────────────────────
function receptors(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 9; i++) {
		const x = 90 + i * 34;
		const cone = i === 2 || i === 6;
		out[`c${i}`] = cone
			? polygon([x - 10, 330, x + 10, 330, x + 10, 230, x, 190, x - 10, 230], {
					tone: 'error',
					fill: 0.4,
					width: 1.5
				})
			: polygon([x - 6, 330, x + 6, 330, x + 6, 130, x - 6, 130], {
					tone: 'blue',
					fill: 0.35,
					width: 1.5
				});
	}
	out.cap = text(230, 370, 'a strip of retina, hugely magnified', {
		size: 15,
		tone: 'muted',
		bold: false
	});
	out.rodT = text(430, 140, 'rods', { size: 18, tone: 'blue', anchor: 'start' });
	out.rodT2 = text(430, 166, 'about 120 million per eye', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	out.rodT3 = text(430, 190, 'work in dim light, see no colour', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	out.coneT = text(430, 250, 'cones', { size: 18, tone: 'error', anchor: 'start' });
	out.coneT2 = text(430, 276, 'about 6 million per eye', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	out.coneT3 = text(430, 300, 'need bright light, see colour', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	out.coneT4 = text(430, 324, 'packed in the fovea', { size: 15, anchor: 'start', bold: false });
	return out;
}

// ── Step 7: dark adaptation ───────────────────────────────────────────────
const F: Frame = { x: 110, y: 90, w: 560, h: 250, xmin: 0, xmax: 30, ymin: 0, ymax: 10 };
const coneCurve = (t: number) => 3 * (1 - Math.exp(-t / 2.5));
const rodCurve = (t: number) =>
	t < 7 ? coneCurve(t) : coneCurve(t) + 6.5 * (1 - Math.exp(-(t - 7) / 7));

function adaptation(): Entities {
	return {
		ax: axes(F, {
			xstep: 5,
			ystep: 20,
			xlabel: 'minutes in the dark',
			ylabel: 'how dim a light you can see'
		}),
		cones: plot(F, sample(F, coneCurve, 60), { tone: 'error', dashed: true }),
		rods: plot(F, sample(F, rodCurve, 60), { tone: 'blue', width: 3.5 }),
		cT: text(200, 292, 'cones level off', { size: 15, tone: 'error', anchor: 'start' }),
		rT: text(520, 130, 'rods take over', { size: 16, tone: 'blue' }),
		note: text(390, 410, 'shape of the curve only', { size: 15, tone: 'muted', bold: false })
	};
}

// ── Step 8: the blind-spot test card ──────────────────────────────────────
function blindSpot(): Entities {
	return {
		...eye({ labels: ['nerve', 'blind', 'fovea'], hi: 'nerve' }),
		card: polygon([40, 60, 300, 60, 300, 150, 40, 150], { tone: 'muted', fill: 0.05, width: 1.5 }),
		cross: text(80, 106, '+', { size: 34 }),
		dot: polygon(oval(250, 106, 12, 12, 20), { tone: 'ink', fill: 1, width: 1 }),
		hint: text(170, 180, 'test card: see the steps', { size: 15, tone: 'muted', bold: false })
	};
}

// ── Step 9: glasses ───────────────────────────────────────────────────────
const SIGHT: Record<string, { rays: Rays; text: string }> = {
	short: { rays: 'short', text: 'short sight: focus falls in front of the retina' },
	shortFix: { rays: 'shortFix', text: 'concave (diverging) lens moves it back' },
	long: { rays: 'long', text: 'long sight: focus would fall behind the retina' },
	longFix: { rays: 'longFix', text: 'convex (converging) lens brings it forward' }
};

function sight(k: string): Entities {
	const s = SIGHT[k] ?? SIGHT.short!;
	return {
		...eye({ rays: s.rays }),
		cap: text(400, 410, s.text, { size: 17, tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'the-eye',
	title: 'The eye: how you see',
	summary:
		'Switch off the light and the room is black; minutes later you can see shapes. Build the eye part by part to find out what changed, why the picture on your retina is upside down, and how glasses fix blurry sight.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['the-brain'],
	metrics: [
		{ key: 'pupil', label: 'Pupil' },
		{ key: 'focus', label: 'Focus' }
	],
	goals: [
		{
			text: 'Name the cornea, iris, pupil, lens, retina and optic nerve and say what each does',
			step: 4
		},
		{ text: 'Explain how the iris controls the pupil', step: 3 },
		{ text: 'Compare rods and cones, and explain dark adaptation', step: 7 },
		{ text: 'Explain short and long sight and how lenses correct them', step: 9 }
	],
	steps: [
		{
			short: 'Lights off',
			chapter: 'problem',
			title: 'Where did the shapes come from?',
			body: [
				'Switch off the light at night and the room goes black. Wait a few minutes and the door, the chair and the window slowly appear, though no light was switched on.',
				'The room did not change. <b>Something in your eyes did</b>. To find out what, we need to build an eye.'
			],
			changes: ['+ a dark room, then the same room minutes later', '+ the question'],
			metrics: { pupil: '?', focus: '?' },
			scene: { entities: darkRoom() }
		},
		{
			short: 'The eyeball',
			chapter: 'explore',
			title: 'A ball with a clear window',
			body: [
				'Your eyeball is about 2.4 cm across, a bit over half the width of a table-tennis ball. A tough white coat, the <b>sclera</b>, keeps its shape.',
				'At the front, the coat becomes a clear, curved window: the <b>cornea</b>. All light that you see comes in through it. We draw the eye cut in half, with light arriving from the left.'
			],
			changes: ['− rooms', '+ an eyeball cut across', '+ sclera and cornea'],
			metrics: { pupil: '?', focus: '?' },
			scene: { entities: eye({ inner: false, labels: ['cornea', 'sclera'], hi: 'cornea' }) }
		},
		{
			short: 'Iris and pupil',
			chapter: 'explore',
			title: 'The iris: an automatic aperture',
			body: [
				'Behind the cornea is a coloured ring of muscle, the <b>iris</b>, the part that makes eyes brown, grey or blue. The black hole in its middle is the <b>pupil</b>: it is black because light goes in and does not come back out.',
				'In bright light, the iris narrows the pupil to protect the retina. In dim light it widens to let more in. This is a reflex, and it takes about a second. Switch the light.'
			],
			changes: ['+ iris and pupil', '+ switch: bright / dim light'],
			interact: {
				kind: 'toggle',
				key: 'light',
				label: 'Light',
				value: 'bright',
				options: [
					{ value: 'bright', label: 'Bright' },
					{ value: 'dim', label: 'Dim' }
				]
			},
			metrics: { pupil: 'small', focus: '?' },
			scene: { entities: eye({ pupil: 12, labels: ['iris', 'pupil'], hi: 'iris' }) },
			live: (v) => {
				const dim = String(v.light) === 'dim';
				return {
					scene: { entities: eye({ pupil: dim ? 36 : 12, labels: ['iris', 'pupil'], hi: 'iris' }) },
					metrics: { pupil: dim ? 'wide' : 'small', focus: '?' }
				};
			}
		},
		{
			short: 'Focusing',
			chapter: 'explore',
			title: 'Cornea and lens make a picture',
			body: [
				'Light from each point of an object spreads out. The curved <b>cornea</b> bends it most; the <b>lens</b>, a clear, flexible disc behind the pupil, fine-tunes it. Together they bring the light from each point back together on the <b>retina</b>, the light-sensitive layer lining the back of the eye.',
				'Follow the rays: light from the top of the arrow lands at the bottom of the retina. The picture on your retina is <b>upside down</b> (and flipped left to right).'
			],
			callout: {
				kind: 'insight',
				text: 'You never see the retina’s picture as a picture. The optic nerve sends signals to the brain, which builds the scene you experience the right way up.'
			},
			changes: ['+ lens and retina', '+ an object and rays of light', '+ the upside-down image'],
			metrics: { pupil: 'medium', focus: 'on the retina' },
			scene: { entities: eye({ rays: 'image', labels: ['lens', 'retina'] }) }
		},
		{
			short: 'Near and far',
			chapter: 'explore',
			title: 'The lens changes shape',
			body: [
				'A near object needs more bending than a far one. So the lens changes shape. A ring of muscle round it, the <b>ciliary muscle</b>, is joined to the lens by fine threads.',
				'Looking far: the muscle relaxes, the threads pull tight, and the lens is thin. Looking near: the muscle contracts, the threads go slack, and the elastic lens bulges, bending light more. This is <b>accommodation</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The lens stiffens with age, so most people need reading glasses from their forties. This is normal ageing, called presbyopia.'
			},
			changes: ['− object and its rays', '+ switch: far / near', '~ the lens thins or bulges'],
			interact: {
				kind: 'toggle',
				key: 'look',
				label: 'Looking at',
				value: 'far',
				options: [
					{ value: 'far', label: 'Far' },
					{ value: 'near', label: 'Near' }
				]
			},
			metrics: { pupil: 'medium', focus: 'far: thin lens' },
			scene: { entities: eye({ lensRx: 13, rays: 'normal', hi: 'lens', labels: ['lens'] }) },
			live: (v) => {
				const near = String(v.look) === 'near';
				return {
					scene: {
						entities: eye({
							lensRx: near ? 22 : 13,
							rays: near ? 'near' : 'normal',
							hi: 'lens',
							labels: ['lens']
						})
					},
					metrics: { pupil: 'medium', focus: near ? 'near: fat lens' : 'far: thin lens' }
				};
			}
		},
		{
			short: 'Rods and cones',
			chapter: 'explore',
			title: 'Two kinds of light detector',
			body: [
				'The retina is packed with light-detecting cells of two kinds. <b>Rods</b> are extremely sensitive and work in dim light, but they cannot tell colours apart. <b>Cones</b> need brighter light but give you colour and sharp detail.',
				'Cones are crowded into a small pit facing the pupil, the <b>fovea</b>. Whatever you look straight at lands there, which is why it looks sharpest.'
			],
			callout: {
				kind: 'insight',
				text: 'At night, the world looks grey: only your rods are working. A faint star can vanish when you look straight at it, because the fovea has no rods.'
			},
			changes: ['− eye', '+ a strip of retina: rods and cones'],
			metrics: { pupil: 'medium', focus: 'on the retina' },
			scene: { entities: receptors() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Your rods were recharging',
			body: [
				'Rods hold a light-sensitive pigment, <b>rhodopsin</b> (“visual purple”). Bright light bleaches it. In the dark the rods slowly rebuild it. The pupil widens within seconds, but the big gain comes from the rods: they keep getting more sensitive for 20–30 minutes.',
				'That is the shapes appearing. A flash of bright light bleaches the pigment again, and you start over.'
			],
			callout: {
				kind: 'warn',
				text: 'Rhodopsin is made from vitamin A. A diet short of vitamin A causes night blindness, still a concern for young children in parts of India and the world.'
			},
			changes: ['− receptors', '+ curve: how dim a light you can see over 30 minutes'],
			metrics: { pupil: 'wide', focus: 'on the retina' },
			scene: { entities: adaptation() }
		},
		{
			short: 'Blind spot',
			chapter: 'prove',
			title: 'A hole in every picture',
			body: [
				'Signals from the rods and cones collect into the <b>optic nerve</b>, which leaves through the back of the eye. Where it leaves there is no room for rods or cones: the <b>blind spot</b>.',
				'Test it: close your left eye, stare at the cross with your right eye, and slowly move closer to the screen. At some distance the dot vanishes. Your brain fills the hole with the surrounding background, so you never notice it.'
			],
			changes: ['− curve', '+ eye with the optic nerve and blind spot', '+ a test card'],
			metrics: { pupil: 'medium', focus: 'on the retina' },
			scene: { entities: blindSpot() }
		},
		{
			short: 'Glasses',
			chapter: 'technique',
			title: 'Short sight, long sight and glasses',
			body: [
				'In <b>short sight</b> (myopia), the eyeball is a little too long, or the cornea and lens bend too strongly. Light from distant things focuses in front of the retina, so far things look blurry. A <b>concave</b> (diverging) lens spreads the light slightly first.',
				'In <b>long sight</b> (hypermetropia), the eyeball is too short; near things blur. A <b>convex</b> (converging) lens adds extra bending. Step through the four views.'
			],
			callout: {
				kind: 'tip',
				text: 'Short sight is becoming much more common in children worldwide. Time outdoors in daylight appears to lower the risk.'
			},
			changes: [
				'− test card',
				'+ parallel light from far away',
				'+ switch: short and long sight, with and without glasses'
			],
			interact: {
				kind: 'toggle',
				key: 'sight',
				label: 'View',
				value: 'short',
				options: [
					{ value: 'short', label: 'Short sight' },
					{ value: 'shortFix', label: '+ concave lens' },
					{ value: 'long', label: 'Long sight' },
					{ value: 'longFix', label: '+ convex lens' }
				]
			},
			metrics: { pupil: 'medium', focus: 'in front of the retina' },
			scene: { entities: sight('short') },
			live: (v) => {
				const k = String(v.sight);
				const key = k in SIGHT ? k : 'short';
				const focus: Record<string, string> = {
					short: 'in front of the retina',
					shortFix: 'on the retina',
					long: 'behind the retina',
					longFix: 'on the retina'
				};
				return {
					scene: { entities: sight(key) },
					metrics: { pupil: 'medium', focus: focus[key]! }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Light enters through the <b>cornea</b>; the <b>iris</b> sets the size of the <b>pupil</b>; cornea and <b>lens</b> focus an upside-down picture on the <b>retina</b>.</li><li>The ciliary muscle changes the lens shape for near and far (<b>accommodation</b>).</li><li><b>Rods</b>: dim light, no colour. <b>Cones</b>: colour and detail, crowded in the <b>fovea</b>. In the dark, rods rebuild rhodopsin over 20–30 minutes.</li><li>The <b>optic nerve</b> carries signals to the brain; where it leaves is the <b>blind spot</b>.</li><li><b>Myopia</b> (short sight): concave lens. <b>Hypermetropia</b> (long sight): convex lens.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the ear, and why the room keeps spinning after you stop.'
			},
			changes: ['− rays', '+ the whole eye, labelled'],
			metrics: { pupil: 'medium', focus: 'on the retina' },
			scene: {
				entities: eye({
					labels: ['cornea', 'iris', 'pupil', 'lens', 'retina', 'fovea', 'nerve', 'blind']
				})
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You walk from a sunny street into a dim cinema. Which change takes the longest?',
			choices: [
				{ text: 'The pupils widening' },
				{ text: 'The lens getting fatter' },
				{ text: 'The rods rebuilding their pigment', correct: true }
			],
			explain: 'The pupil widens within seconds, but rods need many minutes to rebuild rhodopsin.'
		},
		{
			kind: 'choice',
			question:
				'A student can read her book clearly but the board looks blurry. What does she have, and what lens helps?',
			choices: [
				{ text: 'Long sight; a convex lens' },
				{ text: 'Short sight; a concave lens', correct: true },
				{ text: 'Short sight; a convex lens' },
				{ text: 'A blind spot; no lens can help' }
			],
			explain:
				'Distant objects blur in short sight (myopia); a concave lens spreads the light so it focuses on the retina.'
		},
		{
			kind: 'choice',
			question: 'Why do colours fade at dusk, so that everything looks grey?',
			choices: [
				{ text: 'Only the rods are working, and rods cannot tell colours apart', correct: true },
				{ text: 'The pupil is too small to let colour in' },
				{ text: 'Objects lose their colour in dim light' }
			],
			explain:
				'Cones, which see colour, need brighter light; rods work in dim light but are colour-blind.'
		},
		{
			kind: 'choice',
			question: 'Why is there a blind spot in each eye?',
			choices: [
				{ text: 'The lens has a scratch in its centre' },
				{ text: 'The iris blocks part of the light' },
				{ text: 'The fovea has only cones' },
				{ text: 'Where the optic nerve leaves, there are no rods or cones', correct: true }
			],
			explain: 'The optic nerve exits through the retina, leaving a patch without light detectors.'
		}
	]
};

export default lesson;
