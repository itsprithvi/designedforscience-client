import type { Entity } from '@dfs/engine';
import { leaf, punnett } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 8.
 * Facts: the flesh of a mango (the fruit wall, from the ovary wall) is the
 * mother tree's own tissue, so every fruit on an Alphonso branch is Alphonso
 * whatever pollen landed; the embryo in the stone comes from an egg and a
 * pollen grain, often from another tree (mango flowers are insect-pollinated
 * and cross-pollination is common). Fruit trees grown from seed are highly
 * heterozygous. Grafting (stock + scion; softwood and veneer grafting are
 * common for mango in India) keeps the scion's genes; the stock's genes stay
 * in the roots. Gros Michel and Panama disease: lesson vegetative-propagation.
 *
 * Model (stated in the text as simplified): selfed Aa × Aa gives Aa with
 * probability 1/2; with n such genes inherited independently, the chance a
 * seedling has every one like the parent is (1/2)^n: n = 1 → 1 in 2,
 * 3 → 1 in 8, 10 → 1 in 1,024, 20 → 1 in 1,048,576.
 *
 * The mango, the trees and the graft are built from generic shapes; leaves
 * on the scion use the kit's leaf.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

function blob(x: number, y: number, rx: number, ry: number, tone: T, fill = 0.4, tilt = 0): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 24; i++) {
		const a = (i / 24) * Math.PI * 2;
		const px = Math.cos(a) * rx;
		const py = Math.sin(a) * ry;
		pts.push(
			Math.round(x + px * Math.cos(tilt) - py * Math.sin(tilt)),
			Math.round(y + px * Math.sin(tilt) + py * Math.cos(tilt))
		);
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A mango cut lengthways: flesh and the stone with its seed. */
function mango(x: number, y: number, s = 1, labels = false): Entities {
	const out: Entities = {
		flesh: blob(x, y, 70 * s, 95 * s, 'given', 0.45, 0.25),
		stone: blob(x + 4 * s, y + 2 * s, 34 * s, 62 * s, 'muted', 0.25, 0.25),
		seed: blob(x + 4 * s, y + 2 * s, 18 * s, 40 * s, 'unknown', 0.35, 0.25)
	};
	if (labels) {
		out.fL = segment(x + 60 * s, y - 50 * s, x + 150, y - 90, { tone: 'muted', width: 1.2 });
		out.fT = text(x + 155, y - 100, 'flesh: the mother tree’s own tissue', {
			size: 15,
			tone: 'given',
			anchor: 'start'
		});
		out.sL = segment(x + 10 * s, y + 20 * s, x + 150, y + 70, { tone: 'muted', width: 1.2 });
		out.sT = text(x + 155, y + 70, 'seed: egg + pollen, a new mix', {
			size: 15,
			tone: 'unknown',
			anchor: 'start'
		});
	}
	return out;
}

/** A simple tree: trunk and crown. */
function tree(id: string, x: number, y: number, s: number, tone: T, label: string): Entities {
	return {
		[`${id}Tr`]: rect(x - 9 * s, y - 10 * s, 18 * s, 90 * s, {
			tone: 'accent',
			fill: 0.35,
			width: 1.5
		}),
		[`${id}Cr`]: blob(x, y - 60 * s, 70 * s, 55 * s, tone, 0.3),
		[`${id}T`]: text(x, y + 105 * s, label, { size: 15 })
	};
}

/** A graft: seedling stock below, Alphonso scion above, bound together. */
function graft(x: number, joined: boolean): Entities {
	const gap = joined ? 0 : 40;
	return {
		soil: segment(x - 110, 380, x + 110, 380, { tone: 'accent', width: 3 }),
		stock: rect(x - 8, 260, 16, 120, { tone: 'muted', fill: 0.35, width: 2 }),
		root1: polygon([x, 380, x - 30, 405, x - 60, 420], { tone: 'muted', open: true, width: 3 }),
		root2: polygon([x, 380, x + 25, 408, x + 55, 422], { tone: 'muted', open: true, width: 3 }),
		stockT: text(x + 24, 330, 'stock: a seedling', { size: 15, tone: 'muted', anchor: 'start' }),
		stockT2: text(x + 24, 352, 'grown for its roots', {
			size: 14,
			tone: 'muted',
			bold: false,
			anchor: 'start'
		}),
		scion: rect(x - 6, 140 - gap, 12, 120, { tone: 'result', fill: 0.4, width: 2 }),
		l1: leaf(x - 26, 175 - gap, 'simple', { s: 0.22 }),
		l2: leaf(x + 26, 205 - gap, 'simple', { s: 0.22 }),
		l3: leaf(x, 115 - gap, 'simple', { s: 0.22 }),
		scionT: text(x + 50, 160, 'scion: a shoot', { size: 15, tone: 'result', anchor: 'start' }),
		scionT2: text(x + 50, 182, 'cut from an Alphonso tree', {
			size: 14,
			tone: 'result',
			bold: false,
			anchor: 'start'
		}),
		tape: {
			...rect(x - 14, 245, 28, 26, { tone: 'given', fill: 0.5, width: 1.5 }),
			alpha: joined ? 1 : 0
		},
		tapeT: {
			...text(x - 30, 258, 'bound tight', { size: 14, tone: 'given', anchor: 'end' }),
			alpha: joined ? 1 : 0
		}
	};
}

// ── Step 4: the slider ─────────────────────────────────────────────────────
function odds(n: number) {
	const k = 2 ** n;
	const kS = k.toLocaleString('en-IN');
	const dots: Entities = {};
	// 64 dots: how many in 64 seedlings match the parent (rounded to a whole dot).
	const match = Math.round(64 / k);
	for (let i = 0; i < 64; i++) {
		const x = 70 + (i % 8) * 38;
		const y = 110 + Math.floor(i / 8) * 38;
		dots[`d${i}`] = blob(x, y, 13, 13, i < match ? 'result' : 'muted', i < match ? 0.6 : 0.12);
	}
	return {
		scene: {
			entities: {
				head: text(203, 60, '64 seedlings from one tree', { size: 16 }),
				...dots,
				work: panel(
					430,
					90,
					340,
					[
						`genes where the parent is Aa: ${n}`,
						`each: ½ chance of Aa again`,
						`all ${n}: $(\\tfrac{1}{2})^{${n}}$ = 1 in ${kS}`
					],
					{ title: 'Chance a seedling matches', size: 17, highlight: 2 }
				),
				key: text(600, 330, 'green: same as the parent at every one', { size: 14, tone: 'result' }),
				key2: text(600, 356, 'a simplified model: one tree pollinating', {
					size: 14,
					tone: 'muted'
				}),
				key3: text(600, 380, 'itself, genes inherited independently', { size: 14, tone: 'muted' })
			}
		},
		metrics: { genes: String(n), chance: `1 in ${kS}` }
	};
}

const study: CaseStudyInput = {
	category: 'garden',
	uses: ['vegetative-propagation', 'monohybrid-cross'],
	lesson: {
		id: 'alphonso-clones',
		title: 'Why every Alphonso tree is a copy',
		summary:
			'Plant the stone of a perfect Alphonso and you almost never get Alphonso mangoes. See why seeds reshuffle genes, why a graft does not, and what an orchard of copies risks.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'genes', label: 'Mixed genes' },
			{ key: 'chance', label: 'Chance of a match' }
		],
		steps: [
			{
				short: 'Plant the stone?',
				chapter: 'problem',
				title: 'Will the stone grow an Alphonso tree?',
				body: [
					'You eat a perfect Alphonso (hapus) mango from Ratnagiri and plant its stone. In a few years it grows into a healthy mango tree.',
					'Nurseries do not sell Alphonso trees grown this way, and growers say the fruit from such a tree is “not Alphonso”. <b>What is the chance its mangoes match the parent’s?</b>'
				],
				changes: ['+ an Alphonso mango', '+ the tree its stone grows into'],
				metrics: { genes: '?', chance: '?' },
				scene: {
					entities: {
						...mango(170, 220),
						arr: segment(270, 220, 420, 220, { tone: 'muted', width: 3, arrow: 'end' }),
						arrT: text(345, 195, 'plant the stone', { size: 15 }),
						...tree('kid', 590, 230, 1.1, 'result', 'a seedling tree, years later'),
						q: text(590, 160, '?', { size: 44, tone: 'unknown' }),
						q2: text(400, 405, 'Alphonso mangoes on it: ?', { size: 18, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Flesh and seed',
				chapter: 'insight',
				title: 'The fruit is the mother; the seed is a child',
				body: [
					'Cut the mango lengthways. The sweet <b>flesh</b> grows from the wall of the flower’s ovary: it is the mother tree’s own tissue, with its genes. That is why every fruit on an Alphonso tree tastes of Alphonso, whatever pollen reached the flower.',
					'The <b>seed</b> inside the stone is different. Its embryo grew from an egg fertilised by a pollen grain, carried by insects and often from another tree. It is a new plant, with a new mix of its parents’ genes.'
				],
				changes: ['− the seedling tree', '+ the parts of a mango and where their genes come from'],
				metrics: { genes: '?', chance: '?' },
				scene: { entities: mango(200, 225, 1.4, true) }
			},
			{
				short: 'One gene',
				chapter: 'derive',
				title: 'One gene: half the seedlings differ',
				body: [
					'Take the best case: an Alphonso flower pollinated by Alphonso pollen. Pick one gene where Alphonso carries two different alleles, A and a: it is <b>heterozygous</b>, Aa.',
					'Each pollen grain and each egg gets one allele. The Punnett square for Aa × Aa gives <b>1 AA : 2 Aa : 1 aa</b>. Only half the seedlings are Aa like the parent; the other half differ at this gene.'
				],
				changes: ['− the mango', '+ a Punnett square for one gene'],
				metrics: { genes: '1', chance: '1 in 2' },
				scene: {
					entities: {
						p: punnett(260, 235, ['Aa', 'Aa'], {
							shade: ['Aa'],
							shadeTone: 'result',
							titles: ['Alphonso pollen', 'Alphonso egg']
						}),
						note: panel(
							470,
							130,
							300,
							['AA: 1 in 4', 'Aa: 2 in 4, like the parent', 'aa: 1 in 4'],
							{ title: 'Seedlings', size: 17, highlight: 1 }
						)
					}
				}
			},
			{
				short: 'Many genes',
				chapter: 'explore',
				title: 'Every mixed gene halves the chance',
				body: [
					'A mango tree has thousands of genes, and a tree like Alphonso carries two different alleles at very many of them. Drag the slider to count more of those genes.',
					'Each one gives a seedling a ½ chance of matching. For all of them at once the chances multiply: 3 genes give 1 in 8, 10 genes give 1 in 1,024, 20 genes about 1 in a million. With pollen from another tree, the odds are worse still.'
				],
				changes: [
					'− the Punnett square',
					'+ slider: genes where the parent is Aa',
					'+ 64 seedlings'
				],
				metrics: odds(3).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Mixed genes', min: 1, max: 20, step: 1, value: 3 }]
				},
				scene: odds(3).scene,
				live: (v) => odds(Number(v.n))
			},
			{
				short: 'Grafting',
				chapter: 'insight',
				title: 'A graft keeps every gene',
				body: [
					'So a nursery does not use the seed’s genes at all. It grows a mango seedling for its roots, the <b>stock</b>, and binds to it a shoot cut from an Alphonso tree, the <b>scion</b>. Their growing layers under the bark join, and the scion grows into the whole top of the tree.',
					'The scion is a piece of the Alphonso tree itself: no pollen, no eggs, no reshuffling. The tree is a <b>clone</b> of the one it was cut from, so its fruit is Alphonso.'
				],
				callout: {
					kind: 'warn',
					text: 'Grafting does not blend two plants. The stock’s genes stay in the roots and the scion’s in the branches, so the fruit is pure Alphonso. But a stone from that grafted tree is still a seed: plant it, and you are back to a new mix.'
				},
				changes: ['− the seedlings', '+ a stock and a scion, joined'],
				metrics: { genes: 'none reshuffled', chance: 'a copy' },
				scene: {
					entities: {
						...graft(300, true),
						...tree('alp', 640, 210, 0.9, 'result', 'the Alphonso tree it came from'),
						cut: segment(570, 160, 520, 160, {
							tone: 'result',
							width: 2,
							dashed: true,
							arrow: 'end'
						})
					}
				}
			},
			{
				short: 'The price of copies',
				chapter: 'insight',
				title: 'When every tree is the same',
				body: [
					'Every grafted Alphonso tree carries the same genes, so they all share the same strengths and the same weaknesses. A disease or pest that one tree cannot resist, none of them can.',
					'This happened to bananas, which are also grown as clones: Panama disease, caused by a soil fungus, wiped out so much of the Gros Michel banana that growers switched to the Cavendish in the 1950s and 1960s. Seeds, by reshuffling genes, make the variety that lets some plants survive.'
				],
				changes: ['− the graft', '+ an orchard of copies', '+ a mixed seedling grove'],
				metrics: { genes: 'all identical', chance: 'a copy' },
				scene: {
					entities: {
						...tree('o0', 110, 180, 0.6, 'result', ''),
						...tree('o1', 220, 180, 0.6, 'result', ''),
						...tree('o2', 330, 180, 0.6, 'result', ''),
						oT: text(220, 270, 'grafted orchard: all the same', { size: 15, tone: 'result' }),
						...tree('m0', 480, 180, 0.6, 'result', ''),
						...tree('m1', 590, 180, 0.6, 'given', ''),
						...tree('m2', 700, 180, 0.6, 'teal', ''),
						mT: text(590, 270, 'seedlings: all different', { size: 15, tone: 'given' }),
						cmp: panel(
							110,
							310,
							580,
							[
								'copies: fruit you can rely on, and one shared weakness',
								'seedlings: unreliable fruit, and variety to survive'
							],
							{ size: 16, lineH: 36 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Mango flesh is the mother tree’s tissue; the seed is a new plant from an egg and a pollen grain.</li><li>At each gene where the parent is <b>heterozygous</b> (Aa), only half its seedlings match it; over n genes the chance is $(\\tfrac{1}{2})^n$.</li><li><b>Grafting</b> a <b>scion</b> onto a <b>stock</b> skips sex altogether, so every Alphonso tree is a <b>clone</b>.</li><li>Clones are reliable, but share the same weaknesses to disease.</li><li>Botany used: vegetative propagation; the monohybrid cross.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'New mango varieties do come from seed: breeders cross chosen parents, grow the seedlings and keep the rare good one. Then they graft it, so it never has to face the gamble again.'
				},
				changes: ['− the orchards', '+ the rules'],
				metrics: { genes: 'many', chance: 'tiny from seed; certain from a graft' },
				scene: {
					entities: {
						...graft(140, true),
						rules: panel(
							400,
							80,
							375,
							[
								'flesh: mother’s tissue; seed: a new mix',
								'Aa × Aa: half the seedlings are Aa',
								'n mixed genes: $(\\tfrac{1}{2})^n$',
								'graft: scion + stock, a clone',
								'clones share one set of weaknesses'
							],
							{ title: 'Rules', size: 16 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'A tree is heterozygous (Aa) at 3 genes and pollinates itself. If the genes are inherited independently, a seedling matches it at all three in 1 out of how many seedlings?',
				answer: 8,
				unit: 'seedlings',
				explain: 'Each gene gives a ½ chance of Aa, and ½ × ½ × ½ = 1/8.'
			},
			{
				kind: 'choice',
				question:
					'A nursery grafts an Alphonso scion onto a stock grown from the stone of a sour local mango. What will the fruit on the grafted branches be like?',
				choices: [
					{ text: 'A blend: halfway between Alphonso and the sour mango' },
					{ text: 'Sour, because the roots decide the fruit' },
					{ text: 'Alphonso, because the branches carry the scion’s genes', correct: true },
					{ text: 'Unpredictable, like a seedling' }
				],
				explain:
					'Fruits grow on the scion’s branches from the scion’s own tissue, so they carry its genes; the stock supplies roots.'
			},
			{
				kind: 'choice',
				question:
					'Why is an orchard made only of grafted copies of one variety at greater risk from a new disease?',
				choices: [
					{ text: 'Grafted trees are weaker than seedlings' },
					{
						text: 'The trees are genetically identical, so if one cannot resist it, none can',
						correct: true
					},
					{ text: 'Grafting wounds let every disease in' }
				],
				explain:
					'Clones share every gene, so they lack the variety that lets some seedlings survive a new disease.'
			}
		]
	}
};

export default study;
