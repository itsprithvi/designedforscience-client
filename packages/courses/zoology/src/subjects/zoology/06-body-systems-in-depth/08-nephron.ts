import type { Entity } from '@dfs/engine';
import { animal, nephron } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `nephron`.
 * NCERT (Class 11, Excretory Products and their Elimination): ammonotelic
 * (many bony fishes, aquatic amphibians, aquatic insects), ureotelic
 * (mammals, many terrestrial amphibians, marine fishes), uricotelic
 * (reptiles, birds, land snails, insects; uric acid as pellet or paste with
 * minimum water loss). Kidney 10–12 cm long, 5–7 cm wide, 2–3 cm thick,
 * 120–170 g; outer cortex, inner medulla in medullary pyramids projecting
 * into the calyces, renal pelvis, ureter at the hilum. About a million
 * nephrons per kidney. Filtration membrane: endothelium of the glomerular
 * capillaries, basement membrane, epithelium of Bowman's capsule
 * (podocytes with filtration slits); almost all plasma constituents except
 * proteins pass (ultrafiltration). GFR about 125 mL a minute, 180 L a day;
 * nearly 99 % reabsorbed. PCT: brush-border epithelium; nearly all
 * essential nutrients and 70–80 % of electrolytes and water reabsorbed;
 * secretes H⁺, NH₃ and K⁺, absorbs HCO₃⁻. Descending limb of Henle's loop
 * permeable to water, almost impermeable to electrolytes; ascending limb
 * impermeable to water, transports electrolytes. DCT: conditional
 * reabsorption of Na⁺ and water, HCO₃⁻ reabsorption, secretion of H⁺, K⁺,
 * NH₃. Collecting duct: large amounts of water can be reabsorbed; lets a
 * little urea into the medulla; secretes H⁺ and K⁺. Counter-current in the
 * loop and the vasa recta; medullary osmolarity rises from about 300 mOsm/L
 * in the cortex to about 1200 in the inner medulla (NaCl and urea); urine
 * can be nearly four times as concentrated as the filtrate. Most nephrons
 * are cortical (short loops); juxtamedullary nephrons have long loops.
 * Blood plasma is roughly 3 L (about 55 % of 5 L), so 180 L a day is
 * roughly 60 passes. Desert rodents such as kangaroo rats have long loops
 * and make urine far more concentrated than ours.
 * Built here from generic shapes: the plasma blocks, the kidney section,
 * the water and salt arrows on the loop, the gradient scale, and the
 * short- and long-loop nephrons.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

const FILTER = ['afferent', 'efferent', 'glomerulus', 'capsule'];
// Nephron placement used for the loop steps (local → scene).
const NX = 350;
const NY = 225;
const NS = 0.95;
const sx = (lx: number) => NX + lx * NS;
const sy = (ly: number) => NY + ly * NS;

// ── Step 1: 60 passes ───────────────────────────────────────────────────────
function passes(): Entities {
	const e: Entities = {
		one: rect(60, 100, 40, 40, { tone: 'given', fill: 0.6, width: 2 }),
		oneL: T(80, 80, 'your plasma', 15),
		oneN: T(80, 160, 'roughly 3 L', 15, { bold: false }),
		top: T(510, 60, 'filtered in a day: about 180 L', 17),
		q: T(510, 405, 'roughly 60 times over. Why is urine only 1–1.5 L?', 17, { tone: 'unknown' })
	};
	for (let i = 0; i < 60; i++) {
		const c = i % 10;
		const r = Math.floor(i / 10);
		e[`b${i}`] = rect(280 + c * 46, 90 + r * 46, 38, 38, { tone: 'given', fill: 0.3, width: 1.5 });
	}
	return e;
}

// ── Step 2: three wastes ────────────────────────────────────────────────────
function wastes(): Entities {
	return {
		t: table(
			170,
			60,
			[
				['waste', 'how toxic, water needed', 'who makes it mainly'],
				['ammonia', 'very toxic, lots of water', 'most bony fishes, tadpoles'],
				['urea', 'less toxic, some water', 'mammals, marine fishes'],
				['uric acid', 'least toxic, little water', 'birds, reptiles, insects']
			],
			{ colW: [120, 250, 230], rowH: 84, size: 15 }
		),
		f: animal(90, 186, 'fish', { s: 0.4 }),
		h: animal(90, 270, 'human', { s: 0.4 }),
		b: animal(90, 354, 'bird', { s: 0.4 }),
		n: T(470, 420, 'the drier the life, the less water spent on waste', 15, { tone: 'accent' })
	};
}

// ── Step 3: the kidney in section ───────────────────────────────────────────
function kidney(): Entities {
	const bean: number[] = [];
	const cortexIn: number[] = [];
	for (let i = 0; i < 48; i++) {
		const a = (i / 48) * Math.PI * 2;
		const dent = Math.max(0, Math.cos(a)) ** 4 * 45;
		bean.push(200 + (110 - dent) * Math.cos(a), 225 + 170 * Math.sin(a));
		cortexIn.push(200 + (82 - dent * 0.8) * Math.cos(a), 225 + 140 * Math.sin(a));
	}
	const pyr = (x1: number, y1: number, x2: number, y2: number, tx: number, ty: number) =>
		polygon([x1, y1, x2, y2, tx, ty], { tone: 'error', fill: 0.25, width: 1.5 });
	const lead = (y: number, px: number, py: number) =>
		segment(380, y, px, py, { width: 1.5, tone: 'muted' });
	return {
		k: polygon(bean, { tone: 'given', fill: 0.2, width: 3 }),
		c: polygon(cortexIn, { tone: 'error', fill: 0.06, width: 1.5, dashed: true }),
		p1: pyr(140, 110, 200, 100, 215, 185),
		p2: pyr(125, 200, 130, 260, 205, 228),
		p3: pyr(150, 340, 205, 350, 215, 268),
		pel: polygon([215, 185, 250, 200, 262, 225, 250, 250, 215, 268, 222, 225], {
			tone: 'given',
			fill: 0.4,
			width: 2
		}),
		ur: polygon([255, 240, 290, 290, 300, 420], { open: true, tone: 'given', width: 6 }),
		cL: T(390, 70, 'cortex: the outer layer', 15, { anchor: 'start' }),
		cP: lead(72, 205, 64),
		mL: T(390, 150, 'medulla: cone-shaped pyramids', 15, { anchor: 'start', tone: 'error' }),
		mP: lead(152, 190, 150),
		pL: T(390, 225, 'renal pelvis: collects urine', 15, { anchor: 'start', tone: 'given' }),
		pP: lead(227, 248, 225),
		uL: T(390, 330, 'ureter: to the bladder', 15, { anchor: 'start', tone: 'given' }),
		uP: lead(332, 292, 320),
		size: T(600, 405, 'adult kidney: about 10–12 cm long, 120–170 g', 15, { bold: false })
	};
}

// ── Step 6: the loop's two limbs ────────────────────────────────────────────
function loop(): Entities {
	const d = sx(-10);
	const a = sx(30);
	return {
		n: nephron(NX, NY, { s: NS, zones: true, highlight: ['loop'], labels: ['loop'] }),
		w1: arrow(d - 6, sy(40), d - 46, sy(40), 'blue'),
		w2: arrow(d - 6, sy(100), d - 46, sy(100), 'blue'),
		wL: T(d - 20, 420, 'water leaves', 15, { tone: 'blue', anchor: 'end' }),
		s1: arrow(a + 6, sy(40), a + 46, sy(40), 'given'),
		s2: arrow(a + 6, sy(100), a + 46, sy(100), 'given'),
		sL: T(a + 10, 420, 'salt pumped out', 15, { tone: 'given', anchor: 'start' }),
		p: panel(
			560,
			80,
			220,
			['down: lets water out,', 'keeps salt in', 'up: pumps salt out,', 'keeps water in'],
			{
				size: 15,
				lineH: 32,
				title: 'TWO LIMBS'
			}
		)
	};
}

// ── Step 7: the gradient ────────────────────────────────────────────────────
function gradient(): Entities {
	const NX2 = 470;
	const y = (ly: number) => NY + ly * NS;
	const e: Entities = {
		n: nephron(NX2, NY, {
			s: NS,
			zones: true,
			vessels: true,
			highlight: ['loop', 'collectingDuct']
		}),
		bar: rect(80, y(-20), 40, y(188) - y(-20), { tone: 'given', fill: 0.15, width: 2 }),
		barD: rect(80, y(110), 40, y(188) - y(110), { tone: 'given', fill: 0.45, width: 0 }),
		head: T(140, 120, 'saltiness of the tissue fluid', 15, { tone: 'given' }),
		head2: T(140, 144, '(mOsm per litre)', 14, { bold: false }),
		c300: T(130, y(-30), '≈ 300 in the cortex', 15, { anchor: 'start' }),
		m600: T(130, y(40), '600', 15, { anchor: 'start' }),
		m900: T(130, y(110), '900', 15, { anchor: 'start' }),
		m1200: T(130, y(180), '≈ 1200 deep inside', 15, { anchor: 'start', tone: 'given' }),
		arr: arrow(100, y(-10), 100, y(178), 'given', 2)
	};
	return e;
}

// ── Step 9: short and long loops ────────────────────────────────────────────
function loops(): Entities {
	const u = (x: number, top: number, bottom: number) =>
		polygon([x, top, x, bottom, x + 30, bottom, x + 30, top], {
			open: true,
			tone: 'given',
			width: 8
		});
	return {
		cx: rect(60, 80, 680, 110, { tone: 'given', fill: 0.07, width: 0 }),
		md: rect(60, 190, 680, 200, { tone: 'error', fill: 0.06, width: 0 }),
		line: segment(60, 190, 740, 190, { width: 1.5, tone: 'muted', dashed: true }),
		cxL: T(735, 105, 'cortex', 15, { anchor: 'end', tone: 'muted' }),
		mdL: T(735, 380, 'medulla', 15, { anchor: 'end', tone: 'muted' }),
		s: u(180, 110, 230),
		sL: T(195, 60, 'cortical nephron', 16),
		sN: T(195, 262, 'short loop', 15, { bold: false }),
		sN2: T(195, 286, 'most of ours', 15, { bold: false }),
		l: u(420, 110, 370),
		lL: T(435, 60, 'juxtamedullary nephron', 16),
		lN: T(500, 300, 'long loop, deep', 15, { anchor: 'start', bold: false }),
		lN2: T(500, 324, 'into the medulla', 15, { anchor: 'start', bold: false }),
		k: T(400, 420, 'desert rodents have very long loops and make very concentrated urine', 15, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'nephron',
	title: 'Inside the nephron',
	summary:
		'Your kidneys filter about 180 litres a day, yet you pass about 1.5. Follow the fluid through one nephron: filtration in the glomerulus, bulk recovery in the proximal tubule, the loop of Henle that builds a salt gradient, and the fine-tuning at the end.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['kidneys-and-urine', 'epithelial-and-connective-tissue'],
	metrics: [
		{ key: 'filtered', label: 'Filtered' },
		{ key: 'here', label: 'What happens here' }
	],
	goals: [
		{ text: 'Relate ammonia, urea and uric acid to an animal’s water supply', step: 2 },
		{ text: 'Describe the parts of the kidney and where nephrons lie', step: 3 },
		{ text: 'Explain ultrafiltration and the glomerular filtration rate', step: 4 },
		{ text: 'Describe what each part of the tubule reabsorbs and secretes', step: 8 },
		{
			text: 'Explain how the loop of Henle and the counter-current set up a salt gradient',
			step: 7
		}
	],
	steps: [
		{
			short: '60 times a day',
			chapter: 'problem',
			title: 'You filter your whole plasma about 60 times a day',
			body: [
				'An adult has roughly 3 litres of blood plasma. The kidneys filter about 180 litres of fluid out of it every day, so the same plasma passes through the filters roughly 60 times.',
				'Yet you pass only about 1–1.5 litres of urine a day. Where does the rest go, and how does the kidney decide what to keep?'
			],
			changes: ['+ one block of plasma', '+ sixty blocks: a day’s filtering'],
			metrics: { filtered: 'about 180 L a day', here: '?' },
			scene: { entities: passes() }
		},
		{
			short: 'Which waste?',
			chapter: 'explore',
			title: 'Ammonia, urea or uric acid: it depends on water',
			body: [
				'Breaking down protein leaves nitrogen, first as <b>ammonia</b>, which is very toxic and must be washed away in lots of water. Most bony fishes do that: they are <b>ammonotelic</b>.',
				'Mammals turn it into <b>urea</b> in the liver: less toxic, needs less water (<b>ureotelic</b>). Birds, reptiles and insects make <b>uric acid</b>, which leaves as a white paste with very little water (<b>uricotelic</b>). The white part of bird droppings is uric acid.'
			],
			changes: ['− blocks', '+ a fish, a human and a bird', '+ table: three wastes'],
			metrics: { filtered: 'about 180 L a day', here: 'humans make urea' },
			scene: { entities: wastes() }
		},
		{
			short: 'The kidney',
			chapter: 'explore',
			title: 'Cortex, medulla and pelvis',
			body: [
				'Cut a kidney lengthways. The outer layer is the <b>cortex</b>; inside it, the <b>medulla</b> is divided into cone-shaped <b>pyramids</b> pointing in towards the <b>renal pelvis</b>, a funnel that drains into the ureter.',
				'Each kidney holds about a million <b>nephrons</b>. Each nephron starts in the cortex, dips into the medulla and returns, and empties into a collecting duct that runs down through a pyramid.'
			],
			changes: ['− table', '+ a kidney cut lengthways, its regions named'],
			metrics: { filtered: 'about 180 L a day', here: 'about 1 million nephrons per kidney' },
			scene: { entities: kidney() }
		},
		{
			short: 'Filtration',
			chapter: 'explore',
			title: 'A filter that keeps cells and proteins in',
			body: [
				'Blood enters the <b>glomerulus</b> by the wide afferent arteriole and leaves by the narrower efferent one, so pressure inside is high. It pushes fluid through three layers: the capillary wall, a <b>basement membrane</b>, and the inner wall of <b>Bowman’s capsule</b>, whose cells (<b>podocytes</b>) leave tiny slits between their “feet”.',
				'Water, salts, glucose, amino acids and urea pass; blood cells and almost all proteins stay. This is <b>ultrafiltration</b>. Both kidneys together filter about <b>125 mL a minute</b>, the <b>glomerular filtration rate</b> (GFR).'
			],
			callout: {
				kind: 'concept',
				text: 'Protein in the urine is a warning sign, because the filter should hold proteins back. Doctors use it, and an estimate of GFR, to track kidney health.'
			},
			changes: ['− kidney', '+ the glomerulus and Bowman’s capsule'],
			metrics: { filtered: '125 mL a minute', here: 'ultrafiltration' },
			scene: {
				entities: {
					n: nephron(400, 225, {
						show: FILTER,
						labels: FILTER,
						highlight: ['glomerulus', 'capsule']
					}),
					o: T(640, 380, 'out: water, salts, glucose, urea', 15, { tone: 'given' }),
					k: T(640, 405, 'kept: cells, proteins', 15, { tone: 'error' })
				}
			}
		},
		{
			short: 'Proximal tubule',
			chapter: 'explore',
			title: 'The proximal tubule takes back the bulk',
			body: [
				'The filtrate flows into the <b>proximal convoluted tubule</b> (PCT). Its cells have a brush border of microvilli, like the gut lining, and take back nearly all the glucose and amino acids and about 70–80 % of the water and salts into the surrounding capillaries.',
				'It also does the opposite, <b>secretion</b>: it moves H⁺, K⁺ and ammonia from the blood into the tubule, which helps keep the blood’s pH steady.'
			],
			changes: [
				'+ the whole nephron with its capillaries',
				'~ the proximal tubule highlighted',
				'+ card: what it does'
			],
			metrics: { filtered: '125 mL a minute', here: 'about 70–80 % of water back' },
			scene: {
				entities: {
					n: nephron(NX, NY, {
						s: NS,
						vessels: true,
						flow: true,
						phase: 0.3,
						highlight: ['pct'],
						labels: ['pct']
					}),
					p: panel(
						555,
						90,
						225,
						[
							'back: all glucose,',
							'amino acids, 70–80 %',
							'of water and salts',
							'out: H⁺, K⁺, ammonia'
						],
						{
							size: 15,
							lineH: 32,
							title: 'PROXIMAL TUBULE'
						}
					)
				}
			}
		},
		{
			short: 'Loop of Henle',
			chapter: 'explore',
			title: 'Down the loop and back up',
			body: [
				'The <b>loop of Henle</b> dips into the medulla. Its <b>descending limb</b> lets water out but keeps salt in, so the fluid gets more concentrated on the way down.',
				'Its <b>ascending limb</b> is the reverse: watertight, but it pumps salt (NaCl) out into the surrounding tissue. So the fluid gets more dilute on the way up, and the salt it pumps out stays in the medulla.'
			],
			changes: [
				'~ the loop highlighted, cortex and medulla shaded',
				'+ water leaving the descending limb',
				'+ salt leaving the ascending limb'
			],
			metrics: { filtered: '125 mL a minute', here: 'water out ↓, salt out ↑' },
			scene: { entities: loop() }
		},
		{
			short: 'Counter-current',
			chapter: 'derive',
			title: 'Opposite flows build a salty medulla',
			body: [
				'The two limbs run side by side with fluid flowing in opposite directions: a <b>counter-current</b>. Salt pumped from the ascending limb draws water from the descending limb next to it, and the effect multiplies along the loop. The capillaries alongside, the <b>vasa recta</b>, also run in a counter-current and do not wash the salt away.',
				'The result is a gradient: the tissue fluid is about <b>300 mOsm/L</b> in the cortex, like blood, and about <b>1200</b> deep in the medulla. Urea leaking from the collecting ducts adds to it.'
			],
			callout: {
				kind: 'insight',
				text: 'Why bother? The collecting duct runs down through this salty medulla, so water can be drawn out of the urine whenever the body needs to save it. Human urine can become nearly four times as concentrated as the filtrate.'
			},
			changes: ['− arrows', '+ the vasa recta', '+ a scale of the medulla’s saltiness'],
			metrics: { filtered: '125 mL a minute', here: '300 → 1200 mOsm/L' },
			scene: { entities: gradient() }
		},
		{
			short: 'Fine-tuning',
			chapter: 'explore',
			title: 'The distal tubule and collecting duct fine-tune',
			body: [
				'In the <b>distal convoluted tubule</b> (DCT), sodium and water are taken back only as the body needs; H⁺ and K⁺ are secreted, and bicarbonate taken back, to keep the blood’s pH and salts right.',
				'The <b>collecting duct</b> can take back large amounts of water, drawn out by the salty medulla, giving concentrated urine. Hormones decide how much, as the next lesson shows. About 99 % of the filtrate has been taken back by the end.'
			],
			changes: ['− scale', '~ distal tubule and collecting duct highlighted'],
			metrics: { filtered: 'about 180 L a day', here: 'about 99 % taken back' },
			scene: {
				entities: {
					n: nephron(NX, NY, {
						s: NS,
						vessels: true,
						zones: true,
						flow: true,
						phase: 1,
						highlight: ['dct', 'collectingDuct'],
						labels: ['dct', 'collectingDuct']
					}),
					p: panel(40, 300, 210, ['back as needed:', 'Na⁺, water, HCO₃⁻', 'out: H⁺, K⁺'], {
						size: 15,
						lineH: 32
					})
				}
			}
		},
		{
			short: 'Long loops',
			chapter: 'insight',
			title: 'Longer loops, saltier medulla, stronger urine',
			body: [
				'In most of our nephrons the loop is short and barely enters the medulla: <b>cortical nephrons</b>. A minority, the <b>juxtamedullary nephrons</b>, have long loops that run deep and build most of the gradient.',
				'The longer the loops, the saltier the deep medulla can get, and the more concentrated the urine. Desert rodents such as the kangaroo rat have very long loops and make urine far more concentrated than ours, losing very little water.'
			],
			changes: ['− nephron', '+ a short-loop and a long-loop nephron in cortex and medulla'],
			metrics: { filtered: 'about 180 L a day', here: 'loop length sets the limit' },
			scene: { entities: loops() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Ammonia (fish), <b>urea</b> (mammals), uric acid (birds, reptiles, insects): less water, less toxic waste.</li><li>Kidney: <b>cortex</b>, <b>medulla</b> (pyramids), <b>pelvis</b>; about a million nephrons each.</li><li><b>Ultrafiltration</b> in glomerulus and Bowman’s capsule; GFR about 125 mL a minute, 180 L a day.</li><li><b>PCT</b> takes back glucose, amino acids, 70–80 % of water and salts; secretes H⁺, K⁺, NH₃.</li><li>Loop of Henle: descending lets water out, ascending pumps salt out; counter-current builds 300 → 1200 mOsm/L.</li><li><b>DCT</b> and <b>collecting duct</b> fine-tune; about 99 % reabsorbed.</li></ul>',
				'Exam words: ammonotelic, ureotelic, uricotelic, cortex, medulla, renal pelvis, glomerulus, Bowman’s capsule, podocytes, ultrafiltration, GFR, PCT, loop of Henle, DCT, collecting duct, vasa recta, counter-current mechanism, cortical and juxtamedullary nephrons.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the hormones that set how much water goes back, and why alcohol makes you pee.'
			},
			changes: ['− loops', '+ the full labelled nephron as a revision card'],
			metrics: { filtered: 'about 180 L a day', here: 'about 1–1.5 L of urine' },
			scene: { entities: { n: nephron(400, 225, { labels: true, vessels: true, zones: true }) } }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Both kidneys filter about 125 mL of fluid every minute. About how many litres is that in one day?',
			answer: 180,
			tolerance: 2,
			unit: 'L',
			explain: '$125 \\times 60 \\times 24 = 180\\,000$ mL, which is 180 L.'
		},
		{
			kind: 'choice',
			question: 'Why do birds excrete their nitrogen as uric acid rather than urea?',
			choices: [
				{ text: 'Uric acid is more toxic, so it keeps predators away' },
				{ text: 'Birds have no liver' },
				{ text: 'Uric acid can leave as a paste with very little water', correct: true },
				{ text: 'Birds eat no protein' }
			],
			explain:
				'Uric acid is barely soluble and not very toxic, so it can be excreted with minimal water loss, which suits animals that lay shelled eggs or fly.'
		},
		{
			kind: 'choice',
			question: 'Which statement about the loop of Henle is correct?',
			choices: [
				{ text: 'Both limbs let water out freely' },
				{
					text: 'The descending limb lets water out; the ascending limb pumps salt out and keeps water in',
					correct: true
				},
				{ text: 'The ascending limb lets water out; the descending limb pumps salt out' },
				{ text: 'The loop filters blood like the glomerulus' }
			],
			explain:
				'The two limbs have opposite permeabilities, and that difference with the counter-current flow builds the medulla’s salt gradient.'
		},
		{
			kind: 'choice',
			question:
				'A routine urine test finds a lot of protein. Which part of the nephron is most likely damaged?',
			choices: [
				{ text: 'The glomerular filter', correct: true },
				{ text: 'The collecting duct' },
				{ text: 'The ureter' },
				{ text: 'The ascending limb of the loop' }
			],
			explain:
				'A healthy glomerular filter holds back almost all proteins, so protein in urine points to filter damage.'
		}
	]
};

export default lesson;
