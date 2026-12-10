import type { Entity } from '@dfs/engine';
import { leaf, leafSection, stoma } from '@dfs/kit-bio-2d';
import { polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, leaves-and-stomata.
 * Facts (NCERT Class 11 "Anatomy of Flowering Plants"; Campbell): in a
 * dorsiventral (dicot) leaf such as mango, stomata are mostly on the lower
 * surface and may be absent from the upper; floating leaves (lotus, water
 * lily) have stomata on the upper surface only; isobilateral (grass) leaves
 * have them on both. Guard cells have chloroplasts; other epidermal cells
 * (in most plants) do not. Guard cells swell with water (turgid) → pore opens;
 * lose water (flaccid) → pore closes. Most plants open stomata in light and
 * close them in the dark or when short of water (CAM plants differ: later).
 *
 * The mango and lotus side views (step 1, step 8) are built from generic shapes.
 */

type Entities = Record<string, Entity>;
const ALL_LAYERS = [
	'cuticle',
	'upperEpidermis',
	'palisade',
	'chloroplasts',
	'spongy',
	'airSpace',
	'vein',
	'xylem',
	'phloem',
	'lowerEpidermis',
	'stoma',
	'guardCell'
];

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

// ── Step 1: mango and lotus ─────────────────────────────────────────────────
function twoLeaves(): Entities {
	return {
		mango: leaf(190, 200, 'simple', { s: 0.8 }),
		mangoT: text(190, 340, 'mango leaf', { size: 18 }),
		mangoT2: text(190, 366, 'stomata: mostly underneath', { size: 15, bold: false }),
		water: rect(430, 250, 340, 100, { tone: 'blue', fill: 0.25, width: 0 }),
		surface: segment(430, 250, 770, 250, { tone: 'blue', width: 2.5 }),
		lotus: polygon(ell(600, 244, 130, 12), { tone: 'result', fill: 0.55, width: 2 }),
		lotusStalk: segment(600, 256, 610, 345, { tone: 'result', width: 3 }),
		lotusT: text(600, 380, 'lotus leaf, floating', { size: 18 }),
		lotusT2: text(600, 406, 'stomata: on top', { size: 15, bold: false }),
		q: text(400, 70, 'Why the opposite sides?', { size: 24, tone: 'unknown' })
	};
}

// ── Steps 2–5: building the section ─────────────────────────────────────────
function section(show: string[], hi?: string[]): Entities {
	return {
		ls: leafSection(400, 225, {
			show,
			labels: hi ?? true,
			highlight: hi,
			names: { xylem: 'xylem: water in', phloem: 'phloem: sugar out' }
		}),
		zoom: text(400, 400, 'A slice across a leaf, seen under a microscope (about ×200)', {
			size: 15,
			bold: false
		})
	};
}

const SKIN = ['cuticle', 'upperEpidermis', 'lowerEpidermis'];
const PALISADE = [...SKIN, 'palisade', 'chloroplasts'];
const SPONGY = [...PALISADE, 'spongy', 'airSpace'];
const VEINS = [...SPONGY, 'vein', 'xylem', 'phloem'];

// ── Step 6: a stoma from below ──────────────────────────────────────────────
function guard(open: number) {
	const o = Math.max(0, Math.min(1, open));
	return {
		scene: {
			entities: {
				st: stoma(400, 210, { open: o, water: true, labels: true }),
				state: text(
					400,
					400,
					o >= 0.5 ? 'guard cells full of water: pore open' : 'guard cells lose water: pore closes',
					{
						size: 17,
						tone: o >= 0.5 ? 'blue' : 'muted'
					}
				)
			}
		},
		metrics: { pore: o >= 0.5 ? 'open' : 'closed' }
	};
}

// ── Step 7: the trade-off ───────────────────────────────────────────────────
function tradeOff(open: boolean) {
	return {
		scene: {
			entities: {
				ls: leafSection(400, 210, {
					show: [...ALL_LAYERS, 'gases', 'light'],
					stomaOpen: open ? 1 : 0,
					gases: open,
					light: true
				}),
				state: text(
					400,
					open ? 410 : 360,
					open
						? 'Open: CO₂ gets in for food, but water vapour escapes'
						: 'Closed: water is saved, but no CO₂ gets in',
					{ size: 17, tone: open ? 'result' : 'accent' }
				)
			}
		},
		metrics: { pore: open ? 'open' : 'closed' }
	};
}

// ── Step 8: answer ──────────────────────────────────────────────────────────
function answer(): Entities {
	const pores = (x0: number, y: number, n: number, gap: number, id: string): Entities => {
		const out: Entities = {};
		for (let i = 0; i < n; i++) {
			const x = x0 + i * gap;
			out[`${id}${i}`] = polygon(ell(x, y, 7, 4, 12), { tone: 'blue', fill: 0.7, width: 1.2 });
		}
		return out;
	};
	return {
		sun: segment(130, 40, 170, 110, { tone: 'given', width: 3, arrow: 'end' }),
		sun2: segment(220, 40, 260, 110, { tone: 'given', width: 3, arrow: 'end' }),
		sunT: text(110, 52, 'sun', { size: 15, tone: 'given', anchor: 'end' }),
		mLeaf: rect(80, 130, 260, 36, { tone: 'result', fill: 0.4, width: 2 }),
		...pores(100, 166, 8, 31, 'mp'),
		mTop: text(210, 196, 'stomata underneath:', { size: 15 }),
		mT2: text(210, 220, 'shaded and cooler,', { size: 15, bold: false }),
		mT3: text(210, 244, 'so less water is lost', { size: 15, bold: false }),
		mName: text(210, 286, 'mango (land plant)', { size: 18 }),
		water: rect(450, 190, 320, 110, { tone: 'blue', fill: 0.25, width: 0 }),
		surface: segment(450, 190, 770, 190, { tone: 'blue', width: 2.5 }),
		lLeaf: rect(470, 160, 280, 30, { tone: 'result', fill: 0.4, width: 2 }),
		...pores(490, 160, 8, 34, 'lp'),
		lTop: text(610, 120, 'stomata on top: the only side', { size: 15 }),
		lT2: text(610, 144, 'that touches the air', { size: 15, bold: false }),
		lName: text(610, 330, 'lotus (floating leaf)', { size: 18 }),
		grass: text(
			400,
			400,
			'Upright grass leaves, lit on both sides, have stomata on both surfaces',
			{
				size: 15,
				bold: false
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'leaves-and-stomata',
	title: 'Leaves and stomata: the gas doors',
	summary:
		'A mango leaf has its breathing pores underneath; a lotus leaf has them on top. Look inside a leaf, layer by layer, and meet the guard cells that open and close its doors.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['testing-for-starch'],
	metrics: [{ key: 'pore', label: 'Stoma' }],
	goals: [
		{ text: 'Name the layers of a leaf and what each does', step: 5 },
		{ text: 'Explain how guard cells open and close a stoma', step: 6 },
		{ text: 'Describe the trade-off between taking in CO₂ and losing water', step: 7 },
		{ text: 'Explain where stomata are on land and floating leaves', step: 8 }
	],
	steps: [
		{
			short: 'Mango and lotus',
			chapter: 'problem',
			title: 'Why are the pores on opposite sides?',
			body: [
				'The last lesson showed that a leaf needs carbon dioxide from the air. It gets in through tiny pores, far too small to see without a microscope.',
				'On a mango leaf most of these pores are on the <b>underside</b>. On a lotus leaf floating on a pond, they are all on the <b>top</b>. <b>Why would two leaves put their pores on opposite sides?</b>'
			],
			changes: ['+ a mango leaf', '+ a lotus leaf on water'],
			metrics: { pore: '?' },
			scene: { entities: twoLeaves() }
		},
		{
			short: 'The skin',
			chapter: 'explore',
			title: 'Cut across a leaf: the skin',
			body: [
				'Slice across a leaf and look under a microscope. Top and bottom are covered by a thin skin one cell thick, the <b>epidermis</b>. Its cells are clear, letting light through to the cells below.',
				'On the outside is a waxy layer, the <b>cuticle</b>, which keeps water in. It is usually thickest on the top surface, which faces the sun.'
			],
			changes: ['− mango and lotus', '+ a leaf section: cuticle and epidermis'],
			metrics: { pore: '?' },
			scene: { entities: section(SKIN) }
		},
		{
			short: 'Palisade',
			chapter: 'explore',
			title: 'The palisade layer: where most food is made',
			body: [
				'Under the upper epidermis stand tall cells packed side by side like fence posts: the <b>palisade mesophyll</b>. They are crowded with chloroplasts.',
				'This layer sits where the light is strongest, so most of the leaf’s photosynthesis happens here.'
			],
			changes: ['+ palisade cells and their chloroplasts'],
			metrics: { pore: '?' },
			scene: { entities: section(PALISADE, ['palisade', 'chloroplasts']) }
		},
		{
			short: 'Spongy layer',
			chapter: 'explore',
			title: 'The spongy layer: air inside the leaf',
			body: [
				'Below the palisade the cells are round and loosely packed, with <b>air spaces</b> between them: the <b>spongy mesophyll</b>. They have chloroplasts too, but fewer.',
				'The air spaces join up all through the leaf, so carbon dioxide can spread from the pores to every cell, and oxygen and water vapour can spread out.'
			],
			changes: ['+ spongy cells and air spaces'],
			metrics: { pore: '?' },
			scene: { entities: section(SPONGY, ['spongy', 'airSpace']) }
		},
		{
			short: 'Veins',
			chapter: 'explore',
			title: 'Veins: pipes in and out',
			body: [
				'The veins you can see on a leaf are bundles of pipes. <b>Xylem</b>, on the upper side of the vein, brings water and minerals in from the roots. <b>Phloem</b>, below it, carries the sugar made in the leaf away to the rest of the plant.',
				'No cell in a leaf is far from a vein.'
			],
			changes: ['+ a vein with xylem and phloem'],
			metrics: { pore: '?' },
			scene: { entities: section(VEINS, ['vein', 'xylem', 'phloem']) }
		},
		{
			short: 'Guard cells',
			chapter: 'explore',
			title: 'Each pore has two guards',
			body: [
				'Now the lower epidermis, seen from below. Each pore is a <b>stoma</b> (Greek for “mouth”; plural <b>stomata</b>), set between two bean-shaped <b>guard cells</b>. Unlike most other epidermal cells, guard cells have chloroplasts.',
				'When the guard cells take in water they swell and bow apart, opening the pore. When they lose water they go limp and the pore closes. Drag the slider.'
			],
			callout: {
				kind: 'concept',
				text: 'A cell swollen with water is turgid; a cell that has lost water and gone limp is flaccid. The guard cells’ inner walls are thicker, which is why swelling bends them apart.'
			},
			changes: [
				'− the section',
				'+ one stoma seen from below',
				'+ slider: guard cells fill or empty'
			],
			metrics: guard(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'open', label: 'Water in the guard cells', min: 0, max: 1, step: 0.1, value: 1 }
				]
			},
			scene: guard(1).scene,
			live: (v) => guard(Number(v.open))
		},
		{
			short: 'Open or closed',
			chapter: 'insight',
			title: 'Open for food, closed to save water',
			body: [
				'An open stoma lets <b>carbon dioxide</b> in, and lets <b>oxygen</b> out. But the air spaces inside are damp, so <b>water vapour</b> escapes through the same door.',
				'So a plant faces a trade-off. Most plants open their stomata in the light, when they can photosynthesise, and close them in the dark or when water runs short, as on a hot, dry afternoon.'
			],
			callout: {
				kind: 'warn',
				text: 'Closing the stomata saves water but also stops the carbon dioxide supply, so photosynthesis slows. A thirsty plant grows less.'
			},
			changes: [
				'~ back to the section, with all the layers',
				'+ gases at the stoma',
				'+ switch: open or closed'
			],
			metrics: tradeOff(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Stomata',
				value: 'open',
				options: [
					{ value: 'open', label: 'Open (sunny, watered)' },
					{ value: 'closed', label: 'Closed (dry)' }
				]
			},
			scene: tradeOff(true).scene,
			live: (v) => tradeOff(String(v.state) !== 'closed')
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Doors on the side that loses less, or the only side there is',
			body: [
				'A mango leaf’s top surface faces the sun and gets hot. Its underside is shaded and cooler, so less water evaporates out of pores there. Most of its stomata are on the <b>lower surface</b>.',
				'A lotus leaf lies flat on the water. Its underside touches the pond, where there is no air to exchange. So its stomata are on the <b>upper surface</b>, the only side open to the air.'
			],
			changes: ['− the section', '+ a mango leaf and a lotus leaf, side view, with their stomata'],
			metrics: { pore: 'open or closed' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A leaf is a thin sandwich: <b>cuticle</b> and <b>epidermis</b> outside, <b>palisade mesophyll</b> (most chloroplasts), <b>spongy mesophyll</b> with <b>air spaces</b>, and veins of <b>xylem</b> (water in) and <b>phloem</b> (sugar out).</li><li><b>Stomata</b> are pores between two <b>guard cells</b>: turgid guard cells open the pore, flaccid ones close it.</li><li>Open stomata let CO₂ in and O₂ and water vapour out: food versus water.</li><li>Land leaves such as mango have most stomata underneath; floating leaves such as lotus have them on top.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the water vapour leaving through those doors adds up to litres a day. Why would a plant lose so much?'
			},
			changes: ['~ the full leaf section, labelled'],
			metrics: { pore: 'open or closed' },
			scene: { entities: section(ALL_LAYERS) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'On a hot, dry afternoon a plant’s guard cells lose water. What happens?',
			choices: [
				{ text: 'The stomata open wider to cool the leaf' },
				{ text: 'The stomata close, saving water but cutting off carbon dioxide', correct: true },
				{ text: 'Nothing: stomata stay open all day' }
			],
			explain:
				'Flaccid guard cells close the pore, which saves water but stops carbon dioxide getting in.'
		},
		{
			kind: 'choice',
			question: 'Which layer of a leaf has the most chloroplasts?',
			choices: [
				{ text: 'Upper epidermis' },
				{ text: 'Spongy mesophyll' },
				{ text: 'Lower epidermis' },
				{ text: 'Palisade mesophyll', correct: true }
			],
			explain:
				'Palisade cells sit right under the upper surface, where light is strongest, and are packed with chloroplasts.'
		},
		{
			kind: 'choice',
			question: 'A water lily’s leaf floats on a pond. Where would you expect to find its stomata?',
			choices: [
				{ text: 'On the upper surface', correct: true },
				{ text: 'On the lower surface, touching the water' },
				{ text: 'It has none at all' }
			],
			explain: 'Only the upper surface of a floating leaf is in contact with the air.'
		},
		{
			kind: 'choice',
			question: 'Why do the air spaces in the spongy layer matter?',
			choices: [
				{ text: 'They store starch' },
				{ text: 'They let gases spread between the stomata and every cell', correct: true },
				{ text: 'They carry water up from the roots' },
				{ text: 'They make the leaf float' }
			],
			explain:
				'Carbon dioxide spreads through the connected air spaces from the stomata to the photosynthesising cells.'
		}
	]
};

export default lesson;
