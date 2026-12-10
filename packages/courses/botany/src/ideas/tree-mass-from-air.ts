import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: a tree's mass comes from the air, not the soil.
 *
 * Facts (checked):
 * - Jan Baptist van Helmont's willow (published 1648, after his death in
 *   1644, in Ortus medicinae): 200 lb of oven-dried soil, a 5 lb willow,
 *   only rainwater added, a lid to keep out dust; after 5 years the willow
 *   weighed 169 lb 3 oz and the soil had lost about 2 oz. Converted with
 *   1 lb = 0.4536 kg: 2.3 kg → 76.7 kg (gain ≈ 74 kg); soil 90.7 kg, loss
 *   ≈ 57 g. His pounds were not exactly modern ones, hence "about". The tree
 *   was weighed fresh (water included) and the fallen leaves of four autumns
 *   were not weighed. He concluded the mass came from water.
 * - Dry wood is roughly 50 % carbon, 43 % oxygen, 6 % hydrogen and under
 *   about 1 % nitrogen and minerals (ash). Carbon comes from CO₂; hydrogen
 *   from water; the oxygen in wood comes from CO₂ and (by exchange during
 *   synthesis) partly from water, so the text says "from CO₂ and water".
 * - 1 kg dry wood ≈ 0.5 kg C ≈ 0.5 × 44/12 = 1.83 kg CO₂. Air at about
 *   420 ppm CO₂ and 20 °C holds 41.6 mol/m³ × 4.2e-4 × 44 g ≈ 0.77 g CO₂ per
 *   m³, so 1.83 kg of CO₂ is in about 2,400 m³ of air (an Olympic pool,
 *   50 × 25 × 2 m minimum depth, is at least 2,500 m³).
 * - Wood ash is typically around 1 % of dry wood or less (bark and leaves
 *   have more), varying with species: "roughly".
 *
 * Trees, pot, log ends, ash heap and bars are built from generic shapes.
 */

type Entities = Record<string, Entity>;

/** A round blob as a polygon. */
function blob(x: number, y: number, rx: number, ry: number, tone: Tone, fill = 0.4): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 24; i++) {
		const a = (i / 24) * Math.PI * 2;
		const wob = 1 + 0.06 * Math.sin(a * 5);
		pts.push(Math.round(x + Math.cos(a) * rx * wob), Math.round(y + Math.sin(a) * ry * wob));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A simple broad-leaved tree standing on groundY, centred on cx. */
function tree(cx: number, groundY: number, s: number): Entities {
	const h = 120 * s;
	return {
		trunk: polygon(
			[
				cx - 16 * s,
				groundY,
				cx + 16 * s,
				groundY,
				cx + 9 * s,
				groundY - h,
				cx - 9 * s,
				groundY - h
			],
			{ tone: 'accent', fill: 0.45, width: 2 }
		),
		crownL: blob(cx - 42 * s, groundY - h - 20 * s, 52 * s, 44 * s, 'result', 0.4),
		crownR: blob(cx + 42 * s, groundY - h - 20 * s, 52 * s, 44 * s, 'result', 0.4),
		crownT: blob(cx, groundY - h - 62 * s, 62 * s, 50 * s, 'result', 0.45)
	};
}

/** The "common idea" tag. */
function tag(x: number, y: number, w: number, label = 'common idea'): Entities {
	return {
		tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.08, width: 2, dashed: true }),
		tagT: text(x + w / 2, y + 17, label, { size: 16, tone: 'error' })
	};
}

const ground: Entities = {
	soil: rect(40, 380, 380, 40, { tone: 'accent', fill: 0.2, width: 1.5 })
};

/** Arrows for what goes into a tree. */
function inputs(cx: number): Entities {
	return {
		co2a: segment(cx - 70, 50, cx - 60, 104, { tone: 'muted', width: 3, arrow: 'end' }),
		co2b: segment(cx, 46, cx, 92, { tone: 'muted', width: 3, arrow: 'end' }),
		co2c: segment(cx + 70, 50, cx + 60, 104, { tone: 'muted', width: 3, arrow: 'end' }),
		co2T: text(cx, 28, 'CO₂ from the air', { size: 16, tone: 'muted' }),
		water: segment(cx + 110, 412, cx + 22, 384, { tone: 'blue', width: 3, arrow: 'end' }),
		waterT: text(cx + 120, 400, 'water', { size: 15, tone: 'blue', anchor: 'start' }),
		min: segment(cx - 110, 412, cx - 22, 386, { tone: 'accent', width: 1.5, arrow: 'end' }),
		minT: text(cx - 120, 400, 'minerals', { size: 15, tone: 'accent', anchor: 'end' })
	};
}

// ── Step 3: van Helmont's willow ───────────────────────────────────────────
function willow(when: 'start' | 'after'): { scene: { entities: Entities } } {
	const after = when === 'after';
	const lines = after
		? ['willow: about 76.7 kg', 'dry soil: about 90.6 kg', 'added: only rainwater']
		: ['willow: about 2.3 kg', 'dry soil: about 90.7 kg', 'added: only rainwater'];
	const gainW = after ? 290 : 2;
	return {
		scene: {
			entities: {
				pot: polygon([120, 330, 340, 330, 314, 420, 146, 420], {
					tone: 'accent',
					fill: 0.25,
					width: 2.5
				}),
				potT: text(230, 378, 'oven-dried soil', { size: 15 }),
				...tree(230, 330, after ? 0.95 : 0.3),
				rain: segment(380, 200, 325, 300, { tone: 'blue', width: 3, arrow: 'end' }),
				rainT: text(380, 182, 'rainwater', { size: 15, tone: 'blue' }),
				card: panel(470, 50, 300, lines, {
					title: after ? 'After 5 years' : 'At the start',
					size: 17,
					highlight: after ? 0 : -1
				}),
				gain: rect(470, 250, gainW, 28, { tone: 'result', fill: 0.5, width: 1.5 }),
				gainT: text(470, 296, after ? 'willow gained: about 74 kg' : 'willow gained: ?', {
					size: 15,
					anchor: 'start',
					tone: 'result'
				}),
				loss: rect(470, 330, after ? 1 : 0.5, 28, { tone: 'accent', fill: 0.5, width: 1.5 }),
				lossT: text(470, 376, after ? 'soil lost: about 57 g' : 'soil lost: ?', {
					size: 15,
					anchor: 'start',
					tone: 'accent'
				}),
				who: text(620, 418, 'van Helmont’s figures, converted to kg', { size: 14, tone: 'muted' })
			}
		}
	};
}

// ── Step 4: what dry wood is made of ───────────────────────────────────────
const COL = { x: 110, y: 40, w: 100, h: 350 };
function composition(): Entities {
	const parts: [string, number, Tone, string][] = [
		['C', 50, 'muted', 'carbon, about 50%: from CO₂ in the air'],
		['O', 43, 'teal', 'oxygen, about 43%: from CO₂ and water'],
		['H', 6, 'blue', 'hydrogen, about 6%: from water'],
		['M', 1, 'accent', 'nitrogen and minerals, about 1%: from the soil']
	];
	const out: Entities = {};
	let y = COL.y;
	const labelY = [0, 0, 362, 410];
	parts.forEach(([k, pct, tone, label], i) => {
		const h = (pct / 100) * COL.h;
		out[`seg${k}`] = rect(COL.x, y, COL.w, h, { tone, fill: 0.55, width: 1.5 });
		const ly = labelY[i] || y + h / 2;
		if (labelY[i])
			out[`lead${k}`] = segment(COL.x + COL.w + 4, y + h / 2, 250, ly, { tone, width: 1.5 });
		out[`lab${k}`] = text(256, ly, label, {
			size: 16,
			anchor: 'start',
			tone: tone === 'muted' ? 'ink' : tone
		});
		y += h;
	});
	out.colT = text(470, 40, 'Dry wood, by mass (roughly)', { size: 17 });
	return out;
}

// ── Step 5: slider, dry mass → CO₂ and air ─────────────────────────────────
const fmt = (n: number) => {
	const r =
		n >= 100 ? Math.round(n) : n >= 10 ? Math.round(n * 10) / 10 : Math.round(n * 100) / 100;
	return r.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};
function fromAir(m: number) {
	const side = 14 * Math.cbrt(m);
	const r = 56 + 18 * Math.log10(m);
	const cx = 330;
	const cy = 175;
	return {
		scene: {
			entities: {
				wood: rect(130 - side / 2, 400 - side, side, side, {
					tone: 'accent',
					fill: 0.45,
					width: 2
				}),
				woodT: text(130, 418, `dry wood: ${fmt(m)} kg`, { size: 15 }),
				cloud: circle(cx, cy, r, { tone: 'muted', filled: true, dashed: true }),
				cloudT: text(cx, cy, `${fmt(1.83 * m)} kg CO₂`, { size: 16 }),
				pull: segment(cx - r * 0.7, cy + r * 0.7, 130 + side / 2 + 6, 400 - side - 6, {
					tone: 'muted',
					width: 3,
					arrow: 'end'
				}),
				calc: panel(
					470,
					60,
					305,
					[
						`dry wood: ${fmt(m)} kg`,
						`carbon (about half): ${fmt(m / 2)} kg`,
						`as CO₂ (× 44/12): ${fmt(1.83 * m)} kg`,
						`air holding it: ${fmt(2400 * m)} m³`,
						`≈ ${fmt(Math.max(1, Math.round(0.96 * m)))} Olympic pools of air`
					],
					{ title: 'Taken from the air', size: 16, highlight: 3 }
				),
				note: text(622, 330, 'air with about 420 ppm CO₂', { size: 14, tone: 'muted' })
			}
		}
	};
}

// ── Step 6: firewood ───────────────────────────────────────────────────────
function firewood(): Entities {
	const out: Entities = {};
	const logs: [number, number][] = [
		[110, 380],
		[170, 380],
		[230, 380],
		[140, 330],
		[200, 330],
		[170, 280]
	];
	logs.forEach(([x, y], i) => {
		out[`log${i}`] = circle(x, y, 28, { tone: 'accent', filled: true });
		out[`ring${i}`] = circle(x, y, 12, { tone: 'accent' });
	});
	out.logsT = text(170, 426, '10 kg of dry firewood', { size: 15 });
	out.burn = segment(285, 360, 445, 360, { tone: 'error', width: 3, arrow: 'end' });
	out.burnT = text(365, 340, 'burn it', { size: 15, tone: 'error' });
	out.ash = polygon([500, 400, 600, 400, 560, 388, 540, 386], {
		tone: 'muted',
		fill: 0.6,
		width: 1.5
	});
	out.ashT = text(550, 422, 'ash: roughly 0.1 kg', { size: 15 });
	out.up1 = segment(510, 370, 490, 150, { tone: 'muted', width: 3, arrow: 'end', dashed: true });
	out.up2 = segment(550, 370, 550, 140, { tone: 'muted', width: 3, arrow: 'end', dashed: true });
	out.up3 = segment(590, 370, 610, 150, { tone: 'blue', width: 3, arrow: 'end', dashed: true });
	out.upT = text(550, 110, 'the rest leaves as CO₂ and water vapour', { size: 16 });
	out.upT2 = text(550, 80, 'back into the air it came from', { size: 15, tone: 'muted' });
	return out;
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['photosynthesis-basics', 'water-and-minerals', 'carbon-cycle'],
	lesson: {
		id: 'tree-mass-from-air',
		title: 'A tree is made mostly of air',
		summary:
			'A big neem tree can weigh tonnes, yet it never leaves a hole in the ground. Most of that wood was pulled out of thin air, as carbon dioxide.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say where most of a tree’s dry mass comes from', step: 2 },
			{ text: 'Explain what van Helmont’s willow showed, and what it missed', step: 3 },
			{ text: 'Work out how much carbon dioxide a piece of dry wood took from the air', step: 5 },
			{ text: 'Say what the soil does give a plant', step: 7 }
		],
		metrics: [],
		steps: [
			{
				short: 'Made of soil?',
				chapter: 'problem',
				title: 'Where does all that wood come from?',
				body: [
					'A big neem or mango tree can weigh several tonnes. It has stood in the same patch of soil all its life, with its roots spread through it.',
					'So most people picture the wood as soil, taken in through the roots and built into a trunk. <b>Is a tree made of the soil it grows in?</b>'
				],
				changes: ['+ a tree in the soil', '+ the common picture'],
				scene: {
					entities: {
						...ground,
						...tree(230, 380, 1),
						myth: segment(330, 412, 240, 330, { tone: 'accent', width: 5, arrow: 'end' }),
						mythT: text(335, 350, 'soil → wood?', { size: 16, tone: 'accent', anchor: 'start' }),
						...tag(470, 50, 300),
						card: panel(
							470,
							110,
							300,
							[
								'a big tree weighs tonnes',
								'it stands in soil all its life',
								'so its wood must be soil'
							],
							{ title: 'The usual picture', size: 17, highlight: 2 }
						),
						q: text(620, 300, 'Where does the mass come from?', { size: 17 })
					}
				}
			},
			{
				short: 'Built from air',
				chapter: 'insight',
				title: 'A tree is built mostly from air and water',
				body: [
					'<b>About half of a tree’s dry mass is carbon, and that carbon was taken from carbon dioxide in the air.</b> Most of the rest is oxygen and hydrogen from carbon dioxide and water.',
					'The soil gives only a small share: nitrogen and other minerals, about 1% of dry wood. Leaves hold more minerals, but still a small part of their mass.'
				],
				changes: ['− soil → wood', '+ what really goes in: CO₂, water, a little of the minerals'],
				scene: {
					entities: {
						...ground,
						...tree(230, 380, 1),
						...inputs(230),
						card: panel(
							470,
							110,
							300,
							[
								'air (CO₂): carbon, about half',
								'CO₂ and water: oxygen',
								'water: hydrogen',
								'soil: minerals, about 1%'
							],
							{ title: 'A tree is built from', size: 17, highlight: 0 }
						)
					}
				}
			},
			{
				short: 'Van Helmont’s willow',
				chapter: 'derive',
				title: 'A willow in a pot, five years long',
				body: [
					'In the first half of the 1600s the Flemish doctor Jan Baptist van Helmont dried some soil, weighed it into a pot and planted a small willow. For five years he added only rainwater. Switch between the start and the end.',
					'The willow gained about 74 kg; the soil lost about 57 g. So the tree was not made of soil. He decided it was made of water, which was half right: his tree was weighed fresh, full of water, but he knew nothing yet of carbon dioxide.'
				],
				callout: {
					kind: 'tip',
					text: 'Weighing the soil was the clever part: whatever the willow was made of, it was not the soil.'
				},
				changes: ['+ the pot and the willow', '+ toggle: start or after 5 years'],
				interact: {
					kind: 'toggle',
					key: 'when',
					label: 'Show',
					value: 'start',
					options: [
						{ value: 'start', label: 'At the start' },
						{ value: 'after', label: 'After 5 years' }
					]
				},
				scene: willow('start').scene,
				live: (v) => willow(String(v.when) === 'after' ? 'after' : 'start')
			},
			{
				short: 'What wood is',
				chapter: 'explore',
				title: 'Dry the wood and weigh what it is made of',
				body: [
					'Dry the wood to drive out the water, then find what the rest is made of. About half is <b>carbon</b>. Almost all the rest is oxygen and hydrogen, built into sugars and then into the cellulose and lignin of wood.',
					'Leaves take carbon dioxide in through tiny pores and, using the energy of light, join its carbon to hydrogen from water. This is <b>photosynthesis</b>. Only the thin sliver at the bottom came from the soil.'
				],
				changes: ['− the pot', '+ dry wood split by element and where each came from'],
				scene: { entities: composition() }
			},
			{
				short: 'Weigh the air',
				chapter: 'explore',
				title: 'How much air goes into a piece of wood?',
				body: [
					'Slide the dry mass of wood. Half of it is carbon, and carbon dioxide is only 12/44 carbon by mass, so each kilogram of dry wood took about 1.8 kg of carbon dioxide out of the air. That is more than the wood weighs, because the leaves give oxygen back to the air.',
					'Air holds only about 420 parts per million of carbon dioxide, so 1 kg of wood holds the carbon from about 2,400 cubic metres of air: roughly an Olympic swimming pool of it.'
				],
				changes: [
					'− the column',
					'+ slider: dry mass of wood',
					'+ the CO₂ and the air it came from'
				],
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'm',
							label: 'Dry wood (kg)',
							min: 1,
							max: 1000,
							step: 1,
							value: 100,
							snaps: [1, 10, 100, 500, 1000]
						}
					]
				},
				scene: fromAir(100).scene,
				live: (v) => fromAir(Math.max(1, Number(v.m) || 1))
			},
			{
				short: 'Burn it back',
				chapter: 'insight',
				title: 'Burn the wood and it goes back to the air',
				body: [
					'You can see this at any cooking fire. Burn 10 kg of dry firewood and you are left with only a small heap of ash: roughly 0.1 kg, since wood ash is usually around 1% of dry wood (it varies with the wood).',
					'The ash is the soil’s minerals. The carbon, hydrogen and oxygen leave as <b>carbon dioxide and water vapour</b>, back into the air they were built from. In a way, burning runs photosynthesis backwards, giving out the stored light energy as heat.'
				],
				changes: ['− the slider picture', '+ a pile of firewood, its ash and the gases'],
				scene: { entities: firewood() }
			},
			{
				short: 'Soil still matters',
				chapter: 'insight',
				title: 'What this does NOT say',
				body: [
					'It does not say plants can do without soil’s minerals. They need nitrogen for proteins, magnesium for chlorophyll, phosphorus for DNA and more. A plant short of them grows badly however much air it has. Lettuce grown in water with dissolved minerals, and no soil at all, does fine.',
					'Nor does it say a plant “eats sunlight”. Light gives the <b>energy</b> to build sugar; the <b>matter</b> comes from carbon dioxide and water.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: a tree is made of soil. Truth: it is made mostly of carbon dioxide and water; the soil gives a few essential minerals. And fertiliser is not most of a plant’s food: it supplies those minerals.'
				},
				changes: ['− the fire', '+ the mix-ups and what is true'],
				scene: {
					entities: {
						...tag(40, 60, 340, 'mix-ups'),
						wrong: panel(
							40,
							110,
							340,
							[
								'plants do not need soil',
								'plants eat sunlight',
								'fertiliser is most of their food'
							],
							{ title: 'Not true', size: 17 }
						),
						rightBox: rect(420, 60, 340, 34, { tone: 'result', fill: 0.08, width: 2 }),
						rightT: text(590, 77, 'what is true', { size: 16, tone: 'result' }),
						right: panel(
							420,
							110,
							340,
							[
								'small amounts of minerals are vital',
								'light gives energy, not mass',
								'fertiliser supplies minerals'
							],
							{ title: 'True', size: 17 }
						),
						bottom: text(
							400,
							330,
							'mass: from air and water · energy: from light · minerals: from soil',
							{
								size: 16
							}
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>About half of a tree’s dry mass is <b>carbon</b>, taken from <b>carbon dioxide</b> in the air by <b>photosynthesis</b>.</li><li>Most of the rest is oxygen and hydrogen from carbon dioxide and water; the soil gives about 1% of dry wood, as minerals.</li><li>Van Helmont’s willow gained about 74 kg while its soil lost about 57 g.</li><li>Each kilogram of dry wood holds the carbon of about 1.8 kg of carbon dioxide; burning sends it back to the air.</li></ul>'
				],
				changes: ['− the mix-ups', '+ the tree and its inputs'],
				scene: {
					entities: {
						...ground,
						...tree(230, 380, 1),
						...inputs(230),
						card: panel(
							470,
							110,
							300,
							[
								'carbon: from the air',
								'hydrogen: from water',
								'oxygen: CO₂ and water',
								'minerals: from soil, ~1%'
							],
							{ title: 'A tree, by source', size: 17 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A tree in a big pot gains 70 kg over some years, while the dry soil in the pot loses less than 100 g. Where did most of the tree’s dry mass come from?',
				choices: [
					{ text: 'Minerals taken up from the soil' },
					{ text: 'Carbon dioxide from the air, plus water', correct: true },
					{ text: 'Sunlight turned into matter' },
					{ text: 'The fertiliser added to the pot' }
				],
				explain:
					'The soil barely lost any mass; the carbon came from carbon dioxide in the air and the hydrogen from water, built into sugar using light energy.'
			},
			{
				kind: 'choice',
				question: 'You burn 20 kg of dry firewood completely. Roughly how much ash is left?',
				choices: [
					{ text: 'About 10 kg, the soil part of the wood' },
					{ text: 'About 2 kg' },
					{ text: 'About 0.2 kg', correct: true }
				],
				explain:
					'Ash is the minerals from the soil, around 1% of dry wood; the rest leaves as carbon dioxide and water vapour.'
			},
			{
				kind: 'choice',
				question:
					'Lettuce grows well with its roots in water that has minerals dissolved in it, and no soil at all. What does that show?',
				choices: [
					{
						text: 'The soil’s main job is to supply minerals and hold the plant; the bulk of its mass comes from air and water',
						correct: true
					},
					{ text: 'Lettuce is made mostly of the dissolved minerals' },
					{ text: 'Plants grown in water do not photosynthesise' }
				],
				explain:
					'Soil-free growing works because the plant only needs small amounts of minerals; it builds its mass from carbon dioxide and water.'
			}
		]
	}
};

export default study;
