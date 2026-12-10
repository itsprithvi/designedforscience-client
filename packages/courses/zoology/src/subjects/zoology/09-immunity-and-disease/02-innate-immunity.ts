import type { Entity, Tone } from '@dfs/engine';
import { microbe } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `innate-immunity`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease", innate immunity:
 * physical (skin, mucus of respiratory, gut and urogenital linings),
 * physiological (stomach acid, saliva, tears), cellular (PMNL/neutrophils,
 * monocytes, natural killer cells in blood; macrophages in tissues) and
 * cytokine barriers (interferons from virus-infected cells protect
 * non-infected cells). NCERT Class 11: neutrophils are about 60–65 % of
 * white cells. Guyton & Hall: fever as a raised hypothalamic set point
 * (pyrogens such as interleukin-1), chills while temperature climbs,
 * sweating when the set point falls; inflammation (histamine, vasodilation,
 * leaky capillaries, neutrophils first). Lysozyme in tears and saliva
 * (Fleming, 1922). Kluger et al., Science 1975: infected desert iguanas
 * kept warmer survived better (no numbers quoted here). When-to-see-a-doctor
 * advice follows general public-health guidance (e.g. NHS).
 * Built from generic shapes: the four-ring diagram, skin and airway lining,
 * phagocytes, an NK cell, the interferon cell grid, the capillary, the
 * thermometer.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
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

// ── The four barriers as rings ─────────────────────────────────────────────
const RING_R = [190, 145, 100, 55];
const RING_NAMES = ['physical', 'physiological', 'cellular', 'cytokine'];
const RING_TONES: Tone[] = ['teal', 'blue', 'given', 'unknown'];

/** Big (k = 1, centred, all named) or small at the left with one ring lit. */
function rings(active: number, small: boolean): Entities {
	const cx = small ? 130 : 400;
	const cy = small ? 215 : 235;
	const k = small ? 0.5 : 1;
	const out: Entities = {};
	RING_R.forEach((r, i) => {
		const on = active === -1 || active === i;
		out[`ring${i}`] = circle(cx, cy, r * k, {
			tone: on ? RING_TONES[i] : 'muted',
			filled: on && active !== -1
		});
		if (!small) {
			const ly = i === 3 ? cy : cy - (r + (RING_R[i + 1] ?? 0)) / 2;
			out[`ringL${i}`] = T(cx, ly, RING_NAMES[i]!, 16, { tone: RING_TONES[i] });
		}
	});
	if (small) {
		out.ringCap = T(cx, 335, `barrier ${active + 1} of 4:`, 15, { bold: false });
		out.ringCap2 = T(cx, 360, RING_NAMES[active]!, 17, { tone: RING_TONES[active] });
	} else {
		out.germ = microbe(690, 80, 'coccus', { s: 0.4 });
		out.germA = segment(640, 105, 585, 130, { arrow: 'end', width: 2.5, tone: 'error' });
		out.out1 = T(110, 70, 'from outside', 15, { tone: 'muted', bold: false });
		out.out2 = T(110, 400, 'to the inside', 15, { tone: 'muted', bold: false });
	}
	return out;
}

// ── Step 1: a thermometer ──────────────────────────────────────────────────
function thermometer(cx: number, reading: number): Entities {
	const top = 70;
	const bot = 330;
	// 35 °C at bot, 42 °C at top
	const yAt = (c: number) => bot - ((c - 35) / 7) * (bot - top);
	const out: Entities = {
		tube: rect(cx - 14, top - 10, 28, bot - top + 20, { tone: 'muted', width: 2 }),
		bulb: circle(cx, bot + 30, 26, { tone: 'error', filled: true }),
		merc: rect(cx - 6, yAt(reading), 12, bot + 10 - yAt(reading), {
			tone: 'error',
			fill: 0.8,
			width: 0
		})
	};
	[36, 37, 38, 39, 40, 41].forEach((c) => {
		out[`tk${c}`] = segment(cx + 14, yAt(c), cx + 26, yAt(c), { width: 1.5, tone: 'muted' });
		out[`tl${c}`] = T(cx + 32, yAt(c), `${c}`, 14, { anchor: 'start', bold: false, tone: 'muted' });
	});
	out.read = T(cx - 40, yAt(reading), `${reading} °C`, 18, { anchor: 'end', tone: 'error' });
	return out;
}
function puzzle(): Entities {
	return {
		...thermometer(400, 38.5),
		h1: T(160, 180, 'Helping?', 22, { tone: 'result' }),
		h2: T(160, 215, 'a weapon against the germ', 15, { bold: false }),
		h3: T(640, 180, 'Hurting?', 22, { tone: 'error' }),
		h4: T(640, 215, 'damage from the germ', 15, { bold: false }),
		q: T(400, 420, 'Does a fever help you or hurt you?', 20, { tone: 'unknown' })
	};
}

// ── Step 3: skin and the airway lining ─────────────────────────────────────
function physical(): Entities {
	const out: Entities = {
		...rings(0, true),
		dead: rect(320, 100, 440, 26, { tone: 'muted', fill: 0.45, width: 1.5 }),
		deadL: T(540, 72, 'skin: tough layers of dead cells', 16, { tone: 'muted' }),
		live: rect(320, 126, 440, 60, { tone: 'teal', fill: 0.15, width: 1.5 })
	};
	for (let i = 0; i < 8; i++) {
		out[`sc${i}`] = segment(320 + 55 * (i + 1), 126, 320 + 55 * (i + 1), 186, {
			width: 1,
			tone: 'teal'
		});
		if (i < 5) out[`bug${i}`] = circle(360 + i * 85, 92, 6, { tone: 'error', filled: true });
	}
	out.mucus = rect(320, 250, 440, 22, { tone: 'given', fill: 0.35, width: 1.5 });
	out.lining = rect(320, 290, 440, 50, { tone: 'teal', fill: 0.15, width: 1.5 });
	for (let i = 0; i < 22; i++)
		out[`cil${i}`] = segment(330 + i * 20, 290, 336 + i * 20, 274, { width: 1.5, tone: 'teal' });
	for (let i = 0; i < 4; i++)
		out[`dust${i}`] = circle(380 + i * 100, 261, 5, { tone: 'error', filled: true });
	out.mucusL = T(540, 228, 'airway: sticky mucus traps germs', 16, { tone: 'given' });
	out.sweep = arrow(700, 368, 400, 368, 'ink', 2.5);
	out.sweepL = T(550, 395, 'tiny hairs (cilia) sweep it up to the throat', 15, { bold: false });
	return out;
}

// ── Step 4: chemical defences ──────────────────────────────────────────────
function physiological(): Entities {
	return {
		...rings(1, true),
		p: panel(
			290,
			60,
			470,
			[
				'stomach: acid at about pH 2',
				'tears and saliva: lysozyme',
				'skin: oily, slightly acidic, salty'
			],
			{
				title: 'Chemistry that kills germs',
				size: 17
			}
		),
		b: microbe(520, 300, 'bacillus', { s: 0.55, highlight: 'wall', highlightTone: 'error' }),
		bL: T(520, 390, 'lysozyme cuts through bacterial cell walls', 16, { tone: 'error' })
	};
}

// ── Step 5: phagocytes ─────────────────────────────────────────────────────
function phagocyte(p: string, cx: number, cy: number, swallowed: boolean): Entities {
	const out: Entities = {
		[`${p}m`]: polygon(oval(cx, cy, swallowed ? 78 : 68, swallowed ? 70 : 64), {
			tone: 'given',
			fill: 0.2,
			width: 2.5
		}),
		[`${p}n1`]: circle(cx - 25, cy - 10, 14, { tone: 'unknown', filled: true }),
		[`${p}n2`]: circle(cx - 5, cy + 12, 14, { tone: 'unknown', filled: true }),
		[`${p}n3`]: circle(cx + 15, cy - 14, 14, { tone: 'unknown', filled: true })
	};
	if (swallowed) {
		out[`${p}vac`] = circle(cx + 35, cy + 25, 20, { tone: 'muted', dashed: true });
		out[`${p}bac`] = polygon(oval(cx + 35, cy + 25, 12, 6, 14), {
			tone: 'error',
			fill: 0.6,
			width: 1.5
		});
	} else {
		// two arms of cytoplasm (pseudopodia) closing round the bacterium
		out[`${p}up`] = polygon(
			[
				cx + 50,
				cy - 45,
				cx + 100,
				cy - 50,
				cx + 135,
				cy - 30,
				cx + 140,
				cy - 18,
				cx + 110,
				cy - 25,
				cx + 62,
				cy - 18
			],
			{ tone: 'given', fill: 0.2, width: 2.5 }
		);
		out[`${p}dn`] = polygon(
			[
				cx + 50,
				cy + 45,
				cx + 100,
				cy + 50,
				cx + 135,
				cy + 30,
				cx + 140,
				cy + 18,
				cx + 110,
				cy + 25,
				cx + 62,
				cy + 18
			],
			{ tone: 'given', fill: 0.2, width: 2.5 }
		);
		out[`${p}bac`] = polygon(oval(cx + 118, cy, 18, 9, 14), {
			tone: 'error',
			fill: 0.6,
			width: 1.5
		});
	}
	return out;
}
function cellular(): Entities {
	return {
		...rings(2, true),
		...phagocyte('a', 345, 180, false),
		...phagocyte('b', 640, 180, true),
		aL: T(390, 290, 'reaches round a bacterium', 16),
		bL: T(640, 290, 'swallows and digests it', 16),
		ar: arrow(510, 180, 545, 180, 'muted', 2.5),
		note: T(500, 345, 'neutrophils: most of your white cells, first to arrive', 15, {
			bold: false
		}),
		note2: T(500, 375, 'macrophages: monocytes that have moved into tissues', 15, { bold: false })
	};
}

// ── Step 6: natural killer cells ───────────────────────────────────────────
function natKiller(): Entities {
	const out: Entities = {
		...rings(2, true),
		inf: circle(380, 190, 62, { tone: 'error', dashed: true }),
		infN: circle(370, 190, 20, { tone: 'unknown', filled: true }),
		infL: T(380, 285, 'a body cell infected by a virus', 15),
		nk: circle(640, 190, 52, { tone: 'given', filled: true }),
		nkN: circle(640, 190, 38, { tone: 'unknown', filled: true }),
		nkL: T(640, 285, 'natural killer cell', 16, { tone: 'given' }),
		kill: arrow(585, 190, 450, 190, 'error', 3.5),
		killL: T(518, 165, 'kill signal', 15, { tone: 'error' }),
		note: T(500, 350, 'checks body cells for signs of trouble', 16, { bold: false }),
		note2: T(500, 380, 'no earlier meeting with the germ needed', 16, { tone: 'accent' })
	};
	for (let i = 0; i < 6; i++) {
		const a = (i / 6) * Math.PI * 2;
		out[`v${i}`] = circle(380 + 38 * Math.cos(a), 190 + 38 * Math.sin(a), 6, {
			tone: 'error',
			filled: true
		});
	}
	return out;
}

// ── Step 7: interferons ────────────────────────────────────────────────────
function interferon(): Entities {
	const out: Entities = { ...rings(3, true) };
	const xs = [380, 520, 660];
	const ys = [100, 210, 320];
	ys.forEach((y, r) =>
		xs.forEach((x, c) => {
			const mid = r === 1 && c === 1;
			out[`c${r}${c}`] = circle(x, y, 42, {
				tone: mid ? 'error' : 'result',
				filled: !mid,
				dashed: mid
			});
			if (!mid) out[`g${r}${c}`] = T(x, y, 'guard up', 14, { tone: 'result' });
		})
	);
	out.midL = T(520, 210, 'infected', 15, { tone: 'error' });
	[
		[480, 210, 425, 210],
		[560, 210, 615, 210],
		[520, 170, 520, 145],
		[520, 250, 520, 275],
		[490, 180, 415, 128],
		[550, 180, 625, 128],
		[490, 240, 415, 292],
		[550, 240, 625, 292]
	].forEach(([a, b, c, d], i) => {
		out[`if${i}`] = segment(a!, b!, c!, d!, { arrow: 'end', width: 2.5, tone: 'unknown' });
	});
	out.note = T(520, 395, 'violet arrows: interferon warns the neighbours', 16, { tone: 'unknown' });
	return out;
}

// ── Step 8: inflammation ───────────────────────────────────────────────────
function inflammation(): Entities {
	const out: Entities = {
		wallT: segment(60, 110, 740, 110, { tone: 'error', width: 3 }),
		wallB1: segment(60, 190, 330, 190, { tone: 'error', width: 3 }),
		wallB2: segment(370, 190, 740, 190, { tone: 'error', width: 3 }),
		vesL: T(150, 85, 'a capillary, widened', 16, { tone: 'error' }),
		flow: arrow(80, 150, 200, 150, 'error', 2.5),
		tissue: T(620, 225, 'tissue', 15, { tone: 'muted', bold: false }),
		mast: circle(130, 300, 34, { tone: 'accent' }),
		mastL: T(130, 355, 'mast cell', 15, { tone: 'accent' }),
		hist: arrow(170, 285, 300, 215, 'accent', 2.5),
		histL: T(215, 240, 'histamine', 15, { tone: 'accent', anchor: 'end' }),
		fluid: arrow(420, 195, 440, 250, 'blue', 2.5),
		fluidL: T(450, 270, 'fluid leaks: swelling', 15, { tone: 'blue', anchor: 'start' }),
		box: panel(
			470,
			300,
			300,
			['redness and heat: more blood', 'swelling: leaked fluid', 'pain: pressure and chemicals'],
			{
				size: 15,
				lineH: 30
			}
		)
	};
	for (let i = 0; i < 5; i++)
		out[`gr${i}`] = circle(116 + (i % 3) * 14, 290 + Math.floor(i / 3) * 18, 4, {
			tone: 'accent',
			filled: true
		});
	// neutrophils squeezing out through the gap
	out.n1 = circle(280, 150, 16, { tone: 'given', filled: true });
	out.n2 = circle(350, 195, 14, { tone: 'given', filled: true });
	out.n3 = circle(345, 250, 16, { tone: 'given', filled: true });
	out.nL = T(250, 400, 'neutrophils squeeze out towards the germs', 15, { tone: 'given' });
	out.bug1 = circle(300, 345, 6, { tone: 'error', filled: true });
	out.bug2 = circle(390, 330, 6, { tone: 'error', filled: true });
	return out;
}

// ── Step 9: fever as a thermostat ──────────────────────────────────────────
const G: Frame = { x: 100, y: 90, w: 580, h: 230, xmin: 0, xmax: 10, ymin: 36, ymax: 40 };
const setPoint = (t: number) => (t >= 1 && t < 6 ? 39 : 37);
function bodyTemp(): number[] {
	const out: number[] = [];
	let y = 37;
	const dt = 0.05;
	for (let t = 0; t <= 10 + 1e-9; t += dt) {
		out.push(Math.round(t * 100) / 100, Math.round(y * 1000) / 1000);
		y += (setPoint(t) - y) * 0.9 * dt;
	}
	return out;
}
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
function thermostat(): Entities {
	return {
		ax: axes(G, { xstep: 1, ystep: 1, xlabel: 'hours', ylabel: 'temperature (°C)' }),
		sp: plot(G, [0, 37, 1, 37, 1, 39, 6, 39, 6, 37, 10, 37], {
			tone: 'unknown',
			width: 2.5,
			dashed: true
		}),
		spL: T(sxG(3.5), syG(39) - 20, 'brain’s set point', 15, { tone: 'unknown' }),
		bt: plot(G, bodyTemp(), { tone: 'error', width: 3.5 }),
		btL: T(sxG(8.6), syG(37.5) - 22, 'body', 15, { tone: 'error' }),
		shiv: T(sxG(2.6), syG(37.2), 'shivering, feels cold', 15, { tone: 'blue', anchor: 'start' }),
		sweat: T(sxG(6.2), syG(39.45), 'sweating, feels hot', 15, { tone: 'accent', anchor: 'start' }),
		note: T(400, 410, 'Germs and immune chemicals reset the hypothalamus higher', 16, {
			bold: false
		})
	};
}

// ── Step 10: help or hurt ──────────────────────────────────────────────────
function verdict(): Entities {
	return {
		t: table(
			60,
			60,
			[
				['How a fever can help', 'What it costs'],
				['slows the growth of some germs', 'uses a lot of energy'],
				['speeds up some immune cells', 'loses water: drink fluids'],
				['in lizards: warmer = more survive', 'very high fever can harm'],
				['evidence in people: real but limited', 'it feels miserable']
			],
			{ colW: [340, 340], rowH: 52, size: 16 }
		),
		note: T(400, 355, 'Fever is usually a defence, not the disease itself', 18, { tone: 'result' }),
		note2: T(400, 395, 'Fever medicines mainly make you more comfortable', 16, { bold: false })
	};
}

const lesson: LessonInput = {
	id: 'innate-immunity',
	title: 'Innate immunity: the first responders',
	summary:
		'Does a fever help you or hurt you? Meet the defences you were born with: skin and mucus, acid and tears, white cells that swallow germs, killer cells, warning chemicals, inflammation and fever.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['bodys-defences', 'blood-in-detail'],
	metrics: [
		{ key: 'barrier', label: 'Barrier' },
		{ key: 'temp', label: 'Temperature' }
	],
	goals: [
		{ text: 'Name the four kinds of innate barrier', step: 2 },
		{ text: 'Describe how phagocytes and natural killer cells work', step: 6 },
		{ text: 'Explain how interferons protect neighbouring cells', step: 7 },
		{ text: 'Explain inflammation and fever as part of innate defence', step: 9 },
		{ text: 'Weigh the evidence on whether fever helps', step: 10 }
	],
	steps: [
		{
			short: 'Help or hurt?',
			chapter: 'problem',
			title: 'A fever of 38.5 °C',
			body: [
				'You catch a bug and your temperature climbs from about 37 °C to 38.5 °C. You ache and shiver, then sweat. Many people reach for a tablet to bring it down at once.',
				'But who is raising your temperature: the germ, or your own body? <b>Does a fever help you or hurt you?</b>'
			],
			changes: ['+ a thermometer at 38.5 °C', '+ two possible answers'],
			metrics: { barrier: '?', temp: '38.5 °C' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Four barriers',
			chapter: 'explore',
			title: 'Defences you were born with',
			body: [
				'Long before your body learns to recognise a particular germ, a general defence is already working against all of them. Because you are born with it, it is called <b>innate immunity</b> (<i>innate</i> = inborn). It acts within minutes to hours.',
				'NCERT sorts it into four <b>barriers</b>, from the outside in: <b>physical</b>, <b>physiological</b>, <b>cellular</b> and <b>cytokine</b>. A germ must get past each one.'
			],
			changes: [
				'− thermometer',
				'+ four rings: the four barriers',
				'+ a germ arriving from outside'
			],
			metrics: { barrier: 'four kinds', temp: '?' },
			scene: { entities: rings(-1, false) }
		},
		{
			short: 'Physical',
			chapter: 'explore',
			title: 'Walls and flypaper',
			body: [
				'Your <b>skin</b> is the main wall. Its outer layers are dead, tough cells that most microbes cannot get through, which is why germs so often get in through a cut.',
				'Openings like the airways, gut and urinary and genital tracts are lined with <b>mucus</b>, a sticky layer that traps microbes. In the airways, tiny beating hairs called <b>cilia</b> sweep the dirty mucus up to the throat, to be swallowed or coughed out.'
			],
			changes: [
				'~ rings shrink to the left, outer ring lit',
				'+ skin with germs stuck on top',
				'+ airway lining with mucus and cilia'
			],
			metrics: { barrier: 'physical', temp: '?' },
			scene: { entities: physical() }
		},
		{
			short: 'Physiological',
			chapter: 'explore',
			title: 'Acid, tears and spit',
			body: [
				'The second barrier is chemistry. <b>Stomach acid</b>, at about pH 2, kills most microbes swallowed with food. <b>Tears</b> and <b>saliva</b> wash surfaces and contain <b>lysozyme</b>, an enzyme that breaks down the cell walls of many bacteria.',
				'NCERT calls these <b>physiological barriers</b>: body fluids that make life hard for germs. Alexander Fleming discovered lysozyme in 1922, a few years before penicillin.'
			],
			changes: [
				'~ second ring lit',
				'+ list of chemical defences',
				'+ a bacterium with its wall highlighted'
			],
			metrics: { barrier: 'physiological', temp: '?' },
			scene: { entities: physiological() }
		},
		{
			short: 'Cells that eat',
			chapter: 'explore',
			title: 'White cells that swallow germs',
			body: [
				'Germs that get inside meet the <b>phagocytes</b> (<i>phago</i> = eat, <i>cyte</i> = cell). They reach round a microbe, wrap it in a bubble of membrane and digest it. This is <b>phagocytosis</b>.',
				'<b>Neutrophils</b> are the most common white cells, about 60–65 % of them, and arrive first; pus is mostly dead neutrophils. <b>Monocytes</b> leave the blood and grow into large <b>macrophages</b> (“big eaters”) that patrol the tissues.'
			],
			changes: [
				'~ third ring lit',
				'+ a phagocyte reaching for a bacterium',
				'+ the same cell after swallowing it'
			],
			metrics: { barrier: 'cellular', temp: '?' },
			scene: { entities: cellular() }
		},
		{
			short: 'Killer cells',
			chapter: 'explore',
			title: 'Natural killer cells',
			body: [
				'Some germs, especially viruses, hide <i>inside</i> your own cells, where phagocytes cannot see them. <b>Natural killer (NK) cells</b>, a kind of lymphocyte, check body cells for signs of trouble and order sick ones to die, taking the virus with them.',
				'They also attack some cancer cells. “Natural” means they need no earlier meeting with that germ: they are part of the innate defence.'
			],
			changes: [
				'− phagocytes',
				'+ an infected cell',
				'+ a natural killer cell sending a kill signal'
			],
			metrics: { barrier: 'cellular', temp: '?' },
			scene: { entities: natKiller() }
		},
		{
			short: 'Interferons',
			chapter: 'explore',
			title: 'A warning to the neighbours',
			body: [
				'A cell infected by a virus is often doomed, but before it dies it releases small proteins called <b>interferons</b>. They reach the cells around it and switch on defences that make it harder for the virus to multiply there.',
				'Proteins that cells use to signal to each other are called <b>cytokines</b>, so this is the <b>cytokine barrier</b>. Interferons get their name because they “interfere” with viruses.'
			],
			changes: [
				'− NK cell',
				'~ innermost ring lit',
				'+ a grid of cells; the infected one warns its neighbours'
			],
			metrics: { barrier: 'cytokine', temp: '?' },
			scene: { entities: interferon() }
		},
		{
			short: 'Inflammation',
			chapter: 'explore',
			title: 'Why a cut goes red, hot and swollen',
			body: [
				'When tissue is damaged, <b>mast cells</b> release <b>histamine</b> and other signals. Nearby capillaries widen, bringing more blood (redness and heat), and become leaky, so fluid seeps out (swelling). Pressure and chemicals make it hurt.',
				'The leaky walls let <b>neutrophils</b> squeeze out of the blood towards the germs. This whole response is <b>inflammation</b>. It is uncomfortable, but it is the delivery route for your defenders.'
			],
			changes: [
				'− cell grid and rings',
				'+ a widened, leaky capillary',
				'+ histamine from a mast cell',
				'+ neutrophils leaving the blood'
			],
			metrics: { barrier: 'cellular', temp: '?' },
			scene: { entities: inflammation() }
		},
		{
			short: 'Fever',
			chapter: 'derive',
			title: 'Fever: the thermostat is turned up',
			body: [
				'Fever is not the germ heating you. Germ products and immune signals (cytokines such as interleukin-1) reach the <b>hypothalamus</b>, the brain’s thermostat, and raise its <b>set point</b>, say from 37 to 39 °C.',
				'Now your normal 37 °C feels too cold, so you shiver and feel chilly while the body heats up. When the set point drops back, you are suddenly too hot, and you sweat. The fever has “broken”.'
			],
			changes: [
				'− capillary',
				'+ the set point (dashed) jumps up and later falls',
				'+ body temperature following it, with a lag'
			],
			metrics: { barrier: 'whole body', temp: '37 → 39 → 37 °C' },
			scene: { entities: thermostat() }
		},
		{
			short: 'So does it help?',
			chapter: 'insight',
			title: 'So, help or hurt?',
			body: [
				'Your body spends a lot of energy to make a fever, which hints that it is useful. In a classic 1975 experiment, infected desert lizards kept in warmer cages survived better than those kept cooler. In people, a moderate fever slows some germs and speeds up some immune responses, though the human evidence is more limited.',
				'So a fever is usually <b>a defence, not the disease</b>. Fever medicines mainly make you more comfortable.'
			],
			callout: {
				kind: 'warn',
				text: 'See a doctor for a very high fever, a fever lasting more than about three days, any fever in a baby under three months, or a fever with a stiff neck, confusion, a rash or trouble breathing.'
			},
			changes: ['− graph', '+ a table: how fever helps and what it costs'],
			metrics: { barrier: 'whole body', temp: 'usually a helper' },
			scene: { entities: verdict() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Innate immunity</b>: inborn, fast, works against all germs alike.</li><li><b>Physical</b>: skin, mucus, cilia. <b>Physiological</b>: stomach acid, tears and saliva (lysozyme).</li><li><b>Cellular</b>: <b>phagocytes</b> (neutrophils, monocytes → macrophages) swallow germs; <b>NK cells</b> kill infected and some cancer cells.</li><li><b>Cytokine</b>: <b>interferons</b> from virus-infected cells protect their neighbours.</li><li><b>Inflammation</b>: histamine widens and opens capillaries. <b>Fever</b>: a raised hypothalamic set point.</li></ul>',
				'So what: a mild fever and a swollen cut are signs your defences are working; very high or lasting ones are a reason to see a doctor.'
			],
			callout: { kind: 'next', text: 'Next: the defences that learn, antibodies and T cells.' },
			changes: ['− table', '+ the four rings again'],
			metrics: { barrier: 'four kinds', temp: 'usually a helper' },
			scene: { entities: rings(-1, false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'At the start of a fever, a child is shivering under a blanket though their temperature is already 38 °C. Why?',
			choices: [
				{ text: 'The germ is making the child’s body cold' },
				{
					text: 'The brain’s set point is now higher, so 38 °C still feels too cold',
					correct: true
				},
				{ text: 'The fever has broken and the body is cooling down' }
			],
			explain:
				'Shivering heats the body up towards the new, higher set point; sweating comes when the set point drops.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a physiological barrier, in NCERT’s terms?',
			choices: [
				{ text: 'The outer dead layers of the skin' },
				{ text: 'Neutrophils in the blood' },
				{ text: 'Interferons from infected cells' },
				{ text: 'Acid in the stomach', correct: true }
			],
			explain:
				'Physiological barriers are body fluids and chemistry: stomach acid, saliva and tears.'
		},
		{
			kind: 'choice',
			question: 'A cell infected with a virus releases interferons. Who benefits most?',
			choices: [
				{ text: 'The neighbouring cells that are not yet infected', correct: true },
				{ text: 'The infected cell itself, which is cured' },
				{ text: 'The virus, which spreads faster' }
			],
			explain: 'Interferons put nearby cells on guard so the virus struggles to multiply in them.'
		},
		{
			kind: 'choice',
			question: 'Thick yellow pus collects in an infected cut. What is it mostly made of?',
			choices: [
				{ text: 'Dead bacteria only' },
				{ text: 'Antibodies' },
				{ text: 'Dead neutrophils, along with germs and fluid', correct: true }
			],
			explain:
				'Neutrophils rush to the site, swallow germs and die in large numbers, forming much of the pus.'
		}
	]
};

export default lesson;
