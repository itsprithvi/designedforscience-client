import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline, heart } from '@dfs/kit-bio-2d';
import { chart, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case list: curriculum/zoology/cases/README.md, row 8, `what-cpr-does`.
 * Uses heart-in-detail (SA node, stroke volume × rate = cardiac output,
 * about 70 mL × 72 ≈ 5 L a minute) and circulation-disorders (cardiac
 * arrest, ventricular fibrillation, CPR squeezes the heart between
 * breastbone and spine, an AED shock stops the chaos so the SA node can
 * take over).
 *
 * Sources (checked):
 * - AHA 2020 Guidelines for CPR and ECC (adult BLS): compressions at
 *   100–120 a minute, at least 5 cm (2 in) but not more than 6 cm (2.4 in)
 *   deep, full chest recoil, minimal pauses; untrained bystanders give
 *   hands-only (compression-only) CPR to an adult who collapses.
 * - AHA 2005 Guidelines, Part 5 (electrical therapies): survival from VF
 *   arrest falls about 7–10 % for each minute without defibrillation; with
 *   bystander CPR the fall is more gradual, about 3–4 % a minute. Shown as
 *   "percentage points lost" (a straight-line rough guide, as AHA gives it).
 * - AHA: brain damage starts after about 4–6 minutes without oxygen.
 * - Even good chest compressions give only about a quarter to a third of
 *   normal cardiac output (a commonly quoted figure, AHA ACLS teaching).
 *   70 × 72 = 5040 mL; ÷ 4 = 1260 mL, ÷ 3 = 1680 mL; at 110 pushes a
 *   minute 1260 ÷ 110 = 11.5, 1680 ÷ 110 = 15.3 mL a push (python3).
 * - AEDs shock only "shockable" rhythms: ventricular fibrillation and
 *   pulseless ventricular tachycardia; never a flat line (asystole).
 * - India's all-emergency number is 112.
 * Built from generic shapes: the ECG traces, the chest cross-section with
 * breastbone, spine and squeezed heart, the range bars of step 5.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

// ── ECG traces ──────────────────────────────────────────────────────────────
/** A regular rhythm (P, QRS, T) from x0 to x1 on baseline y, one beat every `gap`. */
function sinus(x0: number, x1: number, y: number, gap = 120): number[] {
	const pts: number[] = [x0, y];
	for (let bx = x0 + 10; bx + 90 <= x1; bx += gap)
		pts.push(
			...[
				[bx, y],
				[bx + 8, y - 8],
				[bx + 16, y],
				[bx + 28, y],
				[bx + 32, y + 6],
				[bx + 38, y - 60],
				[bx + 44, y + 14],
				[bx + 50, y],
				[bx + 66, y],
				[bx + 78, y - 14],
				[bx + 90, y]
			].flat()
		);
	pts.push(x1, y);
	return pts;
}
/** Ventricular fibrillation: fast, chaotic waves with no QRS. */
function fib(x0: number, x1: number, y: number, amp = 1): number[] {
	const pts: number[] = [];
	for (let x = x0; x <= x1; x += 5)
		pts.push(
			x,
			r1(y + amp * (18 * Math.sin(x / 9) + 10 * Math.sin(x / 4.3 + 1) + 6 * Math.sin(x / 2.1)))
		);
	return pts;
}

// ── Step 1: the collapse ───────────────────────────────────────────────────
function collapse(): Entities {
	return {
		body: bodyOutline(140, 225, { show: ['body', 'brain', 'heart'], highlight: ['heart'] }),
		bodyL: T(140, 420, 'collapsed: no pulse', 16, { tone: 'error' }),
		tr: polygon(fib(290, 760, 90), { open: true, tone: 'error', width: 2.5 }),
		trL: T(525, 140, 'his heart’s electrical trace: chaotic, no beats', 15, { tone: 'muted' }),
		info: panel(
			300,
			175,
			460,
			[
				'pulse: none · breathing: not normal',
				'blood pumped: about 0 L a minute',
				'nearest AED: 8 minutes away',
				'what do your hands do? ?'
			],
			{ title: 'At a cricket ground', size: 17, highlight: 3 }
		)
	};
}

// ── Step 2: a quivering heart pumps nothing ────────────────────────────────
function quiver(): Entities {
	return {
		h: heart(170, 235, {
			s: 0.62,
			highlight: ['leftVentricle', 'rightVentricle'],
			label: 'ventricles: quivering'
		}),
		nL: T(560, 50, 'normal rhythm: one squeeze per QRS spike', 15, { tone: 'result' }),
		n: polygon(sinus(360, 760, 130), { open: true, tone: 'result', width: 2.5 }),
		vL: T(560, 190, 'ventricular fibrillation: quivering, no squeeze', 15, { tone: 'error' }),
		v: polygon(fib(360, 760, 240), { open: true, tone: 'error', width: 2.5 }),
		work: panel(
			360,
			300,
			400,
			[
				'normal: $70 \\text{ mL} \\times 72 \\approx 5$ L a minute',
				'fibrillation: about 0 L a minute'
			],
			{ title: 'Blood pumped', size: 16, highlight: 1 }
		)
	};
}

// ── Steps 3: the chest squeezed between breastbone and spine ───────────────
function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		pts.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return pts;
}
/** Cross-section of the chest of a person lying on their back, seen from the feet. */
function chest(p: string, cx: number, pushed: boolean): Entities {
	const top = pushed ? 205 : 170; // breastbone moves 5–6 cm down
	const cy = (top + 330) / 2;
	const ry = (330 - top) / 2;
	const hy = (top + 18 + 300) / 2;
	const hry = pushed ? 30 : 52;
	const e: Entities = {
		[`${p}c`]: polygon(oval(cx, cy, 130, ry), { tone: 'muted', fill: 0.08, width: 2 }),
		[`${p}st`]: rect(cx - 28, top, 56, 18, { tone: 'muted', fill: 0.5, width: 1.5 }),
		[`${p}sp`]: rect(cx - 24, 300, 48, 26, { tone: 'muted', fill: 0.5, width: 1.5 }),
		[`${p}h`]: polygon(oval(cx, hy, 62, hry), { tone: 'accent', fill: 0.35, width: 2 }),
		[`${p}hand`]: pushed
			? arrow(cx, top - 70, cx, top - 6, 'ink', 6)
			: arrow(cx, top - 8, cx, top - 60, 'muted', 4)
	};
	if (pushed) {
		e[`${p}out`] = arrow(cx - 58, hy - 12, cx - 120, top - 50, 'error', 3);
		e[`${p}outL`] = T(cx - 120, top - 72, 'blood out', 15, { tone: 'error' });
	} else {
		e[`${p}in`] = arrow(cx + 170, top - 40, cx + 60, hy - 14, 'blue', 3);
		e[`${p}inL`] = T(cx + 140, top - 62, 'blood in', 15, { tone: 'blue' });
	}
	return e;
}
function squeeze(): Entities {
	return {
		...chest('a', 200, true),
		aL: T(200, 50, 'push: 5–6 cm down', 17, { tone: 'accent' }),
		...chest('b', 600, false),
		bL: T(600, 50, 'release: chest springs back', 17, { tone: 'blue' }),
		stL: T(400, 175, 'breastbone', 15, { tone: 'muted' }),
		spL: T(400, 315, 'spine', 15, { tone: 'muted' }),
		hL: T(400, 250, 'heart', 15, { tone: 'accent' }),
		rate: T(400, 400, '100–120 pushes a minute, centre of the chest', 18, { w: 600 })
	};
}

// ── Step 4: how much blood can hands move? ─────────────────────────────────
function howMuch(): Entities {
	return {
		c: chart(80, 90, 260, 260, ['heart beating', 'good CPR'], [[5.04, 1.5]], {
			max: 6,
			ticks: 1,
			yLabel: 'litres a minute',
			catTones: ['result', 'accent'],
			marks: ['5.0', '1.3–1.7']
		}),
		work: panel(
			400,
			70,
			370,
			[
				'beating: $70 \\times 72 = 5040$ mL a minute',
				'CPR: about $\\tfrac14$ to $\\tfrac13$ of that',
				'$5040 \\div 4 \\approx 1260$, $5040 \\div 3 = 1680$ mL',
				'at 110 pushes: $1260 \\div 110 \\approx 11$ mL',
				'to $1680 \\div 110 \\approx 15$ mL a push'
			],
			{ title: 'Blood moved each minute', size: 16, highlight: 1 }
		),
		note: T(585, 400, 'one beat: 70 mL · one push: about 11–15 mL', 16, { tone: 'accent', w: 380 })
	};
}

// ── Step 5: minutes until the AED (slider) ─────────────────────────────────
const BX = 230;
const PX = 5; // scene units per percentage point
function wait(m: number) {
	const lo1 = Math.min(100, 7 * m);
	const hi1 = Math.min(100, 10 * m);
	const lo2 = 3 * m;
	const hi2 = 4 * m;
	const range = (a: number, b: number) => (a === b ? `${a}` : `${a}–${b}`);
	const bar = (p: string, y: number, lo: number, hi: number, tone: Tone): Entities => ({
		[`${p}a`]: rect(BX, y, Math.max(1, lo * PX), 34, { tone, fill: 0.6, width: 1.5 }),
		[`${p}b`]: rect(BX + lo * PX, y, Math.max(1, (hi - lo) * PX), 34, {
			tone,
			fill: 0.2,
			width: 1,
			dashed: true
		})
	});
	return {
		scene: {
			entities: {
				title: T(400, 50, `${m} minute${m === 1 ? '' : 's'} until the AED shock`, 20),
				...bar('n', 120, lo1, hi1, 'error'),
				nL: T(BX - 12, 137, 'no CPR', 17, { anchor: 'end', tone: 'error' }),
				nV: T(BX, 182, `survival chance lost: about ${range(lo1, hi1)} points`, 16, {
					anchor: 'start',
					tone: 'error'
				}),
				...bar('c', 230, lo2, hi2, 'result'),
				cL: T(BX - 12, 247, 'with CPR', 17, { anchor: 'end', tone: 'result' }),
				cV: T(BX, 292, `survival chance lost: about ${range(lo2, hi2)} points`, 16, {
					anchor: 'start',
					tone: 'result'
				}),
				scale: segment(BX, 340, BX + 100 * PX, 340, { width: 1.5, tone: 'muted' }),
				s0: T(BX, 362, '0', 14, { tone: 'muted' }),
				s50: T(BX + 50 * PX, 362, '50', 14, { tone: 'muted' }),
				s100: T(BX + 100 * PX, 362, '100 points', 14, { tone: 'muted' }),
				src: T(
					400,
					405,
					'rough guide from AHA figures: 7–10 a minute without CPR, 3–4 with it',
					15,
					{
						tone: 'muted',
						bold: false,
						w: 700
					}
				)
			} as Entities
		},
		metrics: {
			time: `${m} min`,
			lost: `${range(lo1, hi1)} vs ${range(lo2, hi2)} points`
		}
	};
}
const clampM = (v: unknown) => Math.max(1, Math.min(10, Math.round(Number(v) || 8)));

// ── Step 6: the shock ──────────────────────────────────────────────────────
function shock(): Entities {
	return {
		vf: polygon(fib(40, 390, 150), { open: true, tone: 'error', width: 2.5 }),
		bolt: polygon([400, 70, 384, 150, 404, 150, 392, 226, 426, 130, 404, 130, 418, 70], {
			tone: 'given',
			fill: 0.7,
			width: 1.5
		}),
		sr: polygon(sinus(440, 760, 170, 110), { open: true, tone: 'result', width: 2.5 }),
		vfL: T(215, 250, 'fibrillation', 16, { tone: 'error' }),
		bL: T(410, 250, 'shock', 16, { tone: 'given' }),
		srL: T(600, 250, 'SA node takes over', 16, { tone: 'result' }),
		flat: segment(80, 330, 330, 330, { width: 2.5, tone: 'muted' }),
		flatL: T(205, 365, 'flat line: no shock, keep pushing', 16, { tone: 'muted' }),
		aed: rect(470, 300, 250, 90, { tone: 'blue', fill: 0.12, width: 2 }),
		aedL: T(595, 330, 'AED: reads the rhythm,', 16, { tone: 'blue' }),
		aedL2: T(595, 360, 'shocks only if it should', 16, { tone: 'blue' })
	};
}

// ── Recap ──────────────────────────────────────────────────────────────────
function rules(): Entities {
	return {
		body: bodyOutline(140, 225, {
			show: ['body', 'brain', 'heart'],
			highlight: ['heart', 'brain']
		}),
		pump: arrow(150, 135, 145, 70, 'error', 3),
		r: panel(
			300,
			60,
			460,
			[
				'cardiac arrest: often fibrillation, 0 L pumped',
				'CPR: hands squeeze the heart, 1.3–1.7 L a minute',
				'100–120 pushes a minute, 5–6 cm, full recoil',
				'AED shock: stops the chaos, SA node restarts',
				'call 112, push, get the AED'
			],
			{ title: 'What CPR does', size: 16, highlight: 1 }
		)
	};
}

const START = { flow: '?', rate: '?', time: '8 min', lost: '?' };
const FLOW = { flow: '5 L → about 0 L a minute', rate: '?', time: '8 min', lost: '?' };
const PUSH = {
	flow: 'about 1.3–1.7 L a minute',
	rate: '100–120 a minute, 5–6 cm',
	time: '8 min',
	lost: '?'
};

const study: CaseStudyInput = {
	category: 'health',
	uses: ['heart-in-detail', 'circulation-disorders'],
	lesson: {
		id: 'what-cpr-does',
		title: 'What CPR really does',
		summary:
			'On television, a few pushes on the chest bring someone back to life. In reality CPR does something more modest and just as vital: your hands become the heart’s pump until a shock can reset its rhythm.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'flow', label: 'Blood pumped' },
			{ key: 'rate', label: 'Pushes' },
			{ key: 'time', label: 'Until the AED' },
			{ key: 'lost', label: 'Chance lost, no CPR vs CPR' }
		],
		steps: [
			{
				short: 'A collapse',
				chapter: 'problem',
				title: 'He has no pulse. What can your hands do?',
				body: [
					'A man watching a cricket match slumps over. He does not respond, has no pulse and is not breathing normally. Someone calls for help; the nearest <b>AED</b>, a defibrillator, is about 8 minutes away (an example).',
					'You kneel and start pushing on the centre of his chest, as the posters show. <b>What are your hands actually doing</b>, and why does it matter so much in those 8 minutes?'
				],
				changes: [
					'+ a body with the heart highlighted',
					'+ his heart’s chaotic trace',
					'+ the question'
				],
				metrics: START,
				scene: { entities: collapse() }
			},
			{
				short: 'A quivering heart',
				chapter: 'insight',
				title: 'The heart has not stopped. It is quivering',
				body: [
					'This is a <b>cardiac arrest</b>, not a heart attack. The rhythm has collapsed, often into <b>ventricular fibrillation</b>: the ventricle walls quiver out of step, so they never squeeze together. A beating heart pushes about $70 \\text{ mL} \\times 72 \\approx 5$ litres a minute; a fibrillating one, almost nothing.',
					'With no blood reaching it, the brain stops working within seconds, which is why he collapsed. After about <b>4–6 minutes</b> without oxygen, brain cells start to be permanently damaged (AHA).'
				],
				changes: [
					'− the body',
					'+ the heart, ventricles highlighted',
					'+ a normal trace and fibrillation'
				],
				metrics: FLOW,
				scene: { entities: quiver() }
			},
			{
				short: 'Hands as a pump',
				chapter: 'derive',
				title: 'Your hands squeeze the heart for it',
				body: [
					'The heart lies between the breastbone and the spine. Push the breastbone down <b>5–6 cm</b> and you squeeze the heart and raise the pressure in the whole chest, so blood is forced out into the arteries, towards the brain. That push stands in for the ventricles’ squeeze, systole.',
					'Let the chest spring fully back and blood flows in to refill the heart, like diastole. So the guidelines (AHA 2020) ask for <b>100–120 pushes a minute</b> with full recoil. For an adult who collapses, someone untrained can do chest pushes alone.'
				],
				changes: [
					'− traces',
					'+ the chest in section: pushed and released',
					'+ blood out, blood in'
				],
				metrics: PUSH,
				scene: { entities: squeeze() }
			},
			{
				short: 'How much blood',
				chapter: 'derive',
				title: 'Why so fast and so hard?',
				body: [
					'From the heart lesson: cardiac output = stroke volume × rate $= 70 \\times 72 = 5040$ mL a minute. Even good CPR moves only about <b>a quarter to a third</b> of that (a commonly quoted figure): roughly 1.3–1.7 litres a minute.',
					'At 110 pushes a minute that is only about <b>11–15 mL a push</b>, against 70 mL a beat. Each push moves little blood, so it takes many deep pushes to keep any blood moving at all.'
				],
				callout: {
					kind: 'warn',
					text: 'Stopping hurts more than it seems. The pressure that drives blood into the brain and the heart muscle builds up over several pushes and falls within seconds when you pause, so keep pauses as short as you can.'
				},
				changes: ['− the chest', '+ bars: beating heart against CPR', '+ the working'],
				metrics: PUSH,
				scene: { entities: howMuch() }
			},
			{
				short: 'Every minute',
				chapter: 'explore',
				title: 'What CPR buys while you wait',
				body: [
					'Drag the slider: the minutes until the AED arrives. Without CPR, the chance of surviving this kind of arrest falls by roughly <b>7–10 percentage points each minute</b>; with someone pushing, by about <b>3–4</b> (AHA figures, a rough guide).',
					'At 8 minutes that is 56–80 points lost without CPR, against 24–32 with it. CPR does not fix the heart; it slows the damage until something can.'
				],
				changes: [
					'− the bars and working',
					'+ slider: minutes until the AED',
					'+ chance lost, without and with CPR'
				],
				metrics: wait(8).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'm', label: 'Minutes until the AED', min: 1, max: 10, step: 1, value: 8 }
					]
				},
				scene: wait(8).scene,
				live: (v) => wait(clampM(v.m))
			},
			{
				short: 'The shock',
				chapter: 'insight',
				title: 'Only a shock resets the rhythm',
				body: [
					'The <b>AED</b> reads the heart’s rhythm through two pads. If it finds fibrillation (or one other very fast, pulseless rhythm), it tells everyone to stand clear and shocks. The shock stops the chaos for a moment, so the <b>SA node</b>, the heart’s own pacemaker, can take over again.',
					'A flat line is not shocked: there is no chaos to stop. Either way you go straight back to pushing, because a heart that restarts is weak at first.'
				],
				callout: {
					kind: 'warn',
					text: 'The film version, where pushes on the chest restart the heart, is rare in real life. CPR keeps blood moving; the shock restarts the rhythm. You need both, and CPR is what makes the shock worth giving.'
				},
				changes: [
					'− the slider and bars',
					'+ fibrillation, a shock, a normal rhythm',
					'+ a flat line'
				],
				metrics: {
					flow: 'heart pumping again',
					rate: '100–120 a minute, 5–6 cm',
					time: 'shock given',
					lost: '—'
				},
				scene: { entities: shock() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>In a <b>cardiac arrest</b> the heart often quivers (<b>ventricular fibrillation</b>) and pumps almost nothing.</li><li>Pushing 5–6 cm, 100–120 times a minute, squeezes the heart between breastbone and spine: about a quarter to a third of the normal 5 L a minute.</li><li>That slows the loss of survival chance from about 7–10 to 3–4 points a minute.</li><li>An <b>AED</b> shock stops fibrillation so the <b>SA node</b> can lead again.</li><li>Zoology used: the heart in detail; blood pressure, heart attacks and cardiac arrest.</li></ul>'
				],
				callout: {
					kind: 'next',
					text: 'In an emergency, call 112 (or 108 for an ambulance) and start pushing. Outside one, see a doctor about chest pain on effort, fainting during exercise, or a racing or skipping heartbeat; a short first-aid course teaches CPR hands-on.'
				},
				changes: ['− traces and AED', '+ the rules'],
				metrics: PUSH,
				scene: { entities: rules() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'Why does CPR need 100–120 pushes a minute when a resting heart beats only about 72 times?',
				choices: [
					{ text: 'To shock the heart back into rhythm' },
					{
						text: 'Each push moves far less blood than a heartbeat, so it takes more of them',
						correct: true
					},
					{ text: 'To make the SA node fire faster' },
					{ text: 'Because the person needs more oxygen than when awake' }
				],
				explain:
					'A push moves only about 11–15 mL, against about 70 mL a beat, so many deep pushes are needed to keep some blood flowing.'
			},
			{
				kind: 'number',
				question:
					'A heart pushes out 70 mL a beat at 72 beats a minute. If CPR moves about a quarter of that output, how many litres a minute is that?',
				answer: 1.26,
				tolerance: 0.06,
				unit: 'L',
				explain: '70 × 72 = 5040 mL a minute; a quarter of that is 1260 mL, about 1.26 litres.'
			},
			{
				kind: 'choice',
				question: 'What does an AED shock do to a fibrillating heart?',
				choices: [
					{ text: 'It squeezes the ventricles to pump blood' },
					{ text: 'It unblocks the coronary artery' },
					{ text: 'It adds the energy the heart muscle has run out of' },
					{
						text: 'It stops the chaotic activity so the SA node can set the rhythm again',
						correct: true
					}
				],
				explain:
					'The shock stops fibrillation for a moment; the heart’s own pacemaker, the SA node, then takes over.'
			}
		]
	}
};

export default study;
