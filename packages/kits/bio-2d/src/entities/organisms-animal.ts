import type { Tone } from '@dfs/engine';
import { z } from 'zod';
import {
	base,
	blob,
	defineBio,
	smooth,
	toneSchema,
	type Box,
	type Callout,
	type Draw,
	type Opts,
	type Style
} from '../draw';
import { poly, stick, tube } from './organisms-util';

/*
 * Friendly, recognisable animal silhouettes for classification keys, food
 * chains and webs: one filled shape in a tone plus a few strokes. About
 * 220 × 140 at s = 1 (scale with `s`; s = 0.5 suits a food web). The
 * insect, spider and fish have labelled parts for classification.
 */

export const ANIMALS = [
	'earthworm',
	'insect',
	'spider',
	'butterfly',
	'crab',
	'snail',
	'jellyfish',
	'starfish',
	'fish',
	'whale',
	'frog',
	'snake',
	'bird',
	'bat',
	'cat',
	'tiger',
	'lion',
	'rabbit',
	'cow',
	'human'
] as const;
export type AnimalKind = (typeof ANIMALS)[number];

/** Default tone per animal. */
export const ANIMAL_TONES: Record<AnimalKind, Tone> = {
	earthworm: 'accent',
	insect: 'given',
	spider: 'ink',
	butterfly: 'accent',
	crab: 'error',
	snail: 'given',
	jellyfish: 'unknown',
	starfish: 'accent',
	fish: 'blue',
	whale: 'blue',
	frog: 'result',
	snake: 'result',
	bird: 'teal',
	bat: 'unknown',
	cat: 'muted',
	tiger: 'accent',
	lion: 'given',
	rabbit: 'muted',
	cow: 'muted',
	human: 'given'
};

/** Part ids: every animal has body and (most) eye; these have more. */
export const ANIMAL_PARTS = {
	common: ['body', 'legs', 'eye'],
	insect: ['head', 'thorax', 'abdomen', 'legs', 'antennae', 'wings', 'eye'],
	spider: ['cephalothorax', 'abdomen', 'legs', 'eye'],
	fish: ['body', 'fins', 'tail', 'gills', 'scales', 'eye']
} as const;

export const animalSchema = z.object({
	type: z.literal('animal'),
	...base,
	kind: z.enum(ANIMALS).default('fish'),
	/** Which way it faces (silhouettes are drawn facing right). */
	facing: z.enum(['right', 'left']).default('right'),
	/** Fill tone (default depends on the animal). */
	tone: toneSchema.optional(),
	/** Insect only: draw the wings. */
	wings: z.boolean().default(true),
	/** Tween 0 → 1 to wiggle tentacles, tails and the worm. Tweens. */
	phase: z.number().default(0)
});
export type AnimalEntity = z.output<typeof animalSchema>;

type XY = [number, number];
const TAU = Math.PI * 2;

/** Mirror a list of flat points in x. */
const mx = (pts: number[]) => pts.map((v, i) => (i % 2 ? v : -v));

function drawAnimal(d: Draw, e: AnimalEntity, root: SVGElement) {
	const t: Tone = e.tone ?? ANIMAL_TONES[e.kind];
	const S: Style = { tone: t, fill: 0.32, sw: 2.4 };
	const P = (id: string) => d.part(id, root);
	const eyeAt = (p: SVGElement | null, x: number, y: number, r = 3.4) => {
		if (!p) return;
		d.circle(p, x, y, r + 1.8, { fillColor: 'var(--card)', stroke: 'none' });
		d.circle(p, x, y, r, { tone: 'ink', fill: 1, stroke: 'none' });
	};
	const ph = e.phase * TAU;
	switch (e.kind) {
		case 'earthworm': {
			const pts: number[] = [];
			for (let x = -110; x <= 110; x += 10) pts.push(x, 14 * Math.sin(x / 34 - ph));
			const b = P('body');
			if (b) {
				tube(b, smooth(pts), t, 20, 0.35);
				for (let i = 2; i < pts.length / 2 - 1; i++) {
					const x = pts[2 * i]!;
					const y = pts[2 * i + 1]!;
					d.line(b, x, y - 9, x, y + 9, { tone: t, sw: 1.1 });
				}
				// Clitellum (saddle).
				const ci = pts.slice(10, 16);
				tube(b, smooth(ci), t, 25, 0.6);
			}
			break;
		}
		case 'snake': {
			const pts = [-112, 34, -80, 8, -40, 34, 0, 6, 40, 30, 74, 4, 92, -2];
			const b = P('body');
			if (b) {
				tube(b, smooth(pts), t, 18, 0.35);
				d.ellipse(b, 104, -4, 20, 13, S, -8);
				d.path(b, 'M 123 -3 L 138 -3 M 138 -3 l 6 -5 M 138 -3 l 6 5', {
					tone: 'error',
					fill: 0,
					sw: 1.8
				});
				for (let k = 1; k < 6; k++) {
					const x = pts[2 * k]!;
					const y = pts[2 * k + 1]!;
					d.path(b, `M ${x - 5} ${y} L ${x} ${y - 5} L ${x + 5} ${y} L ${x} ${y + 5} Z`, {
						tone: t,
						fill: 0.7,
						stroke: 'none'
					});
				}
			}
			eyeAt(P('eye'), 110, -8, 2.8);
			break;
		}
		case 'fish': {
			const fi = P('fins');
			if (fi) {
				d.path(fi, 'M -12 -34 Q 8 -68 42 -38 Z', S);
				d.path(fi, 'M -28 28 Q -40 48 -58 40 L -46 22 Z', S);
			}
			const ta = P('tail');
			if (ta) d.path(ta, 'M -64 0 L -110 -40 Q -96 0 -110 40 Z', S);
			const b = P('body');
			if (b) {
				d.path(b, blob([-70, 0, -30, -34, 30, -40, 80, -16, 98, 0, 80, 15, 30, 36, -30, 30]), S);
				d.path(b, 'M 98 1 l -9 4', { tone: 'ink', fill: 0, sw: 1.8 });
			}
			const sc = P('scales');
			if (sc)
				for (const [x, y] of [
					[-30, -10],
					[-12, -16],
					[6, -10],
					[-30, 10],
					[-12, 4],
					[6, 10],
					[-48, 0],
					[24, -4]
				])
					d.path(sc, `M ${x} ${y! - 7} Q ${x! + 8} ${y} ${x} ${y! + 7}`, {
						tone: t,
						fill: 0,
						sw: 1.3
					});
			if (fi) d.path(fi, 'M 34 10 Q 22 32 2 28 Q 16 16 34 10 Z', S);
			const gi = P('gills');
			if (gi) d.path(gi, 'M 52 -26 Q 40 0 52 26', { tone: t, fill: 0, sw: 2.4 });
			eyeAt(P('eye'), 72, -8, 4.5);
			break;
		}
		case 'whale': {
			const b = P('body');
			if (b) {
				d.path(b, 'M -88 0 L -122 -26 Q -110 0 -122 26 Z', S);
				d.path(b, blob([-92, 0, -40, -30, 40, -36, 96, -12, 102, 10, 60, 30, -40, 22], 0.9), S);
				d.path(b, 'M 102 10 Q 74 20 48 16', { tone: 'ink', fill: 0, sw: 1.8 });
				d.path(b, 'M 50 -38 q -8 -16 -16 -20 M 54 -38 q 0 -18 4 -24 M 58 -38 q 8 -14 16 -18', {
					tone: 'blue',
					fill: 0,
					sw: 1.8
				});
			}
			const l = P('legs');
			if (l) d.path(l, 'M 32 18 Q 22 42 0 44 Q 16 30 22 16 Z', S);
			eyeAt(P('eye'), 70, 2);
			break;
		}
		case 'frog': {
			const l = P('legs');
			if (l) {
				for (const sx of [-1, 1]) {
					d.ellipse(l, sx * 58, 38, 28, 19, S, sx * 30);
					d.path(l, poly([sx * 66, 54, sx * 96, 66, sx * 88, 70, sx * 80, 72, sx * 60, 58]), S);
					d.path(l, poly([sx * 24, 44, sx * 30, 68, sx * 20, 72, sx * 36, 72, sx * 30, 68]), {
						tone: t,
						fill: 0,
						sw: 3
					});
				}
			}
			const b = P('body');
			if (b) {
				d.ellipse(b, 0, 24, 52, 40, S);
				d.ellipse(b, 0, -14, 48, 28, S);
				d.path(b, 'M -30 -4 Q 0 10 30 -4', { tone: 'ink', fill: 0, sw: 2 });
				for (const sx of [-1, 1]) d.circle(b, sx * 28, -40, 15, S);
			}
			const ey = P('eye');
			if (ey) for (const sx of [-1, 1]) eyeAt(ey, sx * 28, -41, 5);
			break;
		}
		case 'bird': {
			const l = P('legs');
			if (l)
				for (const x of [-8, 10]) {
					d.line(l, x, 40, x - 4, 70, { tone: 'given', sw: 2.4 });
					d.path(l, `M ${x - 16} 72 L ${x - 4} 70 L ${x + 8} 74 M ${x - 4} 70 L ${x - 6} 76`, {
						tone: 'given',
						fill: 0,
						sw: 2
					});
				}
			const b = P('body');
			if (b) {
				d.path(b, poly([-52, 2, -102, -14, -98, 12, -56, 22], true), S);
				d.ellipse(b, -4, 10, 56, 34, S, -10);
				d.circle(b, 52, -28, 22, S);
				d.path(b, poly([72, -36, 100, -26, 72, -18], true), { tone: 'given', fill: 0.6, sw: 2 });
				d.path(b, 'M -36 -4 Q 6 -22 34 2 Q 2 26 -44 16 Z', { tone: t, fill: 0.55, sw: 2 });
			}
			eyeAt(P('eye'), 58, -32);
			break;
		}
		case 'bat': {
			const b = P('body');
			if (b) {
				for (const sx of [-1, 1]) d.path(b, poly(sx < 0 ? mx(BAT_WING) : BAT_WING, true), S);
				d.ellipse(b, 0, 2, 13, 26, { ...S, fill: 0.6 });
				d.circle(b, 0, -30, 13, { ...S, fill: 0.6 });
				d.path(b, 'M -10 -38 L -12 -56 L -2 -42 M 10 -38 L 12 -56 L 2 -42', {
					tone: t,
					fill: 0.6,
					sw: 2
				});
			}
			const ey = P('eye');
			if (ey) for (const sx of [-1, 1]) eyeAt(ey, sx * 5, -32, 2.2);
			break;
		}
		case 'cat':
		case 'tiger':
		case 'lion': {
			const l = P('legs');
			if (l) {
				for (const [x0, x1] of [
					[-52, -54],
					[-34, -30],
					[24, 22],
					[42, 46]
				])
					stick(l, x0!, 14, x1!, 62, t, 10, 0.32);
				tube(l, 'M -66 -6 Q -102 -14 -98 -50', t, 7, 0.32);
				if (e.kind === 'lion') d.circle(l, -98, -54, 8, { tone: 'given', fill: 0.7, sw: 2 });
			}
			const b = P('body');
			if (b) {
				if (e.kind === 'lion') d.path(b, MANE, { tone: 'given', fill: 0.55, sw: 2 });
				d.ellipse(b, -10, 0, 62, 28, S);
				d.path(b, poly([46, -36, 50, -60, 62, -44], true), S);
				d.path(b, poly([64, -44, 76, -60, 78, -36], true), S);
				d.circle(b, 62, -24, 22, S);
				d.circle(b, 83, -18, 3, { tone: 'ink', fill: 1, stroke: 'none' });
				d.path(b, 'M 80 -12 l 18 -4 M 80 -10 l 18 4', { tone: 'ink', fill: 0, sw: 1 });
				if (e.kind === 'tiger')
					for (const x of [-50, -32, -14, 4, 22])
						d.path(b, `M ${x} -26 q 6 12 0 22 M ${x + 4} 26 q 6 -10 0 -18`, {
							tone: 'ink',
							fill: 0,
							sw: 3
						});
			}
			eyeAt(P('eye'), 68, -28, 3);
			break;
		}
		case 'rabbit': {
			const b = P('body');
			if (b) {
				d.ellipse(b, 34, -64, 8, 26, S, -12);
				d.ellipse(b, 50, -62, 8, 26, S, 10);
				d.path(b, blob([-58, 40, -64, 4, -38, -20, 8, -20, 36, 4, 40, 40]), S);
				d.circle(b, 46, -24, 21, S);
				d.circle(b, -64, 18, 11, { fillColor: 'var(--card)', stroke: t, sw: 2 });
				d.circle(b, 66, -20, 2.6, { tone: 'error', fill: 1, stroke: 'none' });
			}
			const l = P('legs');
			if (l) {
				d.ellipse(l, -20, 44, 32, 7, S);
				stick(l, 26, 30, 30, 46, t, 8, 0.32);
			}
			eyeAt(P('eye'), 52, -28);
			break;
		}
		case 'cow': {
			const l = P('legs');
			if (l)
				for (const x of [-58, -40, 34, 50]) {
					stick(l, x, 20, x, 66, t, 11, 0.32);
					d.rect(l, x - 6, 62, 12, 6, 2, { tone: 'ink', fill: 0.9, stroke: 'none' });
				}
			const b = P('body');
			if (b) {
				d.path(b, 'M -70 -24 Q -86 4 -80 34', { tone: t, fill: 0, sw: 2.4 });
				d.circle(b, -80, 36, 5, { tone: 'ink', fill: 0.8, stroke: 'none' });
				d.ellipse(b, -2, 32, 14, 9, { tone: 'error', fill: 0.4, sw: 2 });
				d.rect(b, -72, -34, 136, 64, 22, S);
				d.path(b, blob([-40, -26, -16, -30, -10, -10, -32, -4], 0.9), {
					tone: 'ink',
					fill: 0.75,
					stroke: 'none'
				});
				d.path(b, blob([14, 0, 36, -6, 44, 14, 20, 20], 0.9), {
					tone: 'ink',
					fill: 0.75,
					stroke: 'none'
				});
				d.path(b, 'M 58 -40 L 96 -30 Q 110 -10 102 12 L 82 14 Q 64 -10 58 -40 Z', S);
				d.path(b, 'M 64 -40 q -4 -12 -14 -14 M 76 -38 q 4 -12 14 -12', {
					tone: 'ink',
					fill: 0,
					sw: 2.4
				});
				d.circle(b, 98, 4, 2.2, { tone: 'ink', fill: 1, stroke: 'none' });
			}
			eyeAt(P('eye'), 82, -22, 3);
			break;
		}
		case 'human': {
			const l = P('legs');
			if (l) {
				for (const sx of [-1, 1]) {
					stick(l, sx * 25, -26, sx * 40, 18, t, 10, 0.32);
					stick(l, sx * 10, 20, sx * 15, 68, t, 13, 0.32);
				}
			}
			const b = P('body');
			if (b) {
				d.rect(b, -21, -34, 42, 56, 12, S);
				d.circle(b, 0, -52, 17, S);
			}
			const ey = P('eye');
			if (ey)
				for (const sx of [-1, 1])
					d.circle(ey, sx * 6, -54, 2.2, { tone: 'ink', fill: 1, stroke: 'none' });
			break;
		}
		case 'jellyfish': {
			const l = P('legs');
			if (l) {
				for (let i = 0; i < 7; i++) {
					const x0 = -45 + i * 15;
					const w: number[] = [];
					for (let k = 0; k <= 8; k++) w.push(x0 + 6 * Math.sin(k * 0.9 - ph + i), 2 + k * 9);
					d.path(l, smooth(w), { tone: t, fill: 0, sw: 1.8 });
				}
				for (const x of [-10, 10]) {
					const w: number[] = [];
					for (let k = 0; k <= 6; k++) w.push(x + 8 * Math.sin(k * 1.2 - ph + x), 2 + k * 10);
					tube(l, smooth(w), t, 6, 0.45);
				}
			}
			const b = P('body');
			if (b)
				d.path(
					b,
					'M -60 0 Q -62 -62 0 -64 Q 62 -62 60 0 Q 45 9 30 0 Q 15 9 0 0 Q -15 9 -30 0 Q -45 9 -60 0 Z',
					S
				);
			break;
		}
		case 'starfish': {
			const b = P('body');
			if (b) {
				const pts: number[] = [];
				for (let i = 0; i < 10; i++) {
					const a = -Math.PI / 2 + (i * Math.PI) / 5;
					const r = i % 2 ? 26 : 70;
					pts.push(r * Math.cos(a), 4 + r * Math.sin(a));
				}
				d.path(b, blob(pts, 0.55), S);
				for (let i = 0; i < 5; i++) {
					const a = -Math.PI / 2 + (i * TAU) / 5;
					for (const r of [20, 34, 48])
						d.circle(b, r * Math.cos(a), 4 + r * Math.sin(a), 2.6, {
							tone: t,
							fill: 0.8,
							stroke: 'none'
						});
				}
			}
			break;
		}
		case 'snail': {
			const b = P('body');
			if (b) {
				d.path(b, 'M 74 -10 L 84 -40 M 66 -8 L 70 -36', { tone: 'muted', fill: 0, sw: 2.4 });
				d.path(b, 'M -72 34 Q -74 22 -50 22 L 48 22 Q 66 12 72 -10 Q 86 -14 88 2 Q 86 32 58 34 Z', {
					tone: 'muted',
					fill: 0.3,
					sw: 2.4
				});
				d.circle(b, -6, -14, 42, S);
				const sp: number[] = [];
				for (let k = 0; k <= 60; k++) {
					const a = (k / 60) * 2.6 * TAU;
					const r = 38 * (1 - k / 66);
					sp.push(-6 + r * Math.cos(a), -14 + r * Math.sin(a));
				}
				d.path(b, smooth(sp), { tone: t, fill: 0, sw: 2 });
			}
			const ey = P('eye');
			if (ey) {
				d.circle(ey, 84, -42, 3.2, { tone: 'ink', fill: 1, stroke: 'none' });
				d.circle(ey, 70, -38, 3.2, { tone: 'ink', fill: 1, stroke: 'none' });
			}
			break;
		}
		case 'butterfly': {
			const b = P('body');
			if (b) {
				for (const sx of [-1, 1]) {
					const f = (pts: number[]) => (sx < 0 ? pts : mx(pts));
					d.path(b, blob(f([-6, -8, -60, -66, -96, -40, -86, -6, -40, 2])), S);
					d.path(b, blob(f([-6, 8, -56, 14, -70, 48, -30, 60])), { ...S, fill: 0.45 });
					d.circle(b, sx * -62, -36, 8, { tone: 'ink', fill: 0.5, stroke: 'none' });
					d.circle(b, sx * -44, 36, 6, { fillColor: 'var(--card)', stroke: t, sw: 2 });
					d.path(b, `M ${sx * -2} -36 Q ${sx * -12} -62 ${sx * -22} -70`, {
						tone: 'ink',
						fill: 0,
						sw: 1.8
					});
					d.circle(b, sx * -22, -70, 3, { tone: 'ink', fill: 1, stroke: 'none' });
				}
				d.ellipse(b, 0, 2, 6, 40, { tone: 'ink', fill: 0.75, sw: 1.6 });
			}
			break;
		}
		case 'crab': {
			const l = P('legs');
			if (l)
				for (const sx of [-1, 1]) {
					for (let i = 0; i < 4; i++) {
						const by = -4 + i * 10;
						d.path(l, poly([sx * 40, by, sx * 72, by - 14 + i * 6, sx * 92, by + 6 + i * 8]), {
							tone: t,
							fill: 0,
							sw: 4
						});
					}
					d.path(l, poly([sx * 38, -20, sx * 62, -44]), { tone: t, fill: 0, sw: 5 });
					d.path(
						l,
						`M ${sx * 60} -46 Q ${sx * 66} -76 ${sx * 86} -66 Q ${sx * 78} -56 ${sx * 66} -54 Q ${sx * 82} -50 ${sx * 84} -42 Q ${sx * 70} -34 ${sx * 60} -46 Z`,
						S
					);
				}
			const b = P('body');
			if (b) {
				d.ellipse(b, 0, 2, 52, 32, S);
				d.path(b, 'M -12 -28 L -16 -42 M 12 -28 L 16 -42', { tone: t, fill: 0, sw: 2.4 });
			}
			const ey = P('eye');
			if (ey)
				for (const sx of [-1, 1])
					d.circle(ey, sx * 16, -44, 4, { tone: 'ink', fill: 1, stroke: 'none' });
			break;
		}
		case 'insect': {
			const l = P('legs');
			if (l)
				for (const sy of [-1, 1])
					for (const pts of [
						[38, -10, 58, -34, 72, -50],
						[30, -12, 30, -42, 20, -60],
						[22, -10, 0, -36, -16, -58]
					])
						d.path(l, poly(pts.map((v, i) => (i % 2 ? v * sy : v))), {
							tone: 'ink',
							fill: 0,
							sw: 2.6
						});
			const an = P('antennae');
			if (an)
				for (const sy of [-1, 1])
					d.path(an, `M 72 ${sy * 6} Q 84 ${sy * 12} 96 ${sy * 30}`, {
						tone: 'ink',
						fill: 0,
						sw: 2
					});
			const ab = P('abdomen');
			if (ab) {
				d.ellipse(ab, -32, 0, 42, 22, S);
				for (const x of [-52, -38, -24])
					d.path(ab, `M ${x} -19 Q ${x - 4} 0 ${x} 19`, { tone: t, fill: 0, sw: 1.4 });
			}
			const th = P('thorax');
			if (th) d.ellipse(th, 30, 0, 20, 14, S);
			const he = P('head');
			if (he) d.circle(he, 62, 0, 14, S);
			const ey = P('eye');
			if (ey)
				for (const sy of [-1, 1])
					d.ellipse(ey, 66, sy * 9, 5, 4, { tone: 'ink', fill: 0.9, stroke: 'none' });
			const wi = e.wings ? P('wings') : null;
			if (wi)
				for (const sy of [-1, 1])
					d.ellipse(wi, -6, sy * 26, 44, 14, { tone: 'blue', fill: 0.12, sw: 1.6 }, sy * 22);
			break;
		}
		case 'spider': {
			const l = P('legs');
			if (l)
				for (const sy of [-1, 1])
					for (const [bx, kx, fx] of [
						[44, 28, 56],
						[36, 8, 20],
						[26, -12, -20],
						[18, -34, -56]
					])
						d.path(l, poly([bx!, sy * 12, bx! + kx!, sy * 50, bx! + fx!, sy * 72]), {
							tone: t,
							fill: 0,
							sw: 3.4
						});
			const ab = P('abdomen');
			if (ab) {
				d.ellipse(ab, -34, 0, 38, 30, S);
			}
			const ce = P('cephalothorax');
			if (ce) {
				d.ellipse(ce, 26, 0, 26, 21, S);
				for (const sy of [-1, 1])
					d.path(ce, `M 50 ${sy * 6} L 62 ${sy * 13}`, { tone: t, fill: 0, sw: 3 });
			}
			const ey = P('eye');
			if (ey)
				for (const [x, y] of [
					[44, -4],
					[44, 4],
					[40, -9],
					[40, 9]
				])
					d.circle(ey, x!, y!, 2.2, { fillColor: 'var(--card)', stroke: 'none' });
			break;
		}
	}
}

const BAT_WING = [
	10, -12, 40, -40, 104, -30, 94, -8, 104, 12, 82, 2, 72, 22, 56, 6, 42, 26, 26, 10, 10, 14
];
const MANE = blob(
	Array.from({ length: 16 }, (_, i) => {
		const a = (i / 16) * TAU;
		const r = i % 2 ? 30 : 38;
		return [62 + r * Math.cos(a), -24 + r * Math.sin(a)];
	}).flat(),
	0.8
);

const EXTENT: Partial<Record<AnimalKind, Box>> = {
	earthworm: { x0: -124, y0: -30, x1: 124, y1: 30 },
	snake: { x0: -124, y0: -20, x1: 146, y1: 50 },
	fish: { x0: -112, y0: -60, x1: 100, y1: 44 },
	whale: { x0: -124, y0: -64, x1: 104, y1: 46 },
	frog: { x0: -100, y0: -58, x1: 100, y1: 74 },
	bird: { x0: -104, y0: -52, x1: 102, y1: 78 },
	bat: { x0: -106, y0: -58, x1: 106, y1: 30 },
	cat: { x0: -104, y0: -62, x1: 100, y1: 68 },
	tiger: { x0: -104, y0: -62, x1: 100, y1: 68 },
	lion: { x0: -108, y0: -64, x1: 102, y1: 68 },
	rabbit: { x0: -78, y0: -92, x1: 70, y1: 54 },
	cow: { x0: -88, y0: -56, x1: 112, y1: 70 },
	human: { x0: -48, y0: -72, x1: 48, y1: 76 },
	jellyfish: { x0: -64, y0: -66, x1: 64, y1: 76 },
	starfish: { x0: -70, y0: -68, x1: 70, y1: 64 },
	snail: { x0: -76, y0: -58, x1: 90, y1: 36 },
	butterfly: { x0: -98, y0: -74, x1: 98, y1: 62 },
	crab: { x0: -98, y0: -76, x1: 98, y1: 50 },
	insect: { x0: -76, y0: -62, x1: 98, y1: 62 },
	spider: { x0: -74, y0: -76, x1: 102, y1: 76 }
};

function callouts(e: AnimalEntity): Callout[] {
	const C = (id: string, text: string, to: XY, at: XY): Callout => ({ id, text, to, at });
	let list: Callout[] = [];
	if (e.kind === 'insect')
		list = [
			C('wings', 'wings', [-20, -34], [-40, -100]),
			C('antennae', 'antennae', [90, -24], [110, -100]),
			C('head', 'head', [70, 8], [150, 20]),
			C('thorax', 'thorax', [34, 10], [150, 60]),
			C('abdomen', 'abdomen', [-50, 12], [-100, 100]),
			C('legs', 'legs (3 pairs)', [20, 60], [24, 100])
		].filter((c) => e.wings || c.id !== 'wings');
	else if (e.kind === 'spider')
		list = [
			C('legs', 'legs (4 pairs)', [-16, -50], [-60, -104]),
			C('eye', 'eyes', [44, -4], [150, -40]),
			C('cephalothorax', 'cephalothorax', [36, 12], [150, 30]),
			C('abdomen', 'abdomen', [-40, 20], [-90, 104])
		];
	else if (e.kind === 'fish')
		list = [
			C('tail', 'tail fin', [-100, -22], [-140, -80]),
			C('fins', 'fin', [14, -54], [10, -100]),
			C('gills', 'gill cover', [48, -14], [140, -70]),
			C('eye', 'eye', [74, -8], [140, -20]),
			C('scales', 'scales', [-12, 4], [-60, 90]),
			C('fins', 'fin', [16, 26], [60, 90])
		];
	return e.facing === 'left'
		? list.map((c) => ({ ...c, to: [-c.to[0], c.to[1]], at: [-c.at[0], c.at[1]] }))
		: list;
}

const extent = (e: AnimalEntity): Box => {
	const b = EXTENT[e.kind] ?? { x0: -110, y0: -70, x1: 110, y1: 70 };
	return e.facing === 'left' ? { x0: -b.x1, y0: b.y0, x1: -b.x0, y1: b.y1 } : b;
};

export const animalDef = defineBio(animalSchema, {
	extent,
	draw: (d, e) => {
		const root = e.facing === 'left' ? d.group(d.body, { transform: 'scale(-1 1)' }) : d.body;
		drawAnimal(d, e, root);
	},
	callouts,
	captionY: (e) => extent(e).y1 + 22
});

/** An animal silhouette centred on (x, y), facing right unless `facing: 'left'`. */
export const animal = (
	x: number,
	y: number,
	kind: AnimalKind = 'fish',
	o: Opts<typeof animalSchema> = {}
): AnimalEntity => animalDef.make({ x, y, kind, ...o });
