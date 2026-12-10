import type { Entity, Tone } from '@dfs/engine';
import { arc, chart, circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `ear-and-balance`.
 * The kit has no ear, so a simplified section (outer ear on the LEFT) is
 * built here from polygons, circles and segments. Fluid is blue, bone grey,
 * nerve amber, skin rust.
 *
 * Facts: hearing range about 20–20 000 Hz in young people (upper limit
 * falls with age); high pitches are sensed near the base of the cochlea,
 * low pitches near its tip. The middle-ear bones and the large eardrum
 * feeding the small oval window raise the pressure about 20 times (Guyton
 * gives about 22). Spinning: at the start the canal fluid lags; during
 * steady spinning it catches up; when you stop it keeps going, so you feel
 * a turn the other way. Noise: NIOSH recommended limit 85 dB(A) for 8 h,
 * halving the time for every 3 dB more (88 → 4 h, 91 → 2 h, 94 → 1 h,
 * 100 → 15 min). Hair cells in the human cochlea do not grow back.
 */

type Entities = Record<string, Entity>;
type Part = 'outer' | 'drum' | 'bones' | 'cochlea' | 'canals' | 'tube' | 'nerve';

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

const ALL: Part[] = ['outer', 'drum', 'bones', 'cochlea', 'canals', 'tube', 'nerve'];

interface EarOpts {
	show?: Part[];
	hi?: Part[];
	labels?: Part[];
	bulge?: number;
	waves?: boolean;
	tubeOpen?: boolean;
}

function ear(o: EarOpts = {}): Entities {
	const show = new Set(o.show ?? ALL);
	const L = new Set(o.labels ?? []);
	const hi = (p: Part, base: Tone): Tone => (o.hi?.includes(p) ? 'accent' : base);
	const out: Entities = {};
	if (show.has('outer')) {
		out.pinna = polygon(
			[
				120, 110, 80, 118, 52, 160, 50, 220, 64, 280, 92, 325, 122, 332, 130, 300, 104, 272, 92,
				222, 98, 172, 124, 146
			],
			{ tone: hi('outer', 'accent'), fill: 0.15, width: 2 }
		);
		out.canal = polygon([126, 195, 300, 203, 300, 247, 126, 255], {
			tone: hi('outer', 'accent'),
			fill: 0.08,
			width: 2
		});
	}
	if (o.waves)
		[0, 1, 2].forEach((i) => {
			out[`w${i}`] = arc(150 + i * 40, 225, 26, 120, 240, { tone: 'result' });
			out[`wb${i}`] = arc(150 + i * 40, 225, 26, -60, 60, { tone: 'result' });
		});
	if (show.has('drum')) {
		const b = o.bulge ?? 0;
		const pts: number[] = [];
		for (let k = 0; k <= 8; k++) {
			const y = 190 + (k / 8) * 70;
			const u = (y - 225) / 35;
			pts.push(304 + b * (1 - u * u), y);
		}
		out.drum = polygon(pts, { open: true, tone: hi('drum', 'error'), width: 4 });
		out.middle = polygon([310, 180, 405, 180, 405, 268, 310, 268], {
			tone: 'blue',
			fill: 0.05,
			width: 1.2
		});
	}
	if (show.has('bones')) {
		const t = hi('bones', 'muted');
		out.mall = segment(310, 224, 338, 198, { tone: t, width: 6 });
		out.mallH = circle(341, 195, 8, { tone: t, filled: true });
		out.incus = circle(361, 199, 8, { tone: t, filled: true });
		out.incusL = segment(363, 205, 369, 226, { tone: t, width: 5 });
		out.stapes = segment(369, 228, 395, 228, { tone: t, width: 4 });
		out.foot = segment(398, 214, 398, 242, { tone: t, width: 5 });
	}
	if (show.has('cochlea')) {
		const pts: number[] = [];
		for (let k = 0; k <= 60; k++) {
			const th = (k / 60) * 5 * Math.PI;
			const r = 50 - 40 * (k / 60);
			pts.push(480 + r * Math.cos(th + Math.PI), 300 + r * 0.9 * Math.sin(th + Math.PI));
		}
		out.vest = circle(420, 228, 17, { tone: 'blue', filled: true });
		out.coch = polygon(pts, { open: true, tone: hi('cochlea', 'blue'), width: 9 });
		out.cochJoin = segment(422, 244, 430, 296, { tone: hi('cochlea', 'blue'), width: 9 });
	}
	if (show.has('canals')) {
		const t = hi('canals', 'blue');
		out.sc1 = polygon(oval(440, 140, 30, 30), { tone: t, fill: 0, width: 5 });
		out.sc2 = polygon(oval(480, 168, 34, 16), { tone: t, fill: 0, width: 5 });
		out.sc3 = polygon(oval(404, 160, 14, 32), { tone: t, fill: 0, width: 5 });
	}
	if (show.has('tube'))
		out.tube = polygon(
			o.tubeOpen
				? [342, 268, 378, 268, 446, 412, 410, 418]
				: [350, 268, 370, 268, 436, 412, 420, 416],
			{
				tone: hi('tube', 'teal'),
				fill: 0.25,
				width: 2
			}
		);
	if (show.has('nerve'))
		out.nerve = polygon([488, 282, 640, 250, 640, 272, 494, 304], {
			tone: hi('nerve', 'given'),
			fill: 0.6,
			width: 1.5
		});
	// labels
	if (L.has('outer')) {
		out.lOut = text(90, 375, 'ear flap and canal', { size: 16 });
	}
	if (L.has('drum')) {
		out.lDrum = text(260, 90, 'eardrum', { size: 16, tone: 'error' });
		out.lDrumL = lead(268, 98, 302, 196);
	}
	if (L.has('bones')) {
		out.lBones = text(330, 60, 'three tiny bones', { size: 16 });
		out.lBonesL = lead(340, 68, 352, 188);
	}
	if (L.has('canals')) {
		out.lCanals = text(560, 90, 'semicircular canals', { size: 16, anchor: 'start', tone: 'blue' });
		out.lCanalsL = lead(558, 96, 510, 160);
	}
	if (L.has('cochlea')) {
		out.lCoch = text(560, 360, 'cochlea', { size: 16, anchor: 'start', tone: 'blue' });
		out.lCochL = lead(558, 356, 520, 320);
	}
	if (L.has('nerve')) {
		out.lNerve = text(610, 240, 'nerve to the brain', { size: 16, anchor: 'start', tone: 'given' });
	}
	if (L.has('tube')) {
		out.lTube = text(470, 412, 'tube to the throat', { size: 16, anchor: 'start', tone: 'teal' });
	}
	return out;
}

// ── Step 1: the spin ──────────────────────────────────────────────────────
function spin(): Entities {
	return {
		h1: circle(210, 210, 50, { tone: 'muted', filled: true }),
		n1: polygon([198, 162, 210, 144, 222, 162], { tone: 'muted', fill: 0.4, width: 1.5 }),
		s1: arc(210, 210, 80, 150, -150, { arrow: true, tone: 'accent' }),
		t1: text(210, 335, 'spin round ten times', { size: 17 }),
		arr: segment(330, 210, 450, 210, { arrow: 'end', width: 3, tone: 'muted' }),
		h2: circle(580, 210, 50, { tone: 'muted', filled: true }),
		n2: polygon([568, 162, 580, 144, 592, 162], { tone: 'muted', fill: 0.4, width: 1.5 }),
		stop: text(580, 335, 'stop', { size: 17 }),
		q: text(580, 380, 'why does the room keep turning?', { size: 17, tone: 'unknown' }),
		wob1: arc(580, 210, 78, 60, 20, { tone: 'muted', dashed: true }),
		wob2: arc(580, 210, 78, 240, 200, { tone: 'muted', dashed: true })
	};
}

// ── Step 5: the cochlea unrolled ──────────────────────────────────────────
function unrolled(): Entities {
	const out: Entities = {
		tubeU: polygon([120, 160, 680, 205, 680, 245, 120, 290], {
			tone: 'blue',
			fill: 0.15,
			width: 2
		}),
		win: segment(116, 180, 116, 270, { tone: 'muted', width: 6 }),
		winT: text(116, 140, 'from the bones', { size: 15 }),
		base: text(180, 330, 'base: high pitch', { size: 16, tone: 'accent' }),
		base2: text(180, 354, 'about 20 000 Hz', { size: 15, bold: false }),
		tip: text(640, 330, 'tip: low pitch', { size: 16, tone: 'blue' }),
		tip2: text(640, 354, 'about 20 Hz', { size: 15, bold: false }),
		cap: text(400, 410, 'the cochlea unrolled (it is really about 3.5 cm long)', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
	for (let i = 0; i < 14; i++)
		out[`hc${i}`] = circle(150 + i * 38, 225, 5, { tone: 'given', filled: true });
	out.hcT = text(400, 120, 'a row of hair cells', { size: 15, tone: 'given' });
	return out;
}

// ── Step 7: why you feel dizzy ────────────────────────────────────────────
function canalPanel(
	cx: number,
	p: string,
	head: 'cw' | 'none',
	fluid: 'lag' | 'with' | 'on',
	bend: number,
	t1: string,
	t2: string,
	t3: string
): Entities {
	const cy = 200;
	const out: Entities = {
		[`${p}ring`]: circle(cx, cy, 50, { tone: 'blue' }),
		[`${p}ring2`]: circle(cx, cy, 36, { tone: 'blue' }),
		[`${p}flap`]: segment(cx, cy + 50, cx + bend, cy + 36, { tone: 'given', width: 5 }),
		[`${p}t1`]: text(cx, 320, t1, { size: 16 }),
		[`${p}t2`]: text(cx, 346, t2, { size: 15, bold: false }),
		[`${p}t3`]: text(cx, 368, t3, { size: 15, bold: false })
	};
	if (head === 'cw') out[`${p}head`] = arc(cx, cy, 70, 120, 30, { arrow: true, tone: 'muted' });
	else out[`${p}head`] = text(cx, 112, 'head still', { size: 15, tone: 'muted', bold: false });
	if (fluid === 'lag') out[`${p}fl`] = arc(cx, cy, 43, 70, 120, { arrow: true, tone: 'blue' });
	else out[`${p}fl`] = arc(cx, cy, 43, 120, 70, { arrow: true, tone: 'blue' });
	return out;
}

function dizzy(): Entities {
	return {
		...canalPanel(140, 'a', 'cw', 'lag', -14, 'start spinning', 'fluid lags,', 'flap bends'),
		...canalPanel(400, 'b', 'cw', 'with', 0, 'keep spinning', 'fluid catches up,', 'flap straight'),
		...canalPanel(660, 'c', 'none', 'on', 14, 'stop', 'fluid keeps going,', 'flap bends back'),
		key1: text(400, 415, 'grey arrow: your head turning   blue arrow: the fluid', {
			size: 15,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 8: ears pop ──────────────────────────────────────────────────────
const POP: Record<string, { bulge: number; open: boolean; note: string }> = {
	ground: { bulge: 0, open: false, note: 'same pressure both sides' },
	climb: { bulge: -12, open: false, note: 'cabin air thins: eardrum bulges out' },
	swallow: { bulge: 0, open: true, note: 'swallow: tube opens, pressures match: pop' }
};

function pop(k: string): Entities {
	const s = POP[k] ?? POP.ground!;
	return {
		...ear({
			show: ['outer', 'drum', 'bones', 'tube'],
			bulge: s.bulge,
			tubeOpen: s.open,
			hi: ['drum', 'tube'],
			labels: ['drum', 'tube']
		}),
		note: text(590, 150, s.note, { size: 16, tone: 'accent' })
	};
}

// ── Step 9: noise ─────────────────────────────────────────────────────────
function noise(): Entities {
	return {
		c: chart(80, 90, 380, 260, ['85 dB', '88', '91', '94', '100'], [[8, 4, 2, 1, 0.25]], {
			max: 10,
			values: true,
			ticks: 5,
			yLabel: 'safe hours a day',
			catTones: ['result', 'given', 'given', 'accent', 'error']
		}),
		ex: panel(
			500,
			90,
			270,
			[
				'whisper: 30 dB',
				'talking: 60 dB',
				'busy traffic: 80–85 dB',
				'earphones at full: about 100 dB',
				'loud concert: about 110 dB'
			],
			{
				title: 'Everyday sounds, roughly',
				size: 15
			}
		),
		src: text(270, 410, 'each +3 dB halves the safe time', { size: 15, tone: 'muted', bold: false })
	};
}

const lesson: LessonInput = {
	id: 'ear-and-balance',
	title: 'Ears: hearing, balance and dizziness',
	summary:
		'Why does the room keep spinning after you stop? Follow sound from the eardrum to the cochlea, find the fluid-filled loops that sense your turning, and learn why ears pop on a plane.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['the-brain'],
	metrics: [
		{ key: 'job', label: 'Ear part' },
		{ key: 'range', label: 'Hearing range' }
	],
	goals: [
		{ text: 'Trace sound from the ear flap to the auditory nerve', step: 4 },
		{ text: 'Relate pitch to position along the cochlea', step: 5 },
		{ text: 'Explain dizziness after spinning with the semicircular canals', step: 7 },
		{ text: 'Explain ear popping and the Eustachian tube', step: 8 }
	],
	steps: [
		{
			short: 'Dizzy',
			chapter: 'problem',
			title: 'Why does the room keep spinning?',
			body: [
				'Spin round on the spot ten times, then stop. Your body is still, your eyes are open, yet the room seems to keep turning and you stagger.',
				'Something inside you is still telling your brain that you are spinning. <b>What, and where?</b> The answer is in your ears, which do two jobs: hearing and balance.'
			],
			changes: ['+ a head spinning, then stopped', '+ the question'],
			metrics: { job: '?', range: '?' },
			scene: { entities: spin() }
		},
		{
			short: 'Outer ear',
			chapter: 'explore',
			title: 'A funnel and a drum',
			body: [
				'Sound is a vibration of the air. The ear flap (pinna) funnels it into the <b>ear canal</b>, about 2.5 cm long. At the end, the air waves hit the <b>eardrum</b>, a thin, tight skin that vibrates in time with them.',
				'We draw the ear cut through, seen from the front, with the outside on the left.'
			],
			changes: ['− heads', '+ ear flap, ear canal and eardrum', '+ sound waves'],
			metrics: { job: 'collect sound', range: '?' },
			scene: {
				entities: ear({
					show: ['outer', 'drum'],
					waves: true,
					labels: ['outer', 'drum'],
					hi: ['drum']
				})
			}
		},
		{
			short: 'Tiny bones',
			chapter: 'explore',
			title: 'The three smallest bones in your body',
			body: [
				'Behind the eardrum is a small air-filled space, the <b>middle ear</b>. A chain of three tiny bones crosses it: the hammer (<b>malleus</b>), anvil (<b>incus</b>) and stirrup (<b>stapes</b>). The stirrup is only about 3 mm long.',
				'They pass the vibration from the large eardrum to a much smaller window into the inner ear. Squeezing the same push onto a small area raises the pressure about 20 times, strong enough to move liquid.'
			],
			changes: ['+ middle ear space', '+ the three bones'],
			metrics: { job: 'pass on and boost', range: '?' },
			scene: {
				entities: ear({
					show: ['outer', 'drum', 'bones'],
					labels: ['drum', 'bones'],
					hi: ['bones']
				})
			}
		},
		{
			short: 'The cochlea',
			chapter: 'explore',
			title: 'The snail that hears',
			body: [
				'The stirrup pushes on a fluid-filled tube coiled like a snail shell: the <b>cochlea</b> (Greek for snail). The fluid ripples, and a row of <b>hair cells</b> inside is bent by the ripples.',
				'Bending the tiny hairs on top of these cells makes them signal. The <b>auditory nerve</b> carries the signals to the brain, which hears them as sound.'
			],
			changes: ['+ cochlea', '+ nerve to the brain'],
			metrics: { job: 'vibration → nerve signals', range: '?' },
			scene: {
				entities: ear({
					show: ['outer', 'drum', 'bones', 'cochlea', 'nerve'],
					labels: ['bones', 'cochlea', 'nerve'],
					hi: ['cochlea']
				})
			}
		},
		{
			short: 'Pitch',
			chapter: 'explore',
			title: 'High notes at the start, low notes at the tip',
			body: [
				'Different places along the cochlea respond to different pitches. High-pitched sounds shake the start (the base) most; low-pitched sounds travel further and shake the tip. The brain knows which hair cells fired, so it knows the pitch.',
				'Young people hear from about <b>20 to 20 000 vibrations per second</b> (hertz, Hz). The top of the range drops with age, because the high-pitch hair cells at the base wear out first.'
			],
			changes: ['− ear', '+ the cochlea unrolled, with its row of hair cells', '+ the pitch map'],
			metrics: { job: 'vibration → nerve signals', range: '20–20 000 Hz' },
			scene: { entities: unrolled() }
		},
		{
			short: 'Balance loops',
			chapter: 'explore',
			title: 'Three loops of fluid',
			body: [
				'Next to the cochlea are three fluid-filled loops, the <b>semicircular canals</b>, set at right angles to each other, like the floor and two walls meeting in a corner. One senses nodding, one shaking your head, one tilting it to the shoulder.',
				'Each has a little jelly flap sitting across the tube, with hair cells at its base. When the fluid moves, it bends the flap, and the nerve tells the brain your head is turning. Two small chambers nearby sense tilt and gravity.'
			],
			changes: ['+ the whole inner ear', '~ semicircular canals highlighted'],
			metrics: { job: 'balance', range: '20–20 000 Hz' },
			scene: { entities: ear({ labels: ['canals', 'cochlea', 'nerve'], hi: ['canals'] }) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The fluid doesn’t stop when you do',
			body: [
				'When you start spinning, the canal turns with your head but the fluid inside lags behind, bending the flap: you feel the turn. Keep spinning and the fluid catches up; the flap straightens and the feeling fades.',
				'Now stop. The canal stops at once, but the fluid keeps swirling for several seconds and bends the flap <b>the other way</b>. Your brain is told you are turning the opposite way, while your eyes say you are still. That clash is dizziness.'
			],
			callout: {
				kind: 'tip',
				text: 'Dancers and skaters “spot”: they fix their eyes on one point and whip the head round last, which cuts down the mixed messages.'
			},
			changes: ['− ear', '+ one canal at three moments: start, keep spinning, stop'],
			metrics: { job: 'balance', range: '20–20 000 Hz' },
			scene: { entities: dizzy() }
		},
		{
			short: 'Ears pop',
			chapter: 'explore',
			title: 'Why ears pop on a plane',
			body: [
				'The middle ear is sealed off from the outside by the eardrum. As a plane climbs, the cabin air pressure falls. The air trapped behind the eardrum now pushes harder and bulges it outwards: it feels blocked and dull.',
				'A narrow tube, the <b>Eustachian tube</b>, joins the middle ear to the back of the throat. Swallowing or yawning opens it, the pressures even out, and the drum springs back: <b>pop</b>. Switch the three moments.'
			],
			callout: {
				kind: 'tip',
				text: 'With a cold, the tube swells shut, which is why flying with a blocked nose can hurt. Babies feed or suck a dummy on take-off and landing for the same reason.'
			},
			changes: [
				'− canals',
				'+ eardrum and Eustachian tube',
				'+ switch: on the ground, climbing, swallow'
			],
			interact: {
				kind: 'toggle',
				key: 'stage',
				label: 'Flight',
				value: 'ground',
				options: [
					{ value: 'ground', label: 'On the ground' },
					{ value: 'climb', label: 'Climbing' },
					{ value: 'swallow', label: 'Swallow' }
				]
			},
			metrics: { job: 'equal pressure', range: '20–20 000 Hz' },
			scene: { entities: pop('ground') },
			live: (v) => ({ scene: { entities: pop(String(v.stage)) } })
		},
		{
			short: 'Loud noise',
			chapter: 'insight',
			title: 'Hearing you can’t get back',
			body: [
				'Very loud sound bends hair cells so hard that they are damaged. In humans, <b>hair cells do not grow back</b>, so hearing lost this way is lost for good. It often starts as ringing in the ears (tinnitus) after a loud event.',
				'Loudness is measured in decibels (dB). A common workplace guideline allows 85 dB for 8 hours a day; every 3 dB more halves the safe time. Earphones at full volume can be around 100 dB: about 15 minutes.'
			],
			callout: {
				kind: 'warn',
				text: 'A rough rule: if you have to shout to be heard by someone an arm’s length away, the noise is loud enough to harm hearing over time.'
			},
			changes: ['− ear', '+ chart: safe listening time by loudness', '+ everyday sound levels'],
			metrics: { job: 'protect hair cells', range: '20–20 000 Hz' },
			scene: { entities: noise() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Sound: ear flap → ear canal → <b>eardrum</b> → three bones (<b>malleus, incus, stapes</b>) → fluid in the <b>cochlea</b> → hair cells → <b>auditory nerve</b> → brain.</li><li>High pitches at the base of the cochlea, low pitches at the tip; young people hear about 20–20 000 Hz.</li><li>Balance: the three <b>semicircular canals</b> sense turning; their fluid keeps moving after you stop spinning, so you feel dizzy.</li><li>The <b>Eustachian tube</b> evens out the pressure on the eardrum; swallowing makes ears pop.</li><li>Loud noise kills hair cells, which don’t grow back.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: taste, smell and touch, and why food tastes of nothing with a cold.'
			},
			changes: ['− chart', '+ the whole ear, labelled'],
			metrics: { job: 'hearing and balance', range: '20–20 000 Hz' },
			scene: {
				entities: ear({ labels: ['outer', 'drum', 'bones', 'canals', 'cochlea', 'nerve', 'tube'] })
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Put the route of sound in order.',
			choices: [
				{ text: 'Eardrum → cochlea → three bones → nerve' },
				{ text: 'Eardrum → three bones → cochlea → nerve', correct: true },
				{ text: 'Cochlea → eardrum → three bones → nerve' }
			],
			explain:
				'The eardrum vibrates, the bones pass the vibration on, and hair cells in the cochlea turn it into nerve signals.'
		},
		{
			kind: 'choice',
			question: 'Why can you feel as if you are turning even after you have stopped spinning?',
			choices: [
				{ text: 'Your eyes keep moving on their own' },
				{ text: 'Blood rushes to your head' },
				{ text: 'The fluid in the semicircular canals keeps moving', correct: true },
				{ text: 'The eardrum is still vibrating' }
			],
			explain:
				'The fluid carries on swirling and bends the hair-cell flap, so the brain is told you are still turning.'
		},
		{
			kind: 'number',
			question:
				'85 dB is safe for about 8 hours a day, and each 3 dB more halves the safe time. About how many hours is safe at 91 dB?',
			answer: 2,
			unit: 'hours',
			explain: '91 dB is 6 dB (two steps of 3 dB) louder, so $8 \\div 2 \\div 2 = 2$ hours.'
		},
		{
			kind: 'choice',
			question: 'Your ears feel blocked as a plane comes down to land. What helps, and why?',
			choices: [
				{
					text: 'Swallowing, which opens the tube from the middle ear to the throat',
					correct: true
				},
				{ text: 'Covering your ears, which keeps the pressure out' },
				{ text: 'Holding your breath, which stops air reaching the eardrum' }
			],
			explain:
				'Swallowing or yawning opens the Eustachian tube so the air pressure on both sides of the eardrum evens out.'
		}
	]
};

export default lesson;
