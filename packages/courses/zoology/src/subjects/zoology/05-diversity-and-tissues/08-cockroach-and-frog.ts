import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `cockroach-and-frog`.
 * Facts: NCERT Class 11 ch. 7 §7.2–7.3. Cockroach (Periplaneta americana):
 * adults about 34–53 mm; head, thorax, abdomen; chitinous exoskeleton; a
 * pair of thread-like antennae and compound eyes; three thoracic segments
 * each with a pair of legs; forewings (tegmina) leathery, hind wings
 * membranous; alimentary canal: pharynx, oesophagus, crop (stores food),
 * gizzard with six chitinous teeth, 6–8 gastric (hepatic) caeca at the
 * foregut–midgut junction, 100–150 yellow Malpighian tubules at the
 * midgut–hindgut junction, ileum, colon, rectum; open circulation,
 * haemolymph of colourless plasma and haemocytes, tubular heart along the
 * mid-dorsal line with funnel-shaped chambers and ostia, pumping forward;
 * 10 pairs of spiracles, tracheae, tracheoles; uric acid excreted
 * (uricotelic); fused segmental ganglia on the ventral side, three in the
 * thorax and six in the abdomen, the brain (supra-oesophageal ganglion) in
 * the head; "if the head of a cockroach is cut off, it will still live for
 * as long as one week". Frog: NCERT names Rana tigrina (now Hoplobatrachus
 * tigerinus, the Indian bullfrog); poikilotherm; aestivation and
 * hibernation; moist mucus-covered skin; never drinks, absorbs water
 * through the skin; nictitating membrane; tympanum; webbed hind feet;
 * cutaneous respiration in water, skin + buccal cavity + lungs on land,
 * skin only during aestivation and hibernation; closed circulation; heart
 * of two atria and one ventricle, sinus venosus into the right atrium,
 * conus arteriosus from the ventricle; nucleated red blood cells with
 * haemoglobin; kidneys, ureotelic; brain and spinal cord.
 * Campbell / Guyton: a frog's ventricle allows some mixing; a spiral valve
 * in the conus helps separate the streams. A headless insect probably dies
 * of dehydration, as it cannot drink.
 * Pictures built from generic shapes: cockroach top and side schematics
 * (tracheae, heart, gut, nerve cord), frog breathing routes, frog heart.
 */

type Entities = Record<string, Entity>;
type Tone = 'ink' | 'muted' | 'given' | 'unknown' | 'result' | 'error' | 'accent' | 'blue' | 'teal';

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const lead = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'muted') =>
	segment(x1, y1, x2, y2, { width: 1.5, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry = rx, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}

/** Cockroach body outline in schematic view, head on the left. */
const ABD = { cx: 480, cy: 210, rx: 190, ry: 90 };
function roachBody(faint = false): Entities {
	const f = faint ? 0.04 : 0.08;
	return {
		hd: polygon(ell(130, 210, 35, 40), { tone: 'given', fill: f, width: 2 }),
		th: polygon(ell(230, 210, 62, 72), { tone: 'given', fill: f, width: 2 }),
		ab: polygon(ell(ABD.cx, ABD.cy, ABD.rx, ABD.ry), { tone: 'given', fill: f, width: 2 }),
		hdL: T(130, 145, 'head', 14, { tone: 'muted' }),
		thL: T(230, 120, 'thorax', 14, { tone: 'muted' }),
		abL: T(480, 100, 'abdomen', 14, { tone: 'muted' })
	};
}
/** y of the body outline edge at x (top when sign = −1). */
function edgeY(x: number, sign: number): number {
	if (x < 292) {
		const d = Math.max(-1, Math.min(1, (x - 230) / 62));
		return 210 + sign * 72 * Math.sqrt(1 - d * d);
	}
	const d = Math.max(-1, Math.min(1, (x - ABD.cx) / ABD.rx));
	return ABD.cy + sign * ABD.ry * Math.sqrt(1 - d * d);
}

// ── Step 1: the headless cockroach ──────────────────────────────────────────
function opening(): Entities {
	return {
		rc: animal(300, 220, 'insect', { s: 1.4, tone: 'accent', labels: ['head'] }),
		t1: T(610, 150, 'Cut off its head and it', 17),
		t2: T(610, 176, 'can live for about a week', 17, { tone: 'unknown' }),
		q: T(610, 260, '?', 48, { tone: 'unknown' }),
		t3: T(400, 395, 'An American cockroach, Periplaneta americana: about 34–53 mm long', 15, {
			bold: false
		})
	};
}

// ── Step 2: body plan ───────────────────────────────────────────────────────
function bodyPlan(): Entities {
	return {
		rc: animal(360, 215, 'insect', { s: 1.25, tone: 'accent', labels: true }),
		n1: T(400, 400, 'A hard chitin skeleton in plates; jointed legs; one pair of antennae', 15, {
			bold: false
		})
	};
}

// ── Step 3: breathing ───────────────────────────────────────────────────────
function breathing(): Entities {
	const out: Entities = {
		...roachBody(),
		trT: segment(200, 165, 640, 165, { width: 4, tone: 'teal' }),
		trB: segment(200, 255, 640, 255, { width: 4, tone: 'teal' }),
		sL: T(400, 345, '10 pairs of spiracles (holes) along the sides', 16, { tone: 'ink' }),
		tL: T(400, 370, 'air tubes (tracheae) branch into the finest tubes (tracheoles)', 15, {
			tone: 'teal',
			bold: false
		}),
		cL: T(400, 395, 'oxygen reaches the cells straight from the air', 15, {
			tone: 'accent',
			bold: false
		})
	};
	const xs = [210, 255, 330, 370, 410, 450, 490, 530, 570, 610];
	xs.forEach((x, i) => {
		const yt = r1(edgeY(x, -1));
		const yb = r1(edgeY(x, 1));
		out[`sT${i}`] = circle(x, yt, 5, { tone: 'ink', filled: true });
		out[`sB${i}`] = circle(x, yb, 5, { tone: 'ink', filled: true });
		out[`uT${i}`] = segment(x, yt + 5, x, 165, { width: 2.5, tone: 'teal' });
		out[`uB${i}`] = segment(x, yb - 5, x, 255, { width: 2.5, tone: 'teal' });
		if (i % 2 === 0 && i > 1) {
			out[`bT${i}`] = segment(x, 165, x + 18, 198, { width: 1.5, tone: 'teal' });
			out[`bB${i}`] = segment(x, 255, x + 18, 222, { width: 1.5, tone: 'teal' });
			out[`kT${i}`] = circle(x + 21, 202, 4, { tone: 'accent', filled: true });
			out[`kB${i}`] = circle(x + 21, 218, 4, { tone: 'accent', filled: true });
		}
	});
	return out;
}

// ── Step 4: open circulation ────────────────────────────────────────────────
function circulation(): Entities {
	const out: Entities = {
		...roachBody(),
		bk: T(700, 60, 'back ↑', 14, { tone: 'muted', bold: false }),
		hL: T(430, 60, 'tube heart along the back, pumping forward', 15, { tone: 'error' }),
		fw: arrow(205, 158, 150, 185, 'error', 2.5),
		b1: arrow(140, 240, 260, 255, 'muted', 2),
		b2: arrow(320, 255, 560, 270, 'muted', 2),
		b3: arrow(600, 250, 620, 175, 'muted', 2),
		oL: T(400, 330, 'Blood leaves the heart into the open body space (haemocoel)', 15, {
			bold: false
		}),
		oL2: T(400, 355, 'bathes the organs, and re-enters through slits (ostia)', 15, { bold: false }),
		oL3: T(400, 385, 'Its blood is colourless: it carries food and wastes, not oxygen', 16, {
			tone: 'accent'
		})
	};
	for (let i = 0; i < 13; i++) {
		const x = 210 + i * 31;
		const top = r1(edgeY(x + 15, -1) + 10);
		out[`hc${i}`] = polygon([x, top, x + 31, top - 3, x + 31, top + 13, x, top + 10], {
			tone: 'error',
			fill: 0.35,
			width: 1.5
		});
		out[`os${i}`] = circle(x + 27, top + 5, 2.5, { tone: 'ink', filled: true });
	}
	return out;
}

// ── Step 5: gut and Malpighian tubules ──────────────────────────────────────
function gut(): Entities {
	const out: Entities = {
		...roachBody(true),
		oes: rect(110, 205, 90, 10, { tone: 'given', fill: 0.3, width: 1.5 }),
		crop: polygon(ell(240, 210, 48, 26), { tone: 'given', fill: 0.35, width: 2 }),
		giz: polygon(ell(310, 210, 22, 18), { tone: 'accent', fill: 0.45, width: 2 }),
		mid: rect(340, 202, 130, 16, { tone: 'given', fill: 0.3, width: 1.5 }),
		hind: rect(470, 205, 140, 10, { tone: 'given', fill: 0.3, width: 1.5 }),
		rect: polygon(ell(635, 210, 25, 14), { tone: 'given', fill: 0.35, width: 2 }),
		cropL: T(200, 330, 'crop: stores food', 15, { tone: 'given' }),
		cropA: lead(210, 318, 235, 236, 'given'),
		gizL: T(320, 360, 'gizzard: grinds, with 6 teeth', 15, { tone: 'accent' }),
		gizA: lead(318, 348, 310, 228, 'accent'),
		caL: T(250, 70, 'gastric caeca: digestive juice', 15, { tone: 'result' }),
		caA: lead(300, 82, 344, 176, 'result'),
		mtL: T(580, 70, 'Malpighian tubules: wastes out', 15, { tone: 'unknown' }),
		mtA: lead(560, 82, 490, 150, 'unknown'),
		midL: T(500, 330, 'midgut: digests and absorbs', 15, { bold: false }),
		midA: lead(470, 318, 410, 220),
		rL: T(650, 360, 'rectum', 15, { bold: false }),
		rA: lead(650, 348, 640, 226),
		ur: T(400, 400, 'Nitrogen waste leaves as dry uric acid, saving water', 15, { tone: 'accent' })
	};
	for (let i = 0; i < 6; i++) {
		const up = i < 3;
		const x = 336 + (i % 3) * 7;
		out[`ca${i}`] = polygon([x, up ? 202 : 218, x + 4, up ? 180 : 240, x + 8, up ? 202 : 218], {
			tone: 'result',
			fill: 0.4,
			width: 1.5
		});
	}
	for (let i = 0; i < 10; i++) {
		const up = i % 2 === 0;
		const dx = (i - 4.5) * 10;
		out[`mt${i}`] = polygon(
			[
				470,
				up ? 205 : 215,
				470 + dx * 0.5,
				up ? 180 : 240,
				470 + dx,
				up ? 150 + (i % 3) * 8 : 270 - (i % 3) * 8
			],
			{ open: true, width: 1.5, tone: 'unknown' }
		);
	}
	return out;
}

// ── Step 6: nerve cord and the answer ───────────────────────────────────────
function nerves(): Entities {
	const out: Entities = {
		...roachBody(),
		cord: segment(130, 210, 600, 210, { width: 3, tone: 'given' }),
		br1: circle(124, 202, 11, { tone: 'given', filled: true }),
		br2: circle(124, 218, 11, { tone: 'given', filled: true }),
		cut: segment(168, 120, 168, 300, { dashed: true, width: 2.5, tone: 'error' }),
		brL: T(110, 70, 'brain in the head', 15, { tone: 'given' }),
		brA: lead(115, 82, 124, 190, 'given'),
		thL: T(240, 330, '3 ganglia in the thorax', 15, { tone: 'given' }),
		abL2: T(500, 330, '6 ganglia in the abdomen', 15, { tone: 'given' }),
		k1: T(
			400,
			370,
			'Ganglia along the belly run the legs and breathing; spiracles are on the body',
			15,
			{
				bold: false
			}
		),
		k2: T(400, 395, 'So it lives on, until it dies, probably of thirst: it cannot drink', 15, {
			tone: 'accent'
		})
	};
	[195, 230, 265].forEach((x, i) => {
		out[`tg${i}`] = circle(x, 210, 9, { tone: 'given', filled: true });
	});
	[340, 390, 440, 490, 540, 590].forEach((x, i) => {
		out[`ag${i}`] = circle(x, 210, 7, { tone: 'given', filled: true });
	});
	return out;
}

// ── Step 7: the frog ────────────────────────────────────────────────────────
function frog(): Entities {
	return {
		f: animal(250, 220, 'frog', { s: 1.6 }),
		l1: T(470, 90, 'moist, slimy skin: it absorbs water,', 15, { anchor: 'start' }),
		l1b: T(470, 112, 'so a frog never needs to drink', 15, { anchor: 'start', bold: false }),
		l2: T(470, 160, 'bulging eyes with a see-through', 15, { anchor: 'start' }),
		l2b: T(470, 182, 'third eyelid for under water', 15, { anchor: 'start', bold: false }),
		l3: T(470, 230, 'eardrum (tympanum) behind', 15, { anchor: 'start' }),
		l3b: T(470, 252, 'each eye; no outer ear', 15, { anchor: 'start', bold: false }),
		l4: T(470, 300, 'long hind legs, webbed feet;', 15, { anchor: 'start' }),
		l4b: T(470, 322, 'no neck, no tail', 15, { anchor: 'start', bold: false }),
		n: T(
			400,
			395,
			'NCERT: Rana tigrina; today’s name Hoplobatrachus tigerinus, the Indian bullfrog',
			14,
			{
				bold: false,
				tone: 'muted'
			}
		)
	};
}

// ── Step 8: frog breathing ──────────────────────────────────────────────────
function frogBreath(where: string) {
	const land = where === 'land';
	const out: Entities = {
		f: animal(300, 210, 'frog', { s: 1.5 }),
		surf: land
			? segment(60, 330, 560, 330, { width: 3, tone: 'accent' })
			: rect(60, 80, 500, 260, { tone: 'blue', fill: 0.1, width: 0 }),
		skin: T(640, 120, 'skin', 18, { tone: 'error' }),
		skinB: T(640, 144, land ? 'still used' : 'does all the work', 15, { bold: false })
	};
	[
		[180, 120, 200, 150],
		[300, 95, 300, 125],
		[420, 120, 400, 150],
		[460, 250, 430, 240]
	].forEach(([a, b, c, d], i) => {
		out[`o${i}`] = arrow(a!, b!, c!, d!, 'error', 2.5);
	});
	if (land) {
		out.mouth = T(640, 210, 'mouth lining', 18, { tone: 'accent' });
		out.mouthB = T(640, 234, 'gas exchange in the mouth', 15, { bold: false });
		out.lung = T(640, 290, 'two lungs', 18, { tone: 'result' });
		out.lungB = T(640, 314, 'air pumped in by the throat', 15, { bold: false });
		out.nose = arrow(470, 150, 400, 175, 'accent', 2.5);
	} else {
		out.note = T(640, 230, 'oxygen dissolved in the', 15, { bold: false });
		out.note2 = T(640, 254, 'water diffuses through', 15, { bold: false });
		out.note3 = T(640, 278, 'the thin, moist skin', 15, { bold: false });
	}
	out.cap = T(
		400,
		395,
		land
			? 'On land: skin, mouth lining and lungs'
			: 'In water, and while dormant in mud: skin only',
		16,
		{ tone: 'accent' }
	);
	return {
		scene: { entities: out },
		metrics: { animal: 'frog', feature: land ? 'skin + mouth + lungs' : 'skin' }
	};
}

// ── Step 9: frog heart ──────────────────────────────────────────────────────
function frogHeart(): Entities {
	return {
		sv: polygon([150, 110, 250, 140, 250, 200, 150, 230], {
			tone: 'blue',
			fill: 0.12,
			width: 2,
			dashed: true
		}),
		ra: rect(250, 110, 140, 100, { tone: 'blue', fill: 0.3, width: 2 }),
		la: rect(400, 110, 120, 100, { tone: 'error', fill: 0.3, width: 2 }),
		v: polygon([260, 220, 520, 220, 390, 370], { tone: 'unknown', fill: 0.3, width: 2 }),
		ca: polygon([295, 226, 315, 238, 395, 98, 375, 86], {
			tone: 'unknown',
			fill: 0.25,
			width: 2
		}),
		svL: T(150, 260, 'sinus venosus', 15, { tone: 'blue' }),
		svL2: T(150, 282, 'collects body blood', 14, { bold: false }),
		raL: T(285, 150, 'right', 15, { tone: 'blue' }),
		raL2: T(285, 170, 'atrium', 15, { tone: 'blue' }),
		laL: T(460, 160, 'left', 15, { tone: 'error' }),
		laL2: T(460, 180, 'atrium', 15, { tone: 'error' }),
		vL: T(390, 270, 'one ventricle', 15, { tone: 'unknown' }),
		vL2: T(390, 292, 'some mixing', 14, { bold: false }),
		caL: T(240, 70, 'conus', 15, { anchor: 'end', tone: 'unknown' }),
		caL2: T(240, 90, 'arteriosus', 15, { anchor: 'end', tone: 'unknown' }),
		caA: lead(246, 84, 372, 96, 'unknown'),
		inL: arrow(540, 70, 470, 108, 'error', 2.5),
		inLT: T(560, 60, 'from the lungs', 14, { anchor: 'start', tone: 'error' }),
		inB: arrow(60, 170, 145, 170, 'blue', 2.5),
		inBT: T(60, 140, 'from the body', 14, { anchor: 'start', tone: 'blue' }),
		out: arrow(380, 86, 340, 46, 'unknown', 2.5),
		out2: arrow(390, 86, 430, 46, 'unknown', 2.5),
		outT: T(385, 28, 'to lungs, skin and body', 14, { tone: 'unknown' }),
		cap: T(400, 410, 'Front view: the frog’s right side is on your left', 14, { tone: 'muted' })
	};
}

// ── Step 10: comparison ─────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			25,
			50,
			[
				['', 'Cockroach', 'Frog'],
				['skeleton', 'chitin, outside', 'bone, inside'],
				['breathing', 'spiracles and tracheae', 'skin, mouth lining, lungs'],
				['circulation', 'open; colourless blood', 'closed; red blood; 3 chambers'],
				['nitrogen waste', 'uric acid (Malpighian tubules)', 'urea (kidneys)'],
				['nerve cord', 'along the belly, ganglia', 'along the back: spinal cord'],
				['phylum', 'Arthropoda (insect)', 'Chordata (amphibian)']
			],
			{ colW: [160, 290, 300], rowH: 46, header: true, size: 15 }
		),
		line: T(400, 400, 'Two animals, two body plans, the same jobs done', 16, { tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'cockroach-and-frog',
	title: 'Inside a cockroach and a frog',
	summary:
		'A headless cockroach can live for about a week. Looking inside a cockroach and a frog shows two complete body plans: air tubes, open blood and a nerve cord along the belly, against skin breathing, a three-chambered heart and a spinal cord.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['muscle-and-nervous-tissue', 'chordates'],
	metrics: [
		{ key: 'animal', label: 'Animal' },
		{ key: 'feature', label: 'System' }
	],
	goals: [
		{ text: 'Describe how a cockroach breathes through spiracles and tracheae', step: 3 },
		{ text: 'Describe the cockroach’s open circulation and gut', step: 5 },
		{ text: 'Explain why a headless cockroach can live for days', step: 6 },
		{ text: 'Describe how a frog breathes in water and on land', step: 8 },
		{ text: 'Describe the frog’s three-chambered heart', step: 9 }
	],
	steps: [
		{
			short: 'Headless',
			chapter: 'problem',
			title: 'How can a cockroach live without its head?',
			body: [
				'It sounds like a myth, but NCERT states it plainly: cut off a cockroach’s head and it can still live for about a week.',
				'You would die in minutes. Something about how a cockroach breathes, moves blood and controls its body must be very different from you. This lesson looks inside it, and inside a frog, a vertebrate, to compare.'
			],
			changes: ['+ a cockroach', '+ the claim'],
			metrics: { animal: 'cockroach', feature: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The cockroach',
			chapter: 'explore',
			title: 'A cockroach from the outside',
			body: [
				'The American cockroach, <i>Periplaneta americana</i>, is an insect, so an arthropod. Its body is in three parts, <b>head, thorax and abdomen</b>, covered by hard plates of <b>chitin</b>.',
				'The head carries a pair of long <b>antennae</b> and <b>compound eyes</b>. Each of the three thorax segments carries a pair of jointed legs. Of its two pairs of wings, the front pair (<b>tegmina</b>) is leathery and covers the thin hind wings used for flying.'
			],
			changes: ['+ labels: head, thorax, abdomen, legs, antennae, wings'],
			metrics: { animal: 'cockroach', feature: 'outside' },
			scene: { entities: bodyPlan() }
		},
		{
			short: 'Breathing',
			chapter: 'explore',
			title: 'It breathes through holes in its sides',
			body: [
				'A cockroach has <b>10 pairs of spiracles</b>, small holes along the sides of its thorax and abdomen. Each leads into air tubes, <b>tracheae</b>, which branch into the finest tubes, <b>tracheoles</b>, that reach the cells.',
				'Oxygen diffuses from the air in the tracheoles straight into the cells. None of this passes through the head, and the blood plays almost no part in carrying oxygen.'
			],
			changes: ['− outside view', '+ a body plan with spiracles and air tubes'],
			metrics: { animal: 'cockroach', feature: 'tracheae' },
			scene: { entities: breathing() }
		},
		{
			short: 'Open blood',
			chapter: 'explore',
			title: 'Its blood sloshes around the body',
			body: [
				'The heart is a long tube along the back, a row of <b>13</b> funnel-shaped chambers, each with slits (<b>ostia</b>) on its sides. It pumps blood forward towards the head, where it pours out into the open body space, the <b>haemocoel</b>.',
				'The blood (<b>haemolymph</b>) bathes the organs directly, drifts back, and re-enters the heart through the ostia: an <b>open circulation</b>. It is colourless, because oxygen travels in the air tubes instead.'
			],
			changes: ['− air tubes', '+ the tube heart and the flow of blood'],
			metrics: { animal: 'cockroach', feature: 'open circulation' },
			scene: { entities: circulation() }
		},
		{
			short: 'Gut and wastes',
			chapter: 'explore',
			title: 'The gut, and tubes that clear the blood',
			body: [
				'Food passes through the gullet into the <b>crop</b>, a storage bag, then the <b>gizzard</b>, which grinds it with six hard teeth. Finger-like <b>gastric caeca</b> pour in digestive juice where the midgut begins.',
				'Where the midgut meets the hindgut, 100 to 150 thin yellow <b>Malpighian tubules</b> pull nitrogen wastes from the blood. The waste leaves as almost dry <b>uric acid</b>, which saves water: the cockroach is <b>uricotelic</b>.'
			],
			changes: ['− heart', '+ the gut from mouth to rectum', '+ caeca and Malpighian tubules'],
			metrics: { animal: 'cockroach', feature: 'Malpighian tubules' },
			scene: { entities: gut() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Most of its nervous system is not in its head',
			body: [
				'A chain of nerve knots (<b>ganglia</b>) runs along the belly: three in the thorax, six in the abdomen. The <b>brain</b> in the head is only one more ganglion, mainly serving the antennae and eyes.',
				'Cut off the head and the body ganglia still run the legs and breathing; air still enters the spiracles; open blood barely bleeds and soon clots. It lives on for about a week, until it dies, probably of thirst, with no mouth to drink.'
			],
			callout: {
				kind: 'warn',
				text: 'This does not work for us. Our breathing is controlled from the brainstem, our airway runs through the head, and our blood vessels would bleed fast.'
			},
			changes: ['− gut', '+ the nerve cord with its ganglia', '+ the cut behind the head'],
			metrics: { animal: 'cockroach', feature: 'ventral nerve cord' },
			scene: { entities: nerves() }
		},
		{
			short: 'The frog',
			chapter: 'explore',
			title: 'A frog lives two lives',
			body: [
				'The common Indian frog in NCERT, <i>Rana tigrina</i> (now named <i>Hoplobatrachus tigerinus</i>), lives in water and on land. It is cold-blooded: its body warms and cools with its surroundings, and it sleeps through hot dry spells (<b>aestivation</b>) and cold ones (<b>hibernation</b>).',
				'Its skin is moist and slimy with mucus. A frog <b>never drinks</b>: it absorbs water through its skin. A see-through third eyelid (<b>nictitating membrane</b>) protects its eyes under water, and an eardrum (<b>tympanum</b>) sits behind each eye.'
			],
			changes: ['− cockroach', '+ a frog with its features'],
			metrics: { animal: 'frog', feature: 'outside' },
			scene: { entities: frog() }
		},
		{
			short: 'Three ways to breathe',
			chapter: 'explore',
			title: 'Skin in the water, lungs on land',
			body: [
				'In water, a frog breathes only through its skin: oxygen dissolved in the water diffuses through the thin, moist skin into blood vessels just beneath (<b>cutaneous respiration</b>). Switch between water and land.',
				'On land it adds the lining of its mouth and its two lungs, pumping air in with its throat. While dormant in mud during aestivation or hibernation, it relies on its skin alone.'
			],
			changes: ['− features', '+ the frog with its breathing surfaces', '+ switch: water or land'],
			metrics: frogBreath('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'Where',
				value: 'water',
				options: [
					{ value: 'water', label: 'In water' },
					{ value: 'land', label: 'On land' }
				]
			},
			scene: frogBreath('water').scene,
			live: (v) => frogBreath(String(v.where))
		},
		{
			short: 'Frog heart',
			chapter: 'derive',
			title: 'Three chambers: two atria, one ventricle',
			body: [
				'The frog has a <b>closed circulation</b> and red blood (its red cells, unlike ours, keep their nuclei). Blood from the body collects in a thin sac, the <b>sinus venosus</b>, and enters the <b>right atrium</b>; blood from the lungs enters the <b>left atrium</b>.',
				'Both atria empty into <b>one ventricle</b>, where some mixing happens. It pumps blood out through the <b>conus arteriosus</b> to the lungs, skin and body; a spiral valve inside the conus helps keep the two streams partly apart.'
			],
			changes: ['− frog', '+ a front view of the frog’s heart', '+ blood in and out'],
			metrics: { animal: 'frog', feature: '3-chambered heart' },
			scene: { entities: frogHeart() }
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'Two body plans, the same jobs',
			body: [
				'Both animals must breathe, move blood, clear wastes and coordinate their bodies. The cockroach uses tubes of air, open blood, Malpighian tubules and a nerve cord along the belly.',
				'The frog uses skin and lungs, closed vessels with a heart on the belly side, kidneys, and a hollow nerve cord along its back: the chordate plan.'
			],
			changes: ['− frog heart', '+ a table: cockroach and frog'],
			metrics: { animal: 'both', feature: 'compared' },
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Cockroach:</b> head, thorax, abdomen; 10 pairs of spiracles and tracheae; open circulation with colourless haemolymph; crop, gizzard, gastric caeca; Malpighian tubules and uric acid.</li><li>Its nerve cord runs along the belly with ganglia in thorax and abdomen, so it can live about a week headless.</li><li><b>Frog:</b> moist skin that absorbs water and breathes; skin in water, skin + mouth + lungs on land; closed circulation; two atria and one ventricle; urea via the kidneys.</li></ul>',
				'Exam words: tegmina, spiracles, tracheoles, haemocoel, haemolymph, ostia, crop, gizzard, gastric caeca, Malpighian tubules, uricotelic, nictitating membrane, tympanum, cutaneous respiration, sinus venosus, conus arteriosus, ureotelic. Frogs eat huge numbers of insects, so they protect crops.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the human body systems in depth, starting with the gut.'
			},
			changes: ['~ the comparison kept as a revision card'],
			metrics: { animal: 'both', feature: 'two body plans' },
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why is a cockroach’s blood colourless?',
			choices: [
				{ text: 'It has no blood at all' },
				{
					text: 'Oxygen reaches its cells through air tubes, so its blood carries no oxygen pigment',
					correct: true
				},
				{ text: 'Its blood is blue, like a crab’s' },
				{ text: 'It lost colour in the haemocoel' }
			],
			explain:
				'Tracheae deliver oxygen straight to the cells, so cockroach haemolymph has no haemoglobin.'
		},
		{
			kind: 'choice',
			question: 'Where does a frog take in oxygen while it sits under water?',
			choices: [
				{ text: 'Through its skin', correct: true },
				{ text: 'Through gills behind its head' },
				{ text: 'Through its lungs only' }
			],
			explain:
				'Adult frogs have no gills; under water, oxygen dissolved in the water diffuses in through the moist skin.'
		},
		{
			kind: 'choice',
			question: 'Which is true of the frog heart?',
			choices: [
				{ text: 'Four chambers, like ours' },
				{ text: 'Two chambers, like a fish' },
				{ text: 'Three chambers: two atria and one ventricle', correct: true },
				{ text: 'A long tube along the back' }
			],
			explain:
				'Blood from the body and the lungs enters two separate atria, which both empty into a single ventricle.'
		},
		{
			kind: 'choice',
			question: 'Which pair is matched correctly?',
			choices: [
				{ text: 'Cockroach: urea, kidneys' },
				{ text: 'Frog: uric acid, Malpighian tubules' },
				{ text: 'Frog: nerve cord along the belly' },
				{ text: 'Cockroach: uric acid, Malpighian tubules', correct: true }
			],
			explain:
				'Cockroaches excrete uric acid through Malpighian tubules; frogs excrete urea through kidneys and have a spinal cord along the back.'
		}
	]
};

export default lesson;
