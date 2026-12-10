import type { Entity } from '@dfs/engine';
import { seed } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: how a seed knows which way is up (curriculum/botany/cases/README.md, row 6).
 * Uses auxin-and-tropisms (gravitropism: starch grains settle in root cap
 * cells, auxin collects on the lower side, it speeds shoot cells and slows
 * the more sensitive root cells) and seeds-and-germination (radicle first,
 * shoot hook, the embryo's parts).
 *
 * Facts checked: the gravity-sensing cells are the columella cells of the
 * root cap; their amyloplasts (starch-filled plastids), called statoliths,
 * settle to the lower side of each cell within minutes; auxin is then
 * moved to the lower flank of the root; root cells there grow more slowly,
 * the upper flank outgrows it and the root curves down; in shoots extra
 * auxin on the lower side speeds growth and the shoot curves up (NCERT
 * Class 11; Campbell ch. 39; Raven). Bending is visible within hours (the
 * README's "within hours", confirmed: maize and Arabidopsis roots start
 * curving within about an hour). Evidence: Juniper, Groves, Landau-Schachar
 * & Audus (1966, Nature 209: 93): maize roots with the cap removed kept
 * growing but did not bend to gravity until a new cap formed. Starch-less
 * Arabidopsis mutants still respond, but more weakly (Kiss, Hertel & Sack
 * 1989, Planta 177: 198), so the grains help but are not the whole story.
 * Gravitropism works in darkness. "Statolith" is from Greek lithos, stone.
 *
 * Built from generic shapes: soil, upside-down seed and its seedling,
 * root tip with cap and growing zone, a tilting root with its cap cell
 * and starch grains, a seedling on its side, decapped and intact roots.
 * The opening seed is the bio-kit seed turned upside down; the recap
 * seedling is the bio-kit seed at stage 3.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;

function ell(cx: number, cy: number, rx: number, ry: number, n = 18): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A smooth open path through points, as a flat array. */
const flat = (pts: Pt[]) => pts.flatMap(([x, y]) => [Math.round(x), Math.round(y)]);

/** A quarter-turn curve: from p, heading dir0 (deg, 0 = right, 90 = down), turning to dir1 over length len. */
function arcPath(p: Pt, dir0: number, dir1: number, len: number, n = 12): Pt[] {
	const out: Pt[] = [p];
	let [x, y] = p;
	for (let i = 1; i <= n; i++) {
		const d = rad(dir0 + ((dir1 - dir0) * (i - 0.5)) / n);
		x += (Math.cos(d) * len) / n;
		y += (Math.sin(d) * len) / n;
		out.push([x, y]);
	}
	return out;
}

/** A root that left the seed pointing up, turned round and grew down. */
function turnedRoot(p: Pt, down: number): Pt[] {
	const arc = arcPath(p, -90, 90, 140);
	const [x, y] = arc[arc.length - 1]!;
	return [...arc, [x, y + down]];
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		soil: rect(30, 120, 740, 270, { tone: 'accent', fill: 0.12, width: 0 }),
		surf: segment(30, 120, 770, 120, { tone: 'accent', width: 3 }),
		s0: seed(200, 210, 'dicot', { stage: 0, s: 1.2, soil: false, turn: 180, origin: [200, 252] }),
		s0L: text(200, 345, 'sown upside down', { size: 16 }),
		arrow: segment(330, 250, 440, 250, { tone: 'muted', width: 3, arrow: 'end' }),
		arrowL: text(385, 225, 'a few days', { size: 15, tone: 'muted' }),
		bean: polygon(ell(590, 250, 40, 28), { tone: 'given', fill: 0.5, width: 2 }),
		root: polygon(flat(turnedRoot([600, 225], 90)), { tone: 'muted', width: 5, open: true }),
		shoot: polygon(flat(arcPath([575, 228], 180, 270, 150)), {
			tone: 'result',
			width: 5,
			open: true
		}),
		shootL: text(470, 95, 'shoot: up', { size: 16, tone: 'result' }),
		rootL: text(720, 360, 'root: down', { size: 16 }),
		q: text(400, 60, 'how does it know which way is down? ?', { size: 18, tone: 'unknown' }),
		note: text(590, 410, 'a sketch', { size: 14, tone: 'muted', bold: false })
	};
}

// ── Step 2: the root tip ─────────────────────────────────────────────────────
function rootTip(): Entities {
	return {
		root: polygon([330, 40, 470, 40, 470, 300, 440, 345, 400, 360, 360, 345, 330, 300], {
			tone: 'muted',
			fill: 0.12,
			width: 2
		}),
		cap: polygon([330, 300, 470, 300, 440, 345, 400, 360, 360, 345], {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		capL: text(560, 330, 'root cap', { size: 16, tone: 'given' }),
		capA: segment(515, 330, 445, 330, { tone: 'given', width: 2 }),
		grow: rect(334, 170, 132, 110, { tone: 'result', fill: 0.18, width: 0 }),
		growL: text(610, 225, 'growing zone: cells stretch', { size: 16, tone: 'result' }),
		growA: segment(510, 225, 470, 225, { tone: 'result', width: 2 }),
		oldL: text(600, 90, 'older root', { size: 16, tone: 'muted' }),
		oldA: segment(555, 90, 470, 90, { tone: 'muted', width: 2 }),
		zoom: text(400, 405, 'a root tip, much magnified (a sketch)', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		hairs: text(170, 120, 'radicle: the first root', { size: 16 }),
		hairsA: segment(255, 120, 330, 120, { tone: 'ink', width: 2 })
	};
}

// ── Step 3: tilt the root ────────────────────────────────────────────────────
function tilt(deg: number) {
	const th = rad(deg);
	const d: Pt = [Math.sin(th), Math.cos(th)]; // root direction, 0° = straight down
	const B: Pt = [280, 210];
	const L = 160;
	const W = 34;
	const T: Pt = [B[0] + d[0] * L, B[1] + d[1] * L];
	const n: Pt = [Math.cos(th), -Math.sin(th)];
	const at = (p: Pt, k: number, s: number): Pt => [
		p[0] + d[0] * k + n[0] * s,
		p[1] + d[1] * k + n[1] * s
	];
	const shoulder = (s: number) => at(T, -26, s);
	const body = [
		at(B, 0, -W),
		shoulder(-W),
		at(T, -8, -W * 0.6),
		T,
		at(T, -8, W * 0.6),
		shoulder(W),
		at(B, 0, W)
	];
	const C = at(T, -34, 0);
	const e: Entities = {
		root: polygon(flat(body), { tone: 'muted', fill: 0.1, width: 2 }),
		cellBox: polygon(ell(C[0], C[1], 24, 24, 16), { tone: 'given', fill: 0.15, width: 2 }),
		down: segment(80, 120, 80, 220, { tone: 'ink', width: 3, arrow: 'end' }),
		downL: text(80, 100, 'gravity', { size: 15 })
	};
	// Starch grains settle to the lowest part of the round cap cell, whatever the tilt.
	(
		[
			[-11, 13],
			[0, 16],
			[11, 13]
		] as Pt[]
	).forEach(([dx, dy], i) => {
		e[`g${i}`] = circle(Math.round(C[0] + dx), Math.round(C[1] + dy), 5, {
			tone: 'given',
			filled: true
		});
	});
	// Auxin on the lower flank (or both flanks when the root points straight down).
	const lowerSign = Math.abs(n[1]) < 0.05 ? 0 : n[1] > 0 ? 1 : -1;
	[30, 60, 90, 120].forEach((k, i) => {
		const sides = lowerSign === 0 ? [1, -1] : [lowerSign, lowerSign];
		sides.forEach((sg, j) => {
			const p = at(B, k, sg * (W - 9));
			e[`ax${i}_${j}`] = circle(Math.round(p[0]), Math.round(p[1]), 5, {
				tone: 'unknown',
				filled: true,
				alpha: lowerSign !== 0 && j === 1 ? 0 : 1
			});
		});
	});
	const result = deg === 0 ? 'grows straight down' : 'curves downwards';
	e.info = panel(
		480,
		110,
		295,
		[
			`tilt: ${deg}° from straight down`,
			'starch grains: on the lower side',
			lowerSign === 0 ? 'auxin: even on both sides' : 'auxin: more on the lower side',
			`root: ${result}`
		],
		{
			title: 'The root tip',
			size: 16,
			lineH: 34,
			highlight: 3
		}
	);
	e.key1 = circle(500, 330, 5, { tone: 'given', filled: true });
	e.key1L = text(512, 330, 'starch grains (statoliths)', {
		size: 14,
		anchor: 'start',
		bold: false
	});
	e.key2 = circle(500, 358, 5, { tone: 'unknown', filled: true });
	e.key2L = text(512, 358, 'auxin, shown as dots', { size: 14, anchor: 'start', bold: false });
	e.cellL = text(628, 395, 'ring: one root cap cell, enlarged', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return {
		scene: { entities: e },
		metrics: { grains: 'lower side', auxin: lowerSign === 0 ? 'even' : 'lower side' }
	};
}

// ── Step 4: a seedling on its side ───────────────────────────────────────────
function sideways(): Entities {
	const rootPts = arcPath([450, 215], 0, 80, 230);
	const shootPts = arcPath([370, 215], 180, 270, 220);
	const e: Entities = {
		bean: polygon(ell(410, 215, 42, 30), { tone: 'given', fill: 0.5, width: 2 }),
		root: polygon(flat(rootPts), { tone: 'muted', width: 9, open: true }),
		shoot: polygon(flat(shootPts), { tone: 'result', width: 9, open: true })
	};
	// Auxin dots just below each curve.
	[3, 5, 7].forEach((i, k) => {
		const [x, y] = rootPts[i]!;
		e[`ra${k}`] = circle(Math.round(x - 4), Math.round(y + 12), 5, {
			tone: 'unknown',
			filled: true
		});
		const [sx, sy] = shootPts[i]!;
		e[`sa${k}`] = circle(Math.round(sx), Math.round(sy + 13), 5, { tone: 'unknown', filled: true });
	});
	e.rL = text(640, 140, 'root: auxin slows', { size: 16 });
	e.rL2 = text(640, 162, 'the lower side, so it', { size: 15, bold: false });
	e.rL3 = text(640, 184, 'curves down', { size: 15, bold: false });
	e.sL = text(160, 300, 'shoot: auxin speeds', { size: 16, tone: 'result' });
	e.sL2 = text(160, 322, 'the lower side, so it', { size: 15, tone: 'result', bold: false });
	e.sL3 = text(160, 344, 'curves up', { size: 15, tone: 'result', bold: false });
	e.lie = text(400, 60, 'a seedling laid on its side, in the dark', { size: 16 });
	e.key = text(400, 410, 'violet dots: auxin collecting on the lower side', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return e;
}

// ── Step 5: cut off the cap ──────────────────────────────────────────────────
function decap(): Entities {
	const bent = arcPath([90, 150], 0, 85, 260);
	return {
		t1: text(220, 70, 'cap left on', { size: 17 }),
		r1: polygon(flat(bent), { tone: 'muted', width: 12, open: true }),
		cap1: circle(Math.round(bent[bent.length - 1]![0]), Math.round(bent[bent.length - 1]![1]), 9, {
			tone: 'given',
			filled: true
		}),
		r1L: text(220, 400, 'curves down within hours', { size: 15 }),
		t2: text(590, 70, 'cap cut off', { size: 17, tone: 'error' }),
		r2: segment(440, 150, 720, 150, { tone: 'muted', width: 12 }),
		cut: segment(726, 135, 726, 165, { tone: 'error', width: 3, dashed: true }),
		r2L: text(590, 200, 'keeps growing, but straight', { size: 15, tone: 'error' }),
		r2L2: text(590, 225, 'bends again once a new cap grows', { size: 15, bold: false }),
		who: text(590, 385, 'maize roots: Juniper and colleagues, 1966', {
			size: 14,
			tone: 'muted',
			bold: false
		}),
		g: segment(420, 270, 420, 340, { tone: 'ink', width: 3, arrow: 'end' }),
		gL: text(432, 305, 'gravity', { size: 15, anchor: 'start' })
	};
}

// ── Step 6: back to the upside-down seed ─────────────────────────────────────
function frames(): Entities {
	const e: Entities = {
		soil: rect(30, 110, 740, 260, { tone: 'accent', fill: 0.12, width: 0 }),
		surf: segment(30, 110, 770, 110, { tone: 'accent', width: 3 })
	};
	const xs = [140, 400, 660];
	const labels = ['radicle out, pointing up', 'root turns round', 'root down, shoot up'];
	xs.forEach((x, i) => {
		e[`b${i}`] = polygon(ell(x, 250, 36, 25), { tone: 'given', fill: 0.5, width: 2 });
		const root =
			i === 0
				? arcPath([x + 8, 228], -90, -90, 45, 3)
				: i === 1
					? arcPath([x + 8, 228], -90, 70, 110)
					: turnedRoot([x + 8, 228], 90);
		e[`r${i}`] = polygon(flat(root), { tone: 'muted', width: 5, open: true });
		if (i === 2)
			e.sh = polygon(flat(arcPath([x - 12, 232], 180, 270, 150)), {
				tone: 'result',
				width: 5,
				open: true
			});
		e[`l${i}`] = text(x, 400, labels[i]!, { size: 15 });
	});
	e.t = text(400, 75, 'the upside-down seed, over a few days (a sketch)', {
		size: 15,
		tone: 'muted'
	});
	return e;
}

const RULES = [
	'Starch grains settle in root cap cells',
	'Auxin collects on the lower side',
	'Root: auxin slows growth, so it bends down',
	'Shoot: auxin speeds growth, so it bends up',
	'No cap: the root grows but cannot bend'
];

const study: CaseStudyInput = {
	category: 'garden',
	uses: ['auxin-and-tropisms', 'seeds-and-germination'],
	lesson: {
		id: 'seed-knows-up',
		title: 'How a seed knows which way is up',
		summary:
			'Plant a bean upside down and its root still turns to grow down, its shoot up, in the dark of the soil. Find the tiny weights in the root tip that sense gravity, and the hormone that does the steering.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'grains', label: 'Starch grains' },
			{ key: 'auxin', label: 'Auxin' }
		],
		steps: [
			{
				short: 'Upside down',
				chapter: 'problem',
				title: 'A seed planted upside down',
				body: [
					'Push a bean into the soil the wrong way round, with its first root pointing up. A few days later, dig it up. The root has turned round and grows down; the shoot has turned and grows up.',
					'It is dark down there, so light cannot be the guide. <b>How does a seed tell which way is down?</b>'
				],
				changes: ['+ a bean sown upside down', '+ the same bean a few days later'],
				metrics: { grains: '?', auxin: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'The root tip',
				chapter: 'derive',
				title: 'Look at the tip of the root',
				body: [
					'The first part out of a germinating seed is the <b>radicle</b>, the young root. Its tip is covered by a <b>root cap</b>, a cluster of cells that protects it as it pushes through soil.',
					'Just behind the cap is where the root grows longer: there its cells stretch. Whatever steers the root must act on this growing zone.'
				],
				changes: ['− the seeds', '+ a root tip, magnified', '+ the root cap and the growing zone'],
				metrics: { grains: '?', auxin: '?' },
				scene: { entities: rootTip() }
			},
			{
				short: 'Tilt the root',
				chapter: 'explore',
				title: 'Grains that always fall down',
				body: [
					'Cells in the root cap hold heavy grains packed with starch. Drag the slider to tilt the root, and watch the grains in one cap cell settle to whichever side faces down, like sand in a jar. They are called <b>statoliths</b> (Greek <i>lithos</i>, a stone).',
					'Where the grains settle, the cap sends <b>auxin</b> towards the lower side of the root.'
				],
				changes: [
					'− the magnified tip',
					'+ a root you can tilt',
					'+ one cap cell with its grains',
					'+ auxin on the lower side'
				],
				metrics: tilt(90).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'deg',
							label: 'Tilt from straight down (°)',
							min: 0,
							max: 150,
							step: 30,
							value: 90
						}
					]
				},
				scene: tilt(90).scene,
				live: (v) => tilt(Number(v.deg))
			},
			{
				short: 'Steering by growth',
				chapter: 'derive',
				title: 'One hormone, two opposite turns',
				body: [
					'Root cells are very sensitive to auxin: the extra auxin on the lower side <b>slows</b> their growth. The upper side grows faster, so the root curves down.',
					'In the shoot the same extra auxin on the lower side <b>speeds</b> growth, so the lower side grows longer and the shoot curves up. Growth steered by gravity is <b>gravitropism</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'The root does not swivel like a joint, and it does not “want” to go down. It bends because one side grows faster than the other, and it can only do that where it is still growing.'
				},
				changes: [
					'− the tilting root',
					'+ a seedling on its side',
					'+ auxin on the lower side of root and shoot'
				],
				metrics: { grains: 'lower side', auxin: 'lower side' },
				scene: { entities: sideways() }
			},
			{
				short: 'Cut off the cap',
				chapter: 'prove',
				title: 'How do we know the cap senses gravity?',
				body: [
					'In 1966 a team led by Barrie Juniper cut the caps off maize roots and laid them on their sides. The roots went on growing, but straight out sideways. Only when a new cap had grown did they bend down again.',
					'Later, mutant plants that make no starch grains still bent, but more weakly. So the grains are a big part of the sensor, but not all of it.'
				],
				changes: ['− the seedling', '+ a root with its cap and one without'],
				metrics: { grains: 'in the cap', auxin: 'lower side' },
				scene: { entities: decap() }
			},
			{
				short: 'Back to the bean',
				chapter: 'insight',
				title: 'The answer: weights in the cap, auxin on the low side',
				body: [
					'The upside-down bean’s radicle comes out pointing up. Its cap grains settle towards the soil, auxin collects on the lower side, and within hours the root starts to curve round until it points down.',
					'The shoot does the opposite, curving up. Once the root points straight down, auxin evens out and it grows straight.'
				],
				callout: {
					kind: 'insight',
					text: 'No light is needed. In dark soil, or in a dark cupboard, roots still grow down and shoots up: gravity alone steers them.'
				},
				changes: ['− the two roots', '+ the bean over a few days'],
				metrics: { grains: 'lower side', auxin: 'evens out' },
				scene: { entities: frames() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The <b>radicle</b> comes out first; its <b>root cap</b> senses gravity.</li><li>Starch grains (<b>statoliths</b>) in cap cells settle to the lower side.</li><li><b>Auxin</b> collects on the lower side: it slows root cells (root curves down) and speeds shoot cells (shoot curves up). This is <b>gravitropism</b>.</li><li>Roots with the cap cut off keep growing but cannot bend.</li><li>Botany used: auxin and tropisms; seeds and germination.</li></ul>'
				],
				changes: ['− the frames', '+ a seedling', '+ the rules'],
				metrics: { grains: 'lower side', auxin: 'lower side' },
				scene: {
					entities: {
						sd: seed(190, 210, 'dicot', { stage: 3, s: 0.85 }),
						rules: panel(370, 90, 405, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A pot with a bean seedling is laid on its side in a dark cupboard. What happens over the next day?',
				choices: [
					{ text: 'Nothing: without light the seedling cannot tell up from down' },
					{ text: 'The shoot curves up and the root curves down', correct: true },
					{ text: 'The root and shoot both curve down' },
					{ text: 'The whole seedling swivels back upright at its base' }
				],
				explain:
					'Gravitropism needs no light: statoliths settle, auxin gathers on the lower side, and uneven growth bends root and shoot.'
			},
			{
				kind: 'choice',
				question:
					'Extra auxin collects on the lower side of a horizontal root. Why does the root bend down?',
				choices: [
					{ text: 'Auxin makes the lower side heavier' },
					{
						text: 'Auxin slows root cells, so the upper side outgrows the lower side',
						correct: true
					},
					{ text: 'Auxin speeds root cells, so the lower side grows longer' }
				],
				explain:
					'Root cells are very sensitive to auxin, and the amount that speeds shoot cells slows them.'
			},
			{
				kind: 'choice',
				question:
					'A scientist removes the root caps of some seedlings and lays them all sideways. What result points to the cap as the gravity sensor?',
				choices: [
					{ text: 'Roots without caps stop growing completely' },
					{
						text: 'Roots without caps grow on but do not bend, until a new cap forms',
						correct: true
					},
					{ text: 'Roots without caps bend upwards' }
				],
				explain:
					'The roots can still grow, so it is the sensing, not the growth, that the cap provides.'
			}
		]
	}
};

export default study;
