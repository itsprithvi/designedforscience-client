import type { Entity } from '@dfs/engine';
import {
	arc,
	circle,
	counter,
	numberLine,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/03-sound.md
 * No physics kit yet: the bells are polygons, the air is rows of counters
 * placed by the code below, the bell jar is an open polygon, the pressure
 * graph is a `plot`.
 *
 * Air (steps 3, 4, 8), slowed right down: the rim moves 12 sin(2πt) scene
 * units; a layer d units from the rim moves 12 sin(2π(t − d/200)) once the
 * front (d = 200t) has reached it. Bunches are 200 units apart and travel
 * 200 units each second. At t = 3 s: compressions at x 310 and 510,
 * rarefactions at x 210, 410 and 610.
 * Speeds: air 343 m/s (2.9 s per km), water about 1500 m/s (0.67 s),
 * steel about 6000 m/s (0.17 s). Cracker 686 m ÷ 2.0 s = 343 m/s;
 * 256 Hz fork: 343 ÷ 256 = 1.34 m.
 */

type Entities = Record<string, Entity>;

const num = (v: number) => String(Number(v.toFixed(2)));

// ── Bells ───────────────────────────────────────────────────────────────────
/** Temple bell outline, top centre (cx, y0), 100 wide and 90 tall. */
const bellPts = (cx: number, y0: number) => [
	cx - 18,
	y0,
	cx + 18,
	y0,
	cx + 26,
	y0 + 28,
	cx + 32,
	y0 + 66,
	cx + 50,
	y0 + 90,
	cx - 50,
	y0 + 90,
	cx - 32,
	y0 + 66,
	cx - 26,
	y0 + 28
];

function templeBell(cx: number, y0: number, ghosts = false): Entities {
	const out: Entities = {
		beam: segment(cx - 60, y0 - 40, cx + 60, y0 - 40, { width: 6, tone: 'ink' }),
		hanger: segment(cx, y0 - 40, cx, y0, { width: 2.5, tone: 'ink' }),
		clapRod: segment(cx, y0 + 20, cx, y0 + 92, { width: 2, tone: 'ink' }),
		clapper: counter(cx, y0 + 98, { r: 7, tone: 'ink' }),
		bell: polygon(bellPts(cx, y0), { tone: 'given', fill: 0.55, width: 2 })
	};
	if (ghosts) {
		const origin: [number, number] = [cx, y0 + 45];
		out.ghostW = polygon(bellPts(cx, y0), {
			tone: 'given',
			fill: 0,
			width: 2,
			alpha: 0.35,
			scaleX: 1.12,
			origin
		});
		out.ghostN = polygon(bellPts(cx, y0), {
			tone: 'given',
			fill: 0,
			width: 2,
			alpha: 0.35,
			scaleX: 0.88,
			origin
		});
	}
	return out;
}

/** Dashed sound arcs centred on (cx, cy), opening to the right (or left). */
function soundArcs(cx: number, cy: number, radii: number[], from = -35, to = 35): Entities {
	const out: Entities = {};
	radii.forEach((r, i) => {
		out[`w${i}`] = arc(cx, cy, r, from, to, { dashed: true, tone: 'accent' });
	});
	return out;
}

// ── Step 1 ──────────────────────────────────────────────────────────────────
function street(): Entities {
	return {
		...templeBell(110, 150),
		...soundArcs(165, 205, [50, 90, 130]),
		meera: counter(700, 205, { r: 28, style: 'person' }),
		meeraL: text(700, 260, 'Meera', { size: 16 }),
		hears: text(700, 290, 'hears it 1 s later', { size: 16 }),
		dist: segment(114, 345, 696, 345, { arrow: 'both', width: 2.5, label: '343 m' }),
		q: text(400, 60, 'What travels from the bell to Meera’s ear?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
const MAKERS = [
	'bell → its metal rim',
	'tabla → the drum skin',
	'sitar → a string',
	'your voice → your vocal cords'
];

function buzz(kind: 'ring' | 'held') {
	const cx = 220;
	const y0 = 160;
	const out: Entities = { ...templeBell(cx, y0, kind === 'ring') };
	if (kind === 'ring') {
		Object.assign(out, soundArcs(300, 215, [45, 75, 105]));
		out.wigL = segment(138, 238, 160, 238, { arrow: 'both', width: 2.5, tone: 'error' });
		out.wigR = segment(280, 238, 302, 238, { arrow: 'both', width: 2.5, tone: 'error' });
		out.state = text(cx, 310, 'the rim vibrates: sound', { size: 18, tone: 'accent' });
	} else {
		out.hand = polygon([272, 222, 300, 214, 330, 218, 334, 236, 300, 244, 272, 244], {
			tone: 'ink',
			fill: 0.7,
			width: 2
		});
		out.state = text(cx, 310, 'the rim is still: silence', { size: 18, tone: 'muted' });
	}
	out.list0 = text(420, 130, 'Every sound starts with a vibration:', {
		size: 17,
		anchor: 'start'
	});
	MAKERS.forEach((m, i) => {
		out[`list${i + 1}`] = text(440, 175 + 38 * i, m, { size: 17, anchor: 'start', bold: false });
	});
	return {
		scene: { entities: out },
		metrics: {
			vib: kind === 'ring' ? 'the bell’s rim' : 'nothing',
			medium: '?',
			speed: '?'
		}
	};
}

// ── Steps 3, 4, 8: the air, zoomed in and slowed down ───────────────────────
const RIM = 110; // right edge of the rim at rest
const AMP = 12;
const LAM = 200; // scene units between bunches
const COLS = 40;
const ROWS = 6;
const RED = { i: 8, j: 0 };
const colX = (i: number) => 130 + 15 * i;
const rowY = (j: number) => 150 + 24 * j;

/** Displacement of a layer d units from the rim at time t. */
const shift = (d: number, t: number) =>
	t >= d / LAM ? AMP * Math.sin(2 * Math.PI * (t - d / LAM)) : 0;

function air(t: number): Entities {
	const s = AMP * Math.sin(2 * Math.PI * t);
	const out: Entities = {
		rim: rect(RIM - 14 + s, 135, 14, 150, { tone: 'given', fill: 0.7, width: 2 }),
		rimL: text(103, 305, 'bell’s rim', { size: 15 })
	};
	for (let j = 0; j < ROWS; j++)
		for (let i = 0; i < COLS; i++) {
			const x0 = colX(i);
			const y = rowY(j) + (((i * 53 + j * 29) % 5) - 2);
			const red = i === RED.i && j === RED.j;
			out[`a${j}_${i}`] = counter(x0 + shift(x0 - RIM, t), y, {
				r: 4,
				tone: red ? 'error' : 'blue'
			});
		}
	return out;
}

const airMetrics = { vib: 'the bell, then the air', medium: 'air', speed: '?' };

function airAt(t: number) {
	const hx = colX(RED.i);
	return {
		scene: {
			entities: {
				clock: text(400, 60, `slowed down a lot: t = ${num(t)} s`, { size: 20 }),
				...air(t),
				redWig: segment(hx - 12, 124, hx + 12, 124, { arrow: 'both', width: 2.5, tone: 'error' }),
				bunch: text(430, 390, 'Each particle moves back and forth. The bunches move on.', {
					size: 18
				})
			}
		},
		metrics: airMetrics
	};
}

const pressureFrame: Frame = {
	x: 110,
	y: 322,
	w: 640,
	h: 90,
	xmin: 110,
	xmax: 750,
	ymin: -1.4,
	ymax: 1.4
};

const airLabels = (): Entities => ({
	comp1: text(310, 120, 'compression', { size: 15, tone: 'accent' }),
	comp2: text(510, 120, 'compression', { size: 15, tone: 'accent' }),
	rare1: text(410, 298, 'rarefaction', { size: 15, tone: 'teal' }),
	rare2: text(610, 298, 'rarefaction', { size: 15, tone: 'teal' })
});

function pattern(): Entities {
	const T = 3;
	return {
		...air(T),
		...airLabels(),
		lam: segment(314, 90, 506, 90, {
			arrow: 'both',
			width: 2.5,
			tone: 'result',
			label: 'wavelength λ: compression to compression'
		}),
		normal: segment(110, 367, 750, 367, { dashed: true, width: 1.5, tone: 'muted' }),
		pressure: plot(
			pressureFrame,
			sample(
				pressureFrame,
				(x) => Math.cos(2 * Math.PI * (T - (x - RIM) / LAM)),
				240,
				RIM,
				RIM + LAM * T
			),
			{ tone: 'accent', width: 3 }
		),
		pL1: text(60, 355, 'air', { size: 14, tone: 'muted' }),
		pL2: text(60, 377, 'pressure', { size: 14, tone: 'muted' })
	};
}

// ── Step 5: the bell jar ────────────────────────────────────────────────────
function domePts() {
	const pts = [180, 330, 180, 200];
	for (let a = 180; a >= 0; a -= 10) {
		const r = (a * Math.PI) / 180;
		pts.push(310 + 130 * Math.cos(r), 200 - 130 * Math.sin(r));
	}
	pts.push(440, 330);
	return pts;
}

const JAR_AIR = [
	[205, 160],
	[235, 128],
	[268, 150],
	[300, 104],
	[345, 132],
	[380, 120],
	[410, 165],
	[215, 205],
	[250, 190],
	[370, 190],
	[405, 215],
	[200, 250],
	[365, 255],
	[415, 262],
	[210, 300],
	[230, 270],
	[345, 300],
	[390, 305],
	[420, 300],
	[285, 175]
] as const;
const KEEP = new Set([1, 9, 15]);

function jar(revealed: boolean): Entities {
	const out: Entities = {
		plate: rect(160, 330, 300, 16, { tone: 'ink', fill: 0.6, width: 2 }),
		dome: polygon(domePts(), { tone: 'muted', fill: 0, width: 3, open: true }),
		stand: segment(310, 264, 310, 330, { width: 3, tone: 'ink' }),
		gong: circle(310, 230, 34, { tone: 'given', filled: true }),
		pivot: segment(250, 330, 250, 300, { width: 3, tone: 'ink' }),
		hammer: segment(250, 300, 279, 252, { width: 3, tone: 'ink' }),
		head: counter(281, 248, { r: 6, tone: 'ink' }),
		pipe: segment(460, 338, 560, 338, { width: 6, tone: 'muted' }),
		pump: rect(560, 300, 110, 70, { tone: 'teal', fill: 0.35, width: 2 }),
		pumpL: text(615, 335, 'pump', { size: 17 }),
		q: text(400, 50, 'Pump the air out. What do you hear?', { size: 22, tone: 'unknown' })
	};
	JAR_AIR.forEach(([x, y], k) => {
		if (!revealed || KEEP.has(k)) out[`p${k}`] = counter(x, y, { r: 5, tone: 'blue' });
	});
	if (!revealed) Object.assign(out, soundArcs(310, 230, [165, 195, 225], 155, 205));
	else {
		out.ghostH = segment(250, 300, 262, 248, { width: 3, tone: 'ink', alpha: 0.35 });
		out.ghostHead = counter(263, 243, { r: 6, tone: 'ink', alpha: 0.35 });
		out.see = text(310, 385, 'you still see the hammer hitting', { size: 17, tone: 'accent' });
		out.quiet = text(95, 230, 'almost silent', { size: 17, tone: 'error' });
	}
	return out;
}

// ── Step 6: air, water or steel ─────────────────────────────────────────────
type Stuff = 'air' | 'water' | 'steel';
const STUFF: Record<Stuff, { speed: string; v: number; tone: 'blue' | 'muted'; fill: number }> = {
	air: { speed: '343 m/s', v: 343, tone: 'blue', fill: 0.12 },
	water: { speed: 'about 1500 m/s', v: 1500, tone: 'blue', fill: 0.4 },
	steel: { speed: 'about 6000 m/s', v: 6000, tone: 'muted', fill: 0.45 }
};
const ZX = 170;
const ZY = 250;

function zoomParticles(kind: Stuff): [number, number][] {
	if (kind === 'air')
		return [
			[-45, -30],
			[10, -55],
			[40, -20],
			[-20, 5],
			[50, 30],
			[-50, 35],
			[5, 45],
			[20, 0]
		];
	if (kind === 'steel') {
		const pts: [number, number][] = [];
		for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) pts.push([23 * c, 23 * r]);
		return pts;
	}
	// water: a jumbled hexagonal clump of 19
	const pts: [number, number][] = [[0, 0]];
	for (let k = 0; k < 6; k++) {
		const a = (k * Math.PI) / 3 + 0.2;
		pts.push([23 * Math.cos(a), 23 * Math.sin(a)]);
	}
	for (let k = 0; k < 12; k++) {
		const a = (k * Math.PI) / 6 + 0.1;
		const r = k % 2 ? 42 : 46;
		pts.push([r * Math.cos(a), r * Math.sin(a)]);
	}
	return pts;
}

const timeLabels: Record<string, string> = {};
for (let v = 0; v <= 3; v += 0.5) timeLabels[String(v)] = `${v} s`;

function materials(kind: Stuff) {
	const m = STUFF[kind];
	const time = 1000 / m.v;
	const tStr = time > 1 ? num(Math.round(time * 10) / 10) : num(time);
	const end = 100 + 200 * time;
	const out: Entities = {
		strip: rect(60, 70, 680, 40, { tone: m.tone, fill: m.fill, width: 2 }),
		stripL: text(400, 90, `1 km of ${kind}`, { size: 18 }),
		zoomL: text(ZX, 152, 'close-up', { size: 15, tone: 'muted' }),
		zoom: circle(ZX, ZY, 80, { tone: 'muted' }),
		speedL: text(540, 205, `speed: ${m.speed}`, { size: 22 }),
		timeL: text(540, 250, `time to cross 1 km: ${tStr} s`, { size: 20 }),
		axis: numberLine({ x: 100, y: 398, width: 600, min: 0, max: 3, step: 0.5, labels: timeLabels }),
		bar: segment(100, 362, end, 362, { width: 14, tone: 'result' }),
		barL: text(end + 36, 362, `${tStr} s`, { size: 17, tone: 'result' })
	};
	zoomParticles(kind).forEach(([dx, dy], k) => {
		out[`z${k}`] = counter(ZX + dx, ZY + dy, { r: 10, tone: kind === 'steel' ? 'ink' : 'blue' });
	});
	return {
		scene: { entities: out },
		metrics: { vib: 'the bell', medium: kind, speed: m.speed }
	};
}

// ── Step 7: clock the bang ──────────────────────────────────────────────────
function star(cx: number, cy: number) {
	const pts: number[] = [];
	for (let k = 0; k < 16; k++) {
		const r = k % 2 ? 12 : 30;
		const a = (k * Math.PI) / 8;
		pts.push(cx + r * Math.cos(a), cy + r * Math.sin(a));
	}
	return pts;
}

const bang = (): Entities => ({
	flash: polygon(star(100, 130), { tone: 'given', fill: 0.6, width: 2 }),
	watcher: counter(700, 130, { r: 26, style: 'person' }),
	light: segment(140, 92, 665, 92, {
		arrow: 'end',
		width: 2.5,
		tone: 'given',
		label: 'light: about 0.000 002 s'
	}),
	sound: segment(140, 165, 665, 165, {
		arrow: 'end',
		width: 2.5,
		dashed: true,
		tone: 'accent',
		label: 'sound: 2.0 s'
	}),
	dist: segment(104, 212, 696, 212, { arrow: 'both', width: 2, label: '686 m' }),
	work: panel(
		150,
		240,
		500,
		[
			'$v = 686\\ \\text{m} \\div 2.0\\ \\text{s} = 343\\ \\text{m/s}$',
			'Meera’s bell: $343\\ \\text{m} \\div 343\\ \\text{m/s} = 1\\ \\text{s}$',
			'A 256 Hz tuning fork: $\\lambda = v \\div f$',
			'$= 343 \\div 256 = 1.34\\ \\text{m}$'
		],
		{ title: 'Speed = distance ÷ time', size: 18, lineH: 34, highlight: 0 }
	)
});

const lesson: LessonInput = {
	id: 'sound',
	title: 'Sound: a pressure wave in the air',
	summary:
		'Ring a temple bell and a friend far away hears it a moment later. Does air rush from the bell to her ear? Zoom in on the air and watch what really travels.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['wave-speed', 'particle-model'],
	metrics: [
		{ key: 'vib', label: 'What vibrates' },
		{ key: 'medium', label: 'Travels through' },
		{ key: 'speed', label: 'Speed of sound' }
	],
	goals: [
		{ text: 'Say that every sound starts with something vibrating', step: 2 },
		{
			text: 'Describe sound as a longitudinal wave of compressions and rarefactions in the air',
			step: 4
		},
		{ text: 'Explain why sound needs a material to travel through', step: 5 },
		{
			text: 'Compare the speed of sound in air, water and steel, and work it out from a measurement',
			step: 7
		}
	],
	steps: [
		{
			short: 'A temple bell',
			chapter: 'problem',
			title: 'What travels from the bell to your ear?',
			body: [
				'Ring a temple bell. Meera is 343 m down the street. About <b>1 s</b> later, she hears it.',
				'Something has crossed the gap between the bell and her ear. She feels no wind from the bell. So what travelled, and how?'
			],
			changes: ['+ temple bell, ringing', '+ Meera, 343 m away', '+ the question'],
			metrics: { vib: '?', medium: '?', speed: '?' },
			scene: { entities: street() }
		},
		{
			short: 'Feel the buzz',
			chapter: 'explore',
			title: 'Every sound starts with a vibration',
			body: [
				'Touch a ringing bell and you feel it buzzing. Hold it still and the sound stops at once. Switch between the two.',
				'The rim of the bell is <b>vibrating</b>: moving back and forth very fast, hundreds of times each second. Every sound starts like this. A drum skin, a guitar string and the vocal cords in your throat all vibrate.'
			],
			callout: {
				kind: 'tip',
				text: 'Put your fingers on your throat and hum. The buzz you feel is your vocal cords vibrating.'
			},
			changes: ['− Meera and the distance', '+ switch: ringing or held', '+ list of sound makers'],
			metrics: buzz('ring').metrics,
			interact: {
				kind: 'toggle',
				key: 'bell',
				label: 'Bell',
				value: 'ring',
				options: [
					{ value: 'ring', label: 'Ringing' },
					{ value: 'held', label: 'Hand on the bell' }
				]
			},
			scene: buzz('ring').scene,
			live: (v) => buzz(String(v.bell) === 'held' ? 'held' : 'ring')
		},
		{
			short: 'Zoom into the air',
			chapter: 'explore',
			title: 'The air passes on each push',
			body: [
				'Zoom right in on the air and slow everything down. The particles of air, which you met in the particle model, are shown as dots. Drag the time slider.',
				'Each time the rim moves right, it <b>squashes</b> the air next to it. Those particles push on their neighbours, which push on theirs. When the rim moves back, the air spreads out again. The bunches travel away from the bell, but the red particle only moves back and forth around its home.'
			],
			callout: {
				kind: 'warn',
				text: 'Sound is not air blowing from the bell to your ear. Each bit of air stays close to home. What travels is the push, and the energy it carries.'
			},
			changes: [
				'− the bell and the list',
				'+ zoom: the rim and the air particles',
				'+ time slider'
			],
			metrics: airMetrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 3, step: 0.25, value: 0 }]
			},
			scene: airAt(0).scene,
			live: (v) => airAt(Number(v.t))
		},
		{
			short: 'Squashed and stretched',
			chapter: 'insight',
			title: 'Compressions and rarefactions',
			body: [
				'Where the particles are squashed together is a <b>compression</b>: the air pressure there is a little higher than normal. Where they are spread out is a <b>rarefaction</b>: the pressure is a little lower.',
				'The particles move back and forth along the way the sound travels, like the slinky in the first lesson. So sound is a <b>longitudinal wave</b>: a travelling pattern of high and low pressure.'
			],
			callout: {
				kind: 'insight',
				text: 'Draw the pressure and you get a curve with crests and troughs. So sound has a wavelength (compression to compression) and a frequency (compressions arriving each second), and $v = f\\lambda$ works for it.'
			},
			changes: [
				'~ slider goes, the air stays at 3 s',
				'+ compression and rarefaction labels',
				'+ pressure graph'
			],
			metrics: airMetrics,
			scene: { entities: pattern() }
		},
		{
			short: 'The bell in a jar',
			chapter: 'predict',
			title: 'What if there is no air?',
			body: [
				'Put an electric bell inside a glass jar and switch it on. You hear it ringing. Now a pump slowly sucks the air out of the jar.'
			],
			revealBody: [
				'The ringing <b>fades away</b> until you can hardly hear it, even though you can still see the hammer hitting the bell. With no particles to push on, the vibration has nothing to pass along. Sound needs a material, called a <b>medium</b>, to travel through.'
			],
			callout: {
				kind: 'warn',
				text: 'Space is silent. Between the planets there is almost no air at all, so the loud explosions in space films could never be heard. Astronauts talk by radio, which is a kind of light and needs no air.'
			},
			changes: [
				'− the zoomed air',
				'+ bell inside a glass jar, pump',
				'~ (after you answer) the air is pumped out'
			],
			metrics: { vib: 'the bell', medium: 'air', speed: '?' },
			predict: {
				question: 'As the air is pumped out, the ringing…',
				choices: [
					{
						text: 'gets louder, because nothing is in the way',
						hint: 'The air isn’t in the way. It is what carries the sound. Who passes on the push if it’s gone?'
					},
					{
						text: 'stays the same: sound goes through anything',
						hint: 'Sound is particles pushing on particles. With no particles there is nothing to push.'
					},
					{ text: 'fades away to almost nothing', correct: true },
					{
						text: 'turns into a higher note',
						hint: 'The bell still vibrates the same number of times each second. The question is whether anything carries it to you.'
					}
				]
			},
			scene: { entities: jar(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: jar(true) },
							metrics: {
								vib: 'the bell',
								medium: 'needs a material: no sound in empty space',
								speed: '?'
							}
						}
					: {}
		},
		{
			short: 'Air, water or steel',
			chapter: 'explore',
			title: 'Sound is fastest in solids',
			body: [
				'Sound can travel through water and through solids too. Whales hear each other across an ocean, and you can hear a train coming through the rails. Switch between air, water and steel.',
				'The closer and more tightly held the particles are, the faster each push is passed on. Sound crosses 1 km of air in about 3 s, but 1 km of steel in less than <b>a fifth of a second</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Sound is not slowed down by solids because they are “harder to get through”. It is the other way round: about 343 m/s in air, about 1500 m/s in water and about 6000 m/s in steel.'
			},
			changes: ['− the jar', '+ switch: air, water or steel', '+ particles, speed and time bar'],
			metrics: materials('air').metrics,
			interact: {
				kind: 'toggle',
				key: 'stuff',
				label: 'Material',
				value: 'air',
				options: [
					{ value: 'air', label: 'Air' },
					{ value: 'water', label: 'Water' },
					{ value: 'steel', label: 'Steel' }
				]
			},
			scene: materials('air').scene,
			live: (v) => {
				const k = String(v.stuff);
				return materials(k === 'water' || k === 'steel' ? k : 'air');
			}
		},
		{
			short: 'Clock the bang',
			chapter: 'derive',
			title: 'Measuring the speed of sound',
			body: [
				'On Diwali, a cracker goes off 686 m away. You see the flash at once: light is so fast it takes about 0.000 002 s. The bang arrives <b>2.0 s later</b>. So sound covers 686 m in 2.0 s: 686 ÷ 2.0 = 343 m/s.',
				'That is why Meera heard the bell 1 s late. And now $v = f\\lambda$ works for sound: a tuning fork vibrating 256 times a second makes sound waves 343 ÷ 256 = 1.34 m long.'
			],
			callout: {
				kind: 'concept',
				text: 'Sound travels at about 343 m/s in air at 20 °C. It is a little slower in cold air and faster in warm air, but 343 m/s is the value to use.'
			},
			changes: ['− the materials', '+ flash, watcher and 686 m', '+ the working'],
			metrics: { vib: 'the cracker, then the air', medium: 'air', speed: '343 m/s' },
			scene: { entities: bang() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every sound starts with something <b>vibrating</b>.</li><li>The vibration squashes and stretches the air: <b>compressions</b> and <b>rarefactions</b> travel outward.</li><li>Sound is a <b>longitudinal</b> wave. Each particle only moves back and forth.</li><li>Sound needs a <b>medium</b>. There is no sound in empty space.</li><li>Speed: about 343 m/s in air, 1500 m/s in water, 6000 m/s in steel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what makes a sound high or low, loud or soft, and how an echo can tell you how far away a cliff is.'
			},
			changes: ['− flash and panel', '+ the air pattern and the rule'],
			metrics: {
				vib: 'the bell, then the air',
				medium: 'air, water or a solid',
				speed: '343 m/s in air'
			},
			scene: {
				entities: {
					...air(3),
					...airLabels(),
					rule: text(400, 375, 'Sound: a pressure wave that needs a material.', { size: 22 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why can’t astronauts hear an explosion in space?',
			choices: [
				{ text: 'It is too far away' },
				{
					text: 'Sound needs a material to travel through, and space is nearly empty',
					correct: true
				},
				{ text: 'Explosions are silent' },
				{ text: 'Space is too cold' }
			],
			explain: 'Sound is a vibration of particles. With no particles, there is nothing to carry it.'
		},
		{
			kind: 'choice',
			question: 'In which does sound travel fastest?',
			choices: [
				{ text: 'air' },
				{ text: 'water' },
				{ text: 'steel', correct: true },
				{ text: 'empty space' }
			],
			explain:
				'About 6000 m/s in steel, 1500 m/s in water and 343 m/s in air. In empty space it can’t travel.'
		},
		{
			kind: 'choice',
			question: 'As a sound wave passes, each air particle…',
			choices: [
				{ text: 'travels all the way to your ear' },
				{ text: 'moves back and forth about the same place', correct: true },
				{ text: 'moves up and down across the wave' },
				{ text: 'stays perfectly still' }
			],
			explain:
				'Sound is longitudinal: particles move back and forth along the wave and stay where they were.'
		}
	]
};

export default lesson;
