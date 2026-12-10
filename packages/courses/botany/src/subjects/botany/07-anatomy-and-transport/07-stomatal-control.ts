import type { Entity } from '@dfs/engine';
import { membrane, stoma } from '@dfs/kit-bio-2d';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, stomatal-control.
 * Facts (NCERT Class 11 "Transport in Plants" 11.4.1 (rationalised; still
 * ISC, TN, A Level 9700); Campbell ch. 36; Taiz & Zeiger): stomata open when
 * guard cells take up water and become turgid. Blue light activates proton
 * pumps (H⁺-ATPases) in the guard-cell membrane; pumping H⁺ out makes the
 * inside more negative, and K⁺ flows in through channels; Cl⁻ and malate
 * balance the charge. Solute potential and water potential of the guard cells
 * fall, water enters by osmosis. The inner (pore-side) wall is thicker and the
 * cellulose microfibrils are arranged radially, so a swelling guard cell
 * lengthens rather than widens and bows outwards, opening the pore. In the
 * dark, or under water stress, K⁺ (and anions) leave, water follows, the
 * guard cells go flaccid and the pore closes. Abscisic acid (ABA), made in
 * larger amounts when water is short, triggers this closure, within minutes,
 * even in light. Staining for potassium shows it concentrated in the guard
 * cells of open stomata and in the neighbouring cells of closed ones. CAM
 * plants (cacti, pineapple, Bryophyllum/Kalanchoe) open stomata at night and
 * close them by day.
 *
 * K⁺ dots, the radial microfibrils, the sun and moon, and the flow chart are
 * built from generic shapes on top of the kit's `stoma` and `membrane`.
 */

type Entities = Record<string, Entity>;

/** Pore half-width at the centre (same formula as the kit's stoma). */
const poreW = (open: number) => 3 + 23 * Math.max(0, Math.min(1, open));

/** K⁺ ions: in the guard cells (alpha = k) and in the epidermal cells (alpha = 1 − k). */
function kDots(id: string, cx: number, cy: number, s: number, k: number, open: number): Entities {
	const w = poreW(open);
	const mid = 0.53 * w + 14;
	const out: Entities = {};
	const guard: [number, number][] = [
		[-mid, -50],
		[-mid, 50],
		[mid, -50],
		[mid, 50]
	];
	const epi: [number, number][] = [
		[-120, -80],
		[-122, 78],
		[120, -80],
		[122, 78]
	];
	guard.forEach(([x, y], i) => {
		out[`${id}g${i}`] = circle(Math.round(cx + x * s), Math.round(cy + y * s), 5, {
			tone: 'given',
			filled: true,
			alpha: k
		});
	});
	epi.forEach(([x, y], i) => {
		out[`${id}e${i}`] = circle(Math.round(cx + x * s), Math.round(cy + y * s), 5, {
			tone: 'given',
			filled: true,
			alpha: 1 - k
		});
	});
	return out;
}

// ── Step 1: dawn and drought ───────────────────────────────────────────────
function opening(): Entities {
	return {
		a: stoma(200, 200, { s: 0.75, open: 1 }),
		b: stoma(600, 200, { s: 0.75, open: 0 }),
		aT: text(200, 330, 'just after dawn', { size: 17 }),
		aT2: text(200, 356, 'open', { size: 16, tone: 'blue' }),
		bT: text(600, 330, 'midday, dry soil', { size: 17 }),
		bT2: text(600, 356, 'shut within minutes', { size: 16, tone: 'error' }),
		q: text(400, 200, '?', { size: 52, tone: 'unknown' }),
		cap: text(400, 410, 'One stoma of a leaf, seen from below (light microscope)', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 2: guard cells need solutes ───────────────────────────────────────
function needSolute(): Entities {
	return {
		s: stoma(300, 215, { open: 0, labels: ['guardCell', 'pore'] }),
		...kDots('k', 300, 215, 1, 0, 0),
		kT: text(300, 360, '● potassium ions (K⁺) in the neighbouring cells', {
			size: 15,
			tone: 'given'
		}),
		info: panel(
			595,
			110,
			180,
			[
				'Swelling needs water in',
				'Water flows in only',
				'if the cell’s Ψ is lower',
				'So it must gain solutes'
			],
			{
				size: 14,
				lineH: 36
			}
		)
	};
}

// ── Step 3: the pump ───────────────────────────────────────────────────────
function pump(): Entities {
	const pumpX = 300 - 200 / 3;
	const chX = 300 + 200 / 3;
	return {
		m: membrane(300, 230, 'none', {
			proteins: ['pump', 'channel'],
			labels: ['pump', 'channel'],
			names: {
				outside: 'cell wall side (outside)',
				inside: 'inside the guard cell',
				pump: 'proton pump',
				channel: 'K⁺ channel'
			}
		}),
		light: segment(70, 40, 180, 120, { tone: 'blue', width: 4, arrow: 'end' }),
		lightT: text(60, 30, 'blue light', { size: 16, tone: 'blue', anchor: 'start' }),
		hA: segment(pumpX + 18, 300, pumpX + 18, 150, { tone: 'error', width: 3.5, arrow: 'end' }),
		hT: text(pumpX + 30, 150, 'H⁺ out', { size: 16, tone: 'error', anchor: 'start' }),
		kA: segment(chX + 18, 150, chX + 18, 300, { tone: 'given', width: 3.5, arrow: 'end' }),
		kT: text(chX + 30, 300, 'K⁺ in', { size: 16, tone: 'given', anchor: 'start' }),
		info: panel(
			560,
			330,
			215,
			['inside becomes negative', 'K⁺ is drawn in', 'Cl⁻ and malate balance it'],
			{ size: 14, lineH: 28 }
		)
	};
}

// ── Step 4: potassium in, water follows (slider) ───────────────────────────
function swell(k: number) {
	const open = k;
	return {
		scene: {
			entities: {
				s: stoma(270, 215, { open, water: k >= 0.5 }),
				...kDots('k', 270, 215, 1, k, open),
				info: panel(
					500,
					120,
					270,
					[
						`K⁺ in guard cells: ${k >= 0.7 ? 'high' : k >= 0.3 ? 'rising' : 'low'}`,
						`their Ψ: ${k >= 0.3 ? 'falls' : 'like neighbours'}`,
						`water: ${k > 0 ? 'flows in' : 'no net flow'}`,
						`pore: ${open >= 0.7 ? 'open' : open > 0.1 ? 'opening' : 'closed'}`
					],
					{ size: 16, lineH: 38, title: 'guard cells' }
				),
				kT: text(270, 380, '● K⁺ ions', { size: 15, tone: 'given' })
			} as Entities
		},
		metrics: { open: 'K⁺ in, water follows', close: '?' }
	};
}

// ── Step 5: why they bow apart ─────────────────────────────────────────────
/** y on the kit's outer guard-cell curve at parameter u (local units). */
const outerY = (u: number) =>
	70 * (1 - u) ** 3 + 228 * (1 - u) ** 2 * u - 228 * (1 - u) * u * u - 70 * u ** 3;

function walls(): Entities {
	const cx = 330;
	const cy = 215;
	const s = 1.2;
	const w = poreW(1);
	const out: Entities = {
		s: stoma(cx, cy, {
			s,
			open: 1,
			labels: ['innerWall'],
			names: { innerWall: 'thick wall' },
			highlight: ['innerWall'],
			highlightTone: 'result'
		})
	};
	let n = 0;
	for (const yi of [-48, -28, -9, 9, 28, 48]) {
		const t = (yi / 70 + 1) / 2;
		const xin = 4 * w * t * (1 - t) + 3;
		// Solve the outer curve for a y fanned out from the pore.
		const yo = yi * 1.25;
		let best = 0;
		let err = 1e9;
		for (let u = 0; u <= 1; u += 0.005) {
			const e = Math.abs(outerY(u) - yo);
			if (e < err) {
				err = e;
				best = u;
			}
		}
		const xo = 3 * (w + 50) * best * (1 - best) - 4;
		for (const side of [-1, 1]) {
			out[`mf${n++}`] = segment(
				Math.round(cx + side * xin * s),
				Math.round(cy + yi * s),
				Math.round(cx + side * xo * s),
				Math.round(cy + yo * s),
				{ tone: 'muted', width: 1.5 }
			);
		}
	}
	out.mfL = segment(cx + 40 * s, cy - 36 * s, 530, 120, { tone: 'muted', width: 1.2 });
	out.mfT = text(536, 116, 'cellulose fibres', { size: 15, anchor: 'start' });
	out.mfT2 = text(536, 138, 'run like hoops', { size: 15, anchor: 'start' });
	out.info = panel(
		530,
		230,
		245,
		['cells lengthen, not widen', 'thin outer wall bulges out', 'thick inner wall follows'],
		{
			size: 15,
			lineH: 36
		}
	);
	return out;
}

// ── Step 6: closing ────────────────────────────────────────────────────────
function closing(): Entities {
	return {
		s: stoma(270, 215, { open: 0, water: true }),
		...kDots('k', 270, 215, 1, 0, 0),
		aba: text(270, 50, 'ABA arrives', { size: 17, tone: 'unknown' }),
		abaA: segment(270, 62, 270, 96, { tone: 'unknown', width: 3, arrow: 'end' }),
		info: panel(
			500,
			120,
			270,
			[
				'K⁺ and anions leave',
				'Ψ of guard cells rises',
				'water flows out',
				'guard cells go limp: pore shuts'
			],
			{
				size: 16,
				lineH: 38,
				title: 'in the dark, or in drought'
			}
		)
	};
}

// ── Step 7: staining for potassium ─────────────────────────────────────────
function stain(): Entities {
	return {
		a: stoma(200, 200, { s: 0.75, open: 1 }),
		...kDots('a', 200, 200, 0.75, 1, 1),
		b: stoma(600, 200, { s: 0.75, open: 0 }),
		...kDots('b', 600, 200, 0.75, 0, 0),
		aT: text(200, 330, 'open stoma', { size: 17, tone: 'blue' }),
		aT2: text(200, 356, 'K⁺ in the guard cells', { size: 15, bold: false }),
		bT: text(600, 330, 'closed stoma', { size: 17, tone: 'error' }),
		bT2: text(600, 356, 'K⁺ in the neighbouring cells', { size: 15, bold: false }),
		cap: text(400, 410, 'Leaf skin stained for potassium (dots: stain)', { size: 15, bold: false })
	};
}

// ── Step 8: day and night ──────────────────────────────────────────────────
function dayNight(time: 'day' | 'night') {
	const day = time === 'day';
	return {
		scene: {
			entities: {
				box: rect(30, 30, 740, 400, {
					tone: day ? 'given' : 'unknown',
					fill: day ? 0.03 : 0.08,
					width: 0
				}),
				sky: day
					? circle(400, 70, 30, { tone: 'given', filled: true })
					: circle(400, 70, 26, { tone: 'muted', filled: true }),
				skyT: text(400, 128, day ? 'day' : 'night', { size: 18 }),
				a: stoma(200, 230, { s: 0.7, open: day ? 1 : 0 }),
				b: stoma(600, 230, { s: 0.7, open: day ? 0 : 1 }),
				aT: text(200, 350, 'most plants (mango, wheat)', { size: 16 }),
				aT2: text(200, 376, day ? 'open' : 'closed', { size: 16, tone: day ? 'blue' : 'error' }),
				bT: text(600, 350, 'cactus, pineapple', { size: 16 }),
				bT2: text(600, 376, day ? 'closed: saves water' : 'open: cool night air', {
					size: 16,
					tone: day ? 'error' : 'blue'
				})
			} as Entities
		},
		metrics: { open: 'K⁺ in, water follows', close: 'K⁺ out, water follows' }
	};
}

// ── Step 9: the whole chain ────────────────────────────────────────────────
function chain(): Entities {
	const out: Entities = {};
	const row = (id: string, y: number, items: string[], tone: 'blue' | 'error') => {
		const xs = [95, 255, 415, 575, 720];
		items.forEach((t, i) => {
			out[`${id}${i}`] = text(xs[i]!, y, t, {
				size: 15,
				tone: i === items.length - 1 ? tone : 'ink'
			});
			if (i > 0)
				out[`${id}a${i}`] = segment(xs[i - 1]! + 62, y - 5, xs[i]! - 62, y - 5, {
					tone: 'muted',
					width: 2,
					arrow: 'end'
				});
		});
	};
	out.t1 = text(400, 70, 'Opening', { size: 19, tone: 'blue' });
	row('o', 120, ['blue light', 'H⁺ pumped out', 'K⁺ flows in', 'water in', 'pore opens'], 'blue');
	out.t2 = text(400, 240, 'Closing', { size: 19, tone: 'error' });
	row('c', 290, ['drought: ABA', 'K⁺ leaves', 'Ψ rises', 'water out', 'pore shuts'], 'error');
	out.cap = text(400, 400, 'No decision: each step follows from the one before', {
		size: 16,
		tone: 'unknown'
	});
	return out;
}

const M0 = { open: '?', close: '?' };
const M1 = { open: 'K⁺ in, water follows', close: '?' };
const M2 = { open: 'K⁺ in, water follows', close: 'K⁺ out, water follows' };

const lesson: LessonInput = {
	id: 'stomatal-control',
	title: 'Guard cells: opening and closing the doors',
	summary:
		'Stomata open at dawn and can snap shut within minutes in a drought. Follow the potassium, the water and the odd walls that make two guard cells bow apart, and the hormone that closes them.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['leaves-and-stomata', 'water-potential'],
	metrics: [
		{ key: 'open', label: 'Opening' },
		{ key: 'close', label: 'Closing' }
	],
	goals: [
		{ text: 'Explain how blue light and proton pumps bring potassium into guard cells', step: 3 },
		{ text: 'Link potassium uptake to water potential and turgor', step: 4 },
		{ text: 'Explain why the walls make guard cells bow apart', step: 5 },
		{ text: 'Explain how ABA closes stomata in drought', step: 6 }
	],
	steps: [
		{
			short: 'Open and shut',
			chapter: 'problem',
			title: 'Two cells that respond within minutes',
			body: [
				'Look at a leaf’s underside under a microscope at dawn and its stomata are opening. Let the soil dry out on a hot day, and they can close within minutes.',
				'Each pore is controlled by just two <b>guard cells</b>, with no nerves and no muscles. <b>What makes them open and close at the right times?</b>'
			],
			changes: ['+ an open stoma at dawn', '+ a closed stoma in drought'],
			metrics: M0,
			scene: { entities: opening() }
		},
		{
			short: 'Need solutes',
			chapter: 'explore',
			title: 'To swell, they must gain solutes',
			body: [
				'You met the basic idea earlier: turgid guard cells bow apart and open the pore; limp ones close it. But water moves only down a water-potential slope.',
				'So for water to flow into the guard cells, their Ψ must first drop below that of their neighbours. They have to gain <b>solutes</b>. The main one turns out to be <b>potassium ions</b> (K⁺), taken from the neighbouring epidermal cells.'
			],
			changes: [
				'− the two stomata',
				'+ one closed stoma, labelled',
				'+ K⁺ ions in the neighbouring cells'
			],
			metrics: M0,
			scene: { entities: needSolute() }
		},
		{
			short: 'Proton pump',
			chapter: 'explore',
			title: 'Blue light switches on a pump',
			body: [
				'At dawn, <b>blue light</b> switches on <b>proton pumps</b> in the guard-cell membrane. Using ATP, they pump hydrogen ions (H⁺) out of the cell. The inside becomes more negatively charged.',
				'Positive potassium ions are drawn in through <b>K⁺ channels</b>. Chloride ions, and malate made inside the cell, balance the charge.'
			],
			changes: [
				'− stoma',
				'+ the guard-cell membrane with a pump and a channel',
				'+ H⁺ out, K⁺ in'
			],
			metrics: M0,
			scene: { entities: pump() }
		},
		{
			short: 'Water follows',
			chapter: 'explore',
			title: 'Water follows the potassium',
			body: [
				'As K⁺ builds up, the guard cells’ solute potential, and so their water potential, falls below that of the cells around them. Water flows in by <b>osmosis</b>, the guard cells become <b>turgid</b>, and the pore opens. Drag the slider.',
				'So the order is: light, pump, potassium, water, swelling. Water is the last step, not the first.'
			],
			changes: ['− membrane', '+ the stoma again', '+ slider: K⁺ moved into the guard cells'],
			metrics: swell(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'k', label: 'K⁺ moved into the guard cells', min: 0, max: 1, step: 0.1, value: 1 }
				]
			},
			scene: swell(1).scene,
			live: (v) => swell(Number(v.k))
		},
		{
			short: 'Odd walls',
			chapter: 'explore',
			title: 'Why swelling opens a gap',
			body: [
				'A balloon just gets rounder when filled. Guard cells bend because their walls are uneven. The wall facing the pore is <b>thicker</b> and stiffer than the outer wall.',
				'Their cellulose fibres also run round each cell like <b>hoops</b>, radiating from the pore, so a swelling cell can grow longer but not fatter. The two cells are joined at their ends, so as they lengthen, they bow outwards and pull the thick inner walls apart.'
			],
			changes: ['~ the stoma enlarged', '~ the thick inner walls glow', '+ the hoops of cellulose'],
			metrics: M1,
			scene: { entities: walls() }
		},
		{
			short: 'ABA closes',
			chapter: 'explore',
			title: 'A stress hormone shuts the door',
			body: [
				'In the dark the pumps slow down, K⁺ leaks out, water follows and the stomata close. In a drought, closure is faster. A plant short of water makes more of the hormone <b>abscisic acid</b> (<b>ABA</b>).',
				'ABA opens channels that let K⁺ and other ions <b>out</b> of the guard cells. Their Ψ rises, water flows out, and the pore shuts within minutes, even in bright sun.'
			],
			callout: {
				kind: 'warn',
				text: 'Closing saves water but also shuts out carbon dioxide. A plant in a drought trades growth for survival.'
			},
			changes: ['~ the stoma closes', '+ ABA', '~ water arrows point out of the guard cells'],
			metrics: M2,
			scene: { entities: closing() }
		},
		{
			short: 'K⁺ stain',
			chapter: 'prove',
			title: 'How do we know it is potassium?',
			body: [
				'Stain a strip of leaf skin with a chemical that marks potassium. Around <b>open</b> stomata the stain sits in the <b>guard cells</b>. Around <b>closed</b> stomata it sits in the <b>neighbouring cells</b> instead.',
				'Measurements show guard cells of open stomata can hold several times more K⁺ than those of closed ones. Potassium shuttles back and forth as the pore opens and shuts.'
			],
			changes: ['− ABA', '+ an open and a closed stoma, stained for K⁺'],
			metrics: M2,
			scene: { entities: stain() }
		},
		{
			short: 'Night opening',
			chapter: 'insight',
			title: 'Some plants open at night',
			body: [
				'Most plants open their stomata by day, when they can photosynthesise. Cacti, pineapple and <i>Bryophyllum</i> do the reverse: they open at night, when the air is cool and moist and less water is lost, and keep them shut through the hot day. Switch between day and night.',
				'They store the carbon dioxide taken in at night and use it in daylight. How they do it is a later lesson, on <b>CAM</b> plants.'
			],
			changes: ['− stained skin', '+ a typical stoma and a cactus stoma', '+ switch: day or night'],
			metrics: M2,
			interact: {
				kind: 'toggle',
				key: 'time',
				label: 'Time',
				value: 'day',
				options: [
					{ value: 'day', label: 'Day' },
					{ value: 'night', label: 'Night' }
				]
			},
			scene: dayNight('day').scene,
			live: (v) => dayNight(String(v.time) === 'night' ? 'night' : 'day')
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'No decision, just a chain',
			body: [
				'Back to the dawn and the drought. Nothing in a guard cell “decides”. Light switches on pumps, potassium flows in, water follows, and the walls turn swelling into an open pore.',
				'In a drought, <b>ABA</b> lets the potassium out, water leaves, and the pore shuts. Each step follows physically from the one before.'
			],
			changes: ['− stomata', '+ the opening and closing chains'],
			metrics: M2,
			scene: { entities: chain() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Blue light</b> switches on <b>proton pumps</b>: H⁺ out, <b>K⁺ in</b> (with Cl⁻ and malate).</li><li>Guard-cell Ψ falls, water enters by <b>osmosis</b>, the cells become <b>turgid</b>.</li><li>A <b>thick inner wall</b> and <b>radial cellulose fibres</b> make swelling cells lengthen and bow apart: the pore opens.</li><li>In the dark, and fast in drought under <b>abscisic acid (ABA)</b>, K⁺ leaves, water follows, the pore closes.</li><li><b>CAM</b> plants such as cacti and pineapple open their stomata at night.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: water goes up the xylem. How does sugar travel down the phloem, and what pushes it?'
			},
			changes: ['~ the two chains stay'],
			metrics: M2,
			scene: { entities: chain() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What happens first when a stoma opens at dawn?',
			choices: [
				{ text: 'Water rushes into the guard cells' },
				{ text: 'Proton pumps push H⁺ out of the guard cells', correct: true },
				{ text: 'The thick inner wall gets thinner' },
				{ text: 'ABA enters the guard cells' }
			],
			explain: 'Pumping H⁺ out lets K⁺ in; only then does water follow by osmosis.'
		},
		{
			kind: 'choice',
			question:
				'A farmer’s wheat is short of water at noon in bright sun. What makes its stomata close?',
			choices: [
				{ text: 'The light is too bright for the guard cells' },
				{ text: 'ABA makes the guard cells lose K⁺, and water follows', correct: true },
				{ text: 'The guard cells pump in more K⁺' }
			],
			explain:
				'ABA, made when water is short, lets K⁺ out of the guard cells, so they lose water and close even in light.'
		},
		{
			kind: 'choice',
			question:
				'If a guard cell’s walls were equally thick all round, with cellulose fibres running every way, what would swelling do?',
			choices: [
				{ text: 'Open the pore even wider' },
				{ text: 'Make the cell rounder without opening the pore much', correct: true },
				{ text: 'Close the pore' }
			],
			explain: 'The uneven walls and hoop-like fibres are what turn swelling into bowing apart.'
		},
		{
			kind: 'choice',
			question: 'Why do pineapple plants keep their stomata shut during the day?',
			choices: [
				{ text: 'They cannot photosynthesise in light' },
				{
					text: 'They lose less water by taking in carbon dioxide in the cool night',
					correct: true
				},
				{ text: 'Their guard cells have no chloroplasts' }
			],
			explain:
				'As CAM plants they open at night, when less water evaporates, and store the carbon dioxide for daytime use.'
		}
	]
};

export default lesson;
