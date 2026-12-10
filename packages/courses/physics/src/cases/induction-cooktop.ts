import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/induction-cooktop.md
 * No physics kit yet: the cooktop is seen side-on. The glass top is a rect,
 * the flat coil under it is a row of wire cross-sections (counters marked ×
 * for current into the screen and • for out of it), the field is two dashed
 * polygon loops round the two halves of the coil, and the pan is a base rect,
 * two wall segments, a handle and a blue water rect. Eddy currents in the base
 * are small counters marked the opposite way to the coil (Lenz), heat is short
 * arrows rising into the water. Persistent ids: glass, w0–w7 (coil), fl0–fl1
 * (field), base, wallL, wallR, handle, water, e0–e5 (eddy currents), h0–h2
 * (heat), calc/rules panels.
 *
 * Numbers (checked with python3): coil current alternates about 20 000–
 * 100 000 times a second (typical); take 25 kHz. The field flips direction
 * twice a cycle: every 1 ÷ 50 000 s = 20 μs, against 10 ms for 50 Hz mains:
 * 500 times faster, so 500 times the EMF for the same field.
 */

type Entities = Record<string, Entity>;

/** Ellipse as a closed polygon. */
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (2 * Math.PI * i) / n;
		pts.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return pts;
}

// ── The cooktop and its coil ────────────────────────────────────────────────
const COIL_Y = 336;

function cooktop(field = true): Entities {
	const e: Entities = {
		glass: rect(30, 300, 440, 16, { tone: 'muted', fill: 0.2, width: 2 }),
		glassL: text(432, 288, 'glass', { size: 15, tone: 'muted' }),
		coilL: text(230, 418, 'coil, under the glass', { size: 16, tone: 'muted' })
	};
	for (let i = 0; i < 8; i++)
		e[`w${i}`] = counter(90 + 40 * i, COIL_Y, {
			r: 14,
			tone: 'accent',
			text: i < 4 ? '×' : '•'
		});
	if (field) {
		e.fl0 = polygon(ellipse(150, COIL_Y, 66, 64), {
			tone: 'blue',
			dashed: true,
			width: 2,
			fill: 0
		});
		e.fl1 = polygon(ellipse(310, COIL_Y, 66, 64), {
			tone: 'blue',
			dashed: true,
			width: 2,
			fill: 0
		});
	}
	return e;
}

// ── The pan ─────────────────────────────────────────────────────────────────
type Pan = 'iron' | 'aluminium' | 'glass';
const PAN_TONE: Record<Pan, { tone: Tone; fill: number }> = {
	iron: { tone: 'ink', fill: 0.6 },
	aluminium: { tone: 'muted', fill: 0.3 },
	glass: { tone: 'teal', fill: 0.15 }
};

/** The pan sitting on the glass, or lifted `dy` units above it. */
function pan(kind: Pan = 'iron', dy = 0): Entities {
	const b = PAN_TONE[kind];
	return {
		base: rect(80, 272 - dy, 300, 26, { tone: b.tone, fill: b.fill, width: 2 }),
		wallL: segment(84, 272 - dy, 84, 170 - dy, { width: 5, tone: b.tone }),
		wallR: segment(376, 272 - dy, 376, 170 - dy, { width: 5, tone: b.tone }),
		handle: segment(379, 190 - dy, 450, 190 - dy, { width: 8, tone: 'ink' }),
		water: rect(88, 200 - dy, 284, 70, { tone: 'blue', fill: 0.3, width: 0 })
	};
}

/** Eddy currents in the base: the opposite way round to the coil. */
function eddies(opacity = 1): Entities {
	const e: Entities = {};
	[120, 160, 200, 260, 300, 340].forEach((x, i) => {
		e[`e${i}`] = counter(x, 285, { r: 12, tone: 'error', text: i < 3 ? '•' : '×', opacity });
	});
	return e;
}

function heat(n = 3): Entities {
	const e: Entities = {};
	[150, 230, 310].slice(0, n).forEach((x, i) => {
		e[`h${i}`] = segment(x, 262, x, 218, { width: 3, arrow: 'end', tone: 'error' });
	});
	return e;
}

const steam = (): Entities => ({
	st0: segment(160, 164, 150, 124, { width: 2.5, dashed: true, tone: 'muted' }),
	st1: segment(230, 164, 220, 124, { width: 2.5, dashed: true, tone: 'muted' }),
	st2: segment(300, 164, 290, 124, { width: 2.5, dashed: true, tone: 'muted' })
});

// ── Steps 1–2: the question ─────────────────────────────────────────────────
function question(revealed: boolean): Entities {
	return {
		...cooktop(false),
		...pan(),
		...steam(),
		boilL: text(230, 96, 'water boiling', { size: 17 }),
		...(revealed
			? { ...eddies(), eddyL: text(230, 240, 'currents in the base', { size: 17, tone: 'error' }) }
			: { q: text(230, 240, 'heat from where? ?', { size: 20, tone: 'unknown' }) })
	};
}

// ── Step 5: three pans ──────────────────────────────────────────────────────
const PANS: Record<Pan, { name: string; heat: string; lines: string[] }> = {
	iron: {
		name: 'iron or steel',
		heat: 'fast',
		lines: ['conducts: yes', 'magnetic: yes', 'big currents, lots of heat', 'heats fast']
	},
	aluminium: {
		name: 'aluminium',
		heat: 'barely',
		lines: ['conducts: yes, very well', 'magnetic: no', 'currents, but little heat', 'barely warms']
	},
	glass: {
		name: 'glass',
		heat: 'none',
		lines: ['conducts: no', 'magnetic: no', 'no currents at all', 'stays cold']
	}
};

function pans(kind: Pan) {
	const p = PANS[kind];
	return {
		scene: {
			entities: {
				...cooktop(),
				...pan(kind),
				...(kind === 'iron' ? { ...eddies(), ...heat() } : {}),
				...(kind === 'aluminium' ? eddies(0.45) : {}),
				panL: text(230, 120, `${p.name} pan`, { size: 18 }),
				calc: panel(475, 100, 300, p.lines, { title: p.name, size: 17, highlight: 3 })
			}
		},
		metrics: { f: '25 kHz', pan: p.name, heat: p.heat }
	};
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['faradays-law', 'lenzs-law'],
	lesson: {
		id: 'induction-cooktop',
		title: 'A stove that heats the pan, not itself',
		summary:
			'An induction cooktop boils water with no flame and no glowing ring. A changing magnetic field makes currents flow inside the pan’s base, and the pan heats itself.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'f', label: 'Coil current' },
			{ key: 'pan', label: 'Pan' },
			{ key: 'heat', label: 'Pan heats' }
		],
		steps: [
			{
				short: 'No flame',
				chapter: 'problem',
				title: 'Where does the heat come from?',
				body: [
					'An induction cooktop boils a pan of water in a few minutes. There is no flame and nothing glows red. Under the flat glass top there is only a <b>coil of copper wire</b>.',
					'Set a glass bowl of water on it instead and nothing happens. So how does the heat get into a steel pan?'
				],
				callout: {
					kind: 'concept',
					text: 'The marks on the coil show which way its current flows: × into the screen, • out of it. Here the coil is switched off.'
				},
				changes: ['+ cooktop and coil', '+ steel pan of boiling water', '+ the question'],
				metrics: { f: '?', pan: 'steel', heat: '?' },
				scene: { entities: question(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Hot coil, or hot pan?',
				body: [
					'The coil carries a current that keeps changing direction, so it makes a magnetic field that keeps changing too.'
				],
				revealBody: [
					'<b>Currents flow inside the pan’s base</b>, and they heat it. The coil itself barely warms. The next two steps show what pushes the currents round, and why they heat the metal.'
				],
				changes: ['~ (after you answer) + currents in the pan’s base'],
				metrics: { f: '?', pan: 'steel', heat: '?' },
				predict: {
					question: 'Where is the heat made?',
					choices: [
						{
							text: 'In the coil: it glows hot, like a heater',
							hint: 'Then a glass bowl would heat too, and the glass top would be hottest of all. Neither happens.'
						},
						{
							text: 'In the magnetic field itself, which is hot',
							hint: 'A magnetic field has no temperature. A fridge magnet’s field doesn’t warm the fridge.'
						},
						{ text: 'In the pan’s base, by currents flowing inside it', correct: true },
						{
							text: 'In the water, by microwaves, like a microwave oven',
							hint: 'Then the glass bowl of water would heat, as it does in a microwave oven. It doesn’t.'
						}
					]
				},
				scene: { entities: question(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: question(true) },
								metrics: { f: '?', pan: 'steel', heat: 'yes' }
							}
						: {}
			},
			{
				short: 'A changing field',
				chapter: 'derive',
				title: 'Faraday: a changing field pushes currents',
				body: [
					'The coil’s current swings back and forth between about 20 000 and 100 000 times a second, depending on the model. Take <b>25 000 times a second</b> (25 kHz). Its field, through the pan’s base, flips with it.',
					'Faraday’s law: a changing flux makes an EMF, $\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$. The metal base is like loop inside loop of wire, so currents swirl round in it: <b>eddy currents</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Why so fast? The faster the flux changes, the bigger the EMF. And above about 20 000 Hz people can’t hear the coil hum.'
				},
				changes: ['− steam', '+ the coil’s changing field', '+ the EMF worked out'],
				metrics: { f: '25 kHz', pan: 'steel', heat: 'yes' },
				scene: {
					entities: {
						...cooktop(),
						...pan(),
						...eddies(),
						calc: panel(
							475,
							80,
							300,
							[
								'$\\varepsilon = N\\,\\Delta\\Phi / \\Delta t$',
								'50 Hz: a flip every 10 ms',
								'25 kHz: a flip every 20 μs',
								'500 times faster',
								'500 times the EMF'
							],
							{ title: 'Same field, faster', size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Currents fight back',
				chapter: 'insight',
				title: 'Lenz: the currents oppose the change, and heat the pan',
				body: [
					'By Lenz’s law, the eddy currents flow so as to oppose the change that makes them. Look at the marks: under each half of the coil, the base’s current flows the <b>opposite way</b>.',
					'The currents flow through the metal, and metal has resistance. A current through a resistance heats it, as in a kettle’s element. So the heat is made in the pan itself, right where the food is.'
				],
				callout: {
					kind: 'concept',
					text: 'Fighting the change takes energy. The coil keeps supplying it, and it ends up as heat in the pan’s base: energy is conserved.'
				},
				changes: ['− panel', '+ heat rising into the water', '+ panel: the opposite currents'],
				metrics: { f: '25 kHz', pan: 'steel', heat: 'yes' },
				scene: {
					entities: {
						...cooktop(),
						...pan(),
						...eddies(),
						...heat(),
						calc: panel(
							475,
							100,
							300,
							[
								'coil: × left, • right',
								'base: • left, × right',
								'opposite: Lenz’s law',
								'current + resistance: heat'
							],
							{ title: 'In the base', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Which pans work',
				chapter: 'explore',
				title: 'Iron, aluminium or glass?',
				body: [
					'Switch the pan. Glass doesn’t conduct, so no current can flow: nothing heats. Aluminium conducts so well that the currents meet very little resistance and make little heat.',
					'Iron is magnetic: it gathers the coil’s field into the base, so far more flux flips through it. Its currents also crowd into a thin layer at the bottom, where they meet more resistance. <b>Iron heats fast.</b>'
				],
				callout: {
					kind: 'tip',
					text: 'The shop test: if a fridge magnet sticks firmly to the bottom of a pan, it will work on an induction cooktop. Most cooktops won’t even switch on under an aluminium or glass pan.'
				},
				changes: ['− heat panel', '+ pan switch', '+ what each pan does'],
				metrics: pans('iron').metrics,
				interact: {
					kind: 'toggle',
					key: 'pan',
					label: 'Pan',
					value: 'iron',
					options: [
						{ value: 'iron', label: 'Iron or steel' },
						{ value: 'aluminium', label: 'Aluminium' },
						{ value: 'glass', label: 'Glass' }
					]
				},
				scene: pans('iron').scene,
				live: (vars) => {
					const k = String(vars.pan);
					return pans(k === 'aluminium' || k === 'glass' ? k : 'iron');
				}
			},
			{
				short: 'Lift the pan',
				chapter: 'insight',
				title: 'Lift the pan and the heating stops',
				body: [
					'Lift the pan off and its base leaves the field. No base, no eddy currents, no heat: the heating stops at once, which is why induction is so easy to control.',
					'The cooktop heats the pan, not itself. Most of the energy goes into the pan: about 85% for induction, against about 40% for a gas flame (typical measured figures).'
				],
				callout: {
					kind: 'warn',
					text: '“Induction” doesn’t mean the glass can’t burn you. The hot pan heats the glass under it, so that patch stays hot for a while after you lift the pan off.'
				},
				changes: ['~ the pan lifted off', '− eddy currents and heat', '+ hot patch on the glass'],
				metrics: { f: '25 kHz', pan: 'lifted off', heat: 'none' },
				scene: {
					entities: {
						...cooktop(),
						...pan('iron', 80),
						hotL: text(230, 262, 'glass: hot from the pan', { size: 17, tone: 'error' }),
						calc: panel(475, 100, 300, ['no base in the field', 'no eddy currents', 'no heat'], {
							title: 'Pan lifted',
							size: 17,
							highlight: 2
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>The coil’s current alternates about 20 000–100 000 times a second, so its field keeps changing.</li><li>Faraday’s law: the changing flux makes an EMF in the pan’s base, which drives eddy currents.</li><li>Lenz’s law: the currents oppose the change; the energy ends up as heat in the base.</li><li>Only pans with iron in them heat well: a magnet sticks to them.</li><li>Physics used: Faraday’s law; Lenz’s law.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same eddy currents brake some trains and roller coasters smoothly, with nothing rubbing. There the energy of motion becomes heat instead.'
				},
				changes: ['− lifted pan', '+ pan heating on the coil', '+ rules'],
				metrics: { f: '25 kHz', pan: 'iron or steel', heat: 'fast' },
				scene: {
					entities: {
						...cooktop(),
						...pan(),
						...eddies(),
						...heat(),
						rules: panel(
							475,
							100,
							300,
							[
								'changing field → EMF (Faraday)',
								'EMF → eddy currents',
								'currents oppose (Lenz)',
								'currents in metal → heat',
								'iron pans work best'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
