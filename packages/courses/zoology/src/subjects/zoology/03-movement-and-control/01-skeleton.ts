import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `skeleton`.
 * The kit has no skeleton, skull or long-bone drawing, so they are built
 * here from polygons and segments (front view: the body's right side is on
 * the viewer's left). Bone is grey (muted), cartilage teal, marrow red/amber.
 *
 * Numbers: adult 206 bones = axial 80 + appendicular 126 (NCERT). A child's
 * backbone has 33 vertebrae; the adult column counts as 26 bones (sacrum
 * from 5, coccyx from about 4). About 99 % of the body's calcium is in
 * bones and teeth.
 */

type Entities = Record<string, Entity>;
type Group = 'skull' | 'spine' | 'ribs' | 'girdles' | 'arms' | 'legs' | 'pelvis';
const BONE: Tone = 'muted';

/** Points of an ellipse (flat x, y list). */
function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

/**
 * A front-view human skeleton, about 125 × 400 at s = 1, centred on (cx, cy).
 * `hi` turns groups of bones rust; `head` enlarges the skull (a baby).
 */
function skeleton(cx: number, cy: number, s: number, p: string, hi: Group[] = [], head = 1) {
	const P = (pts: number[]) => pts.map((v, i) => (i % 2 ? cy + v * s : cx + v * s));
	const tone = (g: Group): Tone => (hi.includes(g) ? 'accent' : BONE);
	const w = (n: number) => Math.max(1.5, n * s);
	const seg = (g: Group, x1: number, y1: number, x2: number, y2: number, width: number) =>
		segment(cx + x1 * s, cy + y1 * s, cx + x2 * s, cy + y2 * s, { tone: tone(g), width: w(width) });
	const out: Entities = {};
	const hy = -172 - 26 * (head - 1);
	out[`${p}skull`] = polygon(P(oval(0, hy, 22 * head, 26 * head)), {
		tone: tone('skull'),
		fill: 0.15,
		width: 2
	});
	out[`${p}jaw`] = polygon(P([-15, -158, -10, -146, 0, -143, 10, -146, 15, -158]), {
		open: true,
		tone: tone('skull'),
		width: 2
	});
	out[`${p}spine`] = seg('spine', 0, -144, 0, -6, 7);
	for (let i = 0; i < 7; i++) {
		const y = -120 + i * 13;
		const k = 1 - i * 0.04;
		for (const side of [-1, 1])
			out[`${p}r${side < 0 ? 'L' : 'R'}${i}`] = polygon(
				P([side * 4, y, side * 24 * k, y - 2, side * 35 * k, y + 8, side * 30 * k, y + 18]),
				{ open: true, tone: tone('ribs'), width: w(2.2) }
			);
	}
	for (const side of [-1, 1]) {
		const k = side < 0 ? 'L' : 'R';
		out[`${p}clav${k}`] = seg('girdles', side * 4, -132, side * 40, -127, 4);
		out[`${p}hum${k}`] = seg('arms', side * 42, -124, side * 52, -50, 6);
		out[`${p}rad${k}`] = seg('arms', side * 52, -46, side * 60, 22, 3.5);
		out[`${p}uln${k}`] = seg('arms', side * 46, -46, side * 52, 22, 3.5);
		out[`${p}hand${k}`] = polygon(P(oval(side * 57, 34, 7, 11, 16)), {
			tone: tone('arms'),
			fill: 0.15,
			width: w(1.8)
		});
		out[`${p}fem${k}`] = seg('legs', side * 18, 14, side * 24, 102, 7);
		out[`${p}pat${k}`] = polygon(P(oval(side * 24, 107, 5, 5, 12)), {
			tone: tone('legs'),
			fill: 0.3,
			width: w(1.5)
		});
		out[`${p}tib${k}`] = seg('legs', side * 23, 114, side * 23, 184, 5);
		out[`${p}fib${k}`] = seg('legs', side * 31, 116, side * 31, 182, 2.5);
		out[`${p}foot${k}`] = polygon(
			P([side * 17, 188, side * 31, 188, side * 36, 198, side * 13, 198]),
			{ tone: tone('legs'), fill: 0.2, width: w(1.8) }
		);
	}
	out[`${p}pelvis`] = polygon(
		P([-40, -22, -16, -10, 0, -16, 16, -10, 40, -22, 36, 4, 16, 20, 0, 12, -16, 20, -36, 4]),
		{ tone: tone('pelvis'), fill: 0.2, width: w(2.2) }
	);
	return out;
}

// ── Step 1: the puzzle ────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...skeleton(200, 240, 0.55, 'b', [], 1.3),
		...skeleton(580, 225, 0.95, 'a'),
		bL: text(200, 380, 'newborn', { size: 17 }),
		bN: text(200, 408, 'about 270–300 bones', { size: 16, tone: 'accent' }),
		aL: text(715, 200, 'adult', { size: 17 }),
		aN: text(715, 228, '206 bones', { size: 16, tone: 'accent' }),
		arrow: segment(290, 225, 470, 225, { arrow: 'end', width: 3, tone: 'muted' }),
		q: text(380, 190, '?', { size: 44, tone: 'unknown' })
	};
}

// ── Steps 2–3: a baby's skull from above ──────────────────────────────────
function skullTop(adult: boolean): Entities {
	const cx = 290;
	const sut = adult ? 1.6 : 6;
	const zig = (pts: number[]) => {
		if (!adult) return pts;
		// A wiggly, interlocking seam once the plates have knitted.
		const out: number[] = [];
		for (let i = 0; i + 3 < pts.length; i += 2) {
			const [x0, y0, x1, y1] = [pts[i]!, pts[i + 1]!, pts[i + 2]!, pts[i + 3]!];
			out.push(x0, y0, (x0 * 2 + x1) / 3 + 3, (y0 * 2 + y1) / 3 - 4);
			out.push((x0 + x1 * 2) / 3 - 3, (y0 + y1 * 2) / 3 + 4);
		}
		out.push(pts[pts.length - 2]!, pts[pts.length - 1]!);
		return out;
	};
	const flat = (x: number, y: number, n: number) => Array.from({ length: n }, () => [x, y]).flat();
	return {
		head: polygon(oval(cx, 235, 120, 160, 48), { tone: BONE, fill: 0.12, width: 2.5 }),
		front: text(cx, 52, 'front (face)', { size: 15, tone: 'muted', bold: false }),
		metopic: segment(cx, 76, cx, 136, { tone: 'teal', width: adult ? 0.1 : sut }),
		sagittal: polygon(zig([cx, 216, cx, 252, cx, 290]), {
			open: true,
			tone: 'teal',
			width: sut
		}),
		coronal: polygon(zig([172, 205, 230, 186, 274, 178, cx, 176, 306, 178, 350, 186, 408, 205]), {
			open: true,
			tone: 'teal',
			width: sut
		}),
		lambdoid: polygon(zig([196, 336, 245, 316, cx, 302, 335, 316, 384, 336]), {
			open: true,
			tone: 'teal',
			width: sut
		}),
		ant: polygon(adult ? flat(cx, 176, 4) : [cx, 136, cx + 26, 176, cx, 216, cx - 26, 176], {
			tone: 'teal',
			fill: 0.45,
			width: 2
		}),
		post: polygon(adult ? flat(cx, 300, 3) : [cx, 290, cx + 14, 306, cx - 14, 306], {
			tone: 'teal',
			fill: 0.45,
			width: 2
		}),
		nFront: text(cx - 55, 130, 'frontal', { size: 15, bold: false }),
		nPar1: text(cx - 62, 250, 'parietal', { size: 15, bold: false }),
		nPar2: text(cx + 62, 250, 'parietal', { size: 15, bold: false }),
		nOcc: text(cx, 360, 'occipital', { size: 15, bold: false }),
		lead1: segment(cx + 30, 176, 452, 150, { tone: 'muted', width: 1.2, dashed: true }),
		lab1: text(462, 150, adult ? 'soft spot closed' : 'big soft spot (fontanelle)', {
			size: 16,
			anchor: 'start',
			tone: 'teal'
		}),
		lead2: segment(cx + 16, 304, 452, 330, { tone: 'muted', width: 1.2, dashed: true }),
		lab2: text(462, 330, adult ? 'closed' : 'small soft spot at the back', {
			size: 16,
			anchor: 'start',
			tone: 'teal'
		}),
		lab3: text(462, 240, adult ? 'seams lock like a zip' : 'plates held by soft seams', {
			size: 16,
			anchor: 'start'
		}),
		lead3: segment(404, 210, 452, 240, { tone: 'muted', width: 1.2, dashed: true })
	};
}

// ── Step 4: growth plates in a long bone ──────────────────────────────────
function longBone(cx: number, p: string, adult: boolean): Entities {
	const plate = adult ? 1.5 : 9;
	const gap = adult ? 0 : 5;
	return {
		[`${p}top`]: polygon(
			[
				cx - 30,
				120 - gap,
				cx - 42,
				100,
				cx - 30,
				74,
				cx,
				66,
				cx + 30,
				74,
				cx + 40,
				100,
				cx + 28,
				120 - gap
			],
			{ tone: BONE, fill: 0.25, width: 2 }
		),
		[`${p}shaft`]: polygon(
			[cx - 20, 126 + gap, cx + 20, 126 + gap, cx + 20, 318 - gap, cx - 20, 318 - gap],
			{
				tone: BONE,
				fill: 0.25,
				width: 2
			}
		),
		[`${p}bot`]: polygon(
			[
				cx - 28,
				324 + gap,
				cx + 28,
				324 + gap,
				cx + 42,
				346,
				cx + 30,
				372,
				cx,
				366,
				cx - 30,
				372,
				cx - 42,
				346
			],
			{ tone: BONE, fill: 0.25, width: 2 }
		),
		[`${p}gp1`]: segment(cx - 30, 123, cx + 30, 123, {
			tone: adult ? BONE : 'teal',
			width: plate
		}),
		[`${p}gp2`]: segment(cx - 28, 321, cx + 28, 321, {
			tone: adult ? BONE : 'teal',
			width: plate
		})
	};
}

function growthPlates(): Entities {
	return {
		...longBone(230, 'c', false),
		...longBone(560, 'd', true),
		cT: text(230, 400, 'child: 3 pieces', { size: 17 }),
		dT: text(560, 400, 'adult: 1 bone', { size: 17 }),
		gpLead: segment(262, 123, 330, 150, { tone: 'muted', width: 1.2, dashed: true }),
		gpL: text(338, 150, 'growth plate', { size: 16, anchor: 'start', tone: 'teal' }),
		gpL2: text(338, 172, '(cartilage)', { size: 15, anchor: 'start', tone: 'teal', bold: false }),
		eLead: segment(268, 90, 330, 70, { tone: 'muted', width: 1.2, dashed: true }),
		eL: text(338, 70, 'end piece', { size: 16, anchor: 'start' }),
		sL: text(282, 260, 'shaft', { size: 16, anchor: 'start' }),
		dLead: segment(592, 123, 640, 150, { tone: 'muted', width: 1.2, dashed: true }),
		dL: text(648, 150, 'plate has', { size: 16, anchor: 'start' }),
		dL2: text(648, 172, 'turned to bone', { size: 16, anchor: 'start' })
	};
}

// ── Step 5: counting the joins ────────────────────────────────────────────
function counting(): Entities {
	return {
		...skeleton(150, 225, 0.95, 'a', ['spine', 'pelvis']),
		work: panel(
			290,
			60,
			480,
			[
				'Backbone: 33 vertebrae in a child → 26 bones',
				'   5 join into the sacrum, about 4 into the tailbone',
				'Each hip bone: 3 bones → 1',
				'Each long bone: shaft and end pieces → 1',
				'Skull: some plates join, e.g. the two frontal halves',
				'Nothing is lost: pieces join together'
			],
			{ title: 'Where the “missing” bones went', size: 16, highlight: 5 }
		)
	};
}

// ── Step 6: living bone ───────────────────────────────────────────────────
function livingBone(): Entities {
	const cx = 200;
	const dots: Entities = {};
	let k = 0;
	for (const yc of [86, 360])
		for (let i = 0; i < 9; i++) {
			const x = cx - 24 + (i % 3) * 24 + (Math.floor(i / 3) % 2 ? 8 : 0);
			const y = yc - 18 + Math.floor(i / 3) * 18;
			dots[`sp${k++}`] = circle(x, y, 6, { tone: 'error', filled: true });
		}
	return {
		outer: polygon(
			[
				cx - 34,
				120,
				cx - 46,
				90,
				cx - 30,
				58,
				cx,
				50,
				cx + 30,
				58,
				cx + 46,
				90,
				cx + 34,
				120,
				cx + 26,
				140,
				cx + 26,
				310,
				cx + 34,
				330,
				cx + 46,
				360,
				cx + 30,
				392,
				cx,
				398,
				cx - 30,
				392,
				cx - 46,
				360,
				cx - 34,
				330,
				cx - 26,
				310,
				cx - 26,
				140
			],
			{ tone: BONE, fill: 0.45, width: 2.5 }
		),
		cavity: polygon([cx - 13, 130, cx + 13, 130, cx + 13, 320, cx - 13, 320], {
			tone: 'given',
			fill: 0.55,
			width: 1.5
		}),
		...dots,
		vessel: segment(cx + 70, 190, cx + 4, 236, { tone: 'error', width: 4 }),
		vessel2: segment(cx + 4, 236, cx + 4, 290, { tone: 'error', width: 2.5 }),
		l1: segment(cx + 40, 92, 300, 70, { tone: 'muted', width: 1.2, dashed: true }),
		t1: text(308, 70, 'spongy bone with red marrow', { size: 16, anchor: 'start', tone: 'error' }),
		l2: segment(cx + 26, 160, 300, 130, { tone: 'muted', width: 1.2, dashed: true }),
		t2: text(308, 130, 'hard (compact) bone', { size: 16, anchor: 'start' }),
		l3: segment(cx + 10, 280, 300, 300, { tone: 'muted', width: 1.2, dashed: true }),
		t3: text(308, 300, 'marrow cavity (yellow marrow, mostly fat)', {
			size: 16,
			anchor: 'start',
			tone: 'given'
		}),
		t4: text(308, 196, 'blood vessel feeding the bone', {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		cap: text(560, 380, 'cut lengthways: the end of a thigh bone', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Steps 7–8: jobs of the skeleton ───────────────────────────────────────
function protection(): Entities {
	return {
		...skeleton(160, 225, 0.95, 'a', ['skull', 'ribs', 'spine']),
		jobs: panel(
			310,
			80,
			460,
			[
				'Skull → brain',
				'Rib cage → heart and lungs',
				'Backbone → spinal cord',
				'Legs and backbone hold you up',
				'Bones are levers that muscles pull'
			],
			{ title: 'Support, protection, movement', size: 17 }
		)
	};
}

function marrow(): Entities {
	return {
		...skeleton(160, 225, 0.95, 'a', ['skull', 'ribs', 'spine', 'pelvis']),
		jobs: panel(
			310,
			70,
			460,
			[
				'Red marrow makes red cells, white cells',
				'and platelets',
				'In adults: mostly hips, ribs, breastbone,',
				'backbone and skull',
				'About 99% of your calcium is in bones and teeth',
				'Blood short of calcium? Bone releases some'
			],
			{ title: 'Blood factory and calcium bank', size: 16, highlight: 4 }
		)
	};
}

// ── Step 9: a fracture heals ──────────────────────────────────────────────
function healing(): Entities {
	const piece = (cx: number, y0: number, y1: number, id: string): Entities => ({
		[id]: polygon([cx - 16, y0, cx + 16, y0, cx + 16, y1, cx - 16, y1], {
			tone: BONE,
			fill: 0.3,
			width: 2
		})
	});
	return {
		...piece(150, 90, 212, 'b1a'),
		...piece(150, 232, 350, 'b1b'),
		clot: polygon(oval(150, 222, 26, 14, 20), { tone: 'error', fill: 0.45, width: 1.5 }),
		...piece(400, 90, 214, 'b2a'),
		...piece(400, 230, 350, 'b2b'),
		callus: polygon(oval(400, 222, 34, 36, 24), { tone: 'teal', fill: 0.4, width: 2 }),
		...piece(650, 90, 350, 'b3'),
		bump: polygon(oval(650, 222, 22, 22, 24), { tone: BONE, fill: 0.35, width: 2 }),
		a1: segment(205, 222, 340, 222, { arrow: 'end', width: 3, tone: 'muted' }),
		a2: segment(455, 222, 590, 222, { arrow: 'end', width: 3, tone: 'muted' }),
		t1: text(150, 382, 'days', { size: 16 }),
		t1b: text(150, 406, 'a blood clot fills the gap', { size: 15, bold: false }),
		t2: text(400, 382, 'weeks', { size: 16 }),
		t2b: text(400, 406, 'a soft bridge of new tissue', { size: 15, bold: false }),
		t3: text(650, 382, 'months', { size: 16 }),
		t3b: text(650, 406, 'hard bone, slowly reshaped', { size: 15, bold: false })
	};
}

// ── Step 10: recap ────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...skeleton(400, 225, 0.95, 'a', ['skull', 'spine', 'ribs']),
		ax: text(180, 150, 'axial skeleton: 80', { size: 18, tone: 'accent' }),
		ax2: text(180, 176, 'skull, backbone,', { size: 15, bold: false }),
		ax3: text(180, 198, 'ribs, breastbone', { size: 15, bold: false }),
		ap: text(625, 300, 'appendicular: 126', { size: 18 }),
		ap2: text(625, 326, 'limbs, shoulder and', { size: 15, bold: false }),
		ap3: text(625, 348, 'hip girdles', { size: 15, bold: false }),
		tot: text(400, 428, '80 + 126 = 206', { size: 18, tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'skeleton',
	title: 'The skeleton: where did a baby’s extra bones go?',
	summary:
		'A newborn has around 270–300 bones; an adult has 206. None are lost: pieces join as you grow. Along the way, find out why bone is living tissue and what your skeleton does all day.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'baby', label: 'Newborn' },
		{ key: 'adult', label: 'Adult' },
		{ key: 'bone', label: 'Bone is' }
	],
	goals: [
		{ text: 'Explain why a newborn has more bones than an adult', step: 5 },
		{ text: 'Describe bone as living tissue that grows, heals and is rebuilt', step: 6 },
		{
			text: 'List the jobs of the skeleton: support, protection, movement, blood cells, calcium store',
			step: 8
		},
		{ text: 'Name the axial and appendicular skeleton', step: 10 }
	],
	steps: [
		{
			short: 'Missing bones',
			chapter: 'problem',
			title: 'A baby has more bones than you',
			body: [
				'A newborn baby has roughly 270 to 300 bones. An adult has <b>206</b>. Nobody loses a bone while growing up, and nothing is cut out.',
				'So where did the rest go? The answer also explains why a baby’s head has a soft spot, and why children keep getting taller while adults stop.'
			],
			changes: ['+ a newborn’s skeleton and an adult’s', '+ the two bone counts and a “?”'],
			metrics: { baby: 'about 270–300', adult: '206', bone: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Soft spots',
			chapter: 'explore',
			title: 'A baby’s skull is a set of plates',
			body: [
				'Feel the top of a baby’s head and you find a soft, slightly springy patch. Under it there is no bone yet, only tough tissue. This is a <b>fontanelle</b>, French for “little fountain”, because you can sometimes see it pulse.',
				'A newborn’s skull is several separate plates joined by soft seams. The plates can slide and overlap a little as the head squeezes through birth, and the seams leave room for the fast-growing brain.'
			],
			callout: {
				kind: 'tip',
				text: 'The soft spot is protected by a tough membrane. Gentle touching, washing and brushing a baby’s hair are safe.'
			},
			changes: ['− skeletons', '+ a newborn’s skull seen from above', '+ seams and two soft spots'],
			metrics: { baby: 'about 270–300', adult: '206', bone: '?' },
			scene: { entities: skullTop(false) }
		},
		{
			short: 'Plates knit',
			chapter: 'explore',
			title: 'The seams close and lock',
			body: [
				'Over the first years, bone grows in from the edges of each plate. The small soft spot at the back usually closes within the first few months; the big one on top usually closes between about 1 and 2 years of age.',
				'The seams become wiggly lines that interlock like a zip. These fixed joints are called <b>sutures</b>. Some plates join completely: the two halves of the forehead bone usually become one bone in infancy.'
			],
			changes: ['~ soft spots shrink and close', '~ seams turn into interlocking sutures'],
			metrics: { baby: 'about 270–300', adult: '206', bone: '?' },
			scene: { entities: skullTop(true) }
		},
		{
			short: 'Growth plates',
			chapter: 'explore',
			title: 'Long bones grow at their ends',
			body: [
				'A child’s thigh bone is not yet one piece. Its shaft and its end pieces are separate, joined by thin discs of cartilage, the firm, rubbery tissue in your ear. These discs are <b>growth plates</b>.',
				'The plates keep making new cartilage, which turns into bone. That is how the bone gets longer. Somewhere between the mid-teens and the early twenties the plates themselves turn to bone, the pieces fuse, and you stop getting taller.'
			],
			callout: {
				kind: 'concept',
				text: 'Turning cartilage or soft tissue into bone has a name: ossification (Latin os, bone).'
			},
			changes: ['− skull', '+ a child’s long bone in three pieces', '+ an adult’s, fused into one'],
			metrics: { baby: 'about 270–300', adult: '206', bone: '?' },
			scene: { entities: growthPlates() }
		},
		{
			short: 'Count the joins',
			chapter: 'derive',
			title: 'Where the “missing” bones went',
			body: [
				'Now count. A child’s backbone has 33 small bones called <b>vertebrae</b>. At the bottom, five fuse into one triangle-shaped bone, the sacrum, and about four tiny ones fuse into the tailbone. The adult backbone counts as 26 bones.',
				'Each hip bone starts as three and ends as one. Every long bone joins its shaft to its ends. Add up all these joins and around 300 pieces become 206 bones.'
			],
			callout: {
				kind: 'warn',
				text: 'Exact newborn counts differ between books (270, 300 or more), because it depends on which soft, half-formed pieces you count as bones. The adult number, 206, is the one exams use.'
			},
			changes: [
				'− long bones',
				'+ an adult skeleton, backbone and hips marked',
				'+ panel: the bones that join'
			],
			metrics: { baby: 'about 270–300', adult: '206', bone: '?' },
			scene: { entities: counting() }
		},
		{
			short: 'Bone is alive',
			chapter: 'insight',
			title: 'Bone is living tissue',
			body: [
				'A skeleton in a museum is dry and white, so it is easy to think of bone as dead chalk. Living bone is pinkish, has its own <b>blood vessels and nerves</b>, and is full of cells.',
				'Some cells build new bone; others dissolve old bone. Working together, they reshape your bones all your life, thickening the parts you load and thinning the parts you don’t. Bone itself is a mix of hard calcium phosphate and tough, slightly springy protein fibres (collagen).'
			],
			callout: {
				kind: 'insight',
				text: 'This is why weight-bearing exercise, such as walking, running or lifting, keeps bones strong, and why astronauts lose bone in weightlessness.'
			},
			changes: ['− skeleton and panel', '+ the end of a thigh bone cut lengthways'],
			metrics: { baby: 'about 270–300', adult: '206', bone: 'living tissue' },
			scene: { entities: livingBone() }
		},
		{
			short: 'Hold and protect',
			chapter: 'explore',
			title: 'Jobs 1 to 3: support, protection, movement',
			body: [
				'Your skeleton holds you up: without it you would collapse like a tent without poles. It also wraps your softest, most important organs. The skull encloses the brain, the rib cage surrounds the heart and lungs, and the backbone is a hollow column around the spinal cord.',
				'Bones also act as <b>levers</b>. Muscles are fixed to them and pull on them, and the bones turn at joints. That is the next lesson.'
			],
			changes: [
				'− bone section',
				'+ adult skeleton: skull, ribs and backbone marked',
				'+ panel: what each one does'
			],
			metrics: { baby: 'about 270–300', adult: '206', bone: 'living tissue' },
			scene: { entities: protection() }
		},
		{
			short: 'Blood and calcium',
			chapter: 'explore',
			title: 'Jobs 4 and 5: making blood, storing calcium',
			body: [
				'Inside many bones is soft <b>red marrow</b>. It makes your red blood cells, white blood cells and platelets, millions every second. In adults most red marrow is in the hips, ribs, breastbone, backbone and skull.',
				'Bones are also your calcium bank. Your nerves, muscles and heart need a steady level of calcium in the blood. When the level drops, bone releases some; when there is plenty, bone takes it back.'
			],
			callout: {
				kind: 'tip',
				text: 'A bone marrow transplant replaces the blood-making tissue. It is used for some blood cancers, such as leukaemia.'
			},
			changes: ['~ hips, ribs, backbone and skull marked', '~ panel: blood cells and calcium'],
			metrics: { baby: 'about 270–300', adult: '206', bone: 'living tissue' },
			scene: { entities: marrow() }
		},
		{
			short: 'How we know',
			chapter: 'prove',
			title: 'The evidence: a broken bone mends itself',
			body: [
				'A dead material, like a cracked plastic ruler, stays broken. A broken bone repairs itself. A blood clot fills the gap first, then cells lay down a soft bridge of new tissue, which hardens into bone over the following weeks and is slowly reshaped over months.',
				'X-rays let doctors watch this happen. They also show a child’s growth plates as dark gaps near the ends of bones; doctors use a hand X-ray to judge a child’s <b>bone age</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A plaster cast does not heal the bone. It holds the pieces still and lined up while the bone heals itself.'
			},
			changes: ['− skeleton and panel', '+ three stages of a healing break'],
			metrics: { baby: 'about 270–300', adult: '206', bone: 'living tissue' },
			scene: { entities: healing() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A newborn has roughly 270–300 bones and bone pieces; an adult has <b>206</b>. Pieces fuse as you grow: skull plates, the sacrum and tailbone, the hip bones, and the ends of long bones.</li><li>Long bones grow at <b>growth plates</b> of cartilage, which turn to bone (ossify) between the mid-teens and early twenties.</li><li>Bone is living tissue with cells, blood vessels and nerves; it is rebuilt all your life and heals when broken.</li><li>Five jobs: support, protection, movement, making blood cells in <b>red marrow</b>, and storing calcium.</li><li>Exam terms: <b>axial skeleton</b> (80 bones: skull, backbone, ribs, breastbone), <b>appendicular skeleton</b> (126: limbs and girdles), fontanelle, suture, vertebra.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: muscles can only pull, never push. So how do you straighten your arm?'
			},
			changes: ['− healing stages', '+ the adult skeleton, axial part marked'],
			metrics: { baby: 'about 270–300', adult: '206', bone: 'living tissue' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does an adult have fewer bones than a newborn?',
			choices: [
				{ text: 'Some bones dissolve as you grow up' },
				{ text: 'Separate pieces fuse into single bones', correct: true },
				{ text: 'Children’s extra bones turn into muscle' },
				{ text: 'Adults lose small bones through injuries' }
			],
			explain:
				'No bone is lost: skull plates, vertebrae, hip bones and the ends of long bones fuse, so the count drops to 206.'
		},
		{
			kind: 'number',
			question:
				'An adult has 206 bones, and 80 of them are in the axial skeleton (skull, backbone, ribs, breastbone). How many are in the limbs and girdles?',
			answer: 126,
			explain: '$206 - 80 = 126$ bones make up the appendicular skeleton.'
		},
		{
			kind: 'choice',
			question: 'Which of these is NOT a job of the skeleton?',
			choices: [
				{ text: 'Making red blood cells' },
				{ text: 'Storing calcium' },
				{ text: 'Digesting protein', correct: true },
				{ text: 'Protecting the brain' }
			],
			explain:
				'Bones support, protect, move, make blood cells in red marrow and store calcium; digestion happens in the gut.'
		},
		{
			kind: 'choice',
			question:
				'A 14-year-old and a 30-year-old both have hand X-rays. Which shows dark gaps near the ends of the finger bones, and why?',
			choices: [
				{
					text: 'The 14-year-old: growth plates of cartilage have not yet turned to bone',
					correct: true
				},
				{ text: 'The 30-year-old: bones crack with age' },
				{ text: 'Both: everyone keeps open growth plates for life' }
			],
			explain:
				'Cartilage growth plates show as gaps on X-rays until they ossify, roughly between the mid-teens and early twenties.'
		}
	]
};

export default lesson;
