import type { Entity, Tone } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/mountain-air.md
 * The mountain is a polygon as in the partial-pressures lesson (here its top
 * is 5000 m, so Leh at 3500 m sits 7/10 of the way up the right slope). A breath is a
 * chem-2d particleBox, model only: Mumbai 24 N₂ (blue) + 6 O₂ (error),
 * Leh 16 + 4 (66/101 × 30 = 19.6 ≈ 20). Breathing bars are rects,
 * 6 scene units per mmol.
 *
 * Numbers (python3; typical pressures, as in the partial-pressures lesson):
 * Mumbai 101 kPa, Leh 66 kPa. p(O₂) = 0.21 × 101 = 21.2, 0.21 × 66 = 13.9 kPa;
 * 13.9 ÷ 21.2 = 0.656, 66 ÷ 101 = 0.653: about 35 % less. Breath 0.5 dm³ at
 * 20 °C (293 K): n(O₂) = 21.2 × 0.5 ÷ (8.31 × 293) = 0.00435 mol (2.6 × 10²¹
 * molecules); 13.9 × 0.5 ÷ 2434.8 = 0.00285 mol (1.7 × 10²¹). 15 breaths a
 * minute in Mumbai: 65.3 mmol; in Leh 23 × 2.85 = 65.6 mmol is the first
 * to match (22 → 62.7). Leh winter, −10 °C = 263 K: 6.95 ÷ 2185.5 =
 * 0.00318 mol, still 27 % less than 0.00435.
 */

type Entities = Record<string, Entity>;

const PO2_SEA = 21.2; // 0.21 × 101
const PO2_LEH = 13.9; // 0.21 × 66
const N_SEA = 4.35; // mmol O₂ per 0.5 dm³ breath at 293 K
const N_LEH = 2.85;
const SEA_MIN = 65.3; // 15 × 4.35 mmol per minute

// ── The mountain ────────────────────────────────────────────────────────────
function mountain(): Entities {
	return {
		mtn: polygon([30, 400, 200, 110, 370, 400], { tone: 'muted', fill: 0.3, width: 2 }),
		snow: polygon([172, 158, 200, 110, 228, 158], { tone: 'blue', fill: 0.08, width: 1.5 }),
		leh: counter(251, 197, { r: 8, tone: 'accent' }),
		lehL: text(266, 197, 'Leh, 3500 m: 66 kPa', { size: 16, anchor: 'start', tone: 'accent' }),
		sea: counter(42, 400, { r: 8, tone: 'blue' }),
		seaL: text(60, 418, 'Mumbai, sea level: 101 kPa', { size: 16, anchor: 'start', tone: 'blue' })
	};
}

// ── A breath of air (model) ─────────────────────────────────────────────────
function breath(id: string, x: number, n: number, n2: number, label: string, w = 170): Entities {
	return {
		[id]: particleBox(x, 120, w, 200, {
			n,
			n2,
			r: 9,
			tone: 'blue',
			tone2: 'error',
			diffuse: 1,
			heat: 2,
			arrows: true,
			lid: true,
			seed: id === 'bSea' ? 71 : 73
		}),
		[`${id}L`]: text(x + w / 2, 350, label, { size: 16, w: w + 20 })
	};
}

function breaths(leh: 'hidden' | 'shown'): Entities {
	return {
		top: text(240, 70, 'one breath, 0.5 dm³ (a model)', { size: 17 }),
		...breath('bSea', 40, 24, 6, 'Mumbai: 6 oxygen'),
		...breath(
			'bLeh',
			270,
			leh === 'shown' ? 16 : 0,
			leh === 'shown' ? 4 : 0,
			leh === 'shown' ? 'Leh: 4 oxygen' : 'Leh: ?'
		),
		...(leh === 'hidden' ? { q: text(355, 220, '?', { size: 56, tone: 'unknown' }) } : {}),
		key: text(240, 400, 'blue: nitrogen · red: oxygen', { size: 15, tone: 'muted', bold: false })
	};
}

// ── Step 5: breathe faster ──────────────────────────────────────────────────
const BAR_X = 60;
const PER = 6; // scene units per mmol
function faster(b: number) {
	const leh = Number((b * N_LEH).toFixed(1));
	const ok = leh >= SEA_MIN;
	const tone: Tone = ok ? 'result' : 'error';
	return {
		scene: {
			entities: {
				work: panel(
					40,
					40,
					430,
					[
						`breaths a minute in Leh: ${b}`,
						`$\\ce{O2}$: $${b} \\times 2.85 = ${leh.toFixed(1)}$ mmol`,
						`Mumbai, 15 breaths: $15 \\times 4.35 = 65.3$ mmol`
					],
					{ title: 'Oxygen each minute', size: 17, highlight: 1 }
				),
				state: text(630, 110, ok ? 'enough oxygen' : 'not enough', { size: 22, tone, w: 250 }),
				seaBL: text(BAR_X, 244, 'Mumbai, 15 a minute: 65.3 mmol', {
					size: 16,
					anchor: 'start',
					tone: 'blue'
				}),
				seaB: rect(BAR_X, 260, SEA_MIN * PER, 26, { tone: 'blue', fill: 0.4, width: 1.5 }),
				lehBL: text(BAR_X, 324, `Leh, ${b} a minute: ${leh.toFixed(1)} mmol`, {
					size: 16,
					anchor: 'start',
					tone
				}),
				lehB: rect(BAR_X, 340, leh * PER, 26, { tone, fill: 0.5, width: 1.5 }),
				goal: segment(BAR_X + SEA_MIN * PER, 252, BAR_X + SEA_MIN * PER, 380, {
					width: 2,
					dashed: true,
					tone: 'muted'
				}),
				goalL: text(BAR_X + SEA_MIN * PER, 404, 'sea-level oxygen', { size: 15, tone: 'muted' })
			}
		},
		metrics: {
			pO2: `${PO2_LEH} kPa`,
			n: `${N_LEH} mmol`,
			less: `${leh.toFixed(1)} vs 65.3 mmol a minute`
		}
	};
}

const START = { pO2: '?', n: '?', less: '?' };
const PUSH = { pO2: `${PO2_SEA} → ${PO2_LEH} kPa`, n: '?', less: 'about 35 % less' };
const DONE = {
	pO2: `${PO2_SEA} → ${PO2_LEH} kPa`,
	n: `${N_SEA} → ${N_LEH} mmol`,
	less: 'about 35 % less'
};

const clampB = (v: unknown) => Math.max(10, Math.min(30, Math.round(Number(v))));

const study: CaseStudyInput = {
	category: 'body',
	uses: ['partial-pressures', 'ideal-gas-equation'],
	lesson: {
		id: 'mountain-air',
		title: 'Why it is hard to breathe in Leh',
		summary:
			'Fly from Mumbai to Leh and climbing a flight of stairs leaves you gasping. The air is still 21 % oxygen, but each breath holds about a third less of it.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'pO2', label: 'Oxygen pressure' },
			{ key: 'n', label: 'Oxygen per breath' },
			{ key: 'less', label: 'Oxygen compared' }
		],
		steps: [
			{
				short: 'Landing in Leh',
				chapter: 'problem',
				title: 'How much oxygen is in a breath in Leh?',
				body: [
					'Leh, in Ladakh, sits 3500 m above the sea. Visitors who fly in from Mumbai are told to rest for a day or two, and climbing one flight of stairs leaves them out of breath.',
					'The air pressure in Leh is about 66 kPa, against 101 kPa at sea level (typical values). A calm breath is about 0.5 dm³. How much oxygen does each breath bring in, in Mumbai and in Leh?'
				],
				changes: [
					'+ a mountain with Mumbai and Leh',
					'+ the air pressure at each',
					'+ the question'
				],
				metrics: START,
				scene: {
					entities: {
						...mountain(),
						info: panel(
							500,
							60,
							270,
							['one breath: 0.5 dm³', 'air: 21 % oxygen', 'oxygen per breath: ?'],
							{ title: 'A breath of air', size: 17, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'A breath in Leh against a breath in Mumbai',
				body: [
					'You breathe in the same 0.5 dm³ in both places. Make a guess before you work it out.'
				],
				revealBody: [
					'<b>About a third less.</b> The air in Leh is still 21 % oxygen, but there is less air packed into every 0.5 dm³, so there is less oxygen too.'
				],
				changes: [
					'− the mountain',
					'+ a model breath from each place',
					'~ (after you answer) the Leh breath fills in'
				],
				metrics: START,
				predict: {
					question: 'Compared with a breath in Mumbai, each breath in Leh holds…',
					choices: [
						{
							text: 'The same oxygen: the air is still 21 % oxygen',
							hint: '21 % of less air is less oxygen. The share stays the same, but the whole breath holds fewer molecules.'
						},
						{
							text: 'Less, because heavy oxygen sinks and high air is mostly nitrogen',
							hint: 'Winds keep the air well mixed. Up to far above Everest it is still 21 % oxygen.'
						},
						{ text: 'About a third less oxygen', correct: true },
						{
							text: 'More, because cold mountain air is denser',
							hint: 'Cold does pack a gas a little tighter, but the pressure falls by a third, which matters much more. Step 6 checks it.'
						}
					]
				},
				scene: { entities: breaths('hidden') },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: breaths('shown') },
								metrics: { pO2: '?', n: '?', less: 'about a third less' }
							}
						: {}
			},
			{
				short: 'Oxygen’s push',
				chapter: 'derive',
				title: 'Oxygen’s partial pressure falls with the air',
				body: [
					'From the partial-pressures lesson: each gas pushes its <b>mole fraction × the total pressure</b>. Oxygen is 0.21 of the air, so in Mumbai it pushes $0.21 \\times 101 = 21.2$ kPa.',
					'In Leh it pushes $0.21 \\times 66 = 13.9$ kPa. The 0.21 is the same in both places, so the push shrinks as the pressure does: $66 \\div 101 = 0.65$ of the sea-level push, about <b>35 % less</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Mountain air is not “low in oxygen” as a share. It is still 21 % oxygen. What is lower is the pressure, so every breath holds less of everything.'
				},
				changes: ['~ both breaths shown', '+ the partial-pressure working'],
				metrics: PUSH,
				scene: {
					entities: {
						...breaths('shown'),
						work: panel(
							490,
							100,
							280,
							[
								'$p(\\ce{O2}) = 0.21 \\times p_{total}$',
								'Mumbai: $0.21 \\times 101 = 21.2$ kPa',
								'Leh: $0.21 \\times 66 = 13.9$ kPa',
								'$66 \\div 101 = 0.65$: 35 % less'
							],
							{ title: 'Oxygen’s push', size: 16, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Moles in a breath',
				chapter: 'derive',
				title: 'Count the oxygen with pV = nRT',
				body: [
					'Use the ideal gas equation for the oxygen alone: $n = pV \\div RT$, with its partial pressure. Keep both places at 20 °C (293 K), so only the pressure changes. In Mumbai: $21.2 \\times 0.5 \\div (8.31 \\times 293) = 0.00435$ mol.',
					'In Leh: $13.9 \\times 0.5 \\div (8.31 \\times 293) = 0.00285$ mol. That is $2.6 \\times 10^{21}$ oxygen molecules against $1.7 \\times 10^{21}$: <b>about a third fewer</b> in every breath.'
				],
				callout: {
					kind: 'concept',
					text: 'With p in kPa and V in dm³, $n = pV \\div RT$ gives moles directly, as in the ideal gas lesson.'
				},
				changes: ['− the model breaths', '+ the pV = nRT working'],
				metrics: DONE,
				scene: {
					entities: {
						work: panel(
							40,
							40,
							720,
							[
								'$n = pV \\div RT$, at 293 K, $V$ = 0.5 dm³',
								'Mumbai: $21.2 \\times 0.5 \\div (8.31 \\times 293) = 0.00435$ mol',
								'Leh: $13.9 \\times 0.5 \\div (8.31 \\times 293) = 0.00285$ mol',
								'molecules: $0.00435 \\times 6.02 \\times 10^{23} = 2.6 \\times 10^{21}$',
								'Leh: $0.00285 \\times 6.02 \\times 10^{23} = 1.7 \\times 10^{21}$'
							],
							{ title: 'Oxygen in one breath', size: 17, highlight: 2 }
						),
						seaN: text(220, 330, 'Mumbai: 4.35 mmol', { size: 20, tone: 'blue' }),
						lehN: text(580, 330, 'Leh: 2.85 mmol', { size: 20, tone: 'accent' }),
						lessN: text(400, 390, 'about 35 % less oxygen in every breath', { size: 18, w: 500 })
					}
				}
			},
			{
				short: 'Breathe faster',
				chapter: 'explore',
				title: 'How fast must you breathe in Leh?',
				body: [
					'At rest you take about 15 breaths a minute (a typical value). In Mumbai that brings in $15 \\times 4.35 = 65.3$ mmol of oxygen a minute.',
					'Drag the slider to breathe faster in Leh. Each breath brings only 2.85 mmol, so you need <b>23 breaths a minute</b> to match. That is why you breathe faster even at rest, and pant on the stairs.'
				],
				changes: ['− the working', '+ slider: breaths a minute in Leh', '+ oxygen bars'],
				metrics: faster(15).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'b', label: 'Breaths a minute in Leh', min: 10, max: 30, step: 1, value: 15 }
					]
				},
				scene: faster(15).scene,
				live: (v) => faster(clampB(v.b))
			},
			{
				short: 'Cold air',
				chapter: 'insight',
				title: 'Does the cold air make up for it?',
				body: [
					'Leh is cold: about −10 °C on a winter morning, which is 263 K. Cold gas is packed a little tighter, so put 263 K into $n = pV \\div RT$: $13.9 \\times 0.5 \\div (8.31 \\times 263) = 0.00318$ mol.',
					'That is more than 0.00285, but still <b>27 % less</b> than a breath in Mumbai. Your body adjusts over days: you breathe deeper and make more red blood cells to carry oxygen.'
				],
				callout: {
					kind: 'warn',
					text: 'Crisp, cold mountain air feels fresh and full, but it brings in less oxygen. Rest when you arrive, go up slowly, and see a doctor about headaches or breathlessness that won’t go away.'
				},
				changes: ['− the slider and bars', '+ the working at 263 K'],
				metrics: { pO2: `${PO2_LEH} kPa`, n: '3.18 mmol at 263 K', less: 'about 27 % less' },
				scene: {
					entities: {
						...mountain(),
						work: panel(
							470,
							60,
							300,
							[
								'Leh in winter: −10 °C = 263 K',
								'$n = 13.9 \\times 0.5 \\div (8.31 \\times 263)$',
								'$= 0.00318$ mol of $\\ce{O2}$',
								'Mumbai: 0.00435 mol',
								'still 27 % less'
							],
							{ title: 'A cold breath', size: 16, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>High up, the air is still <b>21 % oxygen</b>, but the total pressure is lower.</li><li>Oxygen’s partial pressure is $0.21 \\times p_{total}$: 21.2 kPa in Mumbai, 13.9 kPa in Leh.</li><li>$n = pV \\div RT$: a 0.5 dm³ breath holds 0.00435 mol of oxygen in Mumbai but 0.00285 mol in Leh, about 35 % less.</li><li>To make up for it you breathe faster, about 23 breaths a minute instead of 15.</li><li>Chemistry used: partial pressures; the ideal gas equation.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'On the summit of Everest the pressure is about 34 kPa, so a breath holds only about a third of the oxygen it would at sea level.'
				},
				changes: ['− the cold-air working', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...mountain(),
						rules: panel(
							470,
							60,
							300,
							[
								'oxygen: 21 % everywhere',
								'$p(\\ce{O2}) = 0.21 \\times p_{total}$',
								'$n = pV \\div RT$',
								'Leh: about 35 % less $\\ce{O2}$'
							],
							{ title: 'Rules', size: 16 }
						)
					}
				}
			}
		]
	}
};

export default study;
