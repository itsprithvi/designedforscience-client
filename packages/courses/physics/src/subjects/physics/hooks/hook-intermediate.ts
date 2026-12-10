import type { Entity, Tone } from '@dfs/engine';
import {
	card,
	counter,
	group,
	panel,
	plot,
	point,
	polygon,
	segment,
	sx,
	sy,
	text,
	vector,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/hooks/hook-intermediate.md
 * No physics kit yet: the gun, tree and paths are math-2d polygons, segments
 * and plots on one frame F (21 scene units per metre in both directions), so
 * the gun sits at (0 m, 0 m) = scene (50, 400) and the monkey at
 * (20 m, 10 m) = scene (470, 190). Persistent ids: gun, tree*, monkey, aim,
 * dart, mPath, star, dropV, dropL, q.
 */

type Entities = Record<string, Entity>;

// ---- Physics (all numbers on screen come from here) ----
const DX = 20; // m across to the branch
const DY = 10; // m up to the branch
const G = 9.8;
const COS = DX / Math.hypot(DX, DY); // 0.8944
const SIN = DY / Math.hypot(DX, DY); // 0.4472
const T_GROUND = Math.sqrt((2 * DY) / G); // 1.43 s for the monkey to reach the ground
const V_MIN = DX / (COS * T_GROUND); // 15.65 m/s: slower and both land first
const V0 = 25;

/** Time for a dart at speed v to reach the branch line (x = 20 m). */
const tMeet = (v: number) => DX / (v * COS);
/** How far everything falls in t seconds. */
const fall = (t: number) => 0.5 * G * t * t;
const f1 = (n: number) => n.toFixed(1);
const f2 = (n: number) => n.toFixed(2);

const T0 = tMeet(V0); // 0.89 s
const D0 = fall(T0); // 3.9 m
const SOLVED = { speed: `${V0} m/s`, time: `${f2(T0)} s`, drop: `${f1(D0)} m` };

// ---- Layout ----
const F: Frame = { x: 50, y: 190, w: 420, h: 210, xmin: 0, xmax: DX, ymin: 0, ymax: DY };
const GX = sx(F, 0);
const GY = sy(F, 0); // ground line, y 400
const MX = sx(F, DX);
const MY = sy(F, DY);

/** The dart gun: a barrel pointing straight at the monkey. */
function gun(): Entity {
	const d = [COS, -SIN];
	const n = [SIN, COS];
	const p = (s: number, k: number) => [GX + s * d[0]! + k * n[0]!, GY + s * d[1]! + k * n[1]!];
	return polygon([...p(0, -5), ...p(44, -5), ...p(44, 3), ...p(0, 3)], {
		tone: 'muted',
		fill: 0.9
	});
}

/** A rough oval blob for the leaves. */
function canopy(cx: number, cy: number, rx: number, ry: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * 2 * Math.PI;
		const k = i % 2 ? 0.88 : 1;
		pts.push(cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a));
	}
	return pts;
}

/** Five-pointed star centred on a scene point. */
function star(cx: number, cy: number): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 10; i++) {
		const a = -Math.PI / 2 + (i * Math.PI) / 5;
		const r = i % 2 ? 6 : 14;
		pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
	}
	return polygon(pts, { tone: 'result', fill: 0.9, width: 1.5 });
}

/** Ground, gun, tree, monkey and the two distance marks. */
function field(): Entities {
	return {
		ground: segment(30, GY, 770, GY, { width: 3, tone: 'muted' }),
		gun: gun(),
		trunk: polygon([550, GY, 564, GY, 564, 140, 550, 140], { tone: 'accent', fill: 0.7 }),
		leaves: polygon(canopy(557, 110, 48, 45), { tone: 'teal', fill: 0.45 }),
		branch: segment(MX - 10, 168, 557, 160, { width: 6, tone: 'accent' }),
		monkey: counter(MX, MY, { style: 'person', r: 18, tone: 'accent' }),
		// 20 m along the ground, as a dimension line with the label in a gap
		m20a: segment(GX + 185, 416, GX, 416, { width: 2, arrow: 'end', tone: 'muted' }),
		m20b: segment(GX + 235, 416, MX, 416, { width: 2, arrow: 'end', tone: 'muted' }),
		m20L: text((GX + MX) / 2, 416, `${DX} m`, { size: 16 }),
		// 10 m up beside the tree
		m10t: segment(577, MY, 593, MY, { width: 2, tone: 'muted' }),
		m10a: segment(585, 275, 585, MY, { width: 2, arrow: 'end', tone: 'muted' }),
		m10b: segment(585, 315, 585, GY, { width: 2, arrow: 'end', tone: 'muted' }),
		m10L: text(585, 295, `${DY} m`, { size: 16 })
	};
}

const status = (s: string, tone: Tone): Entities => ({
	q: text(770, 36, s, { size: 20, tone, anchor: 'end' })
});

// ---- Step 2: three aiming lines and answer cards ----
const aimAt = (h: number, o: Parameters<typeof segment>[4] = {}) =>
	segment(GX, GY, MX, sy(F, h), { dashed: true, width: 2, ...o });

const CARDS = ['Above it', 'Straight at it', 'Below it', "Can't be hit"];

function guessScene(revealed: boolean): Entities {
	const out: Entities = {
		...field(),
		aimHi: aimAt(DY + 4, { tone: 'muted', alpha: revealed ? 0.3 : 1 }),
		aim: aimAt(DY, { tone: revealed ? 'result' : 'muted', width: revealed ? 3 : 2 }),
		aimLo: aimAt(DY - 4, { tone: 'muted', alpha: revealed ? 0.3 : 1 }),
		...(revealed ? status('Aim straight at it', 'result') : status('Aim where?', 'unknown'))
	};
	CARDS.forEach((c, i) => {
		out[`ans${i}`] = card(690, 120 + i * 50, c, {
			w: 160,
			h: 40,
			size: 16,
			tone: revealed ? (i === 1 ? 'result' : 'muted') : 'unknown'
		});
	});
	return out;
}

// ---- Step 3: the dart's path at any speed ----
/** Height of the dart (m) at horizontal distance x (m), for speed v. */
const dartY = (v: number, x: number) => x * (SIN / COS) - fall(x / (v * COS));

function shot(v: number) {
	const t = tMeet(v);
	const drop = fall(t);
	const hits = drop < DY;
	// Where the dart's path ends: the meeting point, or where it lands short.
	const xEnd = hits ? DX : Math.min(DX, (v * COS * 2 * v * SIN) / G);
	const pts: number[] = [];
	for (let i = 0; i <= 60; i++) {
		const x = (xEnd * i) / 60;
		pts.push(x, Math.max(0, dartY(v, x)));
	}
	const meetY = hits ? DY - drop : 0;
	const entities: Entities = {
		...field(),
		aim: aimAt(DY, { tone: 'muted' }),
		dart: plot(F, pts, { tone: 'result', width: 3.5 }),
		mPath: segment(MX, MY + 20, MX, sy(F, meetY), { dashed: true, width: 2.5, tone: 'accent' }),
		// The monkey has fallen too: to the meeting point, or to the ground.
		monkey: counter(MX, hits ? sy(F, meetY) : GY - 20, { style: 'person', r: 18, tone: 'accent' }),
		...(hits
			? status(`they meet ${f1(DY - drop)} m up`, 'result')
			: status('both reach the ground first', 'error'))
	};
	if (hits) {
		entities.star = star(MX, sy(F, meetY));
		entities.dropV = vector(F, [DX + 1, DY], [DX + 1, meetY], { tone: 'accent', width: 3 });
		entities.dropL = text(sx(F, DX + 1) + 8, sy(F, DY - drop / 2), `${f1(drop)} m`, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		});
	}
	return {
		scene: { entities },
		metrics: hits
			? { speed: `${v} m/s`, time: `${f2(t)} s`, drop: `${f1(drop)} m` }
			: { speed: `${v} m/s`, time: '—', drop: '—' }
	};
}

// ---- Step 4: straight line minus ½gt² ----
function dropArrows(): Entities {
	const out: Entities = {};
	[0.3, 0.6].forEach((t, i) => {
		const x = V0 * COS * t;
		const yLine = V0 * SIN * t;
		const d = fall(t);
		out[`dv${i}`] = vector(F, [x, yLine], [x, yLine - d], { tone: 'accent', width: 3 });
		out[`dd${i}`] = point(F, x, yLine - d, { tone: 'result', r: 5 });
		out[`dl${i}`] = text(sx(F, x) + 8, sy(F, yLine - d / 2), `${f1(d)} m`, {
			size: 15,
			tone: 'accent',
			anchor: 'start'
		});
		out[`dt${i}`] = text(sx(F, x) - 8, sy(F, yLine) - 14, `${t} s`, {
			size: 15,
			tone: 'blue',
			anchor: 'end'
		});
	});
	return out;
}

function twoMotions(): Entities {
	const base = shot(V0).scene.entities;
	delete base.dart;
	return {
		...base,
		aim: aimAt(DY, { tone: 'blue', dashed: false, width: 2.5 }),
		...dropArrows(),
		work: panel(
			30,
			20,
			410,
			[
				'no gravity: straight line to the branch',
				'with gravity: everything falls $\\tfrac12 g t^2$',
				`after ${f2(T0)} s: $\\tfrac12 \\times 9.8 \\times ${f2(T0)}^2 = ${f1(D0)}$ m`,
				`dart: ${f1(D0)} m below the line`,
				`monkey: ${f1(D0)} m below the branch`
			],
			{ size: 15, lineH: 28, highlight: 2 }
		)
	};
}

// ---- Step 5: module cards ----
function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[]
): Entities {
	const w = 175;
	const h = 150;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 40, cx - w / 2, top + 40],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 20, num, { size: 22 })
	};
	const y0 = top + 95 - (title.length - 1) * 11;
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, y0 + i * 22, t, { size: 16 });
	});
	return out;
}

const MODULES: [string, Tone, string[]][] = [
	['07', 'blue', ['Vectors and', '2D motion']],
	['08', 'teal', ['Rotation and', 'gravitation']],
	['09', 'given', ['Properties', 'of matter']],
	['10', 'error', ['Thermodynamics']],
	['11', 'unknown', ['Oscillations', 'and waves']],
	['12', 'accent', ['Electric fields', 'and circuits']],
	['13', 'result', ['Magnetism and', 'induction']],
	['14', 'blue', ['Optics']]
];

function recapScene(): Entities {
	let out: Entities = {};
	MODULES.forEach(([num, tone, title], i) => {
		const cx = 115 + (i % 4) * 190;
		const top = i < 4 ? 30 : 200;
		out = { ...out, ...moduleCard(`m${num}`, cx, top, tone, num, title) };
	});
	out.oneLine = text(400, 395, 'sideways motion + falling motion = every throw', {
		size: 20,
		tone: 'result'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'hook-intermediate',
	title: 'The monkey and the hunter',
	summary:
		'A keeper fires a dart at a monkey that lets go of its branch at the same instant. Where should they aim?',
	level: 'intermediate',
	minutes: 3,
	version: 1,
	requires: [],
	metrics: [
		{ key: 'speed', label: 'Speed' },
		{ key: 'time', label: 'Time' },
		{ key: 'drop', label: 'Drop' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A monkey that lets go',
			body: [
				'A zoo keeper must hit an escaped monkey with a sleeping dart. The monkey hangs from a branch <b>20 m away and 10 m up</b>.',
				'The clever monkey lets go of the branch <b>at the instant it sees the flash</b>. Where should the keeper aim?'
			],
			changes: ['+ ground, gun, tree, monkey', '+ distances', '+ question'],
			metrics: { speed: `${V0} m/s`, time: '?', drop: '?' },
			scene: { entities: { ...field(), ...status('Aim where?', 'unknown') } }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Where should the keeper aim?',
			body: ['The dart falls as it flies. The monkey falls too. Make a guess.'],
			revealBody: [
				'Aim <b>straight at the monkey</b>. Dart and monkey fall the same distance in the same time, so they meet. Try any speed.'
			],
			changes: ['+ aiming lines', '+ answer cards'],
			metrics: { speed: `${V0} m/s`, time: '?', drop: '?' },
			predict: {
				question: 'Where should the keeper aim?',
				choices: [
					{
						text: 'Above the monkey, because the dart drops',
						hint: 'The dart does drop. But so does the monkey, starting at the same moment.'
					},
					{ text: 'Straight at the monkey', correct: true },
					{
						text: 'Below the monkey, because it falls',
						hint: 'The monkey falls, but the dart falls with it. Aim low and the dart passes underneath.'
					},
					{
						text: "It can't be hit",
						hint: 'Try it: both drop by exactly the same amount.'
					}
				]
			},
			scene: { entities: guessScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: guessScene(true) } } : {})
		},
		{
			short: 'Change the speed',
			chapter: 'explore',
			title: 'Any speed still hits',
			body: [
				"Drag the slider to change the dart's speed. A fast dart meets the monkey high up; a slow one meets it lower down. It <b>always hits</b>, because both fall the same distance.",
				`Only if the dart is slower than about ${f1(V_MIN)} m/s do both reach the ground first.`
			],
			changes: ['− answer cards', '+ dart path', '+ monkey path', '+ slider'],
			metrics: shot(V0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'speed', label: 'Speed (m/s)', min: 12, max: 40, step: 1, value: V0 }]
			},
			scene: shot(V0).scene,
			live: (v) => shot(Math.round(Number(v.speed)))
		},
		{
			short: 'Two motions at once',
			chapter: 'derive',
			title: 'Gravity pulls both down the same',
			body: [
				'Imagine there were no gravity: the dart would fly in a straight line to the branch. Gravity pulls the dart down from that line by <b>½gt²</b>. It pulls the monkey down from the branch by exactly the same amount.',
				"The sideways motion and the falling motion <b>don't affect each other</b>. That is the key to every throw."
			],
			callout: {
				kind: 'warn',
				text: 'It is tempting to think a fast dart "doesn\'t fall yet". Everything starts falling the moment it is let go, however fast it moves sideways.'
			},
			changes: ['− dart path', '+ straight line', '+ drop arrows', '+ panel'],
			metrics: SOLVED,
			scene: { entities: twoMotions() }
		},
		{
			short: 'Your Intermediate path',
			chapter: 'recap',
			title: "What you'll learn next",
			body: [
				"You split one motion into two and used gravity's ½gt². The Intermediate layer builds this up: vectors, orbits, fluids, heat engines, waves, fields and light.",
				"<b>Split a hard problem into simple parts that don't disturb each other.</b>"
			],
			callout: {
				kind: 'next',
				text: 'Start with vectors: adding forces and velocities tip to tail.'
			},
			changes: ['− panel', '+ module cards'],
			metrics: SOLVED,
			scene: { entities: recapScene() }
		}
	]
};

export default lesson;
