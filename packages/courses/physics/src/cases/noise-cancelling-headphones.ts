import type { Entity } from '@dfs/engine';
import {
	counter,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/noise-cancelling-headphones.md
 * No physics kit yet: three stacked graphs (plots on Frames, as in
 * superposition step 4) over 0–20 ms, two periods of a 100 Hz hum, heights in
 * units of the hum's amplitude A. Headphone cup: rects, a counter microphone
 * and a small polygon speaker. Persistent ids: hum, anti, sum (+ Rest, L).
 *
 * Numbers (checked with python3): λ = 343 ÷ 100 = 3.43 m, T = 10 ms, half a
 * period 5 ms. Anti-noise = hum delayed by d ms: φ = 36° × d, sum amplitude
 * 2A|cos(φ/2)| (d = 2.5 → 1.41A, 5 → 0, 10 → 2A). Late by 0.1 ms (3.4 cm):
 * left over 2 sin(π f × 0.0001): 100 Hz 0.063, 500 Hz 0.31, 2000 Hz 1.18.
 */

type Entities = Record<string, Entity>;

const T = 10; // ms, period of the 100 Hz hum
const TWO_PI = 2 * Math.PI;

const G = (y: number): Frame => ({
	x: 130,
	y,
	w: 400,
	h: 90,
	xmin: 0,
	xmax: 20,
	ymin: -2.2,
	ymax: 2.2
});
const G1 = G(40);
const G2 = G(160);
const G3 = G(280);

const humAt = (t: number) => Math.sin((TWO_PI * t) / T);
const ampOf = (d: number) => 2 * Math.abs(Math.cos((Math.PI * d) / T));
/** 2.0 × A, 1.41 × A, 0 × A */
const timesA = (a: number) =>
	`${a < 0.005 ? '0' : Math.abs(a - Math.round(a)) < 0.005 ? a.toFixed(1) : a.toFixed(2)} × A`;
const ms = (d: number) => `${Number(d.toFixed(1))} ms`;

type GTone = 'accent' | 'blue' | 'result';

function graph(id: string, fr: Frame, name: string, tone: GTone, fn?: (t: number) => number) {
	const e: Entities = {
		[`${id}Rest`]: segment(fr.x, sy(fr, 0), fr.x + fr.w, sy(fr, 0), {
			dashed: true,
			width: 1,
			tone: 'muted'
		}),
		[`${id}L`]: text(fr.x - 12, sy(fr, 0), name, { size: 16, tone, anchor: 'end' })
	};
	if (fn) e[id] = plot(fr, sample(fr, fn, 200), { tone, width: 3 });
	return e;
}

const timeLabels = (): Entities =>
	Object.fromEntries(
		[0, 5, 10, 15, 20].map((t) => [
			`tl${t}`,
			text(sx(G3, t), 392, t === 20 ? '20 ms' : `${t}`, { size: 14, tone: 'muted' })
		])
	);

/** All three graphs, the anti-noise delayed by d ms (null = not known yet). */
function graphs(d: number | null): Entities {
	const anti = d === null ? undefined : (t: number) => humAt(t - d);
	const sum = anti ? (t: number) => humAt(t) + anti(t) : undefined;
	const e: Entities = {
		...graph('hum', G1, 'hum', 'accent', humAt),
		...graph('anti', G2, 'anti-noise', 'blue', anti),
		...graph('sum', G3, 'you hear', 'result', sum),
		...timeLabels()
	};
	if (d === null) {
		e.antiQ = text(sx(G2, 10), sy(G2, 0) - 22, '?', { size: 24, tone: 'unknown' });
		e.sumQ = text(sx(G3, 10), sy(G3, 0) - 22, '?', { size: 24, tone: 'unknown' });
	}
	return e;
}

const headphone = (): Entities => ({
	humTop: text(675, 50, 'hum: about 100 Hz', { size: 16, tone: 'accent' }),
	micL: text(636, 106, 'microphone', { size: 15, tone: 'given' }),
	mic: counter(636, 150, { r: 8, tone: 'given' }),
	cup: rect(650, 130, 60, 160, { tone: 'muted', fill: 0.25, width: 2 }),
	cushion: rect(710, 145, 18, 130, { tone: 'teal', fill: 0.3, width: 1.5 }),
	spk: polygon([688, 196, 702, 184, 702, 236, 688, 224], { tone: 'blue', fill: 0.6, width: 1.5 }),
	spkL: text(680, 316, 'speaker inside', { size: 15, tone: 'blue' }),
	ear: text(756, 210, 'ear', { size: 15 }),
	humIn: segment(586, 220, 644, 220, { width: 2.5, arrow: 'end', tone: 'accent' }),
	humInL: text(606, 246, 'hum', { size: 15, tone: 'accent' })
});

const silence = (): Entities => ({
	quiet: text(sx(G3, 10), sy(G3, 0) - 26, 'silence', { size: 18, tone: 'result' })
});

function delayScene(d: number) {
	const a = ampOf(d);
	const word = a < 0.005 ? 'silence' : a > 1.005 ? 'louder than the hum' : 'quieter';
	return {
		scene: {
			entities: {
				...graphs(d),
				rDelay: text(675, 90, `delay: ${ms(d)}`, { size: 20 }),
				rPhi: text(675, 140, `$\\varphi$ = ${Math.round(36 * d)}°`, { size: 20 }),
				rAmpL: text(675, 200, 'you hear:', { size: 16 }),
				rAmp: text(675, 232, timesA(a), { size: 20, tone: 'result' }),
				rWord: text(675, 290, word, {
					size: 18,
					tone: a > 1.005 ? 'error' : 'result'
				})
			}
		},
		metrics: { lam: '3.43 m', T: '10 ms', delay: ms(d), amp: timesA(a) }
	};
}

const doneMetrics = { lam: '3.43 m', T: '10 ms', delay: '5 ms', amp: '0 × A' };

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['superposition', 'wave-speed'],
	lesson: {
		id: 'noise-cancelling-headphones',
		title: 'Silence made from sound',
		summary:
			'Noise-cancelling headphones fight a hum by playing more sound. Find out what they must play, how precisely it must be timed, and why voices still get through.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'lam', label: 'Wavelength λ' },
			{ key: 'T', label: 'Period $T$' },
			{ key: 'delay', label: 'Delay' },
			{ key: 'amp', label: 'You hear' }
		],
		steps: [
			{
				short: 'A steady hum',
				chapter: 'problem',
				title: 'How can sound cancel sound?',
				body: [
					'A plane’s engines fill the cabin with a low hum, about <b>100 Hz</b>. Noise-cancelling headphones have a microphone outside each cup that listens to the hum, and the speaker inside plays an extra sound, the <b>anti-noise</b>.',
					'Your ear gets hum + anti-noise. What must the speaker play so that the two add up to silence?'
				],
				changes: ['+ the hum', '+ headphone cup: microphone and speaker', '+ anti-noise: ?'],
				metrics: { lam: '?', T: '?', delay: '?', amp: '?' },
				scene: { entities: { ...graphs(null), ...headphone() } }
			},
			{
				short: 'What to play',
				chapter: 'predict',
				title: 'What should the speaker play?',
				body: [
					'Remember superposition: where two waves meet, their displacements add, $y = y_1 + y_2$.'
				],
				revealBody: [
					'<b>The same hum, upside down.</b> Crest meets trough everywhere, so $y_1 + y_2 = 0$: silence at your ear.'
				],
				changes: ['~ (after you answer) the anti-noise and what you hear'],
				metrics: { lam: '?', T: '?', delay: '?', amp: '?' },
				predict: {
					question: 'To cancel the hum, the speaker should play…',
					choices: [
						{
							text: 'The same hum, in step with it',
							hint: 'In step, crest meets crest: the waves add to twice the amplitude. The hum gets louder.'
						},
						{
							text: 'A different, higher note',
							hint: 'A different frequency drifts in and out of step with the hum, so it can’t cancel it all the time. You’d hear both.'
						},
						{
							text: 'The same hum, upside down: a crest where the hum has a trough',
							correct: true
						},
						{
							text: 'Nothing: the cushions block it',
							hint: 'Soft cushions block high sounds well, but a low hum has a long wavelength and gets through them. That’s why the speaker is needed.'
						}
					]
				},
				scene: { entities: { ...graphs(null), ...headphone() } },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: { ...graphs(5), ...silence(), ...headphone() } },
								metrics: { lam: '?', T: '?', delay: '?', amp: '0 × A' }
							}
						: {}
			},
			{
				short: 'Half a period',
				chapter: 'derive',
				title: 'Flipped means delayed by half a period',
				body: [
					'A steady wave turned upside down looks the same as the wave <b>delayed by half a period</b>. For the hum, $T = \\frac{1}{f} = \\frac{1}{100}$ s $= 10$ ms, so the anti-noise must lag by 5 ms.',
					'In air, $\\lambda = \\frac{v}{f} = \\frac{343}{100} = 3.43$ m. Half a period is half a wavelength, 1.7 m: crest meets trough.'
				],
				callout: {
					kind: 'concept',
					text: 'Phase difference $\\varphi = 360° \\times \\frac{5}{10} = 180°$: in the superposition lesson, that is exactly when two equal waves cancel.'
				},
				changes: ['− headphone picture', '+ the 5 ms delay', '+ λ and T worked out'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...graphs(5),
						...silence(),
						shift: segment(sx(G2, 2.5), sy(G2, 1.6), sx(G2, 7.5), sy(G2, 1.6), {
							width: 2,
							arrow: 'both',
							tone: 'ink'
						}),
						shiftL: text(sx(G2, 5), sy(G2, 1.6) - 16, '5 ms', { size: 15 }),
						calc: panel(
							560,
							60,
							220,
							[
								'$\\lambda = \\dfrac{v}{f} = \\dfrac{343}{100} = 3.43$ m',
								'$T = \\dfrac{1}{f} = \\dfrac{1}{100}$ s $= 10$ ms',
								'delay $= \\dfrac{T}{2} = 5$ ms'
							],
							{ title: 'The hum', size: 16, lineH: 32, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Get the timing',
				chapter: 'explore',
				title: 'Change the delay',
				body: [
					'Drag the slider to change how late the anti-noise is. At 5 ms it cancels the hum completely.',
					'A wrong delay is worse than no anti-noise: at 2.5 ms the sum is 1.41 times the hum, and at 0 or 10 ms it is twice the hum.'
				],
				changes: ['− panel', '+ a delay you choose', '+ readouts'],
				metrics: delayScene(2.5).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'd', label: 'Delay (ms)', min: 0, max: 10, step: 0.5, value: 2.5 }]
				},
				scene: delayScene(2.5).scene,
				live: (vars) => {
					const d = Number(vars.d);
					return delayScene(Number.isFinite(d) ? Math.min(10, Math.max(0, d)) : 2.5);
				}
			},
			{
				short: 'Why voices get in',
				chapter: 'insight',
				title: 'Why voices still get through',
				body: [
					'Real electronics are never perfectly on time. Suppose the anti-noise is just 0.1 ms late. In that time sound moves only 3.4 cm: <b>tiny next to a 3.43 m wavelength</b>, so 94% of the hum still cancels.',
					'A high voice note at 2000 Hz has a wavelength of only 17 cm. Now 3.4 cm is a fifth of a wavelength, and the “anti-noise” adds up to more than the sound itself.'
				],
				callout: {
					kind: 'warn',
					text: 'Noise-cancelling works on steady, low sounds. Voices and sudden noises get through; the cushions block high sounds instead, and real headphones only cancel the low notes.'
				},
				changes: ['− graphs', '+ what is left over at three frequencies'],
				metrics: { lam: '3.43 m', T: '10 ms', delay: '5.1 ms', amp: '0.06 × A' },
				scene: {
					entities: {
						late: text(400, 70, 'If the anti-noise is 0.1 ms late (sound moves 3.4 cm)', {
							size: 18
						}),
						left: table(
							130,
							120,
							[
								['Sound', 'Wavelength', 'Left over'],
								['hum, 100 Hz', '3.43 m', '6%'],
								['500 Hz', '0.69 m', '31%'],
								['voice, 2000 Hz', '0.17 m', '118%']
							],
							{ colW: [220, 160, 160], rowH: 48, size: 18, highlightRow: 3, tone: 'error' }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Waves that meet add: $y = y_1 + y_2$. The hum plus its upside-down copy is silence.</li><li>Upside down = delayed by half a period: 100 Hz has $T = 10$ ms, so 5 ms.</li><li>$\\lambda = 343 \\div 100 = 3.43$ m: a small timing error is a tiny part of a long wave, so low hums cancel well.</li><li>Short waves (voices) don’t cancel; the cushions block them.</li><li>Physics used: superposition; wave speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Engineers use the same trick in some cars, where speakers cancel the low drone of the engine and road.'
				},
				changes: ['− table', '+ graphs and rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...graphs(5),
						...silence(),
						rules: panel(
							560,
							60,
							220,
							[
								'$y = y_1 + y_2$',
								'$T = \\dfrac{1}{f}$, $\\lambda = \\dfrac{v}{f}$',
								'delay $= \\dfrac{T}{2}$'
							],
							{ title: 'Anti-noise', size: 17, lineH: 32 }
						)
					}
				}
			}
		]
	}
};

export default study;
