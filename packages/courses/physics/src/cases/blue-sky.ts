import type { Entity, Tone } from '@dfs/engine';
import { arc, chart, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/blue-sky.md
 * No physics kit yet: skies are rects (noon and sunset side by side), the
 * Sun a counter, waves open polygons (0.5 scene units per nanometre), the
 * air molecule a small counter with scattered light as arrowed segments.
 * Step 6 draws the Earth and the top of the air as arcs of circles centred
 * far below the stage (the air drawn far thicker than real, and labelled so).
 *
 * Numbers (checked with python3): scattering ∝ 1/λ⁴, so relative to red
 * (700 nm) it is (700/λ)⁴: orange 600 nm 1.85, yellow 580 nm 2.12, green
 * 530 nm 3.04, blue 450 nm 5.86 (700/450 = 1.556, squared 2.42), violet
 * 400 nm 9.38. f = c/λ: red 4.29 × 10¹⁴ Hz, blue 6.67 × 10¹⁴ Hz. Sun on the
 * horizon: sunlight crosses about 38 times as much air as from overhead
 * (the standard air-mass figure at the horizon).
 */

type Entities = Record<string, Entity>;

const C = 3.0e8;
const ratio = (nm: number) => (700 / nm) ** 4;
const freq = (nm: number) => C / (nm * 1e-9) / 1e14;
const r2 = (v: number) => String(Math.round(v * 100) / 100);

/** Rough colour of a wavelength (nm). */
function toneOf(nm: number): Tone {
	if (nm < 430) return 'unknown';
	if (nm < 495) return 'blue';
	if (nm < 570) return 'result';
	if (nm < 590) return 'given';
	if (nm < 625) return 'accent';
	return 'error';
}
function colourName(nm: number): string {
	return (
		{ unknown: 'violet', blue: 'blue', result: 'green', given: 'yellow', accent: 'orange' }[
			toneOf(nm) as string
		] ?? 'red'
	);
}

/** A wave of wavelength nm from x0 to x1 about the line y (0.5 units per nm). */
function wave(nm: number, x0: number, x1: number, y: number, amp: number, tone: Tone) {
	const lam = nm * 0.5;
	const pts: number[] = [];
	for (let x = x0; x <= x1 + 0.01; x += 4)
		pts.push(x, y - amp * Math.sin((2 * Math.PI * (x - x0)) / lam));
	return polygon(pts, { open: true, tone, width: 3 });
}

// ── Steps 1 and 7: noon and sunset ──────────────────────────────────────────
function skies(labels: [string, string], tones: [Tone, Tone]): Entities {
	return {
		noon: rect(40, 80, 340, 210, { tone: 'blue', fill: 0.35, width: 1.5 }),
		noonG: rect(40, 290, 340, 40, { tone: 'teal', fill: 0.4, width: 1.5 }),
		noonSun: counter(210, 140, { r: 24, tone: 'given' }),
		noonT: text(210, 56, 'Noon', { size: 18 }),
		set: rect(420, 80, 340, 210, { tone: 'accent', fill: 0.3, width: 1.5 }),
		setG: rect(420, 290, 340, 40, { tone: 'teal', fill: 0.4, width: 1.5 }),
		setSun: counter(590, 262, { r: 24, tone: 'error' }),
		setT: text(590, 56, 'Sunset', { size: 18 }),
		noonL: text(210, 362, labels[0], { size: 17, tone: tones[0] }),
		setL: text(590, 362, labels[1], { size: 17, tone: tones[1] })
	};
}

// ── Step 2: two waves ───────────────────────────────────────────────────────
function twoWaves(): Entities {
	return {
		blueW: wave(450, 60, 740, 110, 32, 'blue'),
		blueL: text(60, 58, 'blue: $\\lambda = 450$ nm', { size: 17, tone: 'blue', anchor: 'start' }),
		redW: wave(700, 60, 740, 230, 32, 'error'),
		redL: text(60, 178, 'red: $\\lambda = 700$ nm', { size: 17, tone: 'error', anchor: 'start' }),
		calc: panel(
			150,
			290,
			500,
			[
				'blue: $f = 3.00 \\times 10^8 \\div 450 \\times 10^{-9} = 6.67 \\times 10^{14}$ Hz',
				'red: $f = 3.00 \\times 10^8 \\div 700 \\times 10^{-9} = 4.29 \\times 10^{14}$ Hz'
			],
			{ title: '$f = c \\div \\lambda$', size: 17, lineH: 36 }
		)
	};
}

// ── Step 3: one air molecule ────────────────────────────────────────────────
const MOL: [number, number] = [400, 225];
const DIRS: [number, number][] = [
	[0, -1],
	[0.71, -0.71],
	[-0.71, -0.71],
	[0, 1],
	[0.71, 0.71],
	[-0.71, 0.71]
];
function molecule(revealed: boolean): Entities {
	const out: Entities = {
		beam: segment(40, 225, 385, 225, { tone: 'ink', width: 5 }),
		beamL: text(60, 200, 'sunlight: all colours', { size: 16, anchor: 'start' }),
		mol: counter(MOL[0], MOL[1], { r: 10, tone: 'teal' }),
		molL: text(330, 255, 'air molecule', { size: 15, tone: 'teal', anchor: 'end' }),
		on: segment(415, 225, 760, 225, { tone: revealed ? 'accent' : 'ink', width: 4, arrow: 'end' }),
		onL: text(760, 200, revealed ? 'carries on: less blue' : 'carries on', {
			size: 16,
			anchor: 'end',
			tone: revealed ? 'accent' : 'ink'
		})
	};
	DIRS.forEach(([dx, dy], i) => {
		const px = -dy * 6;
		const py = dx * 6;
		const s = MOL[0] + dx * 18;
		const t = MOL[1] + dy * 18;
		if (revealed) {
			const lb = 130;
			const lr = lb / ratio(450);
			out[`b${i}`] = segment(s + px, t + py, s + px + dx * lb, t + py + dy * lb, {
				tone: 'blue',
				width: 3,
				arrow: 'end'
			});
			out[`r${i}`] = segment(s - px, t - py, s - px + dx * (lr + 8), t - py + dy * (lr + 8), {
				tone: 'error',
				width: 3,
				arrow: 'end'
			});
		} else {
			out[`b${i}`] = segment(s, t, s + dx * 90, t + dy * 90, {
				tone: 'muted',
				width: 2,
				dashed: true,
				arrow: 'end'
			});
		}
	});
	out.q = revealed
		? text(560, 80, 'blue: 5.9 × red', { size: 18, tone: 'blue', anchor: 'start' })
		: text(560, 80, 'which colour most?', { size: 18, tone: 'unknown', anchor: 'start' });
	return out;
}

// ── Step 4: all six colours ─────────────────────────────────────────────────
const SIX = [700, 600, 580, 530, 450, 400];
function sixBars(): Entities {
	return {
		bars: chart(
			60,
			80,
			380,
			290,
			SIX.map((nm) => `${nm}`),
			[SIX.map((nm) => Math.round(ratio(nm) * 10) / 10)],
			{
				catTones: SIX.map(toneOf),
				max: 10,
				ticks: 2,
				values: true,
				yLabel: 'scattered (red = 1)'
			}
		),
		nmL: text(250, 412, 'wavelength (nm)', { size: 15, tone: 'muted' }),
		calc: panel(
			480,
			80,
			290,
			[
				'$700 \\div 450 = 1.556$',
				'$1.556^2 = 2.42$',
				'$2.42^2 = 5.86$',
				'blue: about $5.9\\times$ red'
			],
			{ title: '$(700 \\div 450)^4$', size: 17, highlight: 3 }
		)
	};
}

// ── Step 5: choose a wavelength ─────────────────────────────────────────────
function pick(nm: number) {
	const t = toneOf(nm);
	const k = ratio(nm);
	return {
		scene: {
			entities: {
				refW: wave(700, 40, 420, 130, 28, 'error'),
				refL: text(40, 80, 'red, 700 nm', { size: 16, tone: 'error', anchor: 'start' }),
				youW: wave(nm, 40, 420, 270, 28, t),
				youL: text(40, 220, `${colourName(nm)}, ${nm} nm`, {
					size: 16,
					tone: t,
					anchor: 'start'
				}),
				fL: text(40, 340, `$f = c \\div \\lambda = ${freq(nm).toFixed(2)} \\times 10^{14}$ Hz`, {
					size: 16,
					anchor: 'start'
				}),
				cmp: chart(530, 90, 220, 270, ['red', `${nm} nm`], [[1, Math.round(k * 100) / 100]], {
					catTones: ['error', t],
					max: 10,
					ticks: 2,
					values: true,
					yLabel: 'scattered (red = 1)'
				})
			}
		},
		metrics: {
			lam: `${nm} nm`,
			f: `${freq(nm).toFixed(2)} × 10¹⁴ Hz`,
			scat: `${r2(k)} × red`
		}
	};
}

// ── Step 6: the long path at sunset ─────────────────────────────────────────
function sunset(): Entities {
	return {
		earth: arc(400, 1300, 1000, 67.7, 112.3, { tone: 'teal' }),
		air: arc(400, 1300, 1080, 69.4, 110.6, { tone: 'blue', dashed: true }),
		airL: text(30, 222, 'top of the air', { size: 15, tone: 'blue', anchor: 'start' }),
		you: counter(400, 284, { style: 'person', r: 16, tone: 'teal' }),
		noonR: segment(400, 40, 400, 258, { tone: 'given', width: 4, arrow: 'end' }),
		noonL: text(414, 120, 'noon: short path through air', { size: 16, anchor: 'start' }),
		setA: segment(775, 280, 600, 280, { tone: 'given', width: 4 }),
		setB: segment(600, 280, 425, 280, { tone: 'error', width: 4, arrow: 'end' }),
		setL: text(560, 185, 'sunset: about 38 times as much air', { size: 16 }),
		s1: segment(720, 276, 712, 248, { tone: 'blue', width: 3, arrow: 'end' }),
		s2: segment(650, 276, 642, 248, { tone: 'blue', width: 3, arrow: 'end' }),
		sL: text(690, 222, 'blue scattered away', { size: 15, tone: 'blue' }),
		note: text(30, 412, 'air drawn far thicker than real', {
			size: 14,
			tone: 'muted',
			anchor: 'start',
			bold: false
		})
	};
}

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['electromagnetic-spectrum', 'wave-speed'],
	lesson: {
		id: 'blue-sky',
		title: 'Why the sky is blue and sunsets are red',
		summary:
			'The same white sunlight makes a blue sky at noon and a red Sun at sunset. Find the one rule about wavelength that explains both.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'lam', label: 'Wavelength' },
			{ key: 'f', label: 'Frequency' },
			{ key: 'scat', label: 'Scattered' }
		],
		steps: [
			{
				short: 'Blue sky, red Sun',
				chapter: 'problem',
				title: 'Why is the sky blue, and the sunset red?',
				body: [
					'At noon the sky is <b>blue</b>. At sunset the same Sun looks orange-red and the sky near it glows red.',
					'It is the same white sunlight shining through the same air. So where does the blue come from, and where does it go at sunset?'
				],
				changes: ['+ the sky at noon', '+ the sky at sunset'],
				metrics: { lam: '?', f: '?', scat: '?' },
				scene: { entities: skies(['blue sky: why?', 'red Sun: why?'], ['unknown', 'unknown']) }
			},
			{
				short: 'Colours are waves',
				chapter: 'derive',
				title: 'Each colour is a different wavelength',
				body: [
					'Visible light is one part of the <b>electromagnetic spectrum</b>. White sunlight is a mix of colours, and each colour is a wave with its own wavelength $\\lambda$, the distance from one crest to the next.',
					'Blue light has a wavelength of about 450 nm (a nanometre is a billionth of a metre), red about 700 nm. All travel at $c$, so from $c = f\\lambda$, the shorter blue waves come more often: they have the higher frequency.'
				],
				callout: {
					kind: 'concept',
					text: 'Here 1 nm is drawn as half a scene unit, so both waves are hugely magnified. Their sizes compare correctly.'
				},
				changes: ['− the skies', '+ a blue wave and a red wave', '+ their frequencies'],
				metrics: { lam: '450 nm vs 700 nm', f: '6.67 vs 4.29 × 10¹⁴ Hz', scat: '?' },
				scene: { entities: twoWaves() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Which colour does the air throw sideways most?',
				body: [
					'Air is mostly tiny molecules of nitrogen and oxygen, far smaller than any light wave. When sunlight hits one, a little of it is <b>scattered</b>: sent off in all directions.'
				],
				revealBody: [
					'<b>Blue</b>, the shorter wave. Tiny molecules scatter short waves far more strongly than long ones: blue about 5.9 times as much as red. That scattered blue reaches your eyes from every part of the sky.'
				],
				changes: [
					'− waves',
					'+ sunlight hitting an air molecule',
					'~ (after you answer) the scattered light'
				],
				metrics: { lam: '?', f: '?', scat: '?' },
				predict: {
					question: 'Which colour do air molecules scatter the most?',
					choices: [
						{
							text: 'Red: its bigger waves hit more air',
							hint: 'A longer wave is not a bigger target here. Molecules are far smaller than any light wave, and they respond most to the waves that wiggle fastest.'
						},
						{
							text: 'All colours the same',
							hint: 'Then the scattered light would be as white as sunlight, and the sky would look white, not blue.'
						},
						{ text: 'Blue: its waves are shorter', correct: true },
						{
							text: 'None: the sky reflects the blue sea',
							hint: 'The sky is just as blue over a desert. Air itself sends the blue to you.'
						}
					]
				},
				scene: { entities: molecule(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: molecule(true) },
								metrics: { lam: '450 nm', f: '?', scat: '5.9 × red' }
							}
						: {}
			},
			{
				short: 'One over λ⁴',
				chapter: 'derive',
				title: 'Half the wavelength, 16 times the scattering',
				body: [
					'Experiments (first explained by Lord Rayleigh in 1871) show that scattering by tiny molecules grows as $1 \\div \\lambda^4$. Halve the wavelength and the scattering goes up $2^4 = 16$ times.',
					'Blue against red: $700 \\div 450 = 1.556$. Multiply it by itself four times: $1.556^4 \\approx 5.86$. So blue is scattered about <b>5.9 times</b> as much as red.'
				],
				callout: {
					kind: 'warn',
					text: 'The sky is not blue because it reflects the sea. It is blue over deserts and snowfields too. If anything, the sea looks blue partly because it reflects the sky.'
				},
				changes: ['− molecule', '+ scattering for six colours', '+ the sum for blue'],
				metrics: { lam: '450 nm', f: '6.67 × 10¹⁴ Hz', scat: '5.86 × red' },
				scene: { entities: sixBars() }
			},
			{
				short: 'Pick a colour',
				chapter: 'explore',
				title: 'Shorter waves scatter far more',
				body: [
					'Drag the wavelength from violet (400 nm) to red (700 nm). Watch the frequency and the scattering compared with red.',
					'Violet scatters even more than blue, 9.4 times red. The sky still looks blue, because sunlight has less violet than blue in it, and our eyes are less sensitive to violet.'
				],
				changes: ['− six colours', '+ a wavelength you choose, against red'],
				metrics: pick(450).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'nm', label: 'Wavelength (nm)', min: 400, max: 700, step: 10, value: 450 }
					]
				},
				scene: pick(450).scene,
				live: (vars) => pick(Number(vars.nm))
			},
			{
				short: 'Sunset',
				chapter: 'insight',
				title: 'At sunset, the blue is scattered away',
				body: [
					'At noon, sunlight crosses the air on a short path. At sunset it skims along the ground through about <b>38 times as much air</b> (a standard figure for the Sun on the horizon).',
					'All along that long path, blue keeps being scattered out sideways. By the time the light reaches you, mostly orange and red are left. The blue lights up someone else’s afternoon sky.'
				],
				callout: {
					kind: 'insight',
					text: 'Dust and smoke in the air make sunsets even redder: they scatter away still more of the shorter waves.'
				},
				changes: ['− slider', '+ the short noon path and the long sunset path'],
				metrics: { lam: '700 nm', f: '4.29 × 10¹⁴ Hz', scat: '1 × red' },
				scene: { entities: sunset() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Each colour of light is a wave: blue about 450 nm, red about 700 nm. From $c = f\\lambda$, blue has the higher frequency.</li><li>Air molecules scatter light as $1 \\div \\lambda^4$: blue about 5.9 times as much as red.</li><li>Scattered blue comes at you from all over the sky: a blue sky.</li><li>At sunset the long path through the air scatters the blue away, leaving red.</li><li>Physics used: the electromagnetic spectrum; wave speed $v = f\\lambda$.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'On the Moon there is no air to scatter light, so the sky is black even in full sunshine.'
				},
				changes: ['− the paths', '+ both skies, explained'],
				metrics: { lam: '450 vs 700 nm', f: '6.67 vs 4.29 × 10¹⁴ Hz', scat: '5.9 × red' },
				scene: {
					entities: skies(
						['blue scattered all over the sky', 'blue scattered away on the way'],
						['blue', 'error']
					)
				}
			}
		]
	}
};

export default study;
