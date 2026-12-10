import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: snakebite-antivenom (curriculum/zoology/cases/README.md, row 1).
 * Uses adaptive-immunity (antigens, Y-shaped antibodies that neutralise by
 * coating, B cells, primary and secondary response, active vs passive
 * immunity, antivenom as ready-made antibodies that work at once but fade)
 * and vaccines-in-detail (a vaccine needs the body's own slow primary
 * response; toxoids: antibodies that block a toxin).
 *
 * Facts:
 * - India's "big four": spectacled cobra (Naja naja), common krait
 *   (Bungarus caeruleus), Russell's viper (Daboia russelii), saw-scaled
 *   viper (Echis carinatus). Cobra and krait venoms act mainly on nerves
 *   (paralysis); the vipers' mainly on blood (bleeding, clotting failure).
 *   Krait bites, often at night, may hardly hurt (WHO SEARO guidelines).
 * - Deaths: Suraweera et al. 2020, eLife, Million Death Study: 1.2 million
 *   snakebite deaths in India 2000–2019, an average of about 58,000 a year
 *   (README value confirmed).
 * - Indian antivenom is polyvalent (all four), raised in horses by small,
 *   slowly increasing venom doses over weeks to months; antibodies are
 *   purified from the plasma and freeze-dried. Much of the venom comes from
 *   the Irula Snake Catchers' Industrial Co-operative Society in Tamil
 *   Nadu.
 * - No vaccine against snake venom is in use for people.
 * - Horse proteins can trigger reactions, so antivenom is given in hospital
 *   under observation. First-aid myths (cutting, sucking, tight bands,
 *   delays) from WHO guidance; health cases explain and do not prescribe.
 * The antibody curves are schematic (no units on the antibody axis).
 * Built from generic shapes: the horse silhouette (no horse in the bio kit),
 * the vial, the antibodies and venom molecules, the curves.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });
const r1 = (v: number) => Math.round(v * 10) / 10;

/** A horse in side view, facing right, about 200 × 150 at k = 1, centred on (x, y). */
function horse(id: string, x: number, y: number, k = 1): Entities {
	const P = [
		-88, -28, -62, -36, 38, -36, 58, -70, 74, -92, 82, -90, 106, -68, 102, -58, 84, -60, 72, -30,
		66, 0, 64, 62, 54, 62, 50, 6, -38, 6, -42, 62, -52, 62, -58, 2, -74, -6, -96, 34, -100, 28
	];
	const pts = P.map((v, i) => r1(i % 2 ? y + v * k : x + v * k));
	return {
		[id]: polygon(pts, { tone: 'given', fill: 0.35, width: 2 }),
		[`${id}E`]: circle(r1(x + 84 * k), r1(y - 78 * k), 3, { tone: 'ink', filled: true })
	};
}

/** A small vial of freeze-dried antivenom. */
function vial(id: string, x: number, y: number): Entities {
	return {
		[`${id}B`]: rect(x - 22, y - 30, 44, 70, { tone: 'muted', fill: 0.08, width: 2 }),
		[`${id}C`]: rect(x - 16, y - 44, 32, 14, { tone: 'blue', fill: 0.6, width: 1.5 }),
		[`${id}P`]: rect(x - 18, y + 12, 36, 24, { tone: 'given', fill: 0.5, width: 0 })
	};
}

/** A small Y (antibody icon): base at (x, y), pointing at `deg` (0 = up), size k. */
function yIcon(p: string, x: number, y: number, deg: number, k = 1, tone: Tone = 'blue'): Entities {
	const a = (deg * Math.PI) / 180;
	const rot = (dx: number, dy: number): [number, number] => [
		r1(x + dx * Math.cos(a) - dy * Math.sin(a)),
		r1(y + dx * Math.sin(a) + dy * Math.cos(a))
	];
	const base = rot(0, 0);
	const fork = rot(0, -14 * k);
	const l = rot(-9 * k, -24 * k);
	const r = rot(9 * k, -24 * k);
	return {
		[`${p}s`]: segment(base[0], base[1], fork[0], fork[1], { width: 3, tone }),
		[`${p}l`]: segment(fork[0], fork[1], l[0], l[1], { width: 3, tone }),
		[`${p}r`]: segment(fork[0], fork[1], r[0], r[1], { width: 3, tone })
	};
}

// ── Step 1: the bite ────────────────────────────────────────────────────────
function bite(): Entities {
	return {
		snake: animal(170, 220, 'snake', { s: 1 }),
		snakeL: T(170, 320, 'bitten in a paddy field', 17),
		snakeN: T(170, 346, 'at dusk, in the monsoon', 16, { bold: false }),
		a: arrow(330, 220, 420, 220, 'muted', 3),
		...vial('v', 480, 215),
		vL: T(480, 320, 'antivenom in hospital', 17, { tone: 'blue' }),
		q: T(660, 200, 'what is in it?', 20, { tone: 'unknown' }),
		q2: T(660, 240, '?', 44, { tone: 'unknown' }),
		deaths: T(400, 405, 'India: about 58,000 snakebite deaths a year (2000–2019 average)', 16, {
			tone: 'error'
		})
	};
}

// ── Step 2: the big four ────────────────────────────────────────────────────
const FOUR: [string, string, string, Tone][] = [
	['spectacled cobra', '$\\textit{Naja naja}$', 'nerves', 'unknown'],
	['common krait', '$\\textit{Bungarus caeruleus}$', 'nerves', 'unknown'],
	['Russell’s viper', '$\\textit{Daboia russelii}$', 'blood', 'error'],
	['saw-scaled viper', '$\\textit{Echis carinatus}$', 'blood', 'error']
];
function bigFour(): Entities {
	const e: Entities = {};
	FOUR.forEach(([name, latin, acts, tone], i) => {
		const x = 110 + i * 193;
		e[`s${i}`] = animal(x, 130, 'snake', { s: 0.55 });
		e[`n${i}`] = T(x, 200, name, 16);
		e[`l${i}`] = T(x, 226, latin, 15, { bold: false });
		e[`a${i}`] = T(x, 260, `acts mainly on ${acts}`, 15, { tone });
	});
	e.venom = T(400, 330, 'Venom is a mix of proteins: antigens that antibodies can bind', 18, {
		tone: 'accent'
	});
	e.venom2 = T(400, 366, 'Indian antivenom covers all four: it is polyvalent', 16, { bold: false });
	return e;
}

// ── Step 3: making it ───────────────────────────────────────────────────────
function making(): Entities {
	return {
		snake: animal(90, 120, 'snake', { s: 0.6 }),
		snakeL: T(90, 190, 'venom collected', 16),
		snakeN: T(90, 214, 'from captive snakes', 15, { bold: false }),
		a1: arrow(170, 120, 230, 120, 'ink', 3),
		...horse('horse', 340, 140, 0.9),
		horseL: T(340, 230, 'small, rising doses', 16),
		horseN: T(340, 254, 'for weeks to months', 15, { bold: false }),
		a2: arrow(450, 120, 510, 120, 'ink', 3),
		plasma: rect(545, 70, 50, 100, { tone: 'given', fill: 0.35, width: 2 }),
		plasmaL: T(570, 190, 'plasma', 16),
		plasmaN: T(570, 214, 'antibodies purified', 15, { bold: false }),
		a3: arrow(610, 120, 660, 120, 'ink', 3),
		...vial('v', 710, 120),
		vL: T(710, 190, 'freeze-dried', 16, { tone: 'blue' }),
		...yIcon('y1', 300, 380, 0, 1.4),
		...yIcon('y2', 340, 380, 0, 1.4),
		...yIcon('y3', 380, 380, 0, 1.4),
		note: T(560, 330, 'The horse’s own B cells do the work:', 16, { tone: 'blue' }),
		note2: T(560, 356, 'each dose is a booster, so the', 16, { tone: 'blue' }),
		note3: T(560, 382, 'secondary responses pile up', 16, { tone: 'blue' })
	};
}

// ── Step 4: horse vs patient (schematic) ────────────────────────────────────
const G: Frame = { x: 100, y: 90, w: 440, h: 230, xmin: 0, xmax: 12, ymin: 0, ymax: 10 };
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
function horseCurve(): number[] {
	const doses = [0, 2, 4, 6, 8];
	const out: number[] = [];
	for (let t = 0; t <= 12 + 1e-9; t += 0.1) {
		let y = 0;
		doses.forEach((d, i) => {
			if (t > d + 0.3) {
				const s = t - d - 0.3;
				y += (0.6 + i * 0.5) * Math.min(1, s / 0.8) * Math.exp(-Math.max(0, s - 0.8) / 6);
			}
		});
		out.push(r1(t), Math.round(Math.min(9.8, y * 1.6) * 100) / 100);
	}
	return out;
}
function patientCurve(): number[] {
	const out: number[] = [];
	for (let t = 0; t <= 12 + 1e-9; t += 0.1)
		out.push(r1(t), t < 0.1 ? 0 : Math.round(8 * Math.exp(-(t - 0.1) / 0.8) * 100) / 100);
	return out;
}
function compare(who: string) {
	const horseView = who === 'horse';
	const e: Entities = {
		ax: axes(G, { xstep: 2, ystep: 10, xlabel: 'weeks', ylabel: 'antibody level (sketch)' }),
		curve: plot(G, horseView ? horseCurve() : patientCurve(), {
			tone: horseView ? 'given' : 'blue',
			width: 3.5
		})
	};
	if (horseView) {
		[0, 2, 4, 6, 8].forEach((d, i) => {
			e[`d${i}`] = segment(sxG(d), syG(0) + 4, sxG(d), syG(0) - 14, {
				width: 3,
				tone: 'error',
				arrow: 'end'
			});
		});
		e.dL = T(sxG(4), syG(0) + 46, 'arrows: venom doses', 14, { tone: 'error', bold: false });
		e.k1 = T(670, 120, 'in the horse:', 18, { tone: 'given' });
		e.k2 = T(670, 160, 'ACTIVE immunity', 18, { tone: 'given' });
		e.k3 = T(670, 210, 'slow start, then each', 15, { bold: false });
		e.k4 = T(670, 234, 'booster raises it higher', 15, { bold: false });
		e.k5 = T(670, 270, 'memory cells form', 15, { tone: 'result' });
	} else {
		e.dose = segment(sxG(0.1), syG(0) + 4, sxG(0.1), syG(0) - 14, {
			width: 3,
			tone: 'blue',
			arrow: 'end'
		});
		e.dL = T(sxG(2), syG(0) + 46, 'arrow: antivenom given', 14, { tone: 'blue', bold: false });
		e.k1 = T(670, 120, 'in the patient:', 18, { tone: 'blue' });
		e.k2 = T(670, 160, 'PASSIVE immunity', 18, { tone: 'blue' });
		e.k3 = T(670, 210, 'works at once,', 15, { bold: false });
		e.k4 = T(670, 234, 'then fades', 15, { bold: false });
		e.k5 = T(670, 270, 'no memory cells', 15, { tone: 'error' });
	}
	return {
		scene: { entities: e },
		metrics: horseView
			? { who: 'horse', kind: 'active', memory: 'yes' }
			: { who: 'patient', kind: 'passive', memory: 'none' }
	};
}

// ── Step 5: why not a vaccine ───────────────────────────────────────────────
function race(): Entities {
	return {
		line: segment(60, 200, 750, 200, { width: 3, tone: 'muted', arrow: 'end' }),
		v0: circle(120, 200, 9, { tone: 'error', filled: true }),
		v0L: T(120, 165, 'venom acts:', 16, { tone: 'error' }),
		v0N: T(120, 240, 'minutes to hours', 16, { tone: 'error' }),
		p0: circle(560, 200, 9, { tone: 'given', filled: true }),
		p0L: T(560, 165, 'a first immune response:', 16, { tone: 'given' }),
		p0N: T(560, 240, 'about a week or more', 16, { tone: 'given' }),
		...yIcon('y1', 140, 340, -30, 1.6),
		...yIcon('y2', 175, 330, 0, 1.6),
		...yIcon('y3', 210, 340, 30, 1.6),
		tox: circle(175, 300, 10, { tone: 'error', filled: true }),
		toxL: T(260, 320, 'ready-made antibodies coat the venom at once', 16, {
			anchor: 'start',
			tone: 'blue'
		})
	};
}

// ── Step 6: safety and when to go ───────────────────────────────────────────
function hospital(): Entities {
	return {
		t: table(
			60,
			50,
			[
				['Do', 'Myths that cost time'],
				['go to hospital at once, even if it barely hurts', 'cutting the bite'],
				['keep the bitten limb still', 'sucking out venom'],
				['call 108 for an ambulance', 'a tight band, or a healer first']
			],
			{ colW: [400, 280], rowH: 54, header: true, size: 15, highlightCol: 1, tone: 'error' }
		),
		h1: T(400, 310, 'Antivenom is horse protein: some people react to it,', 16, { tone: 'accent' }),
		h2: T(400, 336, 'so it is given in hospital, under watch', 16, { tone: 'accent' }),
		h3: T(400, 386, 'A later bite needs antivenom again: no memory was made', 16, {
			bold: false
		})
	};
}

function recap(): Entities {
	return {
		...making(),
		note: T(560, 330, 'Horse: active immunity, memory', 16, { tone: 'given' }),
		note2: T(560, 356, 'Patient: passive, at once, no memory', 16, { tone: 'blue' }),
		note3: T(560, 382, 'Any snakebite: hospital at once', 16, { tone: 'error' })
	};
}

const study: CaseStudyInput = {
	category: 'health',
	uses: ['adaptive-immunity', 'vaccines-in-detail'],
	lesson: {
		id: 'snakebite-antivenom',
		title: 'How a snakebite antivenom is made',
		summary:
			'A farmer bitten in a paddy field is saved by a vial made in a horse. See how the horse’s immune system makes the antibodies, and why they work at once but leave no memory.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'who', label: 'Whose antibodies' },
			{ key: 'kind', label: 'Immunity' },
			{ key: 'memory', label: 'Memory cells' }
		],
		steps: [
			{
				short: 'A bite at dusk',
				chapter: 'problem',
				title: 'What is in a vial of antivenom?',
				body: [
					'A farmer planting rice at dusk in the monsoon is bitten by a snake. Within an hour he is in hospital and is given <b>antivenom</b> from a small vial. In India snakebite kills about 58,000 people a year, most of them in villages.',
					'A vaccine takes weeks to protect you. <b>What is in the vial, how is it made, and why does it work in hours?</b>'
				],
				changes: ['+ a snake and a vial', '+ the question'],
				metrics: { who: '?', kind: '?', memory: '?' },
				scene: { entities: bite() }
			},
			{
				short: 'The big four',
				chapter: 'derive',
				title: 'Venom is a mix of foreign proteins',
				body: [
					'Most snakebite deaths in India come from four species, the <b>big four</b>. Cobra and krait venoms act mainly on nerves and can stop breathing; the two vipers’ venoms act mainly on the blood, so it fails to clot.',
					'Venom is a mix of proteins. To an immune system, each is an <b>antigen</b>: something an antibody can grip. Antibodies coating a toxin stop it working, just as they <b>neutralise</b> a virus.'
				],
				changes: ['− the vial', '+ the big four, with what their venom attacks'],
				metrics: { who: '?', kind: '?', memory: '?' },
				scene: { entities: bigFour() }
			},
			{
				short: 'Made in a horse',
				chapter: 'derive',
				title: 'A horse makes the antibodies',
				body: [
					'Venom is collected from captive snakes; much of India’s comes from the Irula snake catchers’ co-operative in Tamil Nadu. A horse is then injected with tiny doses, too small to harm it, increased slowly over weeks to months.',
					'The horse’s B cells respond as yours would. Each dose acts as a <b>booster</b>, so its <b>secondary responses</b> build up a large amount of antibody. Blood is taken, and the antibodies are purified from the plasma and freeze-dried.'
				],
				changes: ['− the big four', '+ the chain: snake, horse, plasma, vial'],
				metrics: { who: 'the horse’s', kind: '?', memory: '?' },
				scene: { entities: making() }
			},
			{
				short: 'Horse vs patient',
				chapter: 'explore',
				title: 'Active in the horse, passive in the patient',
				body: [
					'Switch between the horse and the patient (the curves are a sketch). The horse makes its own antibodies: <b>active immunity</b>, slow at first, with memory cells.',
					'The patient receives ready-made antibodies: <b>passive immunity</b>. They act within hours, but the patient’s B cells were never switched on, so the borrowed antibodies are cleared within days to weeks and leave <b>no memory</b>.'
				],
				changes: ['− the chain', '+ antibody level over time', '+ switch: horse or patient'],
				metrics: compare('horse').metrics,
				interact: {
					kind: 'toggle',
					key: 'who',
					label: 'Antibodies in',
					value: 'horse',
					options: [
						{ value: 'horse', label: 'The horse' },
						{ value: 'patient', label: 'The patient' }
					]
				},
				scene: compare('horse').scene,
				live: (v) => compare(String(v.who))
			},
			{
				short: 'Why not a vaccine',
				chapter: 'insight',
				title: 'Why not vaccinate people instead?',
				body: [
					'A vaccine works by starting your own <b>primary response</b>, which takes about a week or more. Even memory cells need a few days to raise antibody levels. Venom can kill within hours, so only antibodies that already exist arrive in time.',
					'Tetanus is different. Its toxin is made slowly by bacteria growing in a wound, so in a vaccinated person the memory cells from the <b>toxoid</b> vaccine have time to respond. No snake-venom vaccine is in use for people.'
				],
				changes: [
					'− the graph',
					'+ a race: venom against a first immune response',
					'+ antibodies coating venom'
				],
				metrics: { who: 'the horse’s', kind: 'passive', memory: 'none' },
				scene: { entities: race() }
			},
			{
				short: 'In hospital',
				chapter: 'insight',
				title: 'Why it is given in hospital',
				body: [
					'The antibodies are horse proteins, so the patient’s immune system may react to them. Doctors give antivenom in hospital, watching closely and ready to treat a reaction, and decide how much from the patient’s signs.',
					'Any snakebite needs a hospital at once, even one that barely hurts: a krait bite at night may be almost painless. Cutting the wound, sucking it or tying a tight band do not remove venom and waste precious time.'
				],
				callout: {
					kind: 'warn',
					text: 'Surviving a bite does not make you immune. The antivenom’s antibodies were borrowed, not made by you, so a bite next year needs antivenom again.'
				},
				changes: ['− the race', '+ what to do and the myths', '+ why the hospital watches'],
				metrics: { who: 'the horse’s', kind: 'passive', memory: 'none' },
				scene: { entities: hospital() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Venom proteins are <b>antigens</b>; antibodies that coat them <b>neutralise</b> them.</li><li>Horses given small, rising doses make large amounts of antibody: <b>active immunity</b>, boosted by repeated <b>secondary responses</b>.</li><li>Purified, those antibodies give a patient <b>passive immunity</b>: at once, but fading, with no memory.</li><li>A vaccine is too slow for venom, because a primary response takes a week or more.</li><li>Zoology used: adaptive immunity; vaccines in detail.</li></ul>'
				],
				changes: ['− the hospital', '+ the chain and the ideas'],
				metrics: { who: 'the horse’s', kind: 'passive', memory: 'none' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'Why does antivenom protect a patient within hours?',
				choices: [
					{ text: 'It quickly trains the patient’s B cells' },
					{ text: 'It contains ready-made antibodies that bind the venom', correct: true },
					{ text: 'It kills the snake’s germs in the wound' },
					{ text: 'It makes the patient produce memory cells' }
				],
				explain:
					'Antivenom is passive immunity: antibodies made in a horse neutralise the venom straight away.'
			},
			{
				kind: 'choice',
				question: 'Why is the horse given many small doses over weeks, not one big dose?',
				choices: [
					{ text: 'Small doses are safe, and each one boosts its response higher', correct: true },
					{ text: 'The venom must be spread out so the horse can digest it' },
					{ text: 'A big dose would make the antibodies too strong for people' }
				],
				explain:
					'Tiny doses do not harm the horse, and each acts as a booster, so secondary responses build up a lot of antibody.'
			},
			{
				kind: 'choice',
				question:
					'A man who was treated with antivenom last year is bitten again by the same kind of snake. What is true?',
				choices: [
					{ text: 'He is now immune, so he needs no treatment' },
					{ text: 'He needs only half the usual treatment' },
					{ text: 'He needs hospital and antivenom again: no memory was made', correct: true }
				],
				explain:
					'Borrowed antibodies fade within weeks and his own B cells were not switched on, so there is no lasting protection.'
			}
		]
	}
};

export default study;
