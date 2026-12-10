import type { Entity } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, seeing-cells.
 * The kit has no microscope field of view, so it is built here from a
 * circle (the field) and open polylines (rows of brick-shaped onion cells).
 *
 * Numbers: 1 mm = 1000 µm, 1 µm = 1000 nm. Unaided eye resolves about
 * 0.1 mm; light microscope about 0.2 µm = 200 nm; electron microscope about
 * 2 nm in practice for biological specimens (Campbell). Light microscopes
 * magnify usefully up to about ×1000. Worked example: 20 mm = 20 000 µm,
 * 20 000 ÷ 50 = 400. Size line: x = 70 + 94 × (log10(metres) + 9).
 */

type Entities = Record<string, Entity>;

// ── A microscope field of onion skin ────────────────────────────────────────
interface Field {
	cx: number;
	cy: number;
	r: number;
	/** Cell length and height on screen (0 = no cells visible). */
	L: number;
	h: number;
	/** Wall colour (stain). */
	tone: 'muted' | 'given' | 'ink';
	nuclei: boolean;
	prefix: string;
}

function field(f: Field): Entities {
	const out: Entities = {};
	out[`${f.prefix}fov`] = circle(f.cx, f.cy, f.r, {
		tone: f.tone === 'given' ? 'given' : 'muted',
		filled: true
	});
	if (f.L <= 0) return out;
	const top = f.cy - f.r;
	const rows = Math.ceil((2 * f.r) / f.h);
	const half = (y: number) => Math.sqrt(Math.max(0, f.r * f.r - (y - f.cy) ** 2)) - 3;
	let nuc = 0;
	for (let j = 0; j < rows; j++) {
		const yt = top + j * f.h + 4;
		const yb = yt + f.h;
		const w = Math.min(half(yt), half(Math.min(yb, f.cy + f.r)));
		if (w < 12) continue;
		const xl = f.cx - w;
		const xr = f.cx + w;
		const pts: number[] = [xl, yt];
		const off = j % 2 ? f.L / 2 : 0;
		const walls: number[] = [];
		for (let x = f.cx - 2 * f.r + off; x < xr; x += f.L) if (x > xl + 4) walls.push(x);
		const bottomOk = yb < f.cy + f.r - 2 && half(yb) > 12;
		for (const x of walls) {
			if (bottomOk) pts.push(x, yt, x, yb, x, yt);
			else pts.push(x, yt);
		}
		pts.push(xr, yt);
		out[`${f.prefix}row${j}`] = polygon(pts, { open: true, tone: f.tone, width: 1.8, fill: 0 });
		if (f.nuclei && bottomOk) {
			const edges = [xl, ...walls, xr];
			for (let k = 0; k + 1 < edges.length; k++) {
				const a = edges[k]!;
				const b = edges[k + 1]!;
				if (b - a < f.L * 0.8) continue;
				out[`${f.prefix}n${nuc++}`] = circle(
					a + (b - a) * 0.4,
					(yt + yb) / 2,
					Math.max(4, f.h / 8),
					{
						tone: 'unknown',
						filled: true
					}
				);
			}
		}
	}
	return out;
}

const FX = 560;
const FY = 235;
const FR = 160;

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		scale: polygon([60, 330, 90, 170, 160, 110, 250, 100, 300, 130, 230, 160, 170, 230, 140, 330], {
			tone: 'unknown',
			fill: 0.15
		}),
		scaleL: text(180, 365, 'one layer of an onion', { size: 15 }),
		peel: polygon([215, 205, 300, 190, 320, 250, 240, 268], {
			tone: 'muted',
			fill: 0.08,
			width: 1.5
		}),
		peelL: text(285, 290, 'thin inner skin', { size: 15 }),
		look: segment(330, 225, 390, 225, { arrow: 'end', tone: 'muted', width: 2 }),
		...field({ cx: FX, cy: FY, r: FR, L: 0, h: 0, tone: 'muted', nuclei: false, prefix: 'f' }),
		ask: text(FX, FY, '?', { size: 72, tone: 'unknown' }),
		fovL: text(FX, 420, 'under a microscope', { size: 16 })
	};
}

// ── Step 2: zoom toggle ─────────────────────────────────────────────────────
const MAGS: Record<string, { L: number; h: number; label: string; caption: string }> = {
	eye: { L: 0, h: 0, label: '×1 (your eye)', caption: 'clear and smooth: no detail' },
	x100: { L: 48, h: 17, label: '×100', caption: 'a pattern of tiny bricks' },
	x400: { L: 192, h: 68, label: '×400', caption: 'each brick is one cell' }
};

function zoom(mag: string) {
	const m = MAGS[mag] ?? MAGS.eye!;
	return {
		scene: {
			entities: {
				...field({
					cx: FX,
					cy: FY,
					r: FR,
					L: m.L,
					h: m.h,
					tone: 'muted',
					nuclei: false,
					prefix: 'f'
				}),
				magL: text(FX, 50, m.label, { size: 20, tone: 'accent' }),
				fovL: text(FX, 420, m.caption, { size: 16 }),
				lens: panel(
					40,
					110,
					300,
					['eyepiece lens: ×10', 'objective lens: ×10 or ×40', 'total: ×10 × ×40 = ×400'],
					{ title: 'Two lenses multiply', size: 16 }
				)
			}
		},
		metrics: { mag: m.label, res: '?' }
	};
}

// ── Step 3: magnification vs resolution ─────────────────────────────────────
function resolution(): Entities {
	return {
		blurA: circle(190, 220, 55, { tone: 'muted', filled: true }),
		blurB: circle(240, 220, 55, { tone: 'muted', filled: true }),
		blurL: text(215, 320, 'blurred: looks like one blob', { size: 16 }),
		blurT: text(215, 110, 'big, but poor resolution', { size: 17, tone: 'error' }),
		dotA: circle(540, 220, 22, { tone: 'unknown', filled: true }),
		dotB: circle(640, 220, 22, { tone: 'unknown', filled: true }),
		dotL: text(590, 320, 'sharp: clearly two dots', { size: 16 }),
		dotT: text(590, 110, 'good resolution', { size: 17, tone: 'result' }),
		mid: segment(400, 90, 400, 360, { dashed: true, tone: 'muted', width: 1.5 })
	};
}

// ── Steps 4–5: the size line ────────────────────────────────────────────────
const xOf = (metres: number) => 70 + 94 * (Math.log10(metres) + 9);
const TICKS: [number, string][] = [
	[1e-9, '1 nm'],
	[1e-8, '10 nm'],
	[1e-7, '100 nm'],
	[1e-6, '1 µm'],
	[1e-5, '10 µm'],
	[1e-4, '100 µm'],
	[1e-3, '1 mm'],
	[1e-2, '1 cm']
];

function sizeLine(tools: boolean): Entities {
	const out: Entities = {
		axis: segment(60, 200, 740, 200, { width: 2.5 }),
		units: text(400, 50, '1 mm = 1000 µm      1 µm = 1000 nm', { size: 18, tone: 'accent' })
	};
	TICKS.forEach(([m, l], i) => {
		out[`t${i}`] = segment(xOf(m), 192, xOf(m), 208, { width: 2 });
		out[`tl${i}`] = text(xOf(m), 228, l, { size: 14, bold: false });
	});
	const things: [number, string, number][] = [
		[3e-7, 'a virus, 300 nm', 160],
		[2e-6, 'a bacterium, 2 µm', 115],
		[5e-5, 'a leaf cell, 50 µm', 160]
	];
	things.forEach(([m, l, y], i) => {
		out[`o${i}`] = circle(xOf(m), 200, 6, { tone: 'unknown', filled: true });
		out[`ol${i}`] = text(xOf(m), y, l, { size: 15 });
		out[`ok${i}`] = segment(xOf(m), y + 12, xOf(m), 192, { tone: 'muted', width: 1.2 });
	});
	if (tools) {
		const bars: [string, number, string, 'result' | 'blue' | 'unknown', number][] = [
			['eye', 1e-4, 'your eye: down to about 0.1 mm', 'result', 280],
			['lm', 2e-7, 'light microscope: down to about 200 nm', 'blue', 330],
			['em', 2e-9, 'electron microscope: down to about 2 nm', 'unknown', 380]
		];
		for (const [id, m, l, tone, y] of bars) {
			out[`${id}Bar`] = segment(xOf(m), y, 740, y, { tone, width: 8 });
			out[`${id}L`] = text(740, y - 20, l, { size: 15, anchor: 'end', tone });
		}
	}
	return out;
}

// ── Step 6: working out magnification ───────────────────────────────────────
function measure(): Entities {
	return {
		photo: rect(50, 120, 330, 210, { tone: 'muted', fill: 0.06, width: 1.5 }),
		photoL: text(215, 100, 'a photo taken through the microscope', { size: 15 }),
		cellBox: rect(90, 190, 250, 80, { tone: 'muted', fill: 0.12, width: 2.5 }),
		nucleus: circle(170, 230, 10, { tone: 'unknown', filled: true }),
		ruler: segment(90, 300, 340, 300, { arrow: 'both', tone: 'accent', width: 2 }),
		rulerL: text(215, 360, 'measures 20 mm in the photo', { size: 15, tone: 'accent' }),
		work: panel(
			420,
			110,
			350,
			[
				'$\\text{magnification} = \\dfrac{\\text{image size}}{\\text{actual size}}$',
				'real cell: 50 µm long',
				'20 mm = 20 000 µm',
				'20 000 ÷ 50 = ×400'
			],
			{ title: 'Magnification', size: 16, highlight: 3 }
		)
	};
}

// ── Step 7: stains ──────────────────────────────────────────────────────────
function stains(): Entities {
	return {
		...field({
			cx: 210,
			cy: 215,
			r: 140,
			L: 168,
			h: 60,
			tone: 'muted',
			nuclei: false,
			prefix: 'u'
		}),
		uL: text(210, 395, 'no stain: walls faint', { size: 16 }),
		...field({ cx: 590, cy: 215, r: 140, L: 168, h: 60, tone: 'given', nuclei: true, prefix: 's' }),
		sL: text(590, 395, 'iodine: walls and nuclei show', { size: 16, tone: 'given' }),
		magL: text(400, 50, '×400', { size: 20, tone: 'accent' })
	};
}

// ── Step 8: answer ──────────────────────────────────────────────────────────
function answer(): Entities {
	return {
		...field({ cx: 300, cy: 225, r: 170, L: 204, h: 72, tone: 'given', nuclei: true, prefix: 'a' }),
		magL: text(300, 36, '×400, iodine stain', { size: 17, tone: 'accent' }),
		wallP: segment(510, 120, 405, 131, { tone: 'muted', width: 1.3 }),
		wallL: text(520, 120, 'cell wall', { size: 16, anchor: 'start' }),
		nucP: segment(510, 200, 346, 170, { tone: 'muted', width: 1.3 }),
		nucL: text(520, 200, 'nucleus', { size: 16, anchor: 'start' }),
		cytP: segment(510, 280, 420, 262, { tone: 'muted', width: 1.3 }),
		cytL: text(520, 280, 'cytoplasm', { size: 16, anchor: 'start' }),
		oneL: text(520, 360, 'one brick = one cell', { size: 17, anchor: 'start', tone: 'result' })
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...field({ cx: 200, cy: 225, r: 150, L: 180, h: 64, tone: 'given', nuclei: true, prefix: 'a' }),
		r1: text(560, 120, 'magnification: how big', { size: 18 }),
		r2: text(560, 170, 'resolution: how sharp', { size: 18 }),
		r3: text(560, 220, 'light: about 200 nm', { size: 18, tone: 'blue' }),
		r4: text(560, 270, 'electron: about 2 nm', { size: 18, tone: 'unknown' }),
		r5: text(560, 320, 'image ÷ actual = magnification', { size: 18, tone: 'accent' })
	};
}

const DONE = { mag: 'up to ×1000 (light)', res: 'about 200 nm (light)' };

const lesson: LessonInput = {
	id: 'seeing-cells',
	title: 'Microscopes: seeing what eyes cannot',
	summary:
		'The thin skin inside an onion looks like clear plastic. Under a microscope it turns into a brick wall. Learn what microscopes do, how small things are measured, and why a bigger picture is not always a sharper one.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['is-it-alive'],
	metrics: [
		{ key: 'mag', label: 'Magnification' },
		{ key: 'res', label: 'Finest detail' }
	],
	goals: [
		{ text: 'Say what a light microscope shows in onion skin', step: 2 },
		{ text: 'Tell magnification apart from resolution', step: 3 },
		{ text: 'Convert between mm, µm and nm', step: 4 },
		{ text: 'Compare the eye, light and electron microscopes', step: 5 },
		{ text: 'Work out magnification from image size and actual size', step: 6 },
		{ text: 'Explain why cells are stained', step: 7 }
	],
	steps: [
		{
			short: 'Onion skin',
			chapter: 'problem',
			title: 'Clear film, or a hidden wall?',
			body: [
				'Peel the thin skin from the inside of one layer of an onion. It is clear and smooth, like a scrap of cling film. Hold it up to the light and you see nothing inside it.',
				'Put the same skin under a microscope and it looks completely different. <b>What is hiding in it?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'This skin is one of the easiest things to look at under a microscope: it is only one cell thick, so light passes straight through.'
			},
			changes: ['+ a layer of onion and its thin skin', '+ a microscope view with a question mark'],
			metrics: { mag: '?', res: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Zooming in',
			chapter: 'explore',
			title: 'Zoom in and the bricks appear',
			body: [
				'Switch between your eye, ×100 and ×400. At ×100 a pattern of tiny bricks appears. At ×400 each brick fills a good part of the view.',
				'A light microscope bends light through two lenses. Their powers multiply: a ×10 eyepiece with a ×40 objective gives a picture <b>400 times bigger</b>. This is the <b>magnification</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The “×” is read as “times”: ×400 means the picture is 400 times wider than the real thing.'
			},
			changes: ['~ the view: switch between eye, ×100 and ×400', '+ how two lenses multiply'],
			metrics: zoom('eye').metrics,
			interact: {
				kind: 'toggle',
				key: 'mag',
				label: 'Look with',
				value: 'eye',
				options: [
					{ value: 'eye', label: 'Eye' },
					{ value: 'x100', label: '×100' },
					{ value: 'x400', label: '×400' }
				]
			},
			scene: zoom('eye').scene,
			live: (v) => zoom(String(v.mag))
		},
		{
			short: 'Bigger vs sharper',
			chapter: 'insight',
			title: 'A bigger picture is not always a sharper one',
			body: [
				'Blow up a small phone photo on a big screen. It gets bigger, but no new detail appears: it only gets blurrier.',
				'Microscopes have the same limit. How far apart two points must be before you can see them as two is the <b>resolution</b>. Magnification makes things bigger; <b>resolution decides how much detail you can see</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Adding stronger lenses past a point gives “empty magnification”: a bigger blur. A light microscope stops being useful at about ×1000.'
			},
			changes: ['− the onion view', '+ two dots seen blurred and seen sharp'],
			metrics: { mag: 'up to ×1000 (light)', res: '?' },
			scene: { entities: resolution() }
		},
		{
			short: 'Tiny units',
			chapter: 'technique',
			title: 'Millimetres, micrometres, nanometres',
			body: [
				'Cells are measured in <b>micrometres</b> (µm): a thousandth of a millimetre. Smaller things still use <b>nanometres</b> (nm): a thousandth of a micrometre.',
				'Each mark on this line is ten times the one before. A typical leaf cell is about 50 µm across, so 20 of them side by side make 1 mm. A bacterium is about 2 µm long. A virus such as tobacco mosaic virus is about 300 nm long.'
			],
			callout: {
				kind: 'tip',
				text: 'To go from mm to µm, multiply by 1000. To go from µm to nm, multiply by 1000 again.'
			},
			changes: [
				'− the dots',
				'+ a size line from 1 nm to 1 cm',
				'+ a virus, a bacterium and a leaf cell on it'
			],
			metrics: { mag: 'up to ×1000 (light)', res: '?' },
			scene: { entities: sizeLine(false) }
		},
		{
			short: 'Eye, light, electron',
			chapter: 'insight',
			title: 'What each tool can see',
			body: [
				'Your eye can separate two points about <b>0.1 mm</b> apart. A light microscope reaches about <b>200 nm</b>, about 500 times finer: enough to see cells and the biggest parts inside them.',
				'An <b>electron microscope</b> uses a beam of electrons instead of light and reaches about <b>2 nm</b> for cells, around 100 times finer again. The machine itself can do better on non-living samples, so some books quote 0.5 nm or less. It shows the tiny parts inside cells and lets us see viruses.'
			],
			callout: {
				kind: 'insight',
				text: 'The catch: electron microscopes work in a vacuum, so the cells must be dead and specially prepared. Their pictures are black and white; colours in textbook photos are added later.'
			},
			changes: ['+ bars for the eye, the light microscope and the electron microscope'],
			metrics: { mag: 'up to ×1000 (light)', res: 'about 200 nm (light)' },
			scene: { entities: sizeLine(true) }
		},
		{
			short: 'Working it out',
			chapter: 'technique',
			title: 'How much has it been magnified?',
			body: [
				'A cell is 50 µm long. In a photo it measures 20 mm. How many times bigger is the photo?',
				'Divide the size in the picture by the real size: <b>magnification = image size ÷ actual size</b>. First put both in the same unit: 20 mm is 20 000 µm. Then 20 000 ÷ 50 = <b>×400</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The most common slip is mixing units. Always change mm into µm (× 1000) before you divide.'
			},
			changes: ['− the size line', '+ a photo of a cell with a ruler', '+ the magnification sum'],
			metrics: DONE,
			scene: { entities: measure() }
		},
		{
			short: 'Stains',
			chapter: 'technique',
			title: 'Stains make clear things visible',
			body: [
				'Most cells are nearly see-through, so their parts are hard to make out. A drop of <b>stain</b>, a coloured dye, soaks into some parts more than others.',
				'Iodine turns onion cell walls and nuclei yellow-brown. Safranin stains plant cells red, and methylene blue makes the nuclei of cheek cells blue.'
			],
			callout: {
				kind: 'tip',
				text: 'Iodine also turns starch blue-black, so it is used to find starch in a potato slice as well.'
			},
			changes: ['− the photo and sum', '+ the same onion cells, unstained and stained with iodine'],
			metrics: DONE,
			scene: { entities: stains() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The clear film is a wall of cells',
			body: [
				'So the clear onion skin was never empty. It is <b>one layer of cells</b>, packed side by side like bricks. Each one has a wall around it and a nucleus inside.',
				'Your eye could not see them because each cell is far smaller than the 0.1 mm your eye can separate.'
			],
			callout: {
				kind: 'concept',
				text: 'The neat bricks are real, but the colours are not: the stain added them. A living onion cell is almost colourless.'
			},
			changes: ['~ one big stained view at ×400', '+ labels: cell wall, nucleus, cytoplasm'],
			metrics: DONE,
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Magnification</b> is how many times bigger the image is; <b>resolution</b> is the smallest gap you can still see as a gap.</li><li>1 mm = 1000 <b>µm</b>; 1 µm = 1000 <b>nm</b>. Most plant cells are 10–100 µm across.</li><li>Eye: about 0.1 mm. <b>Light microscope</b>: about 200 nm, up to about ×1000. <b>Electron microscope</b>: about 2 nm, dead samples only.</li><li><b>Magnification = image size ÷ actual size</b>, in the same units.</li><li><b>Stains</b> such as iodine, safranin and methylene blue make cell parts visible.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: who first saw cells, and how one idea grew into the cell theory.'
			},
			changes: ['~ the stained cells', '+ the five ideas'],
			metrics: DONE,
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A pollen grain is 40 µm across. In a drawing it is 80 mm across. What is the magnification of the drawing?',
			answer: 2000,
			unit: '×',
			explain: '80 mm is 80 000 µm, and 80 000 ÷ 40 = 2000, so the drawing is ×2000.'
		},
		{
			kind: 'choice',
			question:
				'A student swaps to a much stronger lens on a light microscope, but two tiny dots still look like one blur. Why?',
			choices: [
				{ text: 'The lens is dirty; cleaning it will always split the dots' },
				{
					text: 'The dots are closer than the microscope’s resolution, so more magnification cannot help',
					correct: true
				},
				{ text: 'Magnification is too low; a bigger number always shows more' },
				{ text: 'The dots are not stained' }
			],
			explain:
				'Detail closer together than about 200 nm cannot be separated with light, however much the image is enlarged.'
		},
		{
			kind: 'choice',
			question: 'How many micrometres are there in 0.5 mm?',
			choices: [
				{ text: '5 µm' },
				{ text: '50 µm' },
				{ text: '500 µm', correct: true },
				{ text: '5000 µm' }
			],
			explain: '1 mm is 1000 µm, so 0.5 mm is 500 µm.'
		},
		{
			kind: 'choice',
			question: 'Why can an electron microscope not be used to watch a living cell divide?',
			choices: [
				{ text: 'Its pictures are too blurry to show cells' },
				{ text: 'It only magnifies about ×10' },
				{
					text: 'The sample sits in a vacuum and must be dead and specially prepared',
					correct: true
				},
				{ text: 'Electrons cannot pass near cells' }
			],
			explain:
				'Electron microscopes need a vacuum, so samples are dead; living cells are watched with light microscopes.'
		}
	]
};

export default lesson;
