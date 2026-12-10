import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/carbon-dating.md
 * No physics kit: the bone is a shaft `rect` with four `circle` knobs; nuclei
 * are packed `counter`s (protons tone error, neutrons tone blue, as in the
 * isotopes lesson); the decay curve uses `axes`, `plot` and `point`.
 *
 * Numbers (checked with python3): half-life 5730 years. Living carbon about
 * 14 decays a minute per gram (measured about 13.6). 1 g of carbon = 5.0e22
 * atoms; 1 in a trillion (1.2e-12) is carbon-14 = 6.0e10 atoms;
 * λ = 0.693 ÷ (5730 × 525 960 min) = 2.3e-10 per minute; λN = 13.9 a minute.
 * Bone 3.5 a minute = a quarter → 2 half-lives → 11 460 years. Wrong answers:
 * linear 0.75 × 11 460 = 8595; 5730 ÷ 4 = 1432.5; 4 × 5730 = 22 920.
 * 50 000 years: 0.5^(50 000/5730) = 0.24% left, 0.033 a minute (2 an hour).
 * 66 million years = 11 518 half-lives.
 */

type Entities = Record<string, Entity>;

const HALF = 5730;
const LIVING = 14;
const rateAt = (t: number) => LIVING * 0.5 ** (t / HALF);
const years = (t: number) => Math.round(t).toLocaleString('en-US');
const dec = (v: number) => (v >= 1 ? v.toFixed(1) : v.toFixed(2));

// ── The bone ───────────────────────────────────────────────────────────────
function bone(cx: number, cy: number, k = 1): Entities {
	const L = 90 * k;
	const T = 15 * k;
	const R = 20 * k;
	const knob = (x: number, y: number) => circle(x, y, R, { tone: 'given', filled: true });
	return {
		boneS: rect(cx - L, cy - T, 2 * L, 2 * T, { tone: 'given', fill: 0.25, width: 2.2 }),
		boneK1: knob(cx - L, cy - R),
		boneK2: knob(cx - L, cy + R),
		boneK3: knob(cx + L, cy - R),
		boneK4: knob(cx + L, cy + R)
	};
}

// ── Step 2: nuclei ─────────────────────────────────────────────────────────
/** Counters packed in rows around (cx, cy); the indices in `protons` are protons. */
function nucleus(id: string, cx: number, cy: number, rows: number[], protons: number[]): Entities {
	const out: Entities = {};
	let i = 0;
	rows.forEach((n, r) => {
		const y = cy + (r - (rows.length - 1) / 2) * 18;
		for (let c = 0; c < n; c++) {
			const x = cx + (c - (n - 1) / 2) * 21;
			out[`${id}${i}`] = counter(x, y, {
				r: 10,
				tone: protons.includes(i) ? 'error' : 'blue'
			});
			i++;
		}
	});
	return out;
}

function sourceScene(): Entities {
	const box = (id: string, x: number, l1: string, l2: string): Entities => ({
		[id]: rect(x, 30, 210, 80, { tone: 'muted', fill: 0.08, width: 2 }),
		[`${id}1`]: text(x + 105, 56, l1, { size: 15 }),
		[`${id}2`]: text(x + 105, 84, l2, { size: 15 })
	});
	return {
		...box('ch1', 30, 'cosmic rays hit', 'nitrogen-14 in the air'),
		...box('ch2', 295, 'carbon-14 in CO₂', 'is taken in by plants'),
		...box('ch3', 560, 'animals eat plants:', '1 atom in a trillion'),
		chA1: segment(244, 70, 291, 70, { width: 2.5, arrow: 'end' }),
		chA2: segment(509, 70, 556, 70, { width: 2.5, arrow: 'end' }),
		...nucleus('c12n', 110, 225, [2, 3, 2, 3, 2], [0, 2, 4, 7, 9, 11]),
		c12L: text(110, 295, 'carbon-12', { size: 17 }),
		c12L2: text(110, 320, '6 protons, 6 neutrons', { size: 14, tone: 'muted' }),
		...nucleus('c14n', 300, 225, [3, 4, 4, 3], [0, 2, 4, 8, 10, 12]),
		c14L: text(300, 295, 'carbon-14', { size: 17 }),
		c14L2: text(300, 320, '6 protons, 8 neutrons', { size: 14, tone: 'muted' }),
		keyP: counter(60, 375, { r: 8, tone: 'error' }),
		keyPL: text(76, 375, 'proton', { size: 15, anchor: 'start' }),
		keyN: counter(200, 375, { r: 8, tone: 'blue' }),
		keyNL: text(216, 375, 'neutron', { size: 15, anchor: 'start' }),
		count: panel(
			410,
			160,
			360,
			[
				'carbon atoms: $5.0 \\times 10^{22}$',
				'carbon-14: $6.0 \\times 10^{10}$',
				'$\\lambda = 2.3 \\times 10^{-10}$ per minute',
				'$A = \\lambda N \\approx 14$ a minute'
			],
			{ title: '1 g of living carbon', size: 16, lineH: 36, highlight: 3 }
		)
	};
}

// ── The decay graph ────────────────────────────────────────────────────────
const G: Frame = { x: 470, y: 60, w: 290, h: 280, xmin: 0, xmax: 28650, ymin: 0, ymax: 14 };
const CURVE = sample(G, rateAt, 120);

function graph(): Entities {
	return {
		ax: axes(G, {
			xstep: 5730,
			ystep: 3.5,
			xlabel: 'years since death',
			ylabel: 'decays a minute'
		}),
		curve: plot(G, CURVE, { tone: 'accent', width: 2.5 })
	};
}

function boneLine(): Entities {
	return {
		bLine: segment(sx(G, 0), sy(G, 3.5), sx(G, 28650), sy(G, 3.5), {
			width: 2,
			tone: 'muted',
			dashed: true
		}),
		bLineL: text(sx(G, 28650) - 4, sy(G, 3.5) - 16, 'the bone', {
			size: 14,
			anchor: 'end',
			tone: 'muted'
		}),
		now: point(G, 11460, 3.5, { tone: 'result', guides: true, label: '11,460', labelPos: 'ne' })
	};
}

// ── Step 3: run the clock ──────────────────────────────────────────────────
function clock(t: number) {
	const r = rateAt(t);
	const pct = 100 * 0.5 ** (t / HALF);
	const left = `${pct >= 10 ? pct.toFixed(0) : pct.toFixed(1)}%`;
	const read = (id: string, y: number, s: string): Entities => ({
		[id]: text(40, y, s, { size: 17, anchor: 'start' })
	});
	return {
		scene: {
			entities: {
				...bone(200, 130, 0.8),
				...read('r1', 230, `time since death: ${years(t)} years`),
				...read('r2', 270, `half-lives: ${(t / HALF).toFixed(1)}`),
				...read('r3', 310, `carbon-14 left: ${left}`),
				...read('r4', 350, `count: ${dec(r)} a minute`),
				...graph(),
				now: point(G, t, r, { tone: 'accent', guides: true })
			}
		},
		metrics: {
			rate: `${dec(r)} a minute`,
			left,
			halves: (t / HALF).toFixed(1),
			age: `${years(t)} years`
		}
	};
}

// ── Step 4: the predict panel ──────────────────────────────────────────────
function quarter(revealed: boolean): Entities {
	return {
		...bone(180, 170),
		boneL: text(180, 250, '3.5 a minute', { size: 17 }),
		share: panel(
			420,
			100,
			350,
			[
				'living: 14 a minute',
				'bone: 3.5 a minute',
				'$3.5 \\div 14 = \\tfrac14$ left',
				revealed ? 'age: 11,460 years' : 'age: ?'
			],
			{ title: 'The bone', size: 17, lineH: 38, highlight: 3 }
		)
	};
}

const done = { rate: '3.5 a minute', left: '25%', halves: '2', age: '11,460 years' };
const start = { rate: '3.5 a minute', left: '?', halves: '?', age: '?' };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['half-life', 'isotopes'],
	lesson: {
		id: 'carbon-dating',
		title: 'How we know a bone is 11,000 years old',
		summary:
			'Nobody wrote a date on a bone from a cave, yet a lab can say it is over 11,000 years old. The clock is a rare kind of carbon that runs down at a fixed rate.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'rate', label: 'Count rate' },
			{ key: 'left', label: 'C-14 left' },
			{ key: 'halves', label: 'Half-lives' },
			{ key: 'age', label: 'Age' }
		],
		steps: [
			{
				short: 'A bone in a cave',
				chapter: 'problem',
				title: 'How old is this bone?',
				body: [
					'Archaeologists dig a bone out of a cave floor. Nobody wrote down when the animal died. A lab measures how radioactive the carbon in it is.',
					'Carbon from a living thing gives about <b>14 decays a minute</b> from each gram. The bone’s carbon gives only <b>3.5</b>. How many years ago did the animal die?'
				],
				changes: ['+ a bone from a cave', '+ what the lab measured'],
				metrics: start,
				scene: {
					entities: {
						...bone(180, 170),
						boneL: text(180, 250, 'bone from a cave', { size: 17 }),
						boneL2: text(180, 278, 'no date written on it', { size: 15, tone: 'muted' }),
						known: panel(
							390,
							90,
							380,
							[
								'living carbon: about 14 decays a minute per gram',
								'the bone’s carbon: 3.5 decays a minute per gram',
								'carbon-14 half-life: 5730 years',
								'age of the bone: ?'
							],
							{ title: 'What the lab measured', size: 15, lineH: 36, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Where C-14 comes from',
				chapter: 'insight',
				title: 'A clock that starts when life stops',
				body: [
					'High in the air, cosmic rays turn some nitrogen-14 into <b>carbon-14</b>: an isotope of carbon with 8 neutrons instead of 6. Plants take it in with carbon dioxide, and animals eat the plants.',
					'While an animal lives it keeps topping up, so about 1 carbon atom in a trillion is carbon-14. In each gram that makes 60 billion of them, and $A = \\lambda N$ gives about 14 decays a minute.'
				],
				callout: {
					kind: 'concept',
					text: 'When the animal dies, the topping-up stops. From then on the carbon-14 only decays, so how much is left is a clock.'
				},
				changes: [
					'− the bone and what the lab measured',
					'+ how carbon-14 gets into living things',
					'+ carbon-12 and carbon-14 nuclei',
					'+ the count in 1 g'
				],
				metrics: start,
				scene: { entities: sourceScene() }
			},
			{
				short: 'The clock runs down',
				chapter: 'explore',
				title: 'Halving every 5730 years',
				body: [
					'Drag the slider to run time forward after the animal dies. After 5730 years, one half-life, the count has fallen from 14 to 7 a minute.',
					'Keep going. Every 5730 years the count <b>halves again</b>: 14, 7, 3.5, 1.75… It never drops to zero; it gets smaller and smaller.'
				],
				changes: ['− how carbon-14 gets in', '+ graph of the count', '+ time slider'],
				metrics: clock(HALF).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 't', label: 'Years since death', min: 0, max: 28650, step: 50, value: HALF }
					]
				},
				scene: clock(HALF).scene,
				live: (vars) => {
					const t = Math.min(28650, Math.max(0, Number(vars.t) || 0));
					return clock(t);
				}
			},
			{
				short: 'How old?',
				chapter: 'predict',
				title: 'A quarter left: how many years?',
				body: [
					'The bone’s count is a quarter of a living thing’s: $3.5 \\div 14 = \\tfrac14$. So a quarter of its carbon-14 is left.'
				],
				revealBody: [
					'<b>About 11,460 years.</b> One half-life takes the carbon-14 from all of it to a half, and a second half-life from a half to a quarter: $2 \\times 5730 = 11\\,460$ years.'
				],
				changes: ['− graph and slider', '+ the bone’s share', '~ (after you answer) the age'],
				metrics: { rate: '3.5 a minute', left: '25%', halves: '?', age: '?' },
				predict: {
					question: 'How long ago did the animal die?',
					choices: [
						{
							text: '8,595 years: it loses half in 5730 years, so it is all gone at 11,460, and three-quarters gone at 8,595',
							hint: 'That treats the decay as steady, like sand running out at a fixed rate. Each half-life removes half of what is left, so the sample never runs out.'
						},
						{
							text: 'About 1,430 years: a quarter of a half-life',
							hint: 'A quarter of the carbon-14 is left, not a quarter of the time. In one half-life it only falls to a half.'
						},
						{
							text: '22,920 years: a quarter means 4 half-lives',
							hint: 'Four half-lives leave a sixteenth. Count the halvings: 100% to 50% to 25%.'
						},
						{ text: '11,460 years', correct: true }
					]
				},
				scene: { entities: quarter(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: quarter(true) },
								metrics: done
							}
						: {}
			},
			{
				short: 'Two halvings',
				chapter: 'derive',
				title: 'Counting half-lives',
				body: [
					'The count went $14 \\to 7 \\to 3.5$: two halvings, so <b>two half-lives</b>. The animal died $2 \\times 5730 = 11\\,460$ years ago, more than eleven thousand years.',
					'The log formula from the half-life lesson gives the same: $t = T_{1/2} \\times \\ln(N_0/N) / \\ln 2 = 5730 \\times \\ln 4 / \\ln 2$, and $\\ln 4$ is exactly $2 \\ln 2$.'
				],
				callout: {
					kind: 'insight',
					text: 'Labs quote an age with a range, for example “11,460 ± 50 years”, because decays are random and the count is never exact.'
				},
				changes: ['− the bone', '+ the working', '+ graph with the bone’s count'],
				metrics: done,
				scene: {
					entities: {
						work: panel(
							30,
							60,
							400,
							[
								'$14 \\to 7$: one half-life, 5730 years',
								'$7 \\to 3.5$: another 5730 years',
								'age $= 2 \\times 5730 = 11\\,460$ years',
								'check: $t = 5730 \\times \\dfrac{\\ln 4}{\\ln 2}$',
								'$t = 5730 \\times 2 = 11\\,460$ years'
							],
							{ title: 'Two halvings', size: 16, lineH: 36, highlight: 2 }
						),
						...graph(),
						...boneLine()
					}
				}
			},
			{
				short: 'What it can’t date',
				chapter: 'insight',
				title: 'The limits of the carbon clock',
				body: [
					'After about 50,000 years only 0.24% of the carbon-14 is left: about 2 decays an hour from each gram. That is too few to measure well, so carbon dating stops there.',
					'It only dates things that were once alive and took in carbon: bone, wood, charcoal, cloth, seeds.'
				],
				callout: {
					kind: 'warn',
					text: 'Carbon dating can’t date dinosaur bones or rocks. 66 million years is over 11,000 half-lives, so no carbon-14 is left, and a rock never took any in. Those are dated with long-lived isotopes such as uranium-238. Labs also correct for small changes in the air’s carbon-14 over time, using tree rings of known age.'
				},
				changes: ['− the working', '+ the limits'],
				metrics: done,
				scene: {
					entities: {
						limits: panel(
							30,
							80,
							400,
							[
								'50,000 years: 0.24% left',
								'count: 0.033 a minute, 2 an hour',
								'dinosaur, 66 million years: none left',
								'stone tool: never alive, no clock'
							],
							{ title: 'Too old, or never alive', size: 16, lineH: 38 }
						),
						...graph(),
						...boneLine()
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Living things keep about 1 carbon atom in a trillion as carbon-14, about 14 decays a minute per gram.</li><li>At death the topping-up stops, and the carbon-14 halves every 5730 years.</li><li>Count the halvings: 14 → 7 → 3.5 is 2 half-lives, so 11,460 years.</li><li>It works up to about 50,000 years, and only for things that were once alive.</li><li>Physics used: half-life; isotopes.</li></ul>'
				],
				changes: ['− the limits', '+ the rules'],
				metrics: done,
				scene: {
					entities: {
						...bone(180, 170),
						boneL: text(180, 250, '11,460 years', { size: 18, tone: 'result' }),
						rules: panel(
							390,
							90,
							380,
							[
								'alive: 14 decays a minute per gram',
								'dead: halves every 5730 years',
								'quarter left: 2 half-lives',
								'age $= 2 \\times 5730 = 11\\,460$ years'
							],
							{ title: 'The carbon clock', size: 16, lineH: 38 }
						)
					}
				}
			}
		]
	}
};

export default study;
