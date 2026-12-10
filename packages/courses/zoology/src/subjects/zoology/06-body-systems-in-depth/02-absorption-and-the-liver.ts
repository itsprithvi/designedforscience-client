import type { Entity } from '@dfs/engine';
import { digestiveSystem, membrane, villus } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `absorption-and-the-liver`.
 * NCERT (Class 11, Digestion and Absorption): absorption by simple
 * diffusion (some glucose, amino acids, chloride), facilitated transport
 * (fructose, some amino acids, with carriers), active transport (glucose,
 * amino acids, Na⁺) and osmosis for water. Fatty acids and glycerol go into
 * micelles, are re-formed into protein-coated fat globules (chylomicrons)
 * and enter the lacteals (lymph), which empty into the blood. Table 16.1:
 * mouth (some drugs through the lining and under the tongue), stomach
 * (water, simple sugars, alcohol), small intestine (main site), large
 * intestine (water, some minerals, some drugs). Liver: largest gland,
 * about 1.2–1.5 kg in an adult. Gut hormones: gastrin (stomach; gastric
 * secretion), secretin (duodenum; bicarbonate and water from the
 * pancreas), CCK (duodenum; pancreatic enzymes and gall bladder
 * contraction), GIP (inhibits gastric secretion and motility). Secretin was
 * the first hormone discovered (Bayliss and Starling, 1902). Disorders as
 * NCERT: jaundice (bile pigments deposited; skin and eyes yellow), vomiting
 * (reflex controlled by the vomit centre in the medulla), diarrhoea,
 * indigestion.
 * Alcohol: small molecule, absorbed by diffusion, a little through the
 * stomach wall and most in the small intestine; food delays stomach
 * emptying, so blood alcohol rises more slowly and peaks lower. The two
 * curves in step 9 are illustrative shapes, not data.
 * Built here from generic shapes: the micelle → chylomicron → lacteal
 * picture, the portal-vein route, the alcohol curves.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });
const box = (x: number, y: number, w: number, h: number, tone = 'muted', fill = 0.12) =>
	rect(x, y, w, h, { tone: tone as never, fill, width: 2 });

// ── Step 1: empty stomach or full ───────────────────────────────────────────
function opening(): Entities {
	return {
		e: digestiveSystem(200, 240, { s: 0.7, food: 0.4, highlight: ['smallIntestine'] }),
		eL: T(200, 50, 'a drink, empty stomach', 17),
		f: digestiveSystem(600, 240, { s: 0.7, food: 0.12, highlight: ['stomach'] }),
		fL: T(600, 50, 'the same drink after a meal', 17),
		q: T(400, 240, '?', 48, { tone: 'unknown' }),
		eN: T(200, 420, 'feels it sooner', 15, { bold: false }),
		fN: T(600, 420, 'feels it later, less', 15, { bold: false })
	};
}

// ── Step 2: three ways across (toggle) ──────────────────────────────────────
const WAYS: Record<
	string,
	{ mode: 'diffusion' | 'active'; proteins: ('channel' | 'pump')[]; lines: string[] }
> = {
	simple: {
		mode: 'diffusion',
		proteins: [],
		lines: [
			'downhill: from more',
			'to less, no energy',
			'e.g. some glucose,',
			'water (osmosis), alcohol'
		]
	},
	facilitated: {
		mode: 'diffusion',
		proteins: ['channel'],
		lines: ['downhill, but through', 'a carrier protein', 'e.g. fructose,', 'some amino acids']
	},
	active: {
		mode: 'active',
		proteins: ['pump'],
		lines: ['uphill: from less to', 'more, uses ATP', 'e.g. glucose, amino', 'acids, sodium ions']
	}
};
function ways(kind: string) {
	const w = WAYS[kind] ?? WAYS.simple!;
	return {
		scene: {
			entities: {
				m: membrane(290, 225, w.mode, {
					s: 0.85,
					proteins: w.proteins,
					phase: 1,
					names: { outside: 'gut side', inside: 'inside the lining cell' }
				}),
				p: panel(545, 140, 235, w.lines, {
					size: 15,
					lineH: 32,
					title:
						kind === 'active'
							? 'ACTIVE TRANSPORT'
							: kind === 'facilitated'
								? 'FACILITATED'
								: 'SIMPLE DIFFUSION'
				})
			} as Entities
		},
		metrics: {
			site: 'lining of the small intestine',
			route: kind === 'active' ? 'pumped in, uses energy' : 'down the gradient'
		}
	};
}

// ── Step 3: fats travel differently ─────────────────────────────────────────
function fats(): Entities {
	const e: Entities = {
		gut: T(130, 70, 'in the gut', 16, { tone: 'muted' }),
		mic: circle(130, 200, 26, { tone: 'given', filled: true }),
		micL: T(130, 275, 'micelle', 16, { tone: 'given' }),
		micN: T(130, 300, 'fat bits held', 15, { bold: false }),
		micN2: T(130, 322, 'by bile salts', 15, { bold: false }),
		a1: arrow(178, 200, 262, 200, 'given'),
		cell: rect(270, 100, 230, 250, { tone: 'teal', fill: 0.12, width: 2.5 }),
		cellL: T(385, 70, 'lining cell', 16, { tone: 'teal' }),
		chy: circle(385, 200, 30, { tone: 'given', filled: true }),
		chyR: circle(385, 200, 36, { tone: 'unknown', width: 3 }),
		chyL: T(385, 275, 'chylomicron', 16, { tone: 'given' }),
		chyN: T(385, 300, 'fat rebuilt and', 15, { bold: false }),
		chyN2: T(385, 322, 'wrapped in protein', 15, { bold: false }),
		a2: arrow(423, 200, 580, 200, 'given'),
		lac: rect(590, 100, 80, 250, { tone: 'result', fill: 0.18, width: 2.5 }),
		lacL: T(630, 70, 'lacteal', 16, { tone: 'result' }),
		lacN: T(630, 380, 'lymph → blood', 15, { bold: false }),
		lacN2: T(630, 404, 'in a vein near the neck', 15, { bold: false })
	};
	[0, 60, 120, 180, 240, 300].forEach((deg, i) => {
		const a = (deg * Math.PI) / 180;
		e[`b${i}`] = circle(130 + 34 * Math.cos(a), 200 + 34 * Math.sin(a), 6, {
			tone: 'result',
			filled: true
		});
	});
	return e;
}

// ── Step 4: where things are absorbed ───────────────────────────────────────
function where(): Entities {
	return {
		d: digestiveSystem(130, 225, {
			s: 0.75,
			highlight: ['mouth', 'stomach', 'smallIntestine', 'largeIntestine']
		}),
		t: table(
			260,
			95,
			[
				['region', 'what is absorbed there'],
				['mouth', 'some medicines, under the tongue'],
				['stomach', 'water, simple sugars, alcohol'],
				['small intestine', 'almost all digested food: the main site'],
				['large intestine', 'water, some minerals, some medicines']
			],
			{ colW: [150, 360], rowH: 50, size: 15, highlightRow: 3 }
		)
	};
}

// ── Step 5: the hepatic portal vein ─────────────────────────────────────────
function portal(): Entities {
	return {
		gut: box(40, 300, 210, 70, 'given'),
		gutL: T(145, 324, 'stomach, intestines', 16),
		gutN: T(145, 348, 'capillaries in the villi', 15, { bold: false }),
		pv: arrow(145, 298, 145, 172, 'blue', 5),
		pvL: T(160, 235, 'hepatic portal vein', 16, { anchor: 'start', tone: 'blue' }),
		liv: box(40, 100, 210, 70, 'accent', 0.2),
		livL: T(145, 124, 'liver', 18),
		livN: T(145, 148, 'checks and stores first', 15, { bold: false }),
		hv: arrow(252, 135, 338, 135, 'blue', 4),
		hvL: T(295, 110, 'hepatic vein', 15, { tone: 'blue' }),
		ht: box(345, 100, 190, 70, 'error'),
		htL: T(440, 124, 'vena cava → heart', 16),
		htN: T(440, 148, 'then the whole body', 15, { bold: false }),
		bd: arrow(537, 135, 620, 135, 'error', 4),
		body: box(625, 100, 150, 70, 'muted'),
		bodyL: T(700, 135, 'body cells', 16),
		ly: arrow(252, 335, 338, 335, 'result', 4),
		lyB: box(345, 300, 190, 70, 'result', 0.15),
		lyL: T(440, 324, 'fats: lacteals, lymph', 16),
		lyN: T(440, 348, 'skip the liver at first', 15, { bold: false }),
		ly2: arrow(440, 298, 440, 172, 'result', 4)
	};
}

// ── Step 6: the liver's jobs ────────────────────────────────────────────────
function liverJobs(): Entities {
	return {
		d: digestiveSystem(305, 225, {
			s: 0.95,
			highlight: ['liver', 'gallBladder'],
			labels: ['liver', 'gallBladder']
		}),
		p: panel(
			440,
			40,
			340,
			[
				'makes bile (no enzymes)',
				'stores glucose as glycogen',
				'turns spare amino acids into urea',
				'breaks down alcohol, many drugs',
				'makes plasma proteins',
				'stores vitamins A, D, B12, iron',
				'sends bilirubin out in bile'
			],
			{ size: 15, lineH: 34, title: 'THE LIVER, ABOUT 1.2–1.5 kg' }
		)
	};
}

// ── Step 7: gut hormones ────────────────────────────────────────────────────
function hormones(): Entities {
	return {
		d: digestiveSystem(160, 225, {
			s: 0.85,
			highlight: ['stomach', 'smallIntestine', 'pancreas', 'gallBladder']
		}),
		t: table(
			320,
			90,
			[
				['hormone', 'made in', 'tells…'],
				['gastrin', 'stomach', 'stomach glands: acid, pepsinogen'],
				['secretin', 'duodenum', 'pancreas: bicarbonate, water'],
				['CCK', 'duodenum', 'pancreas: enzymes; gall bladder: squeeze'],
				['GIP', 'duodenum', 'stomach: slow down']
			],
			{ colW: [90, 100, 270], rowH: 52, size: 14 }
		),
		n: T(550, 380, 'chemical messages carried in the blood', 15, { bold: false })
	};
}

// ── Step 8: when it goes wrong ──────────────────────────────────────────────
function disorders(): Entities {
	return {
		t: table(
			40,
			70,
			[
				['problem', 'what is going on'],
				[
					'jaundice',
					'liver affected or bile blocked; bile pigment builds up, skin and eyes turn yellow'
				],
				['diarrhoea', 'gut contents hurry through; less water absorbed; risk of dehydration'],
				['vomiting', 'stomach contents thrown out; a reflex run from the medulla'],
				['indigestion', 'food not fully digested; fullness; from overeating, anxiety, infection…']
			],
			{ colW: [150, 570], rowH: 62, size: 15 }
		)
	};
}

// ── Step 9: back to the drink (toggle) ──────────────────────────────────────
function curve(peakT: number, peakH: number) {
	const pts: number[] = [];
	for (let t = 0; t <= 240; t += 10) {
		const k = t / peakT;
		const h = peakH * k * Math.exp(1 - k);
		pts.push(100 + t * 2.4, 350 - h * 230);
	}
	return pts;
}
function drink(state: string) {
	const meal = state === 'meal';
	return {
		scene: {
			entities: {
				ax: segment(100, 350, 690, 350, { width: 2, tone: 'muted' }),
				ay: segment(100, 350, 100, 90, { width: 2, tone: 'muted' }),
				axL: T(395, 385, 'time after the drink (hours)', 15, { bold: false }),
				t0: T(100, 368, '0', 14, { bold: false }),
				t1: T(244, 368, '1', 14, { bold: false }),
				t2: T(388, 368, '2', 14, { bold: false }),
				t3: T(532, 368, '3', 14, { bold: false }),
				t4: T(676, 368, '4', 14, { bold: false }),
				ayL: T(100, 70, 'alcohol in the blood', 15, { bold: false, anchor: 'start' }),
				e: polygon(curve(50, 1), {
					open: true,
					tone: meal ? 'muted' : 'error',
					width: meal ? 2 : 4,
					dashed: meal
				}),
				f: polygon(curve(100, 0.55), {
					open: true,
					tone: meal ? 'blue' : 'muted',
					width: meal ? 4 : 2,
					dashed: !meal
				}),
				eL: T(270, 105, 'empty stomach', 15, { tone: meal ? 'muted' : 'error' }),
				fL: T(560, 190, 'after a meal', 15, { tone: meal ? 'blue' : 'muted' }),
				note: T(560, 420, 'shapes only, to compare', 14, { bold: false, tone: 'muted' })
			} as Entities
		},
		metrics: {
			site: meal ? 'held in the stomach longer' : 'reaches the small intestine fast',
			route: 'portal vein → liver → body'
		}
	};
}

const lesson: LessonInput = {
	id: 'absorption-and-the-liver',
	title: 'Absorption, the liver and gut hormones',
	summary:
		'How digested food crosses the gut wall, why fat takes a different road, why everything else visits the liver first, how gut hormones coordinate the juices, and why a drink hits faster on an empty stomach.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['digestive-enzymes'],
	metrics: [
		{ key: 'site', label: 'Where' },
		{ key: 'route', label: 'Route' }
	],
	goals: [
		{ text: 'Tell apart simple diffusion, facilitated transport and active transport', step: 2 },
		{ text: 'Describe how fats are absorbed through micelles, chylomicrons and lacteals', step: 3 },
		{ text: 'Explain why absorbed food goes to the liver first', step: 5 },
		{ text: 'List the main jobs of the liver', step: 6 },
		{ text: 'Name gastrin, secretin and CCK and what each one does', step: 7 }
	],
	steps: [
		{
			short: 'Empty stomach',
			chapter: 'problem',
			title: 'Why does a drink hit faster on an empty stomach?',
			body: [
				'The same drink, the same person. On an empty stomach the effect comes on quickly and strongly. After a full meal it comes on later and is milder.',
				'The alcohol is the same in both. What changes is how fast it crosses into the blood, and where it goes next.'
			],
			changes: ['+ two guts: one empty, one after a meal'],
			metrics: { site: '?', route: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Three ways in',
			chapter: 'explore',
			title: 'Three ways to cross the lining',
			body: [
				'Each digested unit has to cross the membrane of a lining cell. Switch between the three ways. In <b>simple diffusion</b> molecules drift from where there are more to where there are fewer. In <b>facilitated transport</b> they still go downhill, but through a carrier protein.',
				'In <b>active transport</b> the cell pumps molecules in against the gradient, paying with energy (from ATP, often indirectly through a sodium gradient). That is how the gut takes up glucose and amino acids even when there are more inside than outside. Water follows by <b>osmosis</b>.'
			],
			changes: [
				'− the two guts',
				'+ a stretch of the lining cell’s membrane',
				'+ switch: three ways across'
			],
			metrics: ways('simple').metrics,
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'Way across',
				value: 'simple',
				options: [
					{ value: 'simple', label: 'Simple' },
					{ value: 'facilitated', label: 'Facilitated' },
					{ value: 'active', label: 'Active' }
				]
			},
			scene: ways('simple').scene,
			live: (v) => ways(String(v.way))
		},
		{
			short: 'Fats go another way',
			chapter: 'explore',
			title: 'Fat takes a different road',
			body: [
				'Fatty acids do not dissolve in water, so bile salts gather them into tiny bundles called <b>micelles</b>, which carry them to the lining. Inside the cell they are rebuilt into fat and wrapped in protein: <b>chylomicrons</b>.',
				'Chylomicrons are too big to enter the blood capillaries. They go into the <b>lacteal</b>, a lymph vessel in the middle of each villus. The lymph later empties into the blood in a large vein near the neck.'
			],
			changes: ['− membrane', '+ micelle → lining cell → chylomicron → lacteal'],
			metrics: { site: 'villus', route: 'lacteal → lymph → blood' },
			scene: { entities: fats() }
		},
		{
			short: 'Where it happens',
			chapter: 'explore',
			title: 'Most absorption happens in the small intestine',
			body: [
				'Absorption happens along the gut, but unevenly. Some medicines are absorbed through the lining of the mouth, which is why some heart tablets are placed under the tongue. The stomach takes up water, simple sugars and alcohol.',
				'The <b>small intestine</b> absorbs almost all digested food. The large intestine takes back water and some minerals.'
			],
			changes: ['− fat picture', '+ the gut and a table of what is absorbed where'],
			metrics: { site: 'mainly small intestine', route: '?' },
			scene: { entities: where() }
		},
		{
			short: 'Liver first',
			chapter: 'insight',
			title: 'Everything visits the liver first',
			body: [
				'Blood leaving the stomach and intestines does not go straight to the heart. It collects into one vessel, the <b>hepatic portal vein</b> (<i>hepar</i> = liver), which runs to the liver. Only then does it pass on through the hepatic vein to the heart and body.',
				'So the liver gets first look at almost everything you absorb. It stores sugar after a meal, and it breaks down some alcohol and some medicines before the rest of the body sees them.'
			],
			callout: {
				kind: 'tip',
				text: 'A medicine absorbed under the tongue enters veins that do not go to the liver first. That is one reason some medicines are given that way.'
			},
			changes: [
				'− table',
				'+ the route: gut → portal vein → liver → heart → body',
				'+ the fat route through lymph'
			],
			metrics: { site: 'liver', route: 'portal vein → liver → body' },
			scene: { entities: portal() }
		},
		{
			short: 'The liver’s jobs',
			chapter: 'explore',
			title: 'The liver: the body’s chemical works',
			body: [
				'The liver is the <b>largest gland</b> in the body, about 1.2–1.5 kg in an adult. It makes <b>bile</b>, stores glucose as <b>glycogen</b> and releases it between meals, and turns spare amino acids into <b>urea</b>, which the kidneys remove.',
				'It also breaks down alcohol and many medicines, makes most plasma proteins, stores some vitamins and iron, and sends <b>bilirubin</b>, a yellow pigment from worn-out red cells, out in the bile.'
			],
			changes: [
				'− route diagram',
				'+ the gut, liver and gall bladder highlighted',
				'+ card: the liver’s jobs'
			],
			metrics: { site: 'liver', route: 'portal vein → liver → body' },
			scene: { entities: liverJobs() }
		},
		{
			short: 'Gut hormones',
			chapter: 'explore',
			title: 'Gut hormones time the juices',
			body: [
				'How does the pancreas know food has arrived? Cells in the gut lining release <b>hormones</b>, chemical messages carried in the blood. Food in the stomach triggers <b>gastrin</b>, which steps up acid and pepsinogen.',
				'Acid chyme in the duodenum triggers <b>secretin</b> (pancreas: send bicarbonate). Fat and protein trigger <b>CCK</b>, cholecystokinin (pancreas: send enzymes; gall bladder: squeeze out bile). <b>GIP</b> slows the stomach down.'
			],
			callout: {
				kind: 'insight',
				text: 'How we know: in 1902 Bayliss and Starling cut the nerves to a loop of a dog’s small intestine, yet acid in that loop still made the pancreas secrete. An extract of the intestine’s lining injected into the blood did the same. They had found the first hormone, secretin.'
			},
			changes: [
				'− liver card',
				'+ the gut with the hormone-making regions',
				'+ table: four gut hormones'
			],
			metrics: { site: 'stomach and duodenum', route: 'hormones travel in the blood' },
			scene: { entities: hormones() }
		},
		{
			short: 'When it goes wrong',
			chapter: 'explore',
			title: 'Jaundice, diarrhoea, vomiting, indigestion',
			body: [
				'If the liver is damaged (for example by hepatitis) or bile cannot flow, bilirubin builds up in the blood and the skin and the whites of the eyes turn yellow: <b>jaundice</b>.',
				'In <b>diarrhoea</b>, contents hurry through and less water is absorbed, so the danger is dehydration. Oral rehydration solution (ORS) replaces the water and salts; its glucose helps the gut absorb the sodium.'
			],
			callout: {
				kind: 'concept',
				text: 'Many newborn babies look slightly yellow in their first week, because their liver is still catching up with bilirubin. It usually clears on its own, but doctors check it.'
			},
			changes: ['− the gut', '+ table: four common problems'],
			metrics: { site: 'gut and liver', route: '?' },
			scene: { entities: disorders() }
		},
		{
			short: 'Back to the drink',
			chapter: 'insight',
			title: 'Why the empty stomach matters',
			body: [
				'Alcohol is a small molecule that crosses membranes by diffusion. A little is absorbed through the stomach wall, but most is absorbed in the small intestine, much faster. A meal keeps the stomach’s exit, the <b>pyloric sphincter</b>, closed for longer.',
				'So after a meal alcohol reaches the intestine in a trickle, the blood level rises more slowly and peaks lower, and the liver breaks down more of it on the first pass. Switch between the two.'
			],
			callout: {
				kind: 'warn',
				text: 'Food slows alcohol down; it does not cancel it. Most of the alcohol still reaches the blood over time.'
			},
			changes: [
				'− table',
				'+ blood alcohol over time, two curves',
				'+ switch: empty stomach or after a meal'
			],
			metrics: drink('empty').metrics,
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Stomach',
				value: 'empty',
				options: [
					{ value: 'empty', label: 'Empty' },
					{ value: 'meal', label: 'After a meal' }
				]
			},
			scene: drink('empty').scene,
			live: (v) => drink(String(v.state))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Food crosses the lining by <b>simple diffusion</b>, <b>facilitated transport</b> and <b>active transport</b>; water follows by osmosis.</li><li>Fats: <b>micelles</b> → rebuilt into <b>chylomicrons</b> → <b>lacteals</b> (lymph) → blood.</li><li>Sugars and amino acids enter the capillaries and go by the <b>hepatic portal vein</b> to the liver first.</li><li>The liver makes bile, stores glycogen, makes urea, breaks down alcohol and drugs, makes plasma proteins.</li><li><b>Gastrin</b>, <b>secretin</b>, <b>CCK</b> and <b>GIP</b> coordinate the juices.</li></ul>',
				'Exam words: absorption, facilitated transport, active transport, micelle, chylomicron, lacteal, hepatic portal vein, glycogen, bilirubin, jaundice, gastrin, secretin, cholecystokinin, GIP.'
			],
			callout: {
				kind: 'next',
				text: 'Next: from the gut to the lungs. What exactly is a hiccup?'
			},
			changes: ['− curves', '+ the villus with its capillary and lacteal, as a revision card'],
			metrics: { site: 'small intestine', route: 'portal vein → liver; fats via lymph' },
			scene: { entities: { v: villus(400, 220, { s: 0.95, labels: true, phase: 1 }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Where does the hepatic portal vein carry blood?',
			choices: [
				{ text: 'From the liver to the intestines' },
				{ text: 'From the heart to the liver' },
				{ text: 'From the stomach and intestines to the liver', correct: true },
				{ text: 'From the liver to the gall bladder' }
			],
			explain:
				'It collects blood from the gut and takes it to the liver before it reaches the heart and the rest of the body.'
		},
		{
			kind: 'choice',
			question: 'After a meal with ghee, where do most of the absorbed fats enter first?',
			choices: [
				{ text: 'The lacteals, which are lymph vessels', correct: true },
				{ text: 'The hepatic portal vein' },
				{ text: 'The bile duct' },
				{ text: 'The stomach wall' }
			],
			explain:
				'Fats are packed into chylomicrons, which are too large for the blood capillaries and enter the lacteals instead.'
		},
		{
			kind: 'choice',
			question: 'Which hormone makes the gall bladder squeeze bile into the duodenum?',
			choices: [
				{ text: 'Gastrin' },
				{ text: 'Secretin' },
				{ text: 'Insulin' },
				{ text: 'Cholecystokinin (CCK)', correct: true }
			],
			explain:
				'CCK is released when fat and protein reach the duodenum; it makes the gall bladder contract and the pancreas release enzymes.'
		},
		{
			kind: 'choice',
			question: 'Why do the eyes of a person with jaundice look yellow?',
			choices: [
				{ text: 'Too much bile reaches the intestine' },
				{ text: 'Bilirubin builds up in the blood and tissues', correct: true },
				{ text: 'The person has eaten too much turmeric' },
				{ text: 'Red blood cells have stopped carrying oxygen' }
			],
			explain:
				'When the liver cannot clear bilirubin into the bile, the yellow pigment builds up and is deposited in the skin and eyes.'
		}
	]
};

export default lesson;
