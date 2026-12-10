import type { Entity } from '@dfs/engine';
import { molecule } from '@dfs/kit-chem-2d';
import {
	at,
	counter,
	dot,
	numberLine,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/ocean-acidification.md
 * The sea is a blue `rect`; the zoomed pH line is a `numberLine` from 7.6 to
 * 8.3 (step 0.1) at x 100, width 600, with `dot`s for 1750 and now; the H⁺
 * bars are `rect`s, 120 scene units for the 1750 amount; the shell is a
 * `polygon` fan with ridge `segment`s.
 *
 * Numbers (checked with python3): each 0.1 step down in pH multiplies H⁺ by
 * 10^0.1 = 1.259 (1.26^10 = 10.09). Slider 8.2 … 7.7: × 1.00, 1.26, 1.58,
 * 2.00, 2.51, 3.16. The often-quoted 30 % uses 8.25 → 8.14: 10^0.11 = 1.29.
 */

type Entities = Record<string, Entity>;

const LINE = { x: 100, width: 600, min: 7.6, max: 8.3 };
const px = (ph: number) => at(LINE, ph);
const times = (ph: number) => Math.pow(10, 8.2 - ph);

function phLine(y: number, now = 8.1, nowLabel = 'today'): Entities {
	const same = Math.abs(now - 8.2) < 1e-6;
	return {
		line: numberLine({ ...LINE, y, step: 0.1 }),
		d1750: dot(px(8.2), y, { label: same ? '' : '1750', tone: 'given', alpha: same ? 0 : 1 }),
		dNow: dot(px(now), y, { label: nowLabel, tone: 'accent' })
	};
}

// ── Step 1: the air, the sea and the zoomed pH line ─────────────────────────
function intro(): Entities {
	return {
		air: text(400, 40, 'air: $\\ce{CO2}$ up from 280 to about 420 ppm', { size: 18 }),
		a1: segment(150, 62, 150, 126, { width: 3, arrow: 'end', tone: 'accent' }),
		a2: segment(650, 62, 650, 126, { width: 3, arrow: 'end', tone: 'accent' }),
		a1L: text(400, 95, 'about a quarter of our $\\ce{CO2}$ ends up in the sea', {
			size: 16,
			tone: 'muted'
		}),
		sea: rect(40, 135, 720, 95, { tone: 'blue', fill: 0.3, width: 1.5 }),
		seaL: text(400, 182, 'the sea', { size: 18, tone: 'blue' }),
		...phLine(310),
		cap: text(400, 372, 'surface sea pH, zoomed in', { size: 16, tone: 'muted', bold: false }),
		q: text(400, 410, 'How many times as many $\\ce{H+}$ as in 1750?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

// ── Step 2: carbonic acid ───────────────────────────────────────────────────
function carbonic(): Entities {
	return {
		eq1: text(400, 55, '$\\ce{CO2 + H2O <=> H2CO3}$', { size: 26 }),
		cap1: text(400, 112, 'carbon dioxide + water ⇌ carbonic acid', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		eq2: text(400, 165, '$\\ce{H2CO3 <=> H+ + HCO3-}$', { size: 26 }),
		cap2: text(400, 222, 'carbonic acid gives away a hydrogen ion', {
			size: 16,
			tone: 'muted',
			bold: false
		}),
		co2: molecule(130, 315, 'carbon-dioxide', { mode: 'ball', r: 16 }),
		plus1: text(230, 315, '+', { size: 24 }),
		h2o: molecule(315, 310, 'water', { mode: 'ball', r: 16 }),
		arr: segment(395, 315, 465, 315, { width: 3, arrow: 'end' }),
		hp: counter(530, 315, { r: 24, tone: 'error', text: '$\\ce{H+}$' }),
		plus2: text(590, 315, '+', { size: 24 }),
		hco3: text(675, 315, '$\\ce{HCO3-}$', { size: 24 }),
		co2L: text(130, 395, 'carbon dioxide', { size: 16, bold: false }),
		h2oL: text(315, 395, 'water', { size: 16, bold: false }),
		hpL: text(530, 395, 'hydrogen ion', { size: 16, bold: false }),
		hco3L: text(680, 395, 'hydrogencarbonate', { size: 16, bold: false })
	};
}

// ── Step 3: the guess ───────────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	return {
		...phLine(260),
		arr: segment(px(8.2), 200, px(8.1), 200, { width: 3, arrow: 'end', tone: 'accent' }),
		q: revealed
			? text(400, 140, '× 1.26 as many $\\ce{H+}$', { size: 26, tone: 'result' })
			: text(400, 140, '? × as many $\\ce{H+}$', { size: 26, tone: 'unknown' }),
		rule: text(400, 370, 'each whole step down: × 10', { size: 18, tone: 'muted', bold: false })
	};
}

// ── Step 4: a tenth of a step ───────────────────────────────────────────────
function tenth(): Entities {
	return {
		work: panel(
			30,
			50,
			430,
			[
				'1 whole step down: × 10',
				'10 small steps of 0.1 = 1 whole step',
				'each small step: the same number,',
				'used 10 times over, makes 10',
				'$1.26^{10} \\approx 10$',
				'0.1 step: × 1.26 = 26 % more $\\ce{H+}$'
			],
			{ title: 'A tenth of a pH step', size: 17, lineH: 42, highlight: 5 }
		),
		drops: table(
			510,
			70,
			[
				['pH drop', '$\\ce{H+}$'],
				['0.1', '× 1.26'],
				['0.2', '× 1.58'],
				['0.5', '× 3.16'],
				['1.0', '× 10']
			],
			{ colW: [120, 120], rowH: 46, size: 17, highlightRow: 1, tone: 'accent' }
		),
		note: text(400, 405, 'pH 8.2 → 8.1 is a drop of 0.1', { size: 20, tone: 'result' })
	};
}

// ── Step 5: drag the pH ─────────────────────────────────────────────────────
const SLIDE = [7.7, 7.8, 7.9, 8.0, 8.1, 8.2];
const yearOf = (p: number) =>
	p >= 8.15
		? '1750'
		: p >= 8.05
			? 'today'
			: p >= 7.85
				? 'if $\\ce{CO2}$ keeps rising'
				: 'by 2100 if emissions stay high';

function drag(p: number) {
	const r = times(p);
	const rs = r.toFixed(2);
	const pct = Math.round((r - 1) * 100);
	const ph = p.toFixed(1);
	const e: Entities = {
		top: text(400, 40, `pH ${ph}: ${yearOf(p)}`, { size: 20 }),
		...phLine(120, p, 'now'),
		head: text(400, 178, 'hydrogen ions in the same amount of sea water', {
			size: 15,
			tone: 'muted',
			bold: false
		}),
		b0L: text(70, 215, '1750', { size: 17, anchor: 'start' }),
		b0: rect(190, 197, 120, 36, { tone: 'muted', fill: 0.4, width: 1.5 }),
		b0V: text(600, 215, '× 1', { size: 17, anchor: 'start' }),
		b1L: text(70, 275, `pH ${ph}`, { size: 17, anchor: 'start' }),
		b1: rect(190, 257, 120 * r, 36, { tone: 'error', fill: 0.5, width: 1.5 }),
		b1V: text(600, 275, `× ${rs}`, { size: 17, anchor: 'start', tone: 'error' }),
		res: text(
			400,
			350,
			pct === 0 ? 'the same as in 1750' : `× ${rs} as many $\\ce{H+}$: ${pct} % more`,
			{ size: 20, tone: 'result' }
		)
	};
	return {
		scene: { entities: e },
		metrics: { ph, more: `× ${rs}`, kind: 'alkaline' }
	};
}

// ── Step 6: the shell ───────────────────────────────────────────────────────
function shell(): Entities {
	const cx = 200;
	const cy = 320;
	const R = 130;
	const pts: number[] = [cx, cy];
	const out: Entities = {};
	for (let i = 0; i <= 14; i++) {
		const a = ((20 + (i * 140) / 14) * Math.PI) / 180;
		const rr = i % 2 === 0 ? R : R - 10;
		pts.push(cx + rr * Math.cos(a), cy - rr * Math.sin(a));
		if (i % 2 === 0 && i > 0 && i < 14)
			out[`ridge${i}`] = segment(cx, cy, cx + R * Math.cos(a), cy - R * Math.sin(a), {
				width: 1.5,
				tone: 'muted'
			});
	}
	return {
		shell: polygon(pts, { tone: 'accent', fill: 0.25, width: 2 }),
		...out,
		shellL: text(cx, 365, 'shell: calcium carbonate', { size: 17 }),
		shellF: text(cx, 400, '$\\ce{CaCO3}$', { size: 20 }),
		eq: text(565, 120, '$\\ce{H+ + CO3^2- -> HCO3-}$', { size: 24 }),
		t1: text(565, 185, 'extra $\\ce{H+}$ grab carbonate ions', { size: 17 }),
		t2: text(565, 230, 'fewer $\\ce{CO3^2-}$ left to build shells', { size: 17 }),
		t3: text(565, 300, 'corals, oysters, mussels,', { size: 17, tone: 'muted', bold: false }),
		t4: text(565, 330, 'tiny sea snails', { size: 17, tone: 'muted', bold: false })
	};
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...phLine(170),
		ans: text(400, 270, '× 1.26 = 26 % more $\\ce{H+}$', { size: 24, tone: 'result' }),
		still: text(400, 330, 'still alkaline, but less so', { size: 20 })
	};
}

const study: CaseStudyInput = {
	category: 'planet',
	uses: ['ph-scale', 'acids-and-bases-around-us'],
	lesson: {
		id: 'ocean-acidification',
		title: 'A sea that is turning sour',
		summary:
			'The sea’s pH has slipped from about 8.2 to about 8.1. That sounds tiny. Work out how many more hydrogen ions it means, and why shellfish care.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'ph', label: 'Sea pH' },
			{ key: 'more', label: 'H⁺ compared with 1750' },
			{ key: 'kind', label: 'Acid or alkali' }
		],
		steps: [
			{
				short: 'A souring sea',
				chapter: 'problem',
				title: 'How much more acidic is the sea than in 1750?',
				body: [
					'Since 1750, burning coal, oil and gas has raised the carbon dioxide in the air from 280 to about <b>420 ppm</b>. About a quarter of the carbon dioxide we release dissolves in the sea.',
					'Over the same time, the pH of the surface sea has fallen from about <b>8.2</b> to about <b>8.1</b>. Is that a tiny change, or a big one?'
				],
				callout: {
					kind: 'concept',
					text: 'ppm means parts per million: 420 ppm is 420 molecules of carbon dioxide in every million molecules of air.'
				},
				changes: ['+ the air and the sea', '+ zoomed pH line: 8.2 then, 8.1 now', '+ the question'],
				metrics: { ph: '8.2 → 8.1', more: '?', kind: 'alkaline' },
				scene: { entities: intro() }
			},
			{
				short: 'Where acid comes from',
				chapter: 'insight',
				title: 'Carbon dioxide + water makes a weak acid',
				body: [
					'When carbon dioxide dissolves, some of it reacts with water to make <b>carbonic acid</b>, $\\ce{H2CO3}$. Like every acid, it gives away hydrogen ions, $\\ce{H+}$, in water.',
					'It is a weak acid: only a few of its molecules give up an $\\ce{H+}$. But the sea is huge and the carbon dioxide keeps coming, so the number of $\\ce{H+}$ ions in the sea creeps up, and its pH goes down.'
				],
				callout: {
					kind: 'concept',
					text: 'Soda water is acidic for the same reason: it is water with carbon dioxide forced into it.'
				},
				changes: ['− the air, sea and pH line', '+ the two equations', '+ molecules giving an H⁺'],
				metrics: { ph: '8.2 → 8.1', more: '?', kind: 'alkaline' },
				scene: { entities: carbonic() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'pH 8.2 to 8.1: how many more H⁺?',
				body: [
					'From the pH lesson: each whole step down the pH scale means <b>10 times</b> as many hydrogen ions. Here the pH fell by only a tenth of a step.'
				],
				revealBody: [
					'<b>About 26 % more</b>, or 1.26 times as many. A small-looking change in pH is a big change in hydrogen ions. The next step shows where 1.26 comes from.'
				],
				changes: ['− the equations', '+ the zoomed pH line', '~ (after you answer) × 1.26'],
				metrics: { ph: '8.2 → 8.1', more: '?', kind: 'alkaline' },
				predict: {
					question: 'The sea went from pH 8.2 to 8.1. How many more hydrogen ions does it hold?',
					choices: [
						{
							text: 'About 1 % more: 0.1 out of 8.2 is tiny',
							hint: 'pH is not an amount you can take a percentage of. Each step is a multiplication: whole steps are × 10.'
						},
						{ text: 'About 26 % more', correct: true },
						{
							text: '10 times as many: pH went down',
							hint: '10 times is a whole step, like 8.2 to 7.2. This is a tenth of a step.'
						},
						{
							text: 'None: the sea is still alkaline',
							hint: 'Alkaline liquids hold some $\\ce{H+}$ too. A lower pH always means more of them.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { ph: '8.2 → 8.1', more: '× 1.26', kind: 'alkaline' }
							}
						: {}
			},
			{
				short: 'A tenth of a step',
				chapter: 'derive',
				title: 'Ten small steps make one ×10 step',
				body: [
					'A whole step down the pH scale is × 10. Ten small steps of 0.1 make one whole step, so each small step must multiply the hydrogen ions by the same number, ten times over, to reach 10.',
					'That number is about <b>1.26</b>: $1.26 \\times 1.26 \\times \\ldots$ (ten times) $\\approx 10$. So pH 8.2 to 8.1 means <b>1.26 times as many</b> $\\ce{H+}$, about 26 % more.'
				],
				callout: {
					kind: 'insight',
					text: 'You may read “30 % more acidic”. That uses slightly different start and end values (8.25 and 8.14, a drop of 0.11): $10^{0.11} \\approx 1.29$, about 30 %.'
				},
				changes: ['− the pH line', '+ the working', '+ table of pH drops'],
				metrics: { ph: '8.2 → 8.1', more: '× 1.26', kind: 'alkaline' },
				scene: { entities: tenth() }
			},
			{
				short: 'Keep going',
				chapter: 'explore',
				title: 'Drag the pH down',
				body: [
					'Drag the sea’s pH down, 0.1 at a time. Each 0.1 multiplies the hydrogen ions by another 1.26.',
					'At pH 7.9 the sea would hold <b>twice</b> as many $\\ce{H+}$ as in 1750. If emissions stay high, forecasts put the surface sea at about 7.7 to 7.8 by 2100: 2.5 to 3.2 times as many.'
				],
				changes: ['− the working', '+ pH slider', '+ H⁺ bars: 1750 and now'],
				metrics: drag(8.1).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'ph', label: 'Sea pH', min: 7.7, max: 8.2, step: 0.1, value: 8.1, snaps: SLIDE }
					]
				},
				scene: drag(8.1).scene,
				live: (vars) => {
					const x = Number(vars.ph);
					const p = SLIDE.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
					return drag(p);
				}
			},
			{
				short: 'Shells in trouble',
				chapter: 'insight',
				title: 'Extra H⁺ steal the shell builders',
				body: [
					'Corals, oysters, mussels and tiny sea snails build their shells from <b>calcium carbonate</b>, $\\ce{CaCO3}$. They take the carbonate ions, $\\ce{CO3^2-}$, from the sea water.',
					'The extra hydrogen ions grab carbonate ions and turn them into hydrogencarbonate, $\\ce{HCO3-}$. With fewer carbonate ions left, building a shell takes more work, and thin shells can even start to dissolve.'
				],
				callout: {
					kind: 'warn',
					text: 'The sea is not acidic: at pH 8.1 it is still alkaline. “Acidification” means it is moving towards acid, and that move alone is enough to harm shell-builders.'
				},
				changes: ['− bars and slider', '+ a shell', '+ H⁺ grabbing carbonate'],
				metrics: { ph: '8.1', more: '× 1.26', kind: 'still alkaline' },
				scene: { entities: shell() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Carbon dioxide dissolves in sea water and makes carbonic acid, which gives away $\\ce{H+}$.</li><li>The surface sea has gone from about pH 8.2 to about 8.1 since 1750.</li><li>Each whole pH step is × 10, so a step of 0.1 is × 1.26: about 26 % more $\\ce{H+}$.</li><li>The extra $\\ce{H+}$ take carbonate ions that corals and shellfish need for their shells.</li><li>Chemistry used: the pH scale; acids and bases around us.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Small pH numbers hide big changes. Whenever you see a pH change, turn it into “times as many $\\ce{H+}$” before you decide whether it matters.'
				},
				changes: ['− the shell', '+ the pH line with the answer'],
				metrics: { ph: '8.2 → 8.1', more: '× 1.26', kind: 'still alkaline' },
				scene: { entities: recapScene() }
			}
		]
	}
};

export default study;
