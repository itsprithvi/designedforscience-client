import type { Entity } from '@dfs/engine';
import { leafSection } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, cohesion-tension.
 * Facts (NCERT Class 11 "Transport in Plants" 11.4 (rationalised; still ISC,
 * TN, A Level 9700); Campbell ch. 36; Taiz & Zeiger): the tallest known coast
 * redwoods are over 115 m; atmospheric pressure can hold up a water column of
 * only about 10.3 m, so no suction pump at the bottom can lift water higher.
 * Capillarity in tubes as wide as xylem vessels lifts water well under the
 * height of a tree. Root pressure gives "only a modest push" (NCERT); Campbell:
 * it can force water up only a few metres, and many plants show none when
 * transpiring fast. Cohesion-tension (Dixon and Joly, 1894): evaporation from
 * the wet walls of mesophyll cells into the air spaces pulls water out of the
 * xylem, which is under tension (negative pressure); hydrogen bonds hold the
 * column together (cohesion) and to the hydrophilic cellulose walls
 * (adhesion); lignified walls keep the vessels from collapsing. Typical Ψ
 * values (Campbell figure on the water-potential gradient): soil −0.3, root
 * xylem −0.6, trunk xylem −0.8, leaf cell walls −1.0, leaf air spaces −7.0,
 * outside air (50 % RH) −100 MPa. Evidence: trunk diameter shrinks slightly
 * at midday (dendrometer); cut xylem under tension draws in air or dye
 * instead of leaking (florists recut stems under water). Cavitation makes air
 * bubbles (embolism) that block a vessel; water detours through pits into
 * neighbouring vessels; drought and freeze-thaw cause embolisms. The energy
 * for the lift is the sun's, through evaporation, not the plant's ATP.
 *
 * The redwood, pump, bars, water column, trees, dendrometer graph and vessels
 * are built from generic shapes. Graph shape is schematic.
 */

type Entities = Record<string, Entity>;

// ── Steps 1, 2: a 110 m tree and the alternatives ──────────────────────────
const G = 400;
const PX = 3.1; // scene units per metre
const hy = (m: number) => Math.round(G - m * PX);

function heightScale(): Entities {
	const out: Entities = {
		ax: segment(70, G, 70, hy(115), { tone: 'ink', width: 2 }),
		axT: text(70, 26, 'height (m)', { size: 14, tone: 'muted' }),
		ground: segment(60, G, 760, G, { tone: 'accent', width: 2.5 })
	};
	[0, 25, 50, 75, 100].forEach((m) => {
		out[`t${m}`] = segment(64, hy(m), 76, hy(m), { tone: 'ink', width: 2 });
		out[`tl${m}`] = text(58, hy(m) + 5, String(m), { size: 14, anchor: 'end' });
	});
	return out;
}

function redwood(x: number): Entities {
	const out: Entities = {
		trunk: polygon([x - 16, G, x + 16, G, x + 3, hy(112), x - 3, hy(112)], {
			tone: 'accent',
			fill: 0.4,
			width: 1.5
		})
	};
	for (let i = 0; i < 7; i++) {
		const y = hy(112 - i * 12);
		const w = 16 + i * 7;
		out[`cn${i}`] = polygon([x, y - 6, x + w, y + 34, x - w, y + 34], {
			tone: 'result',
			fill: 0.35,
			width: 1.5
		});
	}
	return out;
}

function opening(): Entities {
	return {
		...heightScale(),
		...redwood(300),
		pipe: segment(500, G, 500, hy(10.3), { tone: 'blue', width: 5 }),
		pump: rect(480, hy(13.3), 40, 3 * PX, { tone: 'muted', fill: 0.3, width: 2 }),
		ten: segment(480, hy(10.3), 760, hy(10.3), { tone: 'error', width: 1.5, dashed: true }),
		tenT: text(760, hy(10.3) - 12, 'best suction pump: about 10 m', {
			size: 15,
			tone: 'error',
			anchor: 'end'
		}),
		rwT: text(330, 44, 'coast redwood: over 110 m', { size: 16, tone: 'result', anchor: 'start' }),
		q: text(620, 180, '?', { size: 56, tone: 'unknown' }),
		qT: text(620, 240, 'How does water reach', { size: 17, tone: 'unknown' }),
		qT2: text(620, 264, 'the top, with no pump?', { size: 17, tone: 'unknown' })
	};
}

function alternatives(): Entities {
	const bar = (
		id: string,
		x: number,
		m: number,
		t1: string,
		t2: string,
		tone: 'blue' | 'muted' | 'given' | 'result'
	) => ({
		[`${id}B`]: rect(x - 30, hy(m), 60, Math.max(3, Math.round(m * PX)), {
			tone,
			fill: 0.4,
			width: 1.5
		}),
		[`${id}T`]: text(x, hy(m) - 34, t1, { size: 15, tone }),
		[`${id}T2`]: text(x, hy(m) - 14, t2, { size: 14, bold: false })
	});
	return {
		...heightScale(),
		...bar('su', 190, 10.3, 'suction', 'about 10 m', 'muted'),
		...bar('ca', 330, 1, 'capillarity', 'a metre or less', 'blue'),
		...bar('rp', 470, 5, 'root pressure', 'a few metres', 'given'),
		...bar('tr', 640, 112, 'the redwood', 'over 110 m', 'result'),
		note: text(330, 150, 'None of these comes close', { size: 18, tone: 'unknown' })
	};
}

// ── Step 3: the pull starts in the leaf ────────────────────────────────────
function leafPull(): Entities {
	return {
		l: leafSection(400, 200, {
			gases: true,
			labels: ['spongy', 'airSpace', 'xylem', 'stoma'],
			highlight: ['spongy', 'xylem', 'airSpace', 'stoma'],
			highlightTone: 'blue'
		})
	};
}

// ── Step 4: the water column ───────────────────────────────────────────────
function column(): Entities {
	const out: Entities = {
		wl: segment(250, 60, 250, 400, { tone: 'blue', width: 4 }),
		wr: segment(350, 60, 350, 400, { tone: 'blue', width: 4 }),
		pull: segment(300, 70, 300, 24, { tone: 'blue', width: 4, arrow: 'end' }),
		pullT: text(312, 36, 'pulled from the leaves', { size: 15, tone: 'blue', anchor: 'start' })
	};
	const pts: [number, number][] = [];
	for (let i = 0; i < 11; i++) pts.push([300 + (i % 2 ? 18 : -18), 85 + i * 30]);
	pts.forEach(([x, y], i) => {
		out[`w${i}`] = circle(x, y, 10, { tone: 'blue', filled: true });
		if (i > 0)
			out[`h${i}`] = segment(pts[i - 1]![0], pts[i - 1]![1], x, y, {
				tone: 'unknown',
				width: 2,
				dashed: true
			});
		const wallX = x < 300 ? 252 : 348;
		out[`a${i}`] = segment(x + (x < 300 ? -10 : 10), y, wallX, y, {
			tone: 'result',
			width: 2,
			dashed: true
		});
	});
	out.cohL = segment(330, 100, 470, 140, { tone: 'muted', width: 1.2 });
	out.cohT = text(478, 146, 'cohesion: water holds water', {
		size: 16,
		tone: 'unknown',
		anchor: 'start'
	});
	out.cohT2 = text(478, 170, '(hydrogen bonds)', {
		size: 15,
		tone: 'unknown',
		anchor: 'start',
		bold: false
	});
	out.adL = segment(343, 265, 470, 270, { tone: 'muted', width: 1.2 });
	out.adT = text(478, 276, 'adhesion: water clings to the wall', {
		size: 15,
		tone: 'result',
		anchor: 'start'
	});
	out.wT = text(300, 425, 'one xylem vessel (not to scale)', { size: 15, bold: false });
	return out;
}

// ── Steps 5, 9: Ψ from soil to air ──────────────────────────────────────────
function tree(): Entities {
	return {
		gnd: segment(120, 390, 560, 390, { tone: 'accent', width: 2.5 }),
		trk: polygon([290, 390, 330, 390, 318, 150, 302, 150], {
			tone: 'accent',
			fill: 0.35,
			width: 1.5
		}),
		can: circle(310, 120, 85, { tone: 'result', filled: true }),
		r1: segment(300, 390, 230, 430, { tone: 'muted', width: 3 }),
		r2: segment(320, 390, 400, 428, { tone: 'muted', width: 3 }),
		xy: segment(310, 420, 310, 90, { tone: 'blue', width: 3, arrow: 'end' })
	};
}

function gradient(answer: boolean): Entities {
	const out: Entities = { ...tree() };
	const st = (id: string, from: [number, number], y: number, t: string) => {
		out[`${id}D`] = circle(from[0], from[1], 6, { tone: 'blue', filled: true });
		out[`${id}L`] = segment(from[0] + 6, from[1], 520, y - 5, { tone: 'muted', width: 1.2 });
		out[`${id}T`] = text(528, y, t, { size: 16, anchor: 'start' });
	};
	st('air', [430, 40], 45, 'outside air: −100');
	st('sp', [360, 80], 95, 'leaf air spaces: −7');
	st('wa', [340, 130], 145, 'leaf cell walls: −1.0');
	st('tx', [310, 270], 260, 'trunk xylem: −0.8');
	st('rx', [310, 380], 350, 'root xylem: −0.6');
	st('so', [420, 410], 410, 'soil: −0.3');
	out.unit = text(528, 196, answer ? 'the sun’s heat drives it' : 'Ψ in MPa, typical values', {
		size: 15,
		tone: answer ? 'given' : 'muted',
		anchor: 'start'
	});
	if (answer) {
		out.sun = circle(80, 70, 30, { tone: 'given', filled: true });
		out.sunA = segment(118, 80, 210, 100, { tone: 'given', width: 3, arrow: 'end' });
	}
	return out;
}

// ── Step 6: the trunk shrinks at midday ────────────────────────────────────
function shrinking(): Entities {
	const x0 = 110;
	const x1 = 690;
	const y0 = 330;
	const out: Entities = {
		axX: segment(x0, y0, x1 + 20, y0, { tone: 'ink', width: 2, arrow: 'end' }),
		axY: segment(x0, y0, x0, 80, { tone: 'ink', width: 2, arrow: 'end' }),
		yT: text(x0 + 10, 70, 'trunk diameter', { size: 15, anchor: 'start' }),
		xT: text(x1 + 20, y0 + 50, 'time', { size: 15, anchor: 'end' })
	};
	const pts: number[] = [];
	for (let i = 0; i <= 48; i++) {
		const h = i; // hours from midnight
		const x = x0 + (h / 48) * (x1 - x0);
		const dip = Math.max(0, Math.sin(((h % 24) - 6) * (Math.PI / 14)));
		const y = 140 + 110 * (h % 24 >= 6 && h % 24 <= 20 ? dip : 0);
		pts.push(Math.round(x), Math.round(y));
	}
	out.curve = polygon(pts, { tone: 'accent', width: 3, open: true });
	[
		[0, 'midnight'],
		[12, 'noon'],
		[24, 'midnight'],
		[36, 'noon'],
		[48, 'midnight']
	].forEach(([h, t], i) => {
		const x = Math.round(x0 + ((h as number) / 48) * (x1 - x0));
		out[`tk${i}`] = segment(x, y0, x, y0 + 8, { tone: 'ink', width: 2 });
		out[`tl${i}`] = text(x, y0 + 28, t as string, { size: 14 });
	});
	out.dipT = text(400, 290, 'thinnest in the afternoon', { size: 16, tone: 'accent' });
	out.cap = text(400, 410, 'Schematic: the change is only a fraction of a millimetre', {
		size: 14,
		bold: false
	});
	return out;
}

// ── Step 7: a stem cut in dye ──────────────────────────────────────────────
function cutStem(): Entities {
	return {
		beaker: polygon([150, 260, 150, 400, 330, 400, 330, 260], {
			tone: 'ink',
			width: 2.5,
			open: true
		}),
		dye: rect(152, 300, 176, 98, { tone: 'blue', fill: 0.45, width: 0 }),
		stem: rect(226, 60, 28, 320, { tone: 'result', fill: 0.15, width: 2 }),
		col: rect(234, 110, 12, 268, { tone: 'blue', fill: 0.7, width: 0 }),
		up: segment(290, 230, 290, 120, { tone: 'blue', width: 3, arrow: 'end' }),
		upT: text(304, 130, 'dye drawn up', { size: 15, tone: 'blue', anchor: 'start' }),
		cutT: text(240, 425, 'stem cut under the dye', { size: 15 }),
		air: rect(536, 60, 28, 320, { tone: 'result', fill: 0.15, width: 2 }),
		airCol: rect(544, 60, 12, 220, { tone: 'blue', fill: 0.7, width: 0 }),
		bub1: circle(550, 300, 8, { tone: 'muted' }),
		bub2: circle(550, 330, 7, { tone: 'muted' }),
		bub3: circle(550, 356, 6, { tone: 'muted' }),
		airL: segment(560, 330, 620, 330, { tone: 'muted', width: 1.2 }),
		airT: text(628, 324, 'air sucked', { size: 15, anchor: 'start' }),
		airT2: text(628, 346, 'into the cut', { size: 15, anchor: 'start' }),
		cutT2: text(550, 425, 'stem cut in air', { size: 15 })
	};
}

// ── Step 8: embolism ───────────────────────────────────────────────────────
function embolism(): Entities {
	const out: Entities = {};
	[250, 400, 550].forEach((x, i) => {
		out[`vl${i}`] = segment(x - 40, 50, x - 40, 400, { tone: 'blue', width: 4 });
		out[`vr${i}`] = segment(x + 40, 50, x + 40, 400, { tone: 'blue', width: 4 });
		out[`vf${i}`] = rect(x - 38, 50, 76, 350, {
			tone: 'blue',
			fill: i === 1 ? 0.05 : 0.18,
			width: 0
		});
	});
	out.bub = polygon([368, 150, 432, 150, 436, 220, 432, 300, 368, 300, 364, 220], {
		tone: 'muted',
		fill: 0.25,
		width: 2
	});
	out.bubT = text(400, 230, 'air', { size: 16, tone: 'muted' });
	for (const y of [120, 330])
		for (const x of [325, 475]) {
			out[`p${x}_${y}a`] = segment(x - 18, y - 10, x + 18, y - 10, { tone: 'result', width: 2 });
			out[`p${x}_${y}b`] = segment(x - 18, y + 10, x + 18, y + 10, { tone: 'result', width: 2 });
		}
	out.d1 = segment(400, 390, 400, 340, { tone: 'blue', width: 3, arrow: 'end' });
	out.d2 = segment(410, 330, 530, 330, { tone: 'blue', width: 3, arrow: 'end' });
	out.d3 = segment(530, 320, 530, 130, { tone: 'blue', width: 3, arrow: 'end' });
	out.d4 = segment(520, 120, 420, 120, { tone: 'blue', width: 3, arrow: 'end' });
	out.d5 = segment(400, 110, 400, 60, { tone: 'blue', width: 3, arrow: 'end' });
	out.pitL = segment(475, 340, 640, 400, { tone: 'muted', width: 1.2 });
	out.pitT = text(646, 410, 'pits', { size: 16, tone: 'result', anchor: 'start' });
	out.eT = text(150, 230, 'blocked vessel', { size: 16, anchor: 'end' });
	out.eT2 = text(150, 254, '(embolism)', { size: 15, anchor: 'end', bold: false });
	out.eL = segment(155, 236, 366, 236, { tone: 'muted', width: 1.2 });
	return out;
}

const M0 = { pull: '?', hold: '?', limit: '?' };
const M1 = { pull: 'evaporation in leaves', hold: '?', limit: '?' };
const M2 = { pull: 'evaporation in leaves', hold: 'cohesion, adhesion', limit: '?' };
const M3 = { pull: 'evaporation in leaves', hold: 'cohesion, adhesion', limit: 'air bubbles' };

const lesson: LessonInput = {
	id: 'cohesion-tension',
	title: 'How a 100-metre tree lifts water with no pump',
	summary:
		'A coast redwood lifts water over 110 m, while the best suction pump manages about 10 m. See how evaporation pulls an unbroken thread of water up the xylem, and what can snap it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['from-soil-to-root', 'transpiration', 'water-and-life'],
	metrics: [
		{ key: 'pull', label: 'The pull comes from' },
		{ key: 'hold', label: 'The column holds by' },
		{ key: 'limit', label: 'What can break it' }
	],
	goals: [
		{ text: 'Explain why suction, capillarity and root pressure are not enough', step: 2 },
		{ text: 'Explain how evaporation puts the xylem under tension', step: 3 },
		{ text: 'Explain cohesion and adhesion in the water column', step: 4 },
		{ text: 'Give evidence for the cohesion-tension theory', step: 7 }
	],
	steps: [
		{
			short: 'Redwood',
			chapter: 'problem',
			title: 'Over 110 metres, and no pump',
			body: [
				'The tallest coast redwoods in California stand over 110 m, taller than a 30-storey building. Every day, water climbs from their roots to the topmost leaves.',
				'Yet the best suction pump, sitting at the top of a pipe, cannot lift water more than about <b>10 m</b>. <b>How does a tree with no heart and no pump do ten times better?</b>'
			],
			changes: ['+ a redwood on a height scale', '+ the limit of a suction pump'],
			metrics: M0,
			scene: { entities: opening() }
		},
		{
			short: 'Not enough',
			chapter: 'explore',
			title: 'Three answers that fall short',
			body: [
				'<b>Suction</b> only removes air pressure from above the water, and air pressure can hold up only about 10 m of water. <b>Capillarity</b>, water creeping up a narrow tube, lifts it only a metre or less in tubes as wide as xylem vessels.',
				'<b>Root pressure</b>, from the last lesson, pushes from below, but only a few metres, and it is weakest in the daytime, when trees move the most water.'
			],
			callout: {
				kind: 'warn',
				text: 'A common belief is that roots pump water up the trunk, or that capillarity alone does it. Neither comes close to explaining a tall tree.'
			},
			changes: ['− redwood', '+ how high each idea could lift water'],
			metrics: M0,
			scene: { entities: alternatives() }
		},
		{
			short: 'Pulled from above',
			chapter: 'explore',
			title: 'The pull starts in the leaves',
			body: [
				'Inside a leaf, the walls of the spongy cells are coated with a thin film of water. It evaporates into the air spaces and escapes through the stomata. The film is pulled into tiny curved surfaces between the cellulose fibres, and their surface tension tugs on the water behind them.',
				'That tug passes back into the xylem of the vein. The water in the xylem is not pushed up; it is <b>pulled</b>, and it is under <b>tension</b>, a negative pressure.'
			],
			changes: ['− bars', '+ a leaf cut across', '~ the spongy layer, air spaces and xylem glow'],
			metrics: M1,
			scene: { entities: leafPull() }
		},
		{
			short: 'Cohesion',
			chapter: 'explore',
			title: 'A thread of water that does not snap',
			body: [
				'Pulling on water only works because water molecules hold on to each other by <b>hydrogen bonds</b>. This stickiness is <b>cohesion</b>. A thin, unbroken column in a narrow xylem vessel behaves like a chain: pull the top link and the whole chain moves.',
				'Water also clings to the cellulose of the vessel walls: <b>adhesion</b>. It helps the column hold against gravity. The lignin in the walls stops the narrow tubes from collapsing inwards under the pull.'
			],
			changes: [
				'− leaf',
				'+ a xylem vessel with its water column',
				'+ hydrogen bonds between molecules and to the wall'
			],
			metrics: M2,
			scene: { entities: column() }
		},
		{
			short: 'Downhill',
			chapter: 'insight',
			title: 'One long slope of water potential',
			body: [
				'Put numbers on it. From the soil to the outside air, the water potential falls all the way: from about −0.3 MPa in moist soil to about −100 MPa in dry air. Water moves down this slope without stopping, a continuous stream called the <b>transpiration stream</b>.',
				'This explanation is the <b>cohesion-tension theory</b>, proposed by Henry Dixon and John Joly in 1894. It is the accepted explanation in NCERT, A Level and university texts.'
			],
			changes: ['− vessel', '+ a tree with the water potential at each stage'],
			metrics: M2,
			scene: { entities: gradient(false) }
		},
		{
			short: 'Shrinking trunk',
			chapter: 'prove',
			title: 'Evidence 1: trunks shrink at midday',
			body: [
				'If the xylem is under tension, it should be pulled slightly inwards when the pull is strongest. Fit a fine gauge, a dendrometer, round a trunk. On sunny days the trunk gets measurably <b>thinner</b> around midday and early afternoon, and swells back at night.',
				'The shrinkage is tiny, but it follows transpiration exactly, as the theory predicts.'
			],
			changes: ['− tree', '+ trunk diameter through two days'],
			metrics: M2,
			scene: { entities: shrinking() }
		},
		{
			short: 'Cut stems',
			chapter: 'prove',
			title: 'Evidence 2: cut xylem sucks, not spurts',
			body: [
				'Cut a pipe full of water under pressure and water spurts out. Cut a transpiring stem and the opposite happens: the water column snaps back and <b>air or dye is drawn in</b>. A stem cut under coloured water draws the colour up within minutes.',
				'This is why florists recut flower stems under water: a cut made in air lets bubbles into the xylem, and the flowers wilt early.'
			],
			changes: ['− graph', '+ a stem cut under dye, and one cut in air'],
			metrics: M2,
			scene: { entities: cutStem() }
		},
		{
			short: 'Air bubbles',
			chapter: 'explore',
			title: 'When the thread breaks',
			body: [
				'Under very strong tension, in drought, or when water in the xylem freezes and thaws, a bubble of air can form and fill a vessel. The column in that vessel breaks: an <b>embolism</b>.',
				'Water is not stranded. It detours sideways through <b>pits</b>, thin spots in the walls between neighbouring vessels, and carries on up. Pits let water through but tend to stop the air bubble spreading.'
			],
			changes: ['− stems', '+ three vessels, one blocked by air', '+ water detouring through pits'],
			metrics: M3,
			scene: { entities: embolism() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The sun does the lifting',
			body: [
				'Back to the redwood. It does not push water up; its leaves <b>pull</b> it. Evaporation puts the xylem under tension, and <b>cohesion</b> holds the thin columns together all the way down to the roots.',
				'The energy comes from the sun, which evaporates the water from the leaves. The tree spends none of its ATP on the lift.'
			],
			changes: ['~ the tree and its water potentials return', '+ the sun as the power source'],
			metrics: M3,
			scene: { entities: gradient(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Suction, capillarity and root pressure cannot lift water up a tall tree.</li><li><b>Transpiration</b> from the leaves pulls water out of the xylem, putting it under <b>tension</b> (negative pressure).</li><li><b>Cohesion</b> (hydrogen bonds between water molecules) holds the column together; <b>adhesion</b> to the walls helps; lignin stops vessels collapsing.</li><li>Ψ falls from soil to air, so water flows the whole way: the <b>cohesion-tension theory</b> (Dixon and Joly, 1894).</li><li>Evidence: trunks shrink at midday; cut xylem draws in air or dye.</li><li><b>Embolism</b> (air bubbles) can break a column; water detours through <b>pits</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the leaf controls all this with its stomata. How do two guard cells open and close a pore?'
			},
			changes: ['~ the tree and its gradient stay'],
			metrics: M3,
			scene: { entities: gradient(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What provides the energy that lifts water to the top of a tall tree?',
			choices: [
				{ text: 'ATP made in the root cells' },
				{ text: 'The sun, through evaporation from the leaves', correct: true },
				{ text: 'Root pressure from the soil' },
				{ text: 'The heartwood squeezing the sapwood' }
			],
			explain:
				'Sunlight evaporates water from the leaves, and that pull, passed down the cohesive column, does the lifting.'
		},
		{
			kind: 'choice',
			question:
				'A florist cuts rose stems in air and leaves them on the bench for an hour before putting them in a vase. The roses wilt quickly. Why?',
			choices: [
				{ text: 'Air was drawn into the cut xylem and blocked it', correct: true },
				{ text: 'The phloem dried out and stopped sugar flowing' },
				{ text: 'The stomata closed for good' }
			],
			explain:
				'The xylem is under tension, so a cut in air pulls in air bubbles that break the water columns.'
		},
		{
			kind: 'choice',
			question: 'When is a tree trunk slightly thinnest?',
			choices: [
				{ text: 'Just before dawn' },
				{ text: 'Around midday and early afternoon, on a sunny day', correct: true },
				{ text: 'At midnight' }
			],
			explain:
				'Tension in the xylem is greatest when transpiration is fastest, which pulls the trunk slightly inwards.'
		},
		{
			kind: 'choice',
			question: 'Which property of water lets the column in the xylem be pulled without breaking?',
			choices: [
				{ text: 'Its high boiling point' },
				{ text: 'Cohesion: hydrogen bonds between water molecules', correct: true },
				{ text: 'Its low density compared with ice' }
			],
			explain:
				'Hydrogen bonds hold neighbouring water molecules together, so the column moves as one.'
		}
	]
};

export default lesson;
