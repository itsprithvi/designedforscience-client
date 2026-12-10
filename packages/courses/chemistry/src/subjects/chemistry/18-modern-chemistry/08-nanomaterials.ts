import type { Entity, Tone } from '@dfs/engine';
import { glass, spectrum } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/08-nanomaterials.md
 * Checked (python3). Model particle: a cube of n × n × n gold atoms, 0.29 nm apart.
 *   Surface share 1 − ((n − 2)/n)³: n = 2 100%, 3 96%, 4 88% (87.5), 5 78%, 6 70%, 7 64%,
 *   8 58%, 9 53%, 10 49% (488 of 1000). 20 nm: n = 69, 8%. 1 cm: n = 3.4e7, 6/n = 1.7e-7.
 *   Scale (nm): gold atom 0.29, C60 0.7, gold particle 20, virus 100, red blood cell 7000, hair 80,000.
 *   Fullerene: V = (5p + 6h)/3, E = (5p + 6h)/2, V − E + p + h = 2 → p = 12.
 *   C60: h = 20, V = 60, E = 90, 60 − 90 + 32 = 2; M = 60 × 12.0 = 720 g/mol.
 */

type Entities = Record<string, Entity>;

const pct = (n: number) => Math.round(100 * (1 - ((n - 2) / n) ** 3));

// ── step 1: red gold ────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		ring: circle(200, 200, 70, { tone: 'accent', dashed: false }),
		ringIn: circle(200, 200, 52, { tone: 'accent' }),
		ringL: text(200, 300, 'a gold ring: yellow', { size: 17 }),
		jar: glass('beaker', 560, 270, { fill: 0.75, liquid: '#c0263d', liquidAlpha: 0.75 }),
		jarL: text(560, 300, 'tiny gold particles in water:', { size: 16 }),
		jarL2: text(560, 325, 'ruby red', { size: 17, tone: 'error' }),
		q: text(400, 395, 'The same gold atoms. Why red?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: the nanometre scale ─────────────────────────────────────────────
/** Scene x of a size in nm on the log ruler: 0.1 nm at 80, ×10 every 110. */
const LX = (nm: number) => 80 + (Math.log10(nm) + 1) * 110;
const ITEMS: [string, number, boolean][] = [
	['gold atom 0.29 nm', 0.29, true],
	['buckyball 0.7 nm', 0.7, false],
	['red gold particle 20 nm', 20, true],
	['virus 100 nm', 100, false],
	['red blood cell 7000 nm', 7000, true],
	['hair 80,000 nm', 80000, false]
];

function scale(): Entities {
	const e: Entities = {
		band: rect(LX(1), 205, LX(100) - LX(1), 50, { tone: 'result', fill: 0.18 }),
		bandL: text((LX(1) + LX(100)) / 2, 385, 'nano: 1 to 100 nm', { size: 17, tone: 'result' }),
		line: segment(70, 230, 750, 230, { width: 2.5 }),
		unit: text(400, 50, '1 nm = $10^{-9}$ m, a billionth of a metre', { size: 18 })
	};
	['0.1', '1', '10', '100', '1000', '10,000', '100,000'].forEach((t, i) => {
		const x = 80 + i * 110;
		e[`tk${i}`] = segment(x, 222, x, 238, { width: 2 });
		e[`tl${i}`] = text(x, 350, t, { size: 14, tone: 'muted' });
	});
	e.tlu = text(740, 372, 'nm', { size: 14, tone: 'muted' });
	ITEMS.forEach(([name, nm, up], i) => {
		const x = LX(nm);
		e[`it${i}`] = counter(x, 230, { r: 6, tone: i === 2 ? 'error' : 'accent' });
		e[`il${i}`] = text(Math.min(700, Math.max(100, x)), up ? 150 : 305, name, { size: 15 });
		e[`ip${i}`] = segment(x, up ? 162 : 238, x, up ? 222 : 290, {
			width: 1,
			tone: 'muted',
			dashed: true
		});
	});
	return e;
}

// ── steps 3 and 4: one slice through a cube of atoms ────────────────────────
function slice(n: number, split: boolean, cx = 190, cy = 220): Entities {
	const e: Entities = {};
	const gap = 30;
	const r = 12;
	for (let i = 0; i < n; i++)
		for (let j = 0; j < n; j++) {
			const edge = i === 0 || j === 0 || i === n - 1 || j === n - 1;
			e[`a${i}_${j}`] = counter(cx + (i - (n - 1) / 2) * gap, cy + (j - (n - 1) / 2) * gap, {
				r,
				tone: split ? (edge ? 'result' : 'muted') : 'accent',
				opacity: split && !edge ? 0.5 : 1
			});
		}
	e.sliceL = text(cx, 385, 'one slice through the cube', { size: 15, tone: 'muted' });
	e.sliceL2 = text(cx, 410, 'model: atoms in a simple cube', { size: 14, tone: 'muted' });
	return e;
}

function surface(revealed: boolean) {
	const e = slice(10, revealed);
	e.info = panel(
		400,
		70,
		375,
		revealed
			? [
					'10 atoms along each edge, 2.9 nm',
					'all: $10^3 = 1000$ atoms',
					'inside: $8^3 = 512$',
					'surface: $1000 - 512 = 488$',
					'share: $488 \\div 1000 = 49\\%$'
				]
			: ['10 atoms along each edge, 2.9 nm', 'all: $10^3 = 1000$ atoms', 'on the surface: ?'],
		{ title: 'A gold nanoparticle', size: 16, lineH: 46, highlight: revealed ? 4 : 2 }
	);
	return {
		scene: { entities: e },
		metrics: { size: '2.9 nm', surf: revealed ? '49%' : '?', form: '—' }
	};
}

function shrink(raw: number) {
	const n = Math.min(10, Math.max(2, Math.round(raw)));
	const e = slice(n, true);
	const inside = (n - 2) ** 3;
	e.info = panel(
		400,
		70,
		375,
		[
			`${n} atoms along each edge, ${(0.29 * n).toFixed(1)} nm`,
			`all: $${n}^3 = ${n ** 3}$ atoms`,
			`inside: $${n - 2}^3 = ${inside}$`,
			`surface: $${n ** 3} - ${inside} = ${n ** 3 - inside}$`,
			`share on the surface: ${pct(n)}%`
		],
		{ title: 'Shrink the particle', size: 16, lineH: 46, highlight: 4 }
	);
	e.lump = text(588, 380, 'a 1 cm lump: under 2 in 10 million', { size: 15, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: { size: `${(0.29 * n).toFixed(1)} nm`, surf: `${pct(n)}%`, form: '—' }
	};
}

// ── step 5: what size changes ───────────────────────────────────────────────
function effects(): Entities {
	const card = (x: number, title: string, lines: string[]) =>
		panel(x, 50, 240, lines, { title, size: 15, lineH: 40 });
	return {
		c1: card(25, 'Colour', ['20 nm gold absorbs', 'green light, 520 nm,', 'so it looks ruby red']),
		c2: card(280, 'Reactivity', [
			'many atoms exposed:',
			'Pt and Pd particles',
			'clean car exhausts'
		]),
		c3: card(535, 'Sunscreen', [
			'zinc oxide under 100 nm',
			'blocks ultraviolet',
			'but looks clear on skin'
		]),
		spec: spectrum(130, 290, 540, 50, { mode: 'absorption', lines: [520], tick: 50 }),
		specL: text(400, 265, 'white light after passing through red gold: green missing', {
			size: 15
		})
	};
}

// ── carbon drawings ─────────────────────────────────────────────────────────
const SQ3 = Math.sqrt(3);
function hexPts(cx: number, cy: number, a: number, sy = 1): number[] {
	const p: number[] = [];
	for (let k = 0; k < 6; k++) {
		const t = ((30 + 60 * k) * Math.PI) / 180;
		p.push(cx + a * Math.cos(t), cy + a * Math.sin(t) * sy);
	}
	return p;
}

/** Honeycomb patch: hexagons as outlines plus a dot at each atom. */
function honeycomb(
	id: string,
	x0: number,
	y0: number,
	cols: number,
	rows: number,
	a: number,
	o: { sy?: number; tone?: Tone; keep?: (x: number, y: number) => boolean } = {}
): Entities {
	const sy = o.sy ?? 1;
	const e: Entities = {};
	const seen = new Set<string>();
	let k = 0;
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < cols; c++) {
			const cx = x0 + c * SQ3 * a + (r % 2 ? (SQ3 * a) / 2 : 0);
			const cy = y0 + r * 1.5 * a * sy;
			if (o.keep && !o.keep(cx, cy)) continue;
			const pts = hexPts(cx, cy, a, sy);
			e[`${id}h${r}_${c}`] = polygon(pts, { tone: o.tone ?? 'ink', width: 2, fill: 0.05 });
			for (let i = 0; i < 12; i += 2) {
				const key = `${Math.round(pts[i]!)},${Math.round(pts[i + 1]!)}`;
				if (seen.has(key)) continue;
				seen.add(key);
				e[`${id}d${k++}`] = counter(pts[i]!, pts[i + 1]!, { r: 4, tone: o.tone ?? 'ink' });
			}
		}
	return e;
}

function buckyball(cx: number, cy: number): Entities {
	const e: Entities = { ball: circle(cx, cy, 125, { tone: 'muted', dashed: true }) };
	const s = 34;
	const rp = s / (2 * Math.sin(Math.PI / 5));
	const P: [number, number][] = [];
	for (let k = 0; k < 5; k++) {
		const t = ((-90 + 72 * k) * Math.PI) / 180;
		P.push([cx + rp * Math.cos(t), cy + rp * Math.sin(t)]);
	}
	e.pent = polygon(P.flat(), { tone: 'error', width: 2.5, fill: 0.15 });
	const apP = s / (2 * Math.tan(Math.PI / 5));
	const apH = (s * SQ3) / 2;
	for (let k = 0; k < 5; k++) {
		const t = ((-90 + 72 * k + 36) * Math.PI) / 180;
		const hx = cx + (apP + apH) * Math.cos(t);
		const hy = cy + (apP + apH) * Math.sin(t);
		const pts: number[] = [];
		for (let j = 0; j < 6; j++) {
			const u = t + Math.PI + ((j * 60 + 30) * Math.PI) / 180;
			pts.push(hx + s * Math.cos(u), hy + s * Math.sin(u));
		}
		e[`hex${k}`] = polygon(pts, { tone: 'ink', width: 2, fill: 0.05 });
	}
	e.ballL = text(cx, cy + 150, 'front: a pentagon ringed by hexagons', { size: 14, tone: 'muted' });
	return e;
}

interface Form {
	name: string;
	size: string;
	surf: string;
	lines: string[];
	draw: () => Entities;
}
const FORMS: Record<string, Form> = {
	graphite: {
		name: 'graphite',
		size: 'layers 0.34 nm apart',
		surf: 'only the outer layers',
		lines: [
			'layers of hexagons',
			'each C bonded to 3 others',
			'layers slide: soft, pencil “lead”',
			'conducts along the layers'
		],
		draw: () => {
			const e: Entities = {};
			[120, 210, 300].forEach((y, i) =>
				Object.assign(e, honeycomb(`L${i}`, 70, y, 7, 2, 22, { sy: 0.4 }))
			);
			e.weak1 = segment(200, 145, 200, 195, { tone: 'blue', dashed: true, width: 1.5 });
			e.weak2 = segment(200, 235, 200, 285, { tone: 'blue', dashed: true, width: 1.5 });
			e.weakL = text(210, 380, 'weak forces between layers', { size: 15, tone: 'blue' });
			return e;
		}
	},
	graphene: {
		name: 'graphene',
		size: '0.34 nm thick',
		surf: 'every atom',
		lines: [
			'one layer, one atom thick',
			'each C: 3 bonds + 1 free electron',
			'no band gap: conducts very well',
			'strongest material ever measured'
		],
		draw: () => ({
			...honeycomb('G', 75, 110, 6, 7, 26),
			gL: text(210, 405, 'one sheet of carbon atoms', { size: 15, tone: 'muted' })
		})
	},
	nanotube: {
		name: 'nanotube',
		size: 'about 1 nm wide',
		surf: 'every atom',
		lines: [
			'graphene rolled into a tube',
			'about 1 nm wide',
			'very strong, light fibres',
			'a metal or a semiconductor'
		],
		draw: () => ({
			...honeycomb('T', 70, 170, 9, 4, 20, {
				keep: (x, y) => x > 75 && x < 335 && y > 160 && y < 280
			}),
			endL: circle(70, 220, 70, { tone: 'muted', scaleX: 0.3, origin: [70, 220] }),
			endR: circle(345, 220, 70, { tone: 'ink', scaleX: 0.3, origin: [345, 220] }),
			topE: segment(70, 150, 345, 150, { width: 2 }),
			botE: segment(70, 290, 345, 290, { width: 2 }),
			tL: text(210, 345, 'a rolled-up sheet', { size: 15, tone: 'muted' })
		})
	},
	bucky: {
		name: 'buckyball $\\ce{C60}$',
		size: '0.7 nm across',
		surf: 'every atom',
		lines: [
			'a molecule of 60 carbon atoms',
			'12 pentagons + 20 hexagons',
			'shaped like a football',
			'dissolves in some solvents'
		],
		draw: () => buckyball(200, 210)
	}
};

function carbon(raw: string) {
	const key = raw in FORMS ? raw : 'graphene';
	const f = FORMS[key]!;
	const e = f.draw();
	e.props = panel(410, 90, 365, f.lines, { title: f.name, size: 16, lineH: 48 });
	e.size = text(592, 360, f.size, { size: 16, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: { size: f.size, surf: f.surf, form: f.name }
	};
}

// ── step 7: why 12 pentagons ────────────────────────────────────────────────
function twelve(): Entities {
	return {
		...buckyball(200, 210),
		proof: panel(
			385,
			40,
			390,
			[
				'corners $V = \\dfrac{5p + 6h}{3}$ (3 rings per atom)',
				'edges $E = \\dfrac{5p + 6h}{2}$ (2 rings per bond)',
				'Euler, closed cage: $V - E + (p + h) = 2$',
				'$\\times 6$: $10p + 12h - 15p - 18h + 6p + 6h = 12$',
				'so $p = 12$, whatever $h$ is',
				'$h = 20$: $V = \\dfrac{60 + 120}{3} = 60$ atoms'
			],
			{ title: 'p pentagons, h hexagons', size: 15, lineH: 42, highlight: 4 }
		)
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...honeycomb('G', 75, 110, 6, 7, 26),
		gL: text(210, 405, 'graphene', { size: 15, tone: 'muted' }),
		rules: panel(
			400,
			40,
			380,
			[
				'1 nm = $10^{-9}$ m; nano: 1–100 nm',
				'Smaller particle → more surface',
				'Surface atoms: reactive, new colours',
				'Graphene: one layer, conducts',
				'Nanotubes: rolled-up graphene',
				'Fullerene cages: 12 pentagons'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'nanomaterials',
	title: 'Nanomaterials, graphene and buckyballs',
	summary:
		'Gold is yellow, yet gold particles 20 nanometres across are ruby red. Shrink a material far enough and its surface takes over, and carbon turns into sheets, tubes and footballs.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['giant-covalent', 'band-theory'],
	metrics: [
		{ key: 'size', label: 'Size' },
		{ key: 'surf', label: 'Atoms on the surface' },
		{ key: 'form', label: 'Carbon form' }
	],
	goals: [
		{ text: 'Use the nanometre and the 1–100 nm range of nanomaterials', step: 2 },
		{
			text: 'Work out the share of atoms on a particle’s surface, and why it grows as size falls',
			step: 4
		},
		{ text: 'Explain how size changes colour and reactivity', step: 5 },
		{
			text: 'Describe graphene, nanotubes and buckyballs and link their properties to bonding',
			step: 6
		},
		{ text: 'Prove that a closed carbon cage needs exactly 12 pentagons', step: 7 }
	],
	steps: [
		{
			short: 'Red gold',
			chapter: 'problem',
			title: 'Why are tiny gold particles red?',
			body: [
				'For centuries, glassmakers made ruby-red glass for windows by adding a pinch of gold. Today chemists make the same red by spreading tiny gold particles through water.',
				'A gold ring is yellow. These are the same gold atoms, so <b>why is the liquid red?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Each red particle is about 20 nanometres across. A nanometre is a billionth of a metre.'
			},
			changes: ['+ a gold ring', '+ a beaker of red gold particles'],
			metrics: { size: '?', surf: '?', form: '—' },
			scene: { entities: puzzle() }
		},
		{
			short: 'How small is nano',
			chapter: 'insight',
			title: 'From a hair to an atom',
			body: [
				'A <b>nanometre</b> (nm) is $10^{-9}$ m, a billionth of a metre. Line up about 3 gold atoms and they span 1 nm.',
				'A <b>nanomaterial</b> has particles or features between about 1 and 100 nm: bigger than single atoms, but too small to see even with an ordinary microscope.'
			],
			callout: {
				kind: 'tip',
				text: 'Each step along this scale is 10 times bigger than the last. A hair is about 4000 times wider than one of the red gold particles.'
			},
			changes: ['− ring and beaker', '+ a size scale from atoms to a hair', '+ the nano range'],
			metrics: { size: '20 nm', surf: '?', form: '—' },
			scene: { entities: scale() }
		},
		{
			short: 'On the surface',
			chapter: 'predict',
			title: 'How many atoms are on the surface?',
			body: [
				'Picture a gold nanoparticle as a cube of atoms, 10 along each edge: 1000 atoms, about 2.9 nm across. About what share of them sit on the surface?'
			],
			revealBody: [
				'<b>About half: 488 of 1000.</b> Peel off the outer layer and a cube 8 atoms along each edge is left inside: $8^3 = 512$ atoms. The other $1000 - 512 = 488$ are on the surface.',
				'In a 1 cm lump of gold, fewer than 2 atoms in 10 million are on the surface.'
			],
			callout: {
				kind: 'warn',
				text: 'A surface is not a thin, unimportant skin. In a nanoparticle about half the atoms are surface atoms, and they behave differently from the atoms inside.'
			},
			changes: [
				'− size scale',
				'+ a slice through a cube of 1000 gold atoms',
				'~ (after you answer) the surface atoms light up'
			],
			metrics: surface(false).metrics,
			predict: {
				question: 'About what share of the 1000 atoms are on the surface?',
				choices: [
					{
						text: 'about 1%: the surface is a thin skin',
						hint: 'For a big lump it is. Here one layer is a big part: count the outer ring of the slice.'
					},
					{
						text: 'about 10%',
						hint: 'In this slice the outer ring alone holds 36 of the 100 atoms, and in 3D the top and bottom layers add more.'
					},
					{ text: 'about half', correct: true },
					{
						text: 'all of them',
						hint: 'The atoms inside the outer layer, $8 \\times 8 \\times 8 = 512$ of them, are not on the surface.'
					}
				]
			},
			scene: surface(false).scene,
			live: ({ revealed }) => surface(revealed === true)
		},
		{
			short: 'Shrink it',
			chapter: 'explore',
			title: 'The smaller the particle, the more surface',
			body: [
				'Drag the slider to change the particle’s size. The smaller it is, the bigger the share of its atoms on the surface: 49% at 10 atoms across, 78% at 5.',
				'Surface atoms have fewer neighbours to bond to, so they are more reactive. That is why <b>nanoparticles behave differently</b> from a lump of the same substance.'
			],
			callout: {
				kind: 'tip',
				text: 'A catalyst works at its surface. Car exhausts use platinum and palladium as nanoparticles, so far less of these costly metals is needed.'
			},
			changes: ['~ surface atoms counted for any size', '+ slider: atoms along each edge'],
			metrics: shrink(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'n', label: 'Atoms along each edge', min: 2, max: 10, step: 1, value: 10 }
				]
			},
			scene: shrink(10).scene,
			live: (v) => shrink(Number(v.n))
		},
		{
			short: 'New properties',
			chapter: 'insight',
			title: 'Size changes colour and reactivity',
			body: [
				'In the red liquid, the electrons at the surface of each gold particle slosh back and forth together and absorb <b>green light</b>, about 520 nm. White light minus green looks ruby red. A big lump of gold absorbs blue instead, and looks yellow.',
				'Size changes other properties too: nanoparticles make better catalysts, and zinc oxide particles smaller than 100 nm block ultraviolet light yet look clear on skin.'
			],
			callout: {
				kind: 'insight',
				text: 'A nanoparticle is not a new substance. It is the same element or compound; only its size, and so its share of surface atoms, has changed.'
			},
			changes: [
				'− the slice',
				'+ three properties that change with size',
				'+ the light red gold absorbs'
			],
			metrics: { size: '20 nm', surf: 'about 8% at 20 nm', form: '—' },
			scene: { entities: effects() }
		},
		{
			short: 'Carbon shapes',
			chapter: 'explore',
			title: 'Carbon as sheets, tubes and balls',
			body: [
				'Diamond and graphite are giant structures of carbon. Peel off one layer of graphite and you have <b>graphene</b>: a sheet one atom thick. Roll it up and you have a <b>nanotube</b>; close it into a cage and you have a <b>buckyball</b>.',
				'Switch between them. In graphene each carbon uses 3 electrons in bonds and the 4th is shared over the whole sheet; its bands touch with no gap, so it conducts very well.'
			],
			callout: {
				kind: 'concept',
				text: 'Diamond uses all 4 electrons in bonds and has a band gap of 5.5 eV, so it doesn’t conduct. Same element, different bonding, different properties.'
			},
			changes: [
				'− the three properties',
				'+ a carbon form and its properties',
				'+ toggle: carbon form'
			],
			metrics: carbon('graphene').metrics,
			interact: {
				kind: 'toggle',
				key: 'f',
				label: 'Carbon form',
				value: 'graphene',
				options: [
					{ value: 'graphite', label: 'Graphite' },
					{ value: 'graphene', label: 'Graphene' },
					{ value: 'nanotube', label: 'Nanotube' },
					{ value: 'bucky', label: 'Buckyball' }
				]
			},
			scene: carbon('graphene').scene,
			live: (v) => carbon(String(v.f))
		},
		{
			short: 'Twelve pentagons',
			chapter: 'prove',
			title: 'Why every carbon cage has 12 pentagons',
			body: [
				'Count the corners and edges of a cage made of $p$ pentagons and $h$ hexagons. Three rings meet at every carbon atom, and two rings share every bond.',
				'Euler’s rule says corners − edges + faces = 2 for any closed cage without holes. Put the counts in and the hexagons cancel: <b>$p = 12$, always</b>. Twelve pentagons curve the sheet into a closed ball; with 20 hexagons you get $\\ce{C60}$.'
			],
			callout: {
				kind: 'tip',
				text: 'Hexagons alone make a flat sheet, graphene, which never closes. Bigger cages such as $\\ce{C70}$ still have exactly 12 pentagons, only more hexagons.'
			},
			changes: ['− toggle', '+ buckyball', '+ proof: 12 pentagons'],
			metrics: { size: '0.7 nm', surf: 'every atom', form: 'buckyball $\\ce{C60}$' },
			scene: { entities: twelve() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>nanometre</b> is $10^{-9}$ m; nanomaterials have particles or features about 1–100 nm across.</li><li>The smaller a particle, the bigger the share of its atoms on the surface: about half at 10 atoms across.</li><li>Surface atoms change properties: nanoparticles are better catalysts and can have new colours.</li><li><b>Graphene</b> is one layer of graphite; it conducts because every carbon has a delocalised electron. <b>Nanotubes</b> are rolled-up graphene.</li><li>A closed carbon cage always has 12 pentagons; $\\ce{C60}$ adds 20 hexagons.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: green chemistry. Designing reactions, catalysts and solvents so that less waste is made in the first place.'
			},
			changes: ['− buckyball and proof', '+ graphene', '+ rules'],
			metrics: { size: '1–100 nm', surf: 'grows as size falls', form: 'sheet, tube, ball' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question: 'A nanometre is $10^{-9}$ m. How many nanometres are there in 1 millimetre?',
			answer: 1000000,
			unit: 'nm',
			explain: '1 mm is $10^{-3}$ m, so $10^{-3} \\div 10^{-9} = 10^6$: a million nanometres.'
		},
		{
			kind: 'choice',
			question:
				'Why are gold nanoparticles much better catalysts than a lump of gold of the same mass?',
			choices: [
				{ text: 'Nanoparticles are made of a different kind of gold atom' },
				{ text: 'A much bigger share of their atoms is on the surface', correct: true },
				{ text: 'Nanoparticles are red, so they absorb more energy' },
				{ text: 'Small particles have stronger metallic bonds' }
			],
			explain:
				'Reactions happen at the surface, and surface atoms have fewer neighbours, so they are more reactive. Small particles have far more of them.'
		},
		{
			kind: 'choice',
			question: 'What is graphene?',
			choices: [
				{ text: 'a single layer of graphite, one atom thick', correct: true },
				{ text: 'a closed cage of 60 carbon atoms' },
				{ text: 'a rolled-up tube of carbon atoms' },
				{ text: 'a form of diamond with no gaps' }
			],
			explain:
				'Graphene is one sheet of graphite. Rolled up it makes a nanotube; closed into a cage, a buckyball such as $\\ce{C60}$.'
		}
	]
};

export default lesson;
