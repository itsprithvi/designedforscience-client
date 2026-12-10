import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline } from '@dfs/kit-bio-2d';
import { axes, card, panel, plot, polygon, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `stress-hormones`.
 * Facts: NCERT Class 11 ch. 19: one adrenal gland on the anterior (top)
 * part of each kidney; central adrenal medulla and outer adrenal cortex.
 * Medulla: adrenaline (epinephrine) and noradrenaline (norepinephrine),
 * catecholamines, secreted rapidly in response to stress and emergencies
 * ("emergency hormones", fight or flight): alertness, pupil dilation,
 * piloerection, sweating, faster and stronger heartbeat, faster breathing,
 * glycogen breakdown → more blood glucose, breakdown of lipids and proteins.
 * Cortex: zona glomerulosa (outer), zona fasciculata (middle), zona
 * reticularis (inner); glucocorticoids (cortisol: gluconeogenesis,
 * anti-inflammatory, suppresses immune responses), mineralocorticoids
 * (aldosterone: Na⁺ and water reabsorption, K⁺ excretion, blood pressure),
 * small amounts of androgens. Underproduction → Addison's disease.
 * Guyton & Hall / Campbell: the medulla is stimulated directly by
 * sympathetic preganglionic fibres; noradrenaline is also the transmitter of
 * most sympathetic nerve endings; CRH → ACTH → cortisol, with negative
 * feedback; cortisol is highest around waking; too much cortisol for long
 * → Cushing's syndrome. Arrector pili: smooth muscle on each hair follicle,
 * contracted by sympathetic nerves (cold, fear); erects hairs in furry
 * mammals (insulation, looking bigger).
 * Built from generic shapes: the skin and hair section, the kidney and
 * adrenal section, the spinal cord and nerve, and the two-speed plot
 * (schematic). Body: kit bodyOutline.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone = 'ink',
	width = 2.5,
	o: Record<string, unknown> = {}
) => segment(x1, y1, x2, y2, { arrow: 'end', width, tone, ...o });
const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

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

const NERVE: Tone = 'given';
const MUSCLE: Tone = 'error';
const r1 = (v: number) => Math.round(v * 10) / 10;

// ── Steps 1 and 5: skin, hair and the arrector pili muscle ──────────────────
/** raised 0 (hair lying flat) → 1 (muscle contracted, hair upright, bump). */
function skin(raised: number, o: { labels?: boolean; nerve?: boolean } = {}): Entities {
	const th = ((35 + 40 * raised) * Math.PI) / 180;
	const P: [number, number] = [430, 165];
	const L = 190;
	const dx = Math.cos(th);
	const dy = Math.sin(th);
	const base: [number, number] = [P[0] - L * dx, P[1] + L * dy];
	const tip: [number, number] = [P[0] + 140 * dx, P[1] - 140 * dy];
	const m: [number, number] = [P[0] - 0.6 * L * dx, P[1] + 0.6 * L * dy];
	const A: [number, number] = [560, 200];
	const bump = 18 * raised;
	const xs = [40, 200, 330, 380, 430, 480, 530, 660, 760];
	const top: [number, number][] = xs.map((x) => {
		const d = Math.abs(x - 430);
		return [x, r1(150 - (d < 110 ? bump * (1 - d / 110) : 0))];
	});
	const out: Entities = {
		epi: polygon(
			[
				...top.flat(),
				...top
					.slice()
					.reverse()
					.flatMap(([x, y]) => [x, y + 30])
			],
			{
				tone: 'teal',
				fill: 0.25,
				width: 2
			}
		),
		derm: polygon([40, 180, 760, 180, 760, 400, 40, 400], {
			tone: 'accent',
			fill: 0.05,
			width: 1.5
		}),
		fol: polygon(
			[
				r1(P[0] - 9 * dy),
				r1(P[1] - 9 * dx),
				r1(base[0] - 14 * dy),
				r1(base[1] - 14 * dx),
				r1(base[0] + 14 * dy),
				r1(base[1] + 14 * dx),
				r1(P[0] + 9 * dy),
				r1(P[1] + 9 * dx)
			],
			{ tone: 'muted', fill: 0.2, width: 2 }
		),
		hair: segment(r1(base[0]), r1(base[1]), r1(tip[0]), r1(tip[1]), { tone: 'ink', width: 4 }),
		mus: segment(r1(m[0]), r1(m[1]), A[0], A[1], { tone: MUSCLE, width: 7 + 5 * raised })
	};
	if (o.labels) {
		out.hairT = T(r1(tip[0]) + 12, r1(tip[1]) + 10, 'hair', 16, { anchor: 'start' });
		out.surfT = T(50, 125, 'skin surface', 15, { anchor: 'start', tone: 'teal' });
		out.folT = T(90, 300, 'hair follicle', 16, { anchor: 'start' });
		out.folL = lead(190, 300, r1(base[0] + 0.3 * L * dx) - 8, r1(base[1] - 0.3 * L * dy));
		out.musT = T(600, 270, 'arrector pili muscle', 16, { anchor: 'start', tone: MUSCLE });
		out.musL = lead(640, 255, 530, r1(m[1] + ((530 - m[0]) / (A[0] - m[0])) * (A[1] - m[1])));
	}
	if (o.nerve) {
		out.nerve = polygon(
			[760, 360, 650, 330, 560, 300, r1((m[0] + A[0]) / 2), r1((m[1] + A[1]) / 2 + 6)],
			{
				open: true,
				tone: NERVE,
				width: 3
			}
		);
		out.nerveT = T(760, 385, 'sympathetic nerve', 15, { anchor: 'end', tone: NERVE });
		out.bumpT = T(290, 95, 'the “goosebump”', 17, { tone: 'teal' });
		out.bumpL = lead(330, 108, 395, 135);
	}
	return out;
}

// ── Steps 2, 3 and 6: kidney and adrenal section ────────────────────────────
function kidney(): Entities {
	const pts: number[] = [];
	for (let i = 0; i < 32; i++) {
		const a = (i / 32) * Math.PI * 2;
		const notch = Math.cos(a) > 0.8 ? 0.65 : 1;
		pts.push(r1(130 + 70 * Math.cos(a) * notch), r1(290 + 105 * Math.sin(a)));
	}
	return {
		kid: polygon(pts, { tone: 'blue', fill: 0.15, width: 2 }),
		kidT: T(130, 420, 'kidney', 16, { tone: 'blue' }),
		adr: polygon([80, 192, 105, 150, 135, 128, 165, 152, 185, 194, 130, 186], {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		adrT: T(130, 105, 'adrenal gland', 16, { tone: 'given' })
	};
}

function section(
	cx: number,
	o: { zones?: boolean; hiMedulla?: boolean; hiCortex?: boolean } = {}
): Entities {
	const cy = 235;
	const cort: Tone = 'given';
	const out: Entities = {
		cortex: polygon(oval(cx, cy, 170, 110), {
			tone: cort,
			fill: o.hiMedulla ? 0.08 : 0.3,
			width: 2.5
		}),
		medulla: polygon(oval(cx, cy, 80, 45), {
			tone: 'accent',
			fill: o.hiCortex ? 0.1 : 0.45,
			width: 2
		})
	};
	if (o.zones) {
		out.z1 = polygon(oval(cx, cy, 155, 97), { tone: cort, fill: 0, width: 1.5, dashed: true });
		out.z2 = polygon(oval(cx, cy, 105, 62), { tone: cort, fill: 0, width: 1.5, dashed: true });
	}
	return out;
}

function sectionLabels(cx: number): Entities {
	return {
		cT: T(cx, 100, 'adrenal cortex: outer layer', 16, { tone: 'given' }),
		mT: T(cx, 235, 'medulla', 16, { tone: 'accent' }),
		mT2: T(cx, 375, 'adrenal medulla: the core', 16, { tone: 'accent' })
	};
}

function whereStep(): Entities {
	return {
		...kidney(),
		...section(540),
		...sectionLabels(540),
		z1: segment(185, 160, 432, 150, { tone: 'muted', width: 1.2, dashed: true }),
		z2: segment(170, 190, 432, 320, { tone: 'muted', width: 1.2, dashed: true })
	};
}

function medullaStep(): Entities {
	return {
		...section(500, { hiMedulla: true }),
		cT: T(500, 100, 'adrenal cortex', 16, { tone: 'muted' }),
		mT: T(500, 235, 'medulla', 16, { tone: 'accent' }),
		cord: polygon([60, 40, 110, 40, 110, 410, 60, 410], { tone: NERVE, fill: 0.15, width: 2 }),
		cordT: T(85, 430 - 5, 'spinal cord', 15, { tone: NERVE }),
		nerve: polygon([110, 160, 260, 190, 380, 225, 440, 232], {
			open: true,
			tone: NERVE,
			width: 3.5
		}),
		nerveT: T(150, 145, 'sympathetic nerve', 15, { anchor: 'start', tone: NERVE }),
		vessel: polygon([440, 380, 760, 380, 760, 410, 440, 410], {
			tone: 'error',
			fill: 0.15,
			width: 2
		}),
		vesselT: T(600, 430 - 5, 'blood leaving the gland', 15, { tone: 'error' }),
		out1: arrow(520, 270, 560, 375, 'accent', 2.5),
		out2: arrow(470, 272, 500, 375, 'accent', 2.5),
		hT: T(700, 300, 'adrenaline,', 16, { tone: 'accent' }),
		hT2: T(700, 322, 'noradrenaline', 16, { tone: 'accent' }),
		fast: T(700, 60, 'within seconds', 17, { tone: 'accent' })
	};
}

function cortexStep(): Entities {
	const cx = 290;
	const z = (y: number, a: string, b: string, ly: number, tx: number): Entities => ({
		[`n${y}`]: T(500, ly, a, 16, { anchor: 'start', tone: 'given' }),
		[`h${y}`]: T(500, ly + 22, b, 15, { anchor: 'start', bold: false }),
		[`p${y}`]: lead(495, ly + 8, tx, y)
	});
	return {
		...section(cx, { zones: true, hiCortex: true }),
		mT: T(cx, 235, 'medulla', 15, { tone: 'muted' }),
		...z(141, 'outer: zona glomerulosa', 'aldosterone: salt and water', 60, cx + 70),
		...z(185, 'middle: zona fasciculata', 'cortisol: glucose, stress', 150, cx + 105),
		...z(222, 'inner: zona reticularis', 'small amounts of androgens', 240, cx + 95),
		chain: T(290, 395, 'hypothalamus (CRH) → pituitary (ACTH) → cortex', 15, { tone: 'muted' })
	};
}

// ── Step 4: fight or flight around the body ─────────────────────────────────
function fightFlight(): Entities {
	const rows: [string, [number, number]][] = [
		['pupils widen: more light in', [205, 48]],
		['airways widen, breathing quickens', [216, 118]],
		['heart beats faster and harder', [212, 142]],
		['liver releases glucose', [192, 172]],
		['sweating; hairs stand up', [276, 193]],
		['digestion slows down', [214, 219]],
		['more blood to the muscles', [226, 330]]
	];
	const ys = [50, 100, 145, 190, 235, 280, 330];
	const out: Entities = {
		body: bodyOutline(200, 225, {
			show: ['body', 'brain', 'lungs', 'heart', 'liver', 'intestines']
		})
	};
	rows.forEach(([t, [x, y]], i) => {
		out[`t${i}`] = T(345, ys[i]!, t, 16, { anchor: 'start' });
		out[`l${i}`] = lead(340, ys[i]!, x, y);
	});
	out.src = T(560, 400, 'adrenaline + sympathetic nerves', 16, { tone: 'accent' });
	return out;
}

// ── Step 7: two speeds (schematic) ──────────────────────────────────────────
const F: Frame = { x: 90, y: 60, w: 420, h: 290, xmin: 0, xmax: 60, ymin: 0, ymax: 1.1 };

function twoSpeeds(): Entities {
	return {
		ax: axes(F, { xstep: 15, ystep: 2, xlabel: 'minutes after a sudden fright', ylabel: 'level' }),
		adr: plot(
			F,
			[0, 0.05, 0.3, 0.8, 1, 1, 2, 0.85, 4, 0.5, 8, 0.25, 15, 0.12, 30, 0.07, 60, 0.05],
			{ tone: 'accent', width: 3 }
		),
		cort: plot(F, [0, 0.2, 3, 0.25, 8, 0.5, 15, 0.8, 25, 0.9, 35, 0.75, 45, 0.5, 60, 0.3], {
			tone: 'given',
			width: 3,
			dashed: true
		}),
		adrT: T(140, 75, 'adrenaline: seconds', 16, { anchor: 'start', tone: 'accent' }),
		cortT: T(330, 95, 'cortisol: minutes', 16, { anchor: 'start', tone: 'given' }),
		note: T(300, 420, 'schematic shapes, not measurements', 15, { tone: 'muted', bold: false }),
		c1: card(655, 90, 'hypothalamus', { w: 190, h: 42, tone: 'unknown', size: 16 }),
		a1: arrow(655, 112, 655, 150, 'unknown', 2.5),
		a1T: T(668, 131, 'CRH', 15, { anchor: 'start', tone: 'unknown' }),
		c2: card(655, 175, 'pituitary', { w: 190, h: 42, tone: 'accent', size: 16 }),
		a2: arrow(655, 197, 655, 235, 'accent', 2.5),
		a2T: T(668, 216, 'ACTH', 15, { anchor: 'start', tone: 'accent' }),
		c3: card(655, 260, 'adrenal cortex', { w: 190, h: 42, tone: 'given', size: 16 }),
		a3: arrow(655, 282, 655, 320, 'given', 2.5),
		c4: T(655, 340, 'cortisol', 16, { tone: 'given' }),
		fb: polygon([615, 345, 545, 345, 545, 175], {
			open: true,
			tone: 'error',
			width: 2,
			dashed: true
		}),
		fbA: arrow(545, 175, 558, 175, 'error', 2),
		fbT: T(535, 300, '−', 24, { tone: 'error', anchor: 'end' })
	};
}

// ── Step 8: short bursts and long-term stress ───────────────────────────────
function longTerm(): Entities {
	return {
		p1: panel(
			40,
			70,
			340,
			[
				'more glucose for muscles and brain',
				'sharper alertness',
				'swelling and pain damped down',
				'blood pressure held up'
			],
			{
				title: 'A short burst: useful',
				size: 16,
				lineH: 34
			}
		),
		p2: panel(
			420,
			70,
			340,
			[
				'blood glucose stays raised',
				'some immune responses weaken',
				'sleep can be disturbed',
				'blood pressure can rise'
			],
			{
				title: 'Raised for months: may',
				size: 16,
				lineH: 34
			}
		),
		cu: T(230, 330, 'far too much cortisol:', 16, { tone: 'error' }),
		cu2: T(230, 355, 'Cushing’s syndrome', 16, { tone: 'error', bold: false }),
		ad: T(570, 330, 'far too little:', 16, { tone: 'blue' }),
		ad2: T(570, 355, 'Addison’s disease', 16, { tone: 'blue', bold: false })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...section(260, { zones: true }),
		mT: T(260, 235, 'medulla', 15, { tone: 'accent' }),
		cT: T(260, 100, 'cortex', 16, { tone: 'given' }),
		p: panel(
			470,
			90,
			310,
			[
				'medulla: adrenaline, noradrenaline',
				'cortex: cortisol, aldosterone',
				'nerves: seconds; ACTH: minutes',
				'goosebumps: arrector pili'
			],
			{
				title: 'The adrenal gland',
				size: 15,
				lineH: 32
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'stress-hormones',
	title: 'Adrenaline, cortisol and goosebumps',
	summary:
		'Why do you get goosebumps when you are scared, not just when you are cold? Open the adrenal gland, follow adrenaline and cortisol through a fright, and see what stress hormones do in a moment and over months.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['endocrine-glands'],
	metrics: [
		{ key: 'hormone', label: 'Hormone' },
		{ key: 'speed', label: 'How fast' }
	],
	goals: [
		{ text: 'Locate the adrenal glands and tell the cortex from the medulla', step: 2 },
		{ text: 'Explain how sympathetic nerves trigger adrenaline release', step: 3 },
		{ text: 'List the fight-or-flight effects of adrenaline', step: 4 },
		{ text: 'Explain goosebumps with the arrector pili muscles', step: 5 },
		{ text: 'Name the cortex hormones and their jobs', step: 6 },
		{ text: 'Compare the speed of adrenaline and cortisol responses', step: 7 }
	],
	steps: [
		{
			short: 'Scared stiff',
			chapter: 'problem',
			title: 'Why does fear give you goosebumps?',
			body: [
				'A sudden noise in a dark house, a near-miss on the road, a horror film: your heart thumps, your mouth goes dry, and the skin on your arms prickles into tiny bumps as the hairs rise.',
				'Goosebumps make sense in the cold, perhaps. But what has fear to do with the hairs on your arm?'
			],
			changes: [
				'+ a section through skin: a hair lying at a slant in its follicle',
				'+ a small muscle beside it'
			],
			metrics: { hormone: '?', speed: '?' },
			scene: {
				entities: { ...skin(0, { labels: true }), q: T(640, 60, '?', 40, { tone: 'unknown' }) }
			}
		},
		{
			short: 'Two glands in one',
			chapter: 'explore',
			title: 'The adrenal gland: a gland inside a gland',
			body: [
				'On top of each kidney sits an <b>adrenal gland</b> (<i>ad</i>, near; <i>renal</i>, kidney), about the size of the top joint of your thumb.',
				'Cut one open and you find two different tissues. The outer layer, the <b>adrenal cortex</b> (cortex, bark), makes steroid hormones. The core, the <b>adrenal medulla</b> (medulla, marrow), makes adrenaline. They work so differently that they are best thought of as two glands.'
			],
			changes: [
				'− skin',
				'+ a kidney with its adrenal gland',
				'+ a zoomed section: cortex outside, medulla inside'
			],
			metrics: { hormone: '?', speed: '?' },
			scene: { entities: whereStep() }
		},
		{
			short: 'The medulla',
			chapter: 'explore',
			title: 'A gland wired to the nervous system',
			body: [
				'The medulla is wired straight to the nervous system. When the brain senses danger, <b>sympathetic nerves</b> (the “fight or flight” half of the autonomic, or automatic, nervous system) run from the spinal cord to the medulla and trigger it directly.',
				'Within seconds it pours <b>adrenaline</b> (epinephrine) and some <b>noradrenaline</b> (norepinephrine) into the blood. Noradrenaline is also the chemical that most sympathetic nerve endings release, so nerves and hormone act together.'
			],
			changes: [
				'− kidney',
				'+ spinal cord and a sympathetic nerve to the medulla',
				'+ adrenaline and noradrenaline leaving in the blood'
			],
			metrics: { hormone: 'adrenaline', speed: 'seconds' },
			scene: { entities: medullaStep() }
		},
		{
			short: 'Fight or flight',
			chapter: 'explore',
			title: 'The whole body gets ready',
			body: [
				'Adrenaline and the sympathetic nerves prepare the body to fight or run. The pupils widen; the airways widen and breathing quickens; the heart beats faster and harder; the liver breaks down glycogen and releases glucose; blood is sent towards the muscles and away from the gut, so digestion slows.',
				'You sweat, and the hairs on your skin rise. Every change makes fuel, oxygen or information easier to get.'
			],
			callout: {
				kind: 'insight',
				text: 'A dry mouth before a speech is part of this: digestion, saliva included, is turned down while the body prepares for action.'
			},
			changes: ['− section', '+ a body with the main fight-or-flight changes labelled'],
			metrics: { hormone: 'adrenaline', speed: 'seconds' },
			scene: { entities: fightFlight() }
		},
		{
			short: 'Goosebumps',
			chapter: 'insight',
			title: 'A tiny muscle on every hair',
			body: [
				'Each hair has a tiny muscle, the <b>arrector pili</b> (“hair raiser”), running from the side of its follicle to the skin above. Sympathetic nerves make it contract, in cold and in fear alike. The hair is pulled upright and the skin around it bunches into a bump.',
				'In a furry animal this matters: raised fur traps a thicker layer of warm air, and makes a frightened cat or a porcupine look bigger. We have lost most of our fur, but kept the reflex.'
			],
			changes: [
				'~ the muscle contracts and shortens',
				'~ the hair stands up; the skin bumps',
				'+ the sympathetic nerve to the muscle'
			],
			metrics: { hormone: 'nerves + adrenaline', speed: 'seconds' },
			scene: { entities: skin(1, { labels: true, nerve: true }) }
		},
		{
			short: 'The cortex',
			chapter: 'explore',
			title: 'Three layers, three kinds of steroid',
			body: [
				'The cortex has three layers. The outer layer makes <b>aldosterone</b>, which makes the kidneys keep sodium (and so water) and lose potassium, holding up blood volume and blood pressure. The middle layer makes <b>cortisol</b>, which raises blood glucose by making new glucose and damps down inflammation. The inner layer makes small amounts of male-type sex hormones (androgens).',
				'Cortisol is controlled by a chain you have met before: CRH from the hypothalamus, ACTH from the pituitary.'
			],
			changes: [
				'− body',
				'+ the adrenal section with the cortex in three layers',
				'+ each layer’s hormone'
			],
			metrics: { hormone: 'cortisol, aldosterone', speed: 'minutes' },
			scene: { entities: cortexStep() }
		},
		{
			short: 'Two speeds',
			chapter: 'derive',
			title: 'A sprint and a marathon',
			body: [
				'Adrenaline arrives in seconds because a nerve triggers it directly. Cortisol needs a chain of hormones, CRH then ACTH, each travelling in the blood, and then the cortex must make new cortisol; its level rises over many minutes.',
				'So adrenaline handles the first moments, and cortisol keeps fuel coming if the stress goes on. Cortisol then puts the brakes on CRH and ACTH: negative feedback again.'
			],
			callout: {
				kind: 'tip',
				text: 'Cortisol also has a daily rhythm unrelated to fright: it is usually highest around waking and lowest late in the evening.'
			},
			changes: [
				'− section',
				'+ schematic curves: adrenaline (fast) and cortisol (slow)',
				'+ the CRH → ACTH → cortisol chain with feedback'
			],
			metrics: { hormone: 'both', speed: 'seconds vs minutes' },
			scene: { entities: twoSpeeds() }
		},
		{
			short: 'Long-term stress',
			chapter: 'insight',
			title: 'Helpful in a burst, harmful if stuck on',
			body: [
				'These hormones are not villains. Without cortisol and aldosterone the body cannot cope with illness or even hold its blood pressure; a person whose cortex fails (<b>Addison’s disease</b>) becomes weak and exhausted, and needs the hormones replaced.',
				'Trouble comes when cortisol stays high for months. It can keep blood glucose up, weaken some immune responses, disturb sleep and raise blood pressure. Far too much, for example from a tumour or from high doses of cortisol-like medicines, causes <b>Cushing’s syndrome</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every illness during a stressful time is “caused by stress hormones”. Their long-term effects are real but modest and depend on many other factors; a doctor looks for other causes too.'
			},
			changes: ['− curves', '+ two panels: a short burst, and months of raised cortisol'],
			metrics: { hormone: 'cortisol', speed: 'months' },
			scene: { entities: longTerm() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>adrenal gland</b> sits on each kidney: an outer <b>cortex</b> and an inner <b>medulla</b>.</li><li>Sympathetic nerves trigger the medulla to release <b>adrenaline</b> and <b>noradrenaline</b> in seconds: fight or flight.</li><li>Goosebumps: sympathetic nerves contract the <b>arrector pili</b> muscles, in cold or fear.</li><li>The cortex makes <b>aldosterone</b> (salt and water), <b>cortisol</b> (glucose, inflammation) and small amounts of androgens; CRH → ACTH → cortisol works over minutes.</li><li>Too little cortisol: <b>Addison’s disease</b>; far too much: <b>Cushing’s syndrome</b>.</li></ul>',
				'Next time your heart races before an exam, you are feeling your adrenal medulla at work.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the reproductive systems, and how sperm and eggs are made.'
			},
			changes: ['− panels', '+ the adrenal section and its hormones, as a revision card'],
			metrics: { hormone: 'adrenaline, cortisol', speed: 'seconds, minutes' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You step out into a cold wind and get goosebumps. Which tissue does the work?',
			choices: [
				{ text: 'The sweat glands' },
				{ text: 'Tiny muscles attached to the hair follicles', correct: true },
				{ text: 'The adrenal cortex' },
				{ text: 'The hairs themselves, which are alive and stiffen' }
			],
			explain:
				'Sympathetic nerves contract the arrector pili muscles, which pull each hair upright and bunch the skin into bumps.'
		},
		{
			kind: 'choice',
			question:
				'Why can the adrenal medulla respond within seconds while cortisol takes many minutes?',
			choices: [
				{ text: 'Adrenaline is a smaller molecule, so blood carries it faster' },
				{
					text: 'The medulla is triggered directly by nerves; cortisol needs a chain of hormones',
					correct: true
				},
				{ text: 'Cortisol is made in the liver, far from the brain' }
			],
			explain:
				'Sympathetic nerves fire the medulla straight away, whereas cortisol waits on CRH, then ACTH, then new hormone being made.'
		},
		{
			kind: 'choice',
			question: 'Which of these is NOT a fight-or-flight effect of adrenaline?',
			choices: [
				{ text: 'Wider pupils' },
				{ text: 'Faster heartbeat' },
				{ text: 'Glucose released by the liver' },
				{ text: 'Faster digestion of a meal', correct: true }
			],
			explain:
				'Blood is diverted away from the gut, so digestion slows down during fight or flight.'
		},
		{
			kind: 'choice',
			question:
				'Aldosterone comes from which part of the adrenal gland, and what does it mainly do?',
			choices: [
				{ text: 'Cortex; makes the kidneys keep sodium and water', correct: true },
				{ text: 'Medulla; speeds up the heart' },
				{ text: 'Cortex; lowers blood glucose' }
			],
			explain:
				'Aldosterone, from the outer layer of the cortex, makes the kidneys reabsorb sodium and water, supporting blood pressure.'
		}
	]
};

export default lesson;
