import type { Entity, Tone } from '@dfs/engine';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 00, adaptations.
 * The kit has no camel, mudskipper or snow leopard, so all three are built
 * here from polygons, circles and segments, with simple habitat icons.
 * Facts: Schmidt-Nielsen et al. (1956–57, Sahara) and Schmidt-Nielsen,
 * "Desert Animals" (1964): a camel tolerates water loss of about 25 % of
 * its body weight; drinks about 100 L in about 10 minutes; a dehydrated
 * camel's body temperature swings from about 34 °C at dawn to about 41 °C
 * by late afternoon; the hump is fat. The day curve in step 5 is a straight
 * line between those two measured ends (a simplification, said in the text).
 * Mudskippers (Periophthalmus) breathe through skin and the lining of mouth
 * and throat; snow leopard (Panthera uncia) traits from IUCN / Snow Leopard
 * Trust summaries.
 */

type Entities = Record<string, Entity>;

const R = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 28): number[] {
	const r = (rot * Math.PI) / 180;
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const px = rx * Math.cos(a);
		const py = ry * Math.sin(a);
		out.push(
			R(cx + px * Math.cos(r) - py * Math.sin(r)),
			R(cy + px * Math.sin(r) + py * Math.cos(r))
		);
	}
	return out;
}

/** Upper half of an ellipse, closed along its base. */
function dome(cx: number, cy: number, rx: number, ry: number, n = 16): number[] {
	const out: number[] = [];
	for (let i = 0; i <= n; i++) {
		const a = Math.PI + (i / n) * Math.PI;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

/** A one-humped camel facing right; (x, y) is the middle of the body. About 280 × 210 at k = 1. */
function camel(
	p: string,
	x: number,
	y: number,
	k = 1,
	humpTone: Tone = 'given',
	humpFill = 0.35
): Entities {
	const K = (v: number) => R(v * k);
	const T: Tone = 'given';
	return {
		[`${p}hump`]: polygon(dome(x - K(5), y - K(28), K(48), K(42)), {
			tone: humpTone,
			fill: humpFill,
			width: 2
		}),
		[`${p}body`]: polygon(ell(x, y, K(90), K(36)), { tone: T, fill: 0.3, width: 2 }),
		[`${p}neck`]: polygon(
			[x + K(68), y - K(20), x + K(118), y - K(78), x + K(132), y - K(70), x + K(86), y + K(4)],
			{
				tone: T,
				fill: 0.3,
				width: 2
			}
		),
		[`${p}head`]: polygon(ell(x + K(140), y - K(80), K(26), K(13), 8), {
			tone: T,
			fill: 0.3,
			width: 2
		}),
		[`${p}eye`]: circle(x + K(140), y - K(85), K(2.8), { tone: 'ink', filled: true }),
		[`${p}l1`]: segment(x + K(60), y + K(25), x + K(64), y + K(115), { tone: T, width: K(7) }),
		[`${p}l2`]: segment(x + K(40), y + K(28), x + K(42), y + K(115), { tone: T, width: K(7) }),
		[`${p}l3`]: segment(x - K(55), y + K(25), x - K(60), y + K(115), { tone: T, width: K(7) }),
		[`${p}l4`]: segment(x - K(75), y + K(20), x - K(78), y + K(115), { tone: T, width: K(7) }),
		[`${p}tail`]: segment(x - K(88), y - K(5), x - K(100), y + K(40), { tone: T, width: K(3) })
	};
}

/** A mudskipper on mud: fish body, bulging eyes on top, fins propping it up. */
function mudskipper(p: string, x: number, y: number, k = 1): Entities {
	const K = (v: number) => R(v * k);
	return {
		[`${p}body`]: polygon(
			[
				x - K(90),
				y,
				x - K(40),
				y - K(18),
				x + K(40),
				y - K(22),
				x + K(80),
				y - K(10),
				x + K(92),
				y + K(6),
				x + K(60),
				y + K(20),
				x - K(40),
				y + K(16)
			],
			{ tone: 'muted', fill: 0.35, width: 2 }
		),
		[`${p}tail`]: polygon([x - K(88), y, x - K(120), y - K(16), x - K(116), y + K(14)], {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		[`${p}fin`]: polygon(dome(x - K(10), y - K(18), K(34), K(18)), {
			tone: 'muted',
			fill: 0.25,
			width: 1.5
		}),
		[`${p}e1`]: circle(x + K(62), y - K(26), K(9), { tone: 'muted', filled: true }),
		[`${p}e1b`]: circle(x + K(64), y - K(27), K(4), { tone: 'ink', filled: true }),
		[`${p}e2`]: circle(x + K(48), y - K(28), K(9), { tone: 'muted', filled: true }),
		[`${p}e2b`]: circle(x + K(50), y - K(29), K(4), { tone: 'ink', filled: true }),
		[`${p}pec`]: polygon([x + K(30), y + K(10), x + K(16), y + K(36), x + K(44), y + K(36)], {
			tone: 'muted',
			fill: 0.5,
			width: 1.5
		})
	};
}

/** A snow leopard facing right: (x, y) is the middle of the body. */
function snowLeopard(p: string, x: number, y: number): Entities {
	const T: Tone = 'muted';
	const tail: number[] = [];
	for (let i = 0; i <= 10; i++) {
		const t = i / 10;
		tail.push(R(x - 90 - 150 * t), R(y - 10 + 60 * t - 70 * t * t));
	}
	const out: Entities = {
		[`${p}tail`]: polygon(tail, { open: true, tone: T, width: 18 }),
		[`${p}body`]: polygon(ell(x, y, 100, 38), { tone: T, fill: 0.3, width: 2 }),
		[`${p}head`]: circle(x + 115, y - 35, 32, { tone: T, filled: true }),
		[`${p}ear1`]: polygon(dome(x + 102, y - 62, 10, 10), { tone: T, fill: 0.4, width: 1.5 }),
		[`${p}ear2`]: polygon(dome(x + 126, y - 64, 10, 10), { tone: T, fill: 0.4, width: 1.5 }),
		[`${p}eye`]: circle(x + 128, y - 40, 3, { tone: 'ink', filled: true }),
		[`${p}nose`]: circle(x + 145, y - 28, 4, { tone: 'ink', filled: true })
	};
	[
		[70, 1],
		[40, 0],
		[-50, 1],
		[-80, 0]
	].forEach(([dx, n], i) => {
		out[`${p}leg${i}`] = segment(x + dx!, y + 20, x + dx! + (n ? 4 : -4), y + 88, {
			tone: T,
			width: 16
		});
		out[`${p}paw${i}`] = polygon(ell(x + dx! + (n ? 8 : 0), y + 94, 17, 9), {
			tone: T,
			fill: 0.5,
			width: 1.5
		});
	});
	[
		[-40, -12],
		[0, -18],
		[40, -10],
		[-20, 10],
		[24, 12],
		[-62, 0]
	].forEach(([dx, dy], i) => {
		out[`${p}spot${i}`] = circle(x + dx!, y + dy!, 7, { tone: 'ink' });
	});
	return out;
}

// ── Habitat icons ───────────────────────────────────────────────────────────
function desert(p: string, x: number, y: number): Entities {
	return {
		[`${p}sun`]: circle(x + 60, y - 60, 22, { tone: 'given', filled: true }),
		[`${p}dune`]: polygon(
			[x - 100, y + 40, x - 40, y, x + 20, y + 25, x + 70, y - 5, x + 100, y + 40],
			{
				tone: 'given',
				fill: 0.4,
				width: 2
			}
		)
	};
}
function mangrove(p: string, x: number, y: number): Entities {
	const out: Entities = {
		[`${p}water`]: polygon(
			[
				x - 100,
				y + 10,
				x - 60,
				y + 4,
				x - 20,
				y + 10,
				x + 20,
				y + 4,
				x + 60,
				y + 10,
				x + 100,
				y + 4
			],
			{
				open: true,
				tone: 'blue',
				width: 2
			}
		),
		[`${p}mud`]: rect(x - 100, y + 20, 200, 22, { tone: 'accent', fill: 0.3, width: 0 }),
		[`${p}trunk`]: segment(x, y - 70, x, y - 10, { tone: 'accent', width: 6 }),
		[`${p}crown`]: polygon(ell(x, y - 80, 55, 24), { tone: 'result', fill: 0.4, width: 2 })
	};
	[-40, -20, 20, 40].forEach((dx, i) => {
		out[`${p}root${i}`] = polygon([x, y - 20, x + dx * 0.6, y - 2, x + dx, y + 22], {
			open: true,
			tone: 'accent',
			width: 2.5
		});
	});
	return out;
}
function mountain(p: string, x: number, y: number): Entities {
	return {
		[`${p}m1`]: polygon([x - 100, y + 40, x - 20, y - 70, x + 60, y + 40], {
			tone: 'muted',
			fill: 0.3,
			width: 2
		}),
		[`${p}m2`]: polygon([x - 10, y + 40, x + 50, y - 40, x + 100, y + 40], {
			tone: 'muted',
			fill: 0.2,
			width: 2
		}),
		[`${p}snow`]: polygon(
			[
				x - 20,
				y - 70,
				x - 44,
				y - 37,
				x - 30,
				y - 42,
				x - 20,
				y - 32,
				x - 8,
				y - 42,
				x + 4,
				y - 37
			],
			{
				tone: 'blue',
				fill: 0.2,
				width: 1.5
			}
		)
	};
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function thar(hl = false): Entities {
	return {
		sun: circle(690, 80, 32, { tone: 'given', filled: true }),
		dune: polygon([20, 380, 160, 345, 330, 370, 520, 335, 780, 375, 780, 420, 20, 420], {
			tone: 'given',
			fill: 0.25,
			width: 2
		}),
		...camel('cm', 330, 220, 1, hl ? 'accent' : 'given', hl ? 0.6 : 0.35),
		q: text(325, 120, '?', { size: 36, tone: 'unknown' }),
		days: text(620, 200, 'days without a drink', { size: 18 }),
		days2: text(620, 228, 'at over 40 °C in the shade', { size: 16, bold: false })
	};
}

// ── Step 2: what an adaptation is ───────────────────────────────────────────
function habitats(): Entities {
	return {
		...desert('d', 140, 200),
		...mangrove('m', 400, 200),
		...mountain('k', 660, 200),
		dl: text(140, 290, 'Thar desert', { size: 17 }),
		ml: text(400, 290, 'Sundarbans mangroves', { size: 17 }),
		kl: text(660, 290, 'Ladakh, Himalaya', { size: 17 }),
		dq: text(140, 330, 'heat, little water', { size: 15, bold: false }),
		mq: text(400, 330, 'tides, mud, little oxygen', { size: 15, bold: false }),
		kq: text(660, 330, 'cold, thin air, snow', { size: 15, bold: false }),
		k: text(400, 395, 'Each place sets different problems', { size: 18, tone: 'accent' })
	};
}

// ── Step 3: the hump ────────────────────────────────────────────────────────
function hump(): Entities {
	return {
		...camel('cm', 300, 240, 1, 'accent', 0.6),
		hl: text(300, 120, 'fat, not water', { size: 20, tone: 'accent' }),
		ha: segment(300, 135, 300, 168, { arrow: 'end', tone: 'accent', width: 2 }),
		p1: text(600, 180, 'Fat in one lump on top...', { size: 16 }),
		p2: text(600, 210, '...so the rest of the body', { size: 16, bold: false }),
		p3: text(600, 238, 'has little fat under the skin', { size: 16, bold: false }),
		p4: text(600, 266, 'and loses heat easily', { size: 16, bold: false }),
		ground: segment(150, 355, 470, 355, { tone: 'given', width: 2 })
	};
}

// ── Step 4: water ───────────────────────────────────────────────────────────
function water(): Entities {
	return {
		ax: segment(100, 330, 380, 330, { width: 2 }),
		b1: rect(130, 330 - 25 * 9, 90, 25 * 9, { tone: 'given', fill: 0.5, width: 1.5 }),
		b2: rect(260, 330 - 10 * 9, 90, 10 * 9, { tone: 'error', fill: 0.5, width: 1.5 }),
		v1: text(175, 90, 'about 25 %', { size: 17 }),
		v2: text(305, 225, 'about 10 %', { size: 17 }),
		n1: text(175, 355, 'camel', { size: 16 }),
		n2: text(305, 355, 'person', { size: 16 }),
		t: text(240, 395, 'Body weight lost as water before', { size: 15, bold: false }),
		t2: text(240, 417, 'serious danger (roughly)', { size: 15, bold: false }),
		k1: text(430, 120, 'Drinks about 100 litres in 10 minutes', { size: 16, anchor: 'start' }),
		k2: text(430, 170, 'Very concentrated urine', { size: 16, anchor: 'start' }),
		k3: text(430, 220, 'Dry dung', { size: 16, anchor: 'start' }),
		k4: text(430, 270, 'Nostrils that close, long lashes', { size: 16, anchor: 'start' }),
		k5: text(430, 320, 'Wide, padded feet for sand', { size: 16, anchor: 'start' })
	};
}

// ── Step 5: body temperature through the day (slider) ───────────────────────
const camelTemp = (h: number) => R(34 + (6.7 * Math.min(10, Math.max(0, h - 6))) / 10);

function dayHeat(h: number) {
	const T = camelTemp(h);
	const H = (t: number) => R(((t - 30) / 14) * 220);
	const clock = `${String(h).padStart(2, '0')}:00`;
	return {
		scene: {
			entities: {
				...camel('cm', 210, 210, 0.8),
				sun: circle(
					R(60 + ((h - 6) / 12) * 340),
					R(90 - 40 * Math.sin(((h - 6) / 12) * Math.PI)),
					20,
					{
						tone: 'given',
						filled: true
					}
				),
				clock: text(210, 380, clock, { size: 20 }),
				tubeA: rect(526, 110, 28, 220, { tone: 'muted', fill: 0, width: 2 }),
				fillA: rect(530, 330 - H(T), 20, H(T), { tone: 'given', fill: 0.7, width: 0 }),
				bulbA: circle(540, 344, 20, { tone: 'given', filled: true }),
				valA: text(566, 330 - H(T), `${T.toFixed(1)} °C`, {
					size: 17,
					anchor: 'start',
					tone: 'given'
				}),
				nA: text(540, 390, 'camel', { size: 16 }),
				tubeB: rect(696, 110, 28, 220, { tone: 'muted', fill: 0, width: 2 }),
				fillB: rect(700, 330 - H(37), 20, H(37), { tone: 'error', fill: 0.7, width: 0 }),
				bulbB: circle(710, 344, 20, { tone: 'error', filled: true }),
				valB: text(710, 80, '37 °C', { size: 17, tone: 'error' }),
				nB: text(710, 390, 'you', { size: 16 })
			}
		},
		metrics: { temp: `${T.toFixed(1)} °C`, hump: 'fat', water: '≈ 25 %' }
	};
}

// ── Step 6: mudskipper ──────────────────────────────────────────────────────
function mudflat(): Entities {
	return {
		mud: polygon([20, 300, 200, 290, 420, 305, 600, 292, 780, 300, 780, 420, 20, 420], {
			tone: 'accent',
			fill: 0.25,
			width: 2
		}),
		wat: polygon([500, 330, 560, 324, 620, 330, 680, 324, 740, 330], {
			open: true,
			tone: 'blue',
			width: 2
		}),
		...mudskipper('ms', 330, 258, 1.5),
		l1: text(500, 120, 'eyes on top: sees in air', { size: 16, anchor: 'start' }),
		l1a: segment(496, 126, 425, 206, { width: 1.5, tone: 'muted' }),
		l2: text(70, 120, 'moist skin and mouth lining', { size: 16, anchor: 'start' }),
		l2b: text(70, 144, 'take in oxygen from air', { size: 16, anchor: 'start', bold: false }),
		l2a: segment(200, 154, 250, 232, { width: 1.5, tone: 'muted' }),
		l3: text(480, 370, 'stiff front fins: “walks” and skips', { size: 16 }),
		l3a: segment(400, 360, 380, 316, { width: 1.5, tone: 'muted' })
	};
}

// ── Step 7: snow leopard ────────────────────────────────────────────────────
function snow(): Entities {
	return {
		ground: polygon([20, 330, 260, 318, 520, 330, 780, 316, 780, 420, 20, 420], {
			tone: 'blue',
			fill: 0.08,
			width: 2
		}),
		...snowLeopard('sl', 400, 225),
		l1: text(600, 110, 'small, round ears', { size: 16, anchor: 'start' }),
		l1a: segment(596, 116, 532, 154, { width: 1.5, tone: 'muted' }),
		l2: text(40, 100, 'long, thick tail: balance,', { size: 16, anchor: 'start' }),
		l2b: text(40, 124, 'and a scarf when resting', { size: 16, anchor: 'start', bold: false }),
		l2a: segment(110, 136, 170, 196, { width: 1.5, tone: 'muted' }),
		l3: text(420, 370, 'wide, furry paws: snowshoes', { size: 16 }),
		l3a: segment(420, 358, 440, 334, { width: 1.5, tone: 'muted' }),
		l4: text(600, 270, 'dense fur', { size: 16, anchor: 'start' }),
		l4a: segment(596, 270, 500, 240, { width: 1.5, tone: 'muted' })
	};
}

// ── Step 8: fit for one place ───────────────────────────────────────────────
function fit(): Entities {
	return {
		t: table(
			70,
			90,
			[
				['Animal', 'Fits', 'Moved elsewhere'],
				['Camel', 'Thar desert', 'sinks in wet mangrove mud'],
				['Mudskipper', 'Sundarbans mudflats', 'dries out in a desert'],
				['Snow leopard', 'Ladakh cliffs', 'overheats in the Thar']
			],
			{ colW: [150, 210, 300], rowH: 50, header: true, size: 16 }
		),
		k: text(400, 330, 'An adaptation fits one place. It is inherited, not learned.', { size: 18 }),
		k2: text(400, 365, 'Over many generations, the best-fitted survive and breed more.', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...camel('cm', 130, 150, 0.6),
		c: text(150, 250, 'stores fat, saves water', { size: 16 }),
		...mudskipper('ms', 160, 340, 0.9),
		m: text(160, 405, 'breathes air through its skin', { size: 16 }),
		...snowLeopard('sl', 560, 200),
		s: text(560, 360, 'keeps warm on frozen cliffs', { size: 16 })
	};
}

const lesson: LessonInput = {
	id: 'adaptations',
	title: 'Adaptation: the camel, the mudskipper, the snow leopard',
	summary:
		'A camel crosses the Thar for days without drinking, a fish lives on mud and a cat hunts on frozen cliffs. Each carries inherited features that fit its home.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['animals-with-backbones', 'insects-and-their-cousins'],
	metrics: [
		{ key: 'hump', label: 'Hump holds' },
		{ key: 'water', label: 'Water loss it survives' },
		{ key: 'temp', label: 'Camel body temp.' }
	],
	goals: [
		{ text: 'Define an adaptation', step: 2 },
		{ text: 'Explain how a camel saves water, and what its hump really stores', step: 5 },
		{ text: 'Describe adaptations of the mudskipper and the snow leopard', step: 7 }
	],
	steps: [
		{
			short: 'The camel',
			chapter: 'problem',
			title: 'How does a camel cross the Thar without drinking?',
			body: [
				'In the Thar desert of Rajasthan, summer days pass 40 °C in the shade and water holes are far apart. A camel can walk for days there without a drink.',
				'Most people say the hump is a water tank. It is not. <b>So how does a camel do it?</b>'
			],
			changes: ['+ a camel on the dunes', '+ a “?” over its hump'],
			metrics: { hump: '?', water: '?', temp: '?' },
			scene: { entities: thar() }
		},
		{
			short: 'Adaptation',
			chapter: 'explore',
			title: 'Every home sets its own problems',
			body: [
				'A desert is hot and dry. A mangrove mudflat floods and drains twice a day. A Himalayan cliff is freezing, with thin air. Animals that live in each place have features that solve its problems.',
				'An <b>adaptation</b> is an <b>inherited</b> feature that helps an animal survive and reproduce where it lives. It can be a body part, a way the body works, or a behaviour.'
			],
			changes: ['− the camel', '+ three homes: desert, mangrove, mountain'],
			metrics: { hump: '?', water: '?', temp: '?' },
			scene: { entities: habitats() }
		},
		{
			short: 'The hump',
			chapter: 'explore',
			title: 'The hump is a store of fat',
			body: [
				'The hump is mostly <b>fat</b>. When food is short, the camel lives off it, and a starved camel’s hump shrinks and flops over.',
				'Keeping the fat in one lump on its back has a second benefit. The rest of the body has little fat under the skin, so heat escapes from it easily, a help in the desert sun.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: “the hump stores water.” It stores fat. Using fat does release some water, but that is not how a camel goes without drinking.'
			},
			changes: ['− the three homes', '+ the camel, its hump highlighted'],
			metrics: { hump: 'fat', water: '?', temp: '?' },
			scene: { entities: hump() }
		},
		{
			short: 'Saving water',
			chapter: 'explore',
			title: 'The real trick: losing water slowly, and coping',
			body: [
				'A camel can lose water equal to about <b>a quarter of its body weight</b> and keep going. A person who loses about a tenth is already in serious danger. When it finds water, a thirsty camel can drink about 100 litres in ten minutes.',
				'Its kidneys make very concentrated urine and its dung is dry, so little water leaves the body. Long eyelashes, nostrils it can close and wide padded feet suit it to sand and dust.'
			],
			changes: [
				'− the camel',
				'+ bars: water loss a camel and a person can survive',
				'+ a list of water savers'
			],
			metrics: { hump: 'fat', water: '≈ 25 %', temp: '?' },
			scene: { entities: water() }
		},
		{
			short: 'Hot by day',
			chapter: 'prove',
			title: 'It lets its body heat up, instead of sweating',
			body: [
				'Drag the time of day. When it is short of water, a camel does not hold its temperature steady as you do. It starts the morning cool, near 34 °C, and lets its body warm up to about 41 °C by late afternoon. Then it loses the stored heat in the cold desert night.',
				'Every degree it stores is heat it did not have to sweat away, so it saves water. (The line between morning and evening is a simplification.)'
			],
			callout: {
				kind: 'insight',
				text: 'How we know: in the 1950s the physiologist Knut Schmidt-Nielsen and his colleagues measured camels in the Sahara, weighing them and taking their temperatures through the day.'
			},
			changes: [
				'− the bars',
				'+ the camel, a moving sun, two thermometers',
				'+ a slider: time of day'
			],
			metrics: dayHeat(6).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Time of day (hour)', min: 6, max: 18, step: 1, value: 6 }]
			},
			scene: dayHeat(6).scene,
			live: (v) => dayHeat(Number(v.h) || 6)
		},
		{
			short: 'The mudskipper',
			chapter: 'explore',
			title: 'A fish that lives out of water',
			body: [
				'On the mudflats of the Sundarbans mangroves, when the tide goes out, small fish called <b>mudskippers</b> hop about on the mud. They spend much of their time in the air.',
				'A mudskipper takes in oxygen through its <b>moist skin</b> and the lining of its mouth and throat, and keeps water in its gill chambers. It props itself up and “walks” on stiff front fins, and its eyes sit high on its head to see above the mud. It rolls in puddles to stay wet.'
			],
			changes: [
				'− the camel and thermometers',
				'+ a mudflat at low tide',
				'+ a mudskipper with three features labelled'
			],
			metrics: { hump: 'fat', water: '≈ 25 %', temp: '34–41 °C' },
			scene: { entities: mudflat() }
		},
		{
			short: 'The snow leopard',
			chapter: 'explore',
			title: 'A cat built for frozen cliffs',
			body: [
				'The snow leopard (<i>Panthera uncia</i>) hunts wild sheep and goats on the cliffs of Ladakh and the high Himalaya, often above 3,000 m.',
				'Its <b>dense fur</b> traps warm air. Its <b>tail is almost as long as its body</b>: it helps balance on narrow ledges and is wrapped round the face like a scarf at rest. Small round ears lose little heat, and wide furry paws work like snowshoes.'
			],
			changes: ['− the mudflat', '+ a snow leopard on snow, four features labelled'],
			metrics: { hump: 'fat', water: '≈ 25 %', temp: '34–41 °C' },
			scene: { entities: snow() }
		},
		{
			short: 'Fit for one place',
			chapter: 'insight',
			title: 'Adapted to here, not to everywhere',
			body: [
				'Swap their homes and each animal is in trouble. The snow leopard’s coat would overheat it in the Thar; the mudskipper would dry out in a desert.',
				'Adaptations are <b>inherited</b>. An animal cannot grow one by trying hard. Over many generations, the animals whose inherited features fit their home best survive and leave more young, so those features spread. That is <b>natural selection</b>, taught in the Evolution module.'
			],
			callout: {
				kind: 'warn',
				text: 'A common wrong idea: giraffes got long necks by stretching, and passed the stretch on. Features gained during a lifetime are not inherited.'
			},
			changes: ['− the snow leopard', '+ table: each animal, its home, and what happens elsewhere'],
			metrics: { hump: 'fat', water: '≈ 25 %', temp: '34–41 °C' },
			scene: { entities: fit() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>adaptation</b> is an inherited feature that helps an animal survive and reproduce where it lives.</li><li>The camel’s hump stores <b>fat</b>, not water. It survives losing about a quarter of its body weight as water, makes concentrated urine and dry dung, and lets its body warm from about 34 °C to 41 °C by day.</li><li>The <b>mudskipper</b> breathes through moist skin and mouth lining, and walks on its fins.</li><li>The <b>snow leopard</b> has dense fur, a long thick tail, small ears and wide furry paws.</li><li>Adaptations fit one home and spread by <b>natural selection</b> over generations.</li></ul>',
				'On a trek to Ladakh or a boat ride in the Sundarbans, look for the features that let each animal live there.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: food and digestion. What happens to a meal between your mouth and the toilet?'
			},
			changes: ['− the table', '+ camel, mudskipper and snow leopard together'],
			metrics: { hump: 'fat', water: '≈ 25 %', temp: '34–41 °C' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A friend says a camel’s hump is full of water. What is it mostly?',
			choices: [
				{ text: 'Fat, which the camel lives on when food is short', correct: true },
				{ text: 'Water, which it drinks from when thirsty' },
				{ text: 'Muscle, for carrying loads' },
				{ text: 'Air, to keep it cool' }
			],
			explain:
				'The hump is a store of fat; the camel’s real water savers are its kidneys, dry dung and tolerance of water loss.'
		},
		{
			kind: 'choice',
			question: 'Which of these is an adaptation?',
			choices: [
				{ text: 'A camel learning where a water hole is' },
				{ text: 'A dog wearing a coat in winter' },
				{ text: 'The snow leopard’s thick fur, which it inherits from its parents', correct: true },
				{ text: 'A sunburn a lizard gets from basking' }
			],
			explain:
				'An adaptation is inherited and helps survival where the animal lives; things learned or gained in a lifetime are not.'
		},
		{
			kind: 'choice',
			question: 'How does a camel’s rising body temperature during the day save water?',
			choices: [
				{ text: 'It makes the camel drink less' },
				{ text: 'Heat stored in the body does not have to be sweated away', correct: true },
				{ text: 'Hot blood holds more water' },
				{ text: 'It turns fat in the hump into water' }
			],
			explain:
				'By storing heat by day and losing it at night, the camel avoids losing water as sweat.'
		},
		{
			kind: 'choice',
			question: 'A mudskipper sits on the mud at low tide. How does it get oxygen?',
			choices: [
				{ text: 'Only through its gills, from the air' },
				{ text: 'It holds its breath until the tide returns' },
				{ text: 'It has lungs like a frog' },
				{ text: 'Through its moist skin and the lining of its mouth and throat', correct: true }
			],
			explain:
				'Mudskippers take in oxygen through moist skin and mouth and throat lining, and keep water in their gill chambers.'
		}
	]
};

export default lesson;
