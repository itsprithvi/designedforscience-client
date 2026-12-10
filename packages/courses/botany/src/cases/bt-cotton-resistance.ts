import type { Entity } from '@dfs/engine';
import { chart, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/botany/cases/README.md, row 12.
 * Facts (lesson gm-crops and sources):
 * - Bt cotton approved in India in 2002 (cry1Ac); two-gene cotton (cry1Ac +
 *   cry2Ab) from 2006; Bt hybrids now over 90 % of India's cotton area.
 * - Cry protoxin is activated in the alkaline caterpillar gut and binds
 *   receptors on gut cells, making pores.
 * - Pink bollworm (Pectinophora gossypiella) resistant to Cry1Ac reported in
 *   Gujarat around 2009–2010, to two-gene cotton by about 2015; widespread in
 *   India by the mid-2010s (and not in China or the USA).
 * - Fabrick et al. 2014, PLoS ONE 9: e97900: resistance of Indian pink
 *   bollworm to Cry1Ac is associated with disrupted alleles of the gene for
 *   a cadherin protein that binds Cry1Ac.
 * - India's refuge rule at approval: non-Bt cotton on 20 % of the area or
 *   five rows round the Bt field, whichever is more (Nature Biotechnology
 *   2002; GEAC); often not followed.
 *
 * Model (stated in the scene as a simplified model): resistance allele r,
 * start frequency q = 0.001. On Bt plants rr survive, Sr survive 5 %, SS
 * die; on refuge plants all survive; random mating. Survivor weights
 * w_SS = f, w_Sr = f + 0.05(1 − f), w_rr = 1, and
 * q' = (w_Sr·pq + w_rr·q²) / (w_SS·p² + 2w_Sr·pq + w_rr·q²).
 * Generations until q ≥ 0.5 (python3): f = 0 → 1, 5 % → 8, 10 % → 13,
 * 20 % → 25, 30 % → 40, 50 % → 87.
 * 1 in 1,000 alleles r: rr = 1/1000 × 1/1000 = 1 in a million.
 *
 * The caterpillars, boll, gut lining, receptors and timeline are built from
 * generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

const H = 0.05;
const Q0 = 0.001;

function blob(x: number, y: number, rx: number, ry: number, tone: T, fill = 0.35): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * Math.PI * 2;
		pts.push(Math.round(x + Math.cos(a) * rx), Math.round(y + Math.sin(a) * ry));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A small caterpillar: a row of segments. */
function caterpillar(id: string, x: number, y: number, s: number, tone: T, alpha = 1): Entities {
	const out: Entities = {};
	for (let i = 0; i < 6; i++)
		out[`${id}${i}`] = {
			...circle(x + i * 11 * s, y, (i === 5 ? 7 : 6) * s, { tone, filled: true }),
			alpha
		};
	return out;
}

/** Resistance allele frequency after each generation. */
function series(f: number, n: number): number[] {
	const out = [Q0];
	let q = Q0;
	for (let g = 0; g < n; g++) {
		const p = 1 - q;
		const wss = f;
		const wsr = f + (1 - f) * H;
		q = (wsr * p * q + q * q) / (wss * p * p + 2 * wsr * p * q + q * q);
		out.push(q);
	}
	return out;
}

function untilHalf(f: number): number {
	const s = series(f, 200);
	const i = s.findIndex((q) => q >= 0.5);
	return i < 0 ? 200 : i;
}

// ── Step 4: refuge slider ──────────────────────────────────────────────────
function refuge(pct: number) {
	const f = pct / 100;
	const s = series(f, 80);
	const gens = [0, 10, 20, 30, 40, 50, 60, 70, 80];
	const n = untilHalf(f);
	return {
		scene: {
			entities: {
				bars: chart(
					80,
					90,
					420,
					250,
					gens.map((g) => String(g)),
					[gens.map((g) => Math.round(s[g]! * 100))],
					{ tones: ['error'], max: 115, ticks: 25, values: true, yLabel: 'resistance alleles (%)' }
				),
				xT: text(290, 385, 'generations of bollworms', { size: 15 }),
				info: panel(
					530,
					90,
					240,
					[
						`refuge: ${pct} % non-Bt`,
						`half resistant after:`,
						`${n} generation${n === 1 ? '' : 's'}`
					],
					{ title: 'The race', size: 17, highlight: 2 }
				),
				note: text(650, 300, 'a simplified model:', { size: 14, tone: 'muted' }),
				note2: text(650, 322, 'start 1 allele in 1,000', { size: 14, tone: 'muted' })
			}
		},
		metrics: { refuge: `${pct} %`, gens: String(n) }
	};
}

/** Gut lining with receptors; toxin binds to the normal ones. */
function gut(x: number, normal: boolean, title: string): Entities {
	const out: Entities = {
		[`${x}h`]: text(x, 70, title, { size: 16, tone: normal ? 'error' : 'result' }),
		[`${x}m`]: rect(x - 150, 220, 300, 110, { tone: 'teal', fill: 0.15, width: 2 }),
		[`${x}mT`]: text(x, 360, 'gut lining cells', { size: 14, tone: 'teal' })
	};
	[-100, -30, 40, 110].forEach((dx, i) => {
		const rx = x + dx;
		out[`${x}r${i}`] = normal
			? polygon(
					[rx - 12, 220, rx - 12, 195, rx - 4, 188, rx + 4, 188, rx + 12, 195, rx + 12, 220],
					{
						tone: 'unknown',
						fill: 0.4,
						width: 2
					}
				)
			: polygon([rx - 12, 220, rx - 12, 200, rx, 190, rx + 12, 200, rx + 12, 220], {
					tone: 'muted',
					fill: 0.3,
					width: 2
				});
		out[`${x}t${i}`] = normal
			? rect(rx - 8, 170, 16, 18, { tone: 'given', fill: 0.7, width: 1.5 })
			: rect(rx - 8 + (i % 2 ? 10 : -10), 120 + (i % 2) * 20, 16, 18, {
					tone: 'given',
					fill: 0.7,
					width: 1.5
				});
	});
	out[`${x}res`] = text(
		x,
		400,
		normal ? 'toxin binds: pores, cells burst' : 'receptor changed: toxin cannot bind',
		{
			size: 15,
			tone: normal ? 'error' : 'result'
		}
	);
	return out;
}

const study: CaseStudyInput = {
	category: 'farm',
	uses: ['gm-crops', 'mutation-and-polyploidy'],
	lesson: {
		id: 'bt-cotton-resistance',
		title: 'Why Bt cotton stopped stopping the pink bollworm',
		summary:
			'A cotton plant that makes its own insecticide worked for years, then pink bollworms were found feeding in it again. Follow a rare mutation through a field of Bt cotton and see how a refuge slows natural selection.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'refuge', label: 'Refuge' },
			{ key: 'gens', label: 'Generations to half' }
		],
		steps: [
			{
				short: 'Worms in the boll',
				chapter: 'problem',
				title: 'Caterpillars inside a Bt boll',
				body: [
					'Bt cotton makes a protein from the bacterium <i>Bacillus thuringiensis</i> that kills bollworms. Approved in India in 2002, it soon covered most of the country’s cotton fields.',
					'By the mid-2010s, farmers in Gujarat, Maharashtra and other states were splitting open Bt bolls and finding pink bollworm caterpillars feeding inside, alive. <b>Why did the toxin stop working on them?</b>'
				],
				changes: ['+ a cotton boll cut open', '+ pink bollworms inside'],
				metrics: { refuge: '?', gens: '?' },
				scene: {
					entities: {
						boll: blob(250, 220, 130, 110, 'result', 0.2),
						lint: blob(250, 220, 95, 78, 'muted', 0.1),
						...caterpillar('c1', 190, 200, 1.4, 'error'),
						...caterpillar('c2', 220, 250, 1.4, 'error'),
						bT: text(250, 365, 'a Bt cotton boll, cut open', { size: 15 }),
						q: panel(450, 120, 320, ['Bt toxin in every cell', 'pink bollworms: alive', 'why: ?'], {
							title: 'What farmers found',
							size: 17,
							highlight: 2
						})
					}
				}
			},
			{
				short: 'Lock and key',
				chapter: 'insight',
				title: 'The toxin needs a receptor to grab',
				body: [
					'In a caterpillar’s alkaline gut the Bt <b>Cry protein</b> is cut into its active form. It then binds to <b>receptors</b> on the gut lining cells and punches pores in them; the cells burst and the caterpillar dies.',
					'Now suppose a caterpillar carries a <b>mutation</b> in the gene for one of those receptors, so the receptor’s shape is changed. The toxin cannot bind, and the caterpillar lives. In many resistant pink bollworms from India, the gene for one such receptor, a <b>cadherin</b> protein, is disrupted.'
				],
				changes: [
					'− the boll',
					'+ gut lining with normal receptors',
					'+ gut lining with changed receptors'
				],
				metrics: { refuge: '?', gens: '?' },
				scene: {
					entities: {
						...gut(210, true, 'normal receptor gene'),
						...gut(590, false, 'mutated receptor gene')
					}
				}
			},
			{
				short: 'Rare, and hidden',
				chapter: 'insight',
				title: 'One allele in a thousand, two copies needed',
				body: [
					'Mutations arise at random, before any Bt cotton was planted, and a resistance allele, r, starts very rare. Say 1 allele in 1,000 (an illustrative figure). In pink bollworm the resistance was mostly <b>recessive</b>: a caterpillar needs <b>rr</b> to survive a Bt plant; most Sr caterpillars die.',
					'The chance of getting r from both parents is $\\tfrac{1}{1000} \\times \\tfrac{1}{1000}$: about <b>1 caterpillar in a million</b>. Bt kills nearly all of the rest, so among the survivors the r allele is suddenly common.'
				],
				changes: ['− the gut lining', '+ three genotypes on a Bt plant'],
				metrics: { refuge: '0 %', gens: '?' },
				scene: {
					entities: {
						...caterpillar('ss', 90, 150, 1.5, 'muted', 0.4),
						ssT: text(130, 200, 'SS: dies', { size: 16, tone: 'muted' }),
						...caterpillar('sr', 330, 150, 1.5, 'muted', 0.4),
						srT: text(370, 200, 'Sr: most die', { size: 16, tone: 'muted' }),
						...caterpillar('rr', 570, 150, 1.5, 'error'),
						rrT: text(610, 200, 'rr: survives', { size: 16, tone: 'error' }),
						work: panel(
							160,
							260,
							480,
							[
								'r allele: 1 in 1,000 (illustrative)',
								'rr: $\\tfrac{1}{1000} \\times \\tfrac{1}{1000}$ = 1 in a million',
								'on Bt plants, carriers of r are the ones left'
							],
							{
								title: 'On a field of Bt cotton',
								size: 16,
								highlight: 2
							}
						)
					}
				}
			},
			{
				short: 'Add a refuge',
				chapter: 'explore',
				title: 'A refuge slows the race',
				body: [
					'A <b>refuge</b> is a block of non-Bt cotton next to the Bt field. Susceptible bollworms (SS) survive there, and the rare rr moths from the Bt field mostly mate with them. Their young are Sr, and most Sr die on Bt plants, so r stays rare.',
					'Drag the slider to change the share of non-Bt cotton. With no refuge, every survivor carries r (most of them Sr), so in this model r jumps from 1 in 1,000 to about half in a single generation. Pink bollworm passes through several generations in every cotton season.'
				],
				changes: [
					'− the caterpillars',
					'+ slider: refuge size',
					'+ resistance alleles, generation by generation'
				],
				metrics: refuge(0).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'f', label: 'Refuge (% non-Bt)', min: 0, max: 50, step: 5, value: 0 }]
				},
				scene: refuge(0).scene,
				live: (v) => refuge(Number(v.f))
			},
			{
				short: 'What happened',
				chapter: 'derive',
				title: 'Natural selection in a cotton field',
				body: [
					'India’s rules asked for a refuge: non-Bt cotton on 20 % of the area or five rows round each Bt field, whichever is more. It was often not planted. Season after season, Bt plants killed the susceptible bollworms and the rare resistant ones bred.',
					'Pink bollworms resistant to Cry1Ac were reported in Gujarat around 2009–2010. Two-gene cotton, with Cry1Ac and Cry2Ab, came in 2006, and resistance to it was found by about 2015. This is <b>natural selection</b>: the toxin did not make the mutations; it picked out the ones already there.'
				],
				callout: {
					kind: 'warn',
					text: 'The caterpillars did not “get used to” the toxin, and no single caterpillar became resistant during its life. Each one either inherited resistance alleles or did not; Bt simply killed those that did not, generation after generation.'
				},
				changes: ['− the chart', '+ a timeline of Bt cotton in India'],
				metrics: { refuge: 'often none', gens: 'about a decade of seasons' },
				scene: {
					entities: {
						line: segment(60, 230, 740, 230, { tone: 'muted', width: 3, arrow: 'end' }),
						y02: circle(110, 230, 8, { tone: 'result', filled: true }),
						y02T: text(110, 195, '2002', { size: 16, tone: 'result' }),
						y02D: text(110, 265, 'Bt cotton: Cry1Ac', { size: 14 }),
						y06: circle(290, 230, 8, { tone: 'result', filled: true }),
						y06T: text(290, 195, '2006', { size: 16, tone: 'result' }),
						y06D: text(290, 265, '+ Cry2Ab', { size: 14 }),
						y09: circle(470, 230, 8, { tone: 'error', filled: true }),
						y09T: text(470, 195, '2009–10', { size: 16, tone: 'error' }),
						y09D: text(470, 265, 'Cry1Ac resistance', { size: 14 }),
						y15: circle(650, 230, 8, { tone: 'error', filled: true }),
						y15T: text(650, 195, 'about 2015', { size: 16, tone: 'error' }),
						y15D: text(650, 265, 'two-gene resistance', { size: 14 }),
						rule: panel(
							170,
							310,
							460,
							['refuge required: 20 % or five rows', 'refuges: often not planted'],
							{
								size: 16,
								lineH: 34,
								highlight: 1
							}
						),
						head: text(400, 90, 'Bt cotton and the pink bollworm in India', { size: 18 })
					}
				}
			},
			{
				short: 'What now',
				chapter: 'insight',
				title: 'Fighting back without the toxin alone',
				body: [
					'Bt cotton still gives some control of other bollworms, but against the pink bollworm farmers now need other tools too. Shorter-season cotton gives the pest fewer generations. Destroying leftover bolls and stalks after harvest removes caterpillars waiting for the next crop. <b>Pheromone traps</b> catch male moths and show when numbers are rising.',
					'Another idea, already used for Bt maize in some countries, is to mix refuge seeds into the Bt seed bag, so the refuge is planted without any extra effort.'
				],
				changes: ['− the timeline', '+ the other tools'],
				metrics: { refuge: 'planted, or mixed in the bag', gens: 'slowed again' },
				scene: {
					entities: {
						tools: panel(
							120,
							90,
							560,
							[
								'plant a refuge: keeps r alleles rare',
								'shorter season: fewer bollworm generations',
								'destroy crop leftovers after harvest',
								'pheromone traps: watch the moths'
							],
							{ title: 'Slowing resistance', size: 17, lineH: 40, highlight: 0 }
						),
						...caterpillar('cc', 360, 360, 1.5, 'error', 0.5),
						cT: text(400, 400, 'these work on resistant and susceptible bollworms alike', {
							size: 15
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Bt <b>Cry</b> toxin kills by binding <b>receptors</b> in the caterpillar gut.</li><li>A random <b>mutation</b> in a receptor gene (cadherin, in many Indian pink bollworms) stops it binding.</li><li>Resistance was mostly <b>recessive</b> and began rare, so rr was about 1 in a million; Bt fields killed the rest, so rr spread: <b>natural selection</b>.</li><li>A <b>refuge</b> of non-Bt cotton keeps susceptible bollworms to mate with resistant ones, slowing the spread; it was often not planted.</li><li>Botany used: GM crops; mutation.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Any strong, constant killer, whether a toxin, a pesticide or an antibiotic, selects for whatever rare individuals can survive it.'
				},
				changes: ['− the tools', '+ the rules'],
				metrics: { refuge: '20 % or five rows', gens: 'more with a refuge' },
				scene: {
					entities: {
						...caterpillar('rr', 110, 220, 2, 'error'),
						rrT: text(165, 270, 'rr: survives Bt', { size: 16, tone: 'error' }),
						rules: panel(
							330,
							80,
							445,
							[
								'toxin binds a gut receptor',
								'mutated receptor: no binding',
								'resistance recessive and rare at first',
								'Bt fields select rr: natural selection',
								'a refuge keeps r rare for longer'
							],
							{ title: 'Rules', size: 16 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'How does a refuge of non-Bt cotton slow the spread of resistance?',
				choices: [
					{ text: 'Its plants make a weaker toxin that trains the bollworms slowly' },
					{
						text: 'Susceptible bollworms survive there and mate with rare resistant ones, so most offspring are Sr and die on Bt plants',
						correct: true
					},
					{ text: 'It attracts all the bollworms away from the Bt field' },
					{ text: 'It stops mutations from happening' }
				],
				explain:
					'With recessive resistance, rr × SS gives Sr offspring, which mostly die on Bt plants, keeping the r allele rare.'
			},
			{
				kind: 'choice',
				question:
					'A farmer says, “The bollworms got used to the Bt toxin over the years.” What is the better explanation?',
				choices: [
					{ text: 'Each caterpillar built up tolerance as it fed' },
					{ text: 'The toxin caused the mutations that protect them' },
					{
						text: 'Rare caterpillars already carried resistance alleles; Bt killed the others, so their offspring took over',
						correct: true
					}
				],
				explain:
					'This is natural selection: the resistance alleles arose by random mutation, and Bt plants favoured the caterpillars that carried them.'
			},
			{
				kind: 'number',
				question:
					'If 1 in 100 bollworm alleles is the resistance allele r, about how many caterpillars in 10,000 are rr, getting r from both parents?',
				answer: 1,
				unit: 'in 10,000',
				explain: 'The chance is 1/100 × 1/100 = 1/10,000.'
			}
		]
	}
};

export default study;
