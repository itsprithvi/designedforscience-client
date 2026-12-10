import type { Entity, Tone } from '@dfs/engine';
import { stoma } from '@dfs/kit-bio-2d';
import { axes, circle, panel, plot, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 10, ethylene-and-aba.
 * Facts (NCERT Class 11 "Plant Growth and Development"; Campbell ch. 39;
 * Raven): ethylene (C2H4, H2C=CH2) is a simple gaseous hormone; it
 * promotes fruit ripening, senescence and abscission of leaves, flowers
 * and fruits; ripening fruits show a rise in respiration, the respiratory
 * climacteric (NCERT: "ethylene promotes ... the rate of respiration
 * during ripening of the fruits"). Climacteric fruits: banana, mango,
 * tomato, apple, papaya, avocado; non-climacteric: grape, citrus,
 * strawberry, pineapple, cherry. In climacteric fruit ethylene triggers
 * more ethylene synthesis (autocatalytic, positive feedback). Ethephon
 * releases ethylene inside plant tissue (NCERT: hastens fruit ripening in
 * tomatoes and apples, accelerates abscission in flowers and fruits).
 * History: Dimitry Neljubow (1901) found that ethylene in illuminating gas
 * made dark-grown pea seedlings grow short, thick and sideways (the
 * "triple response"); leaks from gas street lamps made nearby trees drop
 * leaves (Campbell). India: ripening with calcium carbide is prohibited
 * (FSS Prohibition and Restriction on Sales Regulations, 2011); industrial
 * carbide releases acetylene and carries traces of arsenic and phosphorus
 * hydride; ethylene gas in ripening chambers is the permitted method.
 * ABA: found in the mid-1960s by separate groups as inhibitor-B, abscisin
 * II and dormin, which proved to be one compound; despite its name, its
 * main roles are as a stress hormone: stomatal closure in water stress,
 * seed dormancy, opposing GA (NCERT: "ABA acts as an antagonist to GAs").
 * In guard cells ABA makes K+ ions leave, water follows by osmosis and
 * the stoma closes (Campbell). ABA-deficient maize mutants show vivipary
 * (grains sprout on the cob). Mangroves such as Rhizophora are viviparous:
 * the seed germinates while the fruit is still on the tree.
 *
 * Built from generic shapes: mangoes and box, ethylene molecule, triple
 * response seedlings, leaf with abscission zone, ripening room, seesaw,
 * mangrove propagules. The stoma is the bio-kit entity.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

function ellR(cx: number, cy: number, rx: number, ry: number, rot = 0, n = 20): number[] {
	const out: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const ex = Math.cos(a) * rx;
		const ey = Math.sin(a) * ry;
		out.push(Math.round(cx + ex * c - ey * s), Math.round(cy + ex * s + ey * c));
	}
	return out;
}

// ── Steps 1, 2, 9: a box of mangoes ─────────────────────────────────────────
const MANGOES: [number, number][] = [
	[120, 300],
	[220, 310],
	[320, 300],
	[170, 230],
	[270, 235]
];

function mangoBox(ripe: number[], gas: number): Entities {
	const out: Entities = {
		box: polygon([50, 160, 50, 360, 390, 360, 390, 160], {
			tone: 'accent',
			fill: 0.06,
			width: 3,
			open: true
		}),
		lid: segment(40, 155, 400, 155, { tone: 'accent', width: 4 })
	};
	MANGOES.forEach(([x, y], i) => {
		const r = ripe.includes(i);
		out[`m${i}`] = polygon(ellR(x, y, 46, 32, -15), {
			tone: r ? 'given' : 'result',
			fill: r ? 0.7 : 0.4,
			width: 2
		});
	});
	// Ethylene molecules spreading from the first ripe mango (index 3).
	const dots: [number, number][] = [
		[185, 195],
		[150, 190],
		[215, 270],
		[120, 255],
		[300, 270],
		[340, 225],
		[250, 195],
		[95, 330],
		[365, 320],
		[220, 355]
	];
	dots.forEach(([x, y], i) => {
		const t = Math.min(1, gas);
		const sx = 170 + (x - 170) * t;
		const sy = 230 + (y - 230) * t;
		out[`g${i}`] = circle(Math.round(sx), Math.round(sy), 4, {
			tone: 'muted',
			filled: true,
			alpha: gas > 0 ? 1 : 0
		});
	});
	return out;
}

function opening(): Entities {
	return {
		...mangoBox([3], 0),
		rT: text(170, 125, 'one ripe mango', { size: 15, tone: 'given' }),
		rL: segment(170, 135, 170, 198, { tone: 'muted', width: 1.2 }),
		q: text(220, 410, 'Two days later, all ripe. ?', { size: 16, tone: 'unknown' }),
		info: panel(
			450,
			110,
			320,
			[
				'One ripe mango, four green ones',
				'Lid closed, nothing touching',
				'Two days later: all are ripe',
				'What passed between them?'
			],
			{
				title: 'A box of mangoes',
				size: 15,
				lineH: 32,
				highlight: 3
			}
		)
	};
}

function gasStep(): Entities {
	return {
		...mangoBox([3], 1),
		gT: text(220, 125, 'ethylene gas spreads', { size: 15, tone: 'muted' }),
		// Ethylene molecule: H2C=CH2
		c1: circle(560, 200, 22, { tone: 'ink', filled: true }),
		c2: circle(650, 200, 22, { tone: 'ink', filled: true }),
		c1T: text(560, 200, 'C', { size: 18 }),
		c2T: text(650, 200, 'C', { size: 18 }),
		b1: segment(582, 194, 628, 194, { tone: 'ink', width: 3 }),
		b2: segment(582, 206, 628, 206, { tone: 'ink', width: 3 }),
		...[
			[510, 150, 543, 184],
			[510, 250, 543, 216],
			[700, 150, 667, 184],
			[700, 250, 667, 216]
		].reduce<Entities>((o, [hx, hy, ex, ey], i) => {
			o[`hb${i}`] = segment(hx!, hy!, ex!, ey!, { tone: 'ink', width: 3 });
			o[`h${i}`] = circle(hx!, hy!, 15, { tone: 'muted', filled: true });
			o[`hT${i}`] = text(hx!, hy!, 'H', { size: 15 });
			return o;
		}, {}),
		mT: text(605, 300, 'ethylene, $\\ce{C2H4}$', { size: 18 }),
		mT2: text(605, 330, 'a gas: a hormone that travels by air', { size: 15, bold: false })
	};
}

// ── Step 3: the climacteric ─────────────────────────────────────────────────
const F = { x: 90, y: 70, w: 400, h: 290, xmin: 0, xmax: 12, ymin: 0, ymax: 10 };

function climacteric(): Entities {
	const clim: number[] = [];
	const non: number[] = [];
	for (let i = 0; i <= 48; i++) {
		const d = (12 * i) / 48;
		clim.push(d, 3 + 5.5 * Math.exp(-((d - 6) ** 2) / 3.2) - 0.1 * d);
		non.push(d, 4 - 0.18 * d);
	}
	return {
		ax: axes(F, { xstep: 2, ystep: 2, xlabel: 'days after picking', ylabel: 'respiration rate' }),
		cl: plot(F, clim, { tone: 'given', width: 3.5 }),
		nc: plot(F, non, { tone: 'blue', width: 3, dashed: true }),
		clT: text(330, 95, 'climacteric peak', { size: 15, tone: 'given' }),
		ncT: text(400, 250, 'grape, orange', { size: 15, tone: 'blue' }),
		info: panel(
			530,
			90,
			245,
			[
				'Climacteric (ripen after picking):',
				'banana, mango, tomato,',
				'apple, papaya, avocado',
				'Non-climacteric:',
				'grape, citrus, strawberry'
			],
			{
				title: 'Two kinds of fruit',
				size: 15,
				lineH: 30
			}
		),
		note: text(290, 420, 'shape only, no real units', { size: 14, bold: false, tone: 'muted' })
	};
}

// ── Step 4: the triple response ─────────────────────────────────────────────
function triple(): Entities {
	return {
		soil1: rect(80, 340, 220, 30, { tone: 'accent', fill: 0.25, width: 0 }),
		soil2: rect(400, 340, 220, 30, { tone: 'accent', fill: 0.25, width: 0 }),
		s1: polygon([190, 340, 190, 200, 188, 130, 180, 105, 168, 100], {
			tone: 'result',
			width: 4,
			open: true
		}),
		s2: polygon([510, 340, 512, 300, 530, 280, 575, 272, 600, 266], {
			tone: 'result',
			width: 10,
			open: true
		}),
		t1: text(190, 395, 'clean air', { size: 15 }),
		t2: text(510, 395, 'air with a trace of street gas', { size: 15 }),
		t1b: text(190, 418, 'tall and thin', { size: 15, bold: false }),
		t2b: text(510, 418, 'short, thick, grows sideways', { size: 15, bold: false }),
		cap: text(400, 50, 'Pea seedlings grown in the dark (Neljubow, 1901)', { size: 15 }),
		lamp: segment(700, 340, 700, 150, { tone: 'muted', width: 5 }),
		lampH: polygon([680, 150, 720, 150, 712, 120, 688, 120], {
			tone: 'given',
			fill: 0.5,
			width: 2
		}),
		lampT: text(700, 370, 'gas lamp', { size: 15, bold: false })
	};
}

// ── Step 5: a leaf falls ────────────────────────────────────────────────────
function abscission(): Entities {
	return {
		twig: polygon([60, 120, 300, 160, 520, 150], { tone: 'accent', width: 8, open: true }),
		pet: segment(300, 160, 330, 230, { tone: 'result', width: 4 }),
		zone: polygon(ellR(304, 170, 10, 6, 65), { tone: 'error', fill: 0.6, width: 1.5 }),
		leaf1: polygon(ellR(355, 285, 32, 60, -25), { tone: 'result', fill: 0.4, width: 2 }),
		fall: polygon(ellR(590, 330, 32, 60, 40), { tone: 'given', fill: 0.4, width: 2 }),
		fallA: segment(520, 190, 575, 255, { tone: 'muted', width: 2, dashed: true, arrow: 'end' }),
		zT: text(220, 230, 'abscission zone', { size: 15, tone: 'error', anchor: 'end' }),
		zL: segment(225, 225, 298, 176, { tone: 'muted', width: 1.2 }),
		fT: text(590, 420, 'old leaf: falls', { size: 15, tone: 'given' }),
		info: panel(
			40,
			270,
			270,
			[
				'Ethylene: speeds leaf,',
				'flower and fruit fall',
				'Auxin from a healthy leaf:',
				'holds it on'
			],
			{
				title: 'Letting go',
				size: 15,
				lineH: 26
			}
		)
	};
}

// ── Step 6: ripening rooms ──────────────────────────────────────────────────
function rooms(): Entities {
	const bananas = (id: string, x: number, y: number, tone: Tone): Entities => {
		const o: Entities = {};
		for (let i = 0; i < 4; i++)
			o[`${id}${i}`] = polygon(ellR(x + i * 26, y, 10, 38, 18), { tone, fill: 0.55, width: 1.5 });
		return o;
	};
	return {
		room: rect(50, 90, 320, 260, { tone: 'result', fill: 0.05, width: 2.5 }),
		roomT: text(210, 70, 'ripening chamber', { size: 15, tone: 'result' }),
		...bananas('a', 110, 200, 'given'),
		...bananas('b', 230, 200, 'given'),
		eT: text(210, 300, 'controlled ethylene gas', { size: 15 }),
		ok: text(210, 385, 'permitted in India', { size: 16, tone: 'result' }),
		div: segment(400, 70, 400, 400, { tone: 'muted', width: 1.2, dashed: true }),
		cT: text(590, 70, 'calcium carbide packets', { size: 15, tone: 'error' }),
		pk1: rect(500, 180, 60, 40, { tone: 'muted', fill: 0.3, width: 2 }),
		pk2: rect(620, 180, 60, 40, { tone: 'muted', fill: 0.3, width: 2 }),
		x1: segment(470, 140, 710, 260, { tone: 'error', width: 4 }),
		x2: segment(710, 140, 470, 260, { tone: 'error', width: 4 }),
		cA: text(590, 300, 'give off acetylene; may carry', { size: 15, bold: false }),
		cB: text(590, 322, 'arsenic and phosphorus traces', { size: 15, bold: false }),
		no: text(590, 385, 'banned in India', { size: 16, tone: 'error' })
	};
}

// ── Step 7: ABA closes stomata ──────────────────────────────────────────────
function abaStoma(open: number): Entities {
	return {
		st: stoma(290, 230, { open, water: true, labels: ['guardCell', 'pore'] }),
		soil: rect(500, 330, 270, 60, { tone: 'accent', fill: open > 0.5 ? 0.2 : 0.4, width: 0 }),
		dry: text(635, 410, open > 0.5 ? 'moist soil' : 'drying soil', { size: 15, bold: false }),
		arr: segment(635, 320, 635, 150, {
			tone: 'accent',
			width: 3,
			dashed: true,
			arrow: 'end',
			alpha: open > 0.5 ? 0 : 1
		}),
		arrT: text(650, 240, 'ABA', {
			size: 18,
			tone: 'accent',
			anchor: 'start',
			alpha: open > 0.5 ? 0 : 1
		}),
		leafT: text(635, 120, 'to the leaves', { size: 15, bold: false, alpha: open > 0.5 ? 0 : 1 }),
		res: text(
			290,
			420,
			open > 0.5 ? 'stoma open: water vapour escapes' : 'stoma closed: water saved',
			{ size: 15, tone: open > 0.5 ? 'blue' : 'result' }
		)
	};
}

// ── Step 8: dormancy, GA against ABA ────────────────────────────────────────
function dormancy(): Entities {
	const tilt = -12;
	const c = Math.cos(rad(tilt));
	const s = Math.sin(rad(tilt));
	const p = (d: number): [number, number] => [Math.round(200 + d * c), Math.round(250 - d * s)];
	const [lx, ly] = p(-140);
	const [rx, ry] = p(140);
	return {
		piv: polygon([200, 252, 180, 300, 220, 300], { tone: 'muted', fill: 0.4, width: 2 }),
		beam: segment(lx, ly, rx, ry, { tone: 'ink', width: 5 }),
		aba: rect(lx - 40, ly - 50, 80, 46, { tone: 'accent', fill: 0.25, width: 2 }),
		abaT: text(lx, ly - 27, 'ABA', { size: 17, tone: 'accent' }),
		ga: rect(rx - 30, ry - 40, 60, 36, { tone: 'result', fill: 0.25, width: 2 }),
		gaT: text(rx, ry - 22, 'GA', { size: 17, tone: 'result' }),
		sT: text(200, 345, 'more ABA: the seed stays dormant', { size: 15 }),
		sT2: text(200, 370, 'more GA: it germinates', { size: 15, bold: false }),
		// Mangrove twig with hanging seedlings.
		br: polygon([460, 80, 620, 95, 770, 80], { tone: 'accent', width: 7, open: true }),
		...[520, 610, 700].reduce<Entities>((o, x, i) => {
			o[`fr${i}`] = polygon(ellR(x, 110, 12, 18), { tone: 'accent', fill: 0.4, width: 1.5 });
			o[`hy${i}`] = segment(x, 128, x + 2, 300 - i * 25, { tone: 'result', width: 7 });
			return o;
		}, {}),
		mT: text(610, 345, 'a mangrove: seedlings grow', { size: 15 }),
		mT2: text(610, 370, 'while still on the tree', { size: 15, bold: false }),
		mL: segment(745, 200, 706, 220, { tone: 'muted', width: 1.2 }),
		mL2: text(745, 185, 'seedling', { size: 15, anchor: 'middle', bold: false })
	};
}

const lesson: LessonInput = {
	id: 'ethylene-and-aba',
	title: 'Ethylene and ABA: ripen, drop, wait',
	summary:
		'Shut one ripe mango in a box with green ones and soon they all ripen. The messenger is a gas, ethylene. Meet it, and abscisic acid, the hormone that closes stomata in a drought and keeps seeds waiting.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['gibberellins-and-cytokinins'],
	metrics: [{ key: 'hormone', label: 'Hormone' }],
	goals: [
		{ text: 'Explain how one ripe fruit ripens others', step: 2 },
		{ text: 'Tell climacteric from non-climacteric fruits', step: 3 },
		{ text: 'Describe how ABA closes stomata in a drought', step: 7 },
		{ text: 'Explain seed dormancy as a balance of ABA and GA', step: 8 }
	],
	steps: [
		{
			short: 'A box of mangoes',
			chapter: 'problem',
			title: 'One ripe mango ripens the rest',
			body: [
				'Put one ripe, yellow mango in a closed box with four hard green ones. Two days later the green ones are ripe too, sooner than if they had been left alone.',
				'Nothing touched them, and the ripe mango did not move. <b>What passed from one fruit to the others?</b>'
			],
			changes: ['+ a closed box: one ripe mango, four green ones', '+ panel: the puzzle'],
			metrics: { hormone: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'A gas',
			chapter: 'explore',
			title: 'A hormone that travels through the air',
			body: [
				'A ripe mango gives off a gas, <b>ethylene</b> ($\\ce{C2H4}$), one of the simplest molecules in biology. It drifts through the air in the box and into the other mangoes.',
				'Tiny amounts are enough to switch on ripening: starch turns to sugar, the flesh softens, the colour and smell change. Ethylene is the only common plant hormone that is a gas.'
			],
			changes: ['+ gas molecules spreading from the ripe mango', '+ the ethylene molecule'],
			metrics: { hormone: 'ethylene' },
			scene: { entities: gasStep() }
		},
		{
			short: 'The climacteric',
			chapter: 'explore',
			title: 'A burst of breathing',
			body: [
				'As a banana, mango or tomato ripens, its respiration suddenly rises, peaks and falls. This burst is the <b>climacteric</b>, and it comes with a burst of ethylene. Such fruits can be picked green and ripened later.',
				'Grapes, oranges and strawberries are <b>non-climacteric</b>: they show no burst and do not get sweeter after picking, so they are picked ripe.'
			],
			changes: [
				'− box',
				'+ a graph of respiration after picking: a climacteric peak and a flat line',
				'+ panel: the two groups'
			],
			metrics: { hormone: 'ethylene' },
			scene: { entities: climacteric() }
		},
		{
			short: 'Street lamps',
			chapter: 'prove',
			title: 'How do we know? Leaky gas lamps',
			body: [
				'In the 1800s city streets were lit by burning gas, and the trees near leaky pipes dropped their leaves early. In 1901 Dimitry Neljubow found that dark-grown pea seedlings in his laboratory air grew short, thick and sideways.',
				'He traced the effect to <b>ethylene</b> in the lamp gas. Later, in the 1930s, ripe apples were shown to give off ethylene themselves. Plants make it; it is not only a pollutant.'
			],
			changes: [
				'− graph',
				'+ two dark-grown pea seedlings: clean air and gas-polluted air',
				'+ a gas lamp'
			],
			metrics: { hormone: 'ethylene' },
			scene: { entities: triple() }
		},
		{
			short: 'Letting go',
			chapter: 'explore',
			title: 'Why leaves and fruits fall',
			body: [
				'At the base of a leaf stalk is a band of small cells, the <b>abscission zone</b>. As a leaf ages, ethylene helps these cells loosen their walls, and the leaf breaks off cleanly. Shedding of leaves, flowers or fruits is <b>abscission</b>.',
				'A healthy leaf sends auxin down its stalk, which keeps it on. Farmers use a chemical that releases ethylene inside the plant, <b>ethephon</b>, to ripen tomatoes evenly and to thin out fruit.'
			],
			changes: ['− seedlings', '+ a twig: a leaf with its abscission zone, an old leaf falling'],
			metrics: { hormone: 'ethylene' },
			scene: { entities: abscission() }
		},
		{
			short: 'Ripening safely',
			chapter: 'technique',
			title: 'Ethylene yes, carbide no',
			body: [
				'Wholesalers ripen bananas and mangoes in closed rooms with a controlled dose of <b>ethylene gas</b>. This is the method permitted in India.',
				'Some sellers hide packets of <b>calcium carbide</b> among fruit. It gives off acetylene, which acts like a weak ethylene, but industrial carbide can carry traces of arsenic and phosphorus compounds. Its use for ripening is banned in India.'
			],
			changes: [
				'− twig',
				'+ a ripening chamber with ethylene',
				'+ calcium carbide packets, crossed out'
			],
			metrics: { hormone: 'ethylene' },
			scene: { entities: rooms() }
		},
		{
			short: 'ABA in drought',
			chapter: 'explore',
			title: 'A drought alarm: abscisic acid',
			body: [
				'As soil dries, roots and leaves make more <b>abscisic acid (ABA)</b>. In the guard cells round each stoma it makes potassium ions leave; water follows them out by osmosis. The guard cells go limp and the pore closes, saving water.',
				'Because it helps plants survive drought, cold and salt, ABA is often called the <b>stress hormone</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Despite its name, ABA is not the main cause of leaf fall; ethylene does more of that. It was named in the 1960s, when it was thought to be the main trigger of abscission, and the name stuck.'
			},
			changes: ['− ripening rooms', '+ a stoma closing as ABA arrives from drying soil'],
			metrics: { hormone: 'abscisic acid (ABA)' },
			scene: { entities: abaStoma(0) }
		},
		{
			short: 'Seeds that wait',
			chapter: 'explore',
			title: 'ABA keeps seeds waiting',
			body: [
				'Many ripe seeds are <b>dormant</b>: it will not germinate even if wetted. ABA builds up as seeds mature and holds them back; gibberellin works the other way. The balance between ABA and GA decides when a seed wakes.',
				'Maize plants that cannot make ABA show it plainly: their grains sprout on the cob. Some mangroves, such as <i>Rhizophora</i> in the Sundarbans, skip dormancy altogether. Their seedlings grow while the fruit still hangs on the tree, then drop into the mud.'
			],
			changes: [
				'− stoma',
				'+ a seesaw: ABA against GA',
				'+ a mangrove twig with seedlings hanging'
			],
			metrics: { hormone: 'ABA against GA' },
			scene: { entities: dormancy() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Back to the box',
			body: [
				'Now the box makes sense. The ripe mango gives off <b>ethylene</b>. The closed lid keeps it in. The green mangoes start to ripen and, being climacteric fruit, start making ethylene of their own, which speeds up the rest.',
				'Ethylene triggers more ethylene, a chain reaction. That is why a ripe banana in a paper bag hurries a hard avocado, and why ripe fruit stored next to unripe fruit makes it all ripen at once.'
			],
			changes: ['− mangrove', '+ the box again: all the mangoes ripe, the air full of ethylene'],
			metrics: { hormone: 'ethylene' },
			scene: {
				entities: {
					...mangoBox([0, 1, 2, 3, 4], 1),
					info: panel(
						450,
						140,
						320,
						[
							'Ripe fruit releases ethylene',
							'Ethylene starts ripening',
							'Ripening fruit makes more ethylene',
							'All ripen together'
						],
						{ title: 'A chain reaction', size: 15, lineH: 32 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Ethylene</b> ($\\ce{C2H4}$) is a gas hormone: it ripens fruit and speeds leaf, flower and fruit fall (<b>abscission</b>).</li><li><b>Climacteric</b> fruits (banana, mango, tomato, apple) show a burst of respiration and ethylene as they ripen; <b>non-climacteric</b> ones (grape, citrus, strawberry) do not.</li><li>Ethylene triggers more ethylene, so one ripe fruit ripens its neighbours.</li><li>Ethylene gas chambers are the permitted way to ripen fruit in India; calcium carbide is banned.</li><li><b>ABA</b>, the stress hormone, closes stomata in drought and keeps seeds <b>dormant</b>, working against <b>GA</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how a plant measures the length of the night to know the season.'
			},
			changes: ['~ the box of ripe mangoes'],
			metrics: { hormone: 'ethylene and ABA' },
			scene: { entities: mangoBox([0, 1, 2, 3, 4], 1) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'You want hard green bananas to ripen faster at home. Which is most likely to help?',
			choices: [
				{ text: 'Keep them in the fridge' },
				{ text: 'Close them in a paper bag with a ripe apple or banana', correct: true },
				{ text: 'Spread them out in a breezy place' }
			],
			explain:
				'A closed bag traps the ethylene given off by the ripe fruit, which starts ripening in the green bananas.'
		},
		{
			kind: 'choice',
			question: 'Why are grapes usually picked ripe, while mangoes are often picked green?',
			choices: [
				{ text: 'Grapes are too small to ripen after picking' },
				{ text: 'Mangoes have no ethylene of their own' },
				{ text: 'Grapes are climacteric and mangoes are not' },
				{
					text: 'Grapes are non-climacteric, so they do not ripen further after picking',
					correct: true
				}
			],
			explain:
				'Climacteric fruits such as mango ripen after picking with a burst of ethylene and respiration; non-climacteric grapes do not.'
		},
		{
			kind: 'choice',
			question: 'A plant in drying soil closes its stomata. Which hormone signals this?',
			choices: [
				{ text: 'Abscisic acid (ABA)', correct: true },
				{ text: 'Gibberellin' },
				{ text: 'Ethylene' },
				{ text: 'Cytokinin' }
			],
			explain:
				'ABA makes guard cells lose potassium ions and water, so they go limp and the pore closes.'
		},
		{
			kind: 'choice',
			question: 'Maize plants that cannot make ABA often have grains sprouting on the cob. Why?',
			choices: [
				{ text: 'The grains get too much water from rain' },
				{ text: 'Without ABA, nothing holds the seeds dormant against gibberellin', correct: true },
				{ text: 'ABA is needed to make the grain’s starch' }
			],
			explain:
				'ABA keeps mature seeds dormant; without it the balance tips towards gibberellin and the grains germinate early.'
		}
	]
};

export default lesson;
