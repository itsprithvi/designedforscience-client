import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 9, `jet-lag`.
 * Uses endocrine-glands (hypothalamus; pineal gland makes melatonin, which
 * rises in darkness and helps set the day–night rhythm) and the-eye
 * (retina, optic nerve).
 *
 * Sources (checked):
 * - The master body clock is the suprachiasmatic nucleus (SCN) of the
 *   hypothalamus, just above the optic chiasm; light reaches it from the
 *   retina along the retinohypothalamic tract, mainly from melanopsin
 *   ganglion cells (a third light-sensitive cell type, besides rods and
 *   cones). The SCN reaches the pineal by a multi-synaptic route (through
 *   the spinal cord and the superior cervical ganglion); melatonin is
 *   secreted at night and light suppresses it (Guyton; Campbell).
 * - Average free-running period of the human clock about 24.2 h
 *   (Czeisler et al. 1999, Science 284: 2177; 24.18 h).
 * - Light in the biological evening/early night delays the clock, light in
 *   the late night/early morning advances it (phase-response curve).
 * - Re-entrainment after flights averages about 92 min a day after
 *   westward and about 57 min a day after eastward flights (Aschoff et al.
 *   1975), the usual "about 1.5 h a day west, 1 h a day east" rule of thumb;
 *   individuals vary. After big eastward shifts (about 8 h or more) the clock
 *   may shift the long way round (antidromic re-entrainment).
 * - Time difference Delhi (UTC+5:30) – London in winter (UTC+0) = 5.5 h.
 *   5.5 ÷ 1.5 = 3.7 days (about 4), 5.5 ÷ 1 = 5.5 days (5 to 6).
 *   A westward day is 24 + 5.5 = 29.5 h long, an eastward one 24 − 5.5 = 18.5 h.
 * Built from generic shapes: the clocks, the schematic head with eye, SCN
 * and pineal, the melatonin curve, the day-length bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;
const fmtH = (h: number) => (Number.isInteger(h) ? `${h}` : h.toFixed(1));

// ── Clocks ─────────────────────────────────────────────────────────────────
/** A clock face at (x, y) showing h:m, with a place name above and the time below. */
function clock(
	p: string,
	x: number,
	y: number,
	h: number,
	m: number,
	place: string,
	tone: Tone
): Entities {
	const R = 56;
	const ha = ((((h % 12) + m / 60) / 12) * 360 * Math.PI) / 180;
	const ma = ((m / 60) * 360 * Math.PI) / 180;
	const e: Entities = {
		[`${p}f`]: circle(x, y, R, { tone, filled: true }),
		[`${p}h`]: segment(x, y, r1(x + 30 * Math.sin(ha)), r1(y - 30 * Math.cos(ha)), {
			width: 5,
			tone: 'ink'
		}),
		[`${p}m`]: segment(x, y, r1(x + 46 * Math.sin(ma)), r1(y - 46 * Math.cos(ma)), {
			width: 3,
			tone: 'ink'
		}),
		[`${p}L`]: T(x, y - R - 22, place, 18, { tone }),
		[`${p}t`]: T(
			x,
			y + R + 22,
			`${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`,
			16
		)
	};
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		e[`${p}k${i}`] = segment(
			r1(x + (R - 8) * Math.sin(a)),
			r1(y - (R - 8) * Math.cos(a)),
			r1(x + R * Math.sin(a)),
			r1(y - R * Math.cos(a)),
			{ width: 2, tone: 'muted' }
		);
	}
	return e;
}

function twoCities(): Entities {
	return {
		...clock('l', 160, 140, 9, 0, 'London', 'blue'),
		...clock('d', 640, 140, 14, 30, 'Delhi', 'accent'),
		gap: segment(240, 140, 560, 140, { width: 2, tone: 'muted', dashed: true, arrow: 'both' }),
		gapL: T(400, 118, '5.5 hours apart (UK winter)', 16, { tone: 'muted' }),
		trip: panel(
			120,
			270,
			560,
			[
				'Delhi → London: west, body clock settles in ? days',
				'London → Delhi: east, body clock settles in ? days'
			],
			{ title: 'The same 5.5-hour jump, both ways', size: 17 }
		)
	};
}

// ── The head: eye, SCN in the hypothalamus, pineal ─────────────────────────
function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		pts.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return pts;
}
/** Side view of a head (facing right), schematic. light: show light into the eye and the signal path. */
function head(light: boolean): Entities {
	const e: Entities = {
		skull: polygon(oval(210, 220, 150, 135), { tone: 'muted', fill: 0.06, width: 2 }),
		brain: polygon(oval(195, 190, 115, 80), { tone: 'given', fill: 0.12, width: 1.5 }),
		eye: circle(330, 235, 20, { tone: 'blue', filled: true }),
		nerve: segment(312, 240, 238, 262, { width: 4, tone: 'given' }),
		scn: circle(232, 250, 9, { tone: 'accent', filled: true }),
		pin: circle(150, 200, 9, { tone: 'unknown', filled: true }),
		eyeL: T(345, 310, 'eye: retina', 15, { tone: 'blue' }),
		eyeP: segment(340, 296, 333, 258, { width: 1.5, tone: 'muted' }),
		scnL: T(232, 395, 'SCN, the body clock', 15, { tone: 'accent' }),
		scnL2: T(232, 415, '(in the hypothalamus)', 14, { tone: 'accent', bold: false }),
		scnP: segment(232, 380, 232, 262, { width: 1.5, tone: 'muted' }),
		pinL: T(60, 120, 'pineal gland', 15, { tone: 'unknown', anchor: 'start' }),
		pinP: segment(100, 130, 146, 192, { width: 1.5, tone: 'muted' })
	};
	if (light) {
		e.sun = circle(396, 92, 24, { tone: 'given', filled: true });
		e.ray = arrow(386, 116, 344, 214, 'given', 4);
		e.sig = segment(320, 258, 246, 276, { width: 3, tone: 'accent', dashed: true, arrow: 'end' });
		e.out = segment(222, 244, 162, 208, { width: 3, tone: 'unknown', dashed: true, arrow: 'end' });
		e.outL = T(130, 300, 'melatonin: off in daylight', 15, { tone: 'unknown' });
	}
	return e;
}

/** Melatonin over one day, 6 pm to 6 pm, drawn from x0; shift in hours moves it later (+) or earlier (−). */
const DX = 420;
const DW = 348;
const HX = DW / 24;
function melatonin(p: string, shift: number, tone: Tone, base = 300, lab = true): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 48; i++) {
		const t = i / 2; // hours after 6 pm
		const mid = 7 + shift; // peak about 1 am in this model
		const d = (t - mid) / 3.4;
		const level = Math.exp(-d * d * d * d);
		pts.push(r1(DX + t * HX), r1(base - 120 * level));
	}
	const e: Entities = {
		[`${p}c`]: polygon(pts, { open: true, tone, width: 3 })
	};
	if (lab) {
		e[`${p}ax`] = segment(DX, base, DX + DW, base, { width: 1.5, tone: 'muted' });
		['6 pm', 'midnight', '6 am', 'noon', '6 pm'].forEach((s, i) => {
			e[`${p}x${i}`] = T(DX + i * 6 * HX, base + 22, s, 14, { tone: 'muted', bold: false });
		});
		e[`${p}n`] = rect(DX + 3 * HX, base - 140, 11 * HX, 140, {
			tone: 'blue',
			fill: 0.07,
			width: 0
		});
		e[`${p}nL`] = T(DX + 8.5 * HX, base - 152, 'dark', 14, { tone: 'blue' });
		e[`${p}yL`] = T(DX + DW / 2, base + 50, 'melatonin in the blood, one day', 15, {
			tone: 'unknown'
		});
	}
	return e;
}

// ── Step 4: the length of the first day ────────────────────────────────────
const BX = 125;
const PH = 20; // scene units per hour
function days(): Entities {
	const row = (p: string, y: number, h: number, label: string, tone: Tone): Entities => ({
		[`${p}b`]: rect(BX, y, h * PH, 34, { tone, fill: 0.4, width: 1.5 }),
		[`${p}L`]: T(BX - 12, y + 17, label, 16, { anchor: 'end', tone }),
		[`${p}v`]: T(BX + h * PH + 10, y + 17, `${fmtH(h)} h`, 16, { anchor: 'start', tone })
	});
	return {
		...row('w', 70, 29.5, 'west', 'blue'),
		...row('n', 140, 24, 'no trip', 'muted'),
		...row('c', 210, 24.2, 'own clock', 'accent'),
		...row('e', 280, 18.5, 'east', 'error'),
		mark: segment(BX + 24 * PH, 56, BX + 24 * PH, 330, { width: 1.5, tone: 'muted', dashed: true }),
		note: T(400, 380, 'the clock drifts later easily, earlier only with effort', 17, { w: 600 }),
		note2: T(400, 410, 'west ≈ 1.5 h a day · east ≈ 1 h a day (averages; people vary)', 15, {
			tone: 'muted',
			bold: false,
			w: 640
		})
	};
}

// ── Step 5: hours crossed (slider) ─────────────────────────────────────────
const SX = 200;
const PD = 50; // scene units per day
function crossing(h: number) {
	const w = h / 1.5;
	const e = h;
	return {
		scene: {
			entities: {
				title: T(400, 50, `${h} hour${h === 1 ? '' : 's'} of time difference`, 20),
				wb: rect(SX, 110, Math.max(1, w * PD), 40, { tone: 'blue', fill: 0.45, width: 1.5 }),
				wL: T(SX - 14, 130, 'fly west', 17, { anchor: 'end', tone: 'blue' }),
				wV: T(SX, 175, `$${h} \\div 1.5 \\approx ${fmtH(r1(w))}$ days`, 17, {
					anchor: 'start',
					tone: 'blue'
				}),
				eb: rect(SX, 220, Math.max(1, e * PD), 40, { tone: 'error', fill: 0.45, width: 1.5 }),
				eL: T(SX - 14, 240, 'fly east', 17, { anchor: 'end', tone: 'error' }),
				eV: T(SX, 285, `$${h} \\div 1 = ${h}$ days`, 17, { anchor: 'start', tone: 'error' }),
				scale: segment(SX, 330, SX + 10 * PD, 330, { width: 1.5, tone: 'muted' }),
				s0: T(SX, 352, '0', 14, { tone: 'muted' }),
				s5: T(SX + 5 * PD, 352, '5', 14, { tone: 'muted' }),
				s10: T(SX + 10 * PD, 352, '10 days', 14, { tone: 'muted' }),
				note: T(400, 400, 'rough rule of thumb from studies of travellers', 15, {
					tone: 'muted',
					bold: false
				})
			} as Entities
		},
		metrics: {
			zones: `${h} h`,
			west: `about ${fmtH(r1(w))} days`,
			east: `about ${h} days`
		}
	};
}
const clampH = (v: unknown) => Math.max(1, Math.min(10, Math.round(Number(v) || 5)));

const START = { zones: '5.5 h', west: '?', east: '?' };
const DONE = { zones: '5.5 h', west: 'about 4 days', east: 'about 5–6 days' };

const study: CaseStudyInput = {
	category: 'travel',
	uses: ['endocrine-glands', 'the-eye'],
	lesson: {
		id: 'jet-lag',
		title: 'Why flying east is harder than flying west',
		summary:
			'Fly from Delhi to London and you are fine in a few days; fly back and you lie awake for nearly a week. A clock in your brain, set by light through your eyes, explains why the direction matters.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'zones', label: 'Time difference' },
			{ key: 'west', label: 'Flying west' },
			{ key: 'east', label: 'Flying east' }
		],
		steps: [
			{
				short: 'Two trips',
				chapter: 'problem',
				title: 'Same jump, different jet lag?',
				body: [
					'In winter, London is 5.5 hours behind Delhi: when it is 9 am in London, it is 2:30 pm in Delhi. Fly to London and you wake at 3 am for a night or two. Fly home and you lie awake past midnight, then drag through the mornings, for longer.',
					'The jump is 5.5 hours both ways. So <b>why should the direction matter</b>, and roughly how many days does your body take each way?'
				],
				changes: ['+ two clocks, London and Delhi', '+ the question'],
				metrics: START,
				scene: { entities: twoCities() }
			},
			{
				short: 'A clock in the brain',
				chapter: 'insight',
				title: 'Your body runs on a clock in the hypothalamus',
				body: [
					'A tiny cluster of nerve cells in the <b>hypothalamus</b>, the <b>suprachiasmatic nucleus</b> (SCN), keeps a roughly 24-hour rhythm: of sleepiness, body temperature and several hormones. Its name says where it sits: just above the point where the two optic nerves cross.',
					'One of its outputs is the <b>pineal gland</b>’s hormone, <b>melatonin</b>. It rises in the evening darkness, stays high through the night and falls by morning. It does not knock you out; it tells the body that it is night.'
				],
				changes: [
					'− the clocks',
					'+ a head in side view: eye, SCN, pineal',
					'+ melatonin over one day'
				],
				metrics: START,
				scene: { entities: { ...head(false), ...melatonin('m', 0, 'unknown') } }
			},
			{
				short: 'Light sets it',
				chapter: 'derive',
				title: 'Light through the eyes resets the clock',
				body: [
					'Besides rods and cones, the <b>retina</b> has a third, rarer kind of light-sensitive cell that is not used for seeing shapes. It reports brightness along fibres of the optic nerve to the SCN. Daylight also switches melatonin off, through a roundabout nerve route from the SCN to the pineal.',
					'Left in steady dim light, most people’s clocks run a little <b>longer than 24 hours</b>, about 24.2 on average (Czeisler et al., 1999). Every day, light nudges the clock back into step: light in your evening pushes it <b>later</b>, light in your early morning pulls it <b>earlier</b>.'
				],
				changes: [
					'+ sunlight into the eye',
					'+ the signal path to the SCN and the pineal',
					'~ melatonin off in daylight'
				],
				metrics: START,
				scene: { entities: { ...head(true), ...melatonin('m', 0, 'unknown') } }
			},
			{
				short: 'Long or short day',
				chapter: 'derive',
				title: 'West stretches your day; east squeezes it',
				body: [
					'Flying west, your first day lasts $24 + 5.5 = 29.5$ hours: the clock has to shift <b>later</b>, the way it drifts anyway. Flying east, the day shrinks to $24 - 5.5 = 18.5$ hours: the clock must shift <b>earlier</b>, against its drift.',
					'Studies of travellers find clocks shift roughly <b>1.5 hours a day going west</b> and <b>1 hour a day going east</b> (averages; people vary a lot). So Delhi to London takes about $5.5 \\div 1.5 \\approx 4$ days; London to Delhi about $5.5 \\div 1 = 5.5$ days.'
				],
				changes: ['− the head', '+ bars: the length of the first day'],
				metrics: DONE,
				scene: { entities: days() }
			},
			{
				short: 'More time zones',
				chapter: 'explore',
				title: 'Bigger jumps, longer lag',
				body: [
					'Drag the slider to change the time difference. The rough rule of thumb gives the days your clock needs: hours ÷ 1.5 flying west, hours ÷ 1 flying east.',
					'The gap between the two directions grows with the jump: one extra day at 3 hours, more than three at 10.'
				],
				changes: [
					'− the day bars',
					'+ slider: hours of time difference',
					'+ days to adjust, west and east'
				],
				metrics: crossing(6).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'h', label: 'Time difference (hours)', min: 1, max: 10, step: 1, value: 6 }
					]
				},
				scene: crossing(6).scene,
				live: (v) => crossing(clampH(v.h))
			},
			{
				short: 'Light, not the watch',
				chapter: 'insight',
				title: 'Your watch moves at once; your clock does not',
				body: [
					'Back in Delhi, your melatonin still rises on London time, 5.5 hours late: around 3:30 am Delhi time instead of about 10 pm (in this model). Until it catches up, you are sleepless at bedtime and groggy at breakfast, and your gut and body temperature are off-beat too.',
					'What moves the clock is <b>light at the right time</b>. Flying east, morning daylight pulls it earlier. After very big eastward jumps, morning light can land in your body’s evening and push the clock the wrong way, which is one reason long eastern trips feel worst.'
				],
				callout: {
					kind: 'warn',
					text: 'Setting your watch, or forcing yourself to sleep on the plane, does not reset the SCN. Light through the eyes moves it most strongly (meal and activity times only weakly), about an hour or so a day.'
				},
				changes: ['− the slider and bars', '+ melatonin on Delhi time and on London time'],
				metrics: DONE,
				scene: {
					entities: {
						...melatonin('m', 0, 'unknown', 240),
						...melatonin('k', 5.5, 'error', 240, false),
						mL: T(185, 130, 'Delhi time: wanted', 16, { tone: 'unknown' }),
						kL: T(185, 170, 'your body: still London', 16, { tone: 'error' }),
						shift: arrow(DX + 12.5 * HX - 6, 106, DX + 7 * HX + 6, 106, 'ink', 3),
						shiftL: T(DX + 9.75 * HX, 62, '5.5 h earlier', 15),
						note: T(400, 340, 'flying east: the clock must move earlier, about 1 h a day', 17, {
							w: 640
						}),
						note2: T(
							400,
							380,
							'morning daylight pulls it earlier; evening light pushes it later',
							15,
							{
								tone: 'muted',
								bold: false,
								w: 640
							}
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The body clock is the <b>SCN</b> in the <b>hypothalamus</b>; at night it lets the <b>pineal gland</b> release <b>melatonin</b>.</li><li>Light seen by the <b>retina</b> resets the clock every day.</li><li>The clock runs a little over 24 hours, so stretching the day (west) is easier than squeezing it (east).</li><li>Rule of thumb: about 1.5 h a day west, 1 h a day east: 4 against 5–6 days for Delhi–London.</li><li>Zoology used: the endocrine glands; the eye.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'Jet lag fades on its own within days. See a doctor if poor sleep goes on for weeks after a trip, or if night shifts leave you unable to sleep or stay awake.'
				},
				changes: ['− the melatonin curves', '+ the two clocks again', '+ the answers'],
				metrics: DONE,
				scene: {
					entities: {
						...clock('l', 160, 140, 9, 0, 'London', 'blue'),
						...clock('d', 640, 140, 14, 30, 'Delhi', 'accent'),
						gap: segment(240, 140, 560, 140, {
							width: 2,
							tone: 'muted',
							dashed: true,
							arrow: 'both'
						}),
						gapL: T(400, 118, '5.5 hours apart (UK winter)', 16, { tone: 'muted' }),
						trip: panel(
							120,
							270,
							560,
							[
								'Delhi → London: west, about $5.5 \\div 1.5 \\approx 4$ days',
								'London → Delhi: east, about $5.5 \\div 1 = 5.5$ days'
							],
							{ title: 'The same 5.5-hour jump, both ways', size: 17, highlight: 1 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'number',
				question:
					'You fly 6 hours east. Using the rule of thumb of about 1 hour a day eastwards, how many days does your body clock need to catch up?',
				answer: 6,
				tolerance: 0,
				unit: 'days',
				explain: 'Shifting earlier goes at roughly an hour a day, so 6 hours take about 6 days.'
			},
			{
				kind: 'choice',
				question: 'What resets the clock in your hypothalamus most strongly each day?',
				choices: [
					{ text: 'The time shown on your phone' },
					{ text: 'Daylight reaching the retina', correct: true },
					{ text: 'How long you slept the night before' },
					{ text: 'Melatonin made by the SCN itself' }
				],
				explain:
					'Light-sensitive cells in the retina signal the SCN, which shifts the clock and controls melatonin from the pineal gland.'
			},
			{
				kind: 'choice',
				question: 'Why do most people adjust faster after flying west?',
				choices: [
					{ text: 'Planes flying west are slower, so the body has more time' },
					{ text: 'The pineal gland only works when you travel west' },
					{
						text: 'Their natural clock runs a little longer than 24 hours, so a longer day is easier',
						correct: true
					}
				],
				explain:
					'The clock runs about 24.2 hours on average, so it shifts later more easily than earlier, and flying west needs a later shift.'
			}
		]
	}
};

export default study;
