import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, how-animals-eat.
 * Pictures: the kit's animal silhouettes; a cow's four-chambered stomach
 * built chamber by chamber from polygons and circles (schematic, not to
 * scale); starch and cellulose as chains of beads whose links point the same
 * way or alternate; side views of cow and tiger jaws built from polygons.
 *
 * Facts: no mammal makes its own cellulase; ruminant stomach = rumen,
 * reticulum, omasum, abomasum (the true, glandular stomach). Rumen of an
 * adult cow holds well over 100 L. Microbes ferment cellulose to volatile
 * fatty acids, absorbed through the rumen wall; the microbes are digested
 * in the abomasum and intestine. Rabbits and horses ferment in a large
 * caecum and colon; rabbits re-eat soft caecal droppings. Cattle have a
 * dental pad instead of upper incisors. Snakes do not dislocate their jaws:
 * the lower jaw halves are joined by an elastic ligament.
 */

type Entities = Record<string, Entity>;

function grass(): Entities {
	const out: Entities = {};
	for (let i = 0; i < 14; i++) {
		const x = 60 + 50 * i;
		out[`gr${i}`] = polygon([x, 410, x + 12, 350 - (i % 3) * 12, x + 24, 410], {
			tone: 'result',
			fill: 0.45
		});
	}
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function cowQuestion(): Entities {
	return {
		...grass(),
		cow: animal(280, 215, 'cow', { s: 1.5 }),
		q: text(620, 120, '?', { size: 44, tone: 'unknown' }),
		l1: text(620, 190, 'Grass all day, nothing else', { size: 17 }),
		l2: text(620, 220, 'and a cow grows big and strong', { size: 15, bold: false }),
		l3: text(620, 270, 'You could not live on grass', { size: 17 })
	};
}

// ── Step 2: starch and cellulose ────────────────────────────────────────────
function chains(): Entities {
	const out: Entities = {};
	for (const [row, y, alt] of [
		['s', 140, false],
		['c', 300, true]
	] as const) {
		for (let i = 0; i < 9; i++) {
			const x = 90 + 46 * i;
			out[`${row}${i}`] = counter(x, y, { r: 14, tone: 'muted' });
			const up = !alt || i % 2 === 0;
			out[`${row}m${i}`] = segment(x, y + (up ? -14 : 14), x, y + (up ? -28 : 28), {
				width: 3,
				tone: 'given'
			});
			if (i < 8) out[`${row}l${i}`] = segment(x + 14, y, x + 32, y, { width: 3 });
		}
	}
	out.sL = text(274, 90, 'starch: glucose units all facing one way', { size: 16 });
	out.cL = text(274, 360, 'cellulose: every other unit flipped', { size: 16 });
	out.sE = text(620, 140, 'amylase cuts it', { size: 16, tone: 'result' });
	out.cE = text(620, 290, 'no mammal makes', { size: 16, tone: 'error' });
	out.cE2 = text(620, 314, 'an enzyme to cut it', { size: 16, tone: 'error' });
	return out;
}

// ── Steps 3–5: the four chambers ────────────────────────────────────────────
const RUMEN = [
	90, 170, 170, 130, 300, 130, 380, 170, 400, 260, 370, 360, 260, 400, 140, 390, 80, 320, 70, 240
];
const RETIC = [400, 150, 450, 120, 490, 140, 495, 200, 460, 225, 415, 210];
const ABOM = [500, 290, 560, 270, 650, 275, 720, 300, 730, 330, 690, 345, 600, 340, 520, 330];

function stomachs(stage: 1 | 2 | 3): Entities {
	const out: Entities = {
		oes: segment(440, 30, 440, 118, { width: 10, tone: 'accent' }),
		oesL: text(455, 45, 'from the mouth', { size: 15, anchor: 'start' }),
		rumen: polygon(RUMEN, { tone: 'result', fill: 0.22 }),
		rumenL: text(235, 175, 'rumen', { size: 17 }),
		retic: polygon(RETIC, { tone: 'result', fill: 0.35 }),
		reticL: text(560, 160, 'reticulum', { size: 15, anchor: 'start' }),
		reticLn: segment(497, 165, 552, 160, { width: 1.5, tone: 'muted' }),
		down: segment(430, 70, 430, 125, { arrow: 'end', width: 3, tone: 'given' })
	};
	for (let i = 0; i < 14; i++) {
		const x = 130 + 36 * (i % 7);
		const y = 240 + 50 * Math.floor(i / 7) + (i % 2 ? 14 : 0);
		out[`m${i}`] = counter(x, y, { r: 7, tone: stage === 3 ? 'unknown' : 'teal' });
	}
	out.mL = text(235, 360, stage === 3 ? 'microbes, later digested' : 'microbes fermenting grass', {
		size: 15,
		bold: false
	});
	if (stage >= 2) {
		out.up = segment(452, 125, 452, 70, { arrow: 'end', width: 3, tone: 'accent', dashed: true });
		out.upL = text(470, 85, 'cud: back up to be chewed', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		});
		out.omas = circle(560, 225, 34, { tone: 'given', filled: true });
		out.omasL = text(610, 225, 'omasum', { size: 15, anchor: 'start' });
		out.abom = polygon(ABOM, { tone: 'accent', fill: 0.3 });
		out.abomL = text(615, 370, 'abomasum: the true stomach', { size: 15 });
		out.toOm = segment(492, 205, 530, 220, { arrow: 'end', width: 2.5, tone: 'given' });
		out.toAb = segment(560, 260, 575, 280, { arrow: 'end', width: 2.5, tone: 'given' });
		out.gut = segment(728, 330, 760, 400, { arrow: 'end', width: 5, tone: 'given' });
		out.gutL = text(760, 420, 'intestine', { size: 14, anchor: 'end' });
	}
	if (stage === 3) {
		out.fa = segment(110, 150, 60, 112, { arrow: 'end', width: 3, tone: 'error' });
		out.faL = text(22, 80, 'fatty acids', { size: 14, anchor: 'start', tone: 'error' });
		out.faL2 = text(22, 98, 'into the blood', { size: 14, anchor: 'start', tone: 'error' });
		out.gas = text(380, 108, 'methane belched out', { size: 15, tone: 'muted', anchor: 'end' });
	}
	return out;
}

// ── Step 6: rabbits and horses ──────────────────────────────────────────────
function hindgut(): Entities {
	return {
		rabbit: animal(200, 200, 'rabbit', { s: 1.4, label: 'rabbit' }),
		info: panel(
			420,
			70,
			350,
			[
				'ferment fibre in a large caecum',
				'after the small intestine',
				'so less is absorbed',
				'rabbits re-eat soft droppings',
				'to absorb it on a second pass'
			],
			{
				title: 'Rabbits and horses',
				size: 15,
				lineH: 30,
				highlight: 3
			}
		)
	};
}

// ── Step 7: teeth ───────────────────────────────────────────────────────────
function tooth(
	x: number,
	y: number,
	w: number,
	h: number,
	kind: 'flat' | 'point' | 'ridge',
	down: boolean
): Entity {
	const d = down ? 1 : -1;
	if (kind === 'point')
		return polygon([x, y, x + w / 2, y + d * h, x + w, y], { tone: 'muted', fill: 0.2 });
	if (kind === 'ridge')
		return polygon(
			[
				x,
				y,
				x,
				y + d * h,
				x + w / 3,
				y + d * (h - 6),
				x + (2 * w) / 3,
				y + d * h,
				x + w,
				y + d * (h - 6),
				x + w,
				y
			],
			{
				tone: 'muted',
				fill: 0.2
			}
		);
	return rect(x, down ? y : y - h, w, h, { tone: 'muted', fill: 0.2 });
}

function jaws(): Entities {
	const out: Entities = {
		cowT: text(210, 50, 'cow (plant-eater)', { size: 17 }),
		tigT: text(590, 50, 'tiger (meat-eater)', { size: 17 }),
		cowUp: segment(60, 110, 360, 110, { width: 4 }),
		cowLo: segment(60, 250, 360, 250, { width: 4 }),
		tigUp: segment(440, 110, 740, 110, { width: 4 }),
		tigLo: segment(440, 250, 740, 250, { width: 4 }),
		pad: rect(62, 110, 50, 22, { tone: 'accent', fill: 0.4 }),
		front1: text(60, 80, 'front', { size: 14, anchor: 'start', bold: false }),
		front2: text(440, 80, 'front', { size: 14, anchor: 'start', bold: false })
	};
	// Cow: lower incisors meet the pad; a long gap; broad ridged cheek teeth.
	for (let i = 0; i < 3; i++) out[`ci${i}`] = tooth(64 + 16 * i, 250, 13, 34, 'flat', false);
	for (let i = 0; i < 5; i++) {
		out[`cu${i}`] = tooth(200 + 31 * i, 110, 28, 40, 'ridge', true);
		out[`cl${i}`] = tooth(200 + 31 * i, 250, 28, 40, 'ridge', false);
	}
	// Tiger: small incisors, long canines, blade-like carnassials.
	for (let i = 0; i < 3; i++) {
		out[`ti${i}`] = tooth(446 + 12 * i, 110, 10, 18, 'flat', true);
		out[`tj${i}`] = tooth(446 + 12 * i, 250, 10, 16, 'flat', false);
	}
	// The lower canine closes in front of the upper one.
	out.tcU = tooth(514, 110, 22, 66, 'point', true);
	out.tcL = tooth(484, 250, 22, 56, 'point', false);
	for (let i = 0; i < 4; i++) {
		out[`tu${i}`] = tooth(585 + 36 * i, 110, 32, 34 + (i === 2 ? 12 : 0), 'point', true);
		out[`tl${i}`] = tooth(600 + 36 * i, 250, 32, 30 + (i === 2 ? 12 : 0), 'point', false);
	}
	out.cowN = panel(
		40,
		300,
		340,
		[
			'no upper front teeth: a hard pad',
			'gap for the tongue to move grass',
			'broad, ridged teeth grind side to side'
		],
		{
			size: 15,
			lineH: 30
		}
	);
	out.tigN = panel(
		420,
		300,
		340,
		[
			'long canines grip and stab',
			'blade-like carnassials slice',
			'jaws move up and down like scissors'
		],
		{
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Step 8: gut length ──────────────────────────────────────────────────────
function gutLength(): Entities {
	const rows: [string, 'tiger' | 'human' | 'cow', number, string, Tone][] = [
		['tiger', 'tiger', 150, 'shortest for its size', 'error'],
		['human', 'human', 280, 'in between', 'given'],
		['cow', 'cow', 500, 'much longer for its size', 'result']
	];
	const out: Entities = {
		head: text(450, 50, 'Gut length compared with body length (not to scale)', { size: 16 })
	};
	rows.forEach(([id, kind, len, word, tone], i) => {
		const y = 130 + 115 * i;
		out[`a_${id}`] = animal(110, y, kind, { s: 0.55 });
		out[`b_${id}`] = segment(210, y, 210 + len, y, { width: 14, tone });
		out[`w_${id}`] = text(210, y + 32, word, { size: 15, anchor: 'start', bold: false });
	});
	return out;
}

// ── Step 9: snakes ──────────────────────────────────────────────────────────
function snake(): Entities {
	return {
		snake: animal(230, 220, 'snake', { s: 1.4 }),
		bulge: circle(230, 229, 21, { tone: 'given', filled: true, alpha: 0.6 }),
		bulgeL: text(230, 315, 'a whole egg on its way down', { size: 15 }),
		info: panel(
			470,
			60,
			300,
			[
				'lower jaw in two halves',
				'joined by a stretchy ligament',
				'extra joints let it open wide',
				'teeth curve backwards',
				'one meal can last weeks'
			],
			{
				title: 'Swallowing whole',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 10: filter feeders ─────────────────────────────────────────────────
function filters(): Entities {
	const out: Entities = {
		fl: animal(140, 130, 'bird', { s: 0.75, label: 'flamingo' }),
		ws: animal(400, 130, 'fish', { s: 0.75, label: 'whale shark' }),
		bw: animal(660, 130, 'whale', { s: 0.75, label: 'blue whale' }),
		sea: segment(40, 270, 760, 270, { width: 2, tone: 'blue', dashed: true }),
		food: text(400, 400, 'tiny food sieved from water: plankton, shrimps, algae', { size: 16 }),
		howFl: text(140, 240, 'comb-edged beak', { size: 14, bold: false }),
		howWs: text(400, 240, 'filter pads in the gills', { size: 14, bold: false }),
		howBw: text(660, 240, 'baleen plates', { size: 14, bold: false })
	};
	for (let i = 0; i < 24; i++) {
		const x = 60 + 30 * i + (i % 2 ? 8 : 0);
		const y = 305 + (i % 3) * 20;
		out[`pl${i}`] = circle(x, y, 4, { tone: i % 2 ? 'result' : 'teal', filled: true });
	}
	return out;
}

const lesson: LessonInput = {
	id: 'how-animals-eat',
	title: 'How a cow lives on grass: other animals’ guts',
	summary:
		'A cow grows big on grass you could not digest at all. How cows, rabbits, tigers, snakes and flamingos are built for what they eat, from teeth to stomachs.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['small-intestine'],
	metrics: [],
	goals: [
		{ text: 'Explain why mammals need microbes to digest cellulose', step: 2 },
		{ text: 'Describe the four chambers of a ruminant’s stomach and chewing the cud', step: 4 },
		{ text: 'Compare the teeth and gut length of plant-eaters and meat-eaters', step: 8 },
		{ text: 'Describe how snakes and filter feeders take their food', step: 10 }
	],
	steps: [
		{
			short: 'A cow on grass',
			chapter: 'problem',
			title: 'How does a cow live on grass?',
			body: [
				'A cow eats little but grass and hay, yet it builds a body of several hundred kilograms and can give milk rich in protein and fat.',
				'If you ate only grass, you would starve: it would pass through you largely undigested. <b>What does a cow have that you do not?</b>'
			],
			changes: ['+ a cow in a field', '+ “?”'],
			scene: { entities: cowQuestion() }
		},
		{
			short: 'Cellulose',
			chapter: 'explore',
			title: 'Grass is locked in cellulose',
			body: [
				'Most of the goodness in grass is held in <b>cellulose</b>, the material of plant cell walls. Like starch, cellulose is a chain of glucose units, but every other unit is flipped, so the links between them are different.',
				'Amylase fits the links in starch, not those in cellulose. The enzyme that cuts cellulose, <b>cellulase</b>, is made by some bacteria, fungi and protists, but <b>no mammal makes it</b>, not even a cow.'
			],
			changes: ['− cow', '+ starch and cellulose chains', '+ which enzyme can cut each'],
			scene: { entities: chains() }
		},
		{
			short: 'The rumen',
			chapter: 'explore',
			title: 'A fermentation vat inside the cow',
			body: [
				'The cow’s answer is to keep microbes that do make cellulase. Its stomach has four chambers. Swallowed grass goes first into the <b>rumen</b>, a huge vat that holds well over 100 litres in an adult cow, and the <b>reticulum</b> beside it.',
				'There, trillions of bacteria, protists and fungi ferment the cellulose, with no oxygen, much as your colon bacteria ferment fibre, but on a far bigger scale.'
			],
			changes: [
				'− chains',
				'+ the rumen and reticulum with microbes',
				'+ food arriving from the mouth'
			],
			scene: { entities: stomachs(1) }
		},
		{
			short: 'Chewing the cud',
			chapter: 'explore',
			title: 'Chewing the cud',
			body: [
				'A resting cow is often chewing with nothing new in its mouth. It is bringing up soft lumps of half-fermented grass, the <b>cud</b>, chewing them again and swallowing them. Grinding exposes more surface for the microbes.',
				'Animals that do this are <b>ruminants</b>: cows, buffaloes, goats, sheep, deer, giraffes. Once finely broken down, the food moves on through the <b>omasum</b>, which takes back water, to the <b>abomasum</b>.'
			],
			changes: [
				'+ the cud going back up',
				'+ the omasum and abomasum',
				'+ the way on to the intestine'
			],
			scene: { entities: stomachs(2) }
		},
		{
			short: 'Who feeds whom?',
			chapter: 'insight',
			title: 'The cow lives on its microbes',
			body: [
				'The microbes turn cellulose into <b>fatty acids</b>, which pass through the rumen wall into the cow’s blood and supply most of its energy.',
				'The microbes keep multiplying and flowing on. In the <b>abomasum</b>, the true stomach with acid and enzymes like yours, and in the intestine, the cow digests the microbes themselves: a steady supply of protein. In effect the cow farms microbes, and the microbes farm grass.'
			],
			callout: {
				kind: 'concept',
				text: 'The rumen microbes also make methane, which the cow belches out. Methane traps heat in the atmosphere, so cattle farming adds to climate change.'
			},
			changes: [
				'+ fatty acids into the blood',
				'~ the microbes move on to be digested',
				'+ methane'
			],
			scene: { entities: stomachs(3) }
		},
		{
			short: 'Rabbits',
			chapter: 'explore',
			title: 'Another way: the rabbit',
			body: [
				'Rabbits and horses also rely on microbes, but they ferment their food further along, in a large <b>caecum</b> and colon after the small intestine. That has a cost: the microbes themselves, rich in protein and vitamins, grow after the small intestine, where they could have been digested and absorbed.',
				'Rabbits solve it by eating some of their own droppings, soft ones made in the caecum, and absorbing them on a second pass.'
			],
			changes: [
				'− the four chambers',
				'+ a rabbit',
				'+ card: fermenting after the small intestine'
			],
			scene: { entities: hindgut() }
		},
		{
			short: 'Teeth',
			chapter: 'explore',
			title: 'You can tell a diet from the teeth',
			body: [
				'A cow has no upper front teeth: its lower incisors press grass against a hard <b>dental pad</b> and tear it off. A gap lets the tongue move grass about, and broad, ridged cheek teeth grind it as the jaw moves from side to side.',
				'A tiger has long <b>canines</b> to grip and stab, and blade-like cheek teeth, the <b>carnassials</b>, that slice meat like scissors as the jaw moves up and down.'
			],
			changes: ['− rabbit', '+ side views of a cow’s and a tiger’s jaws'],
			scene: { entities: jaws() }
		},
		{
			short: 'Gut length',
			chapter: 'derive',
			title: 'Why plant-eaters have long guts',
			body: [
				'Plant food is hard to digest and much of it is cellulose, so plant-eaters need a long gut and plenty of time. Meat is easier: its proteins and fats are digested by the animal’s own enzymes.',
				'So, for its body size, a plant-eater has a much longer gut than a meat-eater. Humans, who eat both, are in between.'
			],
			changes: ['− jaws', '+ a tiger, a human and a cow with bars for gut length'],
			scene: { entities: gutLength() }
		},
		{
			short: 'Snakes',
			chapter: 'explore',
			title: 'Swallowing a meal bigger than your head',
			body: [
				'Snakes cannot chew; they swallow prey whole, sometimes much wider than their own head. The two halves of the lower jaw are not fused at the chin but joined by a <b>stretchy ligament</b>, and extra joints let the mouth open very wide.',
				'Backward-curving teeth hold the prey while each side of the jaw “walks” forward over it in turn. A python may then take days or weeks to digest one big meal.'
			],
			callout: {
				kind: 'warn',
				text: 'Snakes do not “unhinge” or dislocate their jaws. The jaw bones stay connected; the joints and ligaments are simply very flexible.'
			},
			changes: ['− gut bars', '+ a snake with an egg inside', '+ card: how it swallows'],
			scene: { entities: snake() }
		},
		{
			short: 'Filter feeders',
			chapter: 'explore',
			title: 'Eating by sieving',
			body: [
				'Some animals eat food far smaller than their mouths, sieved from water. A <b>flamingo</b> feeds with its head upside down; its tongue pumps water through comb-like edges of its beak, trapping tiny shrimps and algae, whose pigments make it pink.',
				'The <b>whale shark</b>, the largest fish, strains plankton through filter pads in its gills. The <b>blue whale</b>, the largest animal known to have lived, sieves shrimp-like krill through plates of <b>baleen</b> hanging from its upper jaw.'
			],
			changes: [
				'− snake',
				'+ a flamingo, a whale shark and a blue whale',
				'+ plankton in the water'
			],
			scene: { entities: filters() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>No mammal makes <b>cellulase</b>; plant-eaters keep microbes that do.</li><li><b>Ruminants</b> (cow, buffalo, goat) have four chambers: <b>rumen</b>, <b>reticulum</b>, <b>omasum</b>, <b>abomasum</b> (the true stomach), and chew the <b>cud</b>.</li><li>Rabbits and horses ferment in a large <b>caecum</b>; rabbits re-eat soft droppings.</li><li>Plant-eaters: grinding teeth, long guts. Meat-eaters: <b>canines</b>, <b>carnassials</b>, shorter guts.</li><li>Snakes swallow whole with a stretchy jaw; flamingos and baleen whales are <b>filter feeders</b>.</li></ul>',
				'The milk in your tea was made possible, ultimately, by microbes in a cow’s rumen breaking down grass.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: breath, blood and kidneys, and how the food you absorb reaches every cell.'
			},
			changes: ['− filter feeders', '+ the cow’s stomach as a revision card'],
			scene: { entities: stomachs(3) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why can a cow, but not a person, live on grass?',
			choices: [
				{ text: 'Its stomach acid is far stronger' },
				{ text: 'Microbes in its rumen break down the cellulose for it', correct: true },
				{ text: 'Its teeth grind grass into glucose' },
				{ text: 'It makes cellulase in its saliva' }
			],
			explain:
				'No mammal makes cellulase; the cow’s rumen microbes ferment cellulose into fatty acids the cow absorbs.'
		},
		{
			kind: 'choice',
			question:
				'Which chamber of a cow’s stomach works most like your own stomach, with acid and enzymes?',
			choices: [
				{ text: 'Rumen' },
				{ text: 'Reticulum' },
				{ text: 'Omasum' },
				{ text: 'Abomasum', correct: true }
			],
			explain:
				'The abomasum is the true stomach; there the cow digests its food and the microbes that come with it.'
		},
		{
			kind: 'choice',
			question:
				'A skull has long, pointed canines and blade-like cheek teeth. Its owner most likely ate…',
			choices: [
				{ text: 'grass' },
				{ text: 'plankton sieved from water' },
				{ text: 'meat', correct: true }
			],
			explain:
				'Long canines grip prey and blade-like carnassials slice meat; grass-eaters have broad grinding teeth.'
		},
		{
			kind: 'choice',
			question: 'How can a snake swallow an egg wider than its own head?',
			choices: [
				{
					text: 'Its lower jaw halves are joined by a stretchy ligament, and its jaw joints are very flexible',
					correct: true
				},
				{ text: 'It dislocates its jaw, then puts it back' },
				{ text: 'It breaks the egg with its teeth first' },
				{ text: 'Its skull bones are soft like cartilage' }
			],
			explain:
				'The two halves of the lower jaw are not fused but joined by elastic tissue, so the mouth can stretch very wide without dislocating.'
		}
	]
};

export default lesson;
