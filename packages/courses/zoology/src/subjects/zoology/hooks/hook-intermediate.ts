import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline, bodyOrganAt, lungs } from '@dfs/kit-bio-2d';
import { axes, circle, group, panel, plot, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/zoology/hooks/README.md, `hook-intermediate`.
 * Physiology (Guyton; NCERT Class 11 "Breathing and exchange of gases"):
 * the main drive to breathe is rising CO₂ and the acidity it causes, sensed
 * mainly by chemosensitive cells in the medulla of the brainstem. Sensors in
 * the carotid and aortic bodies respond to low O₂, strongly only once O₂ has
 * fallen a lot. Blood leaving the lungs is normally about 97 % saturated, so
 * fast breathing adds little oxygen but washes out CO₂: the urge comes later
 * while O₂ keeps falling, which can cause shallow-water blackout.
 *
 * The breath-hold graph is an ILLUSTRATIVE model of someone swimming under
 * water (levels on a 0–110 scale, not real units): CO₂ rises linearly at
 * 0.35 per second from 40 (after normal breathing) or 20 (after fast
 * breathing, about half) and the urge comes at 66; O₂ falls as
 * 100 − t²/240 (start 102 after fast breathing) and blackout comes at 40.
 * Normal: urge ≈ 74 s, blackout 120 s. Fast first: blackout ≈ 122 s, urge
 * ≈ 131 s. Real timings vary widely between people.
 */

type Entities = Record<string, Entity>;

// ---- The model ------------------------------------------------------------------

const URGE = 66;
const BLACKOUT = 40;
const RISE = 0.35;
const FALL = 1 / 240;
const T_MAX = 180;

const co2 = (t: number, fast: boolean) => (fast ? 20 : 40) + RISE * t;
const o2 = (t: number, fast: boolean) => (fast ? 102 : 100) - FALL * t * t;
/** Seconds until the urge to breathe: CO₂ reaches URGE. */
const urgeAt = (fast: boolean) => (URGE - (fast ? 20 : 40)) / RISE;
/** Seconds until blackout: O₂ falls to BLACKOUT. */
const blackoutAt = (fast: boolean) => Math.sqrt(((fast ? 102 : 100) - BLACKOUT) / FALL);

const URGE_N = urgeAt(false); // ≈ 74 s
const URGE_F = urgeAt(true); // ≈ 131 s
const OUT_N = blackoutAt(false); // 120 s
const OUT_F = blackoutAt(true); // ≈ 122 s

function curve(f: (t: number) => number, upTo: number): number[] {
	const pts: number[] = [];
	for (let t = 0; t <= upTo; t += 5) pts.push(t, Number(f(t).toFixed(2)));
	if (upTo % 5) pts.push(upTo, Number(f(upTo).toFixed(2)));
	return pts.length >= 4 ? pts : [0, f(0), 0.01, f(0.01)];
}

function status(t: number, fast: boolean) {
	const urge = t >= urgeAt(fast);
	const out = t >= blackoutAt(fast);
	return {
		time: `${Math.round(t)} s`,
		urge: urge ? 'strong: breathe!' : t >= urgeAt(fast) * 0.7 ? 'growing' : 'none yet',
		oxygen: out ? 'too low: blackout' : o2(t, fast) < 75 ? 'falling' : 'plenty'
	};
}

// ---- Pictures --------------------------------------------------------------------

const G = { x: 80, y: 60, w: 440, h: 300, xmin: 0, xmax: T_MAX, ymin: 0, ymax: 110 };

/** The graph after `t` seconds; the curves stop at a blackout (the model ends there). */
function graph(t: number, fast: boolean): Entities {
	const end = Math.min(t, Math.round(blackoutAt(fast)));
	return {
		ax: axes(G, { xstep: 30, ystep: 20, xlabel: 'seconds', ylabel: 'level (model)' }),
		urgeLine: plot(G, [0, URGE, T_MAX, URGE], { tone: 'given', dashed: true, width: 2 }),
		urgeL: text(612, 172, `urge to breathe`, { size: 15, tone: 'given' }),
		urgeL2: text(612, 193, `when $\\ce{CO2}$ reaches here`, {
			size: 14,
			tone: 'given',
			bold: false
		}),
		outLine: plot(G, [0, BLACKOUT, T_MAX, BLACKOUT], { tone: 'error', dashed: true, width: 2 }),
		outL: text(612, 243, 'blackout when', { size: 15, tone: 'error' }),
		outL2: text(612, 264, '$\\ce{O2}$ falls to here', { size: 14, tone: 'error', bold: false }),
		co2: plot(
			G,
			curve((s) => co2(s, fast), end),
			{ tone: 'unknown', width: 3.5 }
		),
		o2: plot(
			G,
			curve((s) => o2(s, fast), end),
			{ tone: 'blue', width: 3.5 }
		),
		co2L: text(612, 80, '$\\ce{CO2}$ in the blood', { size: 17, tone: 'unknown' }),
		o2L: text(612, 112, '$\\ce{O2}$ in the blood', { size: 17, tone: 'blue' }),
		model: text(300, 418, 'a simple model: real timings vary from person to person', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

function marker(id: string, t: number, label: string, tone: Tone, y: number): Entities {
	const x = G.x + (t / T_MAX) * G.w;
	return {
		[id]: segment(x, G.y + 10, x, G.y + G.h, { tone, width: 2.5 }),
		[`${id}L`]: text(x, y, label, { size: 15, tone })
	};
}

function compareScene(fast: boolean): Entities {
	const urge = fast ? URGE_F : URGE_N;
	const out = fast ? OUT_F : OUT_N;
	return {
		...graph(T_MAX, fast),
		...marker('mUrge', urge, `urge ${Math.round(urge)} s`, 'given', 48),
		...marker('mOut', out, `blackout ${Math.round(out)} s`, 'error', fast ? 30 : 48),
		verdict: text(650, 330, fast ? 'blackout comes first' : 'urge comes first', {
			size: 18,
			tone: fast ? 'error' : 'result'
		})
	};
}

function puzzleScene(): Entities {
	return {
		chest: lungs(230, 225, { s: 0.75, breath: 1 }),
		watch: circle(590, 150, 62, { tone: 'muted' }),
		watchTop: rect(578, 76, 24, 12, { tone: 'muted', fill: 0.5, width: 1.6 }),
		watchT: text(590, 150, '1:00', { size: 30 }),
		q1: text(590, 270, 'What makes you gasp?', { size: 24, tone: 'unknown' }),
		q2: text(590, 320, '?', { size: 44, tone: 'unknown' })
	};
}

function sensorScene(): Entities {
	const b = bodyOutline(150, 225, { highlight: 'brain', show: ['body', 'brain', 'lungs'] });
	const [bx, by] = bodyOrganAt(b, 'brain');
	return {
		body: b,
		ptr: segment(bx + 22, by, 300, 70, { tone: 'accent', width: 2 }),
		ptrL: text(390, 60, 'brainstem sensors', { size: 17, tone: 'accent' }),
		chem: panel(
			300,
			110,
			470,
			[
				'$\\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$',
				'more $\\ce{CO2}$ → more acid in the blood',
				'brainstem senses it → breathe harder',
				'low-$\\ce{O2}$ sensors (in the neck) act late'
			],
			{ size: 17, lineH: 44 }
		)
	};
}

function timeline(id: string, y: number, title: string, urge: number, out: number): Entities {
	const X0 = 110;
	const W = 600;
	const xs = (t: number) => X0 + (t / T_MAX) * W;
	const first = urge < out;
	return {
		[`${id}T`]: text(X0, y - 38, title, { size: 17, anchor: 'start' }),
		[`${id}Bar`]: rect(X0, y - 12, W, 24, { tone: 'muted', fill: 0.08, width: 1.6 }),
		[`${id}Safe`]: rect(X0, y - 12, xs(Math.min(urge, out)) - X0, 24, {
			tone: first ? 'result' : 'error',
			fill: 0.3,
			width: 0
		}),
		[`${id}U`]: segment(xs(urge), y - 20, xs(urge), y + 20, { tone: 'given', width: 4 }),
		[`${id}UL`]: text(xs(urge), y + 38, `urge ${Math.round(urge)} s`, { size: 15, tone: 'given' }),
		[`${id}O`]: segment(xs(out), y - 20, xs(out), y + 20, { tone: 'error', width: 4 }),
		[`${id}OL`]: text(
			xs(out) + (first ? 0 : 40),
			y + (first ? 38 : -38),
			`blackout ${Math.round(out)} s`,
			{
				size: 15,
				tone: 'error'
			}
		)
	};
}

function dangerScene(): Entities {
	return {
		...timeline('n', 110, 'Normal breathing, then hold', URGE_N, OUT_N),
		...timeline('f', 260, 'Fast breathing first, then hold', URGE_F, OUT_F),
		gap: text(400, 170, 'in this model, about 45 seconds of warning', {
			size: 16,
			tone: 'result',
			bold: false
		}),
		water: polygon([20, 360, 780, 360, 780, 430, 20, 430], { tone: 'blue', fill: 0.18, width: 2 }),
		waterL: text(400, 395, 'under water, a blackout without warning can drown you', {
			size: 16,
			tone: 'blue'
		})
	};
}

// ---- Recap: module cards ---------------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 220;
	const h = 160;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 38, cx - w / 2, top + 38],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 19, num, { size: 20 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 60 + i * 22, t, { size: 16 });
	});
	const hy = top + 60 + title.length * 22 + 12;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 21, t, { size: 15, bold: false });
	});
	return out;
}

const recapScene = (): Entities => ({
	...moduleCard(
		'm05',
		150,
		40,
		'teal',
		'05',
		['Diversity and', 'tissues'],
		['phyla and the', 'four tissues']
	),
	...moduleCard(
		'm06',
		400,
		40,
		'error',
		'06',
		['Body systems', 'in depth'],
		['gut, lungs,', 'blood, kidneys']
	),
	...moduleCard(
		'm07',
		650,
		40,
		'given',
		'07',
		['Muscles, nerves', 'and senses'],
		['how signals', 'move you']
	),
	...moduleCard(
		'm08',
		275,
		240,
		'unknown',
		'08',
		['Hormones and', 'reproduction'],
		['chemical', 'messages']
	),
	...moduleCard(
		'm09',
		525,
		240,
		'result',
		'09',
		['Immunity and', 'disease'],
		['how the body', 'defends itself']
	)
});

// ---- Lesson ----------------------------------------------------------------------

const START = { time: '0 s', urge: '?', oxygen: '?' };

const hook: LessonInput = {
	id: 'hook-intermediate',
	title: 'What makes you gasp?',
	summary:
		'Hold your breath and the urge to breathe soon becomes overwhelming. Is your body running out of oxygen?',
	level: 'intermediate',
	minutes: 3,
	requires: [],
	version: 1,
	goals: [],
	metrics: [
		{ key: 'time', label: 'Holding' },
		{ key: 'urge', label: 'Urge to breathe' },
		{ key: 'oxygen', label: 'Oxygen' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'Hold your breath',
			body: [
				'Take a normal breath and hold it. For a while it is easy. Then, after a minute or so, the urge to breathe grows until you cannot ignore it.',
				'Most people say the alarm is your body <b>running out of oxygen</b>. Is it?'
			],
			changes: ['+ lungs (full)', '+ stopwatch', '+ question'],
			metrics: START,
			scene: { entities: puzzleScene() }
		},
		{
			short: 'Hold it',
			chapter: 'explore',
			title: 'Which line sets off the alarm?',
			body: [
				'Drag the slider to hold your breath for longer. This is a simple model of someone swimming under water, so oxygen is used fairly fast.',
				'Watch the moment the urge strikes. <b>Oxygen is still high</b>: it is the carbon dioxide, rising steadily, that crosses the line first.'
			],
			changes: ['− lungs', '+ graph', '+ slider'],
			metrics: START,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Seconds holding', min: 0, max: 100, step: 5, value: 0 }]
			},
			scene: { entities: graph(0, false) },
			live: (v) => {
				const t = Math.min(100, Math.max(0, Math.round(Number(v.t) / 5) * 5));
				return { scene: { entities: graph(t, false) }, metrics: status(t, false) };
			}
		},
		{
			short: 'Who is watching?',
			chapter: 'insight',
			title: 'Your brainstem tracks carbon dioxide',
			body: [
				'Carbon dioxide dissolves in blood and makes it more <b>acidic</b>. Sensors in the brainstem (the medulla, at the base of the brain) respond to that acidity and drive you to breathe harder.',
				'You do have oxygen sensors too, in small bodies beside the arteries in your neck and near the heart. But they act strongly only once oxygen has fallen a long way.'
			],
			changes: ['− graph', '+ body with brainstem', '+ panel'],
			metrics: status(URGE_N, false),
			scene: { entities: sensorScene() }
		},
		{
			short: 'Breathe fast first',
			chapter: 'explore',
			title: 'Fooling the alarm',
			body: [
				'Some swimmers take many fast, deep breaths before going under, hoping to “load up” on oxygen. Switch to <b>Fast breathing first</b>.',
				'Blood leaving your lungs is already about 97 % loaded with oxygen, so fast breathing adds very little. What it does is <b>wash out carbon dioxide</b>. The urge now comes much later, while oxygen keeps falling just as before.'
			],
			callout: {
				kind: 'warn',
				text: 'Never try this before swimming under water. The next step shows why.'
			},
			changes: ['− body', '+ full graph', '+ toggle', '+ markers'],
			metrics: status(T_MAX, false),
			interact: {
				kind: 'toggle',
				key: 'before',
				label: 'Before the swim',
				value: 'normal',
				options: [
					{ value: 'normal', label: 'Normal breathing' },
					{ value: 'fast', label: 'Fast breathing first' }
				]
			},
			scene: { entities: compareScene(false) },
			live: (v) => {
				const fast = String(v.before) === 'fast';
				return {
					scene: { entities: compareScene(fast) },
					metrics: {
						time: `${T_MAX} s`,
						urge: `at ${Math.round(urgeAt(fast))} s`,
						oxygen: `blackout ${Math.round(blackoutAt(fast))} s`
					}
				};
			}
		},
		{
			short: 'Why it matters',
			chapter: 'insight',
			title: 'A blackout with no warning',
			body: [
				'Normally the carbon dioxide alarm rings long before oxygen runs short: a built-in safety margin. Fast breathing beforehand removes it. A swimmer can <b>black out from lack of oxygen before feeling any urge to come up</b>.',
				'Under water, that is how strong swimmers drown in calm pools. It is called <b>shallow-water blackout</b>, and it is why lifeguards warn against hyperventilating before a swim.'
			],
			callout: {
				kind: 'warn',
				text: '"The urge to breathe means I am out of oxygen" is a trap. The urge mainly measures carbon dioxide. Without that urge, oxygen can still run out. Never hyperventilate before swimming or diving under water.'
			},
			changes: ['− graph', '+ two timelines', '+ water'],
			metrics: { time: '—', urge: 'CO₂ alarm', oxygen: 'can still run out' },
			scene: { entities: dangerScene() }
		},
		{
			short: 'Your Intermediate path',
			chapter: 'recap',
			title: 'What this layer will teach you',
			body: [
				'To solve this you needed blood chemistry, the lungs, nerves and sensors working together. The Intermediate layer goes inside the body: tissues and animal diversity (05), the gut, lungs, blood and kidneys in depth (06), muscles, nerves and senses (07), hormones and reproduction (08), and the immune system (09).',
				'<b>Your body runs on feedback: sensors, signals and responses, most of them below awareness.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with how zoologists sort the animal phyla: body layers, cavities and segments.'
			},
			changes: ['− timelines', '+ module cards'],
			metrics: { time: '—', urge: 'CO₂ alarm', oxygen: 'can still run out' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'At rest, what mainly sets how hard you breathe?',
			choices: [
				{ text: 'Stretch sensors that feel how full the lungs are' },
				{ text: 'Brainstem sensors that respond to carbon dioxide and acidity', correct: true },
				{ text: 'Oxygen sensors that fire the moment oxygen dips' },
				{ text: 'The heart, which tells the lungs how fast to go' }
			],
			explain:
				'The main drive comes from rising CO₂ and acidity, sensed in the medulla; low-oxygen sensors matter mostly when oxygen falls a lot.'
		},
		{
			kind: 'choice',
			question:
				'Before an underwater swim, a friend takes twenty fast, deep breaths “to fill up on oxygen”. What did that mostly change?',
			choices: [
				{ text: 'Their blood now holds far more oxygen' },
				{ text: 'Their lungs grew bigger for the swim' },
				{
					text: 'Their carbon dioxide dropped, so the urge to breathe will come later',
					correct: true
				}
			],
			explain:
				'Blood is already nearly fully loaded with oxygen; fast breathing mainly lowers CO₂, delaying the warning while oxygen keeps falling.'
		},
		{
			kind: 'number',
			question:
				'Roughly what percentage of its full oxygen load does blood normally carry as it leaves the lungs?',
			answer: 97,
			tolerance: 3,
			unit: '%',
			explain:
				'Arterial blood is normally about 95–100 % saturated, so extra breathing has almost no oxygen to add.'
		}
	]
};

export default hook;
