import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { axes, circle, plot, polygon, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 12, `migration-and-navigation`.
 * Facts: Amur falcon (Falco amurensis) weighs roughly 100–190 g; breeds in
 * south-east Russia and north-east China, winters in southern Africa,
 * passes through north-east India (Doyang reservoir, Wokha district,
 * Nagaland) in October–November; satellite tags (from 2013) showed the
 * birds crossing the Arabian Sea non-stop; the round trip is commonly
 * given as over 20,000 km a year. Mass trapping at Doyang was documented
 * in 2012; from 2013 villages (Pangti and others), the state government and
 * NGOs stopped it. Sun compass with clock compensation (Kramer; clock-shift
 * experiments, about 15° per hour, a simplification: the sun's azimuth
 * does not move evenly); star compass in indigo buntings (Emlen,
 * planetarium, 1960s–70s); magnetic compass in European robins
 * (Wiltschko); magnetic map and natal homing in sea turtles (Lohmann).
 * Olive ridley (Lepidochelys olivacea, IUCN Vulnerable) arribadas at
 * Gahirmatha, the Devi river mouth and Rushikulya, Odisha; hatchlings in
 * about 45–60 days; Gahirmatha Marine Sanctuary (1997); turtle excluder
 * devices in trawl nets.
 * The map is a schematic (no coastlines); the food-season curves are
 * schematics. Falcon uses the kit's `bird`; turtles are drawn here.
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

// ── Schematic route ─────────────────────────────────────────────────────────
const ROUTE = [690, 110, 600, 190, 500, 245, 330, 265, 210, 290, 170, 380];
function routeMap(falconAt: [number, number], highlight = ''): Entities {
	const hl = (k: string): Tone => (highlight === k ? 'accent' : 'ink');
	return {
		sea: polygon(oval(340, 290, 95, 45), { tone: 'blue', fill: 0.2, width: 1.5 }),
		seal: T(380, 345, 'Arabian Sea', 15, { tone: 'blue' }),
		route: polygon(ROUTE, { open: true, tone: 'accent', width: 3, dashed: true }),
		p1: circle(690, 110, 9, { tone: 'result', filled: true }),
		p1l: T(660, 52, 'breeds: SE Russia, NE China', 15, { tone: hl('breed') }),
		p2: circle(600, 190, 9, { tone: 'given', filled: true }),
		p2l: T(625, 220, 'Nagaland, NE India', 15, { tone: hl('naga'), anchor: 'start' }),
		p2m: T(625, 244, 'October–November', 14, { bold: false, anchor: 'start' }),
		p3: circle(170, 380, 9, { tone: 'result', filled: true }),
		p3l: T(170, 412, 'winters: southern Africa', 15, { tone: hl('africa') }),
		falcon: animal(falconAt[0], falconAt[1], 'bird', { s: 0.3, facing: 'left', tone: 'muted' }),
		note: T(700, 410, 'schematic, not to scale', 14, { bold: false, tone: 'muted' })
	};
}

// Step 2: why migrate (food through the year)
const F: Frame = { x: 110, y: 110, w: 560, h: 220, xmin: 0, xmax: 12, ymin: 0, ymax: 10 };
const north = (m: number) => R(9 * Math.exp(-Math.pow((m - 6.5) / 1.6, 2)));
const south = (m: number) => {
	const d = Math.min(Math.abs(m - 0.5), Math.abs(m - 12.5));
	return R(8 * Math.exp(-Math.pow(d / 2, 2)));
};
function seasons(): Entities {
	const pn: number[] = [];
	const ps: number[] = [];
	for (let i = 0; i <= 48; i++) {
		const m = i / 4;
		pn.push(m, north(m));
		ps.push(m, south(m));
	}
	return {
		ax: axes(F, {
			xstep: 1,
			ystep: 2,
			xlabel: 'month (0 = start of January)',
			ylabel: 'insects to eat'
		}),
		pn: plot(F, pn, { tone: 'result', width: 3 }),
		ps: plot(F, ps, { tone: 'given', width: 3, dashed: true }),
		ln: T(470, 120, 'breeding grounds (Asia)', 16, { tone: 'result' }),
		ls: T(620, 260, 'southern Africa', 16, { tone: 'given' }),
		note: T(400, 420, 'schematic: the bird goes where the food is', 15, {
			bold: false,
			tone: 'muted'
		})
	};
}

// Step 4: sun compass slider
function sunCompass(h: number) {
	const err = h * 15;
	const cx = 260;
	const cy = 250;
	const r = (deg: number) => (deg * Math.PI) / 180;
	const goal = 225; // south-west, measured clockwise from north
	const pt = (deg: number, len: number): [number, number] => [
		R(cx + len * Math.sin(r(deg))),
		R(cy - len * Math.cos(r(deg)))
	];
	const g = pt(goal, 140);
	const a = pt(goal + err, 140);
	return {
		scene: {
			entities: {
				ring: circle(cx, cy, 150, { tone: 'muted', dashed: true }),
				n: T(cx, cy - 172, 'N', 16),
				s: T(cx, cy + 176, 'S', 16),
				goal: arrow(cx, cy, g[0], g[1], 'result', 3),
				gl: T(g[0] - 10, g[1] + 24, 'true route', 15, { tone: 'result' }),
				head: arrow(cx, cy, a[0], a[1], err ? 'error' : 'result', 4),
				bird: circle(cx, cy, 10, { tone: 'muted', filled: true }),
				t1: T(590, 150, `internal clock shifted ${h} h`, 18),
				t2: T(590, 190, `heading off by about ${err}°`, 18, { tone: err ? 'error' : 'result' }),
				t3: T(590, 260, 'The bird reads the sun’s position', 15, { bold: false }),
				t4: T(590, 284, 'against the time it thinks it is', 15, { bold: false }),
				t5: T(590, 330, '(about 15° per hour, roughly)', 15, { bold: false, tone: 'muted' })
			}
		}
	};
}

// Step 5: stars and magnetism
function starsAndField(): Entities {
	const out: Entities = {
		sky: rect(40, 80, 330, 300, { tone: 'blue', fill: 0.12, width: 1.5 }),
		pole: circle(205, 160, 7, { tone: 'given', filled: true }),
		pl: T(205, 125, 'Pole Star: the still point', 15, { tone: 'given' }),
		sl: T(205, 410, 'stars wheel round one point', 15, { bold: false })
	};
	[60, 95, 130].forEach((rad, i) => {
		const pts: number[] = [];
		for (let k = 0; k <= 10; k++) {
			const a = Math.PI * (0.15 + 0.7 * (k / 10));
			pts.push(R(205 + rad * Math.cos(a)), R(160 + rad * Math.sin(a)));
		}
		out[`arc${i}`] = polygon(pts, { open: true, tone: 'muted', width: 1.5, dashed: true });
	});
	out.earth = circle(590, 230, 90, { tone: 'result', filled: true });
	out.el = T(590, 360, 'Earth’s magnetic field', 16);
	out.el2 = T(590, 386, 'changes angle and strength with place', 15, { bold: false });
	[
		[-1, 125],
		[1, 125],
		[-1, 165],
		[1, 165]
	].forEach(([sx, w], i) => {
		const pts: number[] = [];
		for (let k = 0; k <= 16; k++) {
			const u = Math.PI * (k / 16);
			pts.push(R(590 + sx! * w! * Math.sin(u)), R(230 - 100 * Math.cos(u)));
		}
		out[`fl${i}`] = polygon(pts, { open: true, tone: 'unknown', width: 1.5 });
	});
	return out;
}

// Turtle (top view) at (x, y), heading h degrees (0 = up)
function turtle(p: string, x: number, y: number, k = 1, h = 0, tone: Tone = 'teal'): Entities {
	const r = (h * Math.PI) / 180;
	const P = (dx: number, dy: number): [number, number] => [
		R(x + k * (dx * Math.cos(r) - dy * Math.sin(r))),
		R(y + k * (dx * Math.sin(r) + dy * Math.cos(r)))
	];
	const shell: number[] = [];
	for (let i = 0; i < 16; i++) {
		const a = (i / 16) * Math.PI * 2;
		shell.push(...P(12 * Math.cos(a), 15 * Math.sin(a)));
	}
	const flip = (sx: number, sy: number, ex: number, ey: number) => [
		...P(sx, sy),
		...P(ex, ey),
		...P(sx, sy + 6)
	];
	return {
		[`${p}s`]: polygon(shell, { tone, fill: 0.45, width: 1.5 }),
		[`${p}h`]: circle(...P(0, -19), 5 * k, { tone, filled: true }),
		[`${p}f1`]: polygon(flip(9, -8, 22, -2), { tone, fill: 0.5, width: 1 }),
		[`${p}f2`]: polygon(flip(-9, -8, -22, -2), { tone, fill: 0.5, width: 1 })
	};
}

// Step 6: arribada
function arribada(): Entities {
	const out: Entities = {
		land: polygon([20, 60, 420, 60, 520, 200, 640, 420, 20, 420], {
			tone: 'result',
			fill: 0.15,
			width: 0
		}),
		coast: polygon([420, 60, 520, 200, 640, 420], { open: true, tone: 'given', width: 6 }),
		sea: polygon([420, 60, 780, 60, 780, 420, 640, 420, 520, 200], {
			tone: 'blue',
			fill: 0.15,
			width: 0
		}),
		bayl: T(680, 120, 'Bay of Bengal', 16, { tone: 'blue' }),
		g: circle(450, 103, 8, { tone: 'accent', filled: true }),
		gl: T(435, 103, 'Gahirmatha', 16, { anchor: 'end' }),
		d: circle(505, 178, 8, { tone: 'accent', filled: true }),
		dl: T(490, 178, 'Devi river mouth', 16, { anchor: 'end' }),
		r: circle(608, 360, 8, { tone: 'accent', filled: true }),
		rl: T(593, 360, 'Rushikulya', 16, { anchor: 'end' }),
		od: T(200, 260, 'Odisha', 20, { tone: 'result' }),
		note: T(200, 400, 'schematic coast, not to scale', 14, { bold: false, tone: 'muted' })
	};
	[
		[560, 230],
		[590, 255],
		[575, 290],
		[620, 285],
		[600, 320],
		[640, 330],
		[540, 140],
		[565, 165],
		[505, 112]
	].forEach(([x, y], i) => Object.assign(out, turtle(`t${i}`, x!, y!, 0.9, -60)));
	return out;
}

// Step 7: homing
function homing(): Entities {
	const loop: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const a = Math.PI * 2 * (i / 30) - Math.PI / 2;
		loop.push(R(430 + 260 * Math.cos(a) * (i < 30 ? 1 : 1)), R(240 + 130 * Math.sin(a)));
	}
	return {
		route: polygon(loop, { open: true, tone: 'teal', width: 2.5, dashed: true }),
		beach: rect(395, 95, 70, 18, { tone: 'given', fill: 0.6, width: 1.5 }),
		bl: T(430, 70, 'the beach where she hatched', 16),
		...turtle('t', 690, 240, 1.4, 0),
		y1: T(430, 220, 'many years at sea,', 17),
		y2: T(430, 248, 'then back to nest near home', 17, { bold: false }),
		y3: T(430, 410, 'guided partly by the magnetic “signature” of home', 15, {
			bold: false,
			tone: 'unknown'
		})
	};
}

// Step 8: Nagaland
function nagaland(): Entities {
	return {
		t: T(400, 55, 'Doyang reservoir, Nagaland', 19),
		h1: rect(70, 100, 290, 250, { tone: 'error', fill: 0.06, width: 1.5 }),
		h1t: T(215, 130, '2012', 20, { tone: 'error' }),
		h1a: T(215, 175, 'nets on the roost trees', 16, { bold: false }),
		h1b: T(215, 205, 'over 100,000 falcons', 16, { bold: false }),
		h1c: T(215, 235, 'trapped (one estimate)', 16, { bold: false }),
		h2: rect(440, 100, 290, 250, { tone: 'result', fill: 0.06, width: 1.5 }),
		h2t: T(585, 130, 'from 2013', 20, { tone: 'result' }),
		h2a: T(585, 175, 'villages pledge protection', 16, { bold: false }),
		h2b: T(585, 205, 'hunters become guardians', 16, { bold: false }),
		h2c: T(585, 235, 'birdwatchers visit', 16, { bold: false }),
		ar: arrow(370, 225, 430, 225, 'ink', 3),
		f1: animal(215, 300, 'bird', { s: 0.3, tone: 'muted' }),
		f2: animal(585, 300, 'bird', { s: 0.3, tone: 'muted' }),
		k: T(400, 400, 'Satellite tags then traced the birds to Africa', 17, { tone: 'accent' })
	};
}

function recapScene(): Entities {
	return {
		...routeMap([330, 265]),
		r: rect(470, 280, 300, 100, { tone: 'muted', fill: 0.05, width: 1 }),
		r1: T(620, 305, 'compasses: sun, stars,', 15),
		r2: T(620, 330, 'magnetic field; plus landmarks', 15, { bold: false }),
		r3: T(620, 355, 'and smell', 15, { bold: false })
	};
}

const lesson: LessonInput = {
	id: 'migration-and-navigation',
	title: 'Migration: the Amur falcon and the olive ridley',
	summary:
		'A falcon weighing about as much as a cup of tea flies from East Asia through Nagaland and across the Arabian Sea to Africa. Why animals migrate, and how they find their way.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['animal-behaviour'],
	metrics: [],
	goals: [
		{ text: 'Explain why animals migrate', step: 3 },
		{ text: 'Describe navigation by sun, stars and Earth’s magnetic field', step: 5 },
		{
			text: 'Tell the stories of the Amur falcon in Nagaland and the olive ridley in Odisha',
			step: 8
		}
	],
	steps: [
		{
			short: 'The falcon',
			chapter: 'problem',
			title: 'How does a 150-gram falcon find Africa?',
			body: [
				'Every October, flocks of <b>Amur falcons</b> (<i>Falco amurensis</i>) arrive in Nagaland. Each weighs roughly 100–190 g, about as much as a cup of tea. They bred in south-east Russia and north-east China, and they are heading for southern Africa.',
				'To get there they cross the Arabian Sea, with nowhere to land. Young birds make the trip for the first time. <b>How do they find the way?</b>'
			],
			changes: ['+ a schematic route from East Asia to southern Africa', '+ a falcon at the start'],
			scene: { entities: routeMap([690, 110], 'breed') }
		},
		{
			short: 'Why go?',
			chapter: 'explore',
			title: 'Following the food around the planet',
			body: [
				'In the northern summer, the Amur falcon’s breeding grounds swarm with insects and long days for hunting them. In the northern winter they freeze and empty, while southern Africa is in its rainy summer, full of insects.',
				'<b>Migration</b> is a regular, usually yearly, round trip between places that are good at different seasons. It costs energy and lives, so it persists only where the gain is bigger.'
			],
			changes: ['− the route map', '+ graph: food through the year in Asia and in southern Africa'],
			scene: { entities: seasons() }
		},
		{
			short: 'Refuelling',
			chapter: 'explore',
			title: 'A stopover to refuel',
			body: [
				'Migrating birds burn <b>fat</b>, the densest fuel a body can carry. Before a long leg they eat heavily and lay down fat.',
				'Nagaland is the Amur falcons’ refuelling stop. For a few weeks in October and November they roost in huge flocks around the Doyang reservoir and hunt flying insects, fattening up before the sea crossing. Satellite tags show they then cross the Arabian Sea non-stop, flying for days.'
			],
			changes: ['− the graph', '+ the route again, the falcon at Nagaland'],
			scene: { entities: routeMap([600, 170], 'naga') }
		},
		{
			short: 'Sun compass',
			chapter: 'derive',
			title: 'A compass in the sky, and a clock to read it',
			body: [
				'The sun moves across the sky, so a bird can only use it as a compass if it also knows the time. Birds have an <b>internal clock</b>. Drag the slider: shift a bird’s clock by keeping it under lights that come on hours early, and it flies off course by about 15° for every hour of shift.',
				'That clock-shift experiment is how we know birds (and bees, from the last lesson) use a <b>time-compensated sun compass</b>.'
			],
			changes: [
				'− the map',
				'+ a compass circle: true route and the bird’s heading',
				'+ slider: clock shift'
			],
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Clock shift (hours)', min: 0, max: 6, step: 1, value: 0 }]
			},
			scene: sunCompass(0).scene,
			live: (v) => sunCompass(Math.round(Number(v.h)) || 0)
		},
		{
			short: 'Stars and magnets',
			chapter: 'explore',
			title: 'At night: the stars and Earth’s magnetism',
			body: [
				'Many songbirds migrate at night. Stephen Emlen raised indigo buntings under a planetarium sky. They learned which point the stars turn around, the Pole Star in the north, and used it to steer. When he made the sky turn round a different star, birds raised under it steered by that star instead.',
				'Birds can also sense <b>Earth’s magnetic field</b>. European robins in cages changed direction when scientists changed the field around them. Add landmarks, coastlines and even smell, and an animal has several back-up compasses.'
			],
			changes: [
				'− the sun compass',
				'+ a night sky turning round the Pole Star',
				'+ Earth with magnetic field lines'
			],
			scene: { entities: starsAndField() }
		},
		{
			short: 'Arribada',
			chapter: 'explore',
			title: 'The olive ridleys of Odisha',
			body: [
				'On a few beaches in Odisha, usually between about January and April, something rare happens. Olive ridley turtles (<i>Lepidochelys olivacea</i>) gather offshore and come ashore together, thousands, sometimes hundreds of thousands, of females in a few nights, to dig nests and lay eggs.',
				'This mass nesting is called an <b>arribada</b> (Spanish for “arrival”). Gahirmatha, the Devi river mouth and Rushikulya are among the world’s most important sites. About 45–60 days later the hatchlings run for the sea, using the cue from the first lesson.'
			],
			changes: [
				'− the sky and Earth',
				'+ a schematic Odisha coast with three nesting beaches',
				'+ turtles coming ashore'
			],
			scene: { entities: arribada() }
		},
		{
			short: 'Coming home',
			chapter: 'insight',
			title: 'Returning to the beach of their birth',
			body: [
				'Sea turtles spend years at sea. When females are ready to breed, many return to nest near the beach where they hatched. This is <b>natal homing</b>.',
				'Experiments by Kenneth Lohmann suggest how: Earth’s magnetic field differs in angle and strength from place to place, and hatchlings seem to learn the magnetic “signature” of their home coast. Smell and landmarks probably help at the end.'
			],
			changes: ['− the coast', '+ a turtle’s round trip from its home beach'],
			scene: { entities: homing() }
		},
		{
			short: 'From trap to refuge',
			chapter: 'insight',
			title: 'Nagaland: from mass hunting to protection',
			body: [
				'In 2012 conservationists documented falcons being netted in huge numbers at the Doyang roost, by one estimate more than 100,000 in a season, for food and sale. Because the birds pass through one small area, one place could wipe out a large part of the population.',
				'From 2013, villages such as Pangti, the Nagaland government and conservation groups ended the trapping. Former hunters now guard the roosts, and birdwatchers come to see the flocks. The olive ridley needs the same kind of help: nets fitted with <b>turtle excluder devices</b>, and fishing limits near the nesting beaches.'
			],
			callout: {
				kind: 'tip',
				text: 'A migrant needs every link of its route: breeding grounds, stopovers and wintering grounds. Lose one, and the whole journey fails.'
			},
			changes: ['− the turtle', '+ two panels: 2012 trapping, protection from 2013'],
			scene: { entities: nagaland() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Migration</b> is a regular round trip between places good at different seasons; it is fuelled by stored fat.</li><li>The Amur falcon breeds in East Asia, refuels in Nagaland, crosses the Arabian Sea non-stop and winters in southern Africa.</li><li>Animals navigate by a <b>time-compensated sun compass</b>, a <b>star compass</b>, Earth’s <b>magnetic field</b>, landmarks and smell.</li><li>Olive ridleys nest together in an <b>arribada</b> at Gahirmatha, the Devi river mouth and Rushikulya, and return near their birth beach (<b>natal homing</b>).</li></ul>',
				'If you visit Doyang in November or Rushikulya in nesting season, you are watching a journey that crosses continents and oceans.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how biologists count animals they almost never see, and why populations stop growing.'
			},
			changes: ['− the panels', '+ the full route, the falcon over the Arabian Sea'],
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why do Amur falcons stop for weeks in Nagaland instead of flying straight on?',
			choices: [
				{ text: 'To breed before winter' },
				{ text: 'To feed and lay down fat before crossing the sea', correct: true },
				{ text: 'Because they lose their way there' },
				{ text: 'To wait for the sea to freeze' }
			],
			explain: 'The Arabian Sea crossing is non-stop, so the birds refuel at a stopover first.'
		},
		{
			kind: 'number',
			question:
				'A pigeon’s internal clock is shifted 4 hours by keeping it under early lights. Using about 15° per hour, by how many degrees will its sun-compass heading be off?',
			answer: 60,
			tolerance: 0,
			unit: '°',
			explain: '4 hours × 15° per hour = 60°.'
		},
		{
			kind: 'choice',
			question: 'What is an arribada?',
			choices: [
				{
					text: 'Thousands of olive ridley females nesting on the same beach within a few nights',
					correct: true
				},
				{ text: 'The hatchlings’ run to the sea' },
				{ text: 'A falcon’s non-stop flight over the sea' },
				{ text: 'A turtle sanctuary in Odisha' }
			],
			explain: 'Arribada, Spanish for “arrival”, is the mass nesting of olive ridleys.'
		},
		{
			kind: 'choice',
			question:
				'Robins in a cage change the direction they try to fly when scientists alter the magnetic field around them. What does this show?',
			choices: [
				{ text: 'Robins navigate only by the stars' },
				{ text: 'Robins can sense Earth’s magnetic field and use it to orient', correct: true },
				{ text: 'Magnets make birds sick' },
				{ text: 'Robins do not migrate' }
			],
			explain: 'If changing the field changes the heading, the birds must be sensing the field.'
		}
	]
};

export default lesson;
