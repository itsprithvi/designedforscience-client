import type { Entity, Tone } from '@dfs/engine';
import { chart, circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `taste-smell-touch`.
 * Built here from polygons, circles and segments (the kit has no tongue,
 * nose or skin section). Head section faces LEFT.
 *
 * Facts: five basic tastes; every part of the tongue with taste buds
 * senses all five (the "tongue map" came from a 1942 redrawing of a 1901
 * study). Humans have about 400 kinds of working smell receptor. Taste-bud
 * cells are replaced roughly every 1–2 weeks. Two-point thresholds are
 * rounded from Weinstein (1968): fingertip about 3 mm, lip 5, palm 10,
 * forearm about 38, back about 40. Capsaicin opens TRPV1, the receptor
 * that also opens above about 43 °C; menthol opens the cold receptor TRPM8.
 */

type Entities = Record<string, Entity>;

const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

// ── Tongue from above (tip at the bottom) ─────────────────────────────────
const TONGUE = [
	300, 90, 500, 90, 525, 150, 515, 250, 475, 330, 400, 365, 325, 330, 285, 250, 275, 150
];

function budDots(): Entities {
	const out: Entities = {};
	let k = 0;
	for (let row = 0; row < 7; row++)
		for (let col = 0; col < 6; col++) {
			const x = 315 + col * 34 + (row % 2 ? 17 : 0);
			const y = 115 + row * 34;
			const dx = (x - 400) / (115 - row * 8);
			if (Math.abs(dx) > 1 || x > 505) continue;
			// fewer buds in the middle of the top surface
			if (Math.abs(x - 400) < 30 && row > 1 && row < 5) continue;
			out[`bud${k++}`] = circle(x, y, 5, { tone: 'error', filled: true });
		}
	return out;
}

function tongue(myth: boolean): Entities {
	const out: Entities = {
		tongue: polygon(TONGUE, { tone: 'error', fill: 0.15, width: 2.5 }),
		mid: segment(400, 100, 400, 320, { tone: 'error', width: 1.2, dashed: true }),
		back: text(400, 70, 'back of the tongue', { size: 15, tone: 'muted', bold: false }),
		tip: text(400, 395, 'tip', { size: 15, tone: 'muted', bold: false })
	};
	if (!myth) {
		Object.assign(out, budDots());
		const tastes: [string, number, number, Tone][] = [
			['sweet', 130, 120, 'accent'],
			['salty', 130, 200, 'blue'],
			['sour', 130, 280, 'result'],
			['bitter', 670, 140, 'unknown'],
			['umami (savoury)', 650, 240, 'given']
		];
		tastes.forEach(([name, x, y, tone], i) => {
			out[`tt${i}`] = text(x, y, name, { size: 17, tone });
		});
		out.all = text(400, 425, 'taste buds everywhere sense all five', { size: 16 });
	} else {
		out.zSweet = polygon([350, 300, 450, 300, 400, 362], { tone: 'accent', fill: 0.5, width: 1 });
		out.zSaltL = polygon([290, 200, 330, 200, 340, 290, 310, 280], {
			tone: 'blue',
			fill: 0.5,
			width: 1
		});
		out.zSaltR = polygon([470, 200, 510, 200, 490, 280, 460, 290], {
			tone: 'blue',
			fill: 0.5,
			width: 1
		});
		out.zSourL = polygon([280, 120, 320, 120, 330, 195, 290, 195], {
			tone: 'result',
			fill: 0.5,
			width: 1
		});
		out.zSourR = polygon([480, 120, 520, 120, 510, 195, 470, 195], {
			tone: 'result',
			fill: 0.5,
			width: 1
		});
		out.zBitter = polygon([320, 95, 480, 95, 470, 120, 330, 120], {
			tone: 'unknown',
			fill: 0.5,
			width: 1
		});
		out.x1 = segment(250, 80, 550, 370, { tone: 'error', width: 6 });
		out.x2 = segment(550, 80, 250, 370, { tone: 'error', width: 6 });
		out.myth = text(620, 180, 'the “tongue map”', { size: 17, anchor: 'start' });
		out.myth2 = text(620, 206, 'is a myth', { size: 17, anchor: 'start', tone: 'error' });
	}
	return out;
}

// ── Head section for smell (facing left) ──────────────────────────────────
function head(o: { sniff?: boolean; back?: boolean; blocked?: boolean }): Entities {
	const out: Entities = {
		head: polygon(
			[
				260, 50, 200, 70, 170, 120, 162, 165, 120, 205, 136, 222, 150, 226, 148, 245, 160, 258, 150,
				268, 162, 285, 166, 320, 200, 340, 250, 345, 280, 380, 290, 430, 420, 430, 430, 350, 470,
				300, 480, 200, 450, 110, 380, 60, 320, 45
			],
			{ tone: 'muted', fill: 0.08, width: 2 }
		),
		nose: polygon([166, 175, 250, 152, 302, 176, 302, 214, 162, 220], {
			tone: 'blue',
			fill: 0.08,
			width: 1.5
		}),
		mouth: polygon([162, 252, 290, 240, 302, 272, 170, 280], {
			tone: 'blue',
			fill: 0.08,
			width: 1.5
		}),
		tongue: polygon([172, 278, 222, 262, 282, 258, 304, 272, 298, 296, 188, 298], {
			tone: 'error',
			fill: 0.3,
			width: 1.5
		}),
		throat: polygon([302, 180, 334, 192, 336, 428, 310, 428, 304, 300], {
			tone: 'blue',
			fill: 0.08,
			width: 1.5
		}),
		patch: polygon([232, 152, 292, 166, 290, 174, 232, 160], {
			tone: 'given',
			fill: 0.9,
			width: 1.5
		}),
		bulb: polygon([238, 136, 290, 142, 288, 150, 238, 146], {
			tone: 'given',
			fill: 0.5,
			width: 1.5
		}),
		toBrain: segment(264, 134, 264, 92, { tone: 'given', width: 3, arrow: 'end' }),
		lPatch: text(500, 120, 'smell patch', { size: 17, anchor: 'start', tone: 'given' }),
		lPatch2: text(500, 146, 'about 400 kinds of receptor', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		lPatchL: lead(496, 128, 294, 166),
		lBrain: text(276, 88, 'to the brain', { size: 15, anchor: 'start' }),
		lTongue: text(500, 300, 'tongue: five tastes only', {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		lTongueL: lead(496, 298, 300, 284)
	};
	if (o.sniff) {
		out.sn1 = polygon([70, 230, 140, 214, 200, 190], { open: true, tone: 'result', width: 3 });
		out.sn2 = segment(200, 190, 238, 166, { tone: 'result', width: 3, arrow: 'end' });
		out.lSniff = text(60, 270, 'sniffing', { size: 16, tone: 'result', anchor: 'start' });
	}
	if (o.back) {
		out.bk1 = polygon([240, 268, 318, 246, 320, 205], { open: true, tone: 'accent', width: 3 });
		out.bk2 = segment(318, 200, 294, 176, { tone: 'accent', width: 3, arrow: 'end' });
		out.lBack = text(500, 210, 'from food in your mouth,', {
			size: 16,
			anchor: 'start',
			tone: 'accent'
		});
		out.lBack2 = text(500, 234, 'up the back way', { size: 16, anchor: 'start', tone: 'accent' });
	}
	if (o.blocked) {
		out.mucus = polygon([166, 178, 300, 178, 300, 212, 166, 216], {
			tone: 'result',
			fill: 0.45,
			width: 1
		});
		out.lBlock = text(500, 370, 'a cold: swollen nose,', {
			size: 16,
			anchor: 'start',
			tone: 'result'
		});
		out.lBlock2 = text(500, 394, 'full of mucus', { size: 16, anchor: 'start', tone: 'result' });
		out.lBlockL = lead(496, 366, 290, 200);
	}
	return out;
}

// ── Step 1 ────────────────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		plate: circle(230, 250, 110, { tone: 'muted', filled: true }),
		food: polygon([170, 240, 210, 200, 270, 205, 295, 250, 260, 295, 200, 292], {
			tone: 'given',
			fill: 0.6,
			width: 1.5
		}),
		healthy: text(560, 140, 'healthy: rich, spicy, delicious', { size: 17, tone: 'result' }),
		cold: text(560, 230, 'with a cold: almost nothing', { size: 17, tone: 'muted' }),
		q: text(560, 320, '?', { size: 44, tone: 'unknown' }),
		q2: text(560, 370, 'the tongue is fine. So why?', { size: 17 })
	};
}

// ── Step 6: the nose-pinch test ───────────────────────────────────────────
function pinchTest(): Entities {
	return {
		p1: panel(70, 90, 300, ['sweet', 'a little sour', '… but what flavour?'], {
			title: 'Nose pinched shut',
			size: 17
		}),
		p2: panel(430, 90, 300, ['sweet', 'a little sour', 'strawberry!'], {
			title: 'Then let go',
			size: 17,
			highlight: 2
		}),
		arr: segment(378, 160, 422, 160, { arrow: 'end', width: 3, tone: 'accent' }),
		note: text(400, 330, 'the tongue gives the tastes; the nose names the flavour', { size: 17 })
	};
}

// ── Step 7: receptors in the skin ─────────────────────────────────────────
function skin(): Entities {
	const nerve = (id: string, x: number, y: number): Entities => ({
		[id]: polygon([x, y, x + 10, 330, x + 30, 410], { open: true, tone: 'given', width: 2.5 })
	});
	return {
		epi: polygon([60, 90, 560, 90, 560, 140, 60, 140], { tone: 'teal', fill: 0.25, width: 2 }),
		derm: polygon([60, 140, 560, 140, 560, 410, 60, 410], { tone: 'accent', fill: 0.08, width: 2 }),
		lEpi: text(600, 115, 'outer skin', { size: 15, anchor: 'start', tone: 'teal' }),
		lDerm: text(600, 270, 'deeper skin', { size: 15, anchor: 'start', tone: 'accent' }),
		// light touch: small oval just under the outer skin
		r1: polygon([110, 150, 126, 146, 132, 170, 116, 178, 104, 168], {
			tone: 'given',
			fill: 0.5,
			width: 1.5
		}),
		...nerve('n1', 118, 178),
		t1: text(110, 54, 'light touch', { size: 15 }),
		// pressure and vibration: big onion-like body deep down
		r2a: circle(265, 330, 26, { tone: 'given' }),
		r2b: circle(265, 330, 17, { tone: 'given' }),
		r2c: circle(265, 330, 8, { tone: 'given', filled: true }),
		...nerve('n2', 265, 356),
		t2: text(265, 54, 'pressure, vibration', { size: 15 }),
		t2L: lead(265, 64, 265, 300),
		// free endings: pain, heat, cold
		f1: polygon([440, 138, 444, 200, 452, 260], { open: true, tone: 'given', width: 2.5 }),
		f2: polygon([460, 136, 456, 200, 452, 260], { open: true, tone: 'given', width: 2.5 }),
		f3: polygon([480, 138, 464, 200, 452, 260], { open: true, tone: 'given', width: 2.5 }),
		...nerve('n3', 452, 260),
		t3: text(460, 54, 'pain, heat, cold', { size: 15 }),
		t3b: text(460, 74, '(bare nerve endings)', { size: 14, bold: false })
	};
}

// ── Step 8: two-point test ────────────────────────────────────────────────
function twoPoint(): Entities {
	return {
		c: chart(
			110,
			80,
			600,
			280,
			['fingertip', 'lip', 'palm', 'forearm', 'back'],
			[[3, 5, 10, 38, 40]],
			{
				max: 50,
				values: true,
				ticks: 10,
				yLabel: 'smallest gap felt as two points (mm)',
				catTones: ['accent', 'accent', 'given', 'muted', 'muted']
			}
		),
		note: text(410, 420, 'rough averages from a classic 1968 study', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 9: chilli and mint ───────────────────────────────────────────────
function boxT(id: string, x: number, y: number, w: number, label: string, tone: Tone): Entities {
	return {
		[id]: polygon([x - w / 2, y - 22, x + w / 2, y - 22, x + w / 2, y + 22, x - w / 2, y + 22], {
			tone,
			fill: 0.15,
			width: 2
		}),
		[`${id}T`]: text(x, y, label, { size: 16, tone })
	};
}

function chilli(): Entities {
	return {
		...boxT('heat', 130, 100, 200, 'heat over ~43 °C', 'error'),
		...boxT('caps', 130, 200, 200, 'chilli (capsaicin)', 'accent'),
		...boxT('rec', 420, 150, 200, 'heat receptor', 'given'),
		...boxT('burn', 680, 150, 160, '“burning!”', 'error'),
		a1: segment(232, 108, 318, 140, { arrow: 'end', width: 2.5, tone: 'error' }),
		a2: segment(232, 192, 318, 160, { arrow: 'end', width: 2.5, tone: 'accent' }),
		a3: segment(522, 150, 598, 150, { arrow: 'end', width: 2.5 }),
		...boxT('mint', 130, 320, 200, 'mint (menthol)', 'result'),
		...boxT('cold', 420, 320, 200, 'cold receptor', 'blue'),
		...boxT('cool', 680, 320, 160, '“cool!”', 'blue'),
		a4: segment(232, 320, 318, 320, { arrow: 'end', width: 2.5, tone: 'result' }),
		a5: segment(522, 320, 598, 320, { arrow: 'end', width: 2.5 })
	};
}

const lesson: LessonInput = {
	id: 'taste-smell-touch',
	title: 'Taste, smell and touch: why food is bland with a cold',
	summary:
		'With a blocked nose, your favourite food tastes of almost nothing, though your tongue works fine. Find out how taste, smell and touch work, why the tongue map is a myth, and why chilli feels hot.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['the-brain'],
	metrics: [
		{ key: 'sense', label: 'Sense' },
		{ key: 'detects', label: 'Detects' }
	],
	goals: [
		{ text: 'Name the five basic tastes and correct the tongue-map myth', step: 3 },
		{ text: 'Explain that most flavour comes from smell', step: 5 },
		{ text: 'Describe touch receptors and why fingertips are so sensitive', step: 8 },
		{ text: 'Explain why chilli feels hot', step: 9 }
	],
	steps: [
		{
			short: 'Bland food',
			chapter: 'problem',
			title: 'Where did the flavour go?',
			body: [
				'When you have a heavy cold, even a favourite biryani or pizza tastes flat. Yet a cold does not touch your tongue.',
				'So if the tongue is working, <b>what is missing?</b> To answer, we need to pull apart three senses that usually work together: taste, smell and touch.'
			],
			changes: ['+ a plate of food', '+ how it tastes with and without a cold'],
			metrics: { sense: '?', detects: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Five tastes',
			chapter: 'explore',
			title: 'The tongue knows only five tastes',
			body: [
				'Your tongue is covered in small bumps. Inside many of them are <b>taste buds</b>, tiny clusters of taste cells that detect chemicals dissolved in saliva; you have a few thousand in all. A few are also on the roof of the mouth and in the throat.',
				'Taste cells report only five basic tastes: <b>sweet</b> (sugars, energy), <b>salty</b> (salt), <b>sour</b> (acids), <b>bitter</b> (many poisons taste bitter, a warning) and <b>umami</b>, the savoury taste of tomatoes, cheese, mushrooms and meat broth.'
			],
			callout: {
				kind: 'insight',
				text: 'Taste cells wear out and are replaced roughly every week or two. That is why a tongue burnt on hot tea recovers within days.'
			},
			changes: ['− plate', '+ a tongue from above, taste buds marked', '+ the five tastes'],
			metrics: { sense: 'taste', detects: 'five tastes' },
			scene: { entities: tongue(false) }
		},
		{
			short: 'Tongue map myth',
			chapter: 'insight',
			title: 'The tongue map is wrong',
			body: [
				'Many textbooks once printed a “tongue map”: sweet at the tip, bitter at the back, sour and salty at the sides. It came from a 1901 German study that found only small differences in sensitivity, later redrawn as if each area tasted just one thing.',
				'In fact <b>every part of the tongue that has taste buds can sense all five tastes</b>. Try it: a grain of sugar on the side of your tongue tastes sweet.'
			],
			changes: ['− taste buds', '+ the old tongue map, crossed out'],
			metrics: { sense: 'taste', detects: 'five tastes, everywhere' },
			scene: { entities: tongue(true) }
		},
		{
			short: 'Smell',
			chapter: 'explore',
			title: 'A patch at the top of your nose',
			body: [
				'High up in your nose, about level with your eyes, is a small patch of <b>smell receptors</b> covered in mucus. Smell molecules in the air dissolve in it and fit receptors, a little like keys in locks.',
				'Humans have about <b>400 kinds</b> of smell receptor. Each smell sets off its own mix of them, so you can tell apart a huge number of smells. The signals go straight up to the brain.'
			],
			changes: [
				'− tongue',
				'+ a head cut down the middle, facing left',
				'+ the smell patch',
				'+ air sniffed in through the nose'
			],
			metrics: { sense: 'smell', detects: 'airborne molecules' },
			scene: { entities: head({ sniff: true }) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Flavour is mostly smell',
			body: [
				'When you chew, smells from the food rise from the back of your mouth, up behind the palate, to the same smell patch. Your brain blends them with the five tastes and with texture and temperature. The result is <b>flavour</b>, and most of it is smell.',
				'A cold swells the inside of the nose and fills it with mucus. The smell molecules cannot reach the patch, so only the five basic tastes are left. The food tastes salty or sweet, but of nothing in particular.'
			],
			changes: [
				'~ sniff arrow replaced by the back route from the mouth',
				'+ the blocked nose of a cold'
			],
			metrics: { sense: 'smell + taste', detects: 'flavour' },
			scene: { entities: head({ back: true, blocked: true }) }
		},
		{
			short: 'Test it',
			chapter: 'prove',
			title: 'How we know: pinch your nose',
			body: [
				'Pinch your nose shut and put a fruit sweet or a jelly bean in your mouth without looking at it. You can tell it is sweet and a little sour, but not which fruit.',
				'Let go of your nose and the flavour arrives at once. Food scientists use tests like this, and people who lose their sense of smell, for example after some viral infections, report that food loses its flavour.'
			],
			changes: ['− head', '+ the nose-pinch test: before and after letting go'],
			metrics: { sense: 'smell + taste', detects: 'flavour' },
			scene: { entities: pinchTest() }
		},
		{
			short: 'Touch',
			chapter: 'explore',
			title: 'Several senses in your skin',
			body: [
				'“Touch” is really several senses. Your skin has different receptors for <b>light touch</b>, for <b>pressure and vibration</b>, and bare nerve endings that sense <b>pain, heat and cold</b>.',
				'Each kind sends its own signals along sensory neurons to the brain, which is why you can feel a light breeze, a heavy bag and a hot cup as very different things.'
			],
			changes: ['− test', '+ skin cut across, with three kinds of receptor'],
			metrics: { sense: 'touch', detects: 'pressure, heat, cold, pain' },
			scene: { entities: skin() }
		},
		{
			short: 'Fingertips',
			chapter: 'explore',
			title: 'Why fingertips are so sharp',
			body: [
				'Touch someone’s back with two pencil points a few centimetres apart and they often feel only one. On a fingertip, two points about <b>3 mm apart</b> feel like two.',
				'The difference is how tightly packed the touch receptors are. Fingertips and lips are crowded with them, which is why you read Braille, thread a needle or test a baby’s food with them, and why the brain gives them large areas of its touch map.'
			],
			changes: ['− skin section', '+ chart: smallest gap felt as two points'],
			metrics: { sense: 'touch', detects: 'fine detail at fingertips' },
			scene: { entities: twoPoint() }
		},
		{
			short: 'Chilli and mint',
			chapter: 'insight',
			title: 'Chilli does not burn, it tricks you',
			body: [
				'Chilli’s heat comes from a chemical, <b>capsaicin</b>. It does not raise the temperature of your mouth. It fits the same receptor that normally fires when something is hotter than about 43 °C, so your brain reports “burning”.',
				'Mint plays the opposite trick: menthol sets off a cold receptor, so mint feels cool even at room temperature.'
			],
			callout: {
				kind: 'tip',
				text: 'Capsaicin dissolves in fat, not water. Milk, curd or yoghurt soothes a chilli burn better than a glass of water.'
			},
			changes: [
				'− chart',
				'+ heat and capsaicin both setting off the heat receptor',
				'+ menthol and the cold receptor'
			],
			metrics: { sense: 'touch (temperature)', detects: 'heat and cold' },
			scene: { entities: chilli() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Taste buds</b> sense five basic tastes: sweet, salty, sour, bitter and umami, all over the tongue. The tongue map is a myth.</li><li>About 400 kinds of <b>smell receptor</b> sit in a patch high in the nose.</li><li><b>Flavour</b> = taste + smell (mostly smell, reaching the nose from the back of the mouth) + texture and temperature. A blocked nose leaves only the five tastes.</li><li>The skin has receptors for light touch, pressure, pain, heat and cold; they are most crowded in fingertips and lips.</li><li>Chilli’s capsaicin sets off the heat receptor; mint’s menthol, the cold one.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: hormones, the slower chemical messages, and why your heart pounds before an exam.'
			},
			changes: ['− receptors', '+ the head section with both routes to the smell patch'],
			metrics: { sense: 'taste, smell, touch', detects: 'flavour, touch' },
			scene: { entities: head({ sniff: true, back: true }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which is NOT one of the five basic tastes?',
			choices: [
				{ text: 'Umami' },
				{ text: 'Bitter' },
				{ text: 'Spicy', correct: true },
				{ text: 'Sour' }
			],
			explain:
				'Spicy “heat” is not a taste: capsaicin sets off heat (pain) receptors, a touch sense.'
		},
		{
			kind: 'choice',
			question: 'A friend says the tip of the tongue senses only sweet. What is true?',
			choices: [
				{ text: 'Right: each area senses one taste' },
				{ text: 'Every area with taste buds senses all five tastes', correct: true },
				{ text: 'Only the back of the tongue can taste anything' }
			],
			explain: 'The “tongue map” is a myth; sensitivity differs only slightly from place to place.'
		},
		{
			kind: 'choice',
			question: 'With a blocked nose, you eat a mango. What can you still detect?',
			choices: [
				{ text: 'Its full mango flavour' },
				{ text: 'Nothing at all' },
				{ text: 'Its sweetness and sourness, but hardly its mango flavour', correct: true },
				{ text: 'Only its smell' }
			],
			explain:
				'The tongue still senses sweet and sour, but the mango flavour depends on smell reaching the nose.'
		},
		{
			kind: 'choice',
			question:
				'Why can you feel two pencil points 3 mm apart on a fingertip but not on your back?',
			choices: [
				{ text: 'Fingertips have more touch receptors packed close together', correct: true },
				{ text: 'The skin on the back is too thick for any feeling' },
				{ text: 'Signals from the back travel too slowly to reach the brain' }
			],
			explain:
				'Densely packed receptors in the fingertips let the brain tell two nearby points apart.'
		}
	]
};

export default lesson;
