import type { Entity, Tone } from '@dfs/engine';
import { digestiveSystem, microbe } from '@dfs/kit-bio-2d';
import { chart, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01,
 * large-intestine-and-gut-microbes.
 * Pictures: the kit's digestive system; a stretch of colon with water
 * arrows into the blood whose number follows a transit-speed switch (built
 * from rects, segments and circles); bars for bacterial and human cell
 * counts; bacteria (kit microbes) fermenting fibre (wavy polylines).
 *
 * Numbers: about 1.5 L of fluid enters the colon a day, about 0.1 L leaves
 * in faeces (Guyton: 80–200 mL). Faeces about three-quarters water.
 * Sender, Fuchs & Milo 2016: about 38 trillion bacteria, about 30 trillion
 * human cells, bacteria about 0.2 kg. Faecal transplant for recurrent
 * C. difficile: van Nood et al. 2013 (NEJM).
 */

type Entities = Record<string, Entity>;

// ── Step 1: fibre ───────────────────────────────────────────────────────────
function fibreQuestion(): Entities {
	return {
		gut: digestiveSystem(580, 225, { food: 0.62, highlight: 'largeIntestine' }),
		f0: circle(90, 110, 32, { tone: 'given', filled: true }),
		f0L: text(140, 110, 'dal, beans', { size: 15, anchor: 'start' }),
		f1: circle(90, 190, 32, { tone: 'accent', filled: true }),
		f1L: text(140, 190, 'whole-wheat roti, brown rice', { size: 15, anchor: 'start' }),
		f2: circle(90, 270, 32, { tone: 'result', filled: true }),
		f2L: text(140, 270, 'vegetables, fruit', { size: 15, anchor: 'start' }),
		fibre: text(210, 340, 'fibre: plant material you cannot digest', { size: 16 }),
		q: text(210, 390, 'So why is it good for you?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: the large intestine ─────────────────────────────────────────────
function largeIntestine(food: number, extra: Partial<Record<string, unknown>> = {}): Entities {
	return {
		gut: digestiveSystem(400, 225, {
			highlight: ['largeIntestine', 'rectum', 'appendix'],
			labels: ['largeIntestine', 'appendix', 'rectum', 'anus'],
			food,
			...extra
		})
	};
}

// ── Step 3: transit speed ───────────────────────────────────────────────────
type Speed = 'fast' | 'typical' | 'slow';
const SPEED: Record<Speed, { arrows: number; out: string; word: string; tone: Tone }> = {
	fast: { arrows: 2, out: 'much more than 0.1 L', word: 'watery: diarrhoea', tone: 'blue' },
	typical: { arrows: 6, out: 'about 0.1 L', word: 'soft, formed', tone: 'given' },
	slow: { arrows: 10, out: 'less than usual', word: 'hard, dry: constipation', tone: 'accent' }
};

function transit(speed: Speed) {
	const sp = SPEED[speed];
	const out: Entities = {
		wallT: segment(70, 160, 600, 160, { width: 4, tone: 'teal' }),
		wallB: segment(70, 250, 600, 250, { width: 4, tone: 'teal' }),
		flow: segment(90, 205, 570, 205, {
			arrow: 'end',
			width: 3,
			tone: 'muted',
			label: speed === 'fast' ? 'moving fast' : speed === 'slow' ? 'moving slowly' : 'typical pace'
		}),
		blood: rect(70, 330, 530, 40, { tone: 'error', fill: 0.25 }),
		bloodL: text(335, 395, 'water absorbed into the blood', { size: 15, bold: false }),
		inL: text(70, 130, 'in: about 1.5 L a day', { size: 15, anchor: 'start' }),
		res: text(680, 300, sp.word, { size: 15, tone: sp.tone })
	};
	for (let i = 0; i < 10; i++)
		out[`a${i}`] = segment(100 + 52 * i, 258, 100 + 52 * i, 322, {
			arrow: 'end',
			width: 2.5,
			tone: 'blue',
			alpha: i < sp.arrows ? 1 : 0
		});
	if (speed === 'fast')
		out.poo = polygon([640, 230, 680, 220, 730, 228, 750, 250, 720, 268, 670, 270, 636, 255], {
			tone: 'blue',
			fill: 0.35
		});
	else if (speed === 'typical')
		out.poo = polygon([650, 230, 690, 218, 730, 230, 735, 255, 700, 270, 660, 266, 645, 250], {
			tone: 'given',
			fill: 0.55
		});
	else
		[
			[665, 240],
			[695, 232],
			[722, 245]
		].forEach(([x, y], i) => {
			out[`pel${i}`] = circle(x!, y!, 13, { tone: 'accent', filled: true });
		});
	return { scene: { entities: out }, metrics: { in: '1.5 L', out: sp.out, microbes: '?' } };
}

// ── Step 4: how many bacteria ───────────────────────────────────────────────
function counts(): Entities {
	return {
		bars: chart(90, 90, 300, 260, ['bacteria', 'human cells'], [[38, 30]], {
			max: 40,
			values: true,
			catTones: ['result', 'error'],
			yLabel: 'trillions, in a typical adult',
			ticks: 10
		}),
		old: text(590, 120, 'Old claim: 10 bacteria per human cell', { size: 15 }),
		cross: segment(450, 120, 730, 120, { width: 3, tone: 'error' }),
		now: text(590, 180, 'Now: roughly 1 to 1', { size: 18, tone: 'result' }),
		mass: text(590, 240, 'together the bacteria weigh', { size: 15, bold: false }),
		mass2: text(590, 264, 'only about 0.2 kg', { size: 15, bold: false }),
		where: text(590, 320, 'most of them live in the colon', { size: 15 })
	};
}

// ── Step 5: fermentation ────────────────────────────────────────────────────
function ferment(): Entities {
	const out: Entities = {};
	[150, 230, 310].forEach((y, i) => {
		const pts: number[] = [];
		for (let x = 50; x <= 200; x += 15) pts.push(x, y + (((x - 50) / 15) % 2 ? -8 : 8));
		out[`fib${i}`] = polygon(pts, { open: true, width: 4, tone: 'result' });
		out[`bac${i}`] = microbe(330, y, 'bacillus', { s: 0.3, hide: ['flagellum', 'pili'] });
		out[`in${i}`] = segment(210, y, 255, y, { arrow: 'end', width: 2.5, tone: 'muted' });
	});
	out.fibL = text(125, 100, 'fibre', { size: 16, tone: 'result' });
	out.bacL = text(330, 100, 'gut bacteria', { size: 16 });
	out.outA = segment(405, 230, 460, 230, { arrow: 'end', width: 2.5, tone: 'muted' });
	out.prod = panel(
		470,
		90,
		300,
		[
			'short-chain fatty acids',
			'→ fuel for colon cells',
			'gases: CO₂, H₂ and others',
			'vitamin K, some B vitamins'
		],
		{
			title: 'What they make',
			size: 15,
			lineH: 34,
			highlight: 0
		}
	);
	out.name = text(400, 390, 'breaking food down without oxygen: fermentation', { size: 16 });
	return out;
}

// ── Step 6: why fibre helps ─────────────────────────────────────────────────
function fibreHelps(): Entities {
	const out: Entities = {
		p1: panel(
			60,
			230,
			320,
			['holds water like a sponge', 'soft, bulky faeces', 'move along easily'],
			{
				title: '1. Bulk',
				size: 15,
				lineH: 30
			}
		),
		p2: panel(
			420,
			230,
			320,
			['food for your bacteria', 'they make fuel for colon cells', 'a richer mix of microbes'],
			{
				title: '2. Feeding',
				size: 15,
				lineH: 30
			}
		),
		strand: polygon(
			[90, 140, 120, 120, 150, 150, 180, 120, 210, 150, 240, 120, 270, 150, 300, 120, 330, 140],
			{
				open: true,
				width: 5,
				tone: 'result'
			}
		),
		bug: microbe(580, 135, 'coccus', { s: 0.45 })
	};
	[
		[110, 95],
		[165, 170],
		[225, 95],
		[285, 170],
		[315, 95]
	].forEach(([x, y], i) => {
		out[`w${i}`] = circle(x!, y!, 10, { tone: 'blue', filled: true });
	});
	return out;
}

// ── Step 7: antibiotics ─────────────────────────────────────────────────────
function antibiotics(): Entities {
	const out: Entities = {
		bT: text(200, 60, 'before', { size: 16 }),
		aT: text(600, 60, 'after a course of antibiotics', { size: 16 }),
		div: segment(400, 50, 400, 300, { width: 1.5, tone: 'muted', dashed: true })
	};
	const tones: Tone[] = ['result', 'given', 'teal', 'unknown', 'blue'];
	for (let i = 0; i < 30; i++) {
		const x = 80 + 40 * (i % 7) + (Math.floor(i / 7) % 2 ? 20 : 0);
		const y = 100 + 40 * Math.floor(i / 7);
		out[`b${i}`] = counter(x, y, { r: 11, tone: tones[i % 5] });
	}
	for (let i = 0; i < 30; i++) {
		const keep = i % 6 === 0;
		const bad = i === 9 || i === 10 || i === 16 || i === 17;
		const x = 480 + 40 * (i % 7) + (Math.floor(i / 7) % 2 ? 20 : 0);
		const y = 100 + 40 * Math.floor(i / 7);
		if (keep || bad) out[`c${i}`] = counter(x, y, { r: 11, tone: bad ? 'error' : tones[i % 5] });
	}
	out.key = text(600, 330, 'few left; red: $\\textit{C. difficile}$ taking over', {
		size: 15,
		bold: false
	});
	out.fix = panel(
		80,
		350,
		640,
		['Faecal transplant from a healthy donor cured most repeat $\\textit{C. difficile}$ cases'],
		{
			size: 15,
			lineH: 34
		}
	);
	return out;
}

// ── Step 8: the appendix ────────────────────────────────────────────────────
function appendix(): Entities {
	return {
		gut: digestiveSystem(360, 225, {
			highlight: 'appendix',
			highlightTone: 'error',
			labels: ['appendix', 'largeIntestine'],
			food: 0.8
		}),
		facts: panel(
			530,
			80,
			240,
			[
				'finger-shaped pouch',
				'off the caecum, lower right',
				'no role in digesting food',
				'holds immune tissue'
			],
			{
				title: 'The appendix',
				size: 15,
				lineH: 30
			}
		)
	};
}

const NONE = { in: '?', out: '?', microbes: '?' };
const WATER = { in: '1.5 L', out: 'about 0.1 L' };

const lesson: LessonInput = {
	id: 'large-intestine-and-gut-microbes',
	title: 'Fibre and your gut bacteria',
	summary:
		'You cannot digest fibre, so why is it good for you? The large intestine takes back water, and trillions of bacteria living there feed on what you could not digest.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['small-intestine'],
	metrics: [
		{ key: 'in', label: 'Fluid in a day' },
		{ key: 'out', label: 'Water in faeces' },
		{ key: 'microbes', label: 'Gut bacteria' }
	],
	goals: [
		{ text: 'Describe how the large intestine absorbs water and forms faeces', step: 2 },
		{ text: 'Explain diarrhoea and constipation from water absorption', step: 3 },
		{ text: 'Describe what gut bacteria do with fibre', step: 5 },
		{ text: 'Explain why fibre is good for you', step: 6 }
	],
	steps: [
		{
			short: 'Fibre',
			chapter: 'problem',
			title: 'If you can’t digest it, why eat it?',
			body: [
				'Dal, whole grains, vegetables and fruit are full of <b>fibre</b>: the tough material of plant cell walls, including cellulose. Your own enzymes cannot digest it, so it passes through the small intestine largely untouched.',
				'Doctors still tell everyone to eat more of it. <b>What can something you cannot digest do for you?</b>'
			],
			changes: [
				'+ foods rich in fibre',
				'+ the digestive system, large intestine highlighted',
				'+ “?”'
			],
			metrics: NONE,
			scene: { entities: fibreQuestion() }
		},
		{
			short: 'Large intestine',
			chapter: 'explore',
			title: 'The last 1.5 metres',
			body: [
				'What is left after the small intestine enters the <b>large intestine</b>: wider than the small intestine and about 1.5 m long. It starts with a pouch, the <b>caecum</b>, runs up, across and down as the <b>colon</b>, and ends in the <b>rectum</b> and <b>anus</b>.',
				'About 1.5 litres of watery leftovers enter it each day. It takes back most of the water and salts, so only about 0.1 litre of water leaves in the <b>faeces</b> (US: feces).'
			],
			changes: [
				'− foods',
				'~ the digestive system is centred, large intestine labelled',
				'~ food in the colon'
			],
			metrics: { ...WATER, microbes: '?' },
			scene: { entities: largeIntestine(0.8) }
		},
		{
			short: 'Fast and slow',
			chapter: 'derive',
			title: 'Diarrhoea and constipation',
			body: [
				'Water is absorbed while the leftovers move through the colon, so speed matters. Switch between fast, typical and slow.',
				'Too fast, and little water is taken back: watery faeces, <b>diarrhoea</b>. Gut infections often cause it, and some, such as cholera, also make the gut pour extra water out. Too slow, and too much is taken back: hard, dry faeces, <b>constipation</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Diarrhoea can drain the body of water and salts quickly, most dangerously in small children. Oral rehydration solution (ORS), water with the right salts and sugar, has saved millions of lives since the 1970s.'
			},
			changes: [
				'− digestive system',
				'+ a stretch of colon over a blood vessel',
				'+ switch: transit speed'
			],
			metrics: transit('typical').metrics,
			interact: {
				kind: 'toggle',
				key: 'speed',
				label: 'Moving',
				value: 'typical',
				options: [
					{ value: 'fast', label: 'Fast' },
					{ value: 'typical', label: 'Typical' },
					{ value: 'slow', label: 'Slow' }
				]
			},
			scene: transit('typical').scene,
			live: (v) => {
				const k = String(v.speed);
				return transit(k === 'fast' || k === 'slow' ? k : 'typical');
			}
		},
		{
			short: 'Trillions',
			chapter: 'explore',
			title: 'You are never alone',
			body: [
				'Your colon is home to the <b>gut microbiota</b>: hundreds of kinds of bacteria, plus some other microbes. A 2016 estimate gave about <b>38 trillion bacteria</b> in a typical adult, against about 30 trillion of your own cells.',
				'Bacterial cells are tiny, so together they weigh only about 0.2 kg. Most of them are not germs: they live with you, and many help you.'
			],
			callout: {
				kind: 'warn',
				text: 'You may have read that bacteria outnumber your cells ten to one. That old guess has been replaced: the numbers are roughly equal.'
			},
			changes: ['− colon', '+ bars: bacteria against human cells', '+ the old claim, crossed out'],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: counts() }
		},
		{
			short: 'Fermentation',
			chapter: 'explore',
			title: 'Your bacteria eat your fibre',
			body: [
				'Gut bacteria have enzymes you lack. They break down much of the fibre that reaches them, without oxygen: <b>fermentation</b>.',
				'In doing so they make <b>short-chain fatty acids</b>, which the cells lining your colon use as their main fuel, and some vitamins, notably vitamin K. They also make gases, which is why a meal of beans can bring wind.'
			],
			changes: ['− bars', '+ fibre strands and bacteria', '+ what the bacteria make'],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: ferment() }
		},
		{
			short: 'Why fibre helps',
			chapter: 'insight',
			title: 'The answer: two jobs for fibre',
			body: [
				'Fibre does two things. Because it holds water, it keeps faeces <b>soft and bulky</b>, so they move along easily; diets low in fibre are linked to constipation.',
				'And it <b>feeds your bacteria</b>, which turn it into fuel for your colon and keep a varied community going. Diets rich in fibre are linked to lower risks of heart disease, type 2 diabetes and bowel cancer.'
			],
			changes: ['− fermentation', '+ fibre holding water', '+ two cards: bulk and feeding'],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: fibreHelps() }
		},
		{
			short: 'Antibiotics',
			chapter: 'prove',
			title: 'How do we know they matter?',
			body: [
				'One clue comes from antibiotics. They kill helpful gut bacteria along with harmful ones, so a course of them can cause diarrhoea. Sometimes a harmful bacterium, <i>Clostridioides difficile</i>, takes over the emptied gut and causes severe, repeated diarrhoea.',
				'In a 2013 trial, putting gut bacteria from a healthy donor’s faeces into patients with repeated <i>C. difficile</i> infection cured most of them, far more than antibiotics alone did.'
			],
			callout: {
				kind: 'insight',
				text: 'A healthy community of gut bacteria leaves little room and food for harmful newcomers.'
			},
			changes: [
				'− fibre cards',
				'+ gut bacteria before and after antibiotics',
				'+ the transplant result'
			],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: antibiotics() }
		},
		{
			short: 'The appendix',
			chapter: 'explore',
			title: 'The appendix',
			body: [
				'Hanging from the caecum is the <b>appendix</b>, a finger-shaped pouch about 8–10 cm long. It plays no part in digesting food in humans; NCERT calls it a vestigial organ, a much reduced version of a larger structure in our ancestors.',
				'It does contain immune tissue, and one idea with some evidence is that it shelters gut bacteria that can restock the colon after an infection.'
			],
			callout: {
				kind: 'warn',
				text: 'If the appendix becomes blocked and inflamed (appendicitis), it can burst. Pain that starts near the navel and moves to the lower right of the abdomen needs a doctor urgently.'
			},
			changes: [
				'− bacteria',
				'+ the digestive system, appendix highlighted',
				'+ card: the appendix'
			],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: appendix() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>large intestine</b> (caecum, colon, rectum) takes back most of the water, about 1.5 L in and 0.1 L out a day, and forms <b>faeces</b>.</li><li>Too fast: <b>diarrhoea</b>; too slow: <b>constipation</b>.</li><li>About 38 trillion gut bacteria, roughly as many as your own cells; they <b>ferment</b> fibre into fuel for colon cells and make vitamin K.</li><li><b>Fibre</b> adds bulk and feeds your bacteria.</li><li>The <b>appendix</b> does not digest food; appendicitis is an emergency.</li></ul>',
				'Eating more dal, whole grains, vegetables and fruit is feeding two organisms at once: you and your bacteria.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a cow lives on grass, which you could not digest at all.'
			},
			changes: ['− card', '~ the whole large intestine labelled'],
			metrics: { ...WATER, microbes: '≈ 38 trillion' },
			scene: { entities: largeIntestine(0.97) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does diarrhoea quickly make a person dehydrated?',
			choices: [
				{ text: 'The stomach stops absorbing water' },
				{ text: 'Contents rush through the colon before their water is absorbed', correct: true },
				{ text: 'Bacteria in the gut drink the water' },
				{ text: 'The kidneys stop working' }
			],
			explain:
				'The colon normally takes back most of about 1.5 L of water a day; when contents move too fast, that water is lost in the faeces.'
		},
		{
			kind: 'choice',
			question: 'Compared with the number of human cells in your body, gut bacteria are…',
			choices: [
				{ text: 'roughly the same number', correct: true },
				{ text: 'about 10 times as many' },
				{ text: 'about a thousand times fewer' }
			],
			explain:
				'Current estimates are about 38 trillion bacteria and about 30 trillion human cells; the old ten-to-one figure was a rough guess.'
		},
		{
			kind: 'choice',
			question: 'A meal of rajma (kidney beans) often causes wind. Why?',
			choices: [
				{ text: 'Swallowing air while eating' },
				{ text: 'The stomach acid reacts with the beans' },
				{ text: 'Gut bacteria ferment fibre in the beans, making gas', correct: true },
				{ text: 'The small intestine digests the beans too fast' }
			],
			explain:
				'Fibre you cannot digest reaches the colon, where bacteria ferment it and release gases.'
		},
		{
			kind: 'choice',
			question: 'What makes up most of the mass of faeces?',
			choices: [
				{ text: 'Undigested food' },
				{ text: 'Bile' },
				{ text: 'Water', correct: true },
				{ text: 'Dead red blood cells' }
			],
			explain:
				'Faeces are about three-quarters water; the solid part is mostly bacteria, fibre and other undigested matter.'
		}
	]
};

export default lesson;
