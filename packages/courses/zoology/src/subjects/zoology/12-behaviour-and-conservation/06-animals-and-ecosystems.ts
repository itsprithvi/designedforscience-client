import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `animals-and-ecosystems`.
 * Facts: three Gyps vultures of South Asia (white-rumped G. bengalensis,
 * Indian G. indicus, slender-billed G. tenuirostris) fell by more than 95 %
 * from the early 1990s to the mid-2000s (Prakash et al. 2003, 2007); cause:
 * the painkiller diclofenac in treated livestock carcasses, which causes
 * kidney failure in vultures (Oaks et al. 2004, Nature; Green et al. 2004);
 * veterinary diclofenac banned in India in 2006; meloxicam tested safe for
 * Gyps vultures (Swan et al. 2006). Carcasses left uneaten linked with more
 * feral dogs and higher rabies risk (Markandya et al. 2008) and with higher
 * human mortality in later economic work (Frank & Sudarshan 2024); the
 * size of these effects is still debated. Conservation breeding centre at
 * Pinjore, Haryana (from 2001). About 10 % energy passed per trophic level
 * (Lindeman 1942; NCERT). Keystone species: Paine (1966), removal of the
 * starfish Pisaster at Mukkaw Bay, Washington; species in the plots fell
 * from 15 to 8. Ecosystem engineers: beavers, elephants. Yellowstone wolves
 * reintroduced 1995–96; the strength of the trophic cascade to willows and
 * aspen is debated (e.g. Hobbs, Middleton vs Ripple & Beschta).
 * Drawn here from generic shapes: carcass, arch, rock shore, dam, trees.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 2.5) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(R(cx + rx * Math.cos(a)), R(cy + ry * Math.sin(a)));
	}
	return out;
}

function carcass(p: string, x: number, y: number, k = 1): Entities {
	return {
		[`${p}b`]: polygon(oval(x, y, 70 * k, 22 * k), { tone: 'muted', fill: 0.35, width: 2 }),
		[`${p}h`]: polygon(oval(x + 78 * k, y + 6 * k, 18 * k, 12 * k), {
			tone: 'muted',
			fill: 0.35,
			width: 2
		}),
		[`${p}l`]: segment(x - 30 * k, y - 18 * k, x - 50 * k, y - 50 * k, {
			tone: 'muted',
			width: 5 * k
		})
	};
}

// Step 1
function opening(): Entities {
	return {
		ground: segment(30, 360, 770, 360, { tone: 'given', width: 3 }),
		...carcass('c', 330, 335),
		v1: animal(150, 150, 'bird', { s: 0.4, tone: 'muted', alpha: 0.3 }),
		v2: animal(300, 120, 'bird', { s: 0.4, tone: 'muted', alpha: 0.3 }),
		v3: animal(470, 160, 'bird', { s: 0.4, tone: 'muted', alpha: 0.3 }),
		dog: animal(620, 315, 'cat', { s: 0.45, facing: 'left', tone: 'accent' }),
		dl: T(620, 395, 'more stray dogs?', 15, { tone: 'accent' }),
		vl: T(310, 60, 'Vultures: down by over 95 % (1990s–2000s)', 18),
		q: T(470, 260, '?', 36, { tone: 'unknown' })
	};
}

// Step 2: energy pyramid
function pyramid(): Entities {
	const levels: [string, string, number, Tone][] = [
		['grass', '10,000 units', 560, 'result'],
		['chital (herbivore)', '1,000', 360, 'given'],
		['tiger (carnivore)', '100', 200, 'accent']
	];
	const out: Entities = { t: T(400, 50, 'Roughly 10 % of the energy passes up each level', 18) };
	levels.forEach(([n, v, w, tone], i) => {
		const y = 320 - i * 90;
		out[`l${i}`] = rect(400 - w / 2, y, w, 70, { tone, fill: 0.35, width: 2 });
		out[`n${i}`] = T(400, y + 26, n, 16);
		out[`v${i}`] = T(400, y + 50, v, 15, { bold: false });
	});
	out.k = T(140, 130, 'The rest is used', 15, { bold: false, tone: 'muted' });
	out.k2 = T(140, 154, 'or lost as heat', 15, { bold: false, tone: 'muted' });
	return out;
}

// Step 3: with and without vultures
function cleanup(): Entities {
	return {
		pa: rect(40, 90, 340, 280, { tone: 'result', fill: 0.05, width: 1.5 }),
		pb: rect(420, 90, 340, 280, { tone: 'error', fill: 0.05, width: 1.5 }),
		ta: T(210, 115, 'with vultures', 17, { tone: 'result' }),
		tb: T(590, 115, 'without vultures', 17, { tone: 'error' }),
		...carcass('a', 190, 300, 0.7),
		va1: animal(120, 230, 'bird', { s: 0.3, tone: 'muted' }),
		va2: animal(260, 230, 'bird', { s: 0.3, tone: 'muted', facing: 'left' }),
		ca: T(210, 345, 'stripped fast, bones left', 15, { bold: false }),
		...carcass('b', 570, 300, 0.7),
		d1: animal(690, 260, 'cat', { s: 0.3, facing: 'left', tone: 'accent' }),
		cb: T(590, 345, 'rots for days; dogs and rats feed', 15, { bold: false }),
		k: T(400, 410, 'Vultures are scavengers: the cleanup crew', 17, { tone: 'accent' })
	};
}

// Step 4: diclofenac chain
function chain(): Entities {
	const boxes: [string, string, Tone][] = [
		['cow given', 'diclofenac', 'given'],
		['cow dies;', 'drug stays in body', 'muted'],
		['vulture eats', 'the carcass', 'muted'],
		['vulture’s kidneys', 'fail', 'error']
	];
	const out: Entities = { t: T(400, 60, 'How a cattle painkiller killed vultures', 18) };
	boxes.forEach(([a, b, tone], i) => {
		const x = 40 + i * 190;
		out[`b${i}`] = rect(x, 150, 150, 90, { tone, fill: 0.15, width: 2 });
		out[`a${i}`] = T(x + 75, 182, a, 15);
		out[`c${i}`] = T(x + 75, 208, b, 15, { bold: false });
		if (i < 3) out[`r${i}`] = arrow(x + 155, 195, x + 185, 195, 'ink', 2.5);
	});
	out.k1 = T(400, 300, '2004: the cause identified in field studies', 16);
	out.k2 = T(400, 335, '2006: veterinary diclofenac banned in India', 16, { tone: 'result' });
	out.k3 = T(400, 370, 'meloxicam: a vulture-safe alternative', 16, {
		tone: 'result',
		bold: false
	});
	return out;
}

// Step 5: keystone arch
function arch(withKey: boolean): Entities {
	const out: Entities = {};
	const n = 9;
	for (let i = 0; i < n; i++) {
		if (i === 4 && !withKey) continue;
		const a0 = Math.PI - (Math.PI * i) / n;
		const a1 = Math.PI - (Math.PI * (i + 1)) / n;
		const pts = [
			R(250 + 170 * Math.cos(a0)),
			R(330 - 170 * Math.sin(a0)),
			R(250 + 170 * Math.cos(a1)),
			R(330 - 170 * Math.sin(a1)),
			R(250 + 120 * Math.cos(a1)),
			R(330 - 120 * Math.sin(a1)),
			R(250 + 120 * Math.cos(a0)),
			R(330 - 120 * Math.sin(a0))
		];
		out[`s${i}`] = polygon(pts, {
			tone: i === 4 ? 'accent' : 'muted',
			fill: i === 4 ? 0.6 : 0.25,
			width: 2
		});
	}
	out.base = segment(40, 330, 460, 330, { tone: 'ink', width: 3 });
	out.kl = T(250, 130, 'keystone', 16, { tone: 'accent' });
	out.t1 = T(620, 180, 'one small stone', 17);
	out.t2 = T(620, 210, 'holds the arch up', 17, { bold: false });
	out.t3 = T(620, 270, 'one species, far more', 17, { tone: 'accent' });
	out.t4 = T(620, 300, 'effect than its numbers', 17, { tone: 'accent', bold: false });
	return out;
}

// Step 6: Paine
function shore(p: string, x: number, star: boolean): Entities {
	const out: Entities = {
		[`${p}r`]: rect(x, 120, 320, 220, { tone: 'muted', fill: 0.12, width: 1.5 })
	};
	const tones: Tone[] = ['given', 'blue', 'teal', 'unknown', 'result', 'accent', 'error'];
	const pts = [
		[40, 40],
		[110, 30],
		[200, 50],
		[270, 35],
		[60, 110],
		[150, 100],
		[240, 120],
		[90, 170],
		[180, 180],
		[280, 175],
		[30, 190],
		[130, 60],
		[220, 160],
		[300, 90]
	];
	if (star) {
		pts.forEach(([dx, dy], i) => {
			out[`${p}d${i}`] = circle(x + dx!, 120 + dy!, 9, { tone: tones[i % 7]!, filled: true });
		});
		out[`${p}s`] = animal(x + 160, 245, 'starfish', { s: 0.3 });
	} else {
		for (let i = 0; i < 30; i++) {
			const dx = 25 + (i % 10) * 30;
			const dy = 30 + Math.floor(i / 10) * 70;
			out[`${p}m${i}`] = polygon(oval(x + dx, 120 + dy, 12, 22), {
				tone: 'ink',
				fill: 0.5,
				width: 1
			});
		}
		[
			[30, 205],
			[73, 205],
			[116, 205],
			[159, 205],
			[202, 205],
			[245, 205],
			[288, 205]
		].forEach(([dx, dy], i) => {
			out[`${p}d${i}`] = circle(x + dx!, 120 + dy!, 9, { tone: tones[i]!, filled: true });
		});
	}
	return out;
}
function paine(): Entities {
	return {
		...shore('a', 50, true),
		...shore('b', 430, false),
		ta: T(210, 95, 'starfish left in place', 17, { tone: 'result' }),
		tb: T(590, 95, 'starfish removed', 17, { tone: 'error' }),
		ca: T(210, 370, '15 species', 17),
		cb: T(590, 370, 'mussels take over: 8 species', 17),
		n: T(400, 410, 'Paine, Washington coast, 1960s (schematic)', 14, { bold: false, tone: 'muted' })
	};
}

// Step 7: engineers
function engineers(): Entities {
	return {
		pa: rect(40, 90, 340, 290, { tone: 'muted', fill: 0.04, width: 1.5 }),
		pb: rect(420, 90, 340, 290, { tone: 'muted', fill: 0.04, width: 1.5 }),
		ta: T(210, 115, 'beaver dam', 17),
		dam: polygon([170, 330, 190, 220, 230, 220, 250, 330], { tone: 'accent', fill: 0.4, width: 2 }),
		pond: polygon([60, 330, 60, 240, 185, 240, 172, 330], { tone: 'blue', fill: 0.3, width: 1.5 }),
		stream: polygon([250, 330, 360, 330, 360, 312, 250, 318], {
			tone: 'blue',
			fill: 0.3,
			width: 1.5
		}),
		pl: T(120, 290, 'new pond', 15, { tone: 'blue' }),
		ca: T(210, 360, 'wetland for fish, frogs, birds', 15, { bold: false }),
		tb: T(590, 115, 'Asian elephant', 17),
		eb: polygon(oval(560, 250, 80, 50), { tone: 'muted', fill: 0.35, width: 2 }),
		eh: polygon(oval(650, 225, 30, 28), { tone: 'muted', fill: 0.35, width: 2 }),
		et: polygon([672, 240, 690, 280, 685, 320], { open: true, tone: 'muted', width: 9 }),
		e1: segment(520, 290, 520, 330, { tone: 'muted', width: 14 }),
		e2: segment(600, 290, 600, 330, { tone: 'muted', width: 14 }),
		tr: segment(720, 330, 740, 230, { tone: 'accent', width: 6 }),
		cb: T(590, 360, 'opens forest, digs for water', 15, { bold: false })
	};
}

// Step 8: Yellowstone
function cascade(): Entities {
	return {
		w: animal(140, 220, 'cat', { s: 0.5, tone: 'muted' }),
		wl: T(140, 300, 'wolves return', 16),
		wl2: T(140, 324, '1995–96', 15, { bold: false }),
		a1: arrow(230, 220, 320, 220, 'ink', 3),
		e: animal(400, 220, 'cow', { s: 0.5, tone: 'accent' }),
		el: T(400, 300, 'elk: fewer, warier', 16),
		el2: T(400, 324, 'browse less by streams', 15, { bold: false }),
		a2: arrow(490, 220, 580, 220, 'ink', 3),
		t1: segment(660, 260, 660, 170, { tone: 'accent', width: 6 }),
		t1c: circle(660, 150, 36, { tone: 'result', filled: true }),
		tl: T(660, 300, 'willow, aspen', 16),
		tl2: T(660, 324, 'regrow in places', 15, { bold: false }),
		t: T(400, 70, 'A trophic cascade, top down', 18),
		n: T(400, 400, 'How big the effect is remains debated', 16, { tone: 'unknown' }),
		nl: T(400, 115, '(animals drawn with generic outlines)', 14, { bold: false, tone: 'muted' })
	};
}

// Step 9: vulture cascade
function vultureCascade(): Entities {
	const steps: [string, Tone, string][] = [
		['vultures', 'error', '↓'],
		['uneaten carcasses', 'muted', '↑'],
		['stray dogs and rats', 'accent', '↑'],
		['rabies and infection risk', 'error', '↑']
	];
	const out: Entities = { t: T(400, 55, 'The vulture cascade (effects still being measured)', 18) };
	steps.forEach(([n, tone, s], i) => {
		const y = 110 + i * 75;
		out[`b${i}`] = rect(200, y, 300, 52, { tone, fill: 0.12, width: 2 });
		out[`n${i}`] = T(350, y + 26, n, 16);
		out[`s${i}`] = T(540, y + 26, s, 26, { tone });
		if (i < 3) out[`a${i}`] = arrow(350, y + 54, 350, y + 72, 'ink', 2);
	});
	out.fix = T(660, 400, 'Breeding centres, e.g. Pinjore', 15, { tone: 'result' });
	return out;
}

function recapScene(): Entities {
	return {
		...arch(true),
		t1: T(620, 150, 'energy: ~10 % per level', 16),
		t2: T(620, 195, 'keystone species', 16, { tone: 'accent' }),
		t3: T(620, 240, 'ecosystem engineers', 16),
		t4: T(620, 285, 'trophic cascades', 16),
		t5: T(620, 330, 'vultures: nature’s cleaners', 16, { tone: 'error' })
	};
}

const lesson: LessonInput = {
	id: 'animals-and-ecosystems',
	title: 'Keystone species: what one animal holds up',
	summary:
		'India’s vultures almost vanished, and carcasses, stray dogs and disease risk rose. Some species hold up far more of an ecosystem than their numbers suggest.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['species-interactions'],
	metrics: [],
	goals: [
		{ text: 'Explain why India’s vultures crashed and what followed', step: 4 },
		{ text: 'Define keystone species and ecosystem engineers, with evidence', step: 7 },
		{ text: 'Describe a trophic cascade and why its size is debated', step: 8 }
	],
	steps: [
		{
			short: 'The vultures',
			chapter: 'problem',
			title: 'When the vultures vanished',
			body: [
				'In the 1980s, flocks of vultures were a common sight over Indian towns, circling above every dead cow. Then, from the early 1990s to the mid-2000s, the three common species fell by <b>more than 95 %</b>.',
				'Studies since have linked the crash to more rotting carcasses, more stray dogs and more disease. <b>How can losing one bird affect people?</b>'
			],
			changes: ['+ a carcass, faded vultures and a stray dog', '+ a “?”'],
			scene: { entities: opening() }
		},
		{
			short: 'Energy flow',
			chapter: 'explore',
			title: 'Who eats whom, in one line',
			body: [
				'Energy enters an ecosystem through plants, passes to herbivores, then to carnivores. Each step is a <b>trophic level</b>. Only about <b>10 %</b> of the energy at one level reaches the next; the rest is used for living or lost as heat. (Food chains and energy flow are taught in full in Botany.)',
				'So there are always far fewer tigers than chital, and far fewer chital than tonnes of grass. Scavengers and decomposers then return what is left of the dead to the soil.'
			],
			changes: ['− the scene', '+ an energy pyramid: grass, chital, tiger'],
			scene: { entities: pyramid() }
		},
		{
			short: 'The cleanup crew',
			chapter: 'explore',
			title: 'What vultures did',
			body: [
				'India has a vast number of cattle, and when they die many carcasses are left in the open. Vultures are <b>scavengers</b>: a flock could strip a carcass to the bones quickly, before it rotted.',
				'With the vultures gone, carcasses lay for days. Stray dogs and rats moved in to feed, and their numbers grew.'
			],
			changes: ['− the pyramid', '+ two panels: a carcass with and without vultures'],
			scene: { entities: cleanup() }
		},
		{
			short: 'The cause',
			chapter: 'prove',
			title: 'The detective story: a painkiller',
			body: [
				'At first disease was suspected. In 2004 researchers working in Pakistan and India showed the cause: <b>diclofenac</b>, a cheap painkiller given to sick cattle. Vultures eating a treated carcass got the drug and their kidneys failed. Tiny doses were enough.',
				'India banned diclofenac for veterinary use in 2006. Tests found another painkiller, <b>meloxicam</b>, safe for vultures. The fall slowed, but recovery is slow: vultures breed late and raise one chick at a time.'
			],
			changes: [
				'− the panels',
				'+ a chain: treated cow → carcass → vulture → kidney failure',
				'+ the ban and the safe alternative'
			],
			scene: { entities: chain() }
		},
		{
			short: 'Keystone species',
			chapter: 'derive',
			title: 'The stone that holds the arch',
			body: [
				'In a stone arch, the wedge at the top, the <b>keystone</b>, locks the others in place. Pull it out and the arch collapses, though it is only one stone.',
				'Ecologists borrowed the word. A <b>keystone species</b> has an effect on its ecosystem far larger than its numbers or mass would suggest. Remove it, and many other species change.'
			],
			changes: ['− the chain', '+ a stone arch with its keystone'],
			scene: { entities: arch(true) }
		},
		{
			short: 'Paine’s starfish',
			chapter: 'prove',
			title: 'How we know: pulling out a starfish',
			body: [
				'In the 1960s Robert Paine studied rocky shores in Washington, USA. For years he threw every <i>Pisaster</i> starfish off one stretch and left another alone.',
				'The starfish eats mussels. Without it, mussels spread over the rock and crowded out barnacles, limpets and algae: the number of species fell from 15 to 8. One predator was keeping room for many species. That is where the term keystone species comes from.'
			],
			changes: ['− the arch', '+ two shore plots: starfish present and removed'],
			scene: { entities: paine() }
		},
		{
			short: 'Engineers',
			chapter: 'explore',
			title: 'Animals that rebuild the landscape',
			body: [
				'Some animals change the physical habitat itself. Beavers dam streams, turning them into ponds and wetlands where fish, frogs and birds live.',
				'Asian and African elephants push over trees and keep forest openings and grasslands open, dig for water in dry riverbeds that other animals then drink from, and carry seeds far in their dung. Such animals are <b>ecosystem engineers</b>.'
			],
			changes: ['− the shores', '+ a beaver dam and pond', '+ an elephant opening the forest'],
			scene: { entities: engineers() }
		},
		{
			short: 'Cascades',
			chapter: 'insight',
			title: 'Yellowstone: a cascade from the top',
			body: [
				'Wolves were wiped out from Yellowstone National Park, USA, by the 1920s, and returned in 1995–96. Elk numbers fell and elk spent less time browsing along streams. In some places willows and aspen grew back.',
				'An effect passing down from a predator through its prey to plants is a <b>trophic cascade</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The popular story says wolves “changed the rivers”. Ecologists still debate how much of the plant recovery is due to wolves, and how much to bears, hunters, drought and other causes.'
			},
			changes: ['− the engineers', '+ wolves → elk → willows and aspen'],
			scene: { entities: cascade() }
		},
		{
			short: 'Back to vultures',
			chapter: 'insight',
			title: 'The vulture cascade, and the rescue',
			body: [
				'The vulture story is a cascade in the other direction: losing a scavenger left more food for dogs and rats. Dogs carry <b>rabies</b>, and India already had many of the world’s rabies deaths. Rotting carcasses can also spread bacteria into water. Studies estimate real costs in human health; exactly how large is still debated.',
				'Conservation breeding centres, the first at Pinjore in Haryana, now raise vultures for release into “vulture-safe zones” where harmful drugs are checked.'
			],
			changes: [
				'− Yellowstone',
				'+ a chain: fewer vultures → more carcasses → more dogs → more risk'
			],
			scene: { entities: vultureCascade() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>About <b>10 %</b> of energy passes from one <b>trophic level</b> to the next.</li><li>India’s <i>Gyps</i> vultures fell by over 95 % because of <b>diclofenac</b> in cattle carcasses; the veterinary drug was banned in 2006.</li><li>A <b>keystone species</b> has an effect far larger than its numbers (Paine’s starfish).</li><li><b>Ecosystem engineers</b> (beavers, elephants) reshape habitats.</li><li>A <b>trophic cascade</b> passes effects down a food chain; its size is often debated.</li></ul>',
				'A medicine given to a cow can travel up a food chain. That is why vets now choose vulture-safe drugs.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the cheetah vanished from India in 1952. What drives species to extinction?'
			},
			changes: ['− the cascade', '+ the arch with the key ideas'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What killed most of India’s vultures?',
			choices: [
				{ text: 'A virus spread by pigeons' },
				{ text: 'Hunting for feathers' },
				{ text: 'A cattle painkiller, diclofenac, eaten in carcasses', correct: true },
				{ text: 'Shortage of carcasses to eat' }
			],
			explain: 'Diclofenac in treated carcasses causes kidney failure in Gyps vultures.'
		},
		{
			kind: 'choice',
			question:
				'Removing a rare predator from a reef causes many other species to disappear. What best describes that predator?',
			choices: [
				{ text: 'A keystone species', correct: true },
				{ text: 'An ecosystem engineer' },
				{ text: 'A producer' },
				{ text: 'An alien species' }
			],
			explain:
				'Its effect on the community is far larger than its numbers, which is what keystone means.'
		},
		{
			kind: 'number',
			question:
				'A grassland traps 50,000 kJ of energy in plants. Using the 10 % rule, how much reaches the carnivores that eat the herbivores?',
			answer: 500,
			tolerance: 0,
			unit: 'kJ',
			explain: '50,000 × 10 % = 5,000 kJ for herbivores, then × 10 % = 500 kJ for carnivores.'
		},
		{
			kind: 'choice',
			question: 'Which is an ecosystem engineer?',
			choices: [
				{ text: 'A tiger hunting chital' },
				{ text: 'An elephant digging waterholes in a dry riverbed', correct: true },
				{ text: 'A koel laying eggs in a crow’s nest' },
				{ text: 'A vulture eating a carcass' }
			],
			explain: 'Engineers change the physical habitat, here by creating water sources others use.'
		}
	]
};

export default lesson;
