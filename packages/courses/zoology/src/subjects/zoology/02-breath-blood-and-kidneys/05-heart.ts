import type { Entity } from '@dfs/engine';
import { heart } from '@dfs/kit-bio-2d';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `heart`.
 * Front view: the body's right side is on the viewer's left. Right side:
 * vena cava → right atrium → tricuspid valve → right ventricle →
 * pulmonary artery → lungs. Left side: pulmonary vein → left atrium →
 * bicuspid (mitral) valve → left ventricle → aorta → body. "Lub": the
 * atrioventricular valves closing as the ventricles start to contract;
 * "dub": the semilunar valves closing (NCERT). Resting heart rate in
 * adults about 60–100 per minute (NCERT average 72); stroke volume about
 * 70 mL, so about 5 L a minute at rest (NCERT: 72 × 70 mL ≈ 5 L).
 * Fish: two-chambered heart, single circulation. Pacemaker: the SA node
 * in the wall of the right atrium.
 * Built here from generic shapes: the double-circulation loop diagram and
 * the pulse trace.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

const CHAMBERS = ['rightAtrium', 'rightVentricle', 'leftAtrium', 'leftVentricle'];
const RIGHT = ['venaCava', 'rightAtrium', 'tricuspid', 'rightVentricle', 'pulmonaryArtery'];
const LEFT = ['pulmonaryVein', 'leftAtrium', 'bicuspid', 'leftVentricle', 'aorta'];
const VALVES = ['tricuspid', 'bicuspid', 'semilunar'];

// ── Step 5: two circuits ────────────────────────────────────────────────────
function twoCircuits(): Entities {
	return {
		lungs: rect(300, 40, 200, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		lungsL: T(400, 70, 'lungs', 18),
		body: rect(300, 345, 200, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		bodyL: T(400, 375, 'rest of the body', 18),
		rh: rect(300, 180, 92, 90, { tone: 'blue', fill: 0.3, width: 2 }),
		rhL: T(346, 215, 'right', 17),
		rhL2: T(346, 240, 'pump', 15, { bold: false }),
		lh: rect(408, 180, 92, 90, { tone: 'error', fill: 0.3, width: 2 }),
		lhL: T(454, 215, 'left', 17),
		lhL2: T(454, 240, 'pump', 15, { bold: false }),
		a1: arrow(346, 178, 346, 104, 'blue', 4),
		a2: arrow(454, 104, 454, 178, 'error', 4),
		a3: arrow(454, 272, 454, 341, 'error', 4),
		a4: arrow(346, 341, 346, 272, 'blue', 4),
		pc: T(540, 140, 'lung circuit (pulmonary)', 16, { anchor: 'start', tone: 'muted' }),
		pcN: T(540, 163, 'gentle pressure', 15, { anchor: 'start', bold: false }),
		sc: T(540, 300, 'body circuit (systemic)', 16, { anchor: 'start', tone: 'muted' }),
		scN: T(540, 323, 'high pressure', 15, { anchor: 'start', bold: false }),
		fish: T(150, 200, 'A fish has one pump', 16, { bold: false }),
		fish2: T(150, 224, 'and one circuit', 16, { bold: false })
	};
}

// ── Step 6: valves (toggle) ─────────────────────────────────────────────────
function valves(phase: string) {
	const squeeze = phase === 'squeeze';
	return {
		scene: {
			entities: {
				h: heart(400, 225, {
					beat: squeeze ? 1 : 0,
					highlight: VALVES,
					labels: VALVES,
					arrows: true
				}),
				ph: T(120, 405, squeeze ? 'ventricles squeeze' : 'ventricles fill', 18, {
					tone: squeeze ? 'error' : 'blue'
				})
			} as Entities
		},
		metrics: { sound: squeeze ? 'lub: AV valves shut' : 'dub: semilunar valves shut' }
	};
}

// ── Step 7: pulse (slider) ──────────────────────────────────────────────────
function pulse(rate: number) {
	const r = Math.max(40, Math.min(180, Math.round(rate)));
	const x0 = 60;
	const W = 680; // 6 seconds
	const pts: number[] = [x0, 230];
	const period = 60 / r; // seconds per beat
	for (let t = 0.3; t < 6 - 0.5; t += period) {
		const x = x0 + (t / 6) * W;
		pts.push(x - 6, 230, x, 150, x + 10, 210, x + 22, 200, x + 34, 230);
	}
	pts.push(x0 + W, 230);
	const litres = (r * 70) / 1000;
	return {
		scene: {
			entities: {
				trace: polygon(pts, { open: true, tone: 'error', width: 3 }),
				axis: segment(x0, 270, x0 + W, 270, { width: 1.5, tone: 'muted' }),
				ax0: T(x0, 292, '0 s', 15, { bold: false }),
				ax6: T(x0 + W, 292, '6 s', 15, { bold: false }),
				top: T(400, 80, 'Pulse felt at the wrist: one bump per beat', 17),
				info: panel(
					180,
					320,
					440,
					[`${r} beats a minute × 70 mL each ≈ ${litres.toFixed(1)} L a minute`],
					{
						size: 17
					}
				)
			} as Entities
		},
		metrics: { rate: `${r} per minute`, output: `about ${litres.toFixed(1)} L/min` }
	};
}

const lesson: LessonInput = {
	id: 'heart',
	title: 'The heart: two pumps side by side',
	summary:
		'Your heart is two pumps joined together. The right side sends blood to the lungs, the left side sends it round the body, and four valves keep it all moving one way: lub-dub.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['blood'],
	metrics: [
		{ key: 'rate', label: 'Heart rate' },
		{ key: 'output', label: 'Pumped each minute' },
		{ key: 'sound', label: 'Heart sound' }
	],
	goals: [
		{ text: 'Name the four chambers of the heart', step: 2 },
		{ text: 'Trace blood through the right side and the left side', step: 4 },
		{ text: 'Explain why mammals have a double circulation', step: 5 },
		{ text: 'Explain what makes the “lub-dub” sounds', step: 6 },
		{ text: 'Relate pulse, heart rate and blood pumped per minute', step: 7 }
	],
	steps: [
		{
			short: 'Two sides?',
			chapter: 'problem',
			title: 'Why does your heart have two sides that never mix?',
			body: [
				'Your heart is a fist-sized lump of muscle in the middle of your chest, tilted to the left. A wall of muscle runs down its middle, and in a healthy adult heart no blood ever crosses it.',
				'Why build one heart as two separate halves? What does each side do?'
			],
			callout: {
				kind: 'concept',
				text: 'Diagrams show the heart as if you are facing the person, so the body’s right side is on your left. Every heart picture in this course follows that rule.'
			},
			changes: ['+ the heart’s outline and dividing wall', '+ the body’s right and left marked'],
			metrics: { rate: '?', output: '?', sound: '?' },
			scene: {
				entities: {
					h: heart(360, 225, {
						s: 0.9,
						show: ['muscle', 'septum'],
						labels: ['septum'],
						sides: true
					}),
					q: T(700, 225, '?', 48, { tone: 'unknown' })
				}
			}
		},
		{
			short: 'Four chambers',
			chapter: 'explore',
			title: 'Four rooms: two atria above, two ventricles below',
			body: [
				'Each side has two chambers. On top, a thin-walled <b>atrium</b> (plural <i>atria</i>) collects blood coming back to the heart. Below it, a thick-walled <b>ventricle</b> pumps blood out.',
				'So there are four chambers: right atrium, right ventricle, left atrium, left ventricle. The wall between the two sides is the <b>septum</b>.'
			],
			changes: ['+ the four chambers', '+ their labels'],
			metrics: { rate: '?', output: '?', sound: '?' },
			scene: {
				entities: {
					h: heart(400, 225, {
						show: ['muscle', 'septum', ...CHAMBERS],
						labels: ['septum', ...CHAMBERS],
						sides: true
					})
				}
			}
		},
		{
			short: 'Right side → lungs',
			chapter: 'explore',
			title: 'The right side pumps blood to the lungs',
			body: [
				'Blood that has given up oxygen to the body returns through two large veins, the <b>venae cavae</b>, into the right atrium. It passes the <b>tricuspid valve</b> into the right ventricle.',
				'The right ventricle pumps it into the <b>pulmonary artery</b>, which takes it to the lungs to pick up oxygen and drop off carbon dioxide.'
			],
			callout: {
				kind: 'warn',
				text: 'Blue here is a map colour for oxygen-poor blood; that blood is dark red. And note: the pulmonary artery carries oxygen-poor blood. An artery is any vessel leading away from the heart.'
			},
			changes: [
				'+ the vessels and valves',
				'+ flow arrows',
				'~ right side highlighted and labelled'
			],
			metrics: { rate: '?', output: '?', sound: '?' },
			scene: { entities: { h: heart(400, 225, { highlight: RIGHT, labels: RIGHT, arrows: true }) } }
		},
		{
			short: 'Left side → body',
			chapter: 'explore',
			title: 'The left side pumps blood to the whole body',
			body: [
				'Oxygen-rich blood comes back from the lungs in the <b>pulmonary veins</b> into the left atrium. It passes the <b>bicuspid valve</b> (also called the mitral valve) into the left ventricle.',
				'The left ventricle pumps it into the <b>aorta</b>, the body’s largest artery, which branches to every organ. Its wall is the thickest in the heart, because it pushes blood all the way to your toes and brain.'
			],
			changes: ['~ left side highlighted and labelled', '− right side labels'],
			metrics: { rate: '?', output: '?', sound: '?' },
			scene: { entities: { h: heart(400, 225, { highlight: LEFT, labels: LEFT, arrows: true }) } }
		},
		{
			short: 'Why two pumps',
			chapter: 'derive',
			title: 'Why two pumps: blood passes the heart twice',
			body: [
				'Follow one red cell: right side → lungs → left side → body → right side again. It passes through the heart <b>twice</b> on each full trip. This is <b>double circulation</b>.',
				'The lung capillaries are delicate and need gentle pressure, or fluid would leak into the air sacs. The body needs high pressure to reach every organ. Blood loses most of its push squeezing through the lungs, so a second pump gives it fresh force.'
			],
			callout: {
				kind: 'insight',
				text: 'Keeping the sides apart also means oxygen-rich and oxygen-poor blood never mix, so the body gets the richest possible blood. A fish heart has one pump: blood goes heart → gills → body → heart, slowly.'
			},
			changes: ['− the heart drawing', '+ two pumps with a lung circuit and a body circuit'],
			metrics: { rate: '?', output: '?', sound: '?' },
			scene: { entities: twoCircuits() }
		},
		{
			short: 'Lub-dub',
			chapter: 'explore',
			title: 'Valves keep blood moving one way: lub-dub',
			body: [
				'Switch between filling and squeezing. When the ventricles squeeze, the pressure slams the tricuspid and bicuspid valves shut, stopping blood going back into the atria. That closing makes the first sound, <b>“lub”</b>.',
				'When the ventricles relax, blood in the arteries starts to fall back, and the <b>semilunar valves</b> at the base of the aorta and pulmonary artery snap shut: <b>“dub”</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A doctor listening with a stethoscope can hear a leaky or stiff valve as an extra whooshing sound, a heart murmur.'
			},
			changes: ['+ the whole heart, valves labelled', '+ switch: filling or squeezing'],
			metrics: valves('fill').metrics,
			interact: {
				kind: 'toggle',
				key: 'phase',
				label: 'Ventricles',
				value: 'fill',
				options: [
					{ value: 'fill', label: 'Filling' },
					{ value: 'squeeze', label: 'Squeezing' }
				]
			},
			scene: valves('fill').scene,
			live: (v) => valves(String(v.phase))
		},
		{
			short: 'Pulse and rate',
			chapter: 'explore',
			title: 'Your pulse counts the beats',
			body: [
				'Each squeeze of the left ventricle sends a pressure wave along the arteries. You feel it as a <b>pulse</b> in your wrist or neck. In adults at rest, the heart beats about <b>60 to 100 times a minute</b>.',
				'Drag the slider. Each beat pushes out about 70 mL at rest, so about 5 litres a minute: your whole blood supply, once round. In hard exercise the rate and the amount per beat both rise.'
			],
			callout: {
				kind: 'concept',
				text: 'The beat starts in the heart itself, at a small patch of special muscle in the wall of the right atrium: the pacemaker (SA node). Nerves and hormones such as adrenaline only speed it up or slow it down.'
			},
			changes: ['− the heart', '+ a pulse trace', '+ slider: heart rate'],
			metrics: pulse(72).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'bpm', label: 'Heart rate (per minute)', min: 50, max: 180, step: 1, value: 72 }
				]
			},
			scene: pulse(72).scene,
			live: (v) => pulse(Number(v.bpm) || 72)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Four chambers: two <b>atria</b> collect, two <b>ventricles</b> pump. A <b>septum</b> keeps the sides apart.</li><li>Right side: vena cava → right atrium → tricuspid → right ventricle → pulmonary artery → lungs.</li><li>Left side: pulmonary vein → left atrium → bicuspid → left ventricle (thickest wall) → aorta → body.</li><li><b>Double circulation:</b> blood passes the heart twice per trip.</li><li>“Lub”: AV valves close; “dub”: semilunar valves close. Resting rate about 60–100 a minute.</li></ul>',
				'Exam words: atrium, ventricle, septum, tricuspid, bicuspid (mitral), semilunar valves, aorta, vena cava, pulmonary artery and vein, double circulation.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why does a nurse take blood from a vein and not an artery?'
			},
			changes: ['− pulse trace', '+ the fully labelled heart as a revision card'],
			metrics: {
				rate: 'about 60–100 per minute',
				output: 'about 5 L/min at rest',
				sound: 'lub-dub'
			},
			scene: { entities: { h: heart(400, 225, { labels: true, arrows: true }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which chamber has the thickest wall, and why?',
			choices: [
				{ text: 'Right atrium: it receives blood from the whole body' },
				{ text: 'Left ventricle: it pumps blood round the whole body', correct: true },
				{ text: 'Right ventricle: it pumps blood to the lungs' },
				{ text: 'Left atrium: it holds oxygen-rich blood' }
			],
			explain:
				'The left ventricle must push blood through the entire body at high pressure, so it has the most muscle.'
		},
		{
			kind: 'choice',
			question: 'Which blood vessel carries oxygen-poor blood away from the heart?',
			choices: [
				{ text: 'The aorta' },
				{ text: 'The pulmonary vein' },
				{ text: 'The pulmonary artery', correct: true }
			],
			explain:
				'The pulmonary artery takes oxygen-poor blood from the right ventricle to the lungs; “artery” means it leads away from the heart.'
		},
		{
			kind: 'choice',
			question: 'A doctor hears the “dub” sound. What has happened?',
			choices: [
				{ text: 'The atria contracted' },
				{ text: 'The tricuspid and bicuspid valves closed' },
				{ text: 'Blood rushed into the lungs' },
				{ text: 'The semilunar valves at the base of the arteries closed', correct: true }
			],
			explain: '“Dub” is the semilunar valves snapping shut as the ventricles relax.'
		},
		{
			kind: 'number',
			question:
				'A resting heart beats 75 times a minute and pushes out 70 mL each beat. How many litres does it pump in one minute?',
			answer: 5.25,
			tolerance: 0.05,
			unit: 'L',
			explain: '$75 \\times 70 = 5250$ mL, which is 5.25 litres a minute.'
		}
	]
};

export default lesson;
