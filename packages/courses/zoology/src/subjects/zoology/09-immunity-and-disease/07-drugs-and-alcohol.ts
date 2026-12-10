import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline, synapse } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `drugs-and-alcohol`.
 * Facts: NCERT Class 12 Biology "Human Health and Disease" (opioids bind
 * opioid receptors in the CNS and gut; heroin from morphine, from the
 * poppy Papaver somniferum; cannabinoids bind cannabinoid receptors in the
 * brain, from Cannabis sativa; cocaine from Erythroxylum coca interferes
 * with dopamine transport; nicotine makes the adrenal glands release
 * adrenaline and noradrenaline, raising blood pressure and heart rate;
 * smoking and lung, bladder and throat cancers, bronchitis, emphysema,
 * heart disease; carbon monoxide in smoke lowers oxygen carried by
 * haemoglobin; tobacco chewing and mouth cancer; alcohol and liver
 * cirrhosis; tolerance, dependence, withdrawal; adolescence; prevention:
 * avoid undue peer pressure, education and counselling, help from parents
 * and peers, professional help). Campbell / Kandel: drugs that are misused
 * raise dopamine in the brain's reward pathway; tolerance by receptor
 * down-regulation for over-stimulating drugs; caffeine blocks adenosine
 * receptors and regular use increases their number. WHO (2023): no safe
 * level of drinking for cancer risk. Severe alcohol withdrawal can be
 * dangerous and needs medical care. The brain's prefrontal cortex matures
 * into the mid-20s (NIH). Tele-MANAS (India's mental-health helpline): 14416.
 * Built from generic shapes: the coffee bars, the simple receptor diagram
 * (tolerance), the reward bars, the withdrawal curve (a schematic).
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
// ── Step 1: coffee ─────────────────────────────────────────────────────────
function cups(id: string, x: number, y: number, n: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 3; i++)
		if (i < n) {
			out[`${id}${i}`] = rect(x + i * 60, y, 40, 50, { tone: 'accent', fill: 0.45, width: 2 });
			out[`${id}h${i}`] = circle(x + i * 60 + 46, y + 22, 9, { tone: 'accent' });
		}
	return out;
}
function puzzle(): Entities {
	return {
		w1: T(150, 110, 'first week', 18),
		...cups('a', 270, 85, 1),
		r1: T(620, 110, 'wide awake', 18, { tone: 'result' }),
		w2: T(150, 220, 'a year later', 18),
		...cups('b', 270, 195, 3),
		r2: T(620, 220, 'just as awake', 18, { tone: 'result' }),
		note: T(400, 320, 'The same is true, far more strongly, of alcohol, nicotine and opioids', 16, {
			bold: false
		}),
		q: T(400, 380, 'Why does the same effect need more and more?', 20, { tone: 'unknown' })
	};
}

// ── Step 2: the synapse ────────────────────────────────────────────────────
function junction(): Entities {
	return {
		s: synapse(400, 215, { labels: true, release: 1, arrow: true }),
		note: T(400, 415, 'Every drug that acts on the mind acts at synapses like this', 16, {
			tone: 'accent'
		})
	};
}

// ── Step 3: three ways in ──────────────────────────────────────────────────
/** A tiny synapse: knob above, gap, receiving membrane below with receptors. */
function mini(p: string, cx: number, mode: 'mimic' | 'reuptake' | 'block'): Entities {
	const out: Entities = {
		[`${p}k`]: rect(cx - 90, 90, 180, 50, { tone: 'given', fill: 0.25, width: 2 }),
		[`${p}m`]: rect(cx - 90, 230, 180, 30, { tone: 'teal', fill: 0.25, width: 2 })
	};
	[-60, -20, 20, 60].forEach((dx, i) => {
		out[`${p}r${i}`] = rect(cx + dx - 9, 216, 18, 14, { tone: 'teal', fill: 0.7, width: 1.5 });
	});
	const dot = (id: string, x: number, y: number, tone: Tone) => {
		out[`${p}${id}`] = circle(x, y, 6, { tone, filled: true });
	};
	if (mode === 'mimic') {
		dot('n1', cx - 60, 205, 'blue');
		dot('d1', cx - 20, 205, 'error');
		dot('d2', cx + 20, 205, 'error');
		dot('d3', cx + 60, 205, 'error');
		out[`${p}T`] = T(cx, 55, 'look-alike', 17);
		out[`${p}N`] = T(cx, 290, 'fits the receptor itself', 15, { bold: false });
		out[`${p}E`] = T(cx, 338, 'opioids, cannabinoids', 15, { tone: 'error' });
	} else if (mode === 'reuptake') {
		for (let i = 0; i < 7; i++) dot(`n${i}`, cx - 66 + i * 22, 175 + (i % 2) * 18, 'blue');
		out[`${p}x`] = rect(cx + 50, 140, 24, 12, { tone: 'error', fill: 0.8, width: 1.5 });
		out[`${p}T`] = T(cx, 55, 'stops the clean-up', 17);
		out[`${p}N`] = T(cx, 290, 'messenger stays in the gap', 15, { bold: false });
		out[`${p}E`] = T(cx, 338, 'cocaine (dopamine)', 15, { tone: 'error' });
	} else {
		dot('n1', cx - 60, 190, 'blue');
		dot('n2', cx + 20, 185, 'blue');
		[-20, 60].forEach((dx, i) => {
			out[`${p}b${i}`] = rect(cx + dx - 11, 200, 22, 14, { tone: 'error', fill: 0.8, width: 1.5 });
		});
		out[`${p}T`] = T(cx, 55, 'blocker', 17);
		out[`${p}N`] = T(cx, 290, 'sits in the receptor,', 15, { bold: false });
		out[`${p}N2`] = T(cx, 312, 'does nothing', 15, { bold: false });
		out[`${p}E`] = T(cx, 338, 'caffeine (adenosine)', 15, { tone: 'error' });
	}
	return out;
}
function threeWays(): Entities {
	return {
		...mini('a', 145, 'mimic'),
		...mini('b', 400, 'reuptake'),
		...mini('c', 655, 'block'),
		key: T(260, 385, 'blue: the brain’s own messenger', 16, { tone: 'blue', bold: false }),
		key2: T(580, 385, 'red: the drug', 16, { tone: 'error', bold: false })
	};
}

// ── Step 4: reward ─────────────────────────────────────────────────────────
function reward(): Entities {
	return {
		b1: rect(260, 120, 140, 30, { tone: 'result', fill: 0.5, width: 2 }),
		b1L: T(240, 126, 'food, friends,', 16, { anchor: 'end' }),
		b1L2: T(240, 146, 'a goal reached', 16, { anchor: 'end' }),
		b2: rect(260, 190, 420, 30, { tone: 'error', fill: 0.5, width: 2 }),
		b2L: T(240, 205, 'many drugs', 16, { anchor: 'end' }),
		ax: segment(260, 250, 700, 250, { width: 2, tone: 'muted' }),
		axL: T(480, 275, 'dopamine released in the reward pathway (not to scale)', 15, {
			tone: 'muted',
			bold: false
		}),
		msg: T(400, 340, 'Dopamine’s message: “that mattered, do it again”', 18, { tone: 'accent' }),
		msg2: T(400, 380, 'A drug sends that message far louder, every time', 16, { bold: false })
	};
}

// ── Step 5: tolerance ──────────────────────────────────────────────────────
function tolerance(after: boolean): Entities {
	const out: Entities = {
		k: rect(200, 80, 400, 60, { tone: 'given', fill: 0.25, width: 2 }),
		kL: T(400, 110, 'sending neuron', 16, { tone: 'given' }),
		m: rect(200, 260, 400, 40, { tone: 'teal', fill: 0.25, width: 2 }),
		mL: T(400, 280, 'receiving neuron', 16, { tone: 'teal' }),
		cap: T(
			400,
			40,
			after ? 'after months of use: fewer receptors' : 'before: a full set of receptors',
			18,
			{
				tone: after ? 'error' : 'result'
			}
		)
	};
	for (let i = 0; i < 8; i++) {
		const kept = !after || i % 2 === 0;
		if (kept)
			out[`r${i}`] = rect(222 + i * 48, 242, 24, 18, { tone: 'teal', fill: 0.75, width: 1.5 });
	}
	for (let i = 0; i < 10; i++)
		out[`d${i}`] = circle(230 + i * 38, 175 + (i % 3) * 18, 6, { tone: 'error', filled: true });
	out.dL = T(660, 190, 'same dose', 15, { tone: 'error', anchor: 'start' });
	out.res = T(
		400,
		345,
		after ? 'same dose, weaker effect: tolerance' : 'the dose gives a strong effect',
		17,
		{
			tone: after ? 'error' : 'result'
		}
	);
	out.note = T(400, 390, 'The brain pushes back towards its normal balance', 16, { bold: false });
	return out;
}

// ── Step 6: dependence and withdrawal ──────────────────────────────────────
const G: Frame = { x: 110, y: 80, w: 560, h: 240, xmin: 0, xmax: 10, ymin: -3, ymax: 3 };
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
function withdrawal(): Entities {
	const pts: number[] = [];
	for (let t = 0; t <= 10; t += 0.1) {
		const tt = Math.round(t * 10) / 10;
		let y = 0;
		if (tt >= 1 && tt < 5) y = 1.6 * Math.exp(-(tt - 1) * 1.2);
		if (tt >= 5) y = -2.2 * Math.exp(-(tt - 5) * 0.45);
		pts.push(tt, Math.round(y * 100) / 100);
	}
	return {
		ax: axes(G, { xstep: 20, ystep: 20, xlabel: 'time', ylabel: 'how the person feels' }),
		base: segment(sxG(0), syG(0), sxG(10), syG(0), { width: 1.5, tone: 'muted', dashed: true }),
		baseL: T(sxG(8.2), syG(0) - 16, 'normal', 14, { tone: 'muted' }),
		f: plot(G, pts, { tone: 'unknown', width: 3.5 }),
		takeL: T(sxG(1), syG(2.2), 'drug taken: brief high', 15, { tone: 'result', anchor: 'start' }),
		stop: segment(sxG(5), syG(2.8), sxG(5), syG(-2.8), { width: 1.5, tone: 'error', dashed: true }),
		stopL: T(sxG(5.2), syG(-2.6), 'drug stopped: withdrawal', 15, {
			tone: 'error',
			anchor: 'start'
		}),
		note: T(400, 400, 'schematic: after long use, feeling “normal” needs the drug', 15, {
			bold: false
		})
	};
}

// ── Step 7: the families ───────────────────────────────────────────────────
function families(): Entities {
	return {
		t: table(
			30,
			30,
			[
				['Drug', 'Comes from', 'Main effect'],
				['opioids: morphine, heroin', 'opium poppy', 'kill pain, slow breathing'],
				['cannabinoids: ganja, charas', 'cannabis plant', 'alter mood and senses; heart'],
				['cocaine', 'coca plant leaves', 'stimulates; too much: hallucinations'],
				['nicotine', 'tobacco plant', 'stimulates; raises heart rate and BP'],
				['alcohol (ethanol)', 'fermented sugars', 'slows the brain (a depressant)']
			],
			{ colW: [240, 180, 320], rowH: 50, size: 15 }
		),
		note: T(400, 360, 'Morphine is a vital painkiller in hospitals; the risk is in misuse', 16, {
			tone: 'result'
		}),
		note2: T(400, 395, 'Too much of an opioid can stop breathing: an emergency', 16, {
			tone: 'error',
			bold: false
		})
	};
}

// ── Step 8: alcohol ────────────────────────────────────────────────────────
function alcohol(): Entities {
	return {
		b: bodyOutline(400, 225, {
			show: ['body', 'brain', 'liver'],
			highlight: ['brain', 'liver'],
			highlightTone: 'error'
		}),
		brL: T(270, 50, 'brain: slower reactions,', 16, { tone: 'error', anchor: 'end' }),
		brL2: T(270, 75, 'poor judgement, blurred speech', 14, { anchor: 'end', bold: false }),
		brP: segment(276, 55, 388, 49, { width: 1.5, tone: 'error' }),
		lvL: T(250, 175, 'liver: breaks alcohol down;', 15, { tone: 'error', anchor: 'end' }),
		lvL2: T(250, 200, 'years of heavy use:', 15, { anchor: 'end', bold: false }),
		lvL4: T(250, 222, 'fatty liver, then scarring', 15, { anchor: 'end', bold: false }),
		lvL3: T(250, 244, '(cirrhosis)', 15, { anchor: 'end', bold: false }),
		lvP: segment(256, 178, 380, 174, { width: 1.5, tone: 'error' }),
		r1: T(560, 120, 'also raises the risk of', 16, { anchor: 'start' }),
		r2: T(560, 145, 'several cancers', 16, { anchor: 'start', tone: 'error' }),
		r3: T(560, 210, 'harms a baby', 16, { anchor: 'start' }),
		r4: T(560, 235, 'in pregnancy', 16, { anchor: 'start', tone: 'error' }),
		r5: T(560, 300, 'never with driving', 16, { anchor: 'start', tone: 'error' })
	};
}

// ── Step 9: tobacco ────────────────────────────────────────────────────────
function tobacco(): Entities {
	return {
		b: bodyOutline(220, 225, {
			show: ['body', 'lungs', 'heart'],
			highlight: ['lungs', 'heart'],
			highlightTone: 'error'
		}),
		p: panel(
			380,
			50,
			390,
			[
				'nicotine: adrenaline ↑, heart rate ↑, BP ↑',
				'carbon monoxide: less oxygen carried',
				'cancers: lung, mouth, throat, bladder',
				'bronchitis, emphysema',
				'heart attacks and strokes'
			],
			{ title: 'What tobacco does', size: 15, lineH: 32 }
		),
		note: T(575, 330, 'Chewed tobacco: a major cause of', 16, { tone: 'error' }),
		note2: T(575, 355, 'mouth cancer in India', 16, { tone: 'error' })
	};
}

// ── Step 10: adolescence and help ──────────────────────────────────────────
function help(): Entities {
	return {
		p1: panel(
			40,
			50,
			340,
			[
				'the brain’s planning areas',
				'mature into the mid-20s',
				'early use: higher risk',
				'of later addiction'
			],
			{
				title: 'Why the teenage years matter',
				size: 16,
				lineH: 32
			}
		),
		p2: panel(
			420,
			50,
			340,
			[
				'listen; ask, don’t lecture',
				'name real pressures',
				'trusted adults and friends',
				'doctors and counsellors'
			],
			{
				title: 'What helps',
				size: 16,
				lineH: 32
			}
		),
		note: T(400, 320, 'Addiction is a medical condition, and it can be treated', 18, {
			tone: 'result'
		}),
		note2: T(400, 360, 'In India, Tele-MANAS (14416) gives free, confidential help', 16, {
			bold: false
		})
	};
}

// ── Recap ──────────────────────────────────────────────────────────────────
function cycleSummary(): Entities {
	return {
		t: table(
			60,
			50,
			[
				['Word', 'What it means at the synapse'],
				['tolerance', 'fewer or weaker receptors: more drug, same effect'],
				['dependence', 'the brain now works “normally” only with the drug'],
				['withdrawal', 'stopping leaves the brain out of balance: unwell'],
				['addiction', 'craving and use despite harm; treatable']
			],
			{ colW: [180, 500], rowH: 54, size: 16 }
		),
		note: T(400, 360, 'Every step is the brain adapting, not a failure of character', 17, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'drugs-and-alcohol',
	title: 'Drugs, alcohol and the brain',
	summary:
		'Why does a person need more and more of a drug to feel the same effect? See how drugs act at synapses, how the brain adapts with tolerance, dependence and withdrawal, and what alcohol and tobacco do to the body.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['synapses'],
	metrics: [
		{ key: 'where', label: 'Acts on' },
		{ key: 'stage', label: 'Stage' }
	],
	goals: [
		{ text: 'Describe three ways drugs act at a synapse', step: 3 },
		{ text: 'Explain the role of dopamine in reward', step: 4 },
		{ text: 'Explain tolerance, dependence and withdrawal', step: 6 },
		{ text: 'Name opioids, cannabinoids, cocaine and nicotine and their sources', step: 7 },
		{ text: 'Describe the effects of alcohol and tobacco', step: 9 },
		{ text: 'Explain why adolescence is a vulnerable time and how to help', step: 10 }
	],
	steps: [
		{
			short: 'More and more',
			chapter: 'problem',
			title: 'One cup used to be enough',
			body: [
				'In the first week of a coffee habit, one cup keeps you wide awake. A year later, many people need two or three to feel the same, and get a headache on a day without it.',
				'The same pattern, far stronger, appears with alcohol, nicotine and opioids. <b>Why does the same effect need more and more of a drug?</b>'
			],
			changes: ['+ one cup in the first week', '+ three cups a year later'],
			metrics: { where: '?', stage: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'The synapse',
			chapter: 'explore',
			title: 'Where drugs act: the synapse',
			body: [
				'Neurons pass messages across tiny gaps called <b>synapses</b>. The sending neuron releases a chemical messenger, a <b>neurotransmitter</b>, which crosses the gap and fits into <b>receptors</b> on the next neuron. Then it is cleared away.',
				'Drugs that change mood, alertness or pain all act somewhere in this chain.'
			],
			changes: ['− cups', '+ a synapse: messenger crossing to receptors'],
			metrics: { where: 'synapses', stage: '?' },
			scene: { entities: junction() }
		},
		{
			short: 'Three ways in',
			chapter: 'explore',
			title: 'Three ways to change the message',
			body: [
				'Some drugs are <b>look-alikes</b> that fit a receptor themselves: opioids fit the brain’s own <b>opioid receptors</b>, cannabinoids fit <b>cannabinoid receptors</b>. Some stop the clean-up: <b>cocaine</b> blocks the removal of <b>dopamine</b>, so it builds up in the gap.',
				'Others are <b>blockers</b>: caffeine sits in the receptors for adenosine, a chemical that builds up while you are awake and makes you sleepy, so you do not feel tired.'
			],
			changes: ['− synapse', '+ three small synapses: look-alike, stopped clean-up, blocker'],
			metrics: { where: 'receptors', stage: '?' },
			scene: { entities: threeWays() }
		},
		{
			short: 'Reward',
			chapter: 'explore',
			title: 'Why drugs feel so good',
			body: [
				'Deep in the brain is a <b>reward pathway</b>. When you eat, laugh with friends or finish something hard, it releases <b>dopamine</b>, and the message is “that mattered, do it again”. That is how we learn what to repeat.',
				'Many misused drugs, including opioids, cocaine, nicotine and alcohol, push dopamine in this pathway far above everyday levels. The brain learns, powerfully, to want the drug again.'
			],
			changes: ['− synapses', '+ dopamine from everyday rewards and from drugs'],
			metrics: { where: 'reward pathway', stage: 'pleasure' },
			scene: { entities: reward() }
		},
		{
			short: 'Tolerance',
			chapter: 'derive',
			title: 'Tolerance: the brain turns the volume down',
			body: [
				'Flooded with a drug day after day, neurons protect their balance. With drugs that over-stimulate receptors, such as opioids, cells remove some receptors and make the rest less sensitive. Now the same dose has a weaker effect: <b>tolerance</b>. More is needed for the old effect. Switch between before and after.',
				'With a blocker like caffeine, the brain does the opposite and adds receptors. Either way, the brain pushes back towards its normal balance.'
			],
			changes: [
				'− bars',
				'+ a receiving neuron with its receptors',
				'+ a toggle: before and after months of use'
			],
			metrics: { where: 'receptors', stage: 'tolerance' },
			interact: {
				kind: 'toggle',
				key: 't',
				label: 'Time',
				value: 'before',
				options: [
					{ value: 'before', label: 'before' },
					{ value: 'after', label: 'after months' }
				]
			},
			scene: { entities: tolerance(false) },
			live: (v) => ({ scene: { entities: tolerance(String(v.t) === 'after') } })
		},
		{
			short: 'Withdrawal',
			chapter: 'derive',
			title: 'Dependence and withdrawal',
			body: [
				'After long use, the brain has rebuilt itself around the drug. It now works “normally” only when the drug is there: <b>dependence</b>. Stop suddenly and the adjusted brain is out of balance, so the person feels the opposite of the drug: anxious, shaky, sweaty, sick. This is <b>withdrawal</b>.',
				'Taking the drug relieves withdrawal, which is one reason stopping is so hard. When use continues despite clear harm, it is called <b>addiction</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Stopping some drugs suddenly after heavy daily use, alcohol in particular, can be dangerous: it can bring fits (seizures), confusion and hallucinations. Quitting is safest with a doctor’s help; fits or confusion during withdrawal are an emergency.'
			},
			changes: ['− receptors', '+ how the person feels over time: a brief high, then withdrawal'],
			metrics: { where: 'whole brain', stage: 'dependence' },
			scene: { entities: withdrawal() }
		},
		{
			short: 'The drugs',
			chapter: 'explore',
			title: 'The main families',
			body: [
				'The classic <b>opioids</b> come from the opium poppy (<i>Papaver somniferum</i>): morphine, and heroin made from it. They relieve pain and slow body functions, including breathing. <b>Cannabinoids</b> (ganja, charas, marijuana) come from <i>Cannabis sativa</i>; they alter mood and perception and affect the heart and blood vessels.',
				'<b>Cocaine</b> comes from the coca plant (<i>Erythroxylum coca</i>) and is a strong stimulant. <b>Nicotine</b> comes from tobacco. <b>Alcohol</b> is made by yeast fermenting sugars.'
			],
			changes: ['− graph', '+ a table: five drugs, their sources and effects'],
			metrics: { where: 'different receptors', stage: '—' },
			scene: { entities: families() }
		},
		{
			short: 'Alcohol',
			chapter: 'explore',
			title: 'Alcohol: brain and liver',
			body: [
				'Alcohol is a <b>depressant</b>: it slows the brain. Even small amounts slow reactions and weaken judgement, which is why drinking and driving kills. Larger amounts blur speech and balance.',
				'The <b>liver</b> breaks alcohol down. Years of heavy drinking cause a fatty liver and then scarring, <b>cirrhosis</b>. Alcohol also raises the risk of several cancers; the WHO says no level of drinking is safe for cancer risk. In pregnancy it can harm the baby’s developing brain.'
			],
			changes: ['− table', '+ body outline with the brain and liver highlighted'],
			metrics: { where: 'brain, liver', stage: '—' },
			scene: { entities: alcohol() }
		},
		{
			short: 'Tobacco',
			chapter: 'explore',
			title: 'Tobacco: nicotine and smoke',
			body: [
				'<b>Nicotine</b> makes the adrenal glands release adrenaline and noradrenaline, raising heart rate and blood pressure, and it is highly addictive. The smoke adds tar and <b>carbon monoxide</b>, which binds haemoglobin and lowers the oxygen blood can carry.',
				'Smoking causes cancers of the lung, throat and bladder, bronchitis, emphysema and heart disease. <b>Chewed tobacco</b> is a major cause of mouth cancer.'
			],
			changes: ['~ body outline: lungs and heart highlighted', '+ what tobacco does'],
			metrics: { where: 'lungs, heart, blood', stage: '—' },
			scene: { entities: tobacco() }
		},
		{
			short: 'Talking about it',
			chapter: 'insight',
			title: 'Why the teenage years matter',
			body: [
				'The brain keeps developing into the mid-20s, and its planning and self-control areas mature last. People who start using alcohol or drugs young are more likely to develop addiction later. Curiosity, stress and wanting to fit in are real pressures, not character flaws.',
				'What helps is honest information, being listened to rather than lectured, trusted adults and friends, and professional help when needed. Addiction is a medical condition, and it can be treated.'
			],
			changes: ['− body outline', '+ why adolescence matters', '+ what helps'],
			metrics: { where: 'developing brain', stage: '—' },
			scene: { entities: help() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Drugs act at <b>synapses</b>: as look-alikes (opioids, cannabinoids), by stopping clean-up (cocaine), or as blockers (caffeine).</li><li>Many push up <b>dopamine</b> in the brain’s <b>reward pathway</b>.</li><li><b>Tolerance</b>: the brain adjusts its receptors, so more drug is needed. <b>Dependence</b> and <b>withdrawal</b> follow.</li><li>Opioids (poppy), cannabinoids (<i>Cannabis</i>), cocaine (coca), nicotine (tobacco), alcohol (fermentation).</li><li><b>Alcohol</b>: a depressant; liver damage, <b>cirrhosis</b>, cancers. <b>Tobacco</b>: nicotine, carbon monoxide, cancers, heart and lung disease.</li><li>Adolescence is a vulnerable time; addiction is treatable.</li></ul>',
				'So what: the extra cup of coffee you now need each morning is a small, harmless example of tolerance.'
			],
			callout: { kind: 'next', text: 'Next layer: how traits pass through human families.' },
			changes: ['− panels', '+ a table: tolerance, dependence, withdrawal, addiction'],
			metrics: { where: 'synapses', stage: 'tolerance → dependence' },
			scene: { entities: cycleSummary() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A person on strong painkillers for months finds the usual dose no longer works as well. What has most likely happened?',
			choices: [
				{ text: 'The pills have become weaker' },
				{ text: 'Their neurons have reduced the receptors the drug acts on', correct: true },
				{ text: 'Their liver has stopped working' }
			],
			explain:
				'This is tolerance: the brain adapts by removing or desensitising receptors, so the same dose has a weaker effect.'
		},
		{
			kind: 'choice',
			question: 'How does cocaine change the message at a synapse?',
			choices: [
				{
					text: 'It blocks the removal of dopamine, so dopamine builds up in the gap',
					correct: true
				},
				{ text: 'It fits the opioid receptors' },
				{ text: 'It destroys the receiving neuron' },
				{ text: 'It blocks adenosine receptors' }
			],
			explain:
				'Cocaine interferes with dopamine transport, keeping dopamine acting on the receptors for longer.'
		},
		{
			kind: 'choice',
			question: 'Why can a heavy drinker feel shaky and anxious when they suddenly stop?',
			choices: [
				{ text: 'Alcohol was hiding an illness they already had' },
				{ text: 'The body is poisoned by the last drink' },
				{
					text: 'Their brain adapted to alcohol and is now out of balance without it',
					correct: true
				}
			],
			explain:
				'This is withdrawal, a sign of dependence; it can be dangerous, so stopping is safest with a doctor’s help.'
		},
		{
			kind: 'choice',
			question: 'Carbon monoxide in cigarette smoke harms the body mainly by…',
			choices: [
				{ text: 'raising the heart rate like adrenaline' },
				{ text: 'dissolving the lung tissue' },
				{ text: 'binding haemoglobin, so blood carries less oxygen', correct: true }
			],
			explain: 'Carbon monoxide binds haemoglobin very tightly, taking up places meant for oxygen.'
		}
	]
};

export default lesson;
