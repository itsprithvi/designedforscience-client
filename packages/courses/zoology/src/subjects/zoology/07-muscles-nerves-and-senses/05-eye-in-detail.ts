import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 07, `eye-in-detail`.
 * Facts: NCERT Class 11 ch. 21 (retina: ganglion, bipolar and photoreceptor
 * layers from inside out; rods: rhodopsin, a purplish-red protein with a
 * vitamin A derivative, twilight vision; three kinds of cone, daylight and
 * colour vision; light separates retinal from opsin, changing the membrane
 * and generating potentials, passed via bipolar to ganglion cells; blind
 * spot where the optic nerve leaves, medial to and slightly above the
 * posterior pole; fovea: thinned retina with only cones densely packed,
 * greatest acuity). Numbers (Campbell Biology; Guyton & Hall): about 120
 * million rods and about 6 million cones per eye; cone peaks roughly 420,
 * 530 and 560 nm; rods most sensitive near 500 nm. Rod and cone density
 * across the retina after Østerberg (1935), drawn simplified.
 * Vitamin A deficiency causes night blindness (WHO).
 *
 * The garden, the eye section, the retina close-up, the sensitivity and
 * density curves are all built from generic shapes here (no eye entity in
 * the bio kit).
 */

type Entities = Record<string, Entity>;

// ── Step 1: the garden ─────────────────────────────────────────────────────
function flowers(cx: number, p: string, grey: boolean): Entities {
	const out: Entities = {};
	const tones: Tone[] = ['error', 'given', 'blue', 'unknown'];
	[-105, -35, 35, 105].forEach((dx, i) => {
		const x = cx + dx;
		const y = 250 + (i % 2) * 30;
		out[`${p}st${i}`] = segment(x, y + 20, x, 360, { width: 3, tone: grey ? 'muted' : 'result' });
		for (let k = 0; k < 5; k++) {
			const a = (k / 5) * Math.PI * 2;
			out[`${p}pe${i}${k}`] = circle(x + 16 * Math.cos(a), y + 16 * Math.sin(a), 11, {
				tone: grey ? 'muted' : tones[i]!,
				filled: true
			});
		}
	});
	return out;
}

function garden(): Entities {
	return {
		d: rect(30, 80, 360, 300, { tone: 'given', fill: 0.06, width: 1.5 }),
		n: rect(410, 80, 360, 300, { tone: 'ink', fill: 0.18, width: 1.5 }),
		sun: circle(340, 125, 24, { tone: 'given', filled: true }),
		moon: circle(720, 125, 20, { tone: 'muted', filled: true }),
		...flowers(210, 'a', false),
		...flowers(590, 'b', true),
		dT: text(210, 410, 'by day', { size: 17 }),
		nT: text(590, 410, 'by full moon: shapes, but no colour', { size: 17 }),
		q: text(470, 130, '?', { size: 40, tone: 'unknown' })
	};
}

// ── The eye and the retina close-up ────────────────────────────────────────
function smallEye(): Entities {
	return {
		eb: circle(115, 225, 80, { tone: 'ink' }),
		cor: arc(50, 225, 40, 125, 235, { tone: 'blue' }),
		lens: polygon(oval(68, 225, 10, 30), { tone: 'blue', fill: 0.25, width: 2 }),
		ret: arc(115, 225, 73, -70, 70, { tone: 'given' }),
		zoom: rect(176, 200, 24, 50, { tone: 'accent', fill: 0, width: 2 }),
		eT: text(115, 335, 'the eye; the box', { size: 15, tone: 'muted' }),
		eT2: text(115, 357, 'is shown enlarged', { size: 15, tone: 'muted' })
	};
}

function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

type Light = 'none' | 'day' | 'moon';
const RODS = [410, 440, 500, 530, 590, 620, 680, 710];
const CONES = [470, 560, 650];
const CONE_TONES: Tone[] = ['blue', 'result', 'error'];

function retina(light: Light, highlight?: 'rods' | 'cones', side = true): Entities {
	const out: Entities = {
		frame: rect(380, 70, 380, 320, { tone: 'muted', fill: 0.03, width: 1.5 }),
		inT: text(385, 55, 'light from the lens ↓', { size: 15, tone: 'given', anchor: 'start' }),
		nerve: segment(390, 92, 750, 92, { width: 3, tone: 'given' }),
		pig: rect(380, 350, 380, 40, { tone: 'ink', fill: 0.45, width: 0 }),
		pigT: text(570, 372, 'pigment layer', { size: 14, tone: 'ink' })
	};
	out.nerveT = text(760, 55, 'signal → optic nerve', { size: 14, tone: 'given', anchor: 'end' });
	[430, 520, 610, 700].forEach((x, i) => {
		out[`g${i}`] = circle(x, 135, 15, { tone: 'given', filled: true });
		out[`gu${i}`] = segment(x, 120, x, 92, { width: 2, tone: 'given' });
		out[`gd${i}`] = segment(x, 150, x + 12, 190, { width: 2, tone: 'given' });
	});
	[440, 530, 620, 700].forEach((x, i) => {
		out[`b${i}`] = polygon(oval(x, 210, 9, 16, 16), { tone: 'teal', fill: 0.5, width: 1.5 });
		out[`bd${i}`] = segment(x, 226, x, 255, { width: 2, tone: 'teal' });
	});
	const dimCones = light === 'moon';
	RODS.forEach((x, i) => {
		const glow = light !== 'none' && highlight !== 'cones';
		out[`r${i}`] = rect(x - 6, 262, 12, 80, {
			tone: 'unknown',
			fill: glow ? 0.6 : 0.25,
			width: highlight === 'rods' ? 2.5 : 1.5
		});
	});
	CONES.forEach((x, i) => {
		const on = light === 'day' || highlight === 'cones';
		out[`c${i}`] = polygon([x - 11, 342, x + 11, 342, x + 11, 300, x, 272, x - 11, 300], {
			tone: dimCones ? 'muted' : CONE_TONES[i]!,
			fill: on ? 0.6 : 0.15,
			width: highlight === 'cones' ? 2.5 : 1.5
		});
	});
	if (side) {
		out.gT = text(370, 135, 'ganglion cells', { size: 14, anchor: 'end' });
		out.bT = text(370, 210, 'bipolar cells', { size: 14, anchor: 'end' });
		out.pT = text(370, 290, 'rods and cones', { size: 14, anchor: 'end' });
	}
	if (light !== 'none')
		[485, 665].forEach((x, i) => {
			out[`la${i}`] = segment(x, 75, x, 255, {
				arrow: 'end',
				width: 2,
				tone: 'given',
				dashed: true
			});
		});
	return out;
}

// ── Step 3: rods and cones compared ───────────────────────────────────────
function compare(): Entities {
	return {
		...retina('day', 'rods', false),
		p1: panel(
			30,
			70,
			300,
			[
				'about 120 million per eye',
				'one pigment: rhodopsin',
				'work in dim light',
				'no colour, less detail'
			],
			{
				title: 'Rods',
				size: 15,
				lineH: 30
			}
		),
		p2: panel(
			30,
			250,
			300,
			['about 6 million per eye', 'three kinds', 'need bright light', 'colour and fine detail'],
			{
				title: 'Cones',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 4: day and moonlight ──────────────────────────────────────────────
function moon(mode: string) {
	const isMoon = mode !== 'day';
	return {
		scene: {
			entities: {
				...retina(isMoon ? 'moon' : 'day', undefined, false),
				p: panel(
					30,
					90,
					300,
					isMoon
						? [
								'Rods: working',
								'Cones: too little light',
								'One kind of detector',
								'Brightness only: greys'
							]
						: ['Rods: overloaded', 'Cones: working', 'Three kinds compared', 'Full colour'],
					{
						title: isMoon ? 'Moonlight' : 'Daylight',
						size: 16,
						highlight: 3
					}
				)
			}
		},
		metrics: {
			rods: 'about 120 million',
			cones: 'about 6 million',
			colour: isMoon ? 'none' : 'full'
		}
	};
}

// ── Step 5: three cone curves ──────────────────────────────────────────────
const S: Frame = { x: 90, y: 90, w: 600, h: 250, xmin: 400, xmax: 700, ymin: 0, ymax: 1.05 };
const sxw = (l: number) => S.x + ((l - S.xmin) / (S.xmax - S.xmin)) * S.w;
function curve(peak: number, w: number): number[] {
	const pts: number[] = [];
	for (let l = 400; l <= 700; l += 5) pts.push(l, Math.exp(-(((l - peak) / w) ** 2)));
	return pts;
}
function cones(mode: 'normal' | 'yellow' | 'red-green'): Entities {
	const out: Entities = {
		ax: segment(S.x, S.y + S.h, S.x + S.w, S.y + S.h, { width: 2, tone: 'ink' }),
		ay: segment(S.x, S.y - 5, S.x, S.y + S.h, { width: 2, tone: 'ink' }),
		yT: text(S.x, S.y - 25, 'how strongly each cone responds (simplified)', {
			size: 15,
			anchor: 'start'
		}),
		cs: plot(S, curve(420, 40), { tone: 'blue', width: 3 }),
		cm: plot(S, curve(530, 50), { tone: 'result', width: 3, dashed: mode === 'red-green' }),
		cl: plot(S, curve(560, 55), { tone: 'error', width: 3 }),
		sT: text(sxw(420), S.y + 5, 'S ~420', { size: 15, tone: 'blue' }),
		mT: text(sxw(515), S.y - 5, 'M ~530', { size: 15, tone: 'result' }),
		lT: text(sxw(590), S.y + 5, 'L ~560', { size: 15, tone: 'error' })
	};
	[400, 450, 500, 550, 600, 650, 700].forEach(
		(l, i) => (out[`t${i}`] = text(sxw(l), S.y + S.h + 22, `${l}`, { size: 14 }))
	);
	out.xT = text(
		S.x + S.w / 2,
		S.y + S.h + 48,
		'wavelength of light (nm): violet → blue → green → yellow → red',
		{ size: 15, bold: false }
	);
	if (mode === 'yellow') {
		out.y = segment(sxw(580), S.y + S.h, sxw(580), S.y + 10, {
			width: 2,
			tone: 'given',
			dashed: true
		});
		out.yL = text(sxw(580) + 8, S.y + 70, 'yellow light, 580 nm:', {
			size: 15,
			tone: 'given',
			anchor: 'start'
		});
		out.yL2 = text(sxw(580) + 8, S.y + 94, 'L strong, M medium, S none', {
			size: 15,
			anchor: 'start',
			bold: false
		});
	}
	if (mode === 'red-green') {
		out.rg = text(400, 418, 'dashed: one of the two longer-wave cone types missing or shifted', {
			size: 15,
			tone: 'muted'
		});
	}
	return out;
}

// ── Step 6: light → signal ─────────────────────────────────────────────────
function chainBox(id: string, x: number, y: number, a: string, b: string, tone: Tone): Entities {
	return {
		[`${id}r`]: rect(x - 110, y - 36, 220, 72, { tone, fill: 0.12, width: 2 }),
		[`${id}a`]: text(x, y - 10, a, { size: 15 }),
		[`${id}b`]: text(x, y + 13, b, { size: 15, bold: false })
	};
}
function signal(): Entities {
	return {
		...chainBox('k1', 140, 110, 'Light hits rhodopsin', 'in a rod', 'given'),
		...chainBox('k2', 400, 110, 'Retinal changes shape', 'and leaves the opsin', 'unknown'),
		...chainBox('k3', 660, 110, 'Rod membrane changes', 'its voltage', 'teal'),
		...chainBox('k4', 660, 270, 'Bipolar cell', 'passes it on', 'teal'),
		...chainBox('k5', 400, 270, 'Ganglion cell fires', 'action potentials', 'given'),
		...chainBox('k6', 140, 270, 'Optic nerve', 'to the brain', 'given'),
		a1: segment(252, 110, 288, 110, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a2: segment(512, 110, 548, 110, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a3: segment(660, 148, 660, 232, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a4: segment(548, 270, 512, 270, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a5: segment(288, 270, 252, 270, { arrow: 'end', width: 2.5, tone: 'muted' }),
		vA: text(400, 370, 'Rhodopsin must be rebuilt from retinal, which is made from vitamin A.', {
			size: 16,
			bold: false
		}),
		vA2: text(400, 396, 'Too little vitamin A: rods recover slowly, and you are night-blind.', {
			size: 16,
			tone: 'accent'
		})
	};
}

// ── Step 7: fovea and blind spot ──────────────────────────────────────────
function eyeSection(): Entities {
	const cx = 400;
	const cy = 230;
	const r = 150;
	const rad = (d: number) => (d * Math.PI) / 180;
	const P = (d: number, rr = r) =>
		[cx + rr * Math.cos(rad(d)), cy - rr * Math.sin(rad(d))] as const;
	const [fx, fy] = P(0, r - 8);
	const [dx, dy] = P(14, r - 8);
	return {
		ball: circle(cx, cy, r, { tone: 'ink' }),
		cor: arc(cx - 95, cy, 75, 128, 232, { tone: 'blue' }),
		lens: polygon(oval(cx - 110, cy, 20, 50), { tone: 'blue', fill: 0.25, width: 2 }),
		ret: arc(cx, cy, r - 8, -115, 115, { tone: 'given' }),
		sight: segment(cx - 170, cy, fx - 12, fy, { width: 1.5, tone: 'muted', dashed: true }),
		fov: circle(fx, fy, 7, { tone: 'error', filled: true }),
		disc: circle(dx, dy, 9, { tone: 'ink', filled: true }),
		on1: segment(P(18, r)[0], P(18, r)[1], 640, 150, { width: 3, tone: 'given' }),
		on2: segment(P(10, r)[0], P(10, r)[1], 660, 178, { width: 3, tone: 'given' }),
		onT: text(700, 135, 'optic nerve', { size: 15, tone: 'given' }),
		fT: text(650, 285, 'fovea: only cones,', { size: 15, tone: 'error' }),
		fT2: text(650, 308, 'packed tight', { size: 15, tone: 'error', bold: false }),
		fL: segment(600, 280, fx + 8, fy + 4, { width: 1.5, tone: 'error' }),
		dT: text(400, 50, 'blind spot (optic disc): no rods or cones', { size: 15 }),
		dL: segment(470, 60, dx - 4, dy - 6, { width: 1.5, tone: 'ink' }),
		front: text(180, 400, '← front of the eye', { size: 15, tone: 'muted' })
	};
}

// ── Step 8: density across the retina ─────────────────────────────────────
const D: Frame = { x: 90, y: 90, w: 600, h: 240, xmin: -60, xmax: 60, ymin: 0, ymax: 1.05 };
const dx = (a: number) => D.x + ((a - D.xmin) / (D.xmax - D.xmin)) * D.w;
function density(): Entities {
	const blind = (a: number) => a > 13 && a < 19;
	const conePts: number[] = [];
	const rodPts: number[] = [];
	for (let a = -60; a <= 60; a += 1) {
		conePts.push(a, blind(a) ? 0 : 0.05 + 0.95 * Math.exp(-((a / 2.5) ** 2)));
		const rod =
			Math.abs(a) < 1
				? 0
				: 0.85 * Math.min(1, Math.abs(a) / 18) * Math.exp(-(((Math.abs(a) - 18) / 45) ** 2));
		rodPts.push(a, blind(a) ? 0 : rod);
	}
	return {
		ax: segment(D.x, D.y + D.h, D.x + D.w, D.y + D.h, { width: 2, tone: 'ink' }),
		ay: segment(D.x, D.y - 5, D.x, D.y + D.h, { width: 2, tone: 'ink' }),
		yT: text(D.x, D.y - 25, 'how densely packed (simplified)', { size: 15, anchor: 'start' }),
		cn: plot(D, conePts, { tone: 'error', width: 3 }),
		rd: plot(D, rodPts, { tone: 'unknown', width: 3 }),
		cT: text(dx(-12), D.y + 10, 'cones', { size: 16, tone: 'error' }),
		rT: text(dx(-35), D.y + 70, 'rods', { size: 16, tone: 'unknown' }),
		bs: rect(dx(13), D.y, dx(19) - dx(13), D.h, { tone: 'ink', fill: 0.12, width: 0 }),
		bsT: text(dx(16) + 40, D.y + 140, 'blind spot', { size: 15, anchor: 'start' }),
		t0: text(dx(0), D.y + D.h + 22, 'fovea', { size: 14, tone: 'error' }),
		t1: text(dx(-50), D.y + D.h + 22, 'edge', { size: 14 }),
		t2: text(dx(50), D.y + D.h + 22, 'edge', { size: 14 }),
		xT: text(D.x + D.w / 2, D.y + D.h + 50, 'position across the retina, through the fovea', {
			size: 15,
			bold: false
		}),
		ev: text(400, 425 - 5, 'Counted cell by cell under the microscope, first in the 1930s', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── Step 10: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...smallEye(),
		...retina('day')
	};
}

const M0 = { rods: '?', cones: '?', colour: '?' };
const M1 = { rods: 'about 120 million', cones: 'about 6 million', colour: 'three cone types' };

const lesson: LessonInput = {
	id: 'eye-in-detail',
	title: 'Rods, cones and why moonlight has no colour',
	summary:
		'Under a full moon a garden looks silver and grey. Go into the retina to find out why: two kinds of light detector, three kinds of cone, a blind spot and a pit of sharp vision.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['the-eye', 'the-nerve-impulse'],
	metrics: [
		{ key: 'rods', label: 'Rods' },
		{ key: 'cones', label: 'Cones' },
		{ key: 'colour', label: 'Colour' }
	],
	goals: [
		{ text: 'Describe the layers of the retina and the path of light and signals', step: 2 },
		{ text: 'Compare rods and cones', step: 3 },
		{ text: 'Explain colour vision with three cone types', step: 5 },
		{ text: 'Explain the fovea, the blind spot and night blindness', step: 7 }
	],
	steps: [
		{
			short: 'Silver garden',
			chapter: 'problem',
			title: 'Where do the colours go at night?',
			body: [
				'Walk into a garden under a full moon. You can see the paths, the bushes, even the flowers. But the red roses and yellow marigolds look silver and grey.',
				'The flowers have not changed, and there is still some light. So the change must be in your eyes. <b>What in the eye needs bright light to see colour?</b>'
			],
			changes: ['+ a garden by day', '+ the same garden by moonlight, with a “?”'],
			metrics: M0,
			scene: { entities: garden() }
		},
		{
			short: 'A backwards retina',
			chapter: 'explore',
			title: 'Light passes through two layers first',
			body: [
				'The retina, the light-sensitive lining at the back of the eye, has three layers of nerve cells. Surprisingly, the light-catching cells, the <b>rods and cones</b>, are at the very back, facing away from the light.',
				'Light passes through the <b>ganglion cells</b> and <b>bipolar cells</b> to reach them. The signal then travels the other way: rods and cones → bipolar cells → ganglion cells, whose long fibres form the <b>optic nerve</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The dark pigment layer behind the rods and cones absorbs stray light, so it does not bounce around and blur the picture.'
			},
			changes: [
				'− garden',
				'+ a small eye, with a box at the back of the retina',
				'+ the three cell layers and the pigment layer'
			],
			metrics: M0,
			scene: { entities: { ...smallEye(), ...retina('none') } }
		},
		{
			short: 'Rods and cones',
			chapter: 'explore',
			title: 'Two kinds of light detector',
			body: [
				'<b>Rods</b> are slim and very sensitive. Each eye has about 120 million. They all contain one pigment, <b>rhodopsin</b> (visual purple), so they work in dim light but cannot tell colours apart. This is <b>twilight (scotopic) vision</b>.',
				'<b>Cones</b> are fewer, about 6 million per eye, and need brighter light. There are three kinds, each with its own pigment, giving <b>daylight (photopic) vision</b>, colour and fine detail.'
			],
			changes: [
				'− small eye',
				'+ panels comparing rods and cones',
				'~ rods outlined in the close-up'
			],
			metrics: M1,
			scene: { entities: compare() }
		},
		{
			short: 'Moonlight',
			chapter: 'insight',
			title: 'By moonlight mainly the rods are working',
			body: [
				'Moonlight is hundreds of thousands of times dimmer than sunlight: too dim for the cones to do much. Mainly the rods respond. Switch between daylight and moonlight.',
				'With one kind of detector, the brain learns only <b>how bright</b> each point is, not which wavelengths it holds. Colour needs at least two kinds of detector to compare. So a moonlit garden is shapes in shades of grey.'
			],
			callout: {
				kind: 'warn',
				text: 'The colours are still in the light reflected from the flowers. It is your detectors, not the world, that lose them.'
			},
			interact: {
				kind: 'toggle',
				key: 'light',
				label: 'Light',
				value: 'moon',
				options: [
					{ value: 'day', label: 'Daylight' },
					{ value: 'moon', label: 'Moonlight' }
				]
			},
			changes: [
				'− rod and cone panels',
				'+ panel: which detectors work',
				'~ cones dim in moonlight'
			],
			metrics: moon('moon').metrics,
			scene: moon('moon').scene,
			live: (v) => moon(String(v.light))
		},
		{
			short: 'Three cones',
			chapter: 'derive',
			title: 'Colour is a comparison',
			body: [
				'Each kind of cone responds to a range of wavelengths, most strongly near its peak: roughly 420 nm (S, short), 530 nm (M, medium) and 560 nm (L, long). They are often called blue, green and red cones.',
				'Yellow light at 580 nm excites L cones strongly, M cones less and S cones hardly at all. The brain <b>compares the three signals</b> and you see yellow. When all three are stimulated about equally, you see white.'
			],
			changes: ['− retina', '+ response curves for the three cones', '+ a line at 580 nm'],
			metrics: M1,
			scene: { entities: cones('yellow') }
		},
		{
			short: 'Light to signal',
			chapter: 'derive',
			title: 'How rhodopsin turns light into a signal',
			body: [
				'Rhodopsin is a protein, <b>opsin</b>, holding a small molecule, <b>retinal</b>, made from vitamin A. When light strikes, retinal changes shape and separates from the opsin. That changes the rod’s membrane and its voltage.',
				'The bipolar cells pass the change on, and the ganglion cells fire action potentials along the optic nerve. Until it is rebuilt, the rhodopsin cannot respond again.'
			],
			callout: {
				kind: 'insight',
				text: 'Vitamin A deficiency causes night blindness, and it remains a leading cause of preventable blindness in children worldwide. Carrots, leafy greens, mango, eggs and liver supply it.'
			},
			changes: ['− curves', '+ six-step chain from light to optic nerve', '+ vitamin A note'],
			metrics: M1,
			scene: { entities: signal() }
		},
		{
			short: 'Fovea, blind spot',
			chapter: 'explore',
			title: 'A pit of sharp vision and a hole',
			body: [
				'Straight behind the lens is the <b>fovea</b>, a small pit where the retina is thinned out and <b>only cones</b> are packed tightly together. Whatever you look at directly lands here; it gives your sharpest vision.',
				'Slightly to the nose side and above it is the <b>blind spot</b>, where the optic nerve fibres leave and blood vessels enter. It has no rods or cones at all. The brain fills in the gap, so you never notice it.'
			],
			changes: [
				'− chain',
				'+ a section of the eye',
				'+ the fovea, the blind spot and the optic nerve'
			],
			metrics: M1,
			scene: { entities: eyeSection() }
		},
		{
			short: 'Counting cells',
			chapter: 'prove',
			title: 'Rods surround the centre; cones crowd into it',
			body: [
				'Counting rods and cones across a retina gives this picture. Cones crowd into the fovea and thin out beyond it. Rods are absent from the fovea, rise to a peak a little way out, then fall off. Both drop to zero at the blind spot.',
				'So in dim light, the very centre of your vision is the least sensitive part.'
			],
			callout: {
				kind: 'tip',
				text: 'To see a faint star, look slightly to one side of it. Its light then falls on rod-rich retina instead of the cone-only fovea.'
			},
			changes: [
				'− eye section',
				'+ graph of rod and cone density across the retina',
				'+ the blind spot gap'
			],
			metrics: M1,
			scene: { entities: density() }
		},
		{
			short: 'Colour blindness',
			chapter: 'insight',
			title: 'When one kind of cone is missing',
			body: [
				'If one type of cone is missing or its pigment is shifted, the brain has fewer signals to compare and some colours look alike. The commonest kind is <b>red–green colour blindness</b>, involving the M or L cones.',
				'It is inherited, and far more common in men than in women. The reason lies in which chromosome carries the genes, a story for the genetics module.'
			],
			changes: ['− density graph', '+ the cone curves again, with the M curve dashed'],
			metrics: { ...M1, colour: 'fewer comparisons' },
			scene: { entities: cones('red-green') }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Retina, from the light inwards: <b>ganglion cells</b> → <b>bipolar cells</b> → <b>rods and cones</b> → pigment layer.</li><li><b>Rods:</b> about 120 million, rhodopsin, dim light, no colour (scotopic). <b>Cones:</b> about 6 million, three kinds, bright light, colour and detail (photopic).</li><li>Colour comes from comparing S, M and L cone signals.</li><li>Light makes retinal leave opsin; retinal comes from <b>vitamin A</b>. Lack of it: night blindness.</li><li><b>Fovea:</b> cones only, sharpest vision. <b>Blind spot:</b> where the optic nerve leaves, no receptors.</li></ul>',
				'In real life: moonlight looks grey because mainly your rods are working.'
			],
			callout: {
				kind: 'next',
				text: 'Next: inside the ear, and why the high notes go first with age.'
			},
			changes: ['− curves', '+ the eye and the retina close-up in daylight'],
			metrics: M1,
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Light entering the eye reaches which layer of the retina first?',
			choices: [
				{ text: 'The rods and cones' },
				{ text: 'The ganglion cells', correct: true },
				{ text: 'The pigment layer' },
				{ text: 'The bipolar cells' }
			],
			explain:
				'The retina is “backwards”: light crosses the ganglion and bipolar layers before reaching the rods and cones.'
		},
		{
			kind: 'choice',
			question:
				'Why can you still see shapes but not colours in a dark cinema hall before your eyes adjust fully?',
			choices: [
				{ text: 'Rods give brightness only; the light is too dim for cones', correct: true },
				{ text: 'The pupil closes, blocking coloured light' },
				{ text: 'Cones work in dim light but send only grey signals' },
				{ text: 'The blind spot grows in the dark' }
			],
			explain:
				'In dim light only rods respond, and with a single pigment they cannot compare wavelengths.'
		},
		{
			kind: 'choice',
			question: 'An object’s image falls exactly on the blind spot. What do you see there?',
			choices: [
				{ text: 'A black hole in the picture' },
				{ text: 'Only the object’s outline, in grey' },
				{ text: 'Nothing of the object; the brain fills in from the surroundings', correct: true }
			],
			explain:
				'There are no rods or cones on the optic disc, so that part of the image is lost and the brain fills the gap.'
		},
		{
			kind: 'number',
			question:
				'An eye has about 120 million rods and 6 million cones. Roughly how many rods are there for each cone?',
			answer: 20,
			tolerance: 1,
			explain: '$120 \\div 6 = 20$ rods per cone.'
		}
	]
};

export default lesson;
