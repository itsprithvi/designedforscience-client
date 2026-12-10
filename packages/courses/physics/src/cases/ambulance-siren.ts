import type { Entity } from '@dfs/engine';
import { circle, counter, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/ambulance-siren.md
 * No physics kit yet: the ambulance is drawn as in the doppler-effect lesson
 * (rect body and cab, a red "+" text, circle wheels, a counter siren light;
 * ids amb*). Crests in the air along the road are short vertical segments
 * (ids cA1–cA4 ahead, cB1–cB4 behind), placed from the siren light at
 * 150 scene units per metre, so they slide when the speed changes.
 *
 * Numbers (checked with python3): sound 343 m/s, siren 700 Hz, so the crests
 * are 343 ÷ 700 = 0.490 m apart at rest. At 25 m/s the ambulance moves
 * 25 ÷ 700 = 0.036 m between crests: ahead 318 ÷ 700 = 0.454 m → 755 Hz,
 * behind 368 ÷ 700 = 0.526 m → 652 Hz, a drop of 103 Hz. Slider 0–40 m/s:
 * 40 m/s → 792 and 627 Hz. Backwards: 755 ÷ 652 = 1.158, so
 * v_s = 343 × 0.158 ÷ 2.158 ≈ 25 m/s.
 */

type Entities = Record<string, Entity>;

const V = 343; // m/s, sound in still air at 20 °C
const F = 700; // Hz, the siren
const VS = 25; // m/s, the ambulance (90 km/h)
const PX = 150; // scene units per metre for the crests

const ahead = (vs: number) => (F * V) / (V - vs);
const behind = (vs: number) => (F * V) / (V + vs);
const hz = (f: number) => `${Math.round(f)} Hz`;

/** Ambulance (as in the doppler-effect lesson), wheels on y = gy, centred near x. */
function ambulance(x: number, gy: number): Entities {
	return {
		ambB: rect(x - 70, gy - 65, 120, 50, { tone: 'given', fill: 0.15, width: 2 }),
		ambC: rect(x + 50, gy - 50, 32, 35, { tone: 'given', fill: 0.45, width: 2 }),
		ambX: text(x - 10, gy - 40, '+', { size: 32, tone: 'error', bold: true }),
		ambW1: circle(x - 40, gy - 11, 11, { filled: true }),
		ambW2: circle(x + 55, gy - 11, 11, { filled: true }),
		ambS: counter(x - 10, gy - 73, { r: 7, tone: 'error' })
	};
}

// ── Steps 1–2: at the roadside ──────────────────────────────────────────────
function roadside(revealed: boolean): Entities {
	return {
		top: text(400, 45, 'siren: 700 Hz, all the time', { size: 20 }),
		come: text(220, 120, revealed ? 'while it comes: 755 Hz' : 'while it comes: ? Hz', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		}),
		gone: text(590, 120, revealed ? 'after it passes: 652 Hz' : 'after it passes: ? Hz', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		}),
		go: segment(240, 205, 310, 205, { arrow: 'end', width: 3, tone: 'blue' }),
		goL: text(275, 182, '25 m/s (90 km/h)', { size: 16, tone: 'blue' }),
		ground: segment(30, 330, 770, 330, { width: 4, tone: 'muted' }),
		...ambulance(200, 330),
		crew: text(200, 360, 'paramedics hear 700 Hz', { size: 15, tone: 'muted' }),
		you: counter(620, 300, { r: 26, style: 'person' }),
		youL: text(620, 358, 'you', { size: 16 }),
		q: text(400, 405, revealed ? 'a drop of about 103 Hz' : 'What do you hear?', {
			size: 20,
			tone: revealed ? 'result' : 'unknown'
		})
	};
}

// ── Steps 3, 5 and 7: crests along the road ─────────────────────────────────
const AX = 400; // ambulance centre
const GY = 300; // road
const SX = AX - 10; // the siren light

function crests(vs: number) {
	const la = (V - vs) / F;
	const lb = (V + vs) / F;
	const e: Entities = {
		top: text(400, 40, `ambulance at ${vs} m/s →, siren 700 Hz`, { size: 18 }),
		ground: segment(30, GY, 770, GY, { width: 4, tone: 'muted' }),
		...ambulance(AX, GY)
	};
	for (let k = 1; k <= 4; k++) {
		e[`cA${k}`] = segment(SX + k * la * PX, 110, SX + k * la * PX, 200, {
			width: 3,
			tone: 'blue'
		});
		e[`cB${k}`] = segment(SX - k * lb * PX, 110, SX - k * lb * PX, 200, {
			width: 3,
			tone: 'blue'
		});
	}
	const a1 = SX + la * PX;
	const a2 = SX + 2 * la * PX;
	const b1 = SX - lb * PX;
	const b2 = SX - 2 * lb * PX;
	Object.assign(e, {
		gapA: segment(a1, 85, a2, 85, { arrow: 'both', width: 2, tone: 'result' }),
		gapB: segment(b2, 85, b1, 85, { arrow: 'both', width: 2, tone: 'result' }),
		gapAL: text(a2 + 10, 85, `${la.toFixed(3)} m`, { size: 15, anchor: 'start', tone: 'result' }),
		gapBL: text(b2 - 10, 85, `${lb.toFixed(3)} m`, { size: 15, anchor: 'end', tone: 'result' }),
		pB: counter(50, 270, { r: 20, style: 'person' }),
		pA: counter(750, 270, { r: 20, style: 'person' }),
		hBL: text(200, 345, `behind: crests ${lb.toFixed(3)} m apart`, { size: 16 }),
		hB: text(200, 380, `you hear ${hz(behind(vs))}`, { size: 18, tone: 'result' }),
		hAL: text(600, 345, `ahead: crests ${la.toFixed(3)} m apart`, { size: 16 }),
		hA: text(600, 380, `you hear ${hz(ahead(vs))}`, { size: 18, tone: 'result' })
	});
	return {
		scene: { entities: e },
		metrics: {
			vs: `${vs} m/s`,
			hi: hz(ahead(vs)),
			lo: hz(behind(vs)),
			drop: hz(ahead(vs) - behind(vs))
		}
	};
}

// ── Step 6: hear the speed ──────────────────────────────────────────────────
function hearSpeed(): Entities {
	return {
		you: counter(120, 200, { r: 30, style: 'person' }),
		youL: text(120, 262, 'you', { size: 16 }),
		n1: text(200, 150, 'coming: 755 Hz', { size: 19, tone: 'given', anchor: 'start' }),
		n2: text(200, 200, 'going: 652 Hz', { size: 19, tone: 'given', anchor: 'start' }),
		res: text(200, 330, 'speed ≈ 25 m/s = 90 km/h', { size: 19, tone: 'result' }),
		work: panel(
			420,
			80,
			350,
			[
				'ratio: $755 \\div 652 = 1.158$',
				'$\\dfrac{343 + v_s}{343 - v_s} = 1.158$',
				'$1.158 \\times (343 - v_s) = 343 + v_s$',
				'$v_s = \\dfrac{0.158 \\times 343}{2.158} \\approx 25$ m/s'
			],
			{ title: 'From the two notes', size: 17, lineH: 44, highlight: 3 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'transport',
	uses: ['doppler-effect', 'wave-speed'],
	lesson: {
		id: 'ambulance-siren',
		title: 'Why a passing siren drops in pitch',
		summary:
			'An ambulance’s siren sounds higher as it races towards you and lower as it drives away, yet the siren never changes. Work out the two notes, and use them to find the ambulance’s speed.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'vs', label: 'Ambulance speed' },
			{ key: 'hi', label: 'Coming' },
			{ key: 'lo', label: 'Going' },
			{ key: 'drop', label: 'Drop' }
		],
		steps: [
			{
				short: 'The passing siren',
				chapter: 'problem',
				title: 'Why does the siren’s note drop?',
				body: [
					'An ambulance races along the road at <b>25 m/s</b> (90 km/h). Its siren sends out a steady <b>700 Hz</b>: the paramedics inside hear that note all the time.',
					'You stand at the roadside. As it comes towards you the siren sounds high, and the moment it passes, the note drops. What notes do you hear?'
				],
				changes: ['+ road and ambulance', '+ you, at the roadside', '+ the two notes: ? Hz'],
				metrics: { vs: '25 m/s', hi: '?', lo: '?', drop: '?' },
				scene: { entities: roadside(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How much higher?',
				body: [
					'Take sound to travel through still air at <b>343 m/s</b>, as at 20 °C. The ambulance keeps a steady 25 m/s towards you.'
				],
				revealBody: [
					'<b>About 755 Hz</b> while it comes, then about 652 Hz after it passes: a drop of about 103 Hz. The next steps show where those numbers come from.'
				],
				changes: ['~ (after you answer) the two notes'],
				metrics: { vs: '25 m/s', hi: '?', lo: '?', drop: '?' },
				predict: {
					question: 'While the ambulance comes towards you, what note do you hear?',
					choices: [
						{
							text: '700 Hz: it only gets louder',
							hint: 'Loudness does change, but so does the note: listen to a real siren go past. The motion changes how often the crests reach you.'
						},
						{
							text: '725 Hz: 700 plus the 25 m/s',
							hint: 'A speed in m/s and a frequency in Hz are different things, so they can’t be added. What matters is how much the motion squashes the waves.'
						},
						{ text: 'About 755 Hz', correct: true },
						{
							text: '1400 Hz: twice as high',
							hint: 'That would need the crests squashed to half their spacing. The ambulance would have to drive at half the speed of sound, about 170 m/s.'
						}
					]
				},
				scene: { entities: roadside(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: roadside(true) },
								metrics: { vs: '25 m/s', hi: '755 Hz', lo: '652 Hz', drop: '103 Hz' }
							}
						: {}
			},
			{
				short: 'Squashed crests',
				chapter: 'insight',
				title: 'The crests bunch up in front',
				body: [
					'Standing still, the siren sends a crest every $\\tfrac{1}{700}$ s, and each one races off at 343 m/s. So the crests are $343 \\div 700 = 0.490$ m apart: that is the <b>wavelength</b>.',
					'Moving, the ambulance <b>chases its own crests</b>. Between one crest and the next it drives $25 \\div 700 = 0.036$ m forward. Ahead, the crests are only 0.454 m apart. Behind, they are stretched to 0.526 m.'
				],
				changes: ['− the roadside', '+ crests in the air, ahead and behind', '+ the two gaps'],
				metrics: { vs: '25 m/s', hi: '?', lo: '?', drop: '?' },
				scene: {
					entities: {
						...crests(VS).scene.entities,
						hB: text(200, 380, 'you hear ? Hz', { size: 18, tone: 'unknown' }),
						hA: text(600, 380, 'you hear ? Hz', { size: 18, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Closer crests, higher note',
				body: [
					'Sound still travels at 343 m/s, so the note you hear is $f = v \\div \\lambda$, as in the wave-speed lesson. Ahead: $343 \\div 0.454 \\approx 755$ Hz. Behind: $343 \\div 0.526 \\approx 652$ Hz.',
					'In one line: coming, $f\\,\\dfrac{v}{v - v_s} = 700 \\times \\dfrac{343}{318} = 755$ Hz; going, $700 \\times \\dfrac{343}{368} = 652$ Hz.'
				],
				callout: {
					kind: 'warn',
					text: 'The crests ahead do not travel faster: sound always moves through the air at 343 m/s. The siren doesn’t change either. Only the <b>spacing</b> of the crests changes, and closer crests arrive more often: a higher note.'
				},
				changes: ['− the crests', '+ the working', '+ table of both notes'],
				metrics: { vs: '25 m/s', hi: '755 Hz', lo: '652 Hz', drop: '103 Hz' },
				scene: {
					entities: {
						calc: panel(
							30,
							60,
							420,
							[
								'at rest: $\\lambda = \\dfrac{343}{700} = 0.490$ m',
								'ahead: $\\lambda = \\dfrac{343 - 25}{700} = 0.454$ m',
								'behind: $\\lambda = \\dfrac{343 + 25}{700} = 0.526$ m',
								'coming: $700 \\times \\dfrac{343}{318} = 755$ Hz',
								'going: $700 \\times \\dfrac{343}{368} = 652$ Hz'
							],
							{ title: 'Gap, then note', size: 16, lineH: 36, highlight: 3 }
						),
						both: table(
							475,
							100,
							[
								['', 'ahead', 'behind'],
								['gap', '0.454 m', '0.526 m'],
								['you hear', '755 Hz', '652 Hz']
							],
							{ colW: [105, 95, 95], rowH: 46, size: 16, highlightRow: 2, tone: 'accent' }
						),
						rule: text(620, 290, 'closer crests: higher note', { size: 16, tone: 'result' })
					}
				}
			},
			{
				short: 'Faster or slower',
				chapter: 'explore',
				title: 'Drag the speed',
				body: [
					'Drag the slider. Standing still, the crests are 0.490 m apart all round and everyone hears 700 Hz.',
					'The faster the ambulance, the more it squashes the crests ahead and stretches them behind, so the <b>bigger the drop</b>. At 40 m/s (144 km/h, a fast train) the note falls from 792 Hz to 627 Hz.'
				],
				changes: ['− the working', '+ crests again', '+ speed slider'],
				metrics: crests(VS).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'vs', label: 'Ambulance speed (m/s)', min: 0, max: 40, step: 5, value: 25 }
					]
				},
				scene: crests(VS).scene,
				live: (vars) => {
					const vs = Math.round(Number(vars.vs) / 5) * 5;
					return crests(Math.min(40, Math.max(0, vs)));
				}
			},
			{
				short: 'Hear the speed',
				chapter: 'insight',
				title: 'The drop tells you the speed',
				body: [
					'Work backwards. You hear 755 Hz, then 652 Hz. Coming the note is $f\\dfrac{v}{v - v_s}$ and going it is $f\\dfrac{v}{v + v_s}$, so their ratio is $\\dfrac{v + v_s}{v - v_s}$: the siren’s own note cancels.',
					'Solve it and you get $v_s \\approx 25$ m/s. <b>The size of the drop gives the speed</b>, even if you don’t know the siren’s note.'
				],
				callout: {
					kind: 'tip',
					text: 'Police speed guns use the same idea with radio waves: they bounce waves off a car and measure how much the frequency has changed.'
				},
				changes: [
					'− slider and crests',
					'+ the two notes you heard',
					'+ working back to the speed'
				],
				metrics: { vs: '25 m/s', hi: '755 Hz', lo: '652 Hz', drop: '103 Hz' },
				scene: { entities: hearSpeed() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The siren always sends 700 Hz, and sound always travels at 343 m/s.</li><li>A moving siren squashes the crests ahead (0.454 m) and stretches them behind (0.526 m).</li><li>Note heard $= v \\div \\lambda$: about 755 Hz coming, 652 Hz going.</li><li>Faster ambulance, bigger drop; the drop gives its speed.</li><li>Physics used: the Doppler effect; wave speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Doppler weather radar uses the same effect to measure how fast rain is moving, and some bats use it to track flying insects.'
				},
				changes: ['− the working', '+ crests at 25 m/s'],
				metrics: crests(VS).metrics,
				scene: crests(VS).scene
			}
		]
	}
};

export default study;
