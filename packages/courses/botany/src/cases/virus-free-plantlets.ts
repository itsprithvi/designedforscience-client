import type { Entity } from '@dfs/engine';
import { microbe, plant } from '@dfs/kit-bio-2d';
import { chart, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 11.
 * Facts:
 * - Potato is planted from tubers, banana from suckers, so a virus in the
 *   parent passes to every new plant (lesson tissue-culture). Potato virus Y
 *   and potato leafroll virus, and banana bunchy top virus, are spread
 *   between plants by aphids.
 * - Viruses are copied only in living cells (lesson viruses-on-the-edge);
 *   plant viruses move cell to cell through plasmodesmata and long distances
 *   in the phloem.
 * - The apical meristem is usually virus-free: it has no vascular tissue
 *   yet, so the virus must creep cell to cell while the tip grows away; the
 *   plant's RNA-silencing defence is also active there. Shoot tips of about
 *   0.1–0.3 mm (the dome with one or two leaf primordia) are typical; smaller
 *   tips are more often virus-free but survive less often. Heat treatment
 *   (thermotherapy, e.g. about 37 °C for some weeks) before cutting raises
 *   the success rate (Frontiers in Plant Science 2022, 13:878733; potato
 *   PVY studies).
 * - Testing: antibody tests (ELISA) and PCR. Multiplication: ×3 per 4-week
 *   round, 3^n (lesson tissue-culture); 12 rounds = 531,441.
 *
 * Slider model, labelled illustrative in the scene (not measured values):
 * virus-free % = 95·e^(−2.5(s − 0.1)), survival % = 100(1 − e^(−4(s − 0.02))),
 * useful % = their product / 100. At 0.1 mm: 95, 27, 26. 0.3 mm: 58, 67, 39.
 * 1.0 mm: 10, 98, 10.
 *
 * The shoot tip, tubers, jars and aphid are built from generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

function blob(x: number, y: number, rx: number, ry: number, tone: T, fill = 0.35): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * Math.PI * 2;
		pts.push(Math.round(x + Math.cos(a) * rx), Math.round(y + Math.sin(a) * ry));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A shoot tip cut lengthways: the dome, leaf primordia, vascular strands, virus dots. */
function shootTip(virus: boolean, cut: number): Entities {
	const out: Entities = {
		dome: polygon([330, 230, 345, 175, 400, 150, 455, 175, 470, 230], {
			tone: 'result',
			fill: 0.25,
			width: 2
		}),
		body: polygon([270, 420, 290, 230, 510, 230, 530, 420], {
			tone: 'result',
			fill: 0.12,
			width: 2,
			open: true
		}),
		p1: polygon([328, 236, 312, 195, 314, 160, 338, 195, 346, 232], {
			tone: 'result',
			fill: 0.3,
			width: 1.5
		}),
		p2: polygon([472, 236, 488, 195, 486, 160, 462, 195, 454, 232], {
			tone: 'result',
			fill: 0.3,
			width: 1.5
		}),
		v1: segment(360, 420, 365, 270, { tone: 'blue', width: 4 }),
		v2: segment(440, 420, 435, 270, { tone: 'blue', width: 4 }),
		ph1: segment(350, 420, 355, 280, { tone: 'given', width: 3 }),
		ph2: segment(450, 420, 445, 280, { tone: 'given', width: 3 }),
		domeL: segment(420, 160, 540, 90, { tone: 'muted', width: 1.2 }),
		domeT: text(545, 85, 'apical meristem (dome)', { size: 15, tone: 'result', anchor: 'start' }),
		domeT2: text(545, 108, 'dividing cells only', { size: 14, anchor: 'start', bold: false }),
		vL: segment(440, 330, 552, 330, { tone: 'muted', width: 1.2 }),
		vT: text(558, 320, 'xylem (blue) and phloem', { size: 15, anchor: 'start' }),
		vT2: text(558, 343, '(amber) stop below the tip', { size: 15, anchor: 'start' }),
		pT: text(160, 150, 'leaf primordium', { size: 15, tone: 'result' }),
		pL: segment(200, 160, 310, 180, { tone: 'muted', width: 1.2 })
	};
	if (virus) {
		const spots: [number, number][] = [
			[330, 400],
			[380, 395],
			[420, 405],
			[470, 398],
			[310, 360],
			[360, 350],
			[445, 355],
			[490, 365],
			[330, 320],
			[400, 330],
			[470, 318],
			[350, 285],
			[420, 290],
			[460, 270],
			[320, 260],
			[390, 250]
		];
		spots.forEach(
			([x, y], i) => (out[`v${i}x`] = circle(x, y, 5, { tone: 'error', filled: true }))
		);
		out.virT = text(140, 330, 'virus particles', { size: 15, tone: 'error' });
		out.virT2 = text(140, 354, 'thin out towards the tip', {
			size: 14,
			tone: 'error',
			bold: false
		});
	}
	if (cut > 0)
		out.cut = {
			...rect(300, 140, 200, 60 + 40 * cut, { tone: 'unknown', fill: 0, width: 2.5, dashed: true })
		};
	return out;
}

function jar(id: string, x: number, y: number, label: string, shoot: boolean): Entities {
	return {
		[`${id}J`]: rect(x - 35, y - 70, 70, 100, { tone: 'muted', fill: 0.05, width: 2 }),
		[`${id}M`]: rect(x - 35, y, 70, 30, { tone: 'given', fill: 0.35, width: 1 }),
		[`${id}S`]: { ...segment(x, y, x, y - 45, { tone: 'result', width: 4 }), alpha: shoot ? 1 : 0 },
		[`${id}L`]: { ...blob(x - 12, y - 45, 12, 6, 'result', 0.5), alpha: shoot ? 1 : 0 },
		[`${id}T`]: text(x, y + 55, label, { size: 14 })
	};
}

// ── Step 4: tip size ───────────────────────────────────────────────────────
function tipSize(sz: number) {
	const vf = Math.round(95 * Math.exp(-2.5 * (sz - 0.1)));
	const sv = Math.round(100 * (1 - Math.exp(-4 * (sz - 0.02))));
	const both = Math.round((vf * sv) / 100);
	return {
		scene: {
			entities: {
				bars: chart(90, 90, 380, 260, ['survives', 'virus-free', 'both'], [[sv, vf, both]], {
					catTones: ['result', 'blue', 'unknown'],
					max: 110,
					ticks: 25,
					values: true,
					yLabel: 'tips that… (%)'
				}),
				info: panel(
					510,
					90,
					260,
					[`tip cut: ${sz.toFixed(1)} mm`, 'smaller: cleaner', 'bigger: tougher'],
					{
						title: 'The trade-off',
						size: 17,
						highlight: 0
					}
				),
				note: text(640, 300, 'an illustrative trend,', { size: 14, tone: 'muted' }),
				note2: text(640, 324, 'not measured values', { size: 14, tone: 'muted' })
			}
		},
		metrics: { tip: `${sz.toFixed(1)} mm`, clean: `${both} % of tips` }
	};
}

const study: CaseStudyInput = {
	category: 'farm',
	uses: ['tissue-culture', 'viruses-on-the-edge'],
	lesson: {
		id: 'virus-free-plantlets',
		title: 'How labs grow virus-free potato and banana plants',
		summary:
			'A potato carries its viruses into every tuber it makes. Yet labs can raise clean plants from an infected one. See why the very tip of a shoot escapes the virus, and how one speck becomes thousands of plants.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'tip', label: 'Tip cut' },
			{ key: 'clean', label: 'Clean plants' }
		],
		steps: [
			{
				short: 'Sick seed potatoes',
				chapter: 'problem',
				title: 'Clean plants from a sick one?',
				body: [
					'Potatoes are planted from tubers, not true seeds. If a plant carries a virus such as <b>potato virus Y</b> or <b>potato leafroll virus</b>, every tuber it makes carries it too, and so does every plant grown from them. Yields fall season after season. Bananas, grown from suckers, have the same problem with <b>banana bunchy top virus</b>.',
					'No farm spray cures a plant of a virus. Yet labs sell virus-free potato and banana plants raised from infected ones. <b>Where in a sick plant is there anything clean to start from?</b>'
				],
				changes: ['+ an infected potato plant and its tubers'],
				metrics: { tip: '?', clean: '?' },
				scene: {
					entities: {
						p: plant(220, 200, 'dicot', { s: 0.6, flower: false }),
						t1: blob(160, 345, 30, 20, 'given', 0.45),
						t2: blob(240, 360, 26, 18, 'given', 0.45),
						t3: blob(300, 340, 22, 16, 'given', 0.45),
						tT: text(230, 405, 'every tuber carries the virus', { size: 15, tone: 'error' }),
						q: panel(
							450,
							110,
							320,
							['plant: infected', 'tubers: infected', 'a clean starting point: ?'],
							{
								title: 'What we have',
								size: 17,
								highlight: 2
							}
						)
					}
				}
			},
			{
				short: 'How viruses travel',
				chapter: 'insight',
				title: 'A virus moves with the plant’s own traffic',
				body: [
					'A virus is genes in a protein coat. It does nothing outside a cell; inside one, the cell’s own machinery copies it. From an infected cell it moves to the next through the <b>plasmodesmata</b>, the channels that join plant cells, and it travels long distances in the <b>phloem</b>, along with the sugar.',
					'So it reaches the leaves, stems and the tubers that the phloem fills with starch. Between plants, <b>aphids</b> carry it: they suck sap from a sick plant and inject the virus into the next.'
				],
				changes: ['− the tubers', '+ a virus particle', '+ the routes it takes'],
				metrics: { tip: '?', clean: '?' },
				scene: {
					entities: {
						p: plant(220, 210, 'dicot', { s: 0.6, flower: false, arrows: ['sugar'] }),
						v: microbe(560, 110, 'virus', { s: 0.5 }),
						vT: text(560, 185, 'a virus: genes in a protein coat', { size: 15 }),
						r: panel(
							430,
							220,
							340,
							[
								'cell to cell: plasmodesmata',
								'far: in the phloem, with sugar',
								'plant to plant: aphids'
							],
							{
								title: 'How it spreads',
								size: 16,
								highlight: 1
							}
						)
					}
				}
			},
			{
				short: 'The clean tip',
				chapter: 'insight',
				title: 'The very tip of the shoot runs ahead of the virus',
				body: [
					'At the tip of every shoot is the <b>apical meristem</b>, a dome of dividing cells about a tenth of a millimetre across. It has no xylem or phloem yet: they form only further down. So the virus cannot ride the phloem into it; it must creep cell to cell, while the tip keeps dividing and growing away.',
					'The plant’s own defences against viruses are also strong there. So the dome and the youngest leaf beginnings (<b>primordia</b>) are usually free of virus, even in a sick plant.'
				],
				changes: [
					'− the whole plant',
					'+ a shoot tip cut lengthways',
					'+ virus particles, thinning towards the tip'
				],
				metrics: { tip: 'about 0.1 mm dome', clean: '?' },
				scene: { entities: shootTip(true, 0) }
			},
			{
				short: 'How small to cut',
				chapter: 'explore',
				title: 'Cut small for clean, big enough to live',
				body: [
					'Under a microscope, in sterile air, a technician cuts out the tip. Drag the slider to change its size. A tiny tip is more often virus-free but often dies; a larger one survives but may carry virus.',
					'Labs usually take about 0.1–0.3 mm: the dome with one or two primordia. Keeping the plant warm, at about 37 °C, for some weeks before cutting slows the virus and helps larger tips come out clean.'
				],
				changes: [
					'− the shoot tip',
					'+ slider: size of the tip cut',
					'+ how many tips survive and are clean'
				],
				metrics: tipSize(0.3).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 's', label: 'Tip size (mm)', min: 0.1, max: 1, step: 0.1, value: 0.3 }]
				},
				scene: tipSize(0.3).scene,
				live: (v) => tipSize(Number(v.s))
			},
			{
				short: 'Grow, test, multiply',
				chapter: 'derive',
				title: 'Grow it, test it, then make thousands',
				body: [
					'The tip goes onto sterile <b>MS medium</b>: salts, sucrose, vitamins and agar. Plenty of <b>cytokinin</b> makes it grow shoots; later, more <b>auxin</b> makes the shoots root. Each new plantlet is then <b>tested</b> for the virus, with antibody tests (ELISA) or PCR. Only clean ones go on.',
					'Then <b>micropropagation</b>: if every 4 weeks each shoot is cut into 3, one clean shoot gives $3^n$ after n rounds. After 12 rounds, about a year, that is $3^{12} = 531{,}441$ shoots, all copies of a tested, clean plant.'
				],
				changes: ['− the chart', '+ jars: tip, shoots, roots', '+ the multiplication'],
				metrics: { tip: '0.1–0.3 mm', clean: '531,441 shoots in a year' },
				scene: {
					entities: {
						...jar('j1', 110, 160, 'tip on medium', false),
						...jar('j2', 250, 160, 'shoots: cytokinin', true),
						...jar('j3', 390, 160, 'roots: auxin', true),
						root3: segment(390, 175, 380, 188, { tone: 'muted', width: 2 }),
						a1: segment(150, 110, 210, 110, { tone: 'muted', width: 2, arrow: 'end' }),
						a2: segment(290, 110, 350, 110, { tone: 'muted', width: 2, arrow: 'end' }),
						test: text(250, 290, 'every plantlet tested: ELISA or PCR', {
							size: 15,
							tone: 'unknown'
						}),
						mult: panel(
							470,
							90,
							300,
							['each round: × 3', 'after n rounds: $3^n$', '12 rounds: $3^{12} = 531{,}441$'],
							{ title: 'From one clean shoot', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Clean, not immune',
				chapter: 'insight',
				title: 'Keeping them clean in the field',
				body: [
					'The plantlets are hardened in a greenhouse and grown into the first virus-free tubers or banana plants. Farmers buy these as clean planting material.',
					'Over seasons in the field, aphids bring the viruses back. So seed potatoes are grown where or when aphids are few, such as cool hills or the winter months of the north Indian plains, and fields are checked and fresh stock bought every few years.'
				],
				callout: {
					kind: 'warn',
					text: 'Virus-free does not mean virus-resistant. A plant from meristem culture has the same genes as its sick parent: it has lost the virus, not gained any defence, and one aphid can infect it again.'
				},
				changes: ['− the jars', '+ a clean plant in the field, and an aphid'],
				metrics: { tip: '0.1–0.3 mm', clean: 'clean until reinfected' },
				scene: {
					entities: {
						p: plant(260, 215, 'dicot', { s: 0.65, flower: false }),
						pT: text(260, 420, 'a virus-free plant', { size: 15, tone: 'result' }),
						aphid: blob(520, 150, 22, 13, 'result', 0.6),
						aL1: segment(505, 160, 495, 175, { tone: 'ink', width: 1.5 }),
						aL2: segment(520, 162, 520, 178, { tone: 'ink', width: 1.5 }),
						aL3: segment(535, 160, 545, 175, { tone: 'ink', width: 1.5 }),
						aT: text(520, 110, 'an aphid from a sick field', { size: 15 }),
						to: segment(490, 165, 350, 190, {
							tone: 'error',
							width: 2.5,
							dashed: true,
							arrow: 'end'
						}),
						keep: panel(
							450,
							240,
							320,
							[
								'grow seed crops where aphids are few',
								'check fields for sick plants',
								'renew stock every few years'
							],
							{
								title: 'Keeping it clean',
								size: 15,
								lineH: 32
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
					'<ul class="takeaways"><li>A virus is copied in living cells and spreads through <b>plasmodesmata</b> and the <b>phloem</b>; tubers and suckers pass it on.</li><li>The <b>apical meristem</b> has no vascular tissue and grows ahead of the virus, so it is usually clean.</li><li>Cut 0.1–0.3 mm tips: smaller is cleaner, larger survives better.</li><li>Grow on sterile medium (cytokinin for shoots, auxin for roots), <b>test</b>, then multiply: $3^n$.</li><li>Clean is not immune: aphids can reinfect.</li><li>Botany used: tissue culture; viruses.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The trick works because the plant outgrows its own infection at one tiny spot, and every plant cell there can rebuild a whole plant.'
				},
				changes: ['− the field', '+ the shoot tip, with the cut marked', '+ the rules'],
				metrics: { tip: '0.1–0.3 mm', clean: 'tested, then multiplied' },
				scene: {
					entities: {
						...shootTip(false, 1),
						cutT: text(150, 240, 'dashed box: the tip', { size: 15, tone: 'unknown' }),
						cutT2: text(150, 264, 'that is cut out', { size: 15, tone: 'unknown' })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'A lab has one tested, virus-free banana shoot and splits every shoot into 3 at each 4-week round. How many shoots after 6 rounds?',
				answer: 729,
				unit: 'shoots',
				explain: '$3^6 = 729$: the number triples every round.'
			},
			{
				kind: 'choice',
				question: 'Why is the apical meristem of an infected plant usually free of virus?',
				choices: [
					{ text: 'Its cells have no plasmodesmata at all' },
					{
						text: 'It has no xylem or phloem yet, so the virus must creep cell to cell while the tip grows away',
						correct: true
					},
					{ text: 'Viruses cannot infect dividing cells' },
					{ text: 'The meristem is covered by a waxy cuticle' }
				],
				explain:
					'Viruses travel fast in the phloem, which ends below the dome; cell-to-cell spread is slower than the tip’s growth.'
			},
			{
				kind: 'choice',
				question:
					'A farmer plants virus-free seed potatoes next to an old field full of infected plants and aphids. What is most likely over the next seasons?',
				choices: [
					{ text: 'The new plants stay clean, because they are immune' },
					{
						text: 'Aphids carry the virus into the new plants, which become infected again',
						correct: true
					},
					{ text: 'The clean plants cure the old field' }
				],
				explain:
					'Meristem culture removes the virus but adds no resistance, so aphids can reinfect the plants.'
			}
		]
	}
};

export default study;
