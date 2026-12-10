import type { Entity } from '@dfs/engine';
import { microbe, plant } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, nitrogen-cycle.
 * Facts (NCERT Class 11 "Mineral Nutrition" 12.5, Class 12 "Microbes in
 * Human Welfare" (biofertilisers); Campbell): air is about 78 % nitrogen
 * gas (N₂) by volume; the N≡N triple bond is very strong. Biological
 * fixation (enzyme nitrogenase) by symbiotic Rhizobium in legume root
 * nodules, free-living Azotobacter, and cyanobacteria such as Anabaena and
 * Nostoc (Anabaena lives in the water fern Azolla, used in paddy fields).
 * Nodules are pink from leghaemoglobin, which keeps oxygen away from
 * nitrogenase. Lightning makes nitrogen oxides, which reach the soil as
 * nitrate in rain. Haber process: N₂ + 3H₂ ⇌ 2NH₃ (Fritz Haber, 1909;
 * scaled up by Carl Bosch, first plant 1913; typical textbook conditions
 * about 450 °C, 200 atmospheres, iron catalyst). Ammonification by
 * decomposers; nitrification: ammonia/ammonium → nitrite (Nitrosomonas,
 * Nitrococcus) → nitrate (Nitrobacter); plants take up nitrate (and
 * ammonium); denitrification (e.g. Pseudomonas, Thiobacillus) returns
 * nitrate to N₂, mainly in waterlogged soils without oxygen. Hellriegel and
 * Wilfarth (1886, published 1888) showed peas grown in nitrogen-free sand
 * gained nitrogen only when given soil microbes and formed nodules.
 * "Roughly half the world's people are fed by Haber–Bosch fertiliser" is
 * the widely quoted estimate (Erisman et al., 2008).
 *
 * N₂ molecules, nodules, the root, the nodule section, the cyanobacterium
 * chain, the lightning bolt, the crop-rotation strip and the cycle diagram
 * are built from generic shapes.
 */

type Entities = Record<string, Entity>;
type T = 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'error' | 'unknown' | 'teal' | 'ink';

/** A round blob as a polygon (so it can be part-filled). */
function blob(x: number, y: number, r: number, tone: T, fill = 0.4, ry = r): Entity {
	const pts: number[] = [];
	for (let i = 0; i < 20; i++) {
		const a = (i / 20) * Math.PI * 2;
		pts.push(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * ry));
	}
	return polygon(pts, { tone, fill, width: 2 });
}

/** A small N₂ molecule: two atoms side by side. */
function n2(id: string, x: number, y: number): Entities {
	return {
		[`${id}a`]: circle(x - 8, y, 8, { tone: 'blue', filled: true }),
		[`${id}b`]: circle(x + 8, y, 8, { tone: 'blue', filled: true })
	};
}

// ── Step 1: the question ────────────────────────────────────────────────────
function question(): Entities {
	const out: Entities = {
		airBox: rect(40, 30, 720, 150, { tone: 'blue', fill: 0.06, width: 1.5 }),
		airT: text(400, 160, 'air: about 78 % nitrogen gas', { size: 18, tone: 'blue' }),
		p: plant(400, 300, 'dicot', { s: 0.55 }),
		q: text(620, 225, '?', { size: 44, tone: 'unknown' }),
		q2: text(620, 280, 'yet short of nitrogen', { size: 17, tone: 'unknown' })
	};
	[
		[90, 70],
		[170, 110],
		[250, 60],
		[330, 105],
		[470, 65],
		[550, 110],
		[630, 60],
		[700, 105],
		[400, 70]
	].forEach(([x, y], i) => Object.assign(out, n2(`m${i}`, x!, y!)));
	return out;
}

// ── Step 2: the triple bond ─────────────────────────────────────────────────
function tripleBond(): Entities {
	return {
		a: circle(300, 150, 46, { tone: 'blue', filled: true }),
		b: circle(500, 150, 46, { tone: 'blue', filled: true }),
		aT: text(300, 150, 'N', { size: 30 }),
		bT: text(500, 150, 'N', { size: 30 }),
		bond1: segment(346, 136, 454, 136, { tone: 'ink', width: 4 }),
		bond2: segment(346, 150, 454, 150, { tone: 'ink', width: 4 }),
		bond3: segment(346, 164, 454, 164, { tone: 'ink', width: 4 }),
		bT2: text(400, 230, 'a triple bond: very hard to break', { size: 18, tone: 'accent' }),
		need: panel(150, 270, 500, ['proteins (every enzyme)', 'DNA and RNA', 'chlorophyll'], {
			title: 'A plant needs nitrogen to make',
			size: 16,
			lineH: 34
		})
	};
}

// ── Step 3: root nodules ────────────────────────────────────────────────────
function root(nodulesOn: boolean): Entities {
	const out: Entities = {
		soil: rect(20, 80, 380, 320, { tone: 'accent', fill: 0.12, width: 1.5 }),
		stem: segment(210, 30, 210, 80, { tone: 'result', width: 6 }),
		main: polygon([210, 80, 214, 160, 206, 240, 212, 320, 208, 390], {
			tone: 'muted',
			open: true,
			width: 6
		}),
		r1: polygon([212, 140, 150, 180, 100, 240], { tone: 'muted', open: true, width: 3.5 }),
		r2: polygon([212, 170, 280, 210, 330, 270], { tone: 'muted', open: true, width: 3.5 }),
		r3: polygon([208, 260, 140, 300, 90, 360], { tone: 'muted', open: true, width: 3.5 }),
		r4: polygon([210, 290, 280, 330, 320, 390], { tone: 'muted', open: true, width: 3.5 }),
		rootT: text(210, 420, 'roots of a pea or bean plant', { size: 15 })
	};
	if (nodulesOn) {
		[
			[150, 180],
			[118, 220],
			[260, 198],
			[305, 238],
			[160, 290],
			[115, 335],
			[262, 320],
			[300, 365]
		].forEach(([x, y], i) => {
			out[`nod${i}`] = blob(x!, y!, 11, 'error', 0.45);
		});
		out.nT = text(600, 110, 'root nodules', { size: 18, tone: 'error' });
		out.nL = segment(530, 115, 320, 230, { tone: 'muted', width: 1.2 });
		out.eq = panel(
			440,
			170,
			330,
			['$\\ce{N2}$ from air in the soil', '→ ammonia ($\\ce{NH3}$)', 'by the enzyme nitrogenase'],
			{
				title: 'Rhizobium bacteria inside',
				size: 16,
				lineH: 36
			}
		);
		out.give = text(600, 370, 'plant gives sugar; bacteria give nitrogen', { size: 15 });
	}
	return out;
}

// ── Step 4: Hellriegel and Wilfarth ─────────────────────────────────────────
function peas(): Entities {
	return {
		pL: { ...plant(200, 230, 'dicot', { s: 0.4, flower: false }), alpha: 0.5 },
		pR: plant(600, 210, 'dicot', { s: 0.55 }),
		n0: blob(614, 265, 7, 'error', 0.6),
		n1: blob(583, 272, 7, 'error', 0.6),
		n2: blob(606, 290, 7, 'error', 0.6),
		hL: text(200, 40, 'nitrogen-free sand, no microbes', { size: 16 }),
		hR: text(600, 40, 'same sand + a little soil water', { size: 16 }),
		rL: text(200, 340, 'no nodules', { size: 16, tone: 'error' }),
		rL2: text(200, 365, 'pale, stunted, no nitrogen gained', { size: 15, bold: false }),
		rR: text(600, 340, 'nodules formed', { size: 16, tone: 'result' }),
		rR2: text(600, 365, 'green, tall, nitrogen gained', { size: 15, bold: false }),
		who: text(400, 415, 'Hellriegel and Wilfarth, Germany, 1880s', { size: 16, tone: 'accent' })
	};
}

// ── Step 5: inside a nodule ─────────────────────────────────────────────────
function nodule(): Entities {
	const out: Entities = {
		cut: blob(230, 225, 150, 'error', 0.3, 130),
		cutT: text(230, 400, 'a nodule cut open: pink inside', { size: 16 }),
		info: panel(
			420,
			90,
			350,
			[
				'Pink pigment: leghaemoglobin',
				'It binds oxygen, like haemoglobin',
				'Nitrogenase stops working in oxygen',
				'So it keeps the enzyme working'
			],
			{ title: 'Why pink?', size: 16, lineH: 40 }
		)
	};
	for (let i = 0; i < 5; i++)
		for (let j = 0; j < 4; j++) {
			const x = 160 + i * 36 + (j % 2) * 18;
			const y = 165 + j * 40;
			out[`c${i}_${j}`] = rect(x - 16, y - 16, 32, 32, { tone: 'error', fill: 0.15, width: 1 });
			out[`b${i}_${j}`] = circle(x, y, 4, { tone: 'unknown', filled: true });
		}
	return out;
}

// ── Step 6: other fixers ────────────────────────────────────────────────────
function otherFixers(): Entities {
	const out: Entities = {
		bac: microbe(130, 160, 'bacillus', { s: 0.4 }),
		h1: text(130, 70, 'free-living bacteria', { size: 16, tone: 'result' }),
		t1: text(130, 250, 'Azotobacter, in soil', { size: 15, bold: false }),
		h2: text(400, 70, 'cyanobacteria', { size: 16, tone: 'result' }),
		t2: text(400, 250, 'Anabaena, in the water fern', { size: 15, bold: false }),
		t2b: text(400, 274, 'Azolla, in paddy fields', { size: 15, bold: false }),
		h3: text(650, 70, 'lightning', { size: 16, tone: 'given' }),
		bolt: polygon([680, 100, 630, 170, 662, 170, 625, 230, 700, 150, 668, 150, 700, 100], {
			tone: 'given',
			fill: 0.6,
			width: 2
		}),
		t3: text(650, 250, 'joins nitrogen and oxygen;', { size: 15, bold: false }),
		t3b: text(650, 274, 'rain brings them down', { size: 15, bold: false }),
		t3c: text(650, 298, 'as nitrate', { size: 15, bold: false }),
		note: text(400, 360, 'Bacteria and lightning fix nitrogen in nature', { size: 17 }),
		note2: text(400, 392, 'Azolla is grown in paddy as a natural fertiliser', {
			size: 15,
			bold: false
		})
	};
	for (let i = 0; i < 7; i++)
		out[`cy${i}`] = circle(310 + i * 30, 160 + (i % 2) * 8, 13, { tone: 'result', filled: true });
	return out;
}

// ── Step 7: the Haber process ───────────────────────────────────────────────
function haber(): Entities {
	return {
		plant1: rect(60, 180, 170, 160, { tone: 'muted', fill: 0.15, width: 2.5 }),
		chim: rect(180, 110, 26, 70, { tone: 'muted', fill: 0.15, width: 2 }),
		plantT: text(145, 260, 'factory', { size: 16 }),
		inN: segment(30, 380, 100, 345, { tone: 'blue', width: 3, arrow: 'end' }),
		inNT: text(40, 405, 'N₂ from air', { size: 14, tone: 'blue', anchor: 'start' }),
		eq: text(520, 120, '$\\ce{N2 + 3H2 <=> 2NH3}$', { size: 26 }),
		info: panel(
			330,
			170,
			440,
			[
				'About 450 °C and 200 atmospheres',
				'Iron catalyst',
				'Haber, 1909; Bosch’s first plant, 1913',
				'Ammonia → urea and other fertilisers'
			],
			{ title: 'The Haber process', size: 16, lineH: 38 }
		),
		out: text(520, 410, 'feeds roughly half the world’s people today', { size: 16, tone: 'result' })
	};
}

// ── The cycle, revealed in stages ───────────────────────────────────────────
function box(id: string, x: number, y: number, w: number, label: string, tone: T): Entities {
	return {
		[`${id}Box`]: rect(x, y, w, 56, { tone, fill: 0.15, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 28, label, { size: 15 })
	};
}
const arr = (x1: number, y1: number, x2: number, y2: number, tone: T) =>
	segment(x1, y1, x2, y2, { tone, width: 3, arrow: 'end' });

function cycle(denitrify: boolean, focus?: string[]): Entities {
	const out: Entities = {
		...box('air', 300, 30, 200, 'N₂ in the air', 'blue'),
		...box('amm', 40, 200, 180, 'ammonium', 'accent'),
		...box('nite', 60, 350, 180, 'nitrite', 'muted'),
		...box('nate', 330, 350, 160, 'nitrate', 'given'),
		...box('pl', 590, 350, 180, 'plant proteins', 'result'),
		...box('an', 590, 200, 180, 'animal proteins', 'given'),
		...box('dead', 290, 200, 170, 'dead remains, dung', 'muted'),
		fix: arr(300, 75, 150, 198, 'blue'),
		fixT: text(190, 120, 'fixation', { size: 15, tone: 'blue' }),
		nit1: arr(130, 258, 145, 348, 'accent'),
		nit1T: text(150, 305, 'Nitrosomonas', { size: 14, tone: 'accent', anchor: 'start' }),
		nit2: arr(242, 378, 328, 378, 'accent'),
		nit2T: text(285, 422, 'Nitrobacter', { size: 14, tone: 'accent' }),
		up: arr(492, 378, 588, 378, 'result'),
		upT: text(540, 422, 'uptake', { size: 14, tone: 'result' }),
		eat: arr(680, 348, 680, 258, 'given'),
		eatT: text(690, 305, 'eaten', { size: 14, tone: 'given', anchor: 'start' }),
		die: arr(588, 228, 462, 228, 'muted'),
		dieT: text(525, 190, 'death, dung', { size: 14, tone: 'muted' }),
		die2: segment(600, 348, 465, 258, { tone: 'muted', width: 2, arrow: 'end', dashed: true }),
		decay: arr(288, 228, 222, 228, 'muted'),
		decayT: text(255, 190, 'decay', { size: 14, tone: 'muted' })
	};
	if (denitrify) {
		out.den = arr(482, 348, 498, 88, 'error');
		out.denT = text(505, 150, 'denitrification', { size: 15, tone: 'error', anchor: 'start' });
	}
	if (focus)
		for (const key of Object.keys(out))
			if (!focus.some((f) => key.startsWith(f))) out[key] = { ...out[key]!, alpha: 0.3 };
	return out;
}

// ── Step 10: pulses between cereals ─────────────────────────────────────────
function rotation(): Entities {
	const crops: [string, string, number, T][] = [
		['after wheat', 'nitrogen taken away', 110, 'given'],
		['after chickpea (a pulse)', 'nodules added nitrogen', 200, 'result'],
		['after wheat again', 'some used again', 140, 'given']
	];
	const out: Entities = {
		head: text(400, 50, 'Soil nitrogen through three seasons', { size: 18 }),
		base: segment(60, 330, 740, 330, { tone: 'muted', width: 2 })
	};
	crops.forEach(([name, what, h, tone], i) => {
		const x = 80 + i * 225;
		out[`bar${i}`] = rect(x, 330 - h, 190, h, { tone, fill: 0.35, width: 2 });
		out[`cn${i}`] = text(x + 95, 360, name, { size: 16 });
		out[`cw${i}`] = text(x + 95, 386, what, { size: 15, bold: false });
	});
	out.note = text(400, 425, 'bar heights show the idea, not measurements', {
		size: 14,
		tone: 'muted'
	});
	return out;
}

const lesson: LessonInput = {
	id: 'nitrogen-cycle',
	title: 'Nitrogen: surrounded by it, starved of it',
	summary:
		'Air is 78 % nitrogen, yet nitrogen is the nutrient farms run short of first. Meet the bacteria that crack the triple bond, the pink nodules on a pea root, the factory that feeds half the world, and the loop that sends nitrogen back to the air.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['decomposers-and-soil', 'other-ways-to-feed'],
	metrics: [
		{ key: 'form', label: 'Form plants can use' },
		{ key: 'fixers', label: 'Fixed by' }
	],
	goals: [
		{ text: 'Explain why plants cannot use nitrogen gas', step: 2 },
		{ text: 'Describe nitrogen fixation in legume nodules', step: 3 },
		{ text: 'Name other ways nitrogen is fixed', step: 7 },
		{ text: 'Describe ammonification, nitrification and denitrification', step: 9 },
		{ text: 'Explain why farmers grow pulses between cereals', step: 10 }
	],
	steps: [
		{
			short: 'Air full of it',
			chapter: 'problem',
			title: 'Surrounded by nitrogen, starved of it',
			body: [
				'Every breath of air is about <b>78 % nitrogen</b>. Every plant leaf is bathed in it.',
				'Yet nitrogen is the nutrient that farm soils run short of first, and nitrogen is the fertiliser farmers use in the largest amounts. <b>Why can’t a plant use the nitrogen all around it?</b>'
			],
			changes: ['+ air full of nitrogen molecules', '+ a plant underneath'],
			metrics: { form: '?', fixers: '?' },
			scene: { entities: question() }
		},
		{
			short: 'Triple bond',
			chapter: 'explore',
			title: 'Locked up in pairs',
			body: [
				'A plant needs nitrogen to make <b>proteins</b>, including every enzyme, and DNA, RNA and chlorophyll.',
				'But nitrogen in air is <b>nitrogen gas</b> ($\\ce{N2}$): two atoms held by a <b>triple bond</b>, one of the strongest bonds in nature. Plants have no way to break it. They take nitrogen up mainly as <b>nitrate</b> or <b>ammonium</b> dissolved in soil water.'
			],
			changes: ['− air and plant', '+ one N₂ molecule, drawn large', '+ what nitrogen is for'],
			metrics: { form: 'nitrate, ammonium', fixers: '?' },
			scene: { entities: tripleBond() }
		},
		{
			short: 'Root nodules',
			chapter: 'explore',
			title: 'Bacteria that crack the bond',
			body: [
				'Some bacteria can break the triple bond. They turn nitrogen gas into <b>ammonia</b>, using an enzyme called <b>nitrogenase</b> and a lot of energy. This is <b>nitrogen fixation</b>.',
				'Peas, beans, gram and other <b>legumes</b> (the pea family) carry such bacteria, <i>Rhizobium</i>, in small swellings on their roots: <b>root nodules</b>. The plant feeds the bacteria sugar; the bacteria give the plant fixed nitrogen.'
			],
			callout: {
				kind: 'warn',
				text: 'The legume itself does not fix nitrogen. The Rhizobium bacteria in its nodules do.'
			},
			changes: ['− molecule', '+ a legume root', '+ pink nodules full of Rhizobium'],
			metrics: { form: 'nitrate, ammonium', fixers: 'Rhizobium' },
			scene: { entities: root(true) }
		},
		{
			short: 'Peas in sand',
			chapter: 'prove',
			title: 'How do we know the bacteria do it?',
			body: [
				'In the 1880s two German scientists, Hermann <b>Hellriegel</b> and Hermann <b>Wilfarth</b>, grew peas in washed sand with no nitrogen in it.',
				'Peas in sterilised sand stayed pale and small and gained no nitrogen. Peas given a little water shaken with garden soil, which carried soil microbes, grew nodules, stayed green and gained nitrogen. Cereals such as oats gained no nitrogen either way.'
			],
			changes: ['− root', '+ two pea plants: without and with soil microbes'],
			metrics: { form: 'nitrate, ammonium', fixers: 'Rhizobium' },
			scene: { entities: peas() }
		},
		{
			short: 'Pink inside',
			chapter: 'insight',
			title: 'Why a healthy nodule is pink',
			body: [
				'Cut open a healthy nodule and it is <b>pink</b> inside. The colour comes from <b>leghaemoglobin</b>, a cousin of the haemoglobin in your blood.',
				'Nitrogenase is damaged by oxygen. Leghaemoglobin binds oxygen and keeps it away from the enzyme, while still supplying the bacteria’s respiration. Farmers dig up a plant and check: pink nodules are fixing; white or green ones are not.'
			],
			changes: ['− peas', '+ a nodule cut open, cells full of bacteria'],
			metrics: { form: 'nitrate, ammonium', fixers: 'Rhizobium' },
			scene: { entities: nodule() }
		},
		{
			short: 'Other fixers',
			chapter: 'explore',
			title: 'Fixers in soil, water and sky',
			body: [
				'Some nitrogen fixers live free in the soil, such as the bacterium <i>Azotobacter</i>. Some are <b>cyanobacteria</b>, such as <i>Anabaena</i> and <i>Nostoc</i>. <i>Anabaena</i> lives inside <i>Azolla</i>, a tiny water fern that Indian farmers grow in flooded paddy fields as a natural fertiliser.',
				'<b>Lightning</b> also fixes nitrogen: its heat joins nitrogen and oxygen into nitrogen oxides, which rain washes into the soil as nitrate.'
			],
			changes: ['− nodule', '+ free-living bacteria, cyanobacteria and lightning'],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning' },
			scene: { entities: otherFixers() }
		},
		{
			short: 'Haber process',
			chapter: 'explore',
			title: 'Fixing nitrogen in a factory',
			body: [
				'In 1909 the German chemist Fritz <b>Haber</b> found how to fix nitrogen in a factory, joining it with hydrogen to make ammonia: $\\ce{N2 + 3H2 <=> 2NH3}$. Carl Bosch scaled it up, and the first plant opened in 1913.',
				'It needs high temperature and pressure and much energy. Most nitrogen fertiliser, including <b>urea</b>, is made from this ammonia. A widely quoted estimate is that food grown with it feeds roughly half the people alive today.'
			],
			changes: ['− fixers', '+ a fertiliser factory and its equation'],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning, factories' },
			scene: { entities: haber() }
		},
		{
			short: 'In the soil',
			chapter: 'explore',
			title: 'From dead leaf to nitrate',
			body: [
				'When plants and animals die, decomposers break down their proteins and release <b>ammonium</b>. This is <b>ammonification</b>.',
				'Two kinds of soil bacteria then turn ammonium into nitrate: <i>Nitrosomonas</i> makes <b>nitrite</b>, and <i>Nitrobacter</i> turns nitrite into <b>nitrate</b>. This is <b>nitrification</b>. Roots take up the nitrate, plants build it into proteins, and animals eat the plants.'
			],
			changes: [
				'− factory',
				'+ the nitrogen cycle: fixation, decay, nitrification, uptake, eating'
			],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning, factories' },
			scene: { entities: cycle(false) }
		},
		{
			short: 'Back to the air',
			chapter: 'explore',
			title: 'Denitrification closes the loop',
			body: [
				'In waterlogged soil, with little oxygen, other bacteria (such as <i>Pseudomonas</i>) use nitrate in place of oxygen. They turn it back into <b>nitrogen gas</b>, which returns to the air. This is <b>denitrification</b>.',
				'It completes the <b>nitrogen cycle</b>, and it is one reason fertiliser spread on a flooded field can be partly lost.'
			],
			changes: ['+ arrow: nitrate back to the air', '~ the rest of the cycle fades'],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning, factories' },
			scene: { entities: cycle(true, ['den', 'nate', 'air']) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Why farmers grow pulses between cereals',
			body: [
				'Back to the question. Plants are surrounded by nitrogen they cannot use. Only fixers, lightning and factories turn the air’s nitrogen into forms roots can take up, and every harvest carries some of that nitrogen away. So it runs short first.',
				'That is why farmers grow <b>pulses</b>, such as gram, moong or masoor, between cereal crops. The nodules add nitrogen, and the roots and leftover stems leave some in the soil for the next wheat or rice. Growing crops in turn like this is <b>crop rotation</b>.'
			],
			changes: ['− cycle', '+ three seasons: wheat, chickpea, wheat again'],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning, factories' },
			scene: { entities: rotation() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Air is 78 % $\\ce{N2}$, held by a <b>triple bond</b>; plants take up mainly <b>nitrate</b> or <b>ammonium</b>.</li><li><b>Nitrogen fixation</b>: <i>Rhizobium</i> in legume <b>root nodules</b> (pink with <b>leghaemoglobin</b>), free-living <i>Azotobacter</i>, cyanobacteria (<i>Anabaena</i>, <i>Nostoc</i>), lightning, and the <b>Haber process</b>.</li><li><b>Ammonification</b>: decomposers release ammonium.</li><li><b>Nitrification</b>: <i>Nitrosomonas</i> (→ nitrite), then <i>Nitrobacter</i> (→ nitrate).</li><li><b>Denitrification</b>: nitrate back to $\\ce{N2}$ in waterlogged soil.</li><li>Pulses between cereals put nitrogen back in the soil.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the Western Ghats hold plants found nowhere else on Earth. What is lost when one valley is cleared?'
			},
			changes: ['~ the whole nitrogen cycle'],
			metrics: { form: 'nitrate, ammonium', fixers: 'bacteria, lightning, factories' },
			scene: { entities: cycle(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A farmer pulls up a gram plant and finds white, not pink, root nodules. What does this suggest?',
			choices: [
				{ text: 'The nodules are not fixing nitrogen well', correct: true },
				{ text: 'The plant has too much nitrogen gas in its leaves' },
				{ text: 'The nodules are a disease to be removed' },
				{ text: 'The plant is fixing extra nitrogen' }
			],
			explain:
				'Working nodules are pink with leghaemoglobin, which protects nitrogenase from oxygen.'
		},
		{
			kind: 'choice',
			question: 'Which bacteria turn ammonium into nitrite?',
			choices: [
				{ text: 'Rhizobium' },
				{ text: 'Nitrobacter' },
				{ text: 'Nitrosomonas', correct: true },
				{ text: 'Pseudomonas' }
			],
			explain:
				'Nitrosomonas makes nitrite from ammonium; Nitrobacter then makes nitrate from nitrite.'
		},
		{
			kind: 'choice',
			question:
				'Why might a flooded, waterlogged field lose some of the nitrate fertiliser spread on it?',
			choices: [
				{ text: 'Nitrate turns into sugar in water' },
				{ text: 'Bacteria in airless soil turn nitrate back into nitrogen gas', correct: true },
				{ text: 'Plants absorb nitrate only in dry soil' }
			],
			explain: 'Denitrifying bacteria use nitrate in place of oxygen and release nitrogen gas.'
		},
		{
			kind: 'choice',
			question:
				'Why do plants not use the nitrogen gas that enters their leaves through the stomata?',
			choices: [
				{ text: 'Its triple bond is too strong for plant cells to break', correct: true },
				{ text: 'Nitrogen gas cannot enter a leaf' },
				{ text: 'Plants have no use for nitrogen' }
			],
			explain: 'Only nitrogen-fixing microbes (and lightning and factories) can break the N≡N bond.'
		}
	]
};

export default lesson;
