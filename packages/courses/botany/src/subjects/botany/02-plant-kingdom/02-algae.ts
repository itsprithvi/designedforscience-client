import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, algae.
 * Colours: green algae `result`, brown algae `given` (amber-brown), red
 * algae `error`; water `blue`.
 *
 * Facts (NCERT Class 11 ch. 3, “Algae”): thalloid body; Chlorophyceae —
 * chlorophyll a, b, starch, cellulose walls (Chlamydomonas, Volvox,
 * Spirogyra, Chara); Phaeophyceae — chlorophyll a, c, fucoxanthin,
 * laminarin and mannitol, algin, mostly marine (Laminaria, Sargassum,
 * Fucus); Rhodophyceae — chlorophyll a, d, phycoerythrin, floridean starch,
 * mostly marine, also at great depths (Porphyra, Gracilaria, Gelidium).
 * “At least a half of the total carbon dioxide fixation on earth is carried
 * out by algae.” Agar from Gelidium and Gracilaria; algin from brown algae,
 * carrageen from red; Porphyra, Laminaria, Sargassum eaten; Chlorella a
 * protein-rich food supplement, used even by space travellers.
 * Light in water: red is absorbed within roughly the top ten metres;
 * blue and green reach deepest. Phycoerythrin absorbs green light, which
 * chlorophyll absorbs poorly.
 * Deepest known seaweed: a crustose coralline red alga at 268 m, Bahamas
 * (Littler et al., Science 1985).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const GREEN: Tone = 'result';
const BROWN: Tone = 'given';
const RED: Tone = 'error';

// ── Drawing helpers ─────────────────────────────────────────────────────────
function ell(cx: number, cy: number, rx: number, ry: number, n = 22): Pt[] {
	return Array.from({ length: n }, (_, i) => {
		const a = (i / n) * Math.PI * 2;
		return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt;
	});
}

/** A long wavy blade from base to tip, `w` wide at the middle. */
function blade(b: Pt, t: Pt, w: number, n = 12): Pt[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const side = (sgn: number): Pt[] =>
		Array.from({ length: n + 1 }, (_, i) => {
			const u = i / n;
			const half =
				(w / 2) * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (1 + 0.18 * Math.sin(u * 16));
			return [b[0] + dx * u + sgn * nx * half, b[1] + dy * u + sgn * ny * half] as Pt;
		});
	return [...side(1), ...side(-1).reverse().slice(1, -1)];
}

const place = (pts: Pt[], cx: number, by: number, k: number) =>
	pts.flatMap(([x, y]) => [cx + x * k, by + y * k]);

/** A kelp, base at (cx, by), about 340 × k tall. */
function kelp(id: string, cx: number, by: number, k: number, tone: Tone = BROWN): Entities {
	const out: Entities = {
		[`${id}hold`]: polygon(
			place(
				[
					[-34, 0],
					[-22, -14],
					[-8, -18],
					[8, -18],
					[22, -14],
					[34, 0],
					[18, -6],
					[0, -4],
					[-18, -6]
				],
				cx,
				by,
				k
			),
			{ tone, fill: 0.6, width: 1.5 }
		),
		[`${id}stipe`]: polygon(
			place(
				[
					[-4, -16],
					[-8, -90],
					[-3, -170],
					[3, -170],
					[0, -90],
					[4, -16]
				],
				cx,
				by,
				k
			),
			{ tone, fill: 0.6, width: 1.5 }
		)
	};
	const blades: [Pt, Pt][] = [
		[
			[-2, -150],
			[-80, -300]
		],
		[
			[0, -168],
			[-15, -340]
		],
		[
			[2, -160],
			[55, -330]
		],
		[
			[3, -130],
			[90, -260]
		]
	];
	blades.forEach(([b, t], i) => {
		out[`${id}b${i}`] = polygon(place(blade(b, t, 34), cx, by, k), { tone, fill: 0.4, width: 1.5 });
		const bx = b[0] + (t[0] - b[0]) * 0.12;
		const bly = b[1] + (t[1] - b[1]) * 0.12;
		out[`${id}bl${i}`] = polygon(place(ell(bx, bly, 9, 9, 12), cx, by, k), {
			tone,
			fill: 0.15,
			width: 1.4
		});
	});
	return out;
}

/** Spirogyra: a thread of cells, each with a spiral ribbon chloroplast. */
function spirogyra(id: string, x0: number, y: number, cells: number, w = 46, gap = 0): Entities {
	const out: Entities = {};
	const pieces = gap > 0 ? 2 : 1;
	const per = Math.ceil(cells / pieces);
	for (let p = 0; p < pieces; p++) {
		const n = Math.min(per, cells - p * per);
		const x = x0 + p * (per * w + gap);
		out[`${id}t${p}`] = rect(x, y - 16, n * w, 32, { tone: GREEN, fill: 0.08, width: 1.8 });
		for (let i = 1; i < n; i++)
			out[`${id}w${p}_${i}`] = segment(x + i * w, y - 16, x + i * w, y + 16, {
				tone: GREEN,
				width: 1.4
			});
		const pts: number[] = [];
		for (let i = 0; i <= n * 4; i++)
			pts.push(x + 4 + ((n * w - 8) * i) / (n * 4), y + (i % 2 ? 11 : -11));
		out[`${id}s${p}`] = polygon(pts, { tone: GREEN, open: true, width: 3 });
	}
	return out;
}

/** Chlamydomonas: one cell with two flagella, a cup-shaped chloroplast and an eyespot. */
function chlamy(id: string, cx: number, cy: number, k = 1): Entities {
	const P = (pts: Pt[]) => pts.flatMap(([x, y]) => [cx + x * k, cy + y * k]);
	const cup: Pt[] = [
		...Array.from({ length: 11 }, (_, i) => {
			const a = Math.PI * 0.15 + (i / 10) * Math.PI * 0.7;
			return [20 * Math.cos(a), 6 + 26 * Math.sin(a)] as Pt;
		}),
		...Array.from({ length: 11 }, (_, i) => {
			const a = Math.PI * 0.85 - (i / 10) * Math.PI * 0.7;
			return [13 * Math.cos(a), 6 + 15 * Math.sin(a)] as Pt;
		})
	];
	return {
		[`${id}body`]: polygon(P(ell(0, 6, 24, 32)), { tone: GREEN, fill: 0.12, width: 1.8 }),
		[`${id}cup`]: polygon(P(cup), { tone: GREEN, fill: 0.55, width: 1.2 }),
		[`${id}nuc`]: polygon(P(ell(0, 2, 7, 7, 12)), { tone: 'unknown', fill: 0.5, width: 1.2 }),
		[`${id}eye`]: counter(cx + 14 * k, cy - 8 * k, { r: 3.5 * k, tone: RED }),
		[`${id}f0`]: polygon(
			P([
				[-4, -25],
				[-14, -42],
				[-8, -58],
				[-20, -72]
			]),
			{ tone: 'ink', open: true, width: 1.5 }
		),
		[`${id}f1`]: polygon(
			P([
				[4, -25],
				[14, -42],
				[8, -58],
				[20, -72]
			]),
			{ tone: 'ink', open: true, width: 1.5 }
		)
	};
}

/** Volvox: a hollow ball of cells with daughter colonies inside. */
function volvox(id: string, cx: number, cy: number, r: number): Entities {
	const out: Entities = {
		[`${id}ball`]: polygon(
			ell(cx, cy, r, r, 30).flatMap((p) => p),
			{ tone: GREEN, fill: 0.08, width: 1.6 }
		)
	};
	for (let i = 0; i < 22; i++) {
		const a = (i / 22) * Math.PI * 2;
		out[`${id}c${i}`] = counter(cx + (r - 5) * Math.cos(a), cy + (r - 5) * Math.sin(a), {
			r: 3,
			tone: GREEN
		});
	}
	[
		[-0.3, -0.2],
		[0.32, 0.25]
	].forEach(([dx, dy], i) => {
		out[`${id}d${i}`] = polygon(
			ell(cx + dx! * r, cy + dy! * r, r * 0.22, r * 0.22, 14).flatMap((p) => p),
			{ tone: GREEN, fill: 0.45, width: 1.2 }
		);
	});
	return out;
}

// ── Step 1: agar ────────────────────────────────────────────────────────────
function agar(): Entities {
	const out: Entities = {
		dish: polygon(
			ell(210, 250, 120, 120, 36).flatMap((p) => p),
			{ tone: 'muted', fill: 0.05, width: 2.5 }
		),
		gel: polygon(
			ell(210, 250, 108, 108, 36).flatMap((p) => p),
			{ tone: BROWN, fill: 0.22, width: 1.2 }
		),
		dishL: text(210, 400, 'agar in a lab dish', { size: 17 }),
		plate: polygon(
			ell(570, 345, 130, 22, 30).flatMap((p) => p),
			{ tone: 'muted', fill: 0.1, width: 2 }
		),
		jelly: polygon([490, 340, 650, 340, 630, 230, 600, 205, 540, 205, 510, 230], {
			tone: RED,
			fill: 0.35,
			width: 2
		}),
		jellyL: text(570, 400, 'a set jelly dessert', { size: 17 }),
		q: text(400, 70, '?', { size: 40, tone: 'unknown' }),
		qL: text(400, 110, 'Where does agar come from?', { size: 18, tone: 'accent' }),
		a0: segment(290, 160, 370, 110, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a1: segment(530, 190, 440, 110, { arrow: 'end', width: 2.5, tone: 'muted' })
	};
	const spots: Pt[] = [
		[170, 210],
		[240, 200],
		[205, 260],
		[150, 280],
		[260, 290],
		[225, 320],
		[180, 175]
	];
	spots.forEach(([x, y], i) => {
		out[`col${i}`] = counter(x, y, { r: 7 + (i % 3) * 2, tone: 'ink' });
	});
	return out;
}

// ── Step 2: the kelp body ───────────────────────────────────────────────────
const KX = 220;
const KB = 410;

function kelpBody(): Entities {
	const k = 1.05;
	const at = (x: number, y: number): Pt => [KX + x * k, KB + y * k];
	const lbl = (id: string, from: Pt, to: Pt, s: string): Entities => ({
		[`${id}Ln`]: segment(from[0], from[1], to[0], to[1], { width: 1.4, tone: 'muted' }),
		[`${id}L`]: text(to[0] + 6, to[1], s, { size: 16, anchor: 'start' })
	});
	const [hx, hy] = at(30, -8);
	const [sx, sy] = at(-2, -90);
	const [bx, by] = at(70, -230);
	const [ax, ay] = at(13, -147);
	return {
		...kelp('k', KX, KB, k),
		...lbl('h', [hx, hy], [350, 400], 'holdfast: grips the rock'),
		...lbl('s', [sx, sy], [350, 330], 'stipe: a stalk'),
		...lbl('a', [ax, ay], [350, 250], 'air bladders: float it up'),
		...lbl('b', [bx, by], [350, 150], 'blades: make food'),
		note: panel(
			560,
			50,
			220,
			['No true roots', 'No true stem', 'No true leaves', 'No xylem or phloem'],
			{ title: 'A thallus', size: 16 }
		)
	};
}

// ── Step 3: from one cell to a forest ───────────────────────────────────────
function sizes(): Entities {
	return {
		...chlamy('ch', 95, 220, 1.3),
		chN: text(95, 320, 'Chlamydomonas', { size: 16 }),
		chS: text(95, 345, 'one cell', { size: 15, bold: false }),
		...volvox('vx', 270, 225, 62),
		vxN: text(270, 320, 'Volvox', { size: 16 }),
		vxS: text(270, 345, 'a ball of cells', { size: 15, bold: false }),
		...spirogyra('sp', 370, 225, 4, 40),
		spN: text(450, 320, 'Spirogyra', { size: 16 }),
		spS: text(450, 345, 'a thread of cells', { size: 15, bold: false }),
		...kelp('k', 670, 300, 0.75),
		kN: text(670, 320, 'kelp', { size: 16 }),
		kS: text(670, 345, 'tens of metres long', { size: 15, bold: false }),
		scale: segment(60, 395, 740, 395, { arrow: 'end', width: 2.5, tone: 'muted' }),
		scaleL0: text(60, 418, 'microscope', { size: 15, anchor: 'start', tone: 'muted' }),
		scaleL1: text(740, 418, 'bigger than a bus', { size: 15, anchor: 'end', tone: 'muted' })
	};
}

// ── Step 4: three colours ───────────────────────────────────────────────────
function colours(hi?: number): Entities {
	const out: Entities = {
		t: table(
			20,
			110,
			[
				['', 'Green algae', 'Brown algae', 'Red algae'],
				['Chlorophylls', 'a and b', 'a and c', 'a and d'],
				['Extra pigment', '(none that hides green)', 'fucoxanthin', 'phycoerythrin'],
				['Food stored as', 'starch', 'laminarin, mannitol', 'floridean starch'],
				['Lives in', 'fresh water and sea', 'mostly the sea', 'mostly the sea'],
				['Examples', 'Spirogyra, Chara', 'kelps, Sargassum', 'Gelidium, Porphyra']
			],
			{
				colW: [140, 200, 210, 210],
				rowH: 46,
				size: 15,
				...(hi === undefined ? {} : { highlightCol: hi })
			}
		)
	};
	[GREEN, BROWN, RED].forEach((tone, i) => {
		const x = 20 + 140 + [0, 200, 410][i]! + [100, 105, 105][i]!;
		out[`sw${i}`] = rect(x - 40, 60, 80, 32, { tone, fill: 0.5, width: 1.5 });
	});
	out.cls = text(400, 420, 'NCERT: Chlorophyceae · Phaeophyceae · Rhodophyceae', {
		size: 15,
		tone: 'muted'
	});
	return out;
}

// ── Step 5: light under water ───────────────────────────────────────────────
function depth(): Entities {
	return {
		sea: rect(40, 70, 720, 350, { tone: 'blue', fill: 0.15, width: 1.5 }),
		bed: polygon([40, 225, 200, 232, 400, 300, 600, 378, 760, 405, 760, 420, 40, 420], {
			tone: 'accent',
			fill: 0.2,
			width: 1.5
		}),
		surf: text(60, 52, 'sea surface', { size: 15, anchor: 'start', tone: 'muted' }),
		lr: segment(300, 30, 300, 110, { arrow: 'end', width: 5, tone: RED }),
		lrL: text(316, 96, 'red light: used up near the top', { size: 15, anchor: 'start', tone: RED }),
		lb: segment(560, 30, 560, 340, { arrow: 'end', width: 5, tone: 'blue' }),
		lbL: text(545, 200, 'blue and green light reach deepest', {
			size: 15,
			anchor: 'end',
			tone: 'blue'
		}),
		...kelp('k', 130, 228, 0.4),
		kL: text(130, 252, 'brown kelp, shallow', { size: 15 }),
		...kelp('r', 680, 395, 0.33, RED),
		rL: text(680, 262, 'red alga, deep', { size: 15, tone: RED })
	};
}

// ── Step 6: reproduction ────────────────────────────────────────────────────
function breeding(): Entities {
	return {
		...spirogyra('sp', 40, 160, 4, 38, 30),
		fragL: text(130, 220, 'fragmentation', { size: 16 }),
		fragS: text(130, 244, 'each piece grows on', { size: 15, bold: false }),
		...chlamy('z', 400, 175, 1.1),
		zL: text(400, 220, 'zoospores', { size: 16 }),
		zS: text(400, 244, 'swimming spores', { size: 15, bold: false }),
		egg: polygon(
			ell(640, 165, 36, 36, 24).flatMap((p) => p),
			{ tone: GREEN, fill: 0.35, width: 1.8 }
		),
		sp0: counter(570, 120, { r: 6, tone: 'ink' }),
		sp1: counter(590, 210, { r: 6, tone: 'ink' }),
		spA: segment(578, 126, 604, 145, { arrow: 'end', width: 1.8, tone: 'ink' }),
		gL: text(640, 220, 'gametes', { size: 16 }),
		gS: text(640, 244, 'sperm swims to egg', { size: 15, bold: false }),
		water: rect(30, 290, 740, 120, { tone: 'blue', fill: 0.15, width: 1.2 }),
		waterL: text(400, 350, 'All of these happen in water.', { size: 17, tone: 'blue' })
	};
}

// ── Step 7: uses ────────────────────────────────────────────────────────────
function uses(): Entities {
	const rows: [string, string, Tone][] = [
		['Gelidium, Gracilaria (red)', 'agar: lab dishes, jellies, ice cream', RED],
		['red algae', 'carrageen: thickens foods', RED],
		['brown algae', 'algin: thickens foods', BROWN],
		['Porphyra, Laminaria, Sargassum', 'eaten as food (nori is Porphyra)', 'muted'],
		['Chlorella (green, one cell)', 'protein-rich food supplement', GREEN]
	];
	const out: Entities = {
		h0: text(200, 60, 'Alga', { size: 17, tone: 'muted' }),
		h1: text(580, 60, 'What we get', { size: 17, tone: 'muted' })
	};
	rows.forEach(([a, b, tone], i) => {
		const y = 110 + i * 66;
		out[`a${i}`] = rect(30, y - 24, 340, 48, { tone, fill: 0.15, width: 1.5 });
		out[`at${i}`] = text(200, y, a, { size: 16 });
		out[`ar${i}`] = segment(378, y, 412, y, { arrow: 'end', width: 2.2, tone: 'muted' });
		out[`bt${i}`] = text(420, y, b, { size: 16, anchor: 'start', bold: i === 0 });
	});
	return out;
}

// ── Step 8: half the world's carbon dioxide ─────────────────────────────────
function halfCO2(): Entities {
	return {
		bar: rect(60, 170, 680, 70, { tone: 'muted', fill: 0.05, width: 2 }),
		alg: rect(60, 170, 340, 70, { tone: GREEN, fill: 0.45, width: 2 }),
		algL: text(230, 205, 'algae: at least half', { size: 18 }),
		restL: text(570, 205, 'land plants and others', { size: 17, tone: 'muted' }),
		title: text(400, 120, 'Carbon dioxide turned into food each year, worldwide', { size: 18 }),
		src: text(400, 275, 'NCERT’s figure', { size: 15, tone: 'muted' }),
		...chlamy('ch', 110, 365, 0.9),
		...spirogyra('sp', 180, 370, 3, 40),
		...kelp('k', 725, 420, 0.3),
		plankton: text(520, 370, 'most of it by tiny algae in the sea', { size: 16, tone: 'blue' })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...kelp('k', 150, 400, 0.85),
		...chlamy('ch', 360, 180, 1.2),
		...volvox('vx', 520, 180, 55),
		...spirogyra('sp', 330, 330, 4, 44),
		cap: text(560, 400, 'algae: no true roots, stems or leaves', { size: 16 })
	};
}

const DONE = { groups: '3', co2: 'at least half', agar: 'red algae' };

const lesson: LessonInput = {
	id: 'algae',
	title: 'Algae: from pond scum to giant kelp',
	summary:
		'The agar that sets a lab dish and some desserts comes from a seaweed. Meet the algae: single cells, green threads and kelps tens of metres long, in three colours.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-makes-a-plant'],
	metrics: [
		{ key: 'groups', label: 'Colour groups' },
		{ key: 'co2', label: 'CO₂ fixed by algae' },
		{ key: 'agar', label: 'Agar comes from' }
	],
	goals: [
		{ text: 'Say what a thallus is and why algae need no true roots', step: 2 },
		{ text: 'Tell green, brown and red algae apart by their pigments and food', step: 4 },
		{ text: 'Explain why red algae can live deeper', step: 5 },
		{ text: 'Name products we get from algae', step: 7 }
	],
	steps: [
		{
			short: 'Agar',
			chapter: 'problem',
			title: 'What sets a lab dish and a jelly?',
			body: [
				'In a lab, bacteria are grown on a firm, clear jelly in a flat dish. Some desserts and ice creams are set with the same stuff. It is called <b>agar</b>.',
				'Agar is not made in a factory from scratch, and it does not come from animals. It comes from something that grows in the sea. <b>What?</b>'
			],
			changes: ['+ a lab dish with agar', '+ a jelly dessert', '+ a “?”'],
			metrics: { groups: '?', co2: '?', agar: '?' },
			scene: { entities: agar() }
		},
		{
			short: 'A body called thallus',
			chapter: 'explore',
			title: 'A seaweed has no roots',
			body: [
				'This is a kelp, a large brown seaweed. It grips a rock with a <b>holdfast</b>, but the holdfast only holds on: it does not take in water. Seawater bathes the whole kelp, and it takes in water and minerals over its whole surface.',
				'The water also holds the kelp up, and gas-filled bladders float its blades towards the light. So it needs no true roots, stem, leaves or water pipes. A body like this is called a <b>thallus</b>.'
			],
			callout: {
				kind: 'concept',
				text: '<b>Algae</b> are simple organisms that make food by photosynthesis, mostly in water, with a body that is a thallus.'
			},
			changes: ['− dish and jelly', '+ a kelp with its parts named', '+ “a thallus” panel'],
			metrics: { groups: '?', co2: '?', agar: '?' },
			scene: { entities: kelpBody() }
		},
		{
			short: 'One cell to a forest',
			chapter: 'explore',
			title: 'From one cell to an underwater forest',
			body: [
				'Algae come in every size. <i>Chlamydomonas</i> is one cell that swims with two whips called flagella. <i>Volvox</i> is a hollow ball of many such cells, just visible to the eye.',
				'<i>Spirogyra</i> is a thread of cells, each with a spiral green band; masses of it make the green slime in ponds. Kelps grow tens of metres long and form forests in cold seas.'
			],
			changes: ['~ the kelp shrinks to the right', '+ Chlamydomonas, Volvox and Spirogyra'],
			metrics: { groups: '?', co2: '?', agar: '?' },
			scene: { entities: sizes() }
		},
		{
			short: 'Three colours',
			chapter: 'explore',
			title: 'Green, brown and red',
			body: [
				'All algae have chlorophyll a. Their extra pigments give three main colours. <b>Green algae</b> have chlorophyll a and b and store starch, like land plants.',
				'<b>Brown algae</b> add a golden-brown pigment, <b>fucoxanthin</b>, which hides the green. <b>Red algae</b> have a red pigment, <b>phycoerythrin</b>. Each group stores its food as a different carbohydrate.'
			],
			callout: {
				kind: 'tip',
				text: 'NCERT names the three classes Chlorophyceae (green), Phaeophyceae (brown) and Rhodophyceae (red). <i>Chloros</i> = green, <i>phaios</i> = dusky brown, <i>rhodon</i> = rose.'
			},
			changes: ['− the four algae', '+ a table of pigments, food and examples'],
			metrics: { groups: '3', co2: '?', agar: '?' },
			scene: { entities: colours() }
		},
		{
			short: 'Why red goes deep',
			chapter: 'insight',
			title: 'Why red algae can live deeper',
			body: [
				'Sunlight is a mix of colours, and water soaks them up unevenly. Red light is used up within roughly the top ten metres. Blue and green light reach far deeper.',
				'Chlorophyll absorbs green light poorly. <b>Phycoerythrin</b> absorbs green light well and passes the energy on to chlorophyll. This is one reason red algae can grow at greater depths than most other seaweeds.'
			],
			callout: {
				kind: 'insight',
				text: 'The deepest seaweed on record is a red alga growing on a rock 268 m below the surface, off the Bahamas.'
			},
			changes: [
				'− table',
				'+ the sea with light arrows',
				'+ a kelp near the top, a red alga deep down'
			],
			metrics: { groups: '3', co2: '?', agar: '?' },
			scene: { entities: depth() }
		},
		{
			short: 'Making more algae',
			chapter: 'explore',
			title: 'Three ways to make more, all in water',
			body: [
				'A thread of <i>Spirogyra</i> can break into pieces that each grow on: <b>fragmentation</b>. Many algae release <b>zoospores</b>, spores that swim with flagella.',
				'Algae also reproduce sexually: two <b>gametes</b> (sex cells) fuse. In some the gametes look alike; in others a small sperm swims to a large egg that stays still, as in <i>Volvox</i> and <i>Fucus</i>.'
			],
			callout: {
				kind: 'insight',
				text: 'All three happen in water: spores and sperm must swim. Keep this in mind: on land, getting sperm to an egg became the hardest problem.'
			},
			changes: [
				'− sea and light',
				'+ a broken thread, a zoospore, a sperm and egg',
				'+ water underneath'
			],
			metrics: { groups: '3', co2: '?', agar: '?' },
			scene: { entities: breeding() }
		},
		{
			short: 'Agar and more',
			chapter: 'technique',
			title: 'The answer: agar comes from red seaweeds',
			body: [
				'Agar is extracted from the walls of red seaweeds, mainly <i>Gelidium</i> and <i>Gracilaria</i>. It melts when boiled and sets firm as it cools, which is why it holds a lab dish or a dessert.',
				'Brown algae give <b>algin</b> and red algae <b>carrageen</b>, both used to thicken foods. People eat seaweeds such as <i>Porphyra</i>, <i>Laminaria</i> and <i>Sargassum</i>, and <i>Chlorella</i> is sold as a protein-rich supplement.'
			],
			changes: ['− the three ways', '+ algae and what we get from them'],
			metrics: DONE,
			scene: { entities: uses() }
		},
		{
			short: 'Half the CO₂',
			chapter: 'insight',
			title: 'The algae feed the world’s waters',
			body: [
				'Algae turn carbon dioxide into food on a huge scale. NCERT puts it this way: <b>at least half</b> of all the carbon dioxide fixed on Earth by photosynthesis is fixed by algae.',
				'Most of it is done by tiny floating algae in the open sea. They are the first link in almost every food chain in water, from small shrimps to whales.'
			],
			changes: ['− the uses', '+ a bar: algae at least half', '+ small algae underneath'],
			metrics: DONE,
			scene: { entities: halfCO2() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Algae</b> make food by photosynthesis, mostly in water. Their body is a <b>thallus</b>: no true roots, stems or leaves.</li><li>Sizes range from one cell (<i>Chlamydomonas</i>) to threads (<i>Spirogyra</i>) and kelps tens of metres long.</li><li><b>Green</b> (chlorophyll a, b; starch), <b>brown</b> (fucoxanthin; laminarin), <b>red</b> (phycoerythrin; floridean starch).</li><li>Reproduction by fragmentation, zoospores and gametes, all needing water.</li><li><b>Agar</b> comes from red algae (<i>Gelidium</i>, <i>Gracilaria</i>). Algae fix at least half of Earth’s CO₂ (NCERT).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: mosses, among the earliest plants on land, and why they still need water.'
			},
			changes: ['− the bar', '+ the algae of this lesson together'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Divers find a seaweed growing far down, where only dim blue and green light reaches. Which group is it most likely to belong to?',
			choices: [
				{ text: 'Green algae' },
				{ text: 'Red algae', correct: true },
				{ text: 'Brown algae' }
			],
			explain:
				'Red algae have phycoerythrin, which absorbs the green light that reaches deep water and that chlorophyll absorbs poorly.'
		},
		{
			kind: 'choice',
			question: 'Why does a kelp manage without true roots?',
			choices: [
				{ text: 'Its holdfast is a root under another name' },
				{ text: 'It does not need water or minerals' },
				{
					text: 'Seawater bathes the whole thallus, which takes in what it needs over its surface',
					correct: true
				},
				{ text: 'It gets its food from the rock' }
			],
			explain:
				'The holdfast only grips; the whole thallus is surrounded by water and takes in water and minerals over its surface.'
		},
		{
			kind: 'choice',
			question: 'The nori around sushi is made from Porphyra. Which kind of alga is it?',
			choices: [
				{ text: 'A green alga' },
				{ text: 'A brown alga' },
				{ text: 'A red alga', correct: true },
				{ text: 'Not an alga: a moss' }
			],
			explain: 'Porphyra belongs to the red algae (Rhodophyceae), like the agar seaweeds.'
		},
		{
			kind: 'choice',
			question: 'Which statement about algae and carbon dioxide matches NCERT?',
			choices: [
				{ text: 'Algae fix at least half of all the CO₂ fixed on Earth', correct: true },
				{ text: 'Algae fix almost none; forests fix nearly all of it' },
				{ text: 'Algae release CO₂ but never take it in' }
			],
			explain:
				'NCERT states that at least half of Earth’s carbon dioxide fixation is carried out by algae.'
		}
	]
};

export default lesson;
