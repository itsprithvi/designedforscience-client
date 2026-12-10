import type { Entity } from '@dfs/engine';
import { angle, circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/fibre-optic-internet.md
 * No physics kit yet. Side view (steps 1, 5, 6): nested rects for cladding
 * and core along the top of the stage, a laser rect and flashes (counters);
 * end view (step 1): two circles. Close-up (steps 2–4): the wall between
 * core and cladding is the line y 140; the beam meets it at (450, 140);
 * angles are drawn true, the glass far wider than real.
 *
 * Numbers (checked with python3): core n = 1.47, cladding 1.46 (typical).
 * sin c = 1.46 ÷ 1.47 = 0.9932, c = 83.3°; 90 − 83.3 = 6.7°. Tilt t to the
 * axis meets the wall at 90 − t: trapped up to 6.5°, leaks from 7° into the
 * cladding at asin(1.47/1.46 × sin(90° − t)) (7° → 87.9°, 12° → 80.0°).
 * v = 3.00e8 ÷ 1.47 = 2.04e8 m/s; 1000 km in 4.9 ms (vacuum 3.3 ms).
 * 1 ÷ cos 4° = 1.0024.
 */

type Entities = Record<string, Entity>;

const N_CORE = 1.47;
const N_CLAD = 1.46;
const CRIT = (Math.asin(N_CLAD / N_CORE) * 180) / Math.PI; // 83.31°
const rad = (d: number) => (d * Math.PI) / 180;
const deg1 = (d: number) => `${(Math.round(d * 10) / 10).toFixed(1)}°`;
const degShort = (d: number) => `${Number(d.toFixed(1))}°`;

// ── Side view and end view ──────────────────────────────────────────────────
function side(time: string, tone: 'unknown' | 'result'): Entities {
	return {
		laser: rect(30, 110, 60, 40, { tone: 'ink', fill: 0.7, width: 2 }),
		laserL: text(60, 90, 'laser', { size: 15 }),
		clad: rect(90, 90, 310, 80, { tone: 'teal', fill: 0.18, width: 2 }),
		core: rect(90, 118, 310, 24, { tone: 'blue', fill: 0.3, width: 1.5 }),
		f0: counter(150, 130, { r: 6, tone: 'error' }),
		f1: counter(230, 130, { r: 6, tone: 'error' }),
		f2: counter(310, 130, { r: 6, tone: 'error' }),
		cladL: text(412, 100, 'cladding: n = 1.46', { size: 15, anchor: 'start', tone: 'teal' }),
		coreL: text(412, 130, 'core: n = 1.47', { size: 15, anchor: 'start', tone: 'blue' }),
		dist: segment(90, 196, 400, 196, { width: 2, arrow: 'both', tone: 'muted' }),
		distL: text(245, 218, '1000 km (not to scale)', { size: 15, tone: 'muted' }),
		time: text(412, 196, time, { size: 20, anchor: 'start', tone })
	};
}

const endView = (): Entities => ({
	endL: text(660, 40, 'end view', { size: 15, tone: 'muted' }),
	endCoreL: text(660, 66, 'core: about 9 μm', { size: 15, tone: 'blue' }),
	endLead: segment(660, 78, 660, 152, { width: 1.2, tone: 'blue' }),
	endClad: circle(660, 160, 70, { tone: 'teal', filled: true }),
	endCore: circle(660, 160, 5, { tone: 'blue', filled: true }),
	endCladL: text(660, 254, 'cladding: 125 μm across', { size: 15, tone: 'teal' })
});

// ── Close-up of one reflection ──────────────────────────────────────────────
const WALL = 140;
const HX = 450;
const X0 = 160;
const X1 = 740;

type Mode = 'ask' | 'show' | 'crit';

function closeup(tilt: number, mode: Mode): Entities {
	const wallAngle = 90 - tilt;
	const trapped = wallAngle > CRIT;
	const tan = Math.tan(rad(tilt));
	const e: Entities = {
		cap: text(20, 40, 'close-up of one reflection', { size: 15, anchor: 'start', tone: 'muted' }),
		cladBand: rect(140, 60, 620, WALL - 60, { tone: 'teal', fill: 0.15, width: 1.5 }),
		coreBand: rect(140, WALL, 620, 100, { tone: 'blue', fill: 0.15, width: 1.5 }),
		cladName: text(130, 92, 'cladding', { size: 15, anchor: 'end', tone: 'teal' }),
		cladN: text(130, 114, 'n = 1.46', { size: 15, anchor: 'end', tone: 'teal' }),
		coreName: text(130, 180, 'core', { size: 15, anchor: 'end', tone: 'blue' }),
		coreN: text(130, 202, 'n = 1.47', { size: 15, anchor: 'end', tone: 'blue' }),
		normal: segment(HX, 64, HX, 236, { width: 1.5, dashed: true, tone: 'muted' }),
		normalL: text(HX + 8, 48, 'normal', { size: 15, anchor: 'start', tone: 'muted' }),
		beamIn: segment(X0, WALL + (HX - X0) * tan, HX, WALL, {
			width: 3,
			arrow: 'end',
			tone: 'error'
		}),
		mark: angle(HX, WALL, 180 + tilt, 270, {
			r: 56,
			tone: 'accent',
			label: mode === 'crit' ? 'c = 83.3°' : degShort(wallAngle)
		})
	};
	if (mode === 'ask') {
		e.ask = text(HX + 40, 186, '?', { size: 26, tone: 'unknown' });
		return e;
	}
	const out = segment(HX, WALL, X1, WALL + (X1 - HX) * tan, {
		width: 3,
		arrow: 'end',
		tone: 'error',
		alpha: trapped || mode === 'crit' ? 1 : 0.35
	});
	e.beamOut = out;
	if (mode === 'crit') {
		e.skim = segment(HX, WALL - 4, 720, WALL - 4, { width: 3, arrow: 'end', tone: 'error' });
		e.skimL = text(600, 120, 'skims the wall (90°)', { size: 15, tone: 'error' });
		return e;
	}
	if (trapped) {
		e.outL = text(640, 214, 'all reflected', { size: 16, tone: 'result' });
	} else {
		const s = (N_CORE / N_CLAD) * Math.sin(rad(wallAngle));
		const r = (Math.asin(Math.min(1, s)) * 180) / Math.PI;
		const up = rad(90 - r);
		e.leak = segment(HX, WALL, HX + 280 * Math.cos(up), WALL - 280 * Math.sin(up), {
			width: 3,
			arrow: 'end',
			tone: 'error'
		});
		e.leakL = text(700, 48, 'leaks out', { size: 16, tone: 'error' });
	}
	return e;
}

function tiltScene(tilt: number) {
	const wallAngle = 90 - tilt;
	const trapped = wallAngle > CRIT;
	return {
		scene: {
			entities: {
				...closeup(tilt, 'show'),
				read1: text(400, 290, `angle at the wall: ${degShort(wallAngle)}`, { size: 20 }),
				read2: text(
					400,
					330,
					trapped
						? 'more than 83.3°: all of it reflects'
						: 'less than 83.3°: light leaks into the cladding',
					{ size: 18, tone: trapped ? 'result' : 'error' }
				)
			}
		},
		metrics: { crit: deg1(CRIT), wall: degShort(wallAngle), v: '?', t: '?' }
	};
}

const doneMetrics = { crit: '83.3°', wall: '86°', v: '2.04 × 10⁸ m/s', t: '4.9 ms' };

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['total-internal-reflection', 'refraction', 'speed'],
	lesson: {
		id: 'fibre-optic-internet',
		title: 'Light in a glass thread',
		summary:
			'Internet cables carry light through glass inside glass. Find the angle that keeps the light trapped, and how long a message takes to cross 1000 km.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'crit', label: 'Critical angle' },
			{ key: 'wall', label: 'Angle at wall' },
			{ key: 'v', label: 'Speed in glass' },
			{ key: 't', label: 'Time per 1000 km' }
		],
		steps: [
			{
				short: 'Glass in glass',
				chapter: 'problem',
				title: 'How does light stay inside a glass thread?',
				body: [
					'An internet cable carries light along fibres thinner than a hair. Each fibre is a <b>core</b> of glass inside a coat of slightly different glass, the <b>cladding</b>. The core has refractive index 1.47; the cladding, 1.46.',
					'Two questions: how can two such similar glasses keep the light in? And how long does a flash take to cross 1000 km?'
				],
				changes: [
					'+ a fibre, side view and end view',
					'+ a laser sending flashes',
					'+ 1000 km: ? ms'
				],
				metrics: { crit: '?', wall: '?', v: '?', t: '?' },
				scene: {
					entities: {
						...side('? ms', 'unknown'),
						...endView(),
						q1: text(40, 330, '1. How does the light stay in the core?', {
							size: 18,
							anchor: 'start',
							tone: 'unknown'
						}),
						q2: text(40, 370, '2. How long does it take to cross 1000 km?', {
							size: 18,
							anchor: 'start',
							tone: 'unknown'
						})
					}
				}
			},
			{
				short: 'At the wall',
				chapter: 'predict',
				title: 'What happens at the wall?',
				body: [
					'A laser sends light in almost along the fibre, at 4° to its axis. So it meets the wall between core and cladding at <b>86°</b> from the normal.',
					'The light is going from the core (1.47) into the cladding (1.46): into a glass where it is slightly faster.'
				],
				revealBody: [
					'<b>All of it reflects.</b> The next step shows that any angle above 83.3° traps the light.'
				],
				changes: [
					'− fibre views',
					'+ close-up of the wall',
					'~ (after you answer) the reflected beam'
				],
				metrics: { crit: '?', wall: '86°', v: '?', t: '?' },
				predict: {
					question: 'What happens to the light at the wall?',
					choices: [
						{
							text: 'It passes into the cladding: the two glasses are almost the same',
							hint: 'Nearly the same glass means a critical angle close to 90°, not no critical angle. At 86°, the light may be beyond it.'
						},
						{
							text: 'A little leaks into the cladding at every bounce',
							hint: 'Beyond the critical angle there is no way out at all: all of the light reflects, bounce after bounce.'
						},
						{ text: 'All of it reflects back into the core', correct: true },
						{
							text: 'It reflects only if the cladding is silvered like a mirror',
							hint: 'No mirror is needed. Total internal reflection happens between two clear materials, when light goes from slower to faster and meets the wall at a big enough angle.'
						}
					]
				},
				scene: { entities: closeup(4, 'ask') },
				live: ({ revealed }) => (revealed ? { scene: { entities: closeup(4, 'show') } } : {})
			},
			{
				short: 'Critical angle',
				chapter: 'derive',
				title: 'Glass against glass: 83.3°',
				body: [
					'Snell’s law compares speeds: the sines of the angles are in the same ratio as the speeds. Since $n = \\frac{c}{v}$, light is $\\frac{1.47}{1.46}$ times faster in the cladding.',
					'At the critical angle the light skims the wall at 90° on the cladding side. So $\\sin c = \\frac{1.46}{1.47} = 0.9932$ and <b>$c = 83.3°$</b>. With air outside instead ($n = 1$) this is the lesson’s $\\sin c = \\frac{1}{n}$.'
				],
				callout: {
					kind: 'concept',
					text: '83.3° from the normal is only 6.7° from the wall. Light running within 6.7° of the fibre’s axis stays trapped.'
				},
				changes: ['~ the beam at the critical angle', '+ the working'],
				metrics: { crit: '83.3°', wall: '83.3°', v: '?', t: '?' },
				scene: {
					entities: {
						...closeup(90 - CRIT, 'crit'),
						calc: panel(
							140,
							258,
							620,
							[
								'sines in the ratio of the speeds: $1.47 \\div 1.46$',
								'skims the wall: $\\sin 90^\\circ = 1$',
								'$\\sin c = 1.46 \\div 1.47 = 0.9932$',
								'$c = 83.3^\\circ$'
							],
							{ title: 'Core to cladding', size: 16, lineH: 30, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Tilt the beam',
				chapter: 'explore',
				title: 'How steep can the light be?',
				body: [
					'Drag the slider to tilt the beam. Up to 6.5° from the wall, the light meets it at more than 83.3° and all of it reflects.',
					'Tilt it 7° or more and the angle at the wall drops below 83.3°: light escapes into the cladding and is lost.'
				],
				changes: ['− panel', '+ a tilt you choose', '+ readouts'],
				metrics: tiltScene(4).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'tilt', label: 'Tilt to the axis (°)', min: 1, max: 12, step: 0.5, value: 4 }
					]
				},
				scene: tiltScene(4).scene,
				live: (vars) => {
					const t = Number(vars.tilt);
					return tiltScene(Number.isFinite(t) ? Math.min(12, Math.max(1, t)) : 4);
				}
			},
			{
				short: '1000 km',
				chapter: 'derive',
				title: 'How long to cross 1000 km?',
				body: [
					'In the core, light travels at $v = \\frac{c}{n} = \\frac{3.00 \\times 10^8}{1.47} = 2.04 \\times 10^8$ m/s.',
					'Time = distance ÷ speed: $1\\,000\\,000 \\text{ m} \\div (2.04 \\times 10^8 \\text{ m/s}) = 0.0049$ s. That is <b>4.9 milliseconds</b> for 1000 km, or 9.8 ms there and back.'
				],
				callout: {
					kind: 'warn',
					text: 'Messages don’t travel at “the speed of light” of $3.00 \\times 10^8$ m/s. In glass light is 1.47 times slower: 1000 km takes 4.9 ms, not 3.3 ms. Routers on the way add more.'
				},
				changes: ['− close-up', '+ the fibre again', '+ the time worked out'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...side('4.9 ms', 'result'),
						calc: panel(
							40,
							245,
							720,
							[
								'$v = \\dfrac{c}{n} = \\dfrac{3.00 \\times 10^8}{1.47} = 2.04 \\times 10^8$ m/s',
								'time $= \\dfrac{\\text{distance}}{\\text{speed}} = \\dfrac{1\\,000\\,000}{2.04 \\times 10^8}$',
								'$= 0.0049$ s $= 4.9$ ms'
							],
							{ title: 'Speed in the core', size: 17, lineH: 32, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A fibre is a glass core (1.47) in glass cladding (1.46): light goes from slower to faster glass at the wall.</li><li>$\\sin c = 1.46 \\div 1.47$, so $c = 83.3°$: light within 6.7° of the axis is totally internally reflected.</li><li>In the core, $v = c \\div 1.47 = 2.04 \\times 10^8$ m/s: 1000 km in 4.9 ms.</li><li>Physics used: total internal reflection; refraction; speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The zigzag adds almost nothing: at 4° to the axis the path is only $1 \\div \\cos 4° = 1.0024$ times longer, 0.24% more.'
				},
				changes: ['− the working', '+ the fibre rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...side('4.9 ms', 'result'),
						rules: panel(
							200,
							245,
							400,
							[
								'$\\sin c = \\dfrac{n_\\text{cladding}}{n_\\text{core}}$',
								'$v = \\dfrac{c}{n}$',
								'time = distance ÷ speed'
							],
							{ title: 'Optical fibre', size: 17, lineH: 32 }
						)
					}
				}
			}
		]
	}
};

export default study;
