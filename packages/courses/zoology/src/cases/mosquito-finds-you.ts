import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 3, `mosquito-finds-you`.
 * Uses animal-behaviour (innate behaviour triggered by a sign stimulus;
 * Tinbergen's "how does it work?" question) and pathogens-and-diseases
 * (vector; female Anopheles carries Plasmodium and bites mostly from dusk
 * to dawn; Aedes carries dengue and chikungunya and bites by day; only the
 * female bites, she needs blood to make her eggs).
 *
 * Sources (checked):
 * - Only females take blood meals; the protein is used to mature eggs. Both
 *   sexes feed on nectar and other sugars for energy (Campbell; WHO).
 * - Exhaled air is about 4 % CO₂; outdoor air about 0.04 % (about 420 ppm):
 *   4 ÷ 0.04 = 100 times.
 * - Cue ranges, roughly: CO₂ plumes from about 10–50 m, visual features
 *   about 5–15 m, body heat (and humidity) within about 1 m; CO₂ makes
 *   females turn towards dark visual features and warm objects they would
 *   otherwise ignore (van Breugel et al. 2015, Current Biology 25: 2123;
 *   Cardé 2015 review). Skin odours (e.g. lactic acid and other acids) act at
 *   short range; people differ in how attractive their skin odour is
 *   (e.g. De Obaldia et al. 2022, Cell).
 * - Females fly upwind when they meet CO₂ and cast side to side when they
 *   lose the plume (Cardé 2015). Mosquitoes are weak fliers; an electric
 *   fan sharply reduced mosquito catches near a CO₂ source (Hoffmann &
 *   Miller 2002, J Am Mosq Control Assoc).
 * Built from generic shapes: the room, bed, breath puffs, flight path and
 * cue-range bars and the sleeper; the mosquito is the kit's `insect`.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const r1 = (v: number) => Math.round(v * 10) / 10;

const CO2: Tone = 'muted';
const HEAT: Tone = 'error';
const SMELL: Tone = 'result';
const SIGHT: Tone = 'blue';

// ── The bedroom ────────────────────────────────────────────────────────────
function room(): Entities {
	return {
		walls: rect(40, 60, 720, 330, { tone: 'muted', fill: 0.06, width: 2 }),
		window: rect(60, 120, 30, 120, { tone: 'blue', fill: 0.15, width: 2 }),
		winL: T(110, 100, 'open window', 15, { tone: 'blue', anchor: 'start' }),
		bed: rect(470, 290, 270, 50, { tone: 'given', fill: 0.25, width: 2 }),
		pillow: rect(690, 268, 46, 22, { tone: 'muted', fill: 0.2, width: 1.5 }),
		blanket: rect(486, 258, 196, 34, { tone: 'teal', fill: 0.3, width: 1.5 }),
		head: circle(706, 266, 17, { tone: 'given', filled: true }),
		youL: T(584, 365, 'you, asleep', 15, { tone: 'muted' }),
		mos: animal(140, 180, 'insect', { s: 0.28, tone: 'ink' })
	};
}

// ── Step 3: the breath plume and the flight ────────────────────────────────
const PUFFS: [number, number, number][] = [
	[670, 240, 10],
	[620, 228, 15],
	[560, 216, 20],
	[490, 204, 25],
	[410, 194, 30],
	[315, 186, 34]
];
function plume(): Entities {
	const e: Entities = {};
	PUFFS.forEach(([x, y, r], i) => {
		e[`p${i}`] = circle(x, y, r, { tone: CO2, filled: true, dashed: i > 2 });
	});
	// zigzag upwind along the plume
	e.path = polygon(
		[150, 190, 200, 160, 240, 210, 300, 170, 350, 215, 410, 180, 460, 210, 520, 190],
		{
			open: true,
			tone: 'ink',
			dashed: true,
			width: 2
		}
	);
	e.wind = segment(700, 120, 520, 120, { width: 2.5, tone: CO2, arrow: 'end' });
	e.windL = T(610, 98, 'air drifts this way', 15, { tone: CO2 });
	return e;
}

// ── Step 4: cue ranges (slider: distance) ──────────────────────────────────
const LX = 260;
const LW = 480;
const LMAX = 60; // metres on the scale
const lx = (m: number) => r1(LX + (Math.min(m, LMAX) / LMAX) * LW);
function cues(d: number) {
	const co2 = d <= 50;
	const sight = d <= 15;
	const close = d <= 1;
	const row = (
		p: string,
		y: number,
		from: number,
		to: number,
		label: string,
		tone: Tone,
		on: boolean
	): Entities => ({
		[`${p}b`]: rect(lx(from), y, Math.max(3, lx(to) - lx(from)), 30, {
			tone,
			fill: on ? 0.55 : 0.12,
			width: on ? 2 : 1
		}),
		[`${p}L`]: T(LX - 14, y + 15, label, 16, { anchor: 'end', tone, bold: on })
	});
	const using = close
		? 'heat, moisture and skin odour: land and bite'
		: sight
			? 'breath, plus dark shapes if there is any light'
			: co2
				? 'breath only: fly upwind'
				: 'too far: no cue yet';
	return {
		scene: {
			entities: {
				title: T(400, 50, `mosquito ${d} m from you`, 20),
				...row('c', 100, 0, 50, 'breath $\\ce{CO2}$', CO2, co2),
				...row('s', 160, 0, 15, 'sight', SIGHT, sight),
				...row('h', 220, 0, 1, 'heat, moisture', HEAT, close),
				...row('o', 280, 0, 1, 'skin odour', SMELL, close),
				ax: segment(LX, 330, LX + LW, 330, { width: 1.5, tone: 'muted' }),
				a0: T(LX, 352, '0', 14, { tone: 'muted' }),
				a15: T(lx(15), 352, '15', 14, { tone: 'muted' }),
				a50: T(lx(50), 352, '50', 14, { tone: 'muted' }),
				a60: T(lx(60), 352, '60 m', 14, { tone: 'muted' }),
				now: segment(lx(d), 84, lx(d), 334, { width: 3, tone: 'accent' }),
				use: T(400, 400, using, 17, { tone: 'accent', w: 640 })
			} as Entities
		},
		metrics: {
			dist: `${d} m`,
			cue: close ? 'heat, odour' : sight ? 'CO₂, sight' : co2 ? 'CO₂' : 'none'
		}
	};
}
const clampD = (v: unknown) => Math.max(1, Math.min(60, Math.round(Number(v) || 10)));

// ── Step 2 and 6: two mosquitoes ───────────────────────────────────────────
function who(): Entities {
	return {
		f: animal(150, 150, 'insect', { s: 0.6, tone: 'error', label: 'female: blood and nectar' }),
		m: animal(150, 330, 'insect', { s: 0.6, tone: 'muted', label: 'male: nectar only' }),
		t: table(
			330,
			90,
			[
				['', 'Anopheles', 'Aedes'],
				['carries', 'malaria', 'dengue'],
				['bites mostly', 'dusk to dawn', 'by day']
			],
			{ colW: [130, 150, 150], rowH: 50, size: 16, header: true }
		),
		note: T(545, 310, 'blood protein goes into her eggs', 17, { tone: 'error', w: 420 })
	};
}

const START = { dist: '5 m', cue: '?' };

const study: CaseStudyInput = {
	category: 'home',
	uses: ['animal-behaviour', 'pathogens-and-diseases'],
	lesson: {
		id: 'mosquito-finds-you',
		title: 'How a mosquito finds you in the dark',
		summary:
			'You switch off the light, and minutes later a whine circles your ear. A mosquito cannot see you in the dark, yet she flies straight to you: she follows your breath, then your warmth and smell.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'dist', label: 'Distance' },
			{ key: 'cue', label: 'Cue she uses' }
		],
		steps: [
			{
				short: 'Lights out',
				chapter: 'problem',
				title: 'How does she find you in a dark room?',
				body: [
					'The light is off and the window is open. A mosquito drifts in, about 5 m from your bed. Within minutes she is whining at your ear.',
					'She has tiny eyes and the room is almost dark. <b>What is she following?</b>'
				],
				changes: ['+ a dark bedroom', '+ a sleeper and a mosquito', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...room(),
						q: T(360, 180, '?', 48, { tone: 'unknown' })
					}
				}
			},
			{
				short: 'Only females',
				chapter: 'insight',
				title: 'Only she bites, and she needs the blood for eggs',
				body: [
					'From the diseases lesson: only the <b>female</b> mosquito bites. Males and females both drink nectar and plant juices for energy, but she needs the protein in a blood meal to make her eggs.',
					'Different mosquitoes keep different hours. The <i>Anopheles</i> that carry malaria bite mostly from dusk to dawn; the <i>Aedes</i> that carry dengue bite mostly by day. A night-time whine in a malaria area deserves respect.'
				],
				changes: ['− the room', '+ female and male mosquito', '+ two mosquitoes compared'],
				metrics: START,
				scene: { entities: who() }
			},
			{
				short: 'Your breath',
				chapter: 'derive',
				title: 'Your breath is a trail',
				body: [
					'Each breath you let out is about <b>4 % carbon dioxide</b>; room air is about 0.04 %. That is $4 \\div 0.04 = 100$ times more. The puffs drift away from you in the air currents as an invisible, patchy trail.',
					'When her antennae and the sense organs near her mouth meet a burst of CO₂, she turns and flies <b>upwind</b>. When she loses the trail, she zigzags sideways until she finds it again, and so moves, puff by puff, towards its source.'
				],
				changes: ['− the comparison', '+ the room again', '+ breath puffs and her zigzag path'],
				metrics: { dist: '5 m', cue: 'CO₂' },
				scene: {
					entities: {
						...room(),
						...plume(),
						co2L: T(250, 310, 'breath: about 100 times more $\\ce{CO2}$ than room air', 15, {
							tone: 'ink',
							w: 400
						})
					}
				}
			},
			{
				short: 'Closer in',
				chapter: 'explore',
				title: 'Different cues at different distances',
				body: [
					'Drag the slider to move her. Far away, only your breath reaches her: CO₂ plumes work from roughly 10–50 m. Within about 5–15 m she also steers to dark shapes, if there is any light. Within about a metre she senses your <b>body heat</b>, the moist air around your skin and its <b>odours</b>, and she lands (ranges are rough, from wind-tunnel and field studies).',
					'In a dark room, sight helps little, so breath carries her most of the way and warmth and smell finish the job.'
				],
				changes: ['− the room', '+ slider: her distance from you', '+ the range of each cue'],
				metrics: cues(10).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'd', label: 'Distance (m)', min: 1, max: 60, step: 1, value: 10 }]
				},
				scene: cues(10).scene,
				live: (v) => cues(clampD(v.d))
			},
			{
				short: 'Built in',
				chapter: 'derive',
				title: 'A built-in program with sign stimuli',
				body: [
					'A newly emerged female has never met a human, yet she does all of this the first time. Host-seeking is <b>innate</b>, triggered by simple features of the world: in the behaviour lesson’s words, <b>sign stimuli</b>. CO₂ is the first; it switches her on, so that dark shapes and warm objects she would otherwise ignore now draw her in.',
					'That answers Tinbergen’s “how does it work?” question. “What is it for?”: a female that finds blood lays eggs, so natural selection keeps the behaviour sharp.'
				],
				callout: {
					kind: 'warn',
					text: 'People often say mosquitoes are drawn to “sweet blood”. She cannot sense your blood until she bites. What differs between people is mainly breath, warmth and skin odour; some people’s skin smell attracts mosquitoes far more than others’.'
				},
				changes: ['− the slider and ranges', '+ the chain of cues, from far to near'],
				metrics: { dist: 'all distances', cue: 'CO₂ → sight → heat, odour' },
				scene: {
					entities: {
						chain: panel(
							60,
							60,
							680,
							[
								'CO₂ in the air: switch on, fly upwind (tens of metres)',
								'dark shapes: steer towards them (metres, in light)',
								'heat and moisture: close in (about a metre)',
								'skin odour: land and probe for a blood vessel'
							],
							{ title: 'Sign stimuli, far to near', size: 17, highlight: 0 }
						),
						mos: animal(140, 360, 'insect', { s: 0.4, tone: 'ink' }),
						arr: segment(220, 360, 560, 360, {
							width: 3,
							tone: 'accent',
							arrow: 'end',
							dashed: true
						}),
						you: T(640, 360, 'you', 20, { tone: 'accent' })
					}
				}
			},
			{
				short: 'Why it matters',
				chapter: 'insight',
				title: 'A program that spreads disease',
				body: [
					'Because she feeds on blood, the female is a <b>vector</b>: she can pick up a pathogen from one person and pass it to the next. A female <i>Anopheles</i> that has fed on someone with malaria can, after the parasite develops in her, inject <i>Plasmodium</i> with her saliva. <i>Aedes</i> spreads the dengue virus the same way.',
					'Nets work because the cues still lead her to you but the mesh stops her. A fan helps too: mosquitoes are weak fliers, and moving air scatters the breath trail she follows.'
				],
				changes: ['− the chain', '+ the bedroom with a net over the bed'],
				metrics: { dist: 'at the net', cue: 'heat, odour' },
				scene: {
					entities: {
						...room(),
						net: polygon([460, 340, 470, 200, 740, 200, 750, 340], {
							tone: 'teal',
							fill: 0.06,
							width: 2,
							dashed: true
						}),
						netL: T(605, 180, 'net: the cues pass, she cannot', 15, { tone: 'teal' }),
						vec: T(260, 330, 'a vector: carries the pathogen', 16, { tone: 'error' })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Only the <b>female</b> bites: blood protein for her eggs.</li><li>She follows your breath (about 100 times more CO₂ than air) upwind, then sight, then <b>heat</b>, moisture and <b>skin odour</b> close up.</li><li>The search is <b>innate</b>, run by <b>sign stimuli</b>.</li><li>As a <b>vector</b>, <i>Anopheles</i> spreads malaria (mostly at night), <i>Aedes</i> dengue (mostly by day).</li><li>Zoology used: instinct and learning; pathogens and the diseases they cause.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'See a doctor promptly for a fever after mosquito bites in an area with malaria or dengue: a blood test tells them apart, and both are treated best early.'
				},
				changes: ['− the net', '+ the rules'],
				metrics: { dist: '5 m → 0', cue: 'CO₂ → sight → heat, odour' },
				scene: {
					entities: {
						...room(),
						...plume(),
						rules: panel(
							140,
							260,
							300,
							['far: breath $\\ce{CO2}$', 'near: heat and odour', 'innate: sign stimuli'],
							{ title: 'How she finds you', size: 16 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'Breath you let out is about 4 % carbon dioxide; room air about 0.04 %. How many times more CO₂ is in your breath?',
				answer: 100,
				tolerance: 0,
				explain: '4 ÷ 0.04 = 100, which is why each breath leaves a strong trail.'
			},
			{
				kind: 'choice',
				question: 'A mosquito lands on your arm in a dark room. What cues guided its last metre?',
				choices: [
					{ text: 'Your blood sugar' },
					{ text: 'Your body heat, the moist air around you and your skin odour', correct: true },
					{ text: 'Only the carbon dioxide you breathed out' },
					{ text: 'The colour of your clothes' }
				],
				explain:
					'Close in, heat, moisture and skin odour take over from the CO₂ trail that brought her across the room.'
			},
			{
				kind: 'choice',
				question: 'Why do only female mosquitoes bite?',
				choices: [
					{ text: 'Males have no mouthparts at all' },
					{ text: 'Males feed only on other insects' },
					{ text: 'Only females carry the malaria parasite from birth' },
					{ text: 'Females need the protein in blood to make their eggs', correct: true }
				],
				explain:
					'Both sexes take nectar for energy; only the female needs a blood meal, for the protein to mature her eggs.'
			}
		]
	}
};

export default study;
