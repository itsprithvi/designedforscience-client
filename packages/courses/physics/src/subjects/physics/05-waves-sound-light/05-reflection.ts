import type { Entity } from '@dfs/engine';
import { angle, counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/05-reflection.md
 * No physics kit yet: a plane mirror is a thick blue segment with short
 * hatching segments on its back, rays are segments with arrows, the torch is a
 * small polygon turned along the beam and the eye an almond polygon.
 *
 * Law of reflection r = i (slider 0°–80°). Plane mirror: image as far behind
 * as the object is in front (2 m → 2 m, 4 m from you).
 */

type Entities = Record<string, Entity>;
type Tone = 'accent' | 'given' | 'muted' | 'blue' | 'ink';

const rad = (d: number) => (d * Math.PI) / 180;
/** "0.5", "2", "1.5" */
const num = (v: number) => String(Number(v.toFixed(2)));

/** A plane mirror from (x1, y1) to (x2, y2), hatched on one side (dx, dy = hatch direction). */
function mirror(x1: number, y1: number, x2: number, y2: number, dx: number, dy: number): Entities {
	const out: Entities = {
		mirror: segment(x1, y1, x2, y2, { tone: 'blue', width: 6 })
	};
	const len = Math.hypot(x2 - x1, y2 - y1);
	const n = Math.floor(len / 22);
	for (let k = 0; k <= n; k++) {
		const t = (k + 0.5) / (n + 1);
		const px = x1 + t * (x2 - x1);
		const py = y1 + t * (y2 - y1);
		out[`h${k}`] = segment(px, py, px + dx, py + dy, { tone: 'muted', width: 1.5 });
	}
	return out;
}

const ray = (x1: number, y1: number, x2: number, y2: number, tone: Tone, arrow = true) =>
	segment(x1, y1, x2, y2, { tone, width: 3, ...(arrow ? { arrow: 'end' as const } : {}) });

/** A torch: a small dark box whose front is at (x, y), pointing along (ux, uy). */
function torch(x: number, y: number, ux: number, uy: number): Entity {
	const len = 44;
	const w = 9;
	const bx = x - ux * len;
	const by = y - uy * len;
	const nx = -uy * w;
	const ny = ux * w;
	return polygon([x + nx, y + ny, x - nx, y - ny, bx - nx, by - ny, bx + nx, by + ny], {
		tone: 'ink',
		fill: 0.8,
		width: 2
	});
}

/** An eye looking right (or left), centred at (x, y). */
function eye(id: string, x: number, y: number, facing: 1 | -1 = 1): Entities {
	const pts: number[] = [];
	for (let k = 0; k <= 8; k++) {
		const t = -1 + k / 4;
		pts.push(x + 24 * t, y - 12 * (1 - t * t));
	}
	for (let k = 7; k >= 1; k--) {
		const t = -1 + k / 4;
		pts.push(x + 24 * t, y + 12 * (1 - t * t));
	}
	return {
		[id]: polygon(pts, { tone: 'muted', fill: 0.15, width: 2 }),
		[`${id}P`]: counter(x + 9 * facing, y, { r: 6, tone: 'ink' })
	};
}

// ── Step 2: a beam bouncing off a flat mirror ───────────────────────────────
const HX = 400; // where the beam hits
const HY = 340; // mirror surface
const BEAM = 190;
const floorMirror = () => mirror(180, HY, 620, HY, -12, 16);

function bounce(i: number, labels = true): Entities {
	const s = Math.sin(rad(i));
	const c = Math.cos(rad(i));
	const off = i === 0 ? 7 : 0; // at 0° the beams overlap: draw them side by side
	const sx = HX - BEAM * s - off;
	const sy = HY - BEAM * c;
	const out: Entities = {
		...floorMirror(),
		normal: segment(HX, HY, HX, 110, { dashed: true, tone: 'muted', width: 2 }),
		normalL: text(HX + 12, 118, 'normal', { size: 16, tone: 'muted', anchor: 'start' }),
		torch: torch(sx, sy, s, c),
		inRay: ray(sx, sy, HX - off, HY, 'accent'),
		outRay: ray(HX + off, HY, HX + BEAM * s + off, HY - BEAM * c, 'given'),
		angI: angle(HX, HY, 90, 90 + i, { r: 58, tone: 'accent', alpha: i === 0 ? 0 : 1 }),
		angR: angle(HX, HY, 90 - i, 90, { r: 58, tone: 'given', alpha: i === 0 ? 0 : 1 })
	};
	if (labels) {
		const lx = Math.min(HX - 14, HX - 84 * Math.sin(rad(i / 2)));
		const ly = HY - 84 * Math.cos(rad(i / 2));
		out.iL = text(lx, ly, '$i$', { size: 20, tone: 'accent', anchor: 'end' });
		out.rL = text(2 * HX - lx, ly, '$r$', { size: 20, tone: 'given', anchor: 'start' });
	}
	return out;
}

function beamAt(i: number) {
	return {
		scene: {
			entities: {
				...bounce(i),
				read: text(HX, 392, `$i = ${i}^\\circ \\qquad r = ${i}^\\circ$`, { size: 20 })
			}
		},
		metrics: { i: `${i}°`, r: `${i}°`, u: '?', v: '?' }
	};
}

// ── Step 3: smooth mirror or rough paper ────────────────────────────────────
const HITS = [300, 400, 500];
const IN = 40; // angle of incidence of the three beams
const TILTS = [30, -12, 12]; // tilt of the bit of paper each beam hits, degrees

function surfaces(kind: 'smooth' | 'rough') {
	const di = [Math.sin(rad(IN)), Math.cos(rad(IN))] as const;
	const out: Entities = {};
	HITS.forEach((hx, k) => {
		out[`in${k}`] = ray(hx - 200 * di[0], HY - 200 * di[1], hx, HY, 'accent');
	});
	if (kind === 'smooth') {
		Object.assign(out, floorMirror());
		HITS.forEach((hx, k) => {
			out[`out${k}`] = ray(hx, HY, hx + 190 * di[0], HY - 190 * di[1], 'given');
		});
		out.kindL = text(400, 405, 'regular reflection: you see an image', { size: 18 });
	} else {
		// A bumpy line made of a tilted facet under each beam, joined by bumps.
		const pts: number[] = [180, HY + 6];
		HITS.forEach((hx, k) => {
			const t = rad(TILTS[k]!);
			const cx = 18 * Math.cos(t);
			const cy = 18 * Math.sin(t);
			pts.push(hx - 42, HY + 10, hx - cx, HY + cy, hx + cx, HY - cy, hx + 42, HY + 10);
			if (k < HITS.length - 1) pts.push(hx + 50, HY - 4);
		});
		pts.push(620, HY + 6);
		out.paper = polygon(pts, { open: true, tone: 'ink', width: 3 });
		HITS.forEach((hx, k) => {
			const t = rad(TILTS[k]!);
			// Surface direction (cos t, −sin t) on screen; its normal points up.
			const nx = -Math.sin(t);
			const ny = -Math.cos(t);
			const d = di[0] * nx + di[1] * ny;
			const rx = di[0] - 2 * d * nx;
			const ry = di[1] - 2 * d * ny;
			out[`n${k}`] = segment(hx, HY, hx + 60 * nx, HY + 60 * ny, {
				dashed: true,
				tone: 'muted',
				width: 1.5
			});
			out[`out${k}`] = ray(hx, HY, hx + 190 * rx, HY + 190 * ry, 'given');
		});
		out.kindL = text(400, 405, 'diffuse reflection: light scatters, no image', { size: 18 });
	}
	return {
		scene: { entities: out },
		metrics:
			kind === 'smooth'
				? { i: '40°', r: '40°', u: '?', v: '?' }
				: { i: '40° to the flat page', r: 'different for each beam', u: '?', v: '?' }
	};
}

// ── Steps 4–5: the image of a flower, seen from above ───────────────────────
const MX = 330; // mirror line
const FY = 240;
const FX = MX - 200; // flower, 2 m in front (100 units per metre)
const IX = MX + 200; // image, 2 m behind
const EYES = [
	{ id: 'eyeA', x: 150, y: 80, who: 'you' },
	{ id: 'eyeB', x: 84, y: 170, who: 'a friend' }
];
/** Where the ray from the flower to an eye at (ex, ey) hits the mirror. */
const hitY = (ex: number, ey: number) => FY + (ey - FY) * ((IX - MX) / (IX - ex));

const topMirror = () => mirror(MX, 40, MX, 420, 14, 12);

function dim(id: string, x1: number, x2: number, y: number, label: string): Entities {
	return {
		[id]: segment(x1, y, x2, y, { arrow: 'both', width: 2, tone: 'muted' }),
		[`${id}L`]: text((x1 + x2) / 2, y + 19, label, { size: 17 })
	};
}

function flowerScene(revealed: boolean): Entities {
	const out: Entities = {
		...topMirror(),
		flower: counter(FX, FY, { r: 16, tone: 'error' }),
		flowerL: text(FX, FY - 32, 'flower', { size: 16, tone: 'error' }),
		...dim('dU', FX + 4, MX - 4, 290, '2 m')
	};
	EYES.forEach(({ id, x, y, who }, k) => {
		const my = hitY(x, y);
		Object.assign(out, eye(id, x - 24, y, 1));
		out[`${id}L`] = text(x - 24, y - 26, who, { size: 15, tone: 'muted' });
		out[`a${k}`] = ray(FX, FY, MX, my, 'accent', false);
		out[`b${k}`] = ray(MX, my, x, y, 'given');
		if (revealed) out[`c${k}`] = segment(MX, my, IX, FY, { dashed: true, tone: 'given', width: 2 });
	});
	if (revealed) {
		out.image = counter(IX, FY, { r: 16, tone: 'error', alpha: 0.35 });
		out.imageL = text(IX, FY - 32, 'image', { size: 16, tone: 'error' });
		Object.assign(out, dim('dV', MX + 4, IX - 4, 290, '2 m'));
	} else
		out.q = text(572, 110, 'Where does the flower’s image seem to be?', {
			size: 17,
			tone: 'unknown'
		});
	return out;
}

function triangleScene(): Entities {
	const my = hitY(EYES[0]!.x, EYES[0]!.y);
	const ex = EYES[0]!.x;
	const ey = EYES[0]!.y;
	// The angle the rays make with the mirror at M.
	const a = (Math.atan2(FY - my, MX - FX) * 180) / Math.PI;
	return {
		...topMirror(),
		flower: counter(FX, FY, { r: 16, tone: 'error' }),
		flowerL: text(FX - 30, FY, '$F$', { size: 20, tone: 'error', anchor: 'end' }),
		...eye('eyeA', ex - 24, ey, 1),
		a0: ray(FX, FY, MX, my, 'accent', false),
		b0: ray(MX, my, ex, ey, 'given'),
		c0: segment(MX, my, IX, FY, { dashed: true, tone: 'given', width: 2 }),
		image: counter(IX, FY, { r: 16, tone: 'error', alpha: 0.35 }),
		imageL: text(IX, FY - 32, '$I$', { size: 20, tone: 'error' }),
		across: segment(FX + 16, FY, IX - 16, FY, { dashed: true, tone: 'muted', width: 2 }),
		t1: polygon([FX, FY, MX, FY, MX, my], { tone: 'accent', fill: 0.2, width: 1 }),
		t2: polygon([IX, FY, MX, FY, MX, my], { tone: 'given', fill: 0.2, width: 1 }),
		angF: angle(MX, my, 270 - (90 - a), 270, { r: 40, tone: 'accent' }),
		angI: angle(MX, my, 270, 270 + (90 - a), { r: 40, tone: 'given' }),
		right: angle(MX, FY, 0, 90, { r: 30, tone: 'muted' }),
		mL: text(MX + 22, my - 18, '$M$', { size: 20, anchor: 'start' }),
		nL: text(MX - 14, FY + 22, '$N$', { size: 20, anchor: 'end' }),
		...dim('dU', FX + 4, MX - 4, 290, '2 m'),
		...dim('dV', MX + 4, IX - 4, 290, '2 m'),
		work: panel(
			560,
			40,
			215,
			[
				'$\\angle FMN = \\angle IMN$',
				'right angles at $N$',
				'same side $MN$',
				'so the triangles match',
				'$IN = FN$'
			],
			{ title: 'Why the image is 2 m behind', size: 16, lineH: 30, highlight: 4 }
		)
	};
}

// ── Steps 1 and 6: you and your reflection, side view ───────────────────────
const WX = 400; // wall mirror
const FLOOR = 380;
const PX = 100; // scene units per metre

function room(u: number, o: { question?: boolean; solved?: boolean } = {}): Entities {
	const yx = WX - PX * u;
	const rx = WX + PX * u;
	const out: Entities = {
		floor: segment(30, FLOOR, 770, FLOOR, { tone: 'muted', width: 2 }),
		...mirror(WX, 120, WX, FLOOR, 14, -12),
		you: counter(yx, FLOOR - 56, { style: 'person', r: 55, tone: 'accent' }),
		youL: text(yx, FLOOR - 128, 'you', { size: 16 }),
		copy: counter(rx, FLOOR - 56, {
			style: 'person',
			r: 55,
			tone: 'accent',
			alpha: o.question ? 0.25 : 0.5
		}),
		...dim('dU', yx + 4, WX - 4, 396, `${num(u)} m`),
		...dim('dV', WX + 4, rx - 4, 396, o.question ? '? m' : `${num(u)} m`)
	};
	if (o.question) {
		out.copyQ = text(rx, FLOOR - 56, '?', { size: 34, tone: 'unknown' });
		out.q = text(400, 60, 'Where does your reflection stand?', { size: 22, tone: 'unknown' });
	} else {
		out.copyL = text(rx, FLOOR - 128, 'your reflection', { size: 16 });
		out.total = segment(yx, 82, rx, 82, { arrow: 'both', width: 2, tone: 'result' });
		out.totalL = text(400, 58, `you to image: ${num(2 * u)} m`, { size: 18, tone: 'result' });
	}
	return out;
}

function walk(u: number) {
	return {
		scene: { entities: room(u) },
		metrics: { i: '?', r: '?', u: `${num(u)} m`, v: `${num(u)} m` }
	};
}

// ── Step 7: what the image is like ──────────────────────────────────────────
const properties = (): Entities => ({
	props: table(
		40,
		70,
		[
			['Plane mirror image', ''],
			['Where', 'as far behind as the object is in front'],
			['Size', 'the same as the object'],
			['Way up', 'upright'],
			['Left and right', 'swapped'],
			['Real or virtual?', 'virtual: no light really goes there']
		],
		{ colW: [170, 330], rowH: 50, header: true, size: 16 }
	),
	backward: text(665, 140, 'AMBULANCE', {
		size: 24,
		tone: 'error',
		flipX: -1,
		origin: [665, 140]
	}),
	backwardL: text(665, 180, 'painted on the front', { size: 15, tone: 'muted' }),
	forward: text(665, 270, 'AMBULANCE', { size: 24, tone: 'error' }),
	forwardL: text(665, 310, 'seen in a driver’s mirror', { size: 15, tone: 'muted' })
});

const lesson: LessonInput = {
	id: 'reflection',
	title: 'Reflection and plane mirrors',
	summary:
		'Stand 2 m from a mirror and your reflection seems to stand somewhere too. Where exactly? One simple rule about bouncing light gives the answer.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-is-a-wave'],
	metrics: [
		{ key: 'i', label: 'Angle of incidence' },
		{ key: 'r', label: 'Angle of reflection' },
		{ key: 'u', label: 'Object to mirror' },
		{ key: 'v', label: 'Mirror to image' }
	],
	goals: [
		{
			text: 'Measure the angles of incidence and reflection from the normal, and see that they are equal',
			step: 2
		},
		{
			text: 'Explain why rough surfaces don’t give a reflection, even though they follow the same rule',
			step: 3
		},
		{
			text: 'Find where a plane mirror’s image is, and prove it is as far behind as the object is in front',
			step: 5
		},
		{
			text: 'List what a plane mirror image is like: same size, upright, virtual, swapped left to right',
			step: 7
		}
	],
	steps: [
		{
			short: 'Your reflection',
			chapter: 'problem',
			title: 'Where is your reflection?',
			body: [
				'You stand 2 m in front of a big wall mirror. In it you see a copy of yourself, looking back at you.',
				'That copy seems to be standing somewhere. Is it on the glass? Behind it? <b>How far away from you is your reflection?</b>'
			],
			changes: ['+ wall mirror', '+ you, 2 m in front of it', '+ your reflection: where?'],
			metrics: { i: '?', r: '?', u: '2 m', v: '?' },
			scene: { entities: room(2, { question: true }) }
		},
		{
			short: 'A bouncing beam',
			chapter: 'explore',
			title: 'Light bounces at equal angles',
			body: [
				'Shine a torch at a mirror in a dark room and the beam bounces off. To describe it, draw the <b>normal</b>: a line at right angles to the mirror, where the beam hits.',
				'The <b>angle of incidence</b> $i$ is between the incoming beam and the normal. The <b>angle of reflection</b> $r$ is between the bounced beam and the normal. Tilt the torch: whatever you choose, <b>$r = i$</b>. At $i = 0^\\circ$ the beam goes straight back to the torch.'
			],
			callout: {
				kind: 'warn',
				text: 'Measure both angles from the normal, not from the mirror. A beam that makes 20° with the mirror’s surface has $i = 90^\\circ - 20^\\circ = 70^\\circ$.'
			},
			changes: [
				'− room',
				'+ flat mirror with its normal',
				'+ torch beam and the bounced beam',
				'+ angle slider'
			],
			metrics: beamAt(40).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'i', label: 'Angle of incidence (°)', min: 0, max: 80, step: 10, value: 40 }
				]
			},
			scene: beamAt(40).scene,
			live: (v) => beamAt(Number(v.i))
		},
		{
			short: 'Smooth and rough',
			chapter: 'explore',
			title: 'Why paper isn’t a mirror',
			body: [
				'A sheet of paper reflects light too. That is how you see it. So why can’t you see your face in it?',
				'Zoom in on the paper and its surface is bumpy. Each beam still bounces with <b>$r = i$</b>, but measured from the normal of the little bit it hits. Those bits face different ways, so the beams <b>scatter</b>. A mirror is so smooth that all its normals point the same way and the beams stay together.'
			],
			callout: {
				kind: 'concept',
				text: 'A smooth surface gives regular reflection (an image). A rough one gives diffuse reflection (no image). Both follow the law of reflection.'
			},
			changes: [
				'− torch and slider',
				'+ three parallel beams',
				'+ switch: smooth mirror or rough paper'
			],
			metrics: surfaces('smooth').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Surface',
				value: 'smooth',
				options: [
					{ value: 'smooth', label: 'Smooth mirror' },
					{ value: 'rough', label: 'Rough paper' }
				]
			},
			scene: surfaces('smooth').scene,
			live: (v) => surfaces(String(v.kind) === 'rough' ? 'rough' : 'smooth')
		},
		{
			short: 'Where is the image?',
			chapter: 'predict',
			title: 'Where does the flower seem to be?',
			body: [
				'Light from the flower bounces off the mirror into your eye. Your brain assumes light travels in straight lines. So where does it think the flower is?'
			],
			revealBody: [
				'Trace the two bounced rays back in straight lines, behind the mirror. They meet at one point, <b>2 m behind the mirror</b>. That is where you see the flower’s image. Rays from the flower that reach any eye, anywhere in front, trace back to that same point.'
			],
			changes: [
				'− parallel beams and toggle',
				'+ upright mirror seen from above',
				'+ flower 2 m in front',
				'+ rays into your eye and a friend’s',
				'~ (after you answer) the rays traced back to the image'
			],
			metrics: { i: '?', r: '?', u: '2 m', v: '?' },
			predict: {
				question: 'The flower’s image seems to be…',
				choices: [
					{
						text: 'on the surface of the mirror',
						hint: 'The rays don’t come from the glass. Trace each bounced ray back in a straight line: where do the lines meet?'
					},
					{ text: '2 m behind the mirror', correct: true },
					{
						text: 'behind the mirror, but how far depends on where you look from',
						hint: 'Move your eye and different rays reach it, but every one of them traces back to the same point. The image stays put.'
					}
				]
			},
			scene: { entities: flowerScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: flowerScene(true) },
							metrics: { i: '?', r: '?', u: '2 m', v: '2 m' }
						}
					: {}
		},
		{
			short: 'Matching triangles',
			chapter: 'derive',
			title: 'Why exactly 2 m behind?',
			body: [
				'The law of reflection makes the ray leave the mirror at the same angle it arrived. The dashed line continues the bounced ray straight on, so it makes that same angle with the mirror, on the other side.',
				'So the two triangles have the same angle at $M$, a right angle at $N$ and the same side $MN$. They are <b>exact copies</b>, so $FN = IN$: the image is <b>as far behind the mirror as the object is in front</b>.'
			],
			changes: [
				'− your friend and their ray',
				'+ the two matching triangles',
				'+ the reasoning, line by line'
			],
			metrics: { i: '?', r: '?', u: '2 m', v: '2 m' },
			scene: { entities: triangleScene() }
		},
		{
			short: 'Walk towards it',
			chapter: 'explore',
			title: 'Your image walks with you',
			body: [
				'Now answer the first question. You stand 2 m in front of the mirror, so your reflection is 2 m behind it: <b>4 m from you</b>.',
				'Slide yourself closer or farther. Your reflection always stays exactly as far behind the glass as you are in front. Step 1 m closer and the gap between you and your reflection shrinks by 2 m.'
			],
			changes: ['− flower and triangles', '+ you and your reflection', '+ distance slider'],
			metrics: walk(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'u', label: 'Your distance (m)', min: 1, max: 3, step: 0.5, value: 2 }]
			},
			scene: walk(2).scene,
			live: (v) => walk(Number(v.u))
		},
		{
			short: 'What the image is like',
			chapter: 'insight',
			title: 'Upright, same size, virtual and swapped',
			body: [
				'A plane mirror’s image is the same size as you and upright. It is <b>virtual</b>: no light actually goes behind the mirror, so you could never catch the image on a sheet of paper there.',
				'It is also <b>swapped left to right</b>: raise your right hand and your reflection raises its left. That is why AMBULANCE is painted back to front. In the mirror of the car ahead, it reads the right way round.'
			],
			callout: {
				kind: 'warn',
				text: 'Your reflection is not on the glass. It is as far behind the mirror as you are in front of it.'
			},
			changes: [
				'− room and slider',
				'+ table of the image’s properties',
				'+ AMBULANCE, back to front and in a mirror'
			],
			metrics: { i: '40°', r: '40°', u: '2 m', v: '2 m' },
			scene: { entities: properties() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Measure angles from the <b>normal</b>, the line at right angles to the mirror.</li><li><b>Law of reflection:</b> the angle of reflection equals the angle of incidence, $r = i$.</li><li>Rough surfaces follow the same law, but scatter light: diffuse reflection, no image.</li><li>A plane mirror’s image is <b>as far behind</b> the mirror as the object is in front.</li><li>It is the same size, upright, virtual and swapped left to right.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: bend the mirror into a curve, like a spoon, and the image can turn upside down or grow.'
			},
			changes: ['− table', '+ the two rules'],
			metrics: { i: '40°', r: '40°', u: '2 m', v: '2 m' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A ray hits a mirror at 35° to the normal. What is the angle of reflection, in degrees?',
			answer: 35,
			unit: '°',
			explain: 'The angle of reflection equals the angle of incidence: $r = i$.'
		},
		{
			kind: 'choice',
			question: 'You stand 1.5 m in front of a plane mirror. How far are you from your image?',
			choices: [
				{ text: '1.5 m' },
				{ text: '0.75 m' },
				{ text: '3 m', correct: true },
				{ text: '6 m' }
			],
			explain: 'The image is 1.5 m behind the mirror, and you are 1.5 m in front: 3 m in all.'
		},
		{
			kind: 'choice',
			question: 'Why can’t you see your face in a sheet of paper, though it reflects light?',
			choices: [
				{ text: 'Paper absorbs all light' },
				{ text: 'Its rough surface scatters the light in all directions', correct: true },
				{ text: 'Paper breaks the law of reflection' },
				{ text: 'Paper only reflects white light' }
			],
			explain:
				'Each bit still obeys $r = i$, but the bumps point every way, so no image forms: diffuse reflection.'
		}
	]
};

/** Recap: the bouncing beam (left) and you with your reflection, small (right). */
function recapScene(): Entities {
	const out: Entities = {};
	const beam = bounce(40);
	for (const [k, e] of Object.entries(beam))
		out[k] = { ...e, scale: 0.6, origin: [HX, HY], tx: -190, ty: -60 };
	const r = room(2);
	for (const k of ['you', 'copy', 'dU', 'dUL', 'dV', 'dVL', 'mirror'])
		out[`s_${k}`] = { ...r[k]!, scale: 0.6, origin: [WX, FLOOR], tx: 190, ty: -60 };
	out.s_floor = segment(450, FLOOR - 60, 750, FLOOR - 60, { tone: 'muted', width: 2 });
	out.rule = text(400, 400, 'Angle in = angle out. Image as far behind as you are in front.', {
		size: 20
	});
	return out;
}

export default lesson;
