import type { Entity } from '@dfs/engine';
import { circle, counter, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `blood-vessels`.
 * Arteries: thick, muscular, elastic walls, narrow lumen, high pressure,
 * pulse. Veins: thinner walls, wide lumen, low pressure, valves (mainly in
 * the limbs), helped by squeezing skeletal muscles. Capillaries: wall one
 * cell thick, about 5–10 µm wide, red cells pass in single file. Typical
 * adult resting blood pressure about 120/80 mmHg; high blood pressure is
 * usually diagnosed at 140/90 or above (WHO, Indian guidelines); some
 * guidelines (USA 2017) use 130/80.
 * All pictures here are built from generic shapes: vessel cross-sections,
 * a vein with valves, a capillary bed, the pressure trace.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── Step 1: the arm ─────────────────────────────────────────────────────────
function arm(): Entities {
	return {
		arm: polygon([40, 170, 760, 150, 760, 320, 40, 330], { tone: 'given', fill: 0.3, width: 2 }),
		vein: polygon([40, 205, 300, 200, 520, 195, 760, 190], { open: true, tone: 'blue', width: 6 }),
		veinL: T(130, 145, 'vein: near the surface', 15, { tone: 'blue' }),
		art: polygon([40, 290, 300, 284, 520, 280, 760, 276], {
			open: true,
			tone: 'error',
			width: 6,
			dashed: true
		}),
		artL: T(150, 350, 'artery: deeper', 15, { tone: 'error' }),
		barrel: rect(470, 70, 150, 26, { tone: 'muted', fill: 0.2, width: 2 }),
		plunger: segment(620, 83, 690, 83, { width: 5, tone: 'muted' }),
		needle: segment(470, 83, 410, 196, { width: 2.5, tone: 'ink' }),
		elbow: T(560, 380, 'inside of the elbow', 16, { bold: false }),
		q: T(300, 90, 'Why the vein?', 22, { tone: 'unknown' })
	};
}

// ── Steps 2–4: cross-sections ───────────────────────────────────────────────
function sections(n: number): Entities {
	const out: Entities = {
		aW: circle(150, 200, 72, { tone: 'accent', filled: true }),
		aW2: circle(150, 200, 72, { tone: 'accent' }),
		aL: circle(150, 200, 26, { tone: 'error', filled: true }),
		aT: T(150, 310, 'artery', 20, { tone: 'error' }),
		aN: T(150, 337, 'thick muscle and elastic wall', 15, { bold: false }),
		aN2: T(150, 360, 'narrow space, high pressure', 15, { bold: false })
	};
	if (n >= 2) {
		out.vW = circle(400, 200, 72, { tone: 'accent' });
		out.vL = circle(400, 200, 64, { tone: 'blue', filled: true });
		out.vT = T(400, 310, 'vein', 20, { tone: 'blue' });
		out.vN = T(400, 337, 'thin wall, wide space', 15, { bold: false });
		out.vN2 = T(400, 360, 'low pressure, has valves', 15, { bold: false });
	}
	out.scale = T(400, 410, 'Cut across; not to scale', 15, {
		tone: 'muted',
		bold: false
	});
	return out;
}

// ── Step 4: a vein with valves ──────────────────────────────────────────────
function valves(): Entities {
	const out: Entities = {
		top: segment(80, 190, 720, 190, { width: 3, tone: 'accent' }),
		bot: segment(80, 260, 720, 260, { width: 3, tone: 'accent' }),
		lumen: rect(80, 190, 640, 70, { tone: 'blue', fill: 0.25, width: 0 }),
		flow: arrow(100, 225, 700, 225, 'blue', 2.5),
		flowL: T(560, 160, 'towards the heart →', 17, { tone: 'blue' }),
		mus1: circle(300, 120, 38, { tone: 'accent', filled: true }),
		mus2: circle(300, 330, 38, { tone: 'accent', filled: true }),
		musL: T(300, 395, 'leg muscle squeezes the vein', 16, { tone: 'accent' }),
		sq1: arrow(300, 158, 300, 184, 'accent', 3),
		sq2: arrow(300, 292, 300, 266, 'accent', 3),
		vL: T(450, 320, 'valve: lets blood pass one way', 16, { anchor: 'start' }),
		vL2: T(450, 344, 'shuts if it flows back', 16, { anchor: 'start', bold: false })
	};
	[180, 440, 620].forEach((x, i) => {
		out[`f${i}a`] = segment(x, 192, x + 42, 221, { width: 3.5, tone: 'ink' });
		out[`f${i}b`] = segment(x, 258, x + 42, 229, { width: 3.5, tone: 'ink' });
	});
	return out;
}

// ── Step 5: capillary bed ───────────────────────────────────────────────────
function bed(): Entities {
	const out: Entities = {
		art: segment(40, 225, 200, 225, { width: 14, tone: 'error' }),
		artL: T(120, 195, 'from an artery', 15, { tone: 'error' }),
		ven: segment(600, 225, 760, 225, { width: 14, tone: 'blue' }),
		venL: T(680, 195, 'to a vein', 15, { tone: 'blue' }),
		o2: arrow(330, 165, 330, 120, 'error', 2.5),
		o2L: T(330, 100, 'oxygen, glucose out', 15, { tone: 'error' }),
		co2: arrow(470, 120, 470, 165, 'muted', 2.5),
		co2L: T(470, 80, 'CO₂, wastes in', 15),
		key: T(400, 400, 'Every exchange with your cells happens here, in the capillaries', 16)
	};
	const ys = [170, 225, 280];
	ys.forEach((y, i) => {
		out[`c${i}a`] = segment(200, 225, 280, y, { width: 4, tone: 'error' });
		out[`c${i}b`] = segment(280, y, 520, y, { width: 4, tone: 'accent' });
		out[`c${i}c`] = segment(520, y, 600, 225, { width: 4, tone: 'blue' });
	});
	for (let i = 0; i < 6; i++) {
		out[`t${i}`] = counter(305 + (i % 3) * 95, i < 3 ? 197 : 252, { r: 13, tone: 'given' });
	}
	out.cellsL = T(400, 330, 'body cells between the capillaries', 15, { tone: 'given' });
	return out;
}

// ── Step 6: why a vein ──────────────────────────────────────────────────────
function whyVein(): Entities {
	return {
		t: table(
			80,
			70,
			[
				['', 'Vein', 'Artery'],
				['how deep', 'near the surface', 'usually deeper'],
				['pressure', 'low', 'high, pulsing'],
				['after the needle', 'stops bleeding easily', 'can spurt and bruise'],
				['how it feels', 'less painful', 'more painful']
			],
			{ colW: [180, 230, 230], rowH: 52, header: true, size: 16 }
		),
		line: T(400, 360, 'Low pressure and easy reach make a vein the safe choice', 18, {
			tone: 'blue'
		})
	};
}

// ── Step 7: blood pressure trace ────────────────────────────────────────────
const P = { x: 120, w: 600, y120: 120, y80: 260 };
function pressureTrace(): Entities {
	const pts: number[] = [];
	const beats = 4;
	for (let i = 0; i <= 160; i++) {
		const t = i / 160;
		const ph = (t * beats) % 1;
		const p =
			ph < 0.2
				? 80 + 40 * Math.sin((ph / 0.2) * (Math.PI / 2))
				: 80 + 40 * Math.pow(1 - (ph - 0.2) / 0.8, 1.6);
		pts.push(P.x + t * P.w, P.y80 - ((p - 80) / 40) * (P.y80 - P.y120));
	}
	return {
		trace: polygon(pts, { open: true, tone: 'error', width: 3 }),
		l120: segment(P.x, P.y120, P.x + P.w, P.y120, { width: 1.5, dashed: true, tone: 'muted' }),
		l80: segment(P.x, P.y80, P.x + P.w, P.y80, { width: 1.5, dashed: true, tone: 'muted' }),
		t120: T(P.x - 10, P.y120, '120', 16, { anchor: 'end' }),
		t80: T(P.x - 10, P.y80, '80', 16, { anchor: 'end' }),
		unit: T(P.x - 10, 70, 'mmHg', 15, { anchor: 'end', bold: false }),
		sys: T(P.x + P.w / 2, 92, 'top number: the peak, as the heart squeezes (systolic)', 16, {
			tone: 'error'
		}),
		dia: T(P.x + P.w / 2, 292, 'bottom number: the lowest, between beats (diastolic)', 16, {
			tone: 'blue'
		}),
		read: T(400, 360, 'Written 120/80 and read “120 over 80”', 18),
		time: T(P.x + P.w, 320, 'time →', 15, { anchor: 'end', bold: false })
	};
}

function recap(): Entities {
	return {
		route: T(400, 70, 'heart → arteries → capillaries → veins → heart', 19, { tone: 'accent' }),
		t: table(
			80,
			110,
			[
				['', 'Artery', 'Capillary', 'Vein'],
				['carries blood', 'away from heart', 'between them', 'back to heart'],
				['wall', 'thick, muscular', 'one cell thick', 'thin'],
				['pressure', 'high', 'falling', 'low'],
				['special', 'pulse', 'exchange', 'valves']
			],
			{ colW: [160, 160, 160, 160], rowH: 50, header: true, size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'blood-vessels',
	title: 'Arteries, veins and capillaries',
	summary:
		'Why does a nurse take blood from a vein and not an artery? Arteries carry blood away from the heart at high pressure, veins bring it back gently, and capillaries do the real work in between.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['heart'],
	metrics: [
		{ key: 'vessel', label: 'Vessel' },
		{ key: 'pressure', label: 'Pressure' },
		{ key: 'bp', label: 'Typical blood pressure' }
	],
	goals: [
		{ text: 'Compare the walls and pressure of arteries and veins', step: 3 },
		{ text: 'Explain how valves and muscles return blood in veins', step: 4 },
		{ text: 'Explain why exchange happens in capillaries', step: 5 },
		{ text: 'Read a blood pressure such as 120/80 mmHg', step: 7 }
	],
	steps: [
		{
			short: 'Why a vein?',
			chapter: 'problem',
			title: 'Why does the nurse pick a vein?',
			body: [
				'For a blood test, a nurse ties a band round your upper arm, finds a vein in the bend of your elbow, and slides in a needle.',
				'An artery also runs through that elbow, deeper down, full of the same blood. Why do blood tests almost always use the vein?'
			],
			changes: [
				'+ an arm with a vein and a deeper artery',
				'+ a syringe at the vein',
				'+ the question'
			],
			metrics: { vessel: '?', pressure: '?', bp: '?' },
			scene: { entities: arm() }
		},
		{
			short: 'Arteries',
			chapter: 'explore',
			title: 'Arteries: thick walls for high pressure',
			body: [
				'<b>Arteries</b> carry blood <b>away from the heart</b>. Each beat of the heart hits them with a surge of pressure, so they have <b>thick walls of muscle and elastic tissue</b> around a fairly narrow space.',
				'The elastic wall stretches with each surge and springs back between beats. That stretch is the <b>pulse</b> you feel at your wrist.'
			],
			changes: ['− arm', '+ an artery cut across'],
			metrics: { vessel: 'artery', pressure: 'high', bp: '?' },
			scene: { entities: sections(1) }
		},
		{
			short: 'Veins',
			chapter: 'explore',
			title: 'Veins: thin walls, wide space, low pressure',
			body: [
				'<b>Veins</b> carry blood <b>back to the heart</b>. By the time blood reaches them it has lost most of its push, so their walls are <b>thinner</b> and the space inside is <b>wider</b>.',
				'A vein cut across often looks flattened, because its thin wall cannot hold its shape like an artery’s can.'
			],
			changes: ['+ a vein cut across, beside the artery'],
			metrics: { vessel: 'vein', pressure: 'low', bp: '?' },
			scene: { entities: sections(2) }
		},
		{
			short: 'Valves in veins',
			chapter: 'derive',
			title: 'How blood climbs back up from your feet',
			body: [
				'With so little pressure, how does blood in your legs get back up to the heart? Veins in the limbs have <b>valves</b>: flaps that open towards the heart and shut if blood starts to fall back.',
				'When you walk, your leg muscles squeeze the veins between them. The squeeze can only push blood one way, past the valves, towards the heart.'
			],
			callout: {
				kind: 'tip',
				text: 'Standing still for hours lets blood pool in the legs, and over years the valves can leak, giving swollen, twisted varicose veins. On long journeys, flexing the calves helps.'
			},
			changes: [
				'− cross-sections',
				'+ a vein seen lengthways, with valves',
				'+ muscles squeezing it'
			],
			metrics: { vessel: 'vein', pressure: 'low', bp: '?' },
			scene: { entities: valves() }
		},
		{
			short: 'Capillaries',
			chapter: 'explore',
			title: 'Capillaries: where the real work happens',
			body: [
				'Arteries branch into narrower and narrower vessels until they become <b>capillaries</b>: tubes about 5–10 µm wide, so narrow that red cells pass in single file. Their wall is <b>one cell thick</b>.',
				'Oxygen, glucose and other nutrients pass out to the cells; carbon dioxide and wastes pass in. The capillaries then join up into veins. Almost no cell in your body is far from a capillary.'
			],
			callout: {
				kind: 'insight',
				text: 'Arteries and veins are only pipes. Every exchange between blood and cells happens through capillary walls, which is why they are so thin and so many.'
			},
			changes: [
				'− the vein',
				'+ an artery branching into capillaries among cells',
				'+ exchange arrows'
			],
			metrics: { vessel: 'capillary', pressure: 'falling', bp: '?' },
			scene: { entities: bed() }
		},
		{
			short: 'So: the vein',
			chapter: 'insight',
			title: 'Why the nurse picks a vein',
			body: [
				'Veins at the elbow lie <b>near the surface</b>, so they are easy to see and reach. Their blood is under <b>low pressure</b>, so the small hole seals quickly when the needle comes out. The band round your arm makes them swell, which makes them easier still.',
				'Arteries lie deeper and carry high-pressure blood. Puncturing one hurts more and bleeds more, so it is done only when a test needs arterial blood, such as measuring oxygen.'
			],
			changes: ['+ comparison: vein and artery'],
			metrics: { vessel: 'vein for tests', pressure: 'low', bp: '?' },
			scene: { entities: whyVein() }
		},
		{
			short: '120 over 80',
			chapter: 'explore',
			title: 'Reading a blood pressure: 120/80',
			body: [
				'Blood pressure is the push of blood on artery walls, measured in <b>mmHg</b>: how many millimetres it could push up a column of mercury. It rises with each squeeze of the heart and falls between beats.',
				'A typical adult reading at rest is about <b>120/80 mmHg</b>. The top number (systolic) is the peak as the ventricles squeeze; the bottom (diastolic) is the lowest point as they relax.'
			],
			callout: {
				kind: 'warn',
				text: 'High blood pressure usually has no symptoms. Doctors in India and most countries call it high when it stays at or above 140/90 (some guidelines use 130/80). The only way to know is to measure it.'
			},
			changes: ['− table', '+ a pressure trace over four beats', '+ 120 and 80 marked'],
			metrics: { vessel: 'artery', pressure: 'rises and falls', bp: 'about 120/80 mmHg' },
			scene: { entities: pressureTrace() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Arteries</b>: away from the heart; thick, elastic, muscular walls; high pressure; you feel them as a pulse.</li><li><b>Veins</b>: back to the heart; thin walls, wide space, low pressure; valves and muscle squeezes keep blood moving.</li><li><b>Capillaries</b>: walls one cell thick; all exchange with cells happens here.</li><li>Blood tests use veins: near the surface and low pressure.</li><li>Blood pressure: about 120/80 mmHg at rest, systolic over diastolic.</li></ul>',
				'Exam words: artery, vein, capillary, valve, pulse, systolic, diastolic, mmHg.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why is your urine pale after lots of water and dark on a hot day?'
			},
			changes: ['− trace', '+ comparison of the three vessels'],
			metrics: { vessel: 'all three', pressure: 'high → low', bp: 'about 120/80 mmHg' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'You cut your finger and blood spurts out in pulses. Which kind of vessel was cut?',
			choices: [{ text: 'An artery', correct: true }, { text: 'A vein' }, { text: 'A capillary' }],
			explain:
				'Arterial blood is under high pressure that rises with each heartbeat, so it spurts in time with the pulse.'
		},
		{
			kind: 'choice',
			question: 'Why do veins in the legs have valves, while arteries mostly do not?',
			choices: [
				{ text: 'Veins carry more blood than arteries' },
				{ text: 'Vein blood is under low pressure and could flow back down', correct: true },
				{ text: 'Valves add oxygen to the blood' },
				{ text: 'Arteries are too narrow for valves' }
			],
			explain:
				'With little pressure left, blood in leg veins could sink back; valves let it move only towards the heart.'
		},
		{
			kind: 'choice',
			question: 'A report says blood pressure 150/95 mmHg. What does 95 mean?',
			choices: [
				{ text: 'The heart rate in beats per minute' },
				{ text: 'The pressure as the heart squeezes' },
				{ text: 'The lowest pressure, between beats', correct: true },
				{ text: 'The pressure in the veins' }
			],
			explain:
				'The bottom number is the diastolic pressure, the lowest point in the arteries while the heart relaxes.'
		}
	]
};

export default lesson;
