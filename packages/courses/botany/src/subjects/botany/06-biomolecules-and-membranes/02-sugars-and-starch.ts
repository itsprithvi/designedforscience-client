import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, sugars-and-starch.
 * Glucose and fructose are both C6H12O6. Glucose rings are drawn as Haworth
 * projections (ring O at the back right, C1 on the right, CH2OH on C5 up):
 * in alpha-glucose the C1 OH is below the ring, in beta-glucose above it.
 * Maltose = glucose + glucose (alpha-1,4); sucrose = glucose + fructose.
 * Starch: amylose (unbranched, coils) and amylopectin (branched, alpha-1,6
 * branch points). Cellulose: beta-1,4 chains, straight, hydrogen-bonded into
 * microfibrils. Humans make no enzyme that breaks beta-1,4 links; ruminants
 * and termites rely largely on gut microbes. All rings, chains, bowls and
 * test tubes are built from generic polygons, circles and segments.
 */

type Entities = Record<string, Entity>;

// ── a Haworth glucose ring ──────────────────────────────────────────────────
// Corners (unit size): C5 upper left, O upper right, C1 right, C2 lower right,
// C3 lower left, C4 left.
const RING = {
	C5: [-25, -30],
	O: [25, -30],
	C1: [50, 0],
	C2: [25, 30],
	C3: [-25, 30],
	C4: [-50, 0]
};

function glucose(
	id: string,
	cx: number,
	cy: number,
	o: { s?: number; c1?: 'up' | 'down' | 'none'; c4?: boolean; ch2oh?: boolean; tone?: Tone } = {}
): Entities {
	const s = o.s ?? 1;
	const p = (k: keyof typeof RING): [number, number] => [
		cx + RING[k][0]! * s,
		cy + RING[k][1]! * s
	];
	const [ox, oy] = p('O');
	const toward = (k: keyof typeof RING, d = 11): [number, number] => {
		const [kx, ky] = p(k);
		const len = Math.hypot(kx - ox, ky - oy);
		return [ox + ((kx - ox) / len) * d, oy + ((ky - oy) / len) * d];
	};
	const tone = o.tone ?? 'given';
	const out: Entities = {
		[`${id}ring`]: polygon(
			[
				...toward('C1'),
				...p('C1'),
				...p('C2'),
				...p('C3'),
				...p('C4'),
				...p('C5'),
				...toward('C5')
			],
			{ tone, open: true, width: 3 }
		),
		[`${id}O`]: text(ox, oy, 'O', { size: 16, tone: 'error' })
	};
	if (o.ch2oh ?? true) {
		const [x5, y5] = p('C5');
		out[`${id}c6`] = segment(x5, y5, x5, y5 - 26, { width: 2 });
		out[`${id}c6L`] = text(x5, y5 - 40, 'CH₂OH', { size: 14, bold: false });
	}
	const [x1, y1] = p('C1');
	if (o.c1 === 'up' || o.c1 === 'down') {
		const dy = o.c1 === 'up' ? -26 : 26;
		out[`${id}oh1`] = segment(x1, y1, x1, y1 + dy, {
			width: 2,
			tone: o.c1 === 'up' ? 'blue' : 'error'
		});
		out[`${id}oh1L`] = text(x1, y1 + dy * 1.55, 'OH', {
			size: 15,
			tone: o.c1 === 'up' ? 'blue' : 'error'
		});
	}
	if (o.c4) {
		const [x4, y4] = p('C4');
		out[`${id}oh4`] = segment(x4, y4, x4, y4 + 26, { width: 2 });
		out[`${id}oh4L`] = text(x4, y4 + 40, 'OH', { size: 15, bold: false });
	}
	return out;
}

/** A small hexagon standing for one sugar unit in a long chain. */
function unit(cx: number, cy: number, r: number, tone: Tone = 'given') {
	const pts: number[] = [];
	for (let k = 0; k < 6; k++) {
		const a = (k * Math.PI) / 3;
		pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
	}
	return polygon(pts, { tone, fill: 0.3, width: 2 });
}

/** A link between two unit centres, trimmed to the hexagons. */
function link(ax: number, ay: number, bx: number, by: number, r: number, tone: Tone = 'ink') {
	const len = Math.hypot(bx - ax, by - ay);
	const dx = (bx - ax) / len;
	const dy = (by - ay) / len;
	return segment(ax + dx * r, ay + dy * r, bx - dx * r, by - dy * r, { width: 2.5, tone });
}

// ── Step 1: rice and cotton ─────────────────────────────────────────────────
function riceAndCotton(): Entities {
	const out: Entities = {};
	const bowl: number[] = [];
	for (let k = 0; k <= 16; k++) {
		const a = (k / 16) * Math.PI;
		bowl.push(200 + 120 * Math.cos(a), 220 + 80 * Math.sin(a));
	}
	out.bowl = polygon(bowl, { tone: 'muted', fill: 0.1 });
	[
		[120, 210],
		[150, 200],
		[180, 206],
		[210, 198],
		[240, 205],
		[270, 208],
		[135, 192],
		[165, 186],
		[195, 182],
		[225, 186],
		[255, 190],
		[185, 168],
		[215, 170]
	].forEach(([x, y], i) => {
		out[`g${i}`] = circle(x!, y!, 9, { tone: 'muted' });
	});
	out.riceL = text(200, 335, 'cooked rice: starch', { size: 17 });
	[
		[560, 190, 34],
		[610, 175, 30],
		[655, 200, 32],
		[590, 230, 34],
		[640, 240, 28],
		[545, 235, 24]
	].forEach(([x, y, r], i) => {
		out[`c${i}`] = circle(x!, y!, r!, { tone: 'muted', dashed: i % 2 === 1 });
	});
	out.stem = segment(600, 270, 600, 330, { tone: 'result', width: 4 });
	out.cottonL = text(600, 365, 'cotton: cellulose', { size: 17 });
	out.both = text(400, 60, 'both are long chains of glucose', { size: 19 });
	out.q = text(400, 410, 'so why can you digest only one of them?', { size: 18, tone: 'unknown' });
	return out;
}

// ── Step 2: single sugars ───────────────────────────────────────────────────
function singleSugars(): Entities {
	// Fructose: a five-membered ring, O at the top, CH2OH on the corners beside it.
	const fx = 570;
	const fy = 215;
	const pent = [0, 1, 2, 3, 4].map((k) => {
		const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
		return [fx + 58 * Math.cos(a), fy + 58 * Math.sin(a)] as [number, number];
	});
	const [ox, oy] = pent[0]!;
	const tw = (q: [number, number]): [number, number] => {
		const len = Math.hypot(q[0] - ox, q[1] - oy);
		return [ox + ((q[0] - ox) / len) * 11, oy + ((q[1] - oy) / len) * 11];
	};
	return {
		...glucose('a', 230, 215, { s: 1.5 }),
		aName: text(230, 330, 'glucose', { size: 19 }),
		aF: text(230, 360, '$\\ce{C6H12O6}$', { size: 17 }),
		fring: polygon(
			[...tw(pent[1]!), ...pent[1]!, ...pent[2]!, ...pent[3]!, ...pent[4]!, ...tw(pent[4]!)],
			{
				tone: 'error',
				open: true,
				width: 3
			}
		),
		fO: text(ox, oy, 'O', { size: 16, tone: 'error' }),
		f1: segment(pent[1]![0], pent[1]![1], pent[1]![0] + 30, pent[1]![1] - 22, { width: 2 }),
		f1L: text(pent[1]![0] + 50, pent[1]![1] - 38, 'CH₂OH', { size: 14, bold: false }),
		f4: segment(pent[4]![0], pent[4]![1], pent[4]![0] - 30, pent[4]![1] - 22, { width: 2 }),
		f4L: text(pent[4]![0] - 50, pent[4]![1] - 38, 'CH₂OH', { size: 14, bold: false }),
		fName: text(570, 330, 'fructose', { size: 19 }),
		fF: text(570, 360, '$\\ce{C6H12O6}$', { size: 17 }),
		note: text(400, 410, 'drawn simply: most H and OH groups left out', { size: 15, bold: false })
	};
}

// ── Steps 3–4: joining and splitting ────────────────────────────────────────
function pair(joined: boolean, water: 'out' | 'in' | 'none'): Entities {
	const gap = joined ? 128 : 180;
	const lx = 400 - gap / 2 - 25;
	const rx = 400 + gap / 2 + 25;
	const out: Entities = {
		...glucose('l', lx, 230, { s: 1.1, c1: joined ? 'none' : 'down' }),
		...glucose('r', rx, 230, { s: 1.1, c4: !joined })
	};
	if (joined) {
		const x1 = lx + 55;
		const x4 = rx - 55;
		out.bridge1 = segment(x1, 230, 393, 258, { width: 2.5, tone: 'error' });
		out.bridge2 = segment(407, 258, x4, 230, { width: 2.5, tone: 'error' });
		out.bridgeO = text(400, 264, 'O', { size: 16, tone: 'error' });
		out.bondL = text(400, 330, 'glycosidic bond', { size: 17, tone: 'error' });
		out.name = text(400, 370, 'maltose: glucose + glucose', { size: 16, bold: false });
	} else {
		out.name = text(400, 370, 'two glucose molecules', { size: 16, bold: false });
	}
	if (water === 'out') {
		out.w = text(400, 110, '$\\ce{H2O}$ out', { size: 18, tone: 'blue' });
		out.wA = segment(400, 205, 400, 135, { arrow: 'end', tone: 'blue', width: 3 });
		out.kind = text(400, 50, 'condensation: a bond made, water released', { size: 17 });
	}
	if (water === 'in') {
		out.w = text(400, 110, '$\\ce{H2O}$ in', { size: 18, tone: 'blue' });
		out.wA = segment(400, 135, 400, 205, { arrow: 'end', tone: 'blue', width: 3 });
		out.kind = text(400, 50, 'hydrolysis: water added, bond broken', { size: 17 });
	}
	return out;
}

// ── Step 5: alpha and beta ──────────────────────────────────────────────────
function alphaBeta(): Entities {
	return {
		...glucose('a', 230, 220, { s: 1.4, c1: 'down' }),
		aName: text(230, 360, 'α-glucose: OH on C1 below', { size: 17, tone: 'error' }),
		...glucose('b', 570, 220, { s: 1.4, c1: 'up' }),
		bName: text(570, 360, 'β-glucose: OH on C1 above', { size: 17, tone: 'blue' }),
		c1a: text(318, 200, 'C1', { size: 14, bold: false }),
		c1b: text(658, 240, 'C1', { size: 14, bold: false })
	};
}

// ── Step 6: starch ──────────────────────────────────────────────────────────
function starch(): Entities {
	const out: Entities = {};
	const r = 14;
	const amy: [number, number][] = [];
	for (let i = 0; i < 14; i++) amy.push([110 + i * 44, 145 + 30 * Math.sin(i * 0.9)]);
	amy.forEach(([x, y], i) => {
		out[`a${i}`] = unit(x, y, r);
		if (i) out[`al${i}`] = link(amy[i - 1]![0], amy[i - 1]![1], x, y, r);
	});
	out.amyL = text(400, 75, 'amylose: one long chain that coils into a helix', { size: 16 });
	const main: [number, number][] = [];
	for (let i = 0; i < 14; i++) main.push([110 + i * 44, 330]);
	main.forEach(([x, y], i) => {
		out[`m${i}`] = unit(x, y, r);
		if (i) out[`ml${i}`] = link(main[i - 1]![0], main[i - 1]![1], x, y, r);
	});
	for (const [b, from] of [
		[0, 3],
		[1, 9]
	] as const) {
		let [px, py] = main[from]!;
		for (let j = 0; j < 3; j++) {
			const nx = main[from]![0] + 26 + j * 34;
			const ny = 330 - 40 - j * 30;
			out[`b${b}${j}`] = unit(nx, ny, r);
			out[`bl${b}${j}`] = link(px, py, nx, ny, r, j === 0 ? 'error' : 'ink');
			[px, py] = [nx, ny];
		}
	}
	out.pecL = text(400, 380, 'amylopectin: branched (branch links in red)', { size: 16 });
	out.where = text(400, 415, 'both are α-glucose chains, packed into starch grains', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 7: cellulose ───────────────────────────────────────────────────────
function cellulose(): Entities {
	const out: Entities = {};
	const r = 15;
	const rows = [150, 220, 290];
	rows.forEach((y, row) => {
		for (let i = 0; i < 11; i++) {
			const x = 140 + i * 52;
			out[`u${row}${i}`] = unit(x, y, r, 'result');
			if (i) out[`k${row}${i}`] = link(x - 52, y, x, y, r);
			// Each unit is flipped relative to the last: the side group alternates.
			out[`t${row}${i}`] = segment(x, y + (i % 2 ? r : -r), x, y + (i % 2 ? r + 9 : -r - 9), {
				width: 2,
				tone: 'result'
			});
			if (row < 2 && i % 2 === 1)
				out[`h${row}${i}`] = segment(x - 26, y + 8, x - 26, rows[row + 1]! - 8, {
					tone: 'blue',
					dashed: true,
					width: 2
				});
		}
	});
	out.top = text(400, 70, 'cellulose: straight β-glucose chains, side by side', { size: 17 });
	out.hb = text(400, 345, 'hydrogen bonds (dashed blue) lock the chains into strong fibres', {
		size: 15,
		tone: 'blue'
	});
	out.flip = text(400, 380, 'every other unit is turned over, so each chain stays straight', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 8: the answer ──────────────────────────────────────────────────────
function enzymeBlade(cx: number, cy: number): number[] {
	// A rounded enzyme with a notch facing down at the chain.
	return [
		cx - 40,
		cy - 30,
		cx + 40,
		cy - 30,
		cx + 46,
		cy + 4,
		cx + 12,
		cy + 4,
		cx + 6,
		cy + 18,
		cx - 6,
		cy + 18,
		cx - 12,
		cy + 4,
		cx - 46,
		cy + 4
	];
}

function answer(): Entities {
	const out: Entities = {};
	const r = 13;
	for (let i = 0; i < 9; i++) {
		const x = 110 + i * 40 + (i >= 5 ? 24 : 0);
		out[`s${i}`] = unit(x, 160, r);
		if (i && i !== 5) out[`sl${i}`] = link(x - 40, 160, x, 160, r);
	}
	out.amylase = polygon(enzymeBlade(302, 118), { tone: 'teal', fill: 0.35 });
	out.amyL = text(302, 70, 'amylase', { size: 16, tone: 'teal' });
	out.cut = text(620, 160, 'α links: cut, starch digested', { size: 16, tone: 'result' });
	for (let i = 0; i < 9; i++) {
		const x = 110 + i * 40;
		out[`c${i}`] = unit(x, 320, r, 'result');
		if (i) out[`cl${i}`] = link(x - 40, 320, x, 320, r);
	}
	out.noEnz = polygon(enzymeBlade(282, 270), { tone: 'teal', fill: 0.12, dashed: true });
	out.x = text(282, 215, '✗', { size: 28, tone: 'error' });
	out.noL = text(590, 320, 'β links: no human enzyme fits', { size: 16, tone: 'error' });
	out.cow = text(400, 405, 'cows and termites: microbes in the gut do most of the work', {
		size: 15,
		bold: false
	});
	return out;
}

// ── Step 9: how we know ─────────────────────────────────────────────────────
function tubes(): Entities {
	const tube = (id: string, x: number, tone: Tone, top: string, bottom: string): Entities => ({
		[`${id}glass`]: polygon([x - 30, 110, x + 30, 110, x + 30, 330, x, 350, x - 30, 330], {
			tone: 'muted',
			fill: 0.03
		}),
		[`${id}liq`]: polygon([x - 28, 200, x + 28, 200, x + 28, 330, x, 348, x - 28, 330], {
			tone,
			fill: 0.6,
			width: 1
		}),
		[`${id}top`]: text(x, 80, top, { size: 16 }),
		[`${id}bot`]: text(x, 385, bottom, { size: 16, tone })
	});
	return {
		...tube('a', 230, 'unknown', 'starch + iodine', 'blue-black: starch'),
		...tube('b', 570, 'accent', 'starch + saliva, then iodine', 'brown: starch gone'),
		mid: text(400, 230, 'kept warm a few minutes', { size: 15, bold: false })
	};
}

function recapScene(): Entities {
	return { ...alphaBeta() };
}

const DONE = { unit: 'glucose', link: 'α in starch, β in cellulose' };

const lesson: LessonInput = {
	id: 'sugars-and-starch',
	title: 'Sugars, starch and cellulose',
	summary:
		'Rice and cotton are both built from glucose, yet one is dinner and the other is a T-shirt. Join sugars into chains, see the one small flip that separates starch from cellulose, and find out why only a cow can live on grass.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['water-and-life'],
	metrics: [
		{ key: 'unit', label: 'Building block' },
		{ key: 'link', label: 'Link' }
	],
	goals: [
		{ text: 'Name common monosaccharides and disaccharides', step: 2 },
		{ text: 'Describe condensation and hydrolysis of a glycosidic bond', step: 3 },
		{ text: 'Tell α-glucose from β-glucose', step: 5 },
		{ text: 'Relate the structure of starch to storage', step: 6 },
		{ text: 'Relate the structure of cellulose to strength', step: 7 },
		{ text: 'Explain why people digest starch but not cellulose', step: 8 }
	],
	steps: [
		{
			short: 'Rice and cotton',
			chapter: 'problem',
			title: 'Same building block, different fate',
			body: [
				'The starch in a bowl of rice and the fibres of cotton wool are both made of glucose units joined into long chains. Plants build both from the sugar they make in their leaves.',
				'Rice feeds you. Cotton would pass straight through you. <b>If both are glucose, what is the difference?</b>'
			],
			changes: ['+ a bowl of rice', '+ a cotton boll'],
			metrics: { unit: '?', link: '?' },
			scene: { entities: riceAndCotton() }
		},
		{
			short: 'Single sugars',
			chapter: 'explore',
			title: 'Single sugars: glucose and fructose',
			body: [
				'The smallest sugars are single units called <b>monosaccharides</b> (<i>mono</i> = one, <i>sacchar</i> = sugar). Glucose, made in photosynthesis, is the most important. Fructose is the sweet sugar of fruit and honey.',
				'Both have the formula $\\ce{C6H12O6}$, but the atoms are arranged differently. In water, most glucose molecules close into a six-sided ring. Fructose can close into a six- or a five-sided ring; in sucrose it is the five-sided one, drawn here.'
			],
			callout: {
				kind: 'concept',
				text: 'Sugars, starch and cellulose are made of carbon, hydrogen and oxygen only. Sugars dissolve well in water because they carry many polar OH groups.'
			},
			changes: ['− rice and cotton', '+ a glucose ring', '+ a fructose ring'],
			metrics: { unit: 'glucose', link: '?' },
			scene: { entities: singleSugars() }
		},
		{
			short: 'Joining two',
			chapter: 'derive',
			title: 'Two sugars join and give off water',
			body: [
				'An OH group on one glucose and an OH group on the next react. A molecule of water leaves, and the two rings are left joined through an oxygen atom.',
				'Making a bond by removing water is <b>condensation</b>. The link is a <b>glycosidic bond</b>. Two glucose units make <b>maltose</b> (malt sugar); glucose and fructose make <b>sucrose</b>, the table sugar from sugarcane. Two-unit sugars are <b>disaccharides</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Sucrose is the sugar most plants send through the phloem from leaves to roots, fruits and seeds.'
			},
			changes: [
				'− the single sugars',
				'+ two glucose rings that join',
				'+ a water molecule leaving'
			],
			metrics: { unit: 'glucose', link: 'glycosidic bond' },
			scene: { entities: pair(true, 'out') }
		},
		{
			short: 'Splitting',
			chapter: 'explore',
			title: 'Adding water breaks the bond',
			body: [
				'The reverse also happens. Add a molecule of water back across the glycosidic bond and the two units come apart. This is <b>hydrolysis</b> (<i>hydro</i> = water, <i>lysis</i> = splitting).',
				'Digestion is mostly hydrolysis, sped up by enzymes. Seeds do it too: a germinating grain hydrolyses its stored starch to sugar, which is why sprouted grain (malt) tastes sweet.'
			],
			changes: ['~ the rings come apart', '~ the water arrow points in'],
			metrics: { unit: 'glucose', link: 'glycosidic bond' },
			scene: { entities: pair(false, 'in') }
		},
		{
			short: 'Alpha and beta',
			chapter: 'explore',
			title: 'Two forms of the glucose ring',
			body: [
				'When glucose closes into a ring, the OH on carbon 1 (C1) can end up on either side. In the usual drawing, with CH₂OH on top, <b>α-glucose</b> has that OH below the ring and <b>β-glucose</b> has it above.',
				'It looks like a tiny difference. But chains built from one form or the other come out with completely different shapes.'
			],
			changes: ['− the maltose', '+ α-glucose', '+ β-glucose'],
			metrics: { unit: 'glucose', link: 'α or β?' },
			scene: { entities: alphaBeta() }
		},
		{
			short: 'Starch',
			chapter: 'explore',
			title: 'Starch: a compact store',
			body: [
				'Join hundreds or thousands of <b>α-glucose</b> units and you get <b>starch</b>, a <b>polysaccharide</b> (many sugars). It comes in two forms: <b>amylose</b>, an unbranched chain that coils into a helix, and <b>amylopectin</b>, which branches.',
				'Starch does not dissolve well, so it does not pull water into the cell by osmosis. Plants pack it into grains in seeds, tubers and roots: rice, wheat, potato, cassava.'
			],
			callout: {
				kind: 'concept',
				text: 'Animals and fungi store glucose as glycogen instead: a chain like amylopectin but even more branched.'
			},
			changes: ['− the two rings', '+ amylose, a coiling chain', '+ amylopectin, with branches'],
			metrics: { unit: 'glucose', link: 'α in starch' },
			scene: { entities: starch() }
		},
		{
			short: 'Cellulose',
			chapter: 'explore',
			title: 'Cellulose: chains built for strength',
			body: [
				'Join <b>β-glucose</b> units instead and each unit sits turned over relative to the last. The chain comes out straight, not coiled. This is <b>cellulose</b>.',
				'Straight chains lie side by side, and hydrogen bonds between them bundle them into strong fibres. Layers of these fibres make plant <b>cell walls</b>. Cotton fibres are almost pure cellulose, and so is most of the paper you have touched.'
			],
			changes: ['− starch', '+ three straight cellulose chains', '+ hydrogen bonds between them'],
			metrics: DONE,
			scene: { entities: cellulose() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Your enzymes fit only one kind of link',
			body: [
				'Your saliva and gut make <b>amylase</b>, an enzyme that cuts the α links in starch. No human enzyme fits the β links in cellulose, so cotton (and the cellulose in vegetables) passes through as <b>fibre</b>.',
				'A cow makes no enzyme for β links either. Microbes living in its stomach break the cellulose down, and the cow lives on what they produce. Termites rely mostly on gut microbes too, though some termites also make cellulose-digesting enzymes of their own.'
			],
			callout: {
				kind: 'warn',
				text: 'Fibre is not useless because you cannot digest it: it adds bulk and helps food move through the gut. This is about what the molecules do, not advice on what to eat.'
			},
			changes: [
				'− the fibres',
				'+ amylase cutting starch',
				'+ the same enzyme failing on cellulose'
			],
			metrics: DONE,
			scene: { entities: answer() }
		},
		{
			short: 'Test it',
			chapter: 'prove',
			title: 'How we know: iodine and saliva',
			body: [
				'Iodine solution turns blue-black with starch: the iodine fits inside the amylose helix. Mix starch with a little saliva, keep it warm for a few minutes, and test again. The blue-black is gone; the amylase has hydrolysed the starch to sugar.',
				'You can taste the same thing. Chew plain boiled rice for a minute or two without swallowing and it begins to taste slightly sweet.'
			],
			callout: {
				kind: 'tip',
				text: 'Iodine stains skin and clothes. In school labs the iodine solution is dilute and used with a dropper.'
			},
			changes: [
				'− the chains',
				'+ a starch tube with iodine',
				'+ a starch tube with saliva, then iodine'
			],
			metrics: DONE,
			scene: { entities: tubes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Monosaccharides</b>: single sugars such as glucose and fructose ($\\ce{C6H12O6}$).</li><li><b>Condensation</b> joins sugars with a <b>glycosidic bond</b> and releases water; <b>hydrolysis</b> adds water to split it.</li><li><b>Disaccharides</b>: maltose (glucose + glucose), sucrose (glucose + fructose).</li><li><b>Starch</b> (amylose and amylopectin) is α-glucose: a compact store.</li><li><b>Cellulose</b> is β-glucose: straight chains bundled into wall fibres.</li><li>People have amylase for α links but no enzyme for β links.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: fats, oils and waxes, and why coconut oil turns solid on a cold morning.'
			},
			changes: ['− the tubes', '+ α-glucose and β-glucose again'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A potato stores glucose as starch rather than as free glucose. Why is starch better for storage?',
			choices: [
				{ text: 'Starch is sweeter, so it attracts animals that spread the potato' },
				{
					text: 'Starch dissolves poorly, so it does not draw water into the cells by osmosis',
					correct: true
				},
				{ text: 'Starch contains more carbon atoms per glucose unit' },
				{ text: 'Glucose cannot be made into anything else' }
			],
			explain:
				'Thousands of glucose units in one insoluble molecule barely change the cell’s concentration, so the cell does not swell with water.'
		},
		{
			kind: 'choice',
			question: 'What happens when two glucose molecules join to make maltose?',
			choices: [
				{ text: 'A water molecule is added: hydrolysis' },
				{ text: 'A water molecule is removed: condensation', correct: true },
				{ text: 'Oxygen gas is given off' }
			],
			explain:
				'Joining sugars is a condensation reaction: the glycosidic bond forms as water is released.'
		},
		{
			kind: 'choice',
			question: 'Starch and cellulose are both chains of glucose. What makes them so different?',
			choices: [
				{ text: 'Cellulose is made of fructose, not glucose' },
				{ text: 'Starch chains are much longer' },
				{ text: 'Cellulose contains nitrogen' },
				{
					text: 'Starch is built from α-glucose, cellulose from β-glucose, so the chains take different shapes',
					correct: true
				}
			],
			explain:
				'The position of one OH group decides the link: α links give coiled starch, β links give straight cellulose chains.'
		},
		{
			kind: 'choice',
			question: 'A cow eats grass all day. Which statement is right?',
			choices: [
				{ text: 'Its own stomach makes plenty of enzyme to digest cellulose' },
				{ text: 'It absorbs cellulose whole, without breaking it down' },
				{
					text: 'Microbes in its stomach break the cellulose down, and the cow lives on the products',
					correct: true
				}
			],
			explain:
				'Like people, cows make no enzyme of their own for β links; microbes in the stomach do that work for them.'
		}
	]
};

export default lesson;
