import type { Entity } from '@dfs/engine';
import { BIO, lifeCycle, skeletonJoint } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 07, `how-muscles-contract`.
 * Facts: NCERT Class 11 ch. 17 (Locomotion and Movement): fascicles, fibres,
 * sarcolemma, sarcoplasmic reticulum (Ca²⁺ store), A band (anisotropic, thick
 * myosin), I band (isotropic, thin actin) bisected by the Z line, H zone,
 * M line; troponin and tropomyosin; cross-bridge cycle with ATP; red and
 * white fibres; 206 bones = axial 80 + appendicular 126; fibrous,
 * cartilaginous and synovial joints; the six disorders.
 * Lengths (Guyton & Hall): thick filaments about 1.6 µm; thin filaments
 * about 1 µm each side of the Z line; sarcomere about 2.5 µm relaxed,
 * about 2.0 µm contracted (rounded, said "about" in the text).
 *
 * The sarcomere, the zoom ladder and the fibre cross-sections are built from
 * generic shapes here (the bio kit has no sarcomere entity). The sarcomere
 * keeps the same ids at every length, so the filaments slide between steps.
 */

type Entities = Record<string, Entity>;

const ACTIN = 'blue' as const;
const MYOSIN = BIO.energy; // rust, the kit's muscle tone

// ── The sarcomere ───────────────────────────────────────────────────────────
interface SarcOpts {
	cx: number;
	cy: number;
	/** Sarcomere length in µm. */
	L: number;
	/** Scene units per µm. */
	k: number;
	/** Brackets and band names. */
	bands?: boolean;
	ghost?: boolean;
}

const THICK_ROWS = [-30, 0, 30];
const THIN_ROWS = [-45, -15, 15, 45];
const THICK_UM = 1.6;
const THIN_UM = 1.0;

function bracket(id: string, x0: number, x1: number, y: number, down: boolean): Entities {
	const t = down ? 8 : -8;
	return {
		[`${id}h`]: segment(x0, y, x1, y, { width: 2, tone: 'ink' }),
		[`${id}a`]: segment(x0, y, x0, y + t, { width: 2, tone: 'ink' }),
		[`${id}b`]: segment(x1, y, x1, y + t, { width: 2, tone: 'ink' })
	};
}

function sarcomere(p: string, o: SarcOpts): Entities {
	const { cx, cy, L, k } = o;
	const s = k / 200; // vertical spacing scales with size
	const zl = cx - (L / 2) * k;
	const zr = cx + (L / 2) * k;
	const tl = cx - (THICK_UM / 2) * k;
	const tr = cx + (THICK_UM / 2) * k;
	const out: Entities = {};
	const op = o.ghost ? { dashed: true } : {};
	out[`${p}zl`] = segment(zl, cy - 62 * s, zl, cy + 62 * s, { width: 4, tone: 'ink', ...op });
	out[`${p}zr`] = segment(zr, cy - 62 * s, zr, cy + 62 * s, { width: 4, tone: 'ink', ...op });
	out[`${p}m`] = segment(cx, cy - 40 * s, cx, cy + 40 * s, {
		width: 2,
		tone: 'muted',
		dashed: true
	});
	THIN_ROWS.forEach((dy, i) => {
		const y = cy + dy * s;
		out[`${p}al${i}`] = segment(zl, y, zl + THIN_UM * k, y, { width: 4, tone: ACTIN, ...op });
		out[`${p}ar${i}`] = segment(zr, y, zr - THIN_UM * k, y, { width: 4, tone: ACTIN, ...op });
	});
	THICK_ROWS.forEach((dy, i) => {
		const y = cy + dy * s;
		out[`${p}my${i}`] = segment(tl, y, tr, y, { width: 8, tone: MYOSIN, ...op });
		if (o.ghost) return;
		// myosin heads: four per side, above and below, angled towards the Z lines
		for (let j = 0; j < 4; j++) {
			const off = (0.14 + 0.15 * j) * k;
			for (const side of [-1, 1]) {
				const x = cx + side * off;
				out[`${p}h${i}${j}${side > 0 ? 'r' : 'l'}u`] = segment(
					x,
					y - 4,
					x + side * 6 * s,
					y - 11 * s,
					{
						width: 2.5,
						tone: MYOSIN
					}
				);
				out[`${p}h${i}${j}${side > 0 ? 'r' : 'l'}d`] = segment(
					x,
					y + 4,
					x + side * 6 * s,
					y + 11 * s,
					{
						width: 2.5,
						tone: MYOSIN
					}
				);
			}
		}
	});
	if (o.bands) {
		const top = cy - 95;
		const bot = cy + 95;
		Object.assign(out, bracket(`${p}A`, tl, tr, top, true));
		out[`${p}At`] = text(cx, top - 20, `A band (dark): thick filaments, about ${THICK_UM} µm`, {
			size: 16,
			tone: MYOSIN
		});
		Object.assign(out, bracket(`${p}Il`, zl, tl, bot, false));
		Object.assign(out, bracket(`${p}Ir`, tr, zr, bot, false));
		const iw = (tl - zl) / k;
		out[`${p}It`] = text(zl - 6, bot + 24, `I band (light): ${iw.toFixed(2)} µm each side`, {
			size: 16,
			tone: ACTIN,
			anchor: 'start'
		});
		const hl = zl + THIN_UM * k;
		const hr = zr - THIN_UM * k;
		const hw = Math.max(0, hr - hl);
		Object.assign(out, bracket(`${p}H`, cx - hw / 2, cx + hw / 2, cy - 55 * s - 8, true));
		out[`${p}Ht`] = text(cx, cy - 55 * s - 24, hw > 4 ? 'H zone' : 'H zone gone', {
			size: 14,
			tone: 'muted'
		});
		out[`${p}zlt`] = text(zl, cy + 62 * s + 18, 'Z', { size: 16 });
		out[`${p}zrt`] = text(zr, cy + 62 * s + 18, 'Z', { size: 16 });
		out[`${p}mt`] = text(cx, cy + 62 * s + 18, 'M', { size: 16, tone: 'muted' });
		Object.assign(out, bracket(`${p}S`, zl, zr, bot + 50, false));
		out[`${p}St`] = text(
			cx,
			bot + 72,
			`one sarcomere, Z line to Z line: about ${L.toFixed(1)} µm`,
			{
				size: 16
			}
		);
	}
	return out;
}

const sarcMetrics = (L: number) => ({
	sarc: `about ${L.toFixed(1)} µm`,
	aband: `about ${THICK_UM} µm`,
	iband: `about ${(L - THICK_UM).toFixed(1)} µm`
});

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	const out: Entities = {
		arm: skeletonJoint(175, 250, 'hinge', {
			s: 0.62,
			angle: 120,
			highlight: 'biceps',
			highlightTone: 'error'
		}),
		armT: text(175, 330, 'biceps shortened', { size: 16 }),
		strip: rect(330, 150, 440, 50, { tone: 'muted', fill: 0.05, width: 2 }),
		q: text(550, 265, '?', { size: 44, tone: 'unknown' }),
		t1: text(550, 320, 'Inside: protein strands', { size: 17 }),
		t2: text(550, 348, 'none of them gets shorter', { size: 17 }),
		t3: text(550, 120, 'zoom into the biceps', { size: 16, tone: 'muted' })
	};
	for (let i = 0; i < 8; i++)
		out[`band${i}`] = rect(345 + i * 52, 150, 24, 50, { tone: MYOSIN, fill: 0.35, width: 0 });
	return out;
}

// ── Step 2: zoom ladder ─────────────────────────────────────────────────────
function ladder(): Entities {
	const out: Entities = {
		mus: polygon([40, 200, 70, 168, 100, 158, 130, 168, 160, 200, 130, 232, 100, 242, 70, 232], {
			tone: 'error',
			fill: 0.3,
			width: 2
		}),
		fas: circle(255, 200, 48, { tone: 'error' }),
		fib: rect(345, 178, 110, 44, { tone: 'error', fill: 0.15, width: 2 }),
		myo: rect(500, 190, 110, 20, { tone: 'muted', fill: 0, width: 2 }),
		sz1: segment(660, 170, 660, 230, { width: 3, tone: 'ink' }),
		sz2: segment(750, 170, 750, 230, { width: 3, tone: 'ink' }),
		sa: segment(680, 200, 730, 200, { width: 7, tone: MYOSIN }),
		si1: segment(660, 186, 700, 186, { width: 3, tone: ACTIN }),
		si2: segment(750, 186, 710, 186, { width: 3, tone: ACTIN }),
		si3: segment(660, 214, 700, 214, { width: 3, tone: ACTIN }),
		si4: segment(750, 214, 710, 214, { width: 3, tone: ACTIN })
	};
	[
		[240, 182],
		[270, 182],
		[225, 205],
		[255, 205],
		[285, 205],
		[240, 228],
		[270, 228]
	].forEach(([x, y], i) => (out[`f${i}`] = circle(x!, y!, 12, { tone: 'error', filled: true })));
	[360, 395, 430].forEach(
		(x, i) => (out[`n${i}`] = circle(x, 184, 4, { tone: 'unknown', filled: true }))
	);
	for (let i = 0; i < 9; i++)
		out[`st${i}`] = segment(352 + i * 12, 192, 352 + i * 12, 220, { width: 1.5, tone: 'error' });
	for (let i = 0; i < 4; i++)
		out[`mb${i}`] = rect(506 + i * 27, 190, 14, 20, { tone: MYOSIN, fill: 0.45, width: 0 });
	[
		[160, 230],
		[310, 345],
		[465, 495],
		[620, 655]
	].forEach(
		([a, b], i) =>
			(out[`z${i}`] = segment(a!, 200, b!, 200, { arrow: 'end', width: 2, tone: 'muted' }))
	);
	const cap: [number, string, string][] = [
		[100, 'muscle', 'many bundles'],
		[255, 'bundle', '(fascicle)'],
		[400, 'muscle fibre', '10–80 µm wide'],
		[555, 'myofibril', 'about 1 µm wide'],
		[705, 'sarcomere', 'about 2–2.5 µm']
	];
	cap.forEach(([x, a, b], i) => {
		out[`c${i}`] = text(x, 285, a, { size: 16 });
		out[`d${i}`] = text(x, 308, b, { size: 14, bold: false, tone: 'muted' });
	});
	out.note1 = text(400, 370, 'One fibre is one long cell with many nuclei.', {
		size: 16,
		bold: false
	});
	out.note2 = text(400, 396, 'It is packed with myofibrils: chains of sarcomeres, end to end.', {
		size: 16,
		bold: false
	});
	return out;
}

// ── Step 5: the cycle ───────────────────────────────────────────────────────
function cycle(): Entities {
	return {
		ring: lifeCycle(
			400,
			225,
			[
				'1 head binds actin',
				'2 power stroke',
				'3 ATP binds: head lets go',
				'4 ATP split: head re-cocks'
			],
			{
				title: 'cross-bridge cycle',
				active: 1,
				rx: 225,
				ry: 150
			}
		)
	};
}

// ── Step 6: the calcium trigger ─────────────────────────────────────────────
function chainBox(
	id: string,
	x: number,
	y: number,
	a: string,
	b: string,
	tone: 'given' | 'teal' | 'accent' | 'blue'
): Entities {
	return {
		[`${id}r`]: rect(x - 115, y - 40, 230, 80, { tone, fill: 0.12, width: 2 }),
		[`${id}a`]: text(x, y - 11, a, { size: 15 }),
		[`${id}b`]: text(x, y + 13, b, { size: 15, bold: false })
	};
}

function calcium(): Entities {
	return {
		...chainBox('b1', 140, 120, 'Nerve impulse arrives', 'at the muscle', 'given'),
		...chainBox('b2', 400, 120, 'Acetylcholine', 'crosses to the fibre', 'given'),
		...chainBox('b3', 660, 120, 'Impulse spreads over', 'the fibre membrane', 'teal'),
		...chainBox('b4', 660, 300, 'Sarcoplasmic reticulum', 'releases Ca²⁺', 'blue'),
		...chainBox('b5', 400, 300, 'Ca²⁺ binds troponin', 'binding sites uncovered', 'blue'),
		...chainBox('b6', 140, 300, 'Myosin heads grab actin', 'filaments slide', 'accent'),
		a1: segment(257, 120, 283, 120, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a2: segment(517, 120, 543, 120, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a3: segment(660, 162, 660, 258, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a4: segment(543, 300, 517, 300, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a5: segment(283, 300, 257, 300, { arrow: 'end', width: 2.5, tone: 'muted' }),
		off: text(400, 395, 'To relax: Ca²⁺ is pumped back into store, the sites are covered again', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 7: red and white fibres ────────────────────────────────────────────
function fibres(): Entities {
	const out: Entities = {
		red: circle(200, 160, 85, { tone: 'error', filled: true }),
		white: circle(600, 160, 85, { tone: 'muted', filled: true }),
		redT: text(200, 270, 'red fibre', { size: 18, tone: 'error' }),
		whiteT: text(600, 270, 'white fibre', { size: 18 }),
		redA: text(200, 300, 'much myoglobin, many mitochondria', { size: 15, bold: false }),
		redB: text(200, 324, 'aerobic: slow to tire', { size: 15, bold: false }),
		whiteA: text(600, 300, 'little myoglobin, fewer mitochondria', { size: 15, bold: false }),
		whiteB: text(600, 324, 'more anaerobic: fast but tires sooner', { size: 15, bold: false }),
		key1: circle(272, 395, 6, { tone: MYOSIN, filled: true }),
		key2: text(286, 395, '= one mitochondrion (not to scale)', {
			size: 15,
			anchor: 'start',
			bold: false
		})
	};
	const ring = (cx: number, n: number, p: string) => {
		for (let i = 0; i < n; i++) {
			const a = (i / n) * Math.PI * 2 + 0.3;
			const r = i % 2 ? 58 : 34;
			out[`${p}${i}`] = circle(cx + r * Math.cos(a), 160 + r * Math.sin(a), 6, {
				tone: MYOSIN,
				filled: true
			});
		}
	};
	ring(200, 18, 'rm');
	ring(600, 5, 'wm');
	return out;
}

// ── Step 8: counting the bones ──────────────────────────────────────────────
function bones(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['Axial skeleton: 80', '', 'Appendicular skeleton: 126', ''],
				['skull', '29', 'arms (30 each)', '60'],
				['backbone (vertebrae)', '26', 'legs (30 each)', '60'],
				['breastbone (sternum)', '1', 'shoulder girdles', '4'],
				['ribs (12 pairs)', '24', 'hip girdle (2 hip bones)', '2']
			],
			{ colW: [200, 70, 240, 70], rowH: 44, size: 16 }
		),
		sk: text(400, 320, 'Skull 29 = cranium 8 + face 14 + hyoid 1 + ear ossicles 6', {
			size: 16,
			bold: false
		}),
		tot: text(400, 360, '80 + 126 = 206 bones in a typical adult', { size: 19, tone: 'accent' }),
		ax: text(400, 400, 'axial: the body’s central column   ·   appendicular: limbs and girdles', {
			size: 15,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 9: joints ──────────────────────────────────────────────────────────
function joints(): Entities {
	return {
		t: table(
			25,
			70,
			[
				['Joint', 'Movement', 'Example'],
				['fibrous', 'none', 'skull sutures'],
				['cartilaginous', 'a little', 'between vertebrae'],
				['synovial', 'free', 'knee, shoulder, hip']
			],
			{ colW: [130, 100, 190], rowH: 44, size: 16, highlightRow: 3 }
		),
		syn: text(25, 300, 'Synovial kinds: ball and socket (shoulder),', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		syn2: text(25, 324, 'hinge (knee), pivot (atlas on axis), gliding', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		syn3: text(25, 348, '(between carpals), saddle (base of the thumb)', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		j: skeletonJoint(565, 215, 'hinge', {
			view: 'joint',
			s: 0.85,
			labels: ['cartilage', 'fluid'],
			label: 'a synovial joint (elbow)'
		})
	};
}

// ── Step 10: disorders ──────────────────────────────────────────────────────
function disorders(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['Disorder', 'What goes wrong'],
				['myasthenia gravis', 'immune attack on the nerve–muscle junction: weakness'],
				['muscular dystrophy', 'skeletal muscle slowly breaks down; mostly genetic'],
				['tetany', 'rapid muscle spasms when blood Ca²⁺ is too low'],
				['arthritis', 'inflammation of joints'],
				['osteoporosis', 'bone mass falls with age; fractures more likely'],
				['gout', 'uric acid crystals build up in joints: inflammation']
			],
			{ colW: [210, 510], rowH: 46, size: 16 }
		)
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...sarcomere('r', { cx: 400, cy: 120, L: 2.5, k: 130 }),
		...sarcomere('c', { cx: 400, cy: 300, L: 2.0, k: 130 }),
		rt: text(110, 120, 'relaxed', { size: 16 }),
		ct: text(110, 300, 'contracted', { size: 16 }),
		dn: segment(400, 185, 400, 235, { arrow: 'end', width: 2.5, tone: 'muted' }),
		ab: text(690, 120, 'A band same', { size: 15, tone: MYOSIN }),
		ib: text(690, 300, 'I band shorter', { size: 15, tone: ACTIN }),
		end: text(400, 410, 'Filaments slide; none of them shrinks.', { size: 17 })
	};
}

function slide(pct: number) {
	const c = Math.max(0, Math.min(100, pct));
	const L = 2.5 - (0.5 * c) / 100;
	return {
		scene: { entities: sarcomere('s', { cx: 400, cy: 215, L, k: 200, bands: true }) },
		metrics: sarcMetrics(L)
	};
}

const lesson: LessonInput = {
	id: 'how-muscles-contract',
	title: 'Sliding filaments: how a muscle shortens',
	summary:
		'A muscle gets shorter, yet none of the protein strands inside it shrink. Zoom down to the sarcomere and watch actin and myosin slide, driven by calcium and ATP.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['muscles-and-joints', 'muscle-and-nervous-tissue'],
	metrics: [
		{ key: 'sarc', label: 'Sarcomere' },
		{ key: 'aband', label: 'A band' },
		{ key: 'iband', label: 'I band (both sides)' },
		{ key: 'bones', label: 'Bones' }
	],
	goals: [
		{ text: 'Name the parts of a sarcomere and say which bands change length', step: 3 },
		{ text: 'Explain contraction as filaments sliding, driven by the cross-bridge cycle', step: 5 },
		{ text: 'Describe how calcium switches contraction on and off', step: 6 },
		{ text: 'Count the axial and appendicular bones and name the joint types', step: 9 }
	],
	steps: [
		{
			short: 'Shorter, not shrunk',
			chapter: 'problem',
			title: 'How can a muscle shorten when nothing in it shrinks?',
			body: [
				'Bend your arm and feel your biceps get shorter and fatter. Under a microscope, a muscle is full of long protein strands.',
				'Here is the puzzle. Measure those strands in a relaxed muscle and in a contracted one: <b>they are the same length</b>. So how does the whole muscle get shorter?'
			],
			changes: [
				'+ arm with the biceps contracted',
				'+ a striped strip from inside the muscle, with a “?”'
			],
			metrics: { sarc: '?', aband: '?', iband: '?', bones: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'From a muscle to a sarcomere',
			body: [
				'A skeletal muscle is made of bundles called <b>fascicles</b>. Each bundle holds many <b>muscle fibres</b>. A fibre is one long cell with many nuclei, wrapped in a membrane called the <b>sarcolemma</b>.',
				'Each fibre is packed with thinner threads, the <b>myofibrils</b>. Their light and dark stripes repeat in units called <b>sarcomeres</b>. The sarcomere is the unit that contracts.'
			],
			callout: {
				kind: 'concept',
				text: '<i>Sarco-</i> means flesh: sarcolemma (flesh + husk), sarcomere (flesh + part), sarcoplasm (the fibre’s cytoplasm).'
			},
			changes: [
				'− arm and strip',
				'+ zoom ladder: muscle → bundle → fibre → myofibril → sarcomere'
			],
			metrics: { sarc: 'about 2–2.5 µm', aband: '?', iband: '?', bones: '?' },
			scene: { entities: ladder() }
		},
		{
			short: 'Thick and thin',
			chapter: 'explore',
			title: 'Two kinds of filament, overlapping',
			body: [
				'A sarcomere runs from one <b>Z line</b> to the next. Thin filaments of the protein <b>actin</b> (blue) are anchored to each Z line. Thick filaments of <b>myosin</b> (rust) sit in the middle, held by the <b>M line</b>.',
				'Where the thick filaments are, the stripe looks dark: the <b>A band</b>. Near each Z line there is only actin, so it looks light: the <b>I band</b>. The middle of the A band, where no actin reaches, is the <b>H zone</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The letters come from how the bands bend polarised light: A for <i>anisotropic</i>, I for <i>isotropic</i>. In practice: A band = the length of the myosin; I band = actin only.'
			},
			changes: ['− zoom ladder', '+ one relaxed sarcomere with its bands named'],
			metrics: { ...sarcMetrics(2.5), bones: '?' },
			scene: { entities: sarcomere('s', { cx: 400, cy: 215, L: 2.5, k: 200, bands: true }) }
		},
		{
			short: 'Slide',
			chapter: 'insight',
			title: 'The filaments slide past each other',
			body: [
				'Drag the slider to contract the sarcomere. The thin filaments are pulled towards the middle, dragging the Z lines with them. <b>No filament changes length; they overlap more.</b>',
				'So the A band (the length of the myosin) stays the same, while the I band and the H zone shrink. This is the <b>sliding filament theory</b>. Thousands of sarcomeres in a row each shorten a little, and the whole muscle shortens a lot.'
			],
			callout: {
				kind: 'warn',
				text: 'A common exam slip: the A band does not shorten. Only the I band and the H zone do.'
			},
			changes: [
				'~ the Z lines move closer; actin slides inwards',
				'~ I band and H zone shrink; A band unchanged'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'c', label: 'Contraction', min: 0, max: 100, step: 25, value: 100 }]
			},
			metrics: { ...slide(100).metrics, bones: '?' },
			scene: slide(100).scene,
			live: (v) => {
				const r = slide(Number(v.c) || 0);
				return { scene: r.scene, metrics: { ...r.metrics, bones: '?' } };
			}
		},
		{
			short: 'Cross-bridges',
			chapter: 'derive',
			title: 'Myosin heads pull, let go and pull again',
			body: [
				'Each myosin filament bristles with heads. A head grabs a binding site on actin, forming a <b>cross-bridge</b>, then swings and pulls the actin towards the middle: the <b>power stroke</b>.',
				'A fresh <b>ATP</b> molecule binds, and the head lets go. The head splits the ATP, which re-cocks it, ready to grab further along. The cycle repeats many times a second while the muscle contracts.'
			],
			callout: {
				kind: 'insight',
				text: 'ATP is needed to let go, not only to pull. After death no new ATP is made, so the heads stay locked on actin and muscles go stiff: <b>rigor mortis</b>. It eases over the next day or two as the proteins break down.'
			},
			changes: ['− sarcomere', '+ the four-stage cross-bridge cycle, power stroke highlighted'],
			metrics: { ...sarcMetrics(2.0), bones: '?' },
			scene: { entities: cycle() }
		},
		{
			short: 'Calcium switch',
			chapter: 'derive',
			title: 'Calcium switches it on',
			body: [
				'At rest, a thread-like protein, <b>tropomyosin</b>, lies over the binding sites on actin, held by another protein, <b>troponin</b>. The heads cannot grab.',
				'A nerve impulse reaches the muscle and releases <b>acetylcholine</b>. A signal spreads over the fibre and into it, and the <b>sarcoplasmic reticulum</b> (the fibre’s internal store) releases <b>calcium ions (Ca²⁺)</b>. Ca²⁺ binds troponin, the sites are uncovered, and cross-bridges form.'
			],
			callout: {
				kind: 'concept',
				text: 'Two things are needed: Ca²⁺ to uncover the sites, ATP to run the heads. Take either away and contraction stops.'
			},
			changes: ['− cycle', '+ six-box chain from nerve impulse to sliding'],
			metrics: { ...sarcMetrics(2.0), bones: '?' },
			scene: { entities: calcium() }
		},
		{
			short: 'Red and white',
			chapter: 'explore',
			title: 'Dark meat and white meat',
			body: [
				'Chicken leg meat is darker than breast meat. The colour comes from <b>myoglobin</b>, a red pigment that stores oxygen inside muscle.',
				'<b>Red fibres</b> have lots of myoglobin and many mitochondria, so they make ATP aerobically and work for a long time. <b>White fibres</b> have little myoglobin and fewer mitochondria; they rely more on anaerobic respiration, contract fast, and tire sooner.'
			],
			callout: {
				kind: 'insight',
				text: 'Most human muscles contain both kinds, in proportions that differ between muscles and between people.'
			},
			changes: ['− chain', '+ a red fibre and a white fibre in cross-section'],
			metrics: { ...sarcMetrics(2.0), bones: '?' },
			scene: { entities: fibres() }
		},
		{
			short: '206 bones',
			chapter: 'explore',
			title: 'The skeleton the muscles pull on',
			body: [
				'A typical adult has 206 bones. The <b>axial skeleton</b> (80) runs down the body’s centre: skull, vertebral column, sternum and ribs. The <b>appendicular skeleton</b> (126) is the limbs and the girdles that join them to the axis.',
				'The vertebral column has 26 vertebrae in an adult: 7 neck, 12 chest, 5 lower back, plus the fused sacrum and coccyx. Of the 12 pairs of ribs, the first 7 join the sternum directly; pairs 8–10 join through the cartilage of the 7th; 11 and 12 float free.'
			],
			changes: ['− fibres', '+ table of axial and appendicular bones'],
			metrics: { ...sarcMetrics(2.0), bones: '80 + 126 = 206' },
			scene: { entities: bones() }
		},
		{
			short: 'Joints',
			chapter: 'explore',
			title: 'Joints: from locked to free',
			body: [
				'Where bones meet is a joint. <b>Fibrous joints</b> allow no movement: the bones of the skull are locked together along wavy seams called sutures. <b>Cartilaginous joints</b> allow a little: pads of cartilage between vertebrae.',
				'<b>Synovial joints</b> move freely. A fluid-filled cavity between the bones, lined by a membrane and capped with smooth cartilage, lets them glide. Your knee, shoulder and hip are synovial joints.'
			],
			changes: ['− bone table', '+ joint table', '+ section of a synovial joint'],
			metrics: { ...sarcMetrics(2.0), bones: '206' },
			scene: { entities: joints() }
		},
		{
			short: 'When it goes wrong',
			chapter: 'technique',
			title: 'Disorders of muscles, bones and joints',
			body: [
				'Knowing the machinery explains the diseases. Block the nerve-to-muscle signal and muscles weaken (<b>myasthenia gravis</b>). Let blood calcium fall too low and muscles spasm (<b>tetany</b>).',
				'Joints and bones have their own troubles: inflamed joints (<b>arthritis</b>), uric acid crystals in joints (<b>gout</b>), and bones that lose mass and break easily, common after menopause as oestrogen falls (<b>osteoporosis</b>).'
			],
			changes: ['− joints', '+ table of six disorders'],
			metrics: { ...sarcMetrics(2.0), bones: '206' },
			scene: { entities: disorders() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Muscle → fascicle → fibre (one cell, many nuclei) → myofibril → <b>sarcomere</b> (Z line to Z line).</li><li>Thin <b>actin</b> and thick <b>myosin</b> slide past each other: the A band stays the same; the I band and H zone shrink.</li><li>Myosin heads run the <b>cross-bridge cycle</b> on ATP; <b>Ca²⁺</b> binding troponin uncovers actin’s sites.</li><li>Red fibres: myoglobin, aerobic, slow to tire. White fibres: fast, tire sooner.</li><li>206 bones: axial 80, appendicular 126. Joints: fibrous, cartilaginous, synovial.</li></ul>',
				'In real life: a cramp, a stiff joint or a calcium blood test all make sense once you know the sarcomere needs calcium and ATP.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the nerve impulse that starts it all, a travelling wave of charge.'
			},
			changes: ['− disorders', '+ relaxed and contracted sarcomeres, one above the other'],
			metrics: { ...sarcMetrics(2.0), bones: '206' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A muscle fibre contracts. Which part of each sarcomere stays the same length?',
			choices: [
				{ text: 'The I band' },
				{ text: 'The H zone' },
				{ text: 'The A band', correct: true },
				{ text: 'The distance between Z lines' }
			],
			explain:
				'The A band is the length of the myosin filaments, and filaments slide rather than shrink.'
		},
		{
			kind: 'choice',
			question: 'Why do muscles become rigid a few hours after death?',
			choices: [
				{ text: 'Calcium leaves the muscle, so the filaments lock' },
				{ text: 'With no ATP, myosin heads cannot let go of actin', correct: true },
				{ text: 'The filaments shrink as the cells dry out' },
				{ text: 'Lactic acid freezes the muscle in place' }
			],
			explain:
				'ATP binding is what makes a myosin head release actin, so without ATP the cross-bridges stay locked.'
		},
		{
			kind: 'choice',
			question:
				'A drug stops the sarcoplasmic reticulum from releasing calcium. What happens to the muscle?',
			choices: [
				{ text: 'It cannot contract, even when the nerve fires', correct: true },
				{ text: 'It stays permanently contracted' },
				{ text: 'It contracts normally but tires faster' }
			],
			explain:
				'Without Ca²⁺ binding troponin, tropomyosin keeps actin’s binding sites covered, so no cross-bridges form.'
		},
		{
			kind: 'number',
			question:
				'An adult has 206 bones, and 80 of them are in the axial skeleton. How many are in the appendicular skeleton?',
			answer: 126,
			explain: '$206 - 80 = 126$: the limbs (120) plus the shoulder (4) and hip (2) girdle bones.'
		}
	]
};

export default lesson;
