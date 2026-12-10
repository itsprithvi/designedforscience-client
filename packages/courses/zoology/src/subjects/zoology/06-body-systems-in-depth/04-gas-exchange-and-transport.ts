import type { Entity } from '@dfs/engine';
import { alveolus } from '@dfs/kit-bio-2d';
import { chart, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `gas-exchange-and-transport`.
 * NCERT Table 17.2 (mmHg): air pO₂ 159, pCO₂ 0.3; alveoli 104, 40;
 * deoxygenated blood 40, 45; oxygenated blood 95, 40; tissues 40, 45.
 * CO₂ is 20–25 times more soluble than O₂. About 97 % of O₂ is carried by
 * haemoglobin, 3 % dissolved; each haemoglobin carries up to four O₂.
 * CO₂: about 70 % as bicarbonate (carbonic anhydrase in red cells), 20–25 %
 * as carbamino-haemoglobin, about 7 % dissolved. Oxygen dissociation curve
 * sigmoid; high pCO₂, high H⁺ (low pH) and higher temperature favour
 * unloading (curve moves right: the Bohr effect, for CO₂ and H⁺). Every
 * 100 mL of oxygenated blood delivers about 5 mL of O₂ at rest.
 * Curve drawn with the Hill equation, n = 2.7, P50 = 26.8 mmHg (about 97 %
 * at 100 mmHg, 75 % at 40); the right-shifted curve uses P50 = 35 (an
 * illustration of the shift, not a measured curve).
 * Carbon monoxide binds haemoglobin roughly 200–250 times more tightly than
 * O₂ and also makes the remaining haemoglobin hold its O₂ more tightly.
 * Standard pulse oximeters read carboxyhaemoglobin as if it were
 * oxyhaemoglobin. Breathing: rhythm centre in the medulla, pneumotaxic
 * centre in the pons; the chemosensitive area beside the rhythm centre
 * responds to CO₂ and H⁺; receptors in the aortic arch and carotid artery
 * respond to CO₂ and H⁺ and, when it falls a lot, low O₂ (NCERT: the role of
 * O₂ in setting the rhythm is quite insignificant). Disorders (NCERT):
 * asthma, emphysema, occupational respiratory disorders.
 * Built here from generic shapes: the room, the air bar, the tissue
 * capillary, haemoglobin, the dissociation curves, the control diagram.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });
const box = (x: number, y: number, w: number, h: number, tone = 'muted', fill = 0.12) =>
	rect(x, y, w, h, { tone: tone as never, fill, width: 2 });

// ── Step 1: the closed room ─────────────────────────────────────────────────
function room(): Entities {
	const e: Entities = {
		room: rect(60, 70, 420, 330, { tone: 'muted', fill: 0.05, width: 4 }),
		win: rect(380, 120, 70, 60, { tone: 'blue', fill: 0.1, width: 2 }),
		winL: T(415, 200, 'shut', 14, { tone: 'muted' }),
		stove: rect(110, 320, 110, 60, { tone: 'muted', fill: 0.3, width: 2 }),
		stoveL: T(165, 300, 'charcoal stove', 15),
		c1: circle(140, 330, 10, { tone: 'accent', filled: true }),
		c2: circle(165, 326, 10, { tone: 'accent', filled: true }),
		c3: circle(190, 330, 10, { tone: 'accent', filled: true }),
		bed: rect(280, 330, 170, 40, { tone: 'teal', fill: 0.2, width: 2 }),
		bedL: T(365, 310, 'people asleep', 15),
		q1: T(630, 150, 'no smell', 18),
		q2: T(630, 185, 'no colour', 18),
		q3: T(630, 220, 'no irritation', 18),
		q: T(630, 290, 'yet deadly. Why?', 20, { tone: 'unknown' })
	};
	[
		[130, 250],
		[200, 220],
		[260, 160],
		[320, 240],
		[180, 140],
		[300, 110],
		[240, 290]
	].forEach(([x, y], i) => {
		e[`co${i}`] = T(x!, y!, 'CO', 15, { tone: 'muted' });
	});
	return e;
}

// ── Step 2: partial pressure ────────────────────────────────────────────────
function air(): Entities {
	return {
		o2: rect(80, 140, 134, 70, { tone: 'error', fill: 0.35, width: 2 }),
		o2L: T(147, 175, 'O₂ 21 %', 16),
		n2: rect(214, 140, 499, 70, { tone: 'muted', fill: 0.15, width: 2 }),
		n2L: T(463, 175, 'nitrogen 78 %', 16),
		ot: rect(713, 140, 7, 70, { tone: 'teal', fill: 0.5, width: 1 }),
		otL: T(716, 230, 'other 1 %', 14, { tone: 'muted' }),
		tot: T(400, 110, 'air at sea level pushes with 760 mmHg in all', 17),
		p: panel(
			150,
			270,
			500,
			[
				'oxygen’s share: $0.21 \\times 760 \\approx 159$ mmHg',
				'this share is its partial pressure, pO₂'
			],
			{ size: 17, lineH: 40, highlight: 0 }
		)
	};
}

// ── Step 3: down the gradients (toggle) ─────────────────────────────────────
function exchange(where: string) {
	const lungs = where === 'lungs';
	const e: Entities = lungs
		? {
				a: alveolus(400, 250, { s: 0.85, phase: 1 }),
				air: T(400, 45, 'alveolar air: pO₂ 104, pCO₂ 40', 17),
				inn: T(150, 420, 'blood arriving: pO₂ 40, pCO₂ 45', 15, { tone: 'blue' }),
				out: T(650, 420, 'blood leaving: pO₂ 95, pCO₂ 40', 15, { tone: 'error' })
			}
		: {
				cap: rect(80, 110, 640, 60, { tone: 'error', fill: 0.18, width: 2.5 }),
				capIn: arrow(90, 95, 200, 95, 'error', 3),
				capL: T(400, 140, 'capillary: blood arriving with pO₂ 95, pCO₂ 40', 15, { tone: 'error' }),
				t1: rect(100, 250, 180, 110, { tone: 'teal', fill: 0.15, width: 2 }),
				t2: rect(310, 250, 180, 110, { tone: 'teal', fill: 0.15, width: 2 }),
				t3: rect(520, 250, 180, 110, { tone: 'teal', fill: 0.15, width: 2 }),
				tL: T(400, 395, 'body cells: pO₂ 40, pCO₂ 45 (NCERT)', 16, { tone: 'teal' }),
				o1: arrow(170, 175, 170, 245, 'error', 3),
				o2: arrow(380, 175, 380, 245, 'error', 3),
				o3: arrow(590, 175, 590, 245, 'error', 3),
				oL: T(190, 212, 'O₂', 15, { tone: 'error', anchor: 'start' }),
				c1: arrow(230, 245, 230, 175, 'muted', 3),
				c2: arrow(440, 245, 440, 175, 'muted', 3),
				c3: arrow(650, 245, 650, 175, 'muted', 3),
				cL: T(668, 212, 'CO₂', 15, { tone: 'muted', anchor: 'start' })
			};
	return {
		scene: { entities: e },
		metrics: {
			place: lungs ? 'alveolus' : 'body tissues',
			o2: lungs ? 'O₂ 104 → 40: goes in' : 'O₂ 95 → 40: goes out'
		}
	};
}

// ── Steps 4 and 8: haemoglobin ──────────────────────────────────────────────
function haemoglobin(co: number): Entities {
	const subs: [number, number, string][] = [
		[200, 200, 'teal'],
		[262, 200, 'unknown'],
		[200, 262, 'unknown'],
		[262, 262, 'teal']
	];
	const sites: [number, number][] = [
		[150, 150],
		[312, 150],
		[150, 312],
		[312, 312]
	];
	const e: Entities = { hbL: T(231, 380, 'one haemoglobin molecule: 4 chains, 4 haem groups', 15) };
	subs.forEach(([x, y, tone], i) => {
		e[`s${i}`] = circle(x, y, 32, { tone: tone as never, filled: true });
	});
	sites.forEach(([x, y], i) => {
		const isCo = i < co;
		e[`g${i}`] = circle(x, y, 20, { tone: isCo ? 'ink' : 'error', width: 3 });
		e[`gL${i}`] = T(x, y, isCo ? 'CO' : 'O₂', 15, { tone: isCo ? 'ink' : 'error' });
	});
	return e;
}
function oxygenCarried(): Entities {
	return {
		...haemoglobin(0),
		c: chart(470, 110, 250, 230, ['on haemoglobin', 'dissolved'], [[97, 3]], {
			max: 100,
			ticks: 25,
			values: true,
			catTones: ['error', 'muted']
		}),
		cY: T(466, 70, '% of the oxygen in blood', 15, { anchor: 'start' })
	};
}

// ── Steps 5 and 6: the dissociation curve ───────────────────────────────────
const sat = (p: number, p50: number) => (p <= 0 ? 0 : p ** 2.7 / (p ** 2.7 + p50 ** 2.7));
const CX = (p: number) => 80 + p * 4;
const CY = (s: number) => 370 - s * 280;
function curvePts(p50: number) {
	const pts: number[] = [];
	for (let p = 0; p <= 100; p += 2.5) pts.push(CX(p), CY(sat(p, p50)));
	return pts;
}
function axes(): Entities {
	return {
		ax: segment(80, 370, 490, 370, { width: 2, tone: 'muted' }),
		ay: segment(80, 370, 80, 80, { width: 2, tone: 'muted' }),
		axL: T(285, 418, 'pO₂ around the blood (mmHg)', 15, { bold: false }),
		ayL: T(80, 60, '% of haemoglobin carrying O₂', 15, { bold: false, anchor: 'start' }),
		x0: T(80, 390, '0', 14, { bold: false }),
		x40: T(CX(40), 390, '40', 14, { bold: false }),
		x100: T(CX(100), 390, '100', 14, { bold: false }),
		y100: T(62, CY(1), '100', 14, { bold: false, anchor: 'end' }),
		y50: T(62, CY(0.5), '50', 14, { bold: false, anchor: 'end' })
	};
}
function odc(po2: number) {
	const p = Math.max(0, Math.min(100, Math.round(po2)));
	const s = sat(p, 26.8);
	const pct = Math.round(s * 100);
	return {
		scene: {
			entities: {
				...axes(),
				curve: polygon(curvePts(26.8), { open: true, tone: 'error', width: 4 }),
				vx: segment(CX(p), 370, CX(p), CY(s), { width: 2, tone: 'accent', dashed: true }),
				hy: segment(80, CY(s), CX(p), CY(s), { width: 2, tone: 'accent', dashed: true }),
				dot: circle(CX(p), CY(s), 8, { tone: 'accent', filled: true }),
				p: panel(
					530,
					110,
					250,
					[
						`pO₂ ${p} mmHg`,
						`haemoglobin ${pct} % loaded`,
						'lungs ≈ 100 → about 97 %',
						'resting tissue 40 → about 75 %'
					],
					{ size: 15, lineH: 34, highlight: 1 }
				)
			} as Entities
		},
		metrics: {
			place: p >= 90 ? 'like the lungs' : p <= 45 ? 'like the tissues' : 'in between',
			o2: `${pct} % loaded`
		}
	};
}
function shift(state: string) {
	const busy = state === 'busy';
	return {
		scene: {
			entities: {
				...axes(),
				curve: polygon(curvePts(26.8), {
					open: true,
					tone: busy ? 'muted' : 'error',
					width: busy ? 2 : 4,
					dashed: busy
				}),
				right: polygon(curvePts(35), {
					open: true,
					tone: busy ? 'accent' : 'muted',
					width: busy ? 4 : 2,
					dashed: !busy
				}),
				mk: segment(CX(40), 370, CX(40), 85, { width: 1.5, tone: 'muted', dashed: true }),
				cL: T(CX(14), CY(0.6), 'at rest', 15, { tone: busy ? 'muted' : 'error' }),
				rL: T(CX(62), CY(0.55), 'working muscle', 15, { tone: busy ? 'accent' : 'muted' }),
				rN: T(655, 340, 'right curve: illustrative', 14, { bold: false, tone: 'muted' }),
				p: panel(
					530,
					110,
					250,
					busy
						? ['more CO₂, more acid,', 'warmer', 'at pO₂ 40: about 59 %', 'so more O₂ let go']
						: ['normal conditions', '', 'at pO₂ 40: about 75 %', 'about a quarter let go'],
					{ size: 15, lineH: 34, title: busy ? 'CURVE MOVED RIGHT' : 'AT REST', highlight: 2 }
				)
			} as Entities
		},
		metrics: {
			place: busy ? 'working muscle' : 'resting tissue',
			o2: busy ? 'about 59 % at pO₂ 40 (illustrative)' : 'about 75 % at pO₂ 40'
		}
	};
}

// ── Step 7: carrying CO₂ ────────────────────────────────────────────────────
function co2(): Entities {
	return {
		c: chart(80, 90, 330, 260, ['bicarbonate', 'on haemoglobin', 'dissolved'], [[70, 23, 7]], {
			max: 100,
			ticks: 25,
			catTones: ['blue', 'unknown', 'muted'],
			marks: ['about 70 %', '20–25 %', 'about 7 %'],
			yLabel: 'how CO₂ travels in blood'
		}),
		p: panel(
			450,
			110,
			330,
			[
				'in red cells:',
				'$\\ce{CO2 + H2O <=> H2CO3}$',
				'$\\ce{H2CO3 <=> HCO3- + H+}$',
				'sped up by carbonic anhydrase'
			],
			{ size: 16, lineH: 40, highlight: 2 }
		),
		n: T(615, 360, 'in the lungs it runs backwards', 15, { bold: false }),
		n2: T(615, 384, 'and CO₂ is breathed out', 15, { bold: false })
	};
}

// ── Step 8: carbon monoxide ─────────────────────────────────────────────────
function monoxide(): Entities {
	return {
		...haemoglobin(3),
		p: panel(
			440,
			90,
			340,
			[
				'CO grabs haem about 200–250',
				'times more tightly than O₂',
				'and hardly lets go',
				'blood looks normal, carries little O₂',
				'no smell: only a CO alarm warns'
			],
			{ size: 15, lineH: 34, title: 'CARBON MONOXIDE', highlight: 0 }
		)
	};
}

// ── Step 9: who sets the rhythm ─────────────────────────────────────────────
function control(): Entities {
	return {
		med: box(270, 60, 260, 70, 'unknown', 0.15),
		medL: T(400, 84, 'rhythm centre (medulla)', 16),
		medN: T(400, 108, 'sets the beat of breathing', 15, { bold: false }),
		pons: box(560, 60, 210, 70, 'unknown', 0.08),
		ponsL: T(665, 84, 'pneumotaxic centre', 15),
		ponsN: T(665, 108, '(pons): shortens breaths in', 15, { bold: false }),
		pa: arrow(558, 95, 534, 95, 'unknown'),
		chem: box(30, 190, 260, 80, 'blue', 0.12),
		chemL: T(160, 214, 'chemosensitive area', 16),
		chemN: T(160, 240, 'senses CO₂ and H⁺', 15, { bold: false }),
		ca: arrow(200, 188, 290, 134, 'blue'),
		bod: box(30, 320, 260, 80, 'error', 0.1),
		bodL: T(160, 344, 'carotid and aortic bodies', 16),
		bodN: T(160, 370, 'CO₂, H⁺, and low O₂', 15, { bold: false }),
		ba: arrow(240, 318, 330, 134, 'error'),
		mus: box(480, 250, 280, 70, 'accent', 0.15),
		musL: T(620, 274, 'diaphragm, rib muscles', 16),
		musN: T(620, 298, 'breathe faster, deeper', 15, { bold: false }),
		ma: arrow(450, 134, 560, 246, 'accent')
	};
}

// ── Step 10: disorders ──────────────────────────────────────────────────────
function disorders(): Entities {
	return {
		t: table(
			40,
			90,
			[
				['condition', 'what happens'],
				['asthma', 'airways (bronchi, bronchioles) inflamed and narrowed: wheezing'],
				['emphysema', 'alveolar walls broken down; less surface; mostly from smoking'],
				['occupational', 'dust (silica, asbestos) scars the lungs; masks protect workers']
			],
			{ colW: [160, 560], rowH: 64, size: 15 }
		)
	};
}

const lesson: LessonInput = {
	id: 'gas-exchange-and-transport',
	title: 'How oxygen gets from air to cell (and why CO kills)',
	summary:
		'Gases move down partial-pressure gradients from air to blood to cells. Haemoglobin’s S-shaped curve loads oxygen in the lungs and unloads it where it is needed; carbon dioxide rides mostly as bicarbonate. Carbon monoxide jams the system.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['respiratory-system', 'blood'],
	metrics: [
		{ key: 'place', label: 'Where' },
		{ key: 'o2', label: 'Oxygen' }
	],
	goals: [
		{ text: 'Use partial pressures to explain which way O₂ and CO₂ move', step: 3 },
		{ text: 'Explain how most oxygen is carried in blood', step: 4 },
		{ text: 'Read the oxygen dissociation curve and explain what shifts it', step: 6 },
		{ text: 'Describe the three ways CO₂ is carried', step: 7 },
		{ text: 'Explain why carbon monoxide is dangerous', step: 8 },
		{ text: 'Name the centres that control breathing and what they sense', step: 9 }
	],
	steps: [
		{
			short: 'A silent gas',
			chapter: 'problem',
			title: 'A stove in a closed room',
			body: [
				'Every winter, news reports describe people found unconscious, or dead, in a closed room where a charcoal stove or heater was left burning. Nobody smelled anything. Nobody coughed.',
				'The gas is <b>carbon monoxide</b>, CO, made when fuel burns without enough oxygen. How can a gas with no smell, no colour and no sting kill a healthy person?'
			],
			changes: ['+ a closed room, a stove, CO in the air'],
			metrics: { place: '?', o2: '?' },
			scene: { entities: room() }
		},
		{
			short: 'Partial pressure',
			chapter: 'explore',
			title: 'Each gas pushes with its own share',
			body: [
				'Air at sea level presses with about 760 mmHg. Oxygen is about 21 % of the molecules, so it supplies about 21 % of that push: about <b>159 mmHg</b>. That share is oxygen’s <b>partial pressure</b>, written pO₂.',
				'A gas moves from where its partial pressure is higher to where it is lower, whatever the other gases are doing. That one rule runs all of gas exchange.'
			],
			changes: ['− the room', '+ air split into its gases', '+ the partial pressure of oxygen'],
			metrics: { place: 'air', o2: 'pO₂ about 159 mmHg' },
			scene: { entities: air() }
		},
		{
			short: 'Down the gradient',
			chapter: 'explore',
			title: 'In the lungs and in the tissues, the gases swap',
			body: [
				'Switch between lungs and tissues. In the alveoli, pO₂ is 104 mmHg and the arriving blood has 40, so oxygen moves into the blood. CO₂ is 45 in the blood and 40 in the air, so it moves out.',
				'In the tissues it reverses: the blood arrives with pO₂ 95 and the cells sit at about 40, so oxygen leaves the blood; CO₂ at 45 in the cells moves into it. CO₂ dissolves 20–25 times more readily than O₂, so its small gradient is enough.'
			],
			changes: [
				'− air bar',
				'+ an alveolus with its partial pressures',
				'+ switch: lungs or tissues'
			],
			metrics: exchange('lungs').metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'Where',
				value: 'lungs',
				options: [
					{ value: 'lungs', label: 'Lungs' },
					{ value: 'tissues', label: 'Tissues' }
				]
			},
			scene: exchange('lungs').scene,
			live: (v) => exchange(String(v.where))
		},
		{
			short: 'Haemoglobin',
			chapter: 'explore',
			title: 'Almost all oxygen rides on haemoglobin',
			body: [
				'Oxygen dissolves poorly in water, so plasma alone could carry very little. About <b>97 %</b> of the oxygen in blood is bound to <b>haemoglobin</b> in the red cells; only about 3 % is dissolved.',
				'Each haemoglobin molecule has four protein chains, each holding an iron-containing <b>haem</b> group, so it carries up to <b>four O₂</b>. Loaded, it is called <b>oxyhaemoglobin</b>.'
			],
			changes: [
				'− alveolus',
				'+ one haemoglobin with four O₂',
				'+ bars: 97 % on haemoglobin, 3 % dissolved'
			],
			metrics: { place: 'red cell', o2: '97 % on haemoglobin' },
			scene: { entities: oxygenCarried() }
		},
		{
			short: 'The S-curve',
			chapter: 'explore',
			title: 'Load where it is rich, unload where it is poor',
			body: [
				'Drag the slider. This is the <b>oxygen dissociation curve</b>: how loaded haemoglobin is at each pO₂. In the lungs, at about 100 mmHg, it is about 97 % loaded. In resting tissue, at 40, it is still about 75 % loaded.',
				'The curve is S-shaped, flat at the top and steep in the middle. So it loads fully even if lung pO₂ dips a little, and a small fall in pO₂ in a working tissue releases a lot of oxygen.'
			],
			changes: ['− haemoglobin', '+ the oxygen dissociation curve', '+ slider: pO₂'],
			metrics: odc(100).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'po2', label: 'pO₂ (mmHg)', min: 0, max: 100, step: 1, value: 100 }]
			},
			scene: odc(100).scene,
			live: (v) => {
				const n = Number(v.po2);
				return odc(Number.isFinite(n) ? n : 100);
			}
		},
		{
			short: 'Shifting the curve',
			chapter: 'insight',
			title: 'Working muscle makes haemoglobin let go',
			body: [
				'Switch to working muscle. It makes more CO₂ and acid and runs warmer. All three make haemoglobin hold oxygen less tightly, so the curve moves to the <b>right</b>. At the same pO₂ of 40, it now lets go of more oxygen. (The moved curve here is an illustration; how far it moves depends on how hard the muscle works.)',
				'The effect of CO₂ and acid is called the <b>Bohr effect</b>. In the lungs, where CO₂ is low and the blood less acidic, the curve moves back and loading is easier.'
			],
			changes: [
				'~ the curve at rest dimmed',
				'+ the right-shifted curve for working muscle',
				'+ switch: rest or working'
			],
			metrics: shift('rest').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Tissue',
				value: 'rest',
				options: [
					{ value: 'rest', label: 'At rest' },
					{ value: 'busy', label: 'Working muscle' }
				]
			},
			scene: shift('rest').scene,
			live: (v) => shift(String(v.state))
		},
		{
			short: 'Carrying CO₂',
			chapter: 'explore',
			title: 'Carbon dioxide travels mostly as bicarbonate',
			body: [
				'About <b>70 %</b> of CO₂ travels as <b>bicarbonate</b> ions. Inside red cells, the enzyme <b>carbonic anhydrase</b> joins CO₂ and water into carbonic acid, which splits into bicarbonate and a hydrogen ion.',
				'About 20–25 % rides on haemoglobin (<b>carbamino-haemoglobin</b>) and about 7 % is dissolved in plasma. In the lungs, where pCO₂ is low, the reactions run backwards and CO₂ is released.'
			],
			changes: ['− curve', '+ bars: three ways CO₂ travels', '+ the carbonic anhydrase reactions'],
			metrics: { place: 'red cells and plasma', o2: '?' },
			scene: { entities: co2() }
		},
		{
			short: 'Why CO kills',
			chapter: 'insight',
			title: 'Carbon monoxide steals the seats',
			body: [
				'CO binds to the same haem groups as oxygen, but roughly <b>200–250 times more tightly</b>, and lets go very slowly. Even a little CO in the air steadily fills the seats, so the blood carries far less oxygen while its pO₂ still looks normal.',
				'It also makes the remaining haemoglobin cling to its oxygen, so the tissues get even less. The brain and heart suffer first: headache, dizziness, confusion, then unconsciousness and death. Nothing warns the nose.'
			],
			callout: {
				kind: 'warn',
				text: 'Never burn charcoal, coal or a fuel heater in a closed room or car. A carbon monoxide alarm is the only reliable warning. A finger pulse oximeter can read normal in CO poisoning, because it mistakes CO-haemoglobin for oxyhaemoglobin.'
			},
			changes: [
				'− bars',
				'+ the same haemoglobin, three sites taken by CO',
				'+ card: why CO is deadly'
			],
			metrics: { place: 'red cell', o2: 'most haem blocked by CO' },
			scene: { entities: monoxide() }
		},
		{
			short: 'Who sets the pace',
			chapter: 'explore',
			title: 'Your breathing is driven by carbon dioxide',
			body: [
				'A <b>rhythm centre</b> in the medulla of the brain stem sets the beat of breathing; the <b>pneumotaxic centre</b> in the pons can shorten each breath in, changing the rate. Beside the rhythm centre, a <b>chemosensitive area</b> responds to rising CO₂ and H⁺.',
				'Receptors in the aorta and carotid arteries sense CO₂ and H⁺ too, and respond to low O₂ when it falls a lot, as at high altitude. In everyday life, CO₂ is what drives you to breathe.'
			],
			callout: {
				kind: 'insight',
				text: 'When you hold your breath, the urge that becomes unbearable comes from CO₂ building up, not from oxygen running out. It is also one reason CO poisoning gives little feeling of suffocation: CO₂ stays normal.'
			},
			changes: ['− haemoglobin', '+ the breathing centres and the sensors that feed them'],
			metrics: { place: 'brain stem', o2: '?' },
			scene: { entities: control() }
		},
		{
			short: 'When lungs suffer',
			chapter: 'explore',
			title: 'Asthma, emphysema and dusty jobs',
			body: [
				'In <b>asthma</b>, the airways become inflamed and their muscles tighten, so air struggles through: wheezing and breathlessness. In <b>emphysema</b>, the walls between alveoli break down, so there is less surface for exchange. Smoking is its main cause.',
				'Workers who breathe fine dust for years, in stone-crushing, mining or asbestos work, can develop <b>occupational lung disease</b>: the dust scars the lung. Protective masks and dust control prevent it.'
			],
			changes: ['− control diagram', '+ table: three lung problems'],
			metrics: { place: 'airways and alveoli', o2: '?' },
			scene: { entities: disorders() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Gases move down <b>partial-pressure</b> gradients: alveolar pO₂ 104 and pCO₂ 40; oxygen-poor blood 40 and 45 (mmHg).</li><li>About 97 % of O₂ rides on <b>haemoglobin</b> (up to 4 O₂ each); 3 % is dissolved.</li><li>The <b>dissociation curve</b> is S-shaped; CO₂, acid and heat move it right (<b>Bohr effect</b>).</li><li>CO₂: about 70 % bicarbonate (carbonic anhydrase), 20–25 % carbamino-haemoglobin, about 7 % dissolved.</li><li>CO binds haem about 200–250 times more tightly than O₂.</li><li>The medulla and pons set breathing; CO₂ and H⁺ are the main drive.</li></ul>',
				'Exam words: partial pressure, oxyhaemoglobin, oxygen dissociation curve, Bohr effect, carbonic anhydrase, carbamino-haemoglobin, respiratory rhythm centre, pneumotaxic centre, chemosensitive area, asthma, emphysema.'
			],
			callout: {
				kind: 'next',
				text: 'Next: what blood is made of in detail, and what builds a clot when you cut yourself.'
			},
			changes: ['− table', '+ the labelled alveolus as a revision card'],
			metrics: { place: 'air → blood → cell', o2: '97 % on haemoglobin' },
			scene: { entities: { a: alveolus(400, 240, { labels: true, phase: 1 }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A person with carbon monoxide poisoning has a normal amount of oxygen dissolved in their plasma. Why are their cells still starved of oxygen?',
			choices: [
				{ text: 'CO makes the lungs stop moving' },
				{ text: 'CO blocks the alveoli so no air gets in' },
				{
					text: 'CO occupies haemoglobin’s binding sites, so far less oxygen is carried',
					correct: true
				},
				{ text: 'CO turns oxygen into carbon dioxide' }
			],
			explain:
				'Most oxygen travels on haemoglobin; CO binds the same sites far more tightly, so the blood’s carrying capacity collapses.'
		},
		{
			kind: 'choice',
			question: 'Most of the carbon dioxide in your blood is carried as…',
			choices: [
				{ text: 'bicarbonate ions', correct: true },
				{ text: 'gas bubbles' },
				{ text: 'carbamino-haemoglobin' },
				{ text: 'carbon monoxide' }
			],
			explain:
				'About 70 % travels as bicarbonate, formed in red cells with the help of carbonic anhydrase.'
		},
		{
			kind: 'choice',
			question:
				'During a run, your leg muscles become warmer and more acidic. What does this do to haemoglobin there?',
			choices: [
				{ text: 'It holds oxygen more tightly' },
				{ text: 'It releases more oxygen to the muscle', correct: true },
				{ text: 'It stops carrying oxygen at all' },
				{ text: 'Nothing; only pO₂ matters' }
			],
			explain:
				'Heat, CO₂ and acid move the dissociation curve right, so more oxygen is unloaded at the same pO₂.'
		},
		{
			kind: 'choice',
			question: 'When you hold your breath, what mainly creates the strong urge to breathe again?',
			choices: [
				{ text: 'Oxygen in the blood dropping to zero' },
				{ text: 'The lungs running out of space' },
				{ text: 'Nitrogen building up' },
				{ text: 'Carbon dioxide and acid building up in the blood', correct: true }
			],
			explain:
				'The chemosensitive area in the medulla responds mainly to rising CO₂ and H⁺, long before oxygen runs low.'
		}
	]
};

export default lesson;
