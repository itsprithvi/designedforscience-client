import type { Entity } from '@dfs/engine';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 10.
 * Facts:
 * - The Sundarbans: about 10,000 km² of land and water across India and
 *   Bangladesh, roughly three-fifths in Bangladesh (UNESCO World Heritage
 *   listings 452 and 798; Britannica); widely described as the largest
 *   mangrove forest in the world. Tides flood it twice a day.
 * - Water potential (lesson water-potential): pure water 0; Ψw = Ψs + Ψp.
 *   NaCl 1 g/L = 0.0171 mol/L × about 1.86 (osmotic) × RT 2.48 L·MPa/mol at
 *   25 °C ≈ −0.079 MPa; the model uses −0.078 MPa per g/L (text: about 0.08). Seawater,
 *   about 35 g/L: about −2.7 MPa (often quoted as −2.5 to −2.8).
 * - An ordinary crop root cell: −0.6 MPa (the lesson's example value).
 *   Mangrove roots and leaves work at about −3 MPa or lower (Scholander's
 *   measurements of mangrove sap, typical value).
 * - Salt excluders (Rhizophora, Bruguiera, Ceriops) keep most salt out at
 *   the root membranes; salt secretors (Avicennia, Aegiceras) also excrete
 *   salt through leaf glands, leaving crystals on the leaves.
 * - Pneumatophores (Avicennia, Sonneratia) grow up out of the mud; air
 *   enters through lenticels. Rhizophora has stilt roots. Rhizophora seeds
 *   germinate on the parent (vivipary).
 * Slider 0–35 g/L: soil Ψ = −0.078 × salt, rounded to 0.1 MPa (35 g/L → −2.7).
 * Crop root (−0.6) balanced at 7.5 g/L; water flows out of it from 10 g/L.
 *
 * The mangrove, mud, roots and arrows are built from generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

const PER_G = 0.078;
const CROP = -0.6;
const MANGROVE = -3.0;

function blob(x: number, y: number, rx: number, ry: number, tone: T, fill = 0.3): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 24; i++) {
		const a = (i / 24) * Math.PI * 2;
		const wob = 1 + 0.08 * Math.sin(a * 5);
		pts.push(Math.round(x + Math.cos(a) * rx * wob), Math.round(y + Math.sin(a) * ry * wob));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A mangrove standing in tidal mud: trunk, crown, roots in the mud. */
function mangrove(x: number, tide: number, pneu: boolean, q = false): Entities {
	const mud = 330;
	const out: Entities = {
		mud: rect(30, mud, 740, 90, { tone: 'accent', fill: 0.22, width: 1.5 }),
		water: rect(30, mud - tide, 740, Math.max(1, tide), { tone: 'blue', fill: 0.15, width: 0 }),
		trunk: rect(x - 10, 170, 20, mud - 170, { tone: 'accent', fill: 0.35, width: 1.5 }),
		crown: blob(x, 130, 120, 70, 'result', 0.3),
		cable1: polygon([x, mud + 10, x - 120, mud + 30, x - 260, mud + 40], {
			tone: 'muted',
			open: true,
			width: 4
		}),
		cable2: polygon([x, mud + 10, x + 120, mud + 30, x + 260, mud + 40], {
			tone: 'muted',
			open: true,
			width: 4
		})
	};
	[-230, -180, -130, -80, 80, 130, 180, 230].forEach((dx, i) => {
		const base = mud + 30 + Math.abs(dx) * 0.03;
		out[`pn${i}`] = {
			...segment(x + dx, base, x + dx, mud - 40, { tone: 'muted', width: 5 }),
			alpha: pneu ? 1 : 0
		};
	});
	if (q) out.q = text(x + 230, 220, 'fresh water from salt water?', { size: 17, tone: 'unknown' });
	return out;
}

/** One root cell and the soil water beside it, with the flow arrow. */
function rootCell(
	id: string,
	x: number,
	label: string,
	rootPsi: number,
	soilPsi: number,
	tone: T
): Entities {
	const inward = rootPsi < soilPsi - 1e-9;
	const same = Math.abs(rootPsi - soilPsi) < 1e-9;
	return {
		[`${id}Soil`]: rect(x - 150, 150, 120, 150, { tone: 'blue', fill: 0.12, width: 1.5 }),
		[`${id}SoilT`]: text(x - 90, 320, `soil water ${soilPsi.toFixed(1)}`, {
			size: 14,
			tone: 'blue'
		}),
		[`${id}Cell`]: rect(x + 30, 150, 120, 150, { tone, fill: 0.2, width: 2.5 }),
		[`${id}CellT`]: text(x + 90, 320, `root cell ${rootPsi.toFixed(1)}`, { size: 14, tone }),
		[`${id}Head`]: text(x, 115, label, { size: 16 }),
		[`${id}Arr`]: same
			? text(x, 225, 'no net flow', { size: 14, tone: 'muted' })
			: segment(inward ? x - 25 : x + 25, 225, inward ? x + 25 : x - 25, 225, {
					tone: inward ? 'result' : 'error',
					width: 5,
					arrow: 'end'
				}),
		[`${id}Res`]: text(
			x,
			360,
			same ? 'balanced' : inward ? 'water flows in' : 'water flows out: wilts',
			{
				size: 15,
				tone: same ? 'muted' : inward ? 'result' : 'error'
			}
		)
	};
}

function salty(g: number) {
	// Rounded to 0.1 MPa, as shown, so the arrows agree with the numbers on screen.
	const soil = Math.round(-PER_G * g * 10) / 10;
	return {
		scene: {
			entities: {
				head: text(
					400,
					50,
					`soil water with ${g} g of salt per litre: Ψ = ${soil.toFixed(1)} MPa`,
					{
						size: 17
					}
				),
				...rootCell('c', 210, 'a rice or wheat root', CROP, soil, 'given'),
				...rootCell('m', 590, 'a mangrove root', MANGROVE, soil, 'result'),
				note: text(400, 405, 'Ψ in MPa; root values are typical, rounded', {
					size: 14,
					tone: 'muted'
				})
			}
		},
		metrics: {
			soil: `${soil.toFixed(1)} MPa`,
			flow:
				soil > CROP
					? 'into both'
					: soil === CROP
						? 'into the mangrove; crop balanced'
						: 'into the mangrove only'
		}
	};
}

const study: CaseStudyInput = {
	category: 'forest',
	uses: ['water-potential', 'from-soil-to-root', 'plant-respiration'],
	lesson: {
		id: 'mangrove-roots',
		title: 'How mangroves live in salt water in the Sundarbans',
		summary:
			'Sea water wilts a rice plant, yet a whole forest stands in it twice a day. Use water potential to see how mangroves still draw water in, keep out the salt, and breathe in airless mud.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'soil', label: 'Soil water Ψ' },
			{ key: 'flow', label: 'Water flows' }
		],
		steps: [
			{
				short: 'A forest in the sea',
				chapter: 'problem',
				title: 'How does a tree drink sea water?',
				body: [
					'The <b>Sundarbans</b>, across the delta of the Ganga, Brahmaputra and Meghna, is about 10,000 km² of islands, creeks and forest, roughly three-fifths in Bangladesh and the rest in India. It is often called the largest mangrove forest in the world.',
					'Twice a day the tide floods its mud with salty water. Water a rice field with that and the rice wilts. <b>How do mangrove trees get the water they need from salt water?</b>'
				],
				changes: ['+ a mangrove in tidal mud, at high tide'],
				metrics: { soil: '?', flow: '?' },
				scene: { entities: mangrove(330, 60, true, true) }
			},
			{
				short: 'Salt pulls Ψ down',
				chapter: 'derive',
				title: 'Salty water has a low water potential',
				body: [
					'Water moves from <b>higher</b> water potential to <b>lower</b>. Pure water is 0 MPa. Dissolved salt lowers the <b>solute potential</b>: each gram of salt in a litre lowers it by about 0.08 MPa. Sea water, about 35 g per litre, is roughly <b>−2.7 MPa</b>; the Sundarbans’ water, mixed with river water, is usually less salty.',
					'A rice or wheat root cell is typically near −0.6 MPa. Against sea water, the root’s Ψ is <b>higher</b>, so water flows <b>out</b> of the root, as in fertiliser burn.'
				],
				callout: {
					kind: 'warn',
					text: 'A plant standing in water can still be short of it. What decides the flow is not how wet the mud is but which side has the lower water potential.'
				},
				changes: ['− the tree', '+ a crop root cell against sea water'],
				metrics: { soil: '−2.7 MPa', flow: 'out of a crop root' },
				scene: {
					entities: {
						...rootCell('c', 250, 'a rice root in sea water', CROP, -2.7, 'given'),
						work: panel(
							470,
							110,
							300,
							[
								'pure water: Ψ = 0',
								'each g/L of salt: about −0.08',
								'sea water, 35 g/L: about −2.7',
								'crop root: about −0.6'
							],
							{ title: 'Water potential, MPa', size: 16, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Saltier and saltier',
				chapter: 'explore',
				title: 'A root lower than the sea',
				body: [
					'Mangrove roots and leaves work at water potentials of about −3 MPa or lower. They pack their cells with dissolved substances, and their leaves pull hard on the water in the xylem.',
					'Drag the slider from fresh water to sea water. The crop root loses water once the salt passes about 7.5 g per litre. The mangrove root stays lower than the soil water all the way, so water still flows <b>in</b>.'
				],
				changes: ['+ a mangrove root beside the crop root', '+ slider: salt in the soil water'],
				metrics: salty(20).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'g', label: 'Salt (g per litre)', min: 0, max: 35, step: 2.5, value: 20 }
					]
				},
				scene: salty(20).scene,
				live: (v) => salty(Number(v.g))
			},
			{
				short: 'Leave the salt out',
				chapter: 'insight',
				title: 'Let the water in, keep most of the salt out',
				body: [
					'Water alone is not enough: if all the salt came in with it, the cells would be poisoned. In the root, the <b>Casparian strip</b> of the endodermis blocks the path through the cell walls, so everything must cross a <b>membrane</b>. In mangroves such as <i>Rhizophora</i>, those membranes let water through and hold back most of the salt.',
					'Others, such as <i>Avicennia</i>, let in more salt and then push it out through <b>salt glands</b> on their leaves. On a dry day you can see salt crystals glinting on the leaves.'
				],
				changes: ['− the slider', '+ the two ways mangroves deal with salt'],
				metrics: { soil: 'about −2.7 MPa', flow: 'in, mostly without the salt' },
				scene: {
					entities: {
						endo: rect(60, 110, 300, 200, { tone: 'teal', fill: 0.12, width: 2 }),
						strip: rect(200, 110, 20, 200, { tone: 'accent', fill: 0.5, width: 1.5 }),
						stripT: text(210, 90, 'Casparian strip: walls blocked', { size: 15, tone: 'accent' }),
						w1: segment(80, 170, 300, 170, { tone: 'blue', width: 4, arrow: 'end' }),
						w1T: text(320, 170, 'water', { size: 15, tone: 'blue', anchor: 'start' }),
						s1: segment(80, 250, 185, 250, { tone: 'error', width: 4, arrow: 'end' }),
						s1T: text(130, 280, 'most salt held back', { size: 15, tone: 'error' }),
						t1: text(210, 345, 'salt excluders: $\\textit{Rhizophora}$', { size: 16 }),
						leafB: blob(590, 200, 110, 60, 'result', 0.3),
						c1: rect(560, 185, 8, 8, { tone: 'muted', fill: 0.9, width: 1 }),
						c2: rect(600, 205, 8, 8, { tone: 'muted', fill: 0.9, width: 1 }),
						c3: rect(630, 180, 8, 8, { tone: 'muted', fill: 0.9, width: 1 }),
						cT: text(590, 290, 'salt crystals from leaf glands', { size: 15, tone: 'muted' }),
						t2: text(590, 345, 'salt secretors: $\\textit{Avicennia}$', { size: 16 })
					}
				}
			},
			{
				short: 'No air in the mud',
				chapter: 'insight',
				title: 'Roots that grow up to breathe',
				body: [
					'Root cells respire all the time, and that needs oxygen. Waterlogged mud has almost none: the water fills the spaces where air would be, and microbes use up what little oxygen gets in.',
					'So <i>Avicennia</i> sends up many pencil-like roots from its buried roots: <b>pneumatophores</b>, or breathing roots. At low tide air enters through small pores (lenticels) and travels down air spaces inside to the roots in the mud.'
				],
				changes: ['+ the mangrove again, at low tide', '+ breathing roots above the mud'],
				metrics: { soil: 'about −2.7 MPa', flow: 'in' },
				scene: {
					entities: {
						...mangrove(330, 6, true),
						pL: segment(512, 296, 560, 240, { tone: 'muted', width: 1.2 }),
						pT: text(565, 230, 'pneumatophores: air in', { size: 15, anchor: 'start' }),
						cL: segment(560, 362, 606, 395, { tone: 'muted', width: 1.2 }),
						cT: text(612, 400, 'roots in airless mud', { size: 15, anchor: 'start' }),
						air: segment(560, 200, 560, 270, { tone: 'blue', width: 3, arrow: 'end' }),
						airT: text(560, 185, 'oxygen', { size: 15, tone: 'blue' })
					}
				}
			},
			{
				short: 'Born on the tree',
				chapter: 'insight',
				title: 'Seedlings that start on the parent',
				body: [
					'A seed that fell into tidal mud could be washed away or drowned before it rooted. In <i>Rhizophora</i> the seed germinates while the fruit still hangs on the tree, and grows a long, pointed seedling. This is called <b>vivipary</b>.',
					'When it drops, it may lodge in the mud and put down roots, or float on the tide to a new bank. The same forest is home to the Bengal tiger, which swims between its islands.'
				],
				changes: ['− the breathing roots', '+ a seedling hanging from the tree'],
				metrics: { soil: 'about −2.7 MPa', flow: 'in' },
				scene: {
					entities: {
						...mangrove(330, 30, false),
						twig: segment(360, 180, 380, 192, { tone: 'accent', width: 3 }),
						fruit: blob(380, 205, 10, 14, 'given', 0.5),
						seedling: rect(376, 219, 8, 90, { tone: 'result', fill: 0.5, width: 1.5 }),
						sL: segment(390, 270, 520, 250, { tone: 'muted', width: 1.2 }),
						sT: text(525, 250, 'seedling growing on the tree', { size: 15, anchor: 'start' }),
						drop: rect(600, 290, 8, 80, { tone: 'result', fill: 0.5, width: 1.5 }),
						dT: text(640, 300, 'dropped, rooting', { size: 15, anchor: 'start' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Water flows to the <b>lower</b> water potential; salty water (sea water about −2.7 MPa) draws water out of ordinary roots.</li><li>Mangroves keep their roots and leaves near −3 MPa or lower, so water still flows in.</li><li>Root membranes, behind the <b>Casparian strip</b>, hold back most salt; some species excrete the rest from leaf glands.</li><li>Airless mud: <b>pneumatophores</b> bring oxygen to roots that must respire.</li><li>Botany used: water potential; from soil to root; plant respiration.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Every trick answers one of two problems: getting water against a salty slope, and getting oxygen into drowned roots.'
				},
				changes: ['− the seedling', '+ the rules'],
				metrics: { soil: 'about −2.7 MPa', flow: 'in' },
				scene: {
					entities: {
						rules: panel(
							140,
							80,
							520,
							[
								'water flows to the lower Ψ',
								'sea water: about −2.7 MPa',
								'mangrove root: about −3 MPa or lower',
								'membranes keep most salt out; glands excrete some',
								'pneumatophores: oxygen for drowned roots'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'A mangrove root cell has a solute potential of −3.2 MPa and a pressure potential of +0.4 MPa. What is its water potential, in MPa?',
				answer: -2.8,
				tolerance: 0.01,
				unit: 'MPa',
				explain:
					'Ψw = Ψs + Ψp = −3.2 + 0.4 = −2.8 MPa, just below sea water’s −2.7, so water still flows in.'
			},
			{
				kind: 'choice',
				question: 'Why do the pneumatophores of Avicennia grow upwards, out of the mud?',
				choices: [
					{ text: 'To take in salt water at high tide' },
					{
						text: 'To take in air, because the waterlogged mud has almost no oxygen for root respiration',
						correct: true
					},
					{ text: 'To hold the tree up against the waves' },
					{ text: 'To photosynthesise, since the leaves are underwater' }
				],
				explain:
					'Root cells respire all the time; breathing roots let air in through lenticels at low tide.'
			},
			{
				kind: 'choice',
				question:
					'A gardener waters a tomato plant with water as salty as the sea. It wilts within hours. Why?',
				choices: [
					{
						text: 'The soil water’s Ψ is now lower than the root’s, so water flows out of the root',
						correct: true
					},
					{ text: 'Salt blocks the stomata' },
					{ text: 'The roots drink too much water and burst' }
				],
				explain:
					'Water moves to the lower water potential; sea water’s is far below a tomato root’s.'
			}
		]
	}
};

export default study;
