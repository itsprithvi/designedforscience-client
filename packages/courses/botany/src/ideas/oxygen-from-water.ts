import type { Entity } from '@dfs/engine';
import { organelle } from '@dfs/kit-bio-2d';
import { molecule } from '@dfs/kit-chem-2d';
import { circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the oxygen plants give off comes from water, not from CO₂.
 *
 * Facts (checked):
 * - 6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O balances (C 6; H 24; O 24) and
 *   shows the oxygen: 12 O from water → 6 O₂; 12 O from CO₂ → 6 in sugar
 *   and 6 in new water.
 * - C. B. van Niel (1930s): sulfur bacteria use H₂S and give off sulfur, not
 *   oxygen; he proposed that plants split water in the same way.
 * - S. Ruben, M. Randall, M. Kamen and J. L. Hyde (1941), J. Am. Chem. Soc.
 *   63: 877, used ¹⁸O-labelled water or CO₂/bicarbonate with the green alga
 *   Chlorella: the O₂ matched the labelled water. ¹⁸O can exchange between
 *   water and dissolved CO₂, so the result was disputed; later, more careful
 *   experiments confirmed it.
 * - Photosystem II's manganese–calcium cluster: 2H₂O → O₂ + 4H⁺ + 4e⁻.
 *   PSII uses one photon per electron, so at least 4 photons per O₂ there
 *   (the whole light reactions, both photosystems, need at least 8).
 * - In respiration O₂ is the final electron acceptor and becomes water; the
 *   oxygen in exhaled CO₂ comes from food and water.
 * - A resting adult uses about 250 mL of O₂ a minute (3.5 mL/kg/min × 70 kg).
 * - Roughly half of Earth's photosynthesis (net primary production) is in
 *   the oceans, mostly by phytoplankton.
 *
 * The flask, flow boxes, atoms and loop are built from generic shapes; the
 * molecules are chem-2d ball-and-stick, heavy oxygen ringed in violet.
 */

type Entities = Record<string, Entity>;

const H2O = (x: number, y: number, heavy = false, o: Record<string, unknown> = {}) =>
	molecule(x, y, 'water', {
		mode: 'ball',
		r: 13,
		spread: 0.65,
		lonePairs: [],
		atomTones: heavy ? ['unknown', '', ''] : undefined,
		...o
	});
const CO2 = (x: number, y: number, heavy = false, o: Record<string, unknown> = {}) =>
	molecule(x, y, 'carbon-dioxide', {
		mode: 'ball',
		r: 13,
		spread: 0.65,
		atomTones: heavy ? ['', 'unknown', 'unknown'] : undefined,
		...o
	});
const O2 = (x: number, y: number, heavy = false, o: Record<string, unknown> = {}) =>
	molecule(x, y, 'oxygen', {
		mode: 'ball',
		r: 13,
		spread: 0.65,
		atomTones: heavy ? ['unknown', 'unknown'] : undefined,
		...o
	});

/** The "common idea" tag. */
const tag = (x: number, y: number, w: number, label = 'common idea'): Entities => ({
	tagBox: rect(x, y, w, 34, { tone: 'error', fill: 0.08, width: 2, dashed: true }),
	tagT: text(x + w / 2, y + 17, label, { size: 16, tone: 'error' })
});

/** A labelled box. */
const box = (
	id: string,
	x: number,
	y: number,
	w: number,
	label: string,
	tone: 'muted' | 'blue' | 'given' | 'error'
): Entities => ({
	[id]: rect(x, y, w, 52, { tone, fill: 0.15, width: 2 }),
	[`${id}T`]: text(x + w / 2, y + 26, label, { size: 17, tone: tone === 'muted' ? 'ink' : tone })
});

// ── Step 2 (and recap): where each oxygen goes ─────────────────────────────
function flow(): Entities {
	return {
		eq: text(400, 52, '$\\ce{6CO2 + 12H2O ->[light] C6H12O6 + 6O2 + 6H2O}$', { size: 22 }),
		...box('fCO2', 50, 130, 200, 'carbon dioxide', 'muted'),
		...box('fH2O', 50, 280, 200, 'water', 'blue'),
		...box('fSug', 560, 110, 190, 'sugar', 'given'),
		...box('fNew', 560, 190, 190, 'new water', 'blue'),
		...box('fO2', 560, 290, 190, 'oxygen gas, O₂', 'error'),
		a1: segment(255, 150, 552, 136, { tone: 'muted', width: 3, arrow: 'end' }),
		a2: segment(255, 166, 552, 214, { tone: 'muted', width: 3, arrow: 'end' }),
		a1T: text(400, 120, 'its oxygen', { size: 15, tone: 'muted' }),
		a3: segment(255, 306, 552, 316, { tone: 'blue', width: 5, arrow: 'end' }),
		a3T: text(400, 290, 'its oxygen', { size: 15, tone: 'blue' }),
		note: text(400, 400, 'all the oxygen of the split water ends up in the O₂', { size: 16 })
	};
}

// ── Step 4: the heavy-oxygen experiment ────────────────────────────────────
function tracer(which: 'water' | 'co2') {
	const w = which === 'water';
	const out: Entities = {
		head: text(400, 36, w ? 'heavy water in → heavy O₂ out' : 'heavy CO₂ in → ordinary O₂ out', {
			size: 19
		}),
		inT: text(130, 96, 'fed in', { size: 16 }),
		w0: H2O(85, 150, w),
		w1: H2O(175, 150, w),
		w2: H2O(85, 215, w),
		w3: H2O(175, 215, w),
		c0: CO2(130, 290, !w),
		c1: CO2(130, 350, !w),
		feed: segment(235, 240, 292, 240, { tone: 'muted', width: 3, arrow: 'end' }),
		flask: rect(300, 130, 200, 230, { tone: 'blue', fill: 0.08, width: 2.5 }),
		flaskT: text(400, 384, 'green algae in light', { size: 15 }),
		out: segment(500, 170, 570, 130, { tone: 'muted', width: 3, arrow: 'end' }),
		outT: text(670, 96, 'given off', { size: 16 }),
		o0: O2(620, 150, w),
		o1: O2(710, 150, w),
		sug: rect(560, 250, 210, 70, { tone: 'given', fill: 0.15, width: 2 }),
		sugT: text(665, 272, 'sugar and new water', { size: 15, tone: 'given' }),
		sugT2: text(665, 298, w ? 'ordinary oxygen' : 'heavy oxygen', { size: 15, bold: !w }),
		key: circle(250, 418, 9, { tone: 'unknown' }),
		keyT: text(268, 418, 'violet ring = heavy oxygen, ¹⁸O (idealised)', {
			size: 14,
			anchor: 'start'
		})
	};
	const algae: [number, number][] = [
		[340, 180],
		[400, 220],
		[460, 170],
		[350, 290],
		[430, 310],
		[470, 250],
		[380, 260]
	];
	algae.forEach(([x, y], i) => {
		out[`alga${i}`] = circle(x, y, 10, { tone: 'result', filled: true });
	});
	return { scene: { entities: out } };
}

// ── Step 5: splitting water, slider ────────────────────────────────────────
function split(n: number) {
	const out: Entities = {
		chl: organelle(190, 120, 'chloroplast', {
			s: 0.75,
			highlight: 'granum',
			label: 'a chloroplast'
		}),
		eq: text(590, 64, '$\\ce{2H2O -> O2 + 4H+ + 4e-}$', { size: 22 }),
		calc: panel(
			420,
			100,
			350,
			[
				`O₂ given off: ${n}`,
				`water molecules split: ${2 * n}`,
				`H⁺ ions and electrons: ${4 * n} of each`,
				`light into PSII: at least ${4 * n} photons`
			],
			{ title: 'Photosystem II', size: 16, highlight: 1 }
		),
		rowT: text(400, 296, 'water molecules: bright ones are split', { size: 15, tone: 'blue' })
	};
	for (let i = 0; i < 12; i++)
		out[`w${i}`] = H2O(62 + i * 61, 336, i < 2 * n, { r: 11, alpha: i < 2 * n ? 1 : 0.3 });
	for (let i = 0; i < 6; i++)
		out[`o${i}`] = O2(150 + i * 100, 400, true, { r: 11, alpha: i < n ? 1 : 0 });
	return { scene: { entities: out }, metrics: {} };
}

// ── Step 6: the oxygen loop ────────────────────────────────────────────────
function loop(): Entities {
	return {
		...box('n1', 50, 84, 200, 'water', 'blue'),
		...box('n2', 550, 84, 200, 'O₂ in the air', 'error'),
		...box('n3', 550, 304, 200, 'your cells', 'given'),
		...box('n4', 50, 304, 200, 'water again', 'blue'),
		l1: segment(255, 110, 545, 110, { tone: 'result', width: 3, arrow: 'end' }),
		l1T: text(400, 86, 'a leaf splits it, using light', { size: 15, tone: 'result' }),
		l2: segment(650, 142, 650, 298, { tone: 'error', width: 3, arrow: 'end' }),
		l2T: text(636, 180, 'you breathe it in', { size: 15, anchor: 'end' }),
		l3: segment(545, 330, 255, 330, { tone: 'accent', width: 3, arrow: 'end' }),
		l3T: text(400, 356, 'mitochondria turn it into water', { size: 15, tone: 'accent' }),
		l4: segment(150, 298, 150, 142, { tone: 'blue', width: 3, arrow: 'end' }),
		l4T: text(166, 180, 'rain, rivers, roots', { size: 15, anchor: 'start' }),
		mid: text(400, 250, 'the same oxygen atoms, round and round', { size: 16, tone: 'muted' }),
		rate: text(400, 410, 'at rest you take in about 250 mL of O₂ a minute', { size: 15 })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['photosynthesis-basics', 'light-reactions', 'aerobic-respiration'],
	lesson: {
		id: 'oxygen-from-water',
		title: 'The oxygen from plants comes from water',
		summary:
			'Plants take in carbon dioxide and give out oxygen, so surely the oxygen comes from the CO₂? It does not. Every O₂ a leaf gives off was torn out of water by light.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say where the oxygen plants give off comes from', step: 2 },
			{ text: 'Describe how heavy oxygen showed it', step: 4 },
			{ text: 'Count the water molecules split for each O₂', step: 5 },
			{ text: 'Follow an oxygen atom from water to air and back', step: 6 }
		],
		metrics: [],
		steps: [
			{
				short: 'Oxygen from CO₂?',
				chapter: 'problem',
				title: 'Where does a plant’s oxygen come from?',
				body: [
					'A leaf takes in carbon dioxide, $\\ce{CO2}$, and gives out oxygen, $\\ce{O2}$. It keeps the carbon to build sugar.',
					'So the usual picture is that the plant pulls the carbon off each $\\ce{CO2}$ and lets the two oxygen atoms go. <b>Is the oxygen we breathe the leftover of carbon dioxide?</b>'
				],
				changes: ['+ a CO₂ molecule', '+ the common picture: carbon kept, oxygen let go'],
				scene: {
					entities: {
						...tag(40, 40, 220),
						co2: CO2(170, 210, false, { r: 18, spread: 1, label: 'carbon dioxide' }),
						arr: segment(260, 210, 360, 210, { tone: 'error', width: 3, arrow: 'end' }),
						arrT: text(310, 186, 'in the leaf', { size: 15, tone: 'error' }),
						cAtom: molecule(
							430,
							210,
							{ els: ['C'], xy: [0, 0], bonds: [] },
							{ r: 18, label: 'carbon kept' }
						),
						o2: O2(610, 210, false, { r: 18, spread: 1, label: 'O₂ let go?' }),
						q: text(400, 360, 'Is the O₂ the leftover of CO₂?', { size: 18 })
					}
				}
			},
			{
				short: 'Water, split',
				chapter: 'insight',
				title: 'The oxygen comes from water',
				body: [
					'<b>The oxygen a plant gives off comes from water molecules that it splits using light; the oxygen of carbon dioxide ends up in sugar and in new water.</b>',
					'The equation is usually written $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$, which hides this. Written with 12 water molecules in and 6 out, you can follow each oxygen atom.'
				],
				changes: ['− the common picture', '+ the full equation', '+ where each oxygen goes'],
				scene: { entities: flow() }
			},
			{
				short: 'Heavy oxygen',
				chapter: 'derive',
				title: 'How do we know? Give the oxygen a tag',
				body: [
					'In the 1930s Cornelis van Niel noticed that some bacteria use hydrogen sulfide, $\\ce{H2S}$, instead of water and make sulfur, not oxygen. He suggested plants split water the same way.',
					'To test it, Samuel Ruben, Martin Kamen and colleagues (1941) used <b>heavy oxygen</b>, ¹⁸O: it has two extra neutrons, so it behaves almost the same in chemistry but weighs more, and a mass spectrometer can tell it apart. Their result was argued over, because heavy oxygen can swap between water and dissolved CO₂; later, more careful experiments confirmed it.'
				],
				changes: ['− the boxes', '+ ordinary and heavy oxygen atoms'],
				scene: {
					entities: {
						lab1: text(230, 60, 'ordinary oxygen', { size: 17 }),
						lab2: text(570, 60, 'heavy oxygen', { size: 17, tone: 'unknown' }),
						a16: circle(230, 190, 70, { tone: 'error', filled: true }),
						a16T: text(230, 190, '¹⁶O', { size: 28 }),
						a16N: text(230, 290, '8 protons, 8 neutrons', { size: 16 }),
						a18: circle(570, 190, 80, { tone: 'unknown', filled: true }),
						a18T: text(570, 190, '¹⁸O', { size: 28, tone: 'unknown' }),
						a18N: text(570, 300, '8 protons, 10 neutrons', { size: 16 }),
						same: text(400, 350, 'almost the same chemistry, one-eighth heavier', { size: 17 }),
						ms: text(400, 395, 'a mass spectrometer sorts molecules by their mass', {
							size: 15,
							tone: 'muted'
						})
					}
				}
			},
			{
				short: 'Tag the water',
				chapter: 'explore',
				title: 'Tag the water, or tag the CO₂',
				body: [
					'Give green algae water made with heavy oxygen and ordinary carbon dioxide: the oxygen gas they give off comes out heavy. Give them heavy carbon dioxide and ordinary water: the oxygen gas comes out ordinary, and the heavy oxygen ends up in sugar and water.',
					'Switch between the two. In this idealised picture every tagged atom is shown; in a real experiment only a small share of the atoms are heavy, and that share is what is measured.'
				],
				changes: [
					'− the atoms',
					'+ the flask of algae',
					'+ toggle: which molecule carries the heavy oxygen'
				],
				interact: {
					kind: 'toggle',
					key: 'tag',
					label: 'Heavy oxygen in',
					value: 'water',
					options: [
						{ value: 'water', label: 'the water' },
						{ value: 'co2', label: 'the CO₂' }
					]
				},
				scene: tracer('water').scene,
				live: (v) => tracer(String(v.tag) === 'co2' ? 'co2' : 'water')
			},
			{
				short: 'Two waters per O₂',
				chapter: 'explore',
				title: 'Light pulls water apart',
				body: [
					'Inside the chloroplast, light knocks an electron out of a chlorophyll molecule in <b>photosystem II</b>. To replace it, a small cluster of manganese and calcium atoms pulls electrons out of water. Two water molecules give one $\\ce{O2}$, four hydrogen ions and four electrons.',
					'The plant wants the electrons and hydrogen ions: they power the making of sugar. The oxygen is a by-product. Slide to make more $\\ce{O2}$.'
				],
				changes: [
					'− the flask',
					'+ a chloroplast and the water-splitting equation',
					'+ slider: O₂ molecules made'
				],
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'O₂ molecules', min: 1, max: 6, step: 1, value: 2 }]
				},
				scene: split(2).scene,
				live: (v) => split(Math.min(6, Math.max(1, Math.round(Number(v.n) || 1))))
			},
			{
				short: 'Your next breath',
				chapter: 'insight',
				title: 'The oxygen in your breath was once water',
				body: [
					'Nearly all the oxygen in the air (it is about 21% of the air) was released by photosynthesis splitting water, and roughly half of today’s photosynthesis happens in the oceans, in tiny <b>phytoplankton</b>.',
					'At rest you take in about 250 mL of oxygen a minute. In your mitochondria it takes up electrons and hydrogen and becomes <b>water</b> again. The mirror of the myth: the carbon dioxide you breathe out gets its oxygen from your food and water, not from the O₂ you breathed in.'
				],
				changes: ['− the chloroplast', '+ the oxygen loop: water → air → you → water'],
				scene: { entities: loop() }
			},
			{
				short: 'Not from CO₂',
				chapter: 'insight',
				title: 'What this does NOT say',
				body: [
					'In photosynthesis, carbon dioxide is not split into carbon and oxygen gas. Its carbon is built into sugar, and, keeping the books as in the equation, half its oxygen goes into the sugar and half into new water.',
					'It also does not say plants only give out oxygen. Plants <b>respire</b> all the time, day and night, taking in oxygen like we do; in light they simply make more than they use.'
				],
				callout: {
					kind: 'warn',
					text: 'Myth: the O₂ from a plant is the leftover of CO₂. Truth: it comes from water split by light. And plants use oxygen too: they respire day and night.'
				},
				changes: ['− the loop', '+ the myth crossed out, beside what happens'],
				scene: {
					entities: {
						...tag(60, 60, 280),
						co2: CO2(110, 200, false, { r: 14, spread: 0.8 }),
						arr: segment(172, 200, 214, 200, { tone: 'error', width: 3, arrow: 'end' }),
						cAtom: molecule(240, 200, { els: ['C'], xy: [0, 0], bonds: [] }, { r: 14 }),
						o2: O2(315, 200, false, { r: 14, spread: 0.8 }),
						x1: segment(60, 150, 370, 250, { tone: 'error', width: 5 }),
						x2: segment(60, 250, 370, 150, { tone: 'error', width: 5 }),
						trueBox: rect(460, 60, 280, 34, { tone: 'result', fill: 0.08, width: 2 }),
						trueT: text(600, 77, 'what happens', { size: 16, tone: 'result' }),
						tw1: H2O(510, 180, true),
						tw2: H2O(510, 240, true),
						tarr: segment(560, 210, 630, 210, { tone: 'blue', width: 3, arrow: 'end' }),
						to2: O2(690, 210, true, { label: 'O₂' }),
						light: text(595, 186, 'light', { size: 15, tone: 'given' }),
						resp: text(400, 360, 'and plants respire too, day and night', { size: 17 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The oxygen plants give off comes from <b>water</b>, split by light in <b>photosystem II</b>: $\\ce{2H2O -> O2 + 4H+ + 4e-}$.</li><li>The oxygen of carbon dioxide ends up in sugar and new water: $\\ce{6CO2 + 12H2O -> C6H12O6 + 6O2 + 6H2O}$.</li><li>It was shown with <b>heavy oxygen</b> (¹⁸O) as a tracer, Ruben, Kamen and colleagues, 1941.</li><li>In your cells, oxygen becomes water again.</li></ul>'
				],
				changes: ['− the myth', '+ where each oxygen goes, again'],
				scene: { entities: flow() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Algae are given carbon dioxide made with heavy oxygen (¹⁸O) and ordinary water, in light. Where does the heavy oxygen end up?',
				choices: [
					{ text: 'In the oxygen gas they give off' },
					{ text: 'In the sugar and new water they make', correct: true },
					{ text: 'In their chlorophyll' },
					{ text: 'It is all breathed straight back out as CO₂' }
				],
				explain:
					'The oxygen gas comes from water; carbon dioxide’s oxygen is built into sugar and new water.'
			},
			{
				kind: 'choice',
				question:
					'How many water molecules are split for each molecule of oxygen gas a leaf gives off?',
				choices: [{ text: 'One' }, { text: 'Four' }, { text: 'Two', correct: true }],
				explain:
					'$\\ce{2H2O -> O2 + 4H+ + 4e-}$: an O₂ molecule has two oxygen atoms, one from each water molecule.'
			},
			{
				kind: 'choice',
				question: 'Which of these is true of a green plant?',
				choices: [
					{ text: 'It takes in oxygen for respiration, day and night', correct: true },
					{ text: 'It never uses oxygen, it only gives it out' },
					{ text: 'It splits carbon dioxide into carbon and oxygen gas' }
				],
				explain:
					'Plants respire all the time, using oxygen; in light, photosynthesis splits water and releases more oxygen than respiration uses.'
			}
		]
	}
};

export default study;
