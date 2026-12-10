import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/03-rusting-and-corrosion.md
 * Nails, rust patches, the coated sheet, the ship's magnesium blocks and the
 * metal swatches are rects; the hull is a polygon; atoms are outlined
 * circles with text. No kit entity for a nail or a cross-section.
 *
 * Numbers (python3, kit masses Fe 55.8, O 16.0): iron oxide is 69.9 % iron;
 * 7.0 g iron → 7.0 × 159.6 / 111.6 = 10.01 g ≈ 10.0 g; oxygen 3.0 g.
 */

type Entities = Record<string, Entity>;

/** A nail standing upright: head at the top, point at (x, y0 + len). */
function nail(id: string, x: number, y0: number, len: number, w = 14): Entities {
	return {
		[`${id}H`]: rect(x - w, y0, w * 2, 8, { tone: 'muted', fill: 0.8, width: 2 }),
		[`${id}S`]: rect(x - w / 2, y0 + 8, w, len, { tone: 'muted', fill: 0.6, width: 2 })
	};
}

/** Rust patches on a nail shaft. */
function rustOn(id: string, x: number, ys: number[], w = 14): Entities {
	const out: Entities = {};
	ys.forEach((y, i) => {
		out[`${id}${i}`] = rect(x - w / 2 - 1, y, w + 2, 22, { tone: 'accent', fill: 0.85, width: 0 });
	});
	return out;
}

// ── Step 2: the three tubes ─────────────────────────────────────────────────
function tubes(revealed: boolean): Entities {
	const out: Entities = {
		week: text(400, 60, 'after one week', { size: 19, tone: 'muted' }),
		tA: glass('tube', 200, 320, {
			w: 50,
			h: 200,
			fill: 0.55,
			liquid: 'blue',
			liquidAlpha: 0.2,
			label: 'A: air + water'
		}),
		tB: glass('tube', 400, 320, {
			w: 50,
			h: 200,
			fill: 0.7,
			liquid: 'blue',
			liquidAlpha: 0.2,
			stopper: true,
			label: 'B: water, no air'
		}),
		oil: rect(377, 166, 46, 16, { fill: 0.8, width: 0, tone: 'given' }),
		tC: glass('tube', 600, 320, {
			w: 50,
			h: 200,
			solid: 0.15,
			solidColor: '#c9d1da',
			stopper: true,
			label: 'C: air, no water'
		}),
		...nail('nA', 200, 150, 150, 10),
		...nail('nB', 400, 186, 116, 10),
		...nail('nC', 600, 150, 120, 10),
		oilL: text(470, 172, 'oil', { size: 15, anchor: 'start', tone: 'given' }),
		dryL: text(670, 300, 'drying agent', { size: 15, anchor: 'start', tone: 'muted' })
	};
	if (revealed) {
		Object.assign(out, rustOn('rA', 200, [200, 250], 10));
		out.tick = text(200, 385, '✓ rusted', { size: 18, tone: 'accent' });
		out.noB = text(400, 385, 'shiny', { size: 18, tone: 'muted' });
		out.noC = text(600, 385, 'shiny', { size: 18, tone: 'muted' });
	}
	return out;
}

// ── Step 3: particles ───────────────────────────────────────────────────────
function atom(id: string, x: number, y: number, sym: string, tone: Tone): Entities {
	return {
		[`${id}c`]: circle(x, y, 18, { tone }),
		[`${id}t`]: text(x, y + 1, sym, { size: 15, tone })
	};
}

function rustParticles(): Entities {
	let out: Entities = {};
	const add = (e: Entities) => (out = { ...out, ...e });
	[
		[80, 130],
		[125, 130],
		[80, 180],
		[125, 180]
	].forEach(([x, y], i) => add(atom(`fe${i}`, x!, y!, 'Fe', 'muted')));
	[110, 170, 230].forEach((y, i) => {
		add(atom(`oa${i}`, 240, y, 'O', 'error'));
		add(atom(`ob${i}`, 278, y, 'O', 'error'));
	});
	[130, 200].forEach((y, u) => {
		['O', 'Fe', 'O', 'Fe', 'O'].forEach((s, k) =>
			add(atom(`u${u}${k}`, 470 + 40 * k, y, s, s === 'O' ? 'error' : 'muted'))
		);
	});
	return {
		...out,
		plus: text(180, 160, '+', { size: 26 }),
		arrow: segment(320, 165, 420, 165, { arrow: 'end', width: 3 }),
		feL: text(102, 230, 'iron', { size: 17 }),
		oL: text(259, 275, 'oxygen', { size: 17 }),
		oxL: text(550, 250, 'iron oxide', { size: 17 }),
		eq: text(400, 330, '$\\ce{4Fe + 3O2 -> 2Fe2O3}$', { size: 26, tone: 'result' }),
		hyd: text(400, 385, 'with water trapped in it: rust, $\\ce{Fe2O3.xH2O}$', { size: 19 })
	};
}

// ── Step 4: mass bars ───────────────────────────────────────────────────────
const G = 30; // units per gram

function massScene(): Entities {
	return {
		ironB: rect(60, 120, 7 * G, 44, { tone: 'muted', fill: 0.6, width: 2 }),
		ironL: text(60, 98, 'iron nail: 7.0 g', { size: 18, anchor: 'start' }),
		rustB1: rect(60, 250, 7 * G, 44, { tone: 'muted', fill: 0.6, width: 2 }),
		rustB2: rect(60 + 7 * G, 250, 3 * G, 44, { tone: 'accent', fill: 0.7, width: 2 }),
		rustL: text(60, 228, 'rust: 10.0 g', { size: 18, anchor: 'start' }),
		oxL: text(60 + 8.5 * G, 320, 'oxygen 3.0 g', { size: 16, tone: 'accent' }),
		work: panel(
			450,
			100,
			320,
			[
				'Iron oxide is 69.9 % iron',
				'So 7.0 g of iron makes',
				'7.0 ÷ 0.699 = 10.0 g',
				'Oxygen gained: 3.0 g'
			],
			{ title: 'Mass of the rust', size: 18, highlight: 3 }
		)
	};
}

// ── Step 5: coatings ────────────────────────────────────────────────────────
type Coat = 'paint' | 'paintS' | 'zinc' | 'zincS';
const COATS: Record<
	Coat,
	{ zinc: boolean; scratched: boolean; verdict: string; why: string; protect: string }
> = {
	paint: {
		zinc: false,
		scratched: false,
		verdict: 'No rust',
		why: 'Paint keeps air and water away from the iron',
		protect: 'paint'
	},
	paintS: {
		zinc: false,
		scratched: true,
		verdict: 'Rust at the scratch',
		why: 'Bare iron meets air and water, and rust creeps under the paint',
		protect: 'scratched paint'
	},
	zinc: {
		zinc: true,
		scratched: false,
		verdict: 'No rust',
		why: 'Zinc keeps air and water away from the iron',
		protect: 'zinc coat'
	},
	zincS: {
		zinc: true,
		scratched: true,
		verdict: 'Still no rust',
		why: 'The zinc around the scratch corrodes instead of the iron',
		protect: 'scratched zinc'
	}
};

function coatScene(k: Coat) {
	const c = COATS[k];
	const tone: Tone = c.zinc ? 'teal' : 'blue';
	const gap = c.scratched ? 20 : 0;
	const entities: Entities = {
		sheet: rect(100, 250, 600, 50, { tone: 'muted', fill: 0.55, width: 2 }),
		ironL: text(200, 276, 'iron', { size: 18 }),
		coatA: rect(100, 236, 300 - gap, 14, { tone, fill: 0.8, width: 0 }),
		coatB: rect(400 + gap, 236, 300 - gap, 14, { tone, fill: 0.8, width: 0 }),
		coatL: text(100, 222, c.zinc ? 'zinc coat (galvanised iron)' : 'paint', {
			size: 17,
			anchor: 'start',
			tone
		}),
		drop: circle(560, 205, 24, { tone: 'blue' }),
		dropL: text(600, 205, 'water', { size: 16, anchor: 'start', tone: 'blue' }),
		verdict: text(400, 355, c.verdict, { size: 24, tone: k === 'paintS' ? 'error' : 'result' }),
		why: text(400, 395, c.why, { size: 17, bold: false })
	};
	if (k === 'paintS') {
		entities.rust = rect(355, 250, 90, 22, { tone: 'accent', fill: 0.85, width: 0 });
		entities.rustL = text(400, 140, 'rust creeps under the paint', { size: 17, tone: 'accent' });
		entities.rustP = segment(400, 152, 400, 244, { width: 2, tone: 'accent' });
	}
	if (k === 'zincS') {
		entities.thin = rect(360, 242, 20, 8, { tone: 'teal', fill: 0.3, width: 0 });
		entities.thinB = rect(420, 242, 20, 8, { tone: 'teal', fill: 0.3, width: 0 });
		entities.rustL = text(400, 140, 'zinc corrodes instead', { size: 17, tone: 'teal' });
		entities.rustP = segment(400, 152, 400, 228, { width: 2, tone: 'teal' });
	}
	return {
		scene: { entities },
		metrics: { needs: 'oxygen and water', mass: '7.0 g → 10.0 g', protect: c.protect }
	};
}

// ── Step 6: sacrificial protection ──────────────────────────────────────────
function shipScene(): Entities {
	return {
		mg: card(150, 140, 'magnesium (Mg)', { w: 190, h: 38, size: 16 }),
		zn: card(150, 200, 'zinc (Zn)', { w: 190, h: 38, size: 16, tone: 'teal' }),
		fe: card(150, 260, 'iron (Fe)', { w: 190, h: 38, size: 16 }),
		up: segment(265, 270, 265, 130, { arrow: 'end', width: 3, tone: 'accent' }),
		upL1: text(150, 315, 'higher = gives up', { size: 16, tone: 'accent' }),
		upL2: text(150, 338, 'electrons more easily', { size: 16, tone: 'accent' }),
		hull: polygon([380, 110, 760, 110, 760, 330, 470, 330], {
			tone: 'muted',
			fill: 0.5,
			width: 2.5
		}),
		sea: rect(360, 200, 410, 160, { tone: 'blue', fill: 0.18, width: 0 }),
		b1: rect(520, 280, 40, 24, { tone: 'teal', fill: 0.85, width: 2 }),
		b2: rect(600, 280, 40, 24, { tone: 'teal', fill: 0.85, width: 2 }),
		b3: rect(680, 280, 40, 24, { tone: 'teal', fill: 0.85, width: 2 }),
		hullL: text(600, 150, 'steel ship', { size: 18 }),
		blkL: text(620, 245, 'magnesium blocks', { size: 16, tone: 'teal' }),
		seaL: text(420, 345, 'sea', { size: 16, tone: 'blue' }),
		note: text(400, 405, 'The more reactive metal is sacrificed; the iron is saved.', {
			size: 18,
			tone: 'result'
		})
	};
}

// ── Step 7: other metals ────────────────────────────────────────────────────
function othersScene(): Entities {
	const cols: [string, Tone, number, string[]][] = [
		['silver', 'ink', 0.75, ['turns black', 'silver sulfide', 'wipes off with polish']],
		['copper', 'teal', 0.75, ['turns green', 'copper carbonate', 'old domes, statues']],
		['aluminium', 'muted', 0.25, ['thin oxide skin', 'sticks tight', 'protects the metal']]
	];
	const out: Entities = {};
	cols.forEach(([name, tone, fill, lines], i) => {
		const x = 150 + 250 * i;
		out[`n${i}`] = text(x, 70, name, { size: 20 });
		out[`s${i}`] = rect(x - 70, 95, 140, 90, { fill, width: 2, tone });
		lines.forEach((l, k) => {
			out[`l${i}${k}`] = text(x, 225 + 30 * k, l, { size: 17, bold: k === 0 });
		});
	});
	out.note = text(400, 380, 'Rust flakes off; aluminium oxide stays put.', {
		size: 20,
		tone: 'result'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'rusting-and-corrosion',
	title: 'Rusting and how to stop it',
	summary:
		'A new bicycle left out in the monsoon rusts in weeks, but Delhi’s iron pillar has stood for about 1600 years. Find out what iron needs to rust, and how paint, oil and zinc stop it.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['reactivity-series'],
	metrics: [
		{ key: 'needs', label: 'Rusting needs' },
		{ key: 'mass', label: 'Mass change' },
		{ key: 'protect', label: 'Protection' }
	],
	goals: [
		{ text: 'Show that iron needs both oxygen (air) and water to rust', step: 2 },
		{ text: 'Describe rust as hydrated iron oxide, made when iron is oxidised', step: 3 },
		{ text: 'Explain why a rusted nail is heavier, and work out the mass of rust', step: 4 },
		{
			text: 'Explain how barriers and a more reactive metal (sacrificial protection) stop rusting',
			step: 6
		},
		{ text: 'Compare rusting with the corrosion of other metals', step: 7 }
	],
	steps: [
		{
			short: 'The monsoon bike',
			chapter: 'problem',
			title: 'What makes iron rust?',
			body: [
				'Leave a new bicycle out in the monsoon and its chain soon turns orange and crumbly. An iron nail left outside does the same.',
				'Yet the iron pillar in Delhi has stood outdoors for about <b>1600 years</b> with hardly any rust. What exactly does iron need to rust? And how can we stop it?'
			],
			callout: {
				kind: 'concept',
				text: 'Rusting is the corrosion of iron. Corrosion means a metal slowly being eaten away by the air, water or chemicals around it.'
			},
			changes: ['+ a new nail', '+ the same nail, rusty, after a month', '+ the question'],
			metrics: { needs: '?', mass: '?', protect: '?' },
			scene: {
				entities: {
					...nail('n1', 220, 90, 220, 16),
					...nail('n2', 580, 90, 220, 16),
					...rustOn('r', 580, [130, 190, 250], 16),
					flake1: rect(560, 335, 12, 8, { tone: 'accent', fill: 0.85, width: 0 }),
					flake2: rect(595, 340, 10, 7, { tone: 'accent', fill: 0.85, width: 0 }),
					l1: text(220, 360, 'new nail', { size: 18 }),
					l2: text(580, 365, 'after a month in the rain', { size: 18 }),
					arr: segment(300, 200, 500, 200, { arrow: 'end', width: 3, tone: 'muted' }),
					arrL: text(400, 180, '1 month', { size: 17, tone: 'muted' }),
					q: text(400, 412, 'What does iron need to rust? How can we stop it?', {
						size: 21,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'Three tubes',
			chapter: 'predict',
			title: 'Which nails rust?',
			body: [
				'Set up three tubes with an iron nail in each and leave them for a week. Tube A has air and water. Tube B has water but no air. Tube C has air but no water.'
			],
			revealBody: [
				'Only the nail in <b>tube A</b> rusts. Water alone doesn’t do it, and air alone doesn’t do it. Iron needs <b>both oxygen and water</b> to rust.',
				'That is why iron rusts fastest in wet, rainy places, and even faster near the sea, because salt speeds it up.'
			],
			callout: {
				kind: 'tip',
				text: 'How the tubes work: boiling drives the air out of the water, and the oil stops air dissolving back in. In C, calcium chloride soaks up every trace of water vapour.'
			},
			changes: ['− the two nails', '+ three tubes with nails', '~ (after you answer) nail A rusts'],
			metrics: { needs: '?', mass: '?', protect: '?' },
			predict: {
				question: 'After a week, which nails have rusted?',
				choices: [
					{
						text: 'All three: iron always rusts',
						hint: 'Look at what each tube is missing. If iron always rusted, keeping it dry and sealed couldn’t help, but it does.'
					},
					{ text: 'Only A', correct: true },
					{
						text: 'A and B: water is enough',
						hint: 'Tube B has water but no air, and its nail stays shiny.'
					},
					{
						text: 'A and C: air is enough',
						hint: 'Tube C has air but no water, and its nail stays shiny.'
					}
				]
			},
			scene: { entities: tubes(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: tubes(true) },
							metrics: { needs: 'oxygen and water', mass: '?', protect: '?' }
						}
					: {}
		},
		{
			short: 'What rust is',
			chapter: 'insight',
			title: 'Rust is iron that has joined with oxygen',
			body: [
				'Rust is not dirt stuck on the iron. It is a <b>new substance</b> made from the iron itself: iron atoms join with oxygen atoms to make iron oxide, with some water trapped in it. Chemists call it hydrated iron oxide.',
				'The iron gains oxygen, so it is <b>oxidised</b>. Rusting is the reverse of what a blast furnace does: the iron is turning back into the iron oxide it was made from.'
			],
			callout: {
				kind: 'insight',
				text: 'Rust is crumbly and flakes off. That leaves fresh iron underneath open to the air and water, so it keeps on rusting.'
			},
			changes: ['− tubes', '+ iron and oxygen particles making iron oxide', '+ the equation'],
			metrics: { needs: 'oxygen and water', mass: '?', protect: '?' },
			scene: { entities: rustParticles() }
		},
		{
			short: 'Heavier, not lighter',
			chapter: 'derive',
			title: 'A rusting nail gains mass',
			body: [
				'Rust looks as if it eats the iron away, so you might expect a rusty nail to get lighter. But every iron atom stays, and oxygen atoms from the air <b>join on</b>. So the mass goes up.',
				'In the last lesson you found that iron oxide is 69.9 % iron. So 7.0 g of iron is 69.9 % of the iron oxide it becomes: 7.0 ÷ 0.699 = <b>10.0 g</b>. The extra 3.0 g is oxygen taken from the air.'
			],
			callout: {
				kind: 'warn',
				text: 'Rusting does not make iron vanish. The nail gets heavier, because it gains oxygen. (The water trapped in rust adds even more.)'
			},
			changes: ['− particles', '+ bars: 7.0 g of iron and 10.0 g of rust', '+ the working'],
			metrics: { needs: 'oxygen and water', mass: '7.0 g → 10.0 g', protect: '?' },
			scene: { entities: massScene() }
		},
		{
			short: 'Coat it',
			chapter: 'explore',
			title: 'Paint, or a coat of zinc?',
			body: [
				'The simplest way to stop rust is a <b>barrier</b>: paint, oil, grease or plastic keeps air and water away from the iron. Switch between the cases.',
				'Scratch the paint and the bare iron rusts. But scratch a coat of zinc, called <b>galvanising</b>, and the iron still doesn’t rust. Something different is going on with zinc.'
			],
			callout: {
				kind: 'tip',
				text: 'Bicycle chains are oiled, gates are painted, and dustbins and roofing sheets are galvanised.'
			},
			changes: [
				'− bars and working',
				'+ cross-section of coated iron with a water drop',
				'+ switch: paint, scratched paint, zinc, scratched zinc'
			],
			metrics: coatScene('paint').metrics,
			interact: {
				kind: 'toggle',
				key: 'coat',
				label: 'Coating',
				value: 'paint',
				options: [
					{ value: 'paint', label: 'Paint' },
					{ value: 'paintS', label: 'Paint, scratched' },
					{ value: 'zinc', label: 'Zinc coat' },
					{ value: 'zincS', label: 'Zinc, scratched' }
				]
			},
			scene: coatScene('paint').scene,
			live: (v) => {
				const k = String(v.coat);
				return coatScene(k === 'paintS' || k === 'zinc' || k === 'zincS' ? k : 'paint');
			}
		},
		{
			short: 'Zinc goes first',
			chapter: 'derive',
			title: 'A more reactive metal corrodes instead of iron',
			body: [
				'Look at the reactivity series. Zinc is <b>above</b> iron, so it gives up its electrons more easily. Where the zinc and iron touch in wet air, the zinc corrodes first, and the iron is left alone.',
				'This is called <b>sacrificial protection</b>: the zinc is sacrificed to save the iron. Ships and steel pipes in the ground use blocks of magnesium or zinc in the same way, and the blocks are replaced when they have worn away.'
			],
			callout: {
				kind: 'insight',
				text: 'It only works with a metal above iron. A coat of tin or copper, which are below iron, helps only while it is unbroken.'
			},
			changes: [
				'− coated sheet',
				'+ Mg, Zn, Fe from the series',
				'+ ship hull with magnesium blocks'
			],
			metrics: { needs: 'oxygen and water', mass: '7.0 g → 10.0 g', protect: 'sacrificial metal' },
			scene: { entities: shipScene() }
		},
		{
			short: 'Other metals',
			chapter: 'insight',
			title: 'Other metals corrode too, but not always badly',
			body: [
				'Corrosion happens to other metals too. Silver goes black in air that holds traces of sulfur. Copper roofs and statues slowly turn green.',
				'Aluminium is <b>above</b> iron in the series, so you might expect it to corrode faster. But it is quickly covered by a thin, tough skin of aluminium oxide that <b>sticks tight</b> and seals the metal underneath. The Delhi pillar is protected in a similar way: its iron grew a thin, tight skin instead of flaky rust.'
			],
			callout: {
				kind: 'warn',
				text: 'A more reactive metal doesn’t always corrode away faster. What matters is whether its oxide flakes off, like rust, or stays stuck on, like aluminium oxide.'
			},
			changes: ['− ship', '+ silver, copper and aluminium side by side'],
			metrics: {
				needs: 'oxygen and water (for iron)',
				mass: '7.0 g → 10.0 g',
				protect: 'oxide skin (aluminium)'
			},
			scene: { entities: othersScene() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Iron rusts only when it has <b>both oxygen and water</b>; salt speeds it up.</li><li>Rust is hydrated iron oxide: the iron is oxidised, $\\ce{4Fe + 3O2 -> 2Fe2O3}$, with water trapped in it.</li><li>A rusting nail gets <b>heavier</b>: 7.0 g of iron becomes about 10.0 g of iron oxide.</li><li>Barriers (paint, oil, grease, plastic) keep air and water out, but fail at a scratch.</li><li>A more reactive metal (zinc, magnesium) corrodes instead of iron: <b>sacrificial protection</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: alloys. Mixing iron with a little carbon or chromium makes steel, which is stronger, and stainless steel, which hardly rusts at all.'
			},
			changes: ['− the three metals', '+ the summary panel'],
			metrics: {
				needs: 'oxygen and water',
				mass: '7.0 g → 10.0 g',
				protect: 'barrier or sacrificial'
			},
			scene: {
				entities: {
					sum: panel(
						120,
						70,
						560,
						[
							'Iron + oxygen + water → rust',
							'Rust is hydrated iron oxide',
							'Rusting adds mass: 7.0 g → 10.0 g',
							'Barriers: paint, oil, grease',
							'Sacrificial: zinc or magnesium'
						],
						{ title: 'Rusting', size: 19 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where would an iron nail rust fastest?',
			choices: [
				{ text: 'In a dry, sealed jar of air' },
				{ text: 'In boiled water under a layer of oil' },
				{ text: 'In salty sea water open to the air', correct: true },
				{ text: 'Coated in grease' }
			],
			explain:
				'Rusting needs both oxygen and water, and salt speeds it up. The other three keep out water, air or both.'
		},
		{
			kind: 'choice',
			question:
				'A galvanised (zinc-coated) iron bucket is scratched, yet the bare iron does not rust. Why?',
			choices: [
				{ text: 'The zinc is more reactive, so it corrodes instead of the iron', correct: true },
				{ text: 'Zinc makes iron unable to react with anything' },
				{ text: 'The scratch is too small for water to get in' },
				{ text: 'Zinc turns the iron into stainless steel' }
			],
			explain:
				'Zinc is above iron in the series, so it gives up its electrons first. This is sacrificial protection.'
		}
	]
};

export default lesson;
