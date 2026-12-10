import { z } from 'zod';
import {
	base,
	blob,
	clamp,
	defineBio,
	type Box,
	type Callout,
	type Draw,
	type Opts
} from '../draw';
import { rot, stick } from './organisms-util';

/*
 * Joints and the muscles that move them.
 *
 * view 'arm': the upper arm and forearm side on (front to the right) with
 *   the biceps and triceps as an antagonistic pair. `angle` bends the elbow
 *   (0 straight, 150 fully bent); the muscle that shortens gets fatter.
 * view 'joint': a section through a synovial joint (bones, cartilage,
 *   synovial fluid and membrane, ligaments). kind 'hinge' is the elbow
 *   (humerus and ulna), 'ballSocket' the hip (pelvis and femur). `angle`
 *   swings the moving bone.
 */

export const JOINT_PARTS = {
	arm: ['scapula', 'humerus', 'forearm', 'biceps', 'triceps', 'tendons', 'elbow', 'arrows'],
	joint: ['bones', 'cartilage', 'fluid', 'capsule', 'ligaments', 'arrows']
} as const;

export const skeletonJointSchema = z.object({
	type: z.literal('skeletonJoint'),
	...base,
	kind: z.enum(['hinge', 'ballSocket']).default('hinge'),
	view: z.enum(['arm', 'joint']).default('arm'),
	/**
	 * Degrees. Arm: elbow bend, 0 (straight) to 150, default 90. Hinge
	 * joint: 0 to 90, default 0. Ball and socket: −45 to 45 (swings either
	 * way), default 0. Tweens.
	 */
	angle: z.number().optional(),
	/** Curved arrows showing the movement. */
	arrows: z.boolean().default(false)
});
export type SkeletonJointEntity = z.output<typeof skeletonJointSchema>;

type XY = [number, number];
const add = (a: XY, b: XY, k = 1): XY => [a[0] + b[0] * k, a[1] + b[1] * k];

// ── arm geometry ──────────────────────────────────────────────────────

const ELBOW: XY = [0, 25];
const L0 = 165;

function armGeo(angle = 90) {
	const t = (clamp(angle, 0, 150) * Math.PI) / 180;
	const u: XY = [Math.sin(t), Math.cos(t)];
	const n: XY = [Math.cos(t), -Math.sin(t)];
	const at = (a: number, b: number) => add(add(ELBOW, u, a), n, b);
	const muscle = (a: XY, b: XY) => {
		const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
		return { a, b, L, w: clamp(30 * (L0 / L) ** 2, 10, 46) };
	};
	return {
		t,
		u,
		n,
		at,
		hand: at(180, 0),
		biceps: muscle([14, -132], at(36, 10)),
		triceps: muscle([-14, -132], at(-10, -9))
	};
}

/** Lens-shaped muscle between a and b; bulges mostly to `side` (+1: towards +x). */
function lens(m: { a: XY; b: XY; w: number }, side: number) {
	const dx = m.b[0] - m.a[0];
	const dy = m.b[1] - m.a[1];
	const L = Math.hypot(dx, dy) || 1;
	const dir: XY = [dx / L, dy / L];
	let perp: XY = [-dir[1], dir[0]];
	if (perp[0] * side < 0) perp = [-perp[0], -perp[1]];
	const a = add(m.a, dir, 14);
	const b = add(m.b, dir, -14);
	const mid: XY = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
	const c1 = add(mid, perp, m.w * 1.3);
	const c2 = add(mid, perp, -m.w * 0.4);
	return {
		d: `M ${a[0]} ${a[1]} Q ${c1[0]} ${c1[1]} ${b[0]} ${b[1]} Q ${c2[0]} ${c2[1]} ${a[0]} ${a[1]} Z`,
		a,
		b,
		apex: add(mid, perp, m.w * 0.62)
	};
}

function drawArm(d: Draw, e: SkeletonJointEntity) {
	const g = armGeo(e.angle);
	const sc = d.part('scapula');
	if (sc)
		d.path(sc, blob([-78, -196, 0, -184, 22, -160, 8, -126, -32, -116, -84, -128]), {
			tone: 'muted',
			fill: 0.14,
			sw: 2
		});
	const hu = d.part('humerus');
	if (hu) {
		d.circle(hu, 0, -150, 16, { tone: 'muted', fill: 0.15, sw: 2 });
		d.circle(hu, 0, 16, 12, { tone: 'muted', fill: 0.15, sw: 2 });
		stick(hu, 0, -138, 0, 12, 'muted', 18, 0.15);
	}
	const fa = d.part('forearm');
	if (fa) {
		const ol = g.at(-10, -8);
		d.circle(fa, ol[0], ol[1], 9, { tone: 'muted', fill: 0.15, sw: 2 });
		for (const side of [6, -6]) {
			const p0 = g.at(8, side);
			const p1 = g.at(160, side);
			stick(fa, p0[0], p0[1], p1[0], p1[1], 'muted', 9, 0.15);
		}
		const deg = (Math.atan2(g.u[1], g.u[0]) * 180) / Math.PI;
		d.ellipse(fa, g.hand[0], g.hand[1], 22, 14, { tone: 'given', fill: 0.3, sw: 2 }, deg);
	}
	const el = d.part('elbow');
	if (el)
		d.circle(el, ELBOW[0], ELBOW[1] - 4, 19, { tone: 'unknown', fill: 0, sw: 1.8, dash: '4 3' });
	const bi = lens(g.biceps, 1);
	const tr = lens(g.triceps, -1);
	const alpha = (w: number) => clamp(0.18 + (w - 10) / 70, 0.18, 0.6);
	const bp = d.part('biceps');
	if (bp) d.path(bp, bi.d, { tone: 'error', fill: alpha(g.biceps.w), sw: 2.2 });
	const tp = d.part('triceps');
	if (tp) d.path(tp, tr.d, { tone: 'error', fill: alpha(g.triceps.w), sw: 2.2 });
	const te = d.part('tendons');
	if (te)
		for (const [p, q] of [
			[g.biceps.a, bi.a],
			[bi.b, g.biceps.b],
			[g.triceps.a, tr.a],
			[tr.b, g.triceps.b]
		] as [XY, XY][])
			d.line(te, p[0], p[1], q[0], q[1], { tone: 'ink', sw: 3 });
	const ar = e.arrows ? d.part('arrows') : null;
	if (ar) {
		const a0 = Math.PI / 2 - g.t - 0.14;
		const pts: number[] = [];
		for (let i = 0; i <= 12; i++) {
			const a = a0 - (0.55 * i) / 12;
			pts.push(ELBOW[0] + 132 * Math.cos(a), ELBOW[1] + 132 * Math.sin(a));
		}
		d.arrow(ar, pts, 'accent', { sw: 2.5 });
	}
}

// ── joint section geometry ────────────────────────────────────────────

/** An annulus between radii r1 < r2 from angle a0 to a1 (degrees, clockwise on screen). */
function annulus(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number) {
	const p = (r: number, a: number) => {
		const t = (a * Math.PI) / 180;
		return `${cx + r * Math.cos(t)} ${cy + r * Math.sin(t)}`;
	};
	const large = a1 - a0 > 180 ? 1 : 0;
	return `M ${p(r2, a0)} A ${r2} ${r2} 0 ${large} 1 ${p(r2, a1)} L ${p(r1, a1)} A ${r1} ${r1} 0 ${large} 0 ${p(r1, a0)} Z`;
}

const HINGE_P: XY = [0, -40];
const BALL_P: XY = [0, -30];

function jointAngle(e: SkeletonJointEntity) {
	const a = e.angle ?? 0;
	return e.kind === 'hinge' ? -clamp(a, 0, 90) : clamp(a, -45, 45);
}

/** Points on the moving bone, in its own frame (before rotation). */
const MOVING_OUTLINE: Record<SkeletonJointEntity['kind'], XY[]> = {
	hinge: [
		[-45, -14],
		[45, -14],
		[34, 20],
		[22, 45],
		[22, 165],
		[-22, 165],
		[-22, 45],
		[-34, 20]
	],
	ballSocket: [
		[-30, -60],
		[30, -60],
		[74, 6],
		[72, 30],
		[66, 172],
		[30, 172]
	]
};

function jointGeo(e: SkeletonJointEntity) {
	const P = e.kind === 'hinge' ? HINGE_P : BALL_P;
	const a = jointAngle(e);
	const R = (x: number, y: number): XY => rot(x, y, P[0], P[1], a);
	return { P, a, R };
}

function drawJoint(d: Draw, e: SkeletonJointEntity) {
	const { P, a, R } = jointGeo(e);
	const hinge = e.kind === 'hinge';
	const mv = (parent: SVGElement) => d.group(parent, { transform: `rotate(${a} ${P[0]} ${P[1]})` });
	// Capsule (synovial membrane) ends and the fluid it encloses.
	const half = a / 2;
	const Rh = (x: number, y: number) => rot(x, y, P[0], P[1], half);
	const cap = hinge
		? {
				l0: [-20, -105] as XY,
				lc: Rh(-70, -40),
				l1: R(-24, 10),
				r0: [20, -105] as XY,
				rc: Rh(70, -40),
				r1: R(24, 10)
			}
		: {
				l0: [-96, -62] as XY,
				lc: Rh(-80, 20),
				l1: R(8, 22),
				r0: [96, -62] as XY,
				rc: Rh(100, -10),
				r1: R(60, -5)
			};
	const fl = d.part('fluid');
	if (fl) {
		d.path(
			fl,
			`M ${cap.l0.join(' ')} Q ${cap.lc.join(' ')} ${cap.l1.join(' ')} L ${cap.r1.join(' ')} Q ${cap.rc.join(' ')} ${cap.r0.join(' ')} Z`,
			{ tone: 'blue', fill: 0.16, stroke: 'none' }
		);
	}
	const lig = d.part('ligaments');
	if (lig) {
		const ends: [XY, XY, XY][] = hinge
			? [
					[[-24, -128], Rh(-92, -40), R(-30, 80)],
					[[24, -128], Rh(92, -40), R(30, 80)]
				]
			: [
					[[-125, -82], Rh(-108, 40), R(26, 90)],
					[[125, -82], Rh(130, 0), R(70, 60)]
				];
		for (const [p0, c, p1] of ends)
			d.path(lig, `M ${p0.join(' ')} Q ${c.join(' ')} ${p1.join(' ')}`, {
				tone: 'given',
				fill: 0,
				sw: 7
			});
	}
	const bo = d.part('bones');
	if (bo) {
		if (hinge) {
			const top = 'M -20 -165 L -20 -62 A 30 30 0 1 0 20 -62 L 20 -165';
			d.path(bo, `${top} Z`, { fillColor: 'var(--card)', stroke: 'none' });
			d.path(bo, `${top} Z`, { tone: 'muted', fill: 0.15, stroke: 'none' });
			d.path(bo, top, { tone: 'muted', fill: 0, sw: 2.4 });
			const m = mv(bo);
			const pts = MOVING_OUTLINE.hinge;
			const smile = 'M -45 -14 A 52 52 0 0 0 45 -14';
			const rest = pts
				.slice(2)
				.map((p) => `L ${p.join(' ')}`)
				.join(' ');
			d.path(m, `${smile} ${rest} Z`, { fillColor: 'var(--card)', stroke: 'none' });
			d.path(m, `${smile} ${rest} Z`, { tone: 'muted', fill: 0.15, stroke: 'none' });
			d.path(m, `${smile} ${rest}`, { tone: 'muted', fill: 0, sw: 2.4 });
			d.line(m, -22, 165, 22, 165, { tone: 'muted', sw: 1, dash: '3 3' });
		} else {
			const pelvis =
				'M -150 -165 L 150 -165 L 145 -95 L 95 -60 L 50.2 -43.5 A 52 52 0 1 0 -50.2 -43.5 L -95 -60 L -145 -95 Z';
			d.path(bo, pelvis, { fillColor: 'var(--card)', stroke: 'none' });
			d.path(bo, pelvis, { tone: 'muted', fill: 0.15, sw: 2.4 });
			const m = mv(bo);
			// Femur: head, neck, greater trochanter and shaft.
			const femur =
				'M -15 -4 A 30 30 0 1 1 26 -15 L 54 8 Q 74 6 72 30 L 66 172 L 30 172 L 30 74 Q 22 36 -15 -4 Z';
			d.path(m, femur, { fillColor: 'var(--card)', stroke: 'none' });
			d.path(m, femur, { tone: 'muted', fill: 0.15, sw: 2.4 });
		}
	}
	const ca = d.part('cartilage');
	if (ca) {
		if (hinge) {
			d.path(ca, annulus(P[0], P[1], 30, 37, -10, 190), { tone: 'teal', fill: 0.45, sw: 1.4 });
			d.path(mv(ca), annulus(P[0], P[1], 45, 52, 30, 150), { tone: 'teal', fill: 0.45, sw: 1.4 });
		} else {
			d.path(ca, annulus(P[0], P[1], 45, 52, 195, 345), { tone: 'teal', fill: 0.45, sw: 1.4 });
			d.path(mv(ca), annulus(P[0], P[1], 30, 37, 100, 380), { tone: 'teal', fill: 0.45, sw: 1.4 });
		}
	}
	if (fl) {
		const ring = hinge
			? annulus(P[0], P[1], 37, 45, 20, 160)
			: annulus(P[0], P[1], 37, 45, 190, 350);
		d.path(hinge ? mv(fl) : fl, ring, { tone: 'blue', fill: 0.35, stroke: 'none' });
	}
	const cp = d.part('capsule');
	if (cp)
		for (const [p0, c, p1] of [
			[cap.l0, cap.lc, cap.l1],
			[cap.r0, cap.rc, cap.r1]
		] as [XY, XY, XY][])
			d.path(cp, `M ${p0.join(' ')} Q ${c.join(' ')} ${p1.join(' ')}`, {
				tone: 'unknown',
				fill: 0,
				sw: 2.4
			});
	const ar = e.arrows ? d.part('arrows') : null;
	if (ar) {
		const r = 150;
		const span = hinge ? [100, 55] : [60, 120];
		const pts: number[] = [];
		for (let i = 0; i <= 12; i++) {
			const t = ((span[0]! + ((span[1]! - span[0]!) * i) / 12 + a) * Math.PI) / 180;
			pts.push(P[0] + r * Math.cos(t), P[1] + r * Math.sin(t));
		}
		d.arrow(ar, pts, 'accent', { sw: 2.5, both: !hinge });
	}
}

function grow(b: Box, pts: XY[], pad = 0) {
	for (const [x, y] of pts) {
		b.x0 = Math.min(b.x0, x - pad);
		b.y0 = Math.min(b.y0, y - pad);
		b.x1 = Math.max(b.x1, x + pad);
		b.y1 = Math.max(b.y1, y + pad);
	}
	return b;
}

function jointExtent(e: SkeletonJointEntity): Box {
	if (e.view === 'arm') {
		const g = armGeo(e.angle);
		const b: Box = { x0: -84, y0: -198, x1: 50, y1: 45 };
		grow(b, [g.hand], 24);
		grow(b, [g.at(160, 0), lens(g.biceps, 1).apex, lens(g.triceps, -1).apex], 12);
		return b;
	}
	const { R, P } = jointGeo(e);
	const hinge = e.kind === 'hinge';
	const b: Box = hinge
		? { x0: -78, y0: -167, x1: 78, y1: 60 }
		: { x0: -152, y0: -167, x1: 152, y1: 60 };
	grow(
		b,
		MOVING_OUTLINE[e.kind].map(([x, y]) => R(x, y)),
		3
	);
	if (e.arrows)
		grow(b, [
			[P[0], P[1] + 155],
			[P[0] + 155 * Math.cos(0.9), P[1] + 155 * Math.sin(0.9)]
		]);
	return b;
}

function jointCallouts(e: SkeletonJointEntity): Callout[] {
	const C = (id: string, text: string, to: XY, at: XY): Callout => ({ id, text, to, at });
	if (e.view === 'arm') {
		const g = armGeo(e.angle);
		const fore = g.at(110, 0);
		return [
			C('scapula', 'shoulder blade', [-50, -168], [-130, -192]),
			C('humerus', 'humerus', [-8, -144], [-130, -148]),
			C('triceps', 'triceps', lens(g.triceps, -1).apex, [-130, -100]),
			C('elbow', 'elbow (hinge joint)', [-16, 16], [-130, 52]),
			C('tendons', 'tendon', [14, -128], [130, -150]),
			C('biceps', 'biceps', lens(g.biceps, 1).apex, [130, -100]),
			C('forearm', 'radius and ulna', fore, add(fore, g.n, -58))
		];
	}
	const { R } = jointGeo(e);
	if (e.kind === 'hinge')
		return [
			C('bones', 'humerus', [-20, -140], [-120, -150]),
			C('ligaments', 'ligament', [-56, -45], [-120, -90]),
			C('capsule', 'synovial membrane', [46, -46], [120, -110]),
			C('cartilage', 'cartilage', [29, -23], [120, -60]),
			C('fluid', 'synovial fluid', [20.5, -4.5], [120, -10]),
			C('bones', 'ulna', R(-18, 120), [-120, 110])
		];
	return [
		C('bones', 'pelvis (socket)', [-110, -130], [-170, -150]),
		C('ligaments', 'ligament', [-104, -20], [-170, -40]),
		C('bones', 'femur (ball)', R(40, 140), [-120, 140]),
		C('capsule', 'synovial membrane', [100, -40], [170, -110]),
		C('cartilage', 'cartilage', [16.6, -75.6], [170, -60]),
		C('fluid', 'synovial fluid', [31.4, -56.4], [170, -10])
	];
}

export const skeletonJointDef = defineBio(skeletonJointSchema, {
	extent: jointExtent,
	draw: (d, e) => (e.view === 'arm' ? drawArm(d, e) : drawJoint(d, e)),
	callouts: jointCallouts
});

/**
 * A joint: view 'arm' (biceps and triceps bending the elbow, about 300 × 400)
 * or view 'joint' (section of a hinge or ball-and-socket synovial joint).
 */
export const skeletonJoint = (
	x: number,
	y: number,
	kind: SkeletonJointEntity['kind'] = 'hinge',
	o: Opts<typeof skeletonJointSchema> = {}
): SkeletonJointEntity => skeletonJointDef.make({ x, y, kind, ...o });
