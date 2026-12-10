import type { Entity, Tone } from '@dfs/engine';
import { bodyOrganAt, bodyOutline } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `bodys-defences`.
 * Built here from generic shapes: the cut finger, the small blood vessel in
 * tissue (narrow, then wide and leaky), the phagocyte, Y-shaped antibodies on
 * a bacterium, and the antibody-level graph. The body outline is the kit's.
 * Facts: NCERT Class 12 ch. 7 (innate immunity: physical barriers such as
 * skin and mucus, physiological barriers such as stomach acid, saliva and
 * tears, phagocytes; acquired immunity: B lymphocytes make antibodies,
 * memory gives a faster, stronger secondary response). Campbell ch. 43:
 * damaged cells and mast cells release histamine, local vessels dilate and
 * become leakier (redness, heat, swelling), phagocytes leave the blood;
 * lysozyme in tears and saliva; pus is dead white cells, microbes and fluid.
 * Primary antibody response peaks after about 1–2 weeks; the secondary
 * response starts within days and goes higher. Chickenpox virus can stay
 * dormant in nerves and return decades later as shingles. Well over a
 * hundred different viruses cause the common cold.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 1.2, tone: 'muted' });

function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

const bug = (x: number, y: number, rot = 0): Entity =>
	polygon(
		oval(0, 0, 14, 6, 14).map((v, i, a) =>
			i % 2 === 0
				? x + v * Math.cos(rot) - a[i + 1]! * Math.sin(rot)
				: y + a[i - 1]! * Math.sin(rot) + v * Math.cos(rot)
		),
		{ tone: 'result', fill: 0.6, width: 1.5 }
	);

// ── Step 1: the sore finger ─────────────────────────────────────────────────
function finger(labels: boolean): Entities {
	const out: Entities = {
		f: polygon([330, 420, 330, 120, 345, 80, 400, 62, 455, 80, 470, 120, 470, 420], {
			tone: 'given',
			fill: 0.25,
			width: 2.5
		}),
		red: polygon(oval(400, 230, 62, 52), { tone: 'error', fill: 0.3, width: 0 }),
		cut: segment(372, 222, 428, 238, { tone: 'error', width: 4 })
	};
	if (labels) {
		out.l1 = T(250, 150, 'red', 18, { tone: 'error', anchor: 'end' });
		out.l2 = T(250, 300, 'warm', 18, { tone: 'accent', anchor: 'end' });
		out.l3 = T(550, 150, 'swollen', 18, { anchor: 'start' });
		out.l4 = T(550, 300, 'sore', 18, { anchor: 'start', tone: 'unknown' });
		out.q = T(400, 30, 'a day after a small cut', 16, { tone: 'muted', bold: false });
		out.qq = T(640, 225, '?', 40, { tone: 'unknown' });
	} else {
		out.l1 = T(560, 150, 'red, warm: more blood', 16, { anchor: 'start', tone: 'error' });
		out.l2 = T(560, 200, 'swollen: leaked fluid', 16, { anchor: 'start', tone: 'blue' });
		out.l3 = T(560, 250, 'sore: alarm chemicals', 16, { anchor: 'start', tone: 'unknown' });
		out.l4 = T(560, 300, 'all of it: white cells', 16, { anchor: 'start', tone: 'accent' });
		out.l5 = T(560, 325, 'brought to the germs', 16, { anchor: 'start', tone: 'accent' });
	}
	return out;
}

// ── Step 2: the walls ───────────────────────────────────────────────────────
function barriers(): Entities {
	const b = bodyOutline(160, 225, { show: ['body', 'lungs', 'stomach'] });
	const [lx, ly] = bodyOrganAt(b, 'lungs');
	const [sx, sy] = bodyOrganAt(b, 'stomach');
	return {
		b,
		t1: T(330, 60, 'tears and saliva: an enzyme that kills bacteria', 15, { anchor: 'start' }),
		k1: lead(328, 60, 172, 52),
		t2: T(330, 130, 'nose and airways: sticky mucus and tiny hairs', 15, { anchor: 'start' }),
		k2: lead(328, 130, lx, ly - 20),
		t3: T(330, 200, 'stomach: acid kills most swallowed germs', 15, { anchor: 'start' }),
		k3: lead(328, 200, sx, sy),
		t4: T(330, 280, 'skin: a tough outer layer of dead cells', 15, { anchor: 'start' }),
		k4: lead(328, 280, 238, 220),
		note: T(520, 380, 'Most germs never get past these walls', 17, { tone: 'accent' })
	};
}

// ── Steps 3 and 4: inflammation in a small blood vessel ─────────────────────
function vessel(wide: boolean): Entities {
	const h = wide ? 38 : 20;
	const cy = 280;
	const out: Entities = {
		tissue: rect(40, 110, 720, 270, { tone: 'given', fill: 0.1, width: 1.5 }),
		tL: T(60, 395, 'tissue under the cut', 15, { anchor: 'start', tone: 'muted', bold: false }),
		ves: rect(40, cy - h, 720, 2 * h, {
			tone: 'error',
			fill: 0.15,
			width: wide ? 2 : 2.5,
			dashed: wide
		}),
		vL: T(740, cy + h + 22, wide ? 'vessel widens and leaks' : 'small blood vessel', 15, {
			anchor: 'end',
			tone: 'error'
		}),
		dam: polygon(oval(250, 150, 40, 22), { tone: 'muted', fill: 0.4, width: 1.5, dashed: true }),
		damL: T(280, 90, 'damaged cells', 15, { tone: 'muted' }),
		...Object.fromEntries(
			[0, 1, 2].map((i) => [`g${i}`, bug(150 + i * 26, 140 + (i % 2) * 22, i)])
		),
		gL: T(120, 90, 'bacteria', 15, { tone: 'result' })
	};
	for (let i = 0; i < 7; i++)
		out[`rbc${i}`] = circle(90 + i * 100, cy + (i % 2 ? 6 : -6) * (wide ? 2 : 1), wide ? 13 : 11, {
			tone: 'error',
			filled: true
		});
	// Alarm chemicals spreading from the damaged cells.
	for (let i = 0; i < 6; i++) {
		const r = wide ? 120 : 55;
		const a = -0.2 + (i / 5) * 1.6;
		out[`h${i}`] = circle(250 + r * Math.cos(a), 150 + r * Math.sin(a) * 0.8, 5, {
			tone: 'unknown',
			filled: true
		});
	}
	out.hL = T(wide ? 470 : 370, 130, 'alarm chemicals', 15, { tone: 'unknown', anchor: 'start' });
	if (wide)
		for (let i = 0; i < 6; i++)
			out[`fl${i}`] = arrow(140 + i * 110, cy - h - 2, 150 + i * 110, cy - h - 30, 'blue', 2);
	return out;
}

// ── Step 5: a phagocyte eats ────────────────────────────────────────────────
function phagocyte(eaten: boolean): Entities {
	const out: Entities = {
		cell: polygon(
			eaten
				? oval(400, 220, 110, 95)
				: [
						290, 220, 300, 160, 350, 125, 420, 130, 470, 170, 520, 150, 560, 175, 520, 205, 490,
						215, 520, 240, 560, 265, 515, 290, 470, 270, 430, 310, 360, 315, 305, 280
					],
			{ tone: 'blue', fill: 0.12, width: 2.5 }
		),
		n1: circle(355, 200, 18, { tone: 'unknown', filled: true }),
		n2: circle(380, 240, 16, { tone: 'unknown', filled: true }),
		n3: circle(350, 270, 15, { tone: 'unknown', filled: true }),
		g: bug(eaten ? 445 : 590, 220, 0.3),
		cL: T(400, 365, 'a phagocyte, a kind of white blood cell', 16, { tone: 'blue' }),
		gL: T(eaten ? 445 : 620, eaten ? 160 : 180, eaten ? 'swallowed' : 'bacterium', 15, {
			tone: 'result'
		})
	};
	if (eaten) {
		out.vac = circle(445, 220, 26, { tone: 'result', dashed: true });
		out.vL = T(400, 395, 'broken down inside by enzymes', 15, { bold: false });
	}
	return out;
}

// ── Step 6: antibodies ──────────────────────────────────────────────────────
function Y(p: string, x: number, y: number, a: number, tone: Tone = 'accent'): Entities {
	// Arms meet at (x, y) and point along angle a; the stem points away.
	const c = Math.cos(a);
	const s = Math.sin(a);
	const sx = x - 34 * c;
	const sy = y - 34 * s;
	const arm = (da: number) => [x + 24 * Math.cos(a + da), y + 24 * Math.sin(a + da)] as const;
	const [ax, ay] = arm(0.55);
	const [bx, by] = arm(-0.55);
	return {
		[`${p}s`]: segment(sx, sy, x, y, { tone, width: 4 }),
		[`${p}a`]: segment(x, y, ax, ay, { tone, width: 4 }),
		[`${p}b`]: segment(x, y, bx, by, { tone, width: 4 })
	};
}

function antibodies(): Entities {
	const out: Entities = {
		bac: polygon(oval(300, 225, 120, 60), { tone: 'result', fill: 0.25, width: 2.5 }),
		bL: T(300, 340, 'a bacterium with its own surface shapes', 15, { tone: 'result' })
	};
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		const px = 300 + 120 * Math.cos(a);
		const py = 225 + 60 * Math.sin(a);
		out[`m${i}`] = polygon([px - 7, py, px + 7, py, px, py - 9], {
			tone: 'error',
			fill: 0.6,
			width: 1.2
		});
		if (i % 2 === 0)
			Object.assign(out, Y(`y${i}`, px + 12 * Math.cos(a), py + 12 * Math.sin(a), a + Math.PI));
	}
	Object.assign(out, Y('free', 610, 170, Math.PI / 2));
	out.yL = T(610, 240, 'an antibody', 16, { tone: 'accent' });
	out.yN = T(610, 265, 'fits one shape only', 15, { bold: false });
	out.lym = circle(610, 350, 28, { tone: 'blue', filled: true });
	out.lymN = circle(610, 350, 18, { tone: 'unknown', filled: true });
	out.lymL = T(610, 405, 'made by a lymphocyte', 15, { tone: 'blue' });
	return out;
}

// ── Step 7: first and second meeting ────────────────────────────────────────
function memoryGraph(): Entities {
	const x0 = 100;
	const base = 360;
	const X = (d: number) => x0 + d * 15; // 40 days across 600 units
	const level = (d: number) => {
		const first = d < 3 ? 0 : 55 * Math.exp(-(((d - 14) / 6) ** 2));
		const second = d < 29 ? 0 : 230 * (1 - Math.exp(-(d - 29) / 2.5));
		return first + second;
	};
	const pts: number[] = [];
	for (let d = 0; d <= 40; d += 0.5) pts.push(X(d), base - Math.min(level(d), 240));
	return {
		ax: segment(x0, base, x0 + 620, base, { width: 2 }),
		ay: segment(x0, base, x0, 90, { width: 2 }),
		yL: T(x0 + 10, 80, 'antibodies in the blood', 15, { anchor: 'start', tone: 'accent' }),
		xL: T(x0 + 610, base + 30, 'days', 15, { anchor: 'end', tone: 'muted' }),
		curve: polygon(pts, { open: true, tone: 'accent', width: 3 }),
		g1: arrow(X(0), base + 45, X(0), base + 8, 'error', 2.5),
		g1L: T(X(0) + 10, base + 45, 'first meeting with a germ: slow, small, you fall ill', 15, {
			anchor: 'start',
			tone: 'error'
		}),
		g2: arrow(X(28), 150, X(28), 200, 'result', 2.5),
		g2L: T(X(28) - 10, 135, 'same germ again: fast and big', 15, { anchor: 'end', tone: 'result' }),
		g2N: T(X(28) - 10, 160, 'usually no illness', 15, {
			anchor: 'end',
			bold: false,
			tone: 'result'
		})
	};
}

// ── Step 8: one virus or many ───────────────────────────────────────────────
function oneOrMany(): Entities {
	const virus = (p: string, x: number, y: number, r: number, tone: Tone): Entities => {
		const out: Entities = { [`${p}c`]: circle(x, y, r, { tone, filled: true }) };
		for (let i = 0; i < 6; i++) {
			const a = (i / 6) * Math.PI * 2;
			out[`${p}s${i}`] = segment(
				x + r * Math.cos(a),
				y + r * Math.sin(a),
				x + (r + 8) * Math.cos(a),
				y + (r + 8) * Math.sin(a),
				{
					tone,
					width: 3
				}
			);
		}
		return out;
	};
	const out: Entities = {
		...virus('cp', 200, 180, 40, 'unknown'),
		cpT: T(200, 80, 'chickenpox: one virus', 17, { tone: 'unknown' }),
		mem: circle(200, 310, 28, { tone: 'blue', filled: true }),
		memL: T(200, 365, 'memory cells fit it for life', 15, { tone: 'blue' }),
		k: arrow(200, 280, 200, 236, 'blue', 2.5),
		div: segment(400, 60, 400, 400, { tone: 'muted', width: 1.5, dashed: true }),
		clT: T(600, 80, 'colds: over a hundred viruses', 17, { tone: 'accent' }),
		clL: T(600, 365, 'each one needs its own memory', 15, { tone: 'accent' })
	};
	const tones: Tone[] = ['accent', 'result', 'given', 'teal', 'error', 'blue'];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 4; c++)
			Object.assign(
				out,
				virus(`v${r}${c}`, 480 + c * 80, 150 + r * 70, 18, tones[(r * 4 + c) % tones.length]!)
			);
	return out;
}

// ── Step 9: when to worry ───────────────────────────────────────────────────
function worry(): Entities {
	return {
		t: table(
			80,
			70,
			[
				['Usually healing', 'See a doctor'],
				['Red and warm around the cut', 'Redness spreading, or red streaks'],
				['Mild swelling for a day or two', 'Swelling or pain getting worse'],
				['A little clear fluid', 'Thick pus, or a bad smell'],
				['You feel well', 'Fever, or feeling unwell']
			],
			{ colW: [300, 340], rowH: 54, size: 16 }
		),
		note: T(400, 380, 'A deep, dirty or animal-bite wound needs a doctor straight away', 16, {
			tone: 'error'
		})
	};
}

const lesson: LessonInput = {
	id: 'bodys-defences',
	title: 'Why a cut swells and goes red: your defences',
	summary:
		'A day after a small cut the skin around it is red, swollen, warm and sore. That is not the germs winning: it is your body fighting back. Follow the walls, the swallowing cells, the antibodies and the memory that make you rarely catch chickenpox twice.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['germs', 'blood'],
	metrics: [
		{ key: 'line', label: 'Defence' },
		{ key: 'sign', label: 'What you notice' }
	],
	goals: [
		{ text: 'Name the body’s barriers: skin, mucus, acid, tears', step: 2 },
		{ text: 'Explain the redness, heat, swelling and pain of inflammation', step: 4 },
		{ text: 'Describe how phagocytes swallow germs', step: 5 },
		{ text: 'Describe what antibodies do and why they are specific', step: 6 },
		{ text: 'Explain immune memory and why some infections come only once', step: 8 }
	],
	steps: [
		{
			short: 'Red and sore',
			chapter: 'problem',
			title: 'A cut that swells',
			body: [
				'You nick your finger on a tin. By the next day the skin around the cut is <b>red</b>, slightly <b>swollen</b>, <b>warm</b> to touch and <b>sore</b>.',
				'Is that the germs spreading? Something going wrong? <b>Why does a small cut make all four happen?</b>'
			],
			changes: ['+ a cut finger, red and swollen', '+ the four signs'],
			metrics: { line: '?', sign: 'red, swollen, warm, sore' },
			scene: { entities: finger(true) }
		},
		{
			short: 'The walls',
			chapter: 'explore',
			title: 'First, keep germs out',
			body: [
				'Your first defence is a set of walls. <b>Skin</b> has an outer layer of tough, dead cells that germs cannot easily cross. Sticky <b>mucus</b> and tiny hairs in the nose and airways trap dust and germs.',
				'<b>Tears</b> and <b>saliva</b> contain an enzyme, lysozyme, that breaks open bacteria. <b>Stomach acid</b> kills most germs you swallow. A cut is a gap in the wall.'
			],
			changes: ['− finger', '+ body outline with its barriers'],
			metrics: { line: 'barriers', sign: 'nothing' },
			scene: { entities: barriers() }
		},
		{
			short: 'The alarm',
			chapter: 'explore',
			title: 'Damaged cells raise the alarm',
			body: [
				'Zoom in under the cut. Bacteria have got in, and some of your cells are damaged. The damaged cells, and alarm cells waiting in the tissue, release <b>chemical signals</b>. One of them is <b>histamine</b>.',
				'The signals spread to the nearest tiny blood vessels.'
			],
			changes: [
				'− body',
				'+ tissue under the cut',
				'+ a small blood vessel',
				'+ alarm chemicals spreading'
			],
			metrics: { line: 'alarm', sign: '?' },
			scene: { entities: vessel(false) }
		},
		{
			short: 'Inflammation',
			chapter: 'insight',
			title: 'Wider, leakier vessels',
			body: [
				'The signals make the small vessels <b>widen</b>, so more blood flows in: the skin turns <b>red</b> and feels <b>warm</b>. The vessel walls also get <b>leaky</b>, so fluid seeps into the tissue: it <b>swells</b>. The chemicals and the pressure stimulate nerve endings: it is <b>sore</b>.',
				'This response has a name: <b>inflammation</b>. Its purpose is to bring more blood, and with it white blood cells, to where the germs are.'
			],
			callout: {
				kind: 'warn',
				text: 'Redness and swelling around a cut are mostly your own defence at work, not the germs themselves. A sprained ankle swells the same way with no germs at all.'
			},
			changes: [
				'~ the vessel widens and leaks',
				'+ fluid seeping out',
				'~ alarm chemicals spread further'
			],
			metrics: { line: 'inflammation', sign: 'red, warm, swollen, sore' },
			scene: { entities: vessel(true) }
		},
		{
			short: 'Swallowers',
			chapter: 'explore',
			title: 'White cells that swallow germs',
			body: [
				'White blood cells squeeze out between the cells of the leaky vessel wall and crawl towards the bacteria. Some are <b>phagocytes</b> (<i>phago</i> = eat, <i>cyte</i> = cell). A phagocyte wraps itself around a bacterium, swallows it and digests it with enzymes: <b>phagocytosis</b>.',
				'<b>Pus</b> is what is left: dead white cells, dead bacteria and fluid.'
			],
			changes: ['− blood vessel', '+ a phagocyte with a swallowed bacterium inside'],
			metrics: { line: 'phagocytes', sign: 'pus' },
			scene: { entities: phagocyte(true) }
		},
		{
			short: 'Antibodies',
			chapter: 'explore',
			title: 'Antibodies: made to measure',
			body: [
				'Phagocytes are not choosy: they eat many kinds of germ. Other white cells, <b>lymphocytes</b>, are specialists. Every germ has its own shapes on its surface. Lymphocytes make <b>antibodies</b>: Y-shaped proteins whose tips fit one particular shape, like a key in its lock.',
				'Antibodies stick to the germ, clump germs together, stop viruses entering cells and mark germs for the phagocytes to eat. A germ’s shape that triggers antibodies is an <b>antigen</b>.'
			],
			changes: ['− phagocyte', '+ a bacterium with surface shapes', '+ antibodies locked on'],
			metrics: { line: 'antibodies', sign: 'none yet' },
			scene: { entities: antibodies() }
		},
		{
			short: 'Memory',
			chapter: 'insight',
			title: 'The body remembers',
			body: [
				'The first time you meet a germ, finding and multiplying the right lymphocytes takes a week or two. Meanwhile the germ multiplies too, so you fall ill.',
				'Afterwards some of those lymphocytes stay on for years as <b>memory cells</b>. If the same germ returns, they make the right antibodies within days, in far larger amounts. The germ is usually destroyed before you notice. You are now <b>immune</b> to it.'
			],
			changes: ['− antibodies picture', '+ graph: antibodies after a first and a second meeting'],
			metrics: { line: 'memory', sign: 'illness the first time only' },
			scene: { entities: memoryGraph() }
		},
		{
			short: 'Chickenpox',
			chapter: 'insight',
			title: 'Why chickenpox comes once, and colds keep coming',
			body: [
				'After chickenpox, memory cells guard against that virus, so most people catch it only once. Colds are different: well over a hundred different viruses cause colds, each with its own shapes. Memory of one does not protect you from the others.',
				'The flu virus keeps changing its surface shapes slightly, which is why last year’s immunity may not fit this year’s flu.'
			],
			callout: {
				kind: 'tip',
				text: 'The chickenpox virus can hide quietly in nerve cells and wake decades later as shingles. That is the old infection returning, not a new catch.'
			},
			changes: ['− graph', '+ one chickenpox virus beside many different cold viruses'],
			metrics: { line: 'memory', sign: 'chickenpox once' },
			scene: { entities: oneOrMany() }
		},
		{
			short: 'When to worry',
			chapter: 'technique',
			title: 'Healing, or time to see a doctor',
			body: [
				'Some redness, warmth and swelling for a day or two is normal healing. A raised temperature, a <b>fever</b>, is also part of the defence: many germs multiply more slowly when you are warmer.',
				'But if the redness spreads, red streaks run up the skin, pus builds up or you feel unwell with a fever, the germs may be winning. Then see a doctor.'
			],
			changes: ['− graph', '+ table: healing or see a doctor'],
			metrics: { line: 'all lines', sign: 'know the warning signs' },
			scene: { entities: worry() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Barriers</b>: skin, mucus and hairs, tears and saliva (lysozyme), stomach acid.</li><li><b>Inflammation</b>: alarm chemicals such as histamine widen and loosen small vessels: red, warm, swollen, sore.</li><li><b>Phagocytes</b> swallow germs (phagocytosis); pus is their leftovers.</li><li><b>Lymphocytes</b> make <b>antibodies</b> that fit one <b>antigen</b>; <b>memory cells</b> make a second attack fast and strong.</li><li>Barriers and phagocytes are inborn (<b>innate</b>) defences; antibodies and memory are <b>acquired</b>.</li></ul>',
				'So what: the redness of a cut is a sign your defences are working. Spreading redness or fever means it is time for help.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a vaccine gives you the memory without the illness.'
			},
			changes: ['− table', '+ the cut finger, explained'],
			metrics: { line: 'all lines', sign: 'explained' },
			scene: { entities: finger(false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does the skin around an infected cut feel warm?',
			choices: [
				{ text: 'The bacteria give off heat as they multiply' },
				{ text: 'Nearby small blood vessels widen and bring in more warm blood', correct: true },
				{ text: 'Antibodies are hot' }
			],
			explain:
				'Inflammation widens the local vessels, so more blood from the warm body core flows through the area.'
		},
		{
			kind: 'choice',
			question: 'Which of these is part of the body’s first line of defence, its barriers?',
			choices: [
				{ text: 'Antibodies' },
				{ text: 'Memory cells' },
				{ text: 'Phagocytes' },
				{ text: 'Acid in the stomach', correct: true }
			],
			explain:
				'Stomach acid kills germs before they can get into the body; the others work after germs are inside.'
		},
		{
			kind: 'choice',
			question: 'Antibodies against the measles virus do not protect you against chickenpox. Why?',
			choices: [
				{ text: 'Each antibody fits only the shapes on one kind of germ', correct: true },
				{ text: 'Antibodies only last a few days' },
				{ text: 'Chickenpox is caused by bacteria, not a virus' }
			],
			explain:
				'Antibodies are specific: their tips fit one antigen, so a different virus needs different antibodies.'
		},
		{
			kind: 'choice',
			question: 'Why do people catch colds many times but chickenpox usually only once?',
			choices: [
				{ text: 'Colds are caused by bacteria, which the body cannot remember' },
				{ text: 'Chickenpox is milder, so the body ignores it' },
				{
					text: 'Many different viruses cause colds, while chickenpox is one virus that memory cells recognise',
					correct: true
				}
			],
			explain:
				'Memory for one cold virus does not fit the many others, but memory cells for the single chickenpox virus last for years.'
		}
	]
};

export default lesson;
