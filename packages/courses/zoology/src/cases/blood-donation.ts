import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: blood-donation (curriculum/zoology/cases/README.md, row 7).
 * Uses blood-group-genetics (ABO antigens on red cells, antibodies in the
 * plasma against the ones you lack, O red cells for any ABO group, AB
 * patients take any, cross-match, Rh) and blood-in-detail (plasma about 55 %,
 * cells 45 %, red cells 5–5.5 million per mm³ and about 120 days,
 * platelets from megakaryocytes, haemoglobin 12–16 g per 100 mL).
 *
 * Facts and numbers:
 * - India (NBTC donor selection guidelines 2017, as quoted in CDSCO's blood
 *   centre FAQ): age 18–65; at least 45 kg for a 350 mL donation and more
 *   than 55 kg for 450 mL; haemoglobin at least 12.5 g/dL; whole-blood gap
 *   at least 90 days (men) and 120 days (women) (the women's figure is in
 *   secondary sources). README "about 45 kg minimum" confirmed.
 * - Blood volume about 70 mL per kg (typical adult): 45 kg → 3,150 mL,
 *   350/3,150 = 11.1 %; 55 kg → 3,850 mL, 450/3,850 = 11.7 %; 60 kg → 4,200
 *   mL, 450/4,200 = 10.7 %.
 * - Components: red cells stored at 2–6 °C for 35 days (CPDA-1) or 42 days
 *   (SAGM additive); plasma frozen (about −30 °C in India) for up to a year;
 *   platelets at 20–24 °C, gently shaken, about 5 days; platelets from
 *   several whole-blood donations are often pooled for one adult dose.
 *   README values confirmed.
 * - Mandatory tests in India: HIV 1 and 2, hepatitis B, hepatitis C,
 *   syphilis and malaria, plus ABO and Rh group.
 * - Red cells in 450 mL: 450,000 mm³ × 5 × 10⁶ = 2.25 × 10¹² (a typical
 *   count). Iron: 450 mL at 14 g/100 mL = 63 g haemoglobin × 3.4 mg/g ≈ 214 mg.
 *   Normal production: 5 L × 5 × 10⁶ /µL = 2.5 × 10¹³ cells ÷ 120 days ≈
 *   2 × 10¹¹ a day, so the donation is about 11 days of ordinary output.
 * - Plasma ABO compatibility is the reverse of red cells: AB plasma (no
 *   anti-A or anti-B) suits any patient. Rh negative: roughly 1 in 20
 *   people in India (about 5 %; varies by region).
 * Built from generic shapes: the blood bag, the separated layers, the
 * compatibility grid.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

/** A blood bag centred on x, top at y: optionally separated into layers. */
function bag(x: number, y: number, layered: boolean): Entities {
	const w = 120;
	const h = 180;
	const e: Entities = {
		bag: rect(x - w / 2, y, w, h, { tone: 'muted', fill: 0.04, width: 2.5 }),
		tube: segment(x, y, x, y - 40, { width: 3, tone: 'muted' })
	};
	if (layered) {
		e.pl = rect(x - w / 2 + 4, y + 6, w - 8, 92, { tone: 'given', fill: 0.35, width: 0 });
		e.bc = rect(x - w / 2 + 4, y + 98, w - 8, 8, { tone: 'muted', fill: 0.7, width: 0 });
		e.rc = rect(x - w / 2 + 4, y + 106, w - 8, 70, { tone: 'error', fill: 0.65, width: 0 });
	} else {
		e.wb = rect(x - w / 2 + 4, y + 6, w - 8, h - 10, { tone: 'error', fill: 0.6, width: 0 });
	}
	return e;
}

// ── Step 1: one bag ─────────────────────────────────────────────────────────
function oneBag(): Entities {
	return {
		...bag(150, 120, false),
		bagL: T(150, 330, 'one donation: 350 or 450 mL', 17),
		a1: arrow(240, 210, 420, 110, 'muted', 3),
		a2: arrow(240, 210, 420, 210, 'muted', 3),
		a3: arrow(240, 210, 420, 310, 'muted', 3),
		p1: T(480, 110, 'patient 1: ?', 18, { tone: 'unknown', anchor: 'start' }),
		p2: T(480, 210, 'patient 2: ?', 18, { tone: 'unknown', anchor: 'start' }),
		p3: T(480, 310, 'patient 3: ?', 18, { tone: 'unknown', anchor: 'start' })
	};
}

// ── Step 2: how much of you ─────────────────────────────────────────────────
function share(): Entities {
	return {
		...bag(150, 120, false),
		bagL: T(150, 330, 'up to 450 mL', 17),
		work: panel(
			300,
			60,
			470,
			[
				'blood: about 70 mL per kg of body mass',
				'45 kg: $45 \\times 70 = 3150$ mL; 350 mL is 11 %',
				'55 kg: $55 \\times 70 = 3850$ mL; 450 mL is 12 %',
				'rule: 350 mL from 45 kg, 450 mL above 55 kg'
			],
			{ title: 'Why there is a weight limit', size: 16, lineH: 34, highlight: 3 }
		),
		age: T(535, 300, 'also: age 18–65, haemoglobin at least 12.5 g/dL', 16, { bold: false }),
		test: T(535, 330, 'every bag tested: HIV, hepatitis B and C,', 16, { bold: false }),
		test2: T(535, 354, 'syphilis, malaria, and blood group', 16, { bold: false })
	};
}

// ── Step 3: split into parts ────────────────────────────────────────────────
function parts(): Entities {
	return {
		...bag(120, 120, true),
		spin: T(120, 330, 'spun in a centrifuge', 16, { bold: false }),
		t: table(
			250,
			70,
			[
				['Part', 'Stored', 'Keeps', 'Used for'],
				['red cells', '2–6 °C', '35–42 days', 'blood loss, anaemia'],
				['plasma', 'frozen', 'up to a year', 'bleeding, burns'],
				['platelets', '20–24 °C, shaken', 'about 5 days', 'dengue, cancer care']
			],
			{ colW: [100, 140, 120, 170], rowH: 54, header: true, size: 15 }
		),
		k1: segment(185, 170, 245, 205, { width: 2, tone: 'given' }),
		k2: segment(185, 270, 245, 150, { width: 2, tone: 'error' }),
		k3: segment(185, 222, 245, 260, { width: 2, tone: 'muted' }),
		note: T(515, 330, 'one donation can help up to three patients', 17, { tone: 'result' }),
		note2: T(515, 358, 'platelets from several donors are often pooled', 15, { bold: false })
	};
}

// ── Step 4: matching ────────────────────────────────────────────────────────
const GROUPS = ['A', 'B', 'AB', 'O'] as const;
const RED_OK: Record<string, string[]> = {
	A: ['A', 'O'],
	B: ['B', 'O'],
	AB: ['A', 'B', 'AB', 'O'],
	O: ['O']
};
const PLASMA_OK: Record<string, string[]> = {
	A: ['A', 'AB'],
	B: ['B', 'AB'],
	AB: ['AB'],
	O: ['A', 'B', 'AB', 'O']
};
const ANTI: Record<string, string> = {
	A: 'anti-B',
	B: 'anti-A',
	AB: 'neither',
	O: 'anti-A and anti-B'
};
function match(p: string) {
	const e: Entities = {
		patient: T(400, 50, `patient: group ${p}, plasma holds ${ANTI[p]}`, 18, { tone: 'unknown' }),
		rowR: T(60, 150, 'donor red cells', 17, { anchor: 'start', tone: 'error' }),
		rowP: T(60, 290, 'donor plasma', 17, { anchor: 'start', tone: 'given' })
	};
	GROUPS.forEach((g, i) => {
		const x = 320 + i * 120;
		const rOk = RED_OK[p]!.includes(g);
		const pOk = PLASMA_OK[p]!.includes(g);
		e[`r${i}`] = circle(x, 150, 34, { tone: rOk ? 'result' : 'muted', filled: rOk, dashed: !rOk });
		e[`rL${i}`] = T(x, 150, g, 20, { tone: rOk ? 'result' : 'muted' });
		e[`rM${i}`] = T(x, 205, rOk ? 'safe' : 'clumps', 15, { tone: rOk ? 'result' : 'error' });
		e[`p${i}`] = circle(x, 290, 34, { tone: pOk ? 'result' : 'muted', filled: pOk, dashed: !pOk });
		e[`pL${i}`] = T(x, 290, g, 20, { tone: pOk ? 'result' : 'muted' });
		e[`pM${i}`] = T(x, 345, pOk ? 'safe' : 'attacks', 15, { tone: pOk ? 'result' : 'error' });
	});
	e.note = T(400, 400, 'Plus the Rh (D) match, and a cross-match before every transfusion', 15, {
		bold: false
	});
	return {
		scene: { entities: e },
		metrics: {
			red: RED_OK[p]!.join(', '),
			plasma: PLASMA_OK[p]!.join(', '),
			back: '?'
		}
	};
}

// ── Step 5: the reversal ────────────────────────────────────────────────────
function reversal(): Entities {
	return {
		t: table(
			100,
			70,
			[
				['', 'Red cells', 'Plasma'],
				['what matters', 'antigens on donor cells', 'antibodies in donor plasma'],
				['universal donor', 'group O', 'group AB'],
				['emergency, no time to test', 'O negative', 'AB']
			],
			{ colW: [200, 220, 220], rowH: 54, header: true, size: 15, highlightRow: 2 }
		),
		rh: T(400, 330, 'Rh negative: roughly 1 person in 20 in India', 17, { tone: 'blue' }),
		rh2: T(400, 360, 'so O-negative blood is often scarce', 16, { bold: false })
	};
}

// ── Step 6: making it back ──────────────────────────────────────────────────
function refill(): Entities {
	return {
		work: panel(
			100,
			50,
			600,
			[
				'red cells: $450\\,000 \\text{ mm}^3 \\times 5 \\times 10^6 = 2.25 \\times 10^{12}$',
				'normal output: about $2 \\times 10^{11}$ a day',
				'so about 11 days of ordinary production',
				'iron: $63 \\text{ g haemoglobin} \\times 3.4 = 214$ mg'
			],
			{ title: 'What one 450 mL donation takes', size: 15, lineH: 36, highlight: 3 }
		),
		line: segment(80, 330, 740, 330, { width: 3, tone: 'muted', arrow: 'end' }),
		d0: circle(120, 330, 9, { tone: 'given', filled: true }),
		d0L: T(120, 300, 'a day or two', 16, { tone: 'given' }),
		d0N: T(120, 362, 'plasma volume back', 15, { bold: false }),
		d1: circle(380, 330, 9, { tone: 'error', filled: true }),
		d1L: T(380, 300, 'weeks', 16, { tone: 'error' }),
		d1N: T(380, 362, 'red cells rebuilt', 15, { bold: false }),
		d2: circle(640, 330, 9, { tone: 'accent', filled: true }),
		d2L: T(640, 300, 'months', 16, { tone: 'accent' }),
		d2N: T(640, 362, 'iron stores refilled', 15, { bold: false }),
		gap: T(400, 410, 'India: at least 90 days (men), 120 days (women) between donations', 15, {
			tone: 'result'
		})
	};
}

function recap(): Entities {
	return {
		...bag(120, 120, true),
		rules: panel(
			250,
			60,
			520,
			[
				'350 or 450 mL: about 11–12 % of your blood',
				'split: red cells, plasma, platelets',
				'red cells: O suits any ABO group',
				'plasma: AB suits any ABO group',
				'red cells rebuilt in weeks, iron in months'
			],
			{ title: 'Rules', size: 16, lineH: 34 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'body',
	uses: ['blood-group-genetics', 'blood-in-detail'],
	lesson: {
		id: 'blood-donation',
		title: 'What happens to the blood you donate',
		summary:
			'One bag of donated blood can help three patients. Follow it through the centrifuge, the matching rules that flip for plasma, and the weeks your body takes to make it back.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'red', label: 'Red cells safe from' },
			{ key: 'plasma', label: 'Plasma safe from' },
			{ key: 'back', label: 'Made back in' }
		],
		steps: [
			{
				short: 'One bag',
				chapter: 'problem',
				title: 'Where does your donated blood go?',
				body: [
					'At a blood donation camp you give one bag of blood, 350 or 450 mL, in about ten minutes. Blood banks say a single donation can help up to three patients.',
					'<b>How can one bag help three people, who can safely receive it, and how long does your body take to make it back?</b>'
				],
				changes: ['+ a bag of donated blood', '+ three patients', '+ the question'],
				metrics: { red: '?', plasma: '?', back: '?' },
				scene: { entities: oneBag() }
			},
			{
				short: 'How much of you',
				chapter: 'derive',
				title: 'A bag is at most about an eighth of your blood',
				body: [
					'An adult has roughly 70 mL of blood per kg of body mass (a typical value). Indian rules allow 350 mL from donors of at least 45 kg, and 450 mL only above 55 kg.',
					'Work it out: $45 \\times 70 = 3150$ mL, and 350 mL is 11 % of it; $55 \\times 70 = 3850$ mL, and 450 mL is 12 %. The weight rule keeps every donation to <b>about an eighth or less</b> of the donor’s blood. Every bag is then tested for infections and grouped.'
				],
				changes: [
					'− the patients',
					'+ the working for the weight limit',
					'+ the other rules and tests'
				],
				metrics: { red: '?', plasma: '?', back: '?' },
				scene: { entities: share() }
			},
			{
				short: 'Spin and split',
				chapter: 'derive',
				title: 'One bag, three parts',
				body: [
					'Spun fast in a centrifuge, the blood separates as in any blood sample: <b>plasma</b> on top, a thin pale layer of white cells and <b>platelets</b>, and <b>red cells</b> at the bottom.',
					'Each part goes to a different patient and is stored its own way. Red cells keep in a fridge for 35–42 days, plasma frozen for up to a year, and platelets only about 5 days at room temperature.'
				],
				changes: ['~ the bag separates into layers', '+ a table: the three parts'],
				metrics: { red: '?', plasma: '?', back: '?' },
				scene: { entities: parts() }
			},
			{
				short: 'Who can receive',
				chapter: 'explore',
				title: 'Matching red cells and plasma',
				body: [
					'Choose the patient’s group. For <b>red cells</b>, what matters is the patient’s antibodies meeting the donor’s antigens: an antigen the patient’s plasma attacks makes the cells clump.',
					'For <b>plasma</b> it is the other way round: the donor’s antibodies meet the patient’s red cells. Watch how the safe groups flip between the two rows.'
				],
				changes: [
					'− the bag and table',
					'+ donor groups for red cells and for plasma',
					'+ switch: the patient’s group'
				],
				metrics: match('A').metrics,
				interact: {
					kind: 'toggle',
					key: 'p',
					label: 'Patient’s group',
					value: 'A',
					options: GROUPS.map((g) => ({ value: g, label: g }))
				},
				scene: match('A').scene,
				live: (v) => match(GROUPS.includes(String(v.p) as never) ? String(v.p) : 'A')
			},
			{
				short: 'O and AB',
				chapter: 'insight',
				title: 'Universal donor: it depends on the part',
				body: [
					'Group O red cells carry no A or B antigen, so they suit a patient of any ABO group. Group AB plasma holds neither anti-A nor anti-B, so it is the universal plasma.',
					'In an emergency with no time to test, doctors may give <b>O-negative</b> red cells. Rh negative is uncommon, roughly 1 person in 20 in India, so O-negative blood is often scarce and its donors are especially valuable.'
				],
				callout: {
					kind: 'warn',
					text: '“O is the universal donor” is true only for red cells. Group O plasma holds both anti-A and anti-B, so it can harm a patient of group A, B or AB.'
				},
				changes: ['− the grid', '+ a table: red cells against plasma'],
				metrics: { red: 'O suits any ABO group', plasma: 'AB suits any ABO group', back: '?' },
				scene: { entities: reversal() }
			},
			{
				short: 'Making it back',
				chapter: 'derive',
				title: 'How long to make it back?',
				body: [
					'Plasma is mostly water and is back within a day or two. Red cells are harder: a 450 mL bag holds about $2.25 \\times 10^{12}$ of them (at 5 million per mm³), about 11 days of the bone marrow’s ordinary output. The marrow speeds up, and they are rebuilt over <b>weeks</b>.',
					'The slowest part is <b>iron</b>: about 214 mg leaves with the haemoglobin, and refilling the stores can take months. That is why Indian rules ask for at least 90 days (men) or 120 days (women) between donations.'
				],
				callout: {
					kind: 'tip',
					text: 'Donors are checked for haemoglobin first. If you are turned away for low haemoglobin, it is worth asking a doctor why: anaemia has many causes.'
				},
				changes: ['− the table', '+ the working: red cells and iron', '+ a timeline of recovery'],
				metrics: {
					red: 'O suits any ABO group',
					plasma: 'AB suits any ABO group',
					back: 'plasma days, red cells weeks, iron months'
				},
				scene: { entities: refill() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A donation of 350 or 450 mL is at most about an eighth of the donor’s blood; the weight rule keeps it so.</li><li>A centrifuge splits it into <b>red cells</b> (35–42 days), <b>plasma</b> (frozen, up to a year) and <b>platelets</b> (about 5 days).</li><li>Red cells: the patient’s antibodies must not meet the donor’s antigens, so <b>O</b> suits any ABO group. Plasma is the reverse: <b>AB</b> suits any.</li><li>Plasma returns in days, red cells in weeks, iron in months.</li><li>Zoology used: blood group genetics; blood in detail.</li></ul>'
				],
				changes: ['− the timeline', '+ the bag and the rules'],
				metrics: {
					red: 'O suits any ABO group',
					plasma: 'AB suits any ABO group',
					back: 'weeks to months'
				},
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'A patient of group B needs plasma. Which donor plasma is safe?',
				choices: [
					{ text: 'Group O, because O is the universal donor' },
					{ text: 'Group A' },
					{ text: 'Group B or group AB', correct: true },
					{ text: 'Any group: plasma has no antibodies' }
				],
				explain:
					'Group B and AB plasma hold no anti-B, so they will not attack the patient’s B red cells; O and A plasma hold anti-B.'
			},
			{
				kind: 'number',
				question:
					'A donor weighs 50 kg and has about 70 mL of blood per kg. What percentage of their blood is a 350 mL donation? (Round to the nearest whole number.)',
				answer: 10,
				tolerance: 0.5,
				unit: '%',
				explain: '50 × 70 = 3,500 mL of blood, and 350 ÷ 3,500 = 0.10, so 10 %.'
			},
			{
				kind: 'choice',
				question:
					'Why must donated platelets be used within about five days, unlike frozen plasma?',
				choices: [
					{
						text: 'They are kept at room temperature, where they stay working only a few days',
						correct: true
					},
					{ text: 'They turn into red cells after five days' },
					{ text: 'They contain the donor’s DNA, which breaks down' }
				],
				explain:
					'Platelets are stored at 20–24 °C to keep them working, so they can be kept only about 5 days.'
			}
		]
	}
};

export default study;
