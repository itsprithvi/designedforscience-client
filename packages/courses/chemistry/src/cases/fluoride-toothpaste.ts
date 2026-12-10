import type { Entity, Tone } from '@dfs/engine';
import { phScale } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/fluoride-toothpaste.md
 * No tooth entity: a tooth is a polygon (tone muted) with an enamel cap
 * polygon (tone blue) on top; dissolving enamel gets small muted counters as
 * pits. The enamel close-up is a model lattice of counters (ids ion<r><c>):
 * Ca²⁺ (given), PO₄³⁻ (accent) and OH⁻ (blue), which turn into F⁻ (teal)
 * in place. The pH scale is the kit's phScale at x 40, w 720.
 *
 * Numbers (python3): enamel (hydroxyapatite) dissolves below about pH 5.5,
 * fluorapatite below about pH 4.5: 10^(5.5 − 4.5) = 10 times the H⁺.
 * H⁺ compared with pH 7: 10^(7 − pH): 5.5 → 32, 5 → 100, 4.5 → 320,
 * 3 → 10 000. 1000 ppm = 1000 g per 1 000 000 g = 1 mg per g; a pea-sized
 * blob (about 0.25 g, typical) holds 0.25 mg of fluoride. F⁻: 9 p, 10 e.
 * Ca10(PO4)6(OH)2 + 2F⁻ → Ca10(PO4)6F2 + 2OH⁻ balances (charge −2 each side).
 */

type Entities = Record<string, Entity>;

const PLAIN = 5.5; // enamel starts to dissolve below this pH
const FLUOR = 4.5; // fluorapatite holds out to about this pH

// ── A tooth ─────────────────────────────────────────────────────────────────
/** A tooth centred on cx, crown top at `top`, scaled by s; `pits` marks dissolving. */
function tooth(cx: number, top: number, s: number, id = '', pits = 0): Entities {
	const P = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? cx + v * s : top + v * s));
	const e: Entities = {
		[`${id}body`]: polygon(
			P([
				-70, 30, -50, 0, -20, 12, 0, 4, 20, 12, 50, 0, 70, 30, 72, 100, 50, 120, 45, 210, 25, 220,
				12, 140, -12, 140, -25, 220, -45, 210, -50, 120, -72, 100
			]),
			{ tone: 'muted', fill: 0.12, width: 2 }
		),
		[`${id}enamel`]: polygon(
			P([
				-70, 30, -50, 0, -20, 12, 0, 4, 20, 12, 50, 0, 70, 30, 72, 95, 56, 92, 54, 40, 40, 22, 18,
				28, 0, 20, -18, 28, -40, 22, -54, 40, -56, 92, -72, 95
			]),
			{ tone: 'blue', fill: 0.35, width: 2 }
		)
	};
	const spots: [number, number][] = [
		[-50, 8],
		[30, 9],
		[-63, 50],
		[62, 60],
		[0, 12]
	];
	spots.slice(0, pits).forEach(([x, y], i) => {
		e[`${id}pit${i}`] = counter(cx + x * s, top + y * s, { r: 5, tone: 'muted' });
	});
	return e;
}

// ── The enamel close-up ─────────────────────────────────────────────────────
type Kind = 'Ca' | 'PO4' | 'OH' | 'F';
const ION: Record<Kind, { tone: Tone; tex: string }> = {
	Ca: { tone: 'given', tex: '$\\ce{Ca^2+}$' },
	PO4: { tone: 'accent', tex: '$\\ce{PO4^3-}$' },
	OH: { tone: 'blue', tex: '$\\ce{OH-}$' },
	F: { tone: 'teal', tex: '$\\ce{F-}$' }
};
const kindAt = (r: number, c: number): Kind => (['Ca', 'PO4', 'OH'] as const)[(r + c) % 3]!;

/** 3 × 7 model lattice, first ion centred at (x0, y0); `fluoride` swaps OH⁻ for F⁻. */
function lattice(x0: number, y0: number, gap: number, fluoride: boolean, name: string): Entities {
	const left = x0 - gap / 2 - 6;
	const bottom = y0 + 2 * gap + gap / 2 + 6;
	const e: Entities = {
		box: rect(left, y0 - gap / 2 - 6, 6 * gap + gap + 12, 2 * gap + gap + 12, {
			tone: 'muted',
			fill: 0.06,
			width: 1.5
		}),
		boxL: text(left, bottom + 22, name, { size: 15, tone: 'muted', anchor: 'start' })
	};
	// Legend: Ca²⁺ and PO₄³⁻ are too wide to write inside their counters.
	const third: Kind = fluoride ? 'F' : 'OH';
	(['Ca', 'PO4', third] as Kind[]).forEach((k, i) => {
		const x = left + 212 + i * 72;
		e[`lg${i}`] = counter(x, bottom + 22, { r: 8, tone: ION[k].tone });
		e[`lgT${i}`] = text(x + 13, bottom + 22, ION[k].tex, { size: 15, anchor: 'start', w: 55 });
	});
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 7; c++) {
			let k = kindAt(r, c);
			if (k === 'OH' && fluoride) k = 'F';
			e[`ion${r}${c}`] = counter(x0 + c * gap, y0 + r * gap, {
				r: gap * 0.4,
				tone: ION[k].tone,
				...(k === 'OH' || k === 'F' ? { text: ION[k].tex } : {})
			});
		}
	return e;
}

/** The two top-row OH⁻ columns: c = 2 and c = 5. */
const TOP_OH = [2, 5];

/** Step 2: acid attacks the enamel. */
function acidScene(): Entities {
	const x0 = 380;
	const y0 = 250;
	const g = 56;
	const e: Entities = {
		...tooth(150, 80, 0.9),
		zoom: circle(150 + 63 * 0.9, 80 + 50 * 0.9, 20, { dashed: true }),
		zoomLine: segment(150 + 63 * 0.9 + 20, 125, 344, 250, {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		toothL: text(150, 320, 'dissolves below pH 5.5', { size: 16, tone: 'error' }),
		...lattice(x0, y0, g, false, 'enamel, a model:'),
		eq: text(560, 50, '$\\ce{H+ + OH- -> H2O}$', { size: 22 }),
		acidL: text(560, 100, 'acid in the plaque', { size: 16, tone: 'error' })
	};
	TOP_OH.forEach((c, i) => {
		const x = x0 + c * g;
		e[`h${i}`] = counter(x, 150, { r: 20, tone: 'error', text: '$\\ce{H+}$' });
		e[`ha${i}`] = segment(x, 174, x, 216, { arrow: 'end', width: 2.5, tone: 'error' });
	});
	return e;
}

/** Step 3: fluoride arrives; after the reveal it sits where OH⁻ was. */
function swapScene(revealed: boolean): Entities {
	const x0 = 380;
	const y0 = 250;
	const g = 56;
	const e: Entities = {
		...tooth(150, 80, 0.9),
		zoom: circle(150 + 63 * 0.9, 80 + 50 * 0.9, 20, { dashed: true }),
		zoomLine: segment(150 + 63 * 0.9 + 20, 125, 344, 250, {
			width: 1.5,
			dashed: true,
			tone: 'muted'
		}),
		...lattice(x0, y0, g, revealed, revealed ? 'fluorapatite, a model:' : 'enamel, a model:')
	};
	if (revealed) {
		e.toothL = text(150, 320, 'holds out to pH 4.5', { size: 16, tone: 'result' });
		e.eq = text(560, 100, '$\\ce{F-}$ takes the place of $\\ce{OH-}$', { size: 20, tone: 'teal' });
	} else {
		e.q = text(150, 320, 'fluoride does: ?', { size: 18, tone: 'unknown' });
		TOP_OH.forEach((c, i) => {
			e[`f${i}`] = counter(x0 + c * g, 150, { r: 20, tone: 'teal', text: '$\\ce{F-}$' });
		});
		e.eq = text(560, 100, 'fluoride ions from toothpaste', { size: 16, tone: 'teal' });
	}
	return e;
}

/** Step 4: the swap, counted. */
function swapWorking(): Entities {
	return {
		eq: text(400, 50, '$\\ce{Ca10(PO4)6(OH)2 + 2F- -> Ca10(PO4)6F2 + 2OH-}$', {
			size: 20,
			w: 720
		}),
		...lattice(90, 200, 52, true, 'fluorapatite, a model:'),
		work: panel(
			470,
			100,
			300,
			[
				'fluorine atom: 9 p, 9 e',
				'fluoride ion: 9 p, 10 e',
				'charge: $9 - 10 = -1$',
				'safe down to pH 4.5, not 5.5',
				'$10^{5.5 - 4.5} = 10$ times the $\\ce{H+}$'
			],
			{ title: 'Fluoride swaps in', size: 17, highlight: 4 }
		)
	};
}

// ── Step 5: change the plaque pH ────────────────────────────────────────────
/** Two significant figures, thousands spaced: 31.6 → '32', 10 000 → '10 000'. */
const fmtTimes = (n: number) => Number(n.toPrecision(2)).toLocaleString('en-US').replace(/,/g, ' ');
const timesH = (ph: number) => fmtTimes(10 ** (7 - ph));
const state = (ph: number, crit: number) =>
	ph > crit + 0.01 ? 'safe' : ph > crit - 0.01 ? 'on the edge' : 'dissolving';
const stateTone = (s: string): Tone =>
	s === 'safe' ? 'result' : s === 'dissolving' ? 'error' : 'accent';
const pitsFor = (ph: number, crit: number) =>
	ph > crit - 0.01 ? 0 : Math.min(5, Math.round((crit - ph) * 2) + 1);

function plaque(ph: number) {
	const a = state(ph, PLAIN);
	const b = state(ph, FLUOR);
	return {
		scene: {
			entities: {
				...tooth(140, 60, 0.8, 'p', pitsFor(ph, PLAIN)),
				pName: text(140, 262, 'no fluoride', { size: 16, tone: 'muted' }),
				pState: text(140, 292, a, { size: 18, tone: stateTone(a) }),
				...tooth(370, 60, 0.8, 'q', pitsFor(ph, FLUOR)),
				qName: text(370, 262, 'with fluoride', { size: 16, tone: 'muted' }),
				qState: text(370, 292, b, { size: 18, tone: stateTone(b) }),
				facts: panel(
					510,
					50,
					260,
					[
						`plaque pH: ${ph}`,
						`$\\ce{H+}$: ${timesH(ph)} × pure water`,
						`no fluoride: ${a}`,
						`with fluoride: ${b}`
					],
					{ title: 'In your mouth', size: 16 }
				),
				scale: phScale(40, 375, 720, { value: ph, valueLabel: `pH ${ph}` })
			}
		},
		metrics: { ph: `${ph}`, safe: 'pH 5.5 · pH 4.5', F: '?' }
	};
}

// ── Step 6: how much fluoride ───────────────────────────────────────────────
function brush(): Entities {
	return {
		handle: rect(500, 250, 250, 26, { tone: 'blue', fill: 0.5, width: 2 }),
		head: rect(440, 244, 70, 38, { tone: 'blue', fill: 0.5, width: 2 }),
		bristles: rect(444, 214, 62, 30, { tone: 'muted', fill: 0.2, width: 1.5 }),
		blob: counter(475, 200, { r: 14, tone: 'teal' }),
		blobL: text(600, 170, 'pea-sized: about 0.25 g', { size: 16, w: 240 }),
		blobA: segment(560, 182, 494, 196, { arrow: 'end', width: 2, tone: 'muted' }),
		tubeL: text(600, 340, 'tube: 1000 ppm fluoride', { size: 16, w: 240 })
	};
}

const START = { ph: 'about 5', safe: '?', F: '?' };
const AFTER2 = { ph: 'about 5', safe: 'pH 5.5', F: '?' };
const AFTER3 = { ph: 'about 5', safe: 'pH 5.5 · pH 4.5', F: '?' };
const DONE = { ph: 'about 5', safe: 'pH 5.5 · pH 4.5', F: '1 mg per g' };

const clampPh = (v: unknown) => Math.max(3, Math.min(7, Math.round(Number(v) * 2) / 2));

const study: CaseStudyInput = {
	category: 'body',
	uses: ['ions', 'ph-scale'],
	lesson: {
		id: 'fluoride-toothpaste',
		title: 'What fluoride does for your teeth',
		summary:
			'After every sweet, acid eats at your teeth. A few fluoride ions from toothpaste swap into the enamel and make it hold out against ten times more acid.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'ph', label: 'Plaque pH' },
			{ key: 'safe', label: 'Enamel safe down to' },
			{ key: 'F', label: 'Fluoride in paste' }
		],
		steps: [
			{
				short: 'After a sweet',
				chapter: 'problem',
				title: 'Why does toothpaste have fluoride in it?',
				body: [
					'Your teeth are covered in <b>enamel</b>, the hardest stuff in your body. Eat a sweet, and bacteria in the sticky film on your teeth, called plaque, turn the sugar into acid.',
					'Within minutes the plaque falls from about pH 7 to about pH 5 (typical values). Your toothpaste tube says “1000 ppm fluoride”. What does the fluoride do?'
				],
				changes: ['+ a tooth with its enamel', '+ plaque pH after a sweet', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...tooth(170, 90, 0.9),
						enL: text(170, 60, 'enamel', { size: 16, tone: 'blue' }),
						info: panel(
							330,
							60,
							430,
							['plaque pH: about 7 → about 5', 'toothpaste: 1000 ppm fluoride', 'fluoride does: ?'],
							{ title: 'After a sweet', size: 18, highlight: 2 }
						),
						scale: phScale(40, 375, 720, {
							value: 5,
							valueLabel: 'plaque after a sweet'
						})
					}
				}
			},
			{
				short: 'Acid meets enamel',
				chapter: 'insight',
				title: 'Acid pulls ions out of the enamel',
				body: [
					'Enamel is a solid made of ions packed together: calcium ions, $\\ce{Ca^2+}$, phosphate ions, $\\ce{PO4^3-}$, and hydroxide ions, $\\ce{OH-}$. Its chemical name is hydroxyapatite.',
					'Acid brings hydrogen ions, $\\ce{H+}$. They grab the hydroxide ions to make water, $\\ce{H+ + OH- -> H2O}$, and the enamel starts to fall apart. This happens <b>below about pH 5.5</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'Saliva slowly brings the pH back up and puts some ions back. Trouble starts when acid comes again and again, all day.'
				},
				changes: ['− the panel and scale', '+ close-up of the enamel', '+ hydrogen ions from acid'],
				metrics: AFTER2,
				scene: { entities: acidScene() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'So what does fluoride do?',
				body: [
					'Toothpaste leaves a few fluoride ions, $\\ce{F-}$, on your teeth each time you brush. Make a guess before you see.'
				],
				revealBody: [
					'<b>Fluoride ions swap into the enamel.</b> Each $\\ce{F-}$ takes the place of an $\\ce{OH-}$. The new solid, called fluorapatite, holds together until about pH 4.5 instead of 5.5.'
				],
				changes: [
					'− the hydrogen ions',
					'+ fluoride ions',
					'~ (after you answer) F⁻ takes OH⁻’s place'
				],
				metrics: AFTER2,
				predict: {
					question: 'Fluoride protects your teeth mainly because…',
					choices: [
						{
							text: 'It kills all the germs in your mouth',
							hint: 'Fluoride slows bacteria down a little, but plaque grows back within hours. Its big effect is on the enamel itself.'
						},
						{
							text: 'It coats each tooth like a layer of paint',
							hint: 'There is no separate layer. The fluoride becomes part of the enamel’s own ions.'
						},
						{
							text: 'Fluoride ions swap into the enamel and make it harder for acid to dissolve',
							correct: true
						},
						{
							text: 'It keeps your mouth alkaline all day',
							hint: 'Toothpaste is about pH 9, but saliva brings your mouth back to about pH 7 within minutes. Acid still comes after every snack.'
						}
					]
				},
				scene: { entities: swapScene(false) },
				live: ({ revealed }) =>
					revealed ? { scene: { entities: swapScene(true) }, metrics: AFTER3 } : {}
			},
			{
				short: 'The swap',
				chapter: 'derive',
				title: 'Why fluoride fits where hydroxide was',
				body: [
					'A fluorine atom has 9 protons and 9 electrons. It gains one electron to become a <b>fluoride ion</b>: 9 protons and 10 electrons, so its charge is $9 - 10 = -1$. That is the same charge as $\\ce{OH-}$, and the two are almost the same size.',
					'So $\\ce{F-}$ slots into the hydroxide places. Fluorapatite is safe down to pH 4.5. One pH step down is 10 times as many $\\ce{H+}$, so it takes acid with <b>10 times as many $\\ce{H+}$</b> to start dissolving it.'
				],
				callout: {
					kind: 'tip',
					text: 'The equation balances: 10 Ca, 6 $\\ce{PO4}$, 2 F and 2 OH on each side, and a charge of −2 on each side.'
				},
				changes: ['− the tooth', '+ the balanced equation', '+ the working'],
				metrics: AFTER3,
				scene: { entities: swapWorking() }
			},
			{
				short: 'Change the pH',
				chapter: 'explore',
				title: 'How sour can it get before enamel dissolves?',
				body: [
					'Drag the slider to change the pH of the plaque. Watch both teeth: one with plain enamel and one where fluoride has swapped in.',
					'Between pH 5.5 and 4.5, plain enamel dissolves but the fluoride enamel holds. Below 4.5, <b>both dissolve</b>, the fluoride one more slowly.'
				],
				callout: {
					kind: 'warn',
					text: 'Fluoride does not make teeth acid-proof. Many fizzy drinks are about pH 3, sour enough to dissolve even fluorapatite. Brushing helps; sipping sweet or sour drinks all day still harms your teeth.'
				},
				changes: ['− the lattice and working', '+ two teeth', '+ slider: plaque pH'],
				metrics: plaque(5).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'ph', label: 'Plaque pH', min: 3, max: 7, step: 0.5, value: 5 }]
				},
				scene: plaque(5).scene,
				live: (v) => plaque(clampPh(v.ph))
			},
			{
				short: 'How much fluoride?',
				chapter: 'derive',
				title: 'What “1000 ppm” means',
				body: [
					'ppm means <b>parts per million</b>. 1000 ppm is 1000 g of fluoride in every 1 000 000 g of toothpaste. Divide both by 1000: 1 g in every 1000 g, which is <b>1 mg in every 1 g</b>.',
					'A pea-sized blob is about 0.25 g (a typical amount). It holds $0.25 \\times 1 = 0.25$ mg of fluoride: a tiny amount, but enough to swap into the surface of your teeth.'
				],
				callout: {
					kind: 'tip',
					text: 'After brushing, spit out the foam but don’t rinse with water, so the fluoride stays on your teeth. Young children need only a pea-sized blob, or a smear for under-threes, and should not swallow it.'
				},
				changes: [
					'− the teeth and slider',
					'+ a toothbrush with a pea-sized blob',
					'+ ppm working'
				],
				metrics: DONE,
				scene: {
					entities: {
						work: panel(
							40,
							60,
							360,
							[
								'1000 ppm: 1000 g in 1 000 000 g',
								'÷ 1000: 1 g in 1000 g',
								'= 1 mg in every 1 g',
								'pea-sized blob: about 0.25 g',
								'fluoride: $0.25 \\times 1 = 0.25$ mg'
							],
							{ title: 'Parts per million', size: 17, highlight: 2 }
						),
						...brush()
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Enamel is made of ions: $\\ce{Ca^2+}$, $\\ce{PO4^3-}$ and $\\ce{OH-}$.</li><li>Acid’s $\\ce{H+}$ pulls out $\\ce{OH-}$ as water, so enamel dissolves below about <b>pH 5.5</b>.</li><li>Fluoride ions, $\\ce{F-}$, have the same charge as $\\ce{OH-}$ and swap into its place. Fluorapatite holds out to about <b>pH 4.5</b>: 10 times as many $\\ce{H+}$.</li><li>1000 ppm fluoride is 1 mg in every gram of toothpaste.</li><li>Chemistry used: ions; the pH scale.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Many towns also add a little fluoride to drinking water, about 0.7 mg per litre, for the same reason.'
				},
				changes: ['− the toothbrush', '+ a tooth and the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...tooth(170, 100, 0.9),
						enL: text(170, 70, 'enamel', { size: 16, tone: 'blue' }),
						rules: panel(
							330,
							80,
							430,
							[
								'acid: $\\ce{H+ + OH- -> H2O}$',
								'plain enamel: safe above pH 5.5',
								'$\\ce{F-}$ swaps in for $\\ce{OH-}$',
								'fluorapatite: safe above pH 4.5',
								'1000 ppm = 1 mg per g'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
