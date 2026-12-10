import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-waves-sound-light/12-electromagnetic-spectrum.md
 * No physics kit yet: the spectrum strip is a row of rects, waves are open
 * polygons sampled along a sine, thermometers are rects with a counter bulb.
 * c = 3.00 × 10⁸ m/s. FM 98.3 MHz → 3.05 m; oven 2.45 GHz → 0.122 m = 12.2 cm.
 */

type Entities = Record<string, Entity>;

const C_TEX = '$3.00 \\times 10^8$ m/s';
const UNKNOWN = { kind: '?', speed: '?', wl: '?', freq: '?' };

// ── The six visible colours, violet to red ─────────────────────────────────
const RAINBOW: Tone[] = ['unknown', 'blue', 'result', 'given', 'accent', 'error'];

// ── Steps 1–2: Herschel's thermometers ─────────────────────────────────────
const THERMO = [
	{ x: 210, label: 'in blue', rise: 22, says: 'a little' },
	{ x: 450, label: 'in red', rise: 50, says: 'more' },
	{ x: 530, label: 'past red', rise: 80, says: 'the most' }
];
const BULB_Y = 305;
const ROOM_TOP = 250;

function herschel(revealed: boolean): Entities {
	const out: Entities = {
		q: text(400, 45, 'Which thermometer warms up the most?', { size: 22, tone: 'unknown' })
	};
	RAINBOW.forEach((t, i) => {
		out[`w${i}`] = rect(120 + 60 * i, 280, 60, 50, { tone: t, fill: 0.75, width: 1 });
	});
	out.dark = rect(480, 280, 200, 50, { tone: 'muted', fill: 0.08, dashed: true, width: 1.5 });
	out.darkL = revealed
		? text(615, 305, 'infrared', { size: 16, tone: 'error' })
		: text(615, 305, 'no colour', { size: 15, tone: 'muted', bold: false });
	out.vL = text(150, 350, 'violet', { size: 15, tone: 'unknown' });
	out.rL = text(450, 350, 'red', { size: 15, tone: 'error' });
	THERMO.forEach((th, i) => {
		const top = revealed ? ROOM_TOP - th.rise : ROOM_TOP;
		out[`tube${i}`] = rect(th.x - 8, 110, 16, BULB_Y - 110, { tone: 'muted', fill: 0.05 });
		out[`col${i}`] = rect(th.x - 3, top, 6, BULB_Y - top, { tone: 'error', fill: 0.9, width: 1 });
		out[`bulb${i}`] = counter(th.x, BULB_Y, { r: 13, tone: 'error' });
		out[`tl${i}`] = text(th.x, 395, th.label, { size: 16 });
		if (revealed)
			out[`say${i}`] = text(th.x, 88, th.says, {
				size: 15,
				tone: i === 2 ? 'error' : 'ink',
				bold: i === 2
			});
	});
	return out;
}

// ── Step 3 onwards: the spectrum strip ─────────────────────────────────────
interface Kind {
	name: string;
	tone: Tone;
	example: string;
	wl: string;
	freq: string;
	/** Drawn wavelength, scene units (not to scale). */
	drawWl: number;
}
const KINDS: Kind[] = [
	{
		name: 'radio',
		tone: 'muted',
		example: 'FM radio',
		wl: '3 m',
		freq: '$1.0 \\times 10^8$ Hz',
		drawWl: 340
	},
	{
		name: 'microwaves',
		tone: 'teal',
		example: 'satellite TV dish',
		wl: '2.5 cm',
		freq: '$1.2 \\times 10^{10}$ Hz',
		drawWl: 200
	},
	{
		name: 'infrared',
		tone: 'error',
		example: 'TV remote',
		wl: '940 nm',
		freq: '$3.2 \\times 10^{14}$ Hz',
		drawWl: 110
	},
	{
		name: 'visible',
		tone: 'result',
		example: 'green light',
		wl: '550 nm',
		freq: '$5.5 \\times 10^{14}$ Hz',
		drawWl: 60
	},
	{
		name: 'ultraviolet',
		tone: 'unknown',
		example: 'sunburn',
		wl: '300 nm',
		freq: '$1.0 \\times 10^{15}$ Hz',
		drawWl: 32
	},
	{
		name: 'X-rays',
		tone: 'blue',
		example: 'bone X-ray',
		wl: '0.1 nm',
		freq: '$3.0 \\times 10^{18}$ Hz',
		drawWl: 16
	},
	{
		name: 'gamma',
		tone: 'ink',
		example: 'radioactive atoms',
		wl: '0.001 nm',
		freq: '$3.0 \\times 10^{20}$ Hz',
		drawWl: 9
	}
];

/** Seven bands with names; `pick` is shaded (−1 for none). */
function strip(pick: number, arrows = true): Entities {
	const out: Entities = {};
	KINDS.forEach((k, i) => {
		const x = 50 + 100 * i;
		out[`band${i}`] = rect(x, 90, 100, 50, {
			tone: i === pick ? 'accent' : 'muted',
			fill: i === pick ? 0.45 : 0.08,
			width: i === pick ? 3 : 1.5
		});
		out[`bandL${i}`] = text(x + 50, 158, k.name, {
			size: 15,
			tone: i === pick ? 'accent' : 'ink',
			bold: i === pick
		});
	});
	RAINBOW.forEach((t, j) => {
		out[`vis${j}`] = rect(358 + 14 * j, 96, 14, 38, { tone: t, fill: 0.8, width: 0.5 });
	});
	if (arrows) {
		out.longL = text(55, 190, '← longer waves, lower frequency', {
			size: 14,
			tone: 'muted',
			anchor: 'start'
		});
		out.shortL = text(745, 190, 'shorter waves, higher frequency →', {
			size: 14,
			tone: 'muted',
			anchor: 'end'
		});
	}
	return out;
}

/** Sine wave from x0 to x1 about y, as an open polygon. */
function sine(x0: number, x1: number, y: number, wl: number, amp: number, tone: Tone) {
	const pts: number[] = [];
	const step = Math.max(0.5, Math.min(4, wl / 16));
	for (let x = x0; x <= x1 + 1e-6; x += step)
		pts.push(x, y - amp * Math.sin((2 * Math.PI * (x - x0)) / wl));
	return polygon(pts, { open: true, tone, width: 2.5 });
}

function family(i: number) {
	const k = KINDS[i]!;
	const out: Entities = {
		...strip(i),
		wave: sine(60, 740, 260, k.drawWl, 32, k.tone),
		waveL: text(740, 310, 'drawn wavelengths not to scale', {
			size: 14,
			tone: 'muted',
			anchor: 'end',
			bold: false
		}),
		ex: text(400, 350, `${k.name}: ${k.example}`, {
			size: 20,
			tone: k.tone === 'ink' ? 'ink' : k.tone
		}),
		vals: text(400, 390, `λ = ${k.wl},   f = ${k.freq}`, { size: 18 })
	};
	return {
		scene: { entities: out },
		metrics: { kind: k.name, speed: '?', wl: k.wl, freq: k.freq }
	};
}

// ── Step 4: c = fλ ──────────────────────────────────────────────────────────
function fm(): Entities {
	return {
		...strip(0),
		work: panel(
			160,
			220,
			480,
			[
				'FM station: $f = 98.3$ MHz $= 98.3 \\times 10^6$ Hz',
				'$\\lambda = c \\div f$',
				'$= 3.00 \\times 10^8 \\div 98.3 \\times 10^6$',
				'$\\lambda = 3.05$ m'
			],
			{ title: 'Use $c = f\\lambda$', size: 18, highlight: 3 }
		)
	};
}

// ── Step 5: the microwave oven ──────────────────────────────────────────────
function oven(revealed: boolean): Entities {
	const lines = revealed
		? [
				'$f = 2.45$ GHz $= 2.45 \\times 10^9$ Hz',
				'$\\lambda = c \\div f$',
				'$= 3.00 \\times 10^8 \\div 2.45 \\times 10^9$',
				'$\\lambda = 0.122$ m $= 12.2$ cm'
			]
		: ['$f = 2.45$ GHz $= 2.45 \\times 10^9$ Hz', '$\\lambda = c \\div f$', '$\\lambda = ?$'];
	return {
		...strip(1, false),
		body: rect(70, 210, 300, 180, { tone: 'muted', fill: 0.12, width: 2.5 }),
		door: rect(90, 230, 190, 140, { tone: 'blue', fill: 0.1, width: 2 }),
		inside: sine(105, 265, 300, 80, 20, 'teal'),
		knob1: counter(325, 260, { r: 12, tone: 'muted' }),
		knob2: counter(325, 310, { r: 12, tone: 'muted' }),
		ovenL: text(220, 412, 'microwave oven', { size: 16 }),
		work: panel(410, 220, 360, lines, {
			title: 'Your turn',
			size: 17,
			highlight: revealed ? 3 : 2
		})
	};
}

// ── Step 6: radio is not sound ──────────────────────────────────────────────
function lanes(): Entities {
	const out: Entities = {
		speaker: polygon([60, 115, 80, 115, 110, 90, 110, 170, 80, 145, 60, 145], {
			tone: 'ink',
			fill: 0.3
		}),
		mast: polygon([90, 230, 60, 350, 120, 350], { tone: 'ink', fill: 0, width: 2.5 }),
		mastBar1: segment(78, 280, 102, 280, { width: 2 }),
		mastBar2: segment(70, 315, 110, 315, { width: 2 }),
		mastTop: counter(90, 226, { r: 6, tone: 'error' }),
		radio: sine(150, 520, 290, 70, 28, 'teal'),
		soundL: text(545, 115, 'sound: 343 m/s', { size: 18, anchor: 'start' }),
		soundL2: text(545, 145, 'needs air', { size: 16, tone: 'muted', anchor: 'start', bold: false }),
		radioL: text(545, 275, `radio: ${C_TEX}`, { size: 18, anchor: 'start', tone: 'teal' }),
		radioL2: text(545, 305, 'crosses empty space', {
			size: 16,
			tone: 'muted',
			anchor: 'start',
			bold: false
		}),
		moon: text(400, 405, 'Moon to Earth: radio 1.28 s · sound never', { size: 18 })
	};
	// Sound: lines bunched and spread (a longitudinal wave).
	for (let i = 0; i <= 24; i++) {
		const x0 = 150 + 15 * i;
		const x = x0 + 6 * Math.sin((2 * Math.PI * (x0 - 150)) / 90);
		out[`s${i}`] = segment(x, 100, x, 160, { width: 2, tone: 'ink' });
	}
	return out;
}

// ── Step 7: uses and dangers ────────────────────────────────────────────────
const uses = table(
	25,
	30,
	[
		['Kind', 'Used for', 'Take care'],
		['Radio', 'FM radio, TV, walkie-talkies', 'safe at everyday strengths'],
		['Microwaves', 'ovens, Wi-Fi, phones, satellite TV', 'heats water, so it can burn'],
		['Infrared', 'TV remotes, heaters, night cameras', 'too much burns the skin'],
		['Visible', 'seeing, cameras, optical fibres', 'very bright light hurts eyes'],
		['Ultraviolet', 'checking banknotes, killing germs', 'sunburn, eye damage'],
		['X-rays', 'bone pictures, airport bag checks', 'damages cells: small doses'],
		['Gamma rays', 'cancer treatment, sterilising', 'damages cells: lead shields']
	],
	{ colW: [140, 320, 290], rowH: 42, header: true, size: 15 }
);

const lesson: LessonInput = {
	id: 'electromagnetic-spectrum',
	title: 'The electromagnetic spectrum: radio to gamma',
	summary:
		'A thermometer placed where there is no colour at all warms up the most. Follow that clue to a whole family of invisible light, from radio waves to gamma rays.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['wave-speed', 'dispersion-and-colour'],
	metrics: [
		{ key: 'kind', label: 'Kind of wave' },
		{ key: 'speed', label: 'Speed in space' },
		{ key: 'wl', label: 'Wavelength λ' },
		{ key: 'freq', label: 'Frequency f' }
	],
	goals: [
		{ text: 'Find invisible light past the red end of the spectrum: infrared', step: 2 },
		{ text: 'Name the seven parts of the electromagnetic spectrum in order', step: 3 },
		{ text: 'Use $c = f\\lambda$ to link wavelength and frequency', step: 4 },
		{ text: 'Tell radio waves apart from sound waves', step: 6 },
		{ text: 'Give a use and a danger for each part of the spectrum', step: 7 }
	],
	steps: [
		{
			short: 'Past the red end',
			chapter: 'problem',
			title: 'Is there anything past the red?',
			body: [
				'In 1800 the astronomer William Herschel spread sunlight into its colours with a prism. He put thermometers in the colours to measure how much each one warmed them.',
				'As a check, he put one more thermometer just past the red end, where there was no colour at all. <b>Which thermometer warms up the most?</b>'
			],
			changes: ['+ strip of colours on a wall', '+ dark patch past red', '+ three thermometers'],
			metrics: UNKNOWN,
			scene: { entities: herschel(false) }
		},
		{
			short: 'Which one warms most?',
			chapter: 'predict',
			title: 'Which thermometer warms up the most?',
			body: ['The sunlight falls on the wall for a few minutes. Which thermometer rises the most?'],
			revealBody: [
				'The thermometer <b>past red</b> warms the most. Something you can’t see is falling there and carrying energy: light whose waves are longer than red’s. It is called <b>infrared</b>, meaning “below red”. Your eyes can’t see it, but your skin feels it as warmth.'
			],
			callout: {
				kind: 'insight',
				text: 'You have met infrared before: it is the warmth you feel from a fire or a cup of tea without touching it.'
			},
			changes: [
				'~ the question',
				'~ (after you answer) the thermometers rise',
				'~ (after you answer) the dark patch is named infrared'
			],
			metrics: UNKNOWN,
			predict: {
				question: 'Which thermometer warms up the most?',
				choices: [
					{
						text: 'the one in blue',
						hint: 'Blue light warms it a little, but red warms it more. And one thermometer rises even more than that.'
					},
					{
						text: 'the one in red',
						hint: 'Red warms it more than blue does. But one rises even more, where you see no colour at all.'
					},
					{ text: 'the one past red, where you see no colour', correct: true },
					{
						text: 'none of them: they all stay the same',
						hint: 'Light carries energy, like the sunshine that warms you on a winter morning. The thermometers soak it up and warm.'
					}
				]
			},
			scene: { entities: herschel(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: herschel(true) },
							metrics: { ...UNKNOWN, kind: 'infrared, past red' }
						}
					: {}
		},
		{
			short: 'The whole family',
			chapter: 'explore',
			title: 'Seven kinds of light, one family',
			body: [
				'Infrared is not alone. Past violet there is <b>ultraviolet</b>, “beyond violet”. With radio waves, microwaves, X-rays and gamma rays they make one family: the <b>electromagnetic spectrum</b>. Drag the slider through it.',
				'They are all the same kind of wave as light. Only the wavelength changes: radio waves can be metres long, gamma rays smaller than an atom. A nanometre (nm) is a billionth of a metre, $10^{-9}$ m.'
			],
			callout: {
				kind: 'concept',
				text: 'Visible light, from 400 nm (violet) to 700 nm (red), is a tiny slice of the family: the only part your eyes can see.'
			},
			changes: [
				'− wall and thermometers',
				'+ the seven kinds in a strip',
				'+ a wave that shortens',
				'+ slider'
			],
			metrics: family(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'k', label: 'Kind (radio → gamma)', min: 0, max: 6, step: 1, value: 2 }]
			},
			scene: family(2).scene,
			live: (v) => {
				const k = Math.round(Number(v.k));
				return family(Number.isFinite(k) ? Math.max(0, Math.min(6, k)) : 2);
			}
		},
		{
			short: 'Same speed for all',
			chapter: 'derive',
			title: 'Why shorter waves come more often',
			body: [
				'Every kind in the family travels through empty space at the same speed, the speed of light: $c = 3.00 \\times 10^8$ m/s, or 300 000 km/s. So the wave equation $v = f\\lambda$ becomes <b>$c = f\\lambda$</b>.',
				'The speed is fixed, so a shorter wavelength must come with a higher frequency. Halve the wavelength and twice as many waves pass each second. For a radio station at 98.3 MHz (1 MHz, a megahertz, is a million hertz), each wave is 3.05 m long.'
			],
			callout: {
				kind: 'tip',
				text: 'Check it: $98.3 \\times 10^6\\ \\text{Hz} \\times 3.05\\ \\text{m} = 3.00 \\times 10^8$ m/s. Hz × m is “per second” × metres: m/s.'
			},
			changes: ['− the wave and the example', '+ worked example for an FM station'],
			metrics: { kind: 'radio', speed: C_TEX, wl: '3.05 m', freq: '98.3 MHz' },
			scene: { entities: fm() }
		},
		{
			short: 'A microwave oven',
			chapter: 'technique',
			title: 'How long are the waves in a microwave oven?',
			body: [
				'A microwave oven fills its box with microwaves at 2.45 GHz. One gigahertz (GHz) is a thousand million hertz, $10^9$ Hz. Use $\\lambda = c \\div f$ to find the wavelength.'
			],
			revealBody: [
				'$\\lambda = 3.00 \\times 10^8 \\div 2.45 \\times 10^9 = 0.122$ m, about <b>12 cm</b>: roughly the width of your hand. The oven’s metal walls and the mesh in the door keep the waves inside.'
			],
			changes: ['− FM working', '+ microwave oven', '+ your-turn panel'],
			metrics: { kind: 'microwaves', speed: C_TEX, wl: '?', freq: '$2.45 \\times 10^9$ Hz' },
			interact: {
				kind: 'input',
				prompt: 'The waves in the oven are … cm long.',
				answer: 12.24,
				tolerance: 0.3,
				hints: [
					{ values: [0.12, 0.122], text: 'That is in metres. There are 100 cm in a metre.' },
					{
						values: [1.22, 122],
						text: 'Check the powers of ten: $10^8 \\div 10^9 = 10^{-1}$, so the answer in metres is about 0.1.'
					}
				],
				otherHint:
					'Work out $3.00 \\times 10^8 \\div (2.45 \\times 10^9)$ to get metres, then multiply by 100 for centimetres.'
			},
			scene: { entities: oven(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: oven(true) },
							metrics: {
								kind: 'microwaves',
								speed: C_TEX,
								wl: '12.2 cm',
								freq: '$2.45 \\times 10^9$ Hz'
							}
						}
					: {}
		},
		{
			short: 'Radio is not sound',
			chapter: 'insight',
			title: 'Radio waves are not sound waves',
			body: [
				'Radio waves are part of the light family, not sound. A radio set catches them, and its loudspeaker turns the message they carry into sound.',
				'Sound needs air and moves at 343 m/s. Radio waves need nothing and move at $3.00 \\times 10^8$ m/s, about 875 000 times faster. Radio signals from the Moon, 384 000 km away, reach Earth in 1.28 s. That is how India talked to Chandrayaan-3.'
			],
			callout: {
				kind: 'warn',
				text: 'Radio waves are not a kind of sound. You can’t hear them, and they cross empty space, where sound can’t go at all.'
			},
			changes: ['− strip and oven', '+ sound lane', '+ radio lane'],
			metrics: {
				kind: 'radio, not sound',
				speed: `${C_TEX} (sound: 343 m/s)`,
				wl: '3.05 m',
				freq: '98.3 MHz'
			},
			scene: { entities: lanes() }
		},
		{
			short: 'Uses and dangers',
			chapter: 'insight',
			title: 'What each kind is used for, and when to take care',
			body: [
				'Each part of the family has its uses. The higher the frequency, the more energy the wave can deliver to one tiny spot.',
				'Radio waves, microwaves, infrared and visible light can warm things, but they can’t break up the molecules in your cells. <b>Ultraviolet, X-rays and gamma rays can.</b> That is why you wear sunscreen, and why the person taking your X-ray steps behind a screen.'
			],
			callout: {
				kind: 'tip',
				text: 'Sunscreen blocks ultraviolet. Window glass blocks much of it too, which is why you rarely get sunburnt indoors.'
			},
			changes: ['− lanes', '+ table of uses and dangers'],
			metrics: {
				kind: 'all seven',
				speed: C_TEX,
				wl: 'metres (radio) to under 0.01 nm (gamma)',
				freq: 'low (radio) to high (gamma)'
			},
			scene: {
				entities: {
					uses,
					rule: text(400, 405, 'higher frequency → more energy to one tiny spot', { size: 18 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Past red is invisible <b>infrared</b>; past violet is <b>ultraviolet</b>.</li><li>The <b>electromagnetic spectrum</b>, longest waves first: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays.</li><li>All travel through empty space at $c = 3.00 \\times 10^8$ m/s, so <b>$c = f\\lambda$</b>: shorter waves have higher frequencies.</li><li>Radio waves are not sound: they need no air and travel about 875 000 times faster.</li><li>Ultraviolet, X-rays and gamma rays can damage cells; the lower frequencies can only warm.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: electricity and magnetism. Later you will find out what is waving in an electromagnetic wave.'
			},
			changes: ['− table', '+ the strip and the rule'],
			metrics: {
				kind: 'radio to gamma',
				speed: C_TEX,
				wl: 'metres to under 0.01 nm',
				freq: '$c \\div \\lambda$'
			},
			scene: {
				entities: {
					...strip(-1),
					law: text(400, 270, '$c = f\\lambda$', { size: 40 }),
					all: text(400, 345, `every kind: $c = 3.00 \\times 10^8$ m/s in empty space`, {
						size: 20
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which list goes from the longest waves to the shortest?',
			choices: [
				{ text: 'radio, microwaves, infrared, visible', correct: true },
				{ text: 'visible, infrared, microwaves, radio' },
				{ text: 'X-rays, ultraviolet, visible, radio' },
				{ text: 'microwaves, radio, visible, infrared' }
			],
			explain: 'The spectrum runs radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma.'
		},
		{
			kind: 'choice',
			question: 'A satellite sends TV signals to Earth across empty space. Which can carry them?',
			choices: [
				{ text: 'sound waves' },
				{ text: 'radio waves', correct: true },
				{ text: 'water waves' },
				{ text: 'none: nothing crosses empty space' }
			],
			explain:
				'Radio waves are electromagnetic and need no material. Sound can’t cross empty space.'
		}
	]
};

export default lesson;
