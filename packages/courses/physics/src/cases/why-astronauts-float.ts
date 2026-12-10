import type { Entity } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/why-astronauts-float.md
 * No physics kit yet: the Earth is a filled circle drawn to scale (radius
 * 6371 km = 150 units), the space station is a small rect with two solar-panel
 * segments 408 km up (159.6 units from the centre), and the inside of the
 * station is a large rect on the right with a `person` counter, a pen segment
 * and a scale rect. Forces and accelerations are arrowed segments, paths are
 * open polygons. Persistent ids: earth, iss, issP1, issP2, cabin, astro, pen,
 * path, land, calc/rules panels.
 *
 * Numbers (checked with python3): g at 408 km = 9.8 × (6371 ÷ 6779)² =
 * 8.66 m/s² (88% of 9.8). Orbit speed v = √(g r) = √(8.66 × 6 779 000) =
 * 7660 m/s (27 600 km/h); lap 2πr ÷ v = 5560 s ≈ 93 min, 15.5 laps a day.
 * Sideways launch from 6779 km (ignoring air): with k = v²/vc² the path is
 * r(φ) = r0 k ÷ (1 + (k − 1) cos φ). Lands after 0 / 620 / 1400 / 2900 /
 * 5280 / 13 220 km at 0 / 2 / 4 / 6 / 7 / 7.5 km/s; at 7.9 km/s it swings out
 * to 1329 km up on the far side. 60 kg weighs 588 N on the ground, 520 N there.
 */

type Entities = Record<string, Entity>;

const R_KM = 6371;
const H_KM = 408;
const R0_KM = R_KM + H_KM; // 6779 km
const G0 = 9.8;
const G_ISS = G0 * (R_KM / R0_KM) ** 2; // 8.66 m/s²
const VC = Math.sqrt(G_ISS * R0_KM * 1000) / 1000; // 7.66 km/s

// ── The Earth and the station, to scale ─────────────────────────────────────
const CX = 230;
const CY = 235;
const SCALE = 150 / R_KM; // units per km
const ISS_Y = CY - R0_KM * SCALE; // 75.4

function earth(): Entities {
	return {
		earth: circle(CX, CY, R_KM * SCALE, { tone: 'blue', filled: true }),
		earthL: text(CX, CY, 'Earth', { size: 18, tone: 'muted' }),
		scaleL: text(40, 420, 'drawn to scale', { size: 15, anchor: 'start', tone: 'muted' })
	};
}

function iss(): Entities {
	return {
		iss: rect(CX - 8, ISS_Y - 4, 16, 8, { tone: 'ink', fill: 0.7, width: 1.5 }),
		issP1: segment(CX - 22, ISS_Y, CX - 10, ISS_Y, { width: 4, tone: 'teal' }),
		issP2: segment(CX + 10, ISS_Y, CX + 22, ISS_Y, { width: 4, tone: 'teal' }),
		issL: text(CX + 30, ISS_Y - 18, 'space station, 408 km up', {
			size: 16,
			anchor: 'start',
			tone: 'muted'
		})
	};
}

/** Pull on the station, drawn down from it (6 units per m/s²). */
const pull = (label: string): Entities => ({
	pullA: segment(CX, ISS_Y + 6, CX, ISS_Y + 6 + G_ISS * 6, {
		width: 3,
		arrow: 'end',
		tone: 'error'
	}),
	pullL: text(CX + 10, ISS_Y + 36, label, { size: 16, anchor: 'start', tone: 'error' })
});

// ── Inside the station ──────────────────────────────────────────────────────
function cabin(arrows = false): Entities {
	const e: Entities = {
		cabin: rect(480, 90, 290, 230, { tone: 'muted', fill: 0.08, width: 2.5 }),
		cabinL: text(625, 70, 'inside the station', { size: 16, tone: 'muted' }),
		astro: counter(600, 180, {
			style: 'person',
			r: 34,
			tone: 'teal',
			turn: 25,
			origin: [600, 180]
		}),
		pen: segment(700, 140, 730, 122, { width: 4, tone: 'accent' }),
		scales: rect(570, 300, 60, 14, { tone: 'ink', fill: 0.3, width: 1.5 })
	};
	if (arrows) {
		e.astroA = segment(560, 196, 560, 248, { width: 3, arrow: 'end', tone: 'error' });
		e.penA = segment(715, 150, 715, 202, { width: 3, arrow: 'end', tone: 'error' });
		e.cabinA = segment(745, 240, 745, 292, { width: 3, arrow: 'end', tone: 'error' });
		e.accL = text(625, 350, 'all fall at 8.7 m/s²', { size: 17, tone: 'error' });
		e.scalesL = text(600, 390, 'scales: 0 N', { size: 17 });
	}
	return e;
}

// ── Steps 1–2 ───────────────────────────────────────────────────────────────
function question(revealed: boolean): Entities {
	return {
		...earth(),
		...iss(),
		...cabin(),
		...(revealed
			? pull('falling')
			: {
					pullL: text(CX + 10, ISS_Y + 36, 'g = ?', { size: 16, anchor: 'start', tone: 'unknown' })
				})
	};
}

const M0 = { g: '?', v: '?', T: '?' };
const M_G = { ...M0, g: '8.7 m/s²' };
const M_ALL = { g: '8.7 m/s²', v: '7.66 km/s', T: '93 min' };

// ── Step 5: Newton's cannon ─────────────────────────────────────────────────
const SNAPS = [0, 2, 4, 6, 7, 7.5, 7.66, 7.9];

/** "620 km", "13 220 km" (rounded to 10 km; a space from five digits on). */
function km(n: number): string {
	const v = Math.round(n / 10) * 10;
	return v >= 10000 ? `${Math.floor(v / 1000)} ${String(v % 1000).padStart(3, '0')} km` : `${v} km`;
}

function cannon(v: number) {
	const k = (v / VC) ** 2;
	const circular = Math.abs(k - 1) < 0.003;
	const near = (R0_KM * k) / (2 - k); // distance from the centre half a lap on
	let phiEnd = 2 * Math.PI;
	if (!circular && k < 1 && near < R_KM)
		phiEnd = Math.acos(Math.min(1, Math.max(-1, ((R0_KM * k) / R_KM - 1) / (k - 1))));
	// Dropped from rest it falls straight down.
	const pts: number[] = k === 0 ? [CX, ISS_Y, CX, CY - R_KM * SCALE] : [];
	const n = k === 0 ? -1 : Math.max(2, Math.ceil((phiEnd / (2 * Math.PI)) * 120));
	for (let i = 0; i <= n; i++) {
		const phi = (phiEnd * i) / n;
		const r = circular ? R0_KM : (R0_KM * k) / (1 + (k - 1) * Math.cos(phi));
		pts.push(
			Math.round((CX + r * SCALE * Math.sin(phi)) * 10) / 10,
			Math.round((CY - r * SCALE * Math.cos(phi)) * 10) / 10
		);
	}
	const lands = phiEnd < 2 * Math.PI;
	let line = 'falls all the way round';
	let end = 'it is in orbit, 408 km up';
	if (lands) {
		line = v === 0 ? 'falls straight down' : `lands ${km(R_KM * phiEnd)} away`;
		end = 'it hits the ground';
	} else if (!circular) end = `${k < 1 ? 'dips' : 'swings out'} to ${km(near - R_KM)} up`;
	const e: Entities = {
		...earth(),
		...iss(),
		path: polygon(pts, { tone: 'accent', open: true, width: 3, dashed: true })
	};
	if (lands) e.land = counter(pts[pts.length - 2]!, pts[pts.length - 1]!, { r: 7, tone: 'error' });
	e.calc = panel(470, 120, 300, [`sideways speed: ${v} km/s`, line, end], {
		title: 'Fire it sideways',
		size: 17,
		highlight: 1
	});
	return { scene: { entities: e }, metrics: { ...M_G, v: `${v} km/s` } };
}

/** The nearest allowed speed to a slider value. */
const snap = (x: number) =>
	SNAPS.reduce((best, s) => (Math.abs(s - x) < Math.abs(best - x) ? s : best), SNAPS[0]!);

const study: CaseStudyInput = {
	category: 'space',
	uses: ['universal-gravitation', 'centripetal-force', 'free-fall'],
	lesson: {
		id: 'why-astronauts-float',
		title: 'Gravity on the space station',
		summary:
			'Astronauts float in the space station, yet Earth’s gravity up there is almost as strong as on the ground. They float because they are falling, all the time, and missing.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'g', label: 'Gravity there' },
			{ key: 'v', label: 'Speed' },
			{ key: 'T', label: 'One lap' }
		],
		steps: [
			{
				short: 'Floating',
				chapter: 'problem',
				title: 'Is there no gravity up there?',
				body: [
					'The International Space Station circles the Earth about <b>408 km</b> up. Inside it, astronauts float, and a pen they let go of hangs in the air.',
					'Is there no gravity up there? How strong is the Earth’s pull at 408 km, and why do they float?'
				],
				callout: {
					kind: 'concept',
					text: 'Drawn to scale, 408 km is a thin sliver above the Earth: the Earth’s radius is 6371 km.'
				},
				changes: ['+ the Earth and the station, to scale', '+ inside the station', '+ g = ?'],
				metrics: M0,
				scene: { entities: question(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Why do astronauts float?',
				body: ['The station is 408 km up and moving fast. The astronauts float inside it.'],
				revealBody: [
					'<b>They are falling</b>, all the time, and so is the station around them. Nothing pushes them against the floor, so they float. The next steps show how strong the pull is, and why they never land.'
				],
				changes: ['~ (after you answer) + the pull on the station'],
				metrics: M0,
				predict: {
					question: 'Why do the astronauts float?',
					choices: [
						{
							text: 'There is no gravity in space',
							hint: 'Gravity reaches far into space: it holds the Moon in its orbit, 384 000 km away. The station is only 408 km up.'
						},
						{
							text: 'They are too far away for Earth’s pull to matter',
							hint: '408 km is small next to the Earth’s 6371 km radius. The next step works out how strong the pull is.'
						},
						{
							text: 'There is no air up there to push them down',
							hint: 'Air doesn’t hold you on the ground; gravity does. In a room with the air pumped out, you would still fall.'
						},
						{ text: 'They and the station are falling together', correct: true }
					]
				},
				scene: { entities: question(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: question(true) } } : {})
			},
			{
				short: 'Gravity at 408 km',
				chapter: 'derive',
				title: 'How strong is gravity up there?',
				body: [
					'Newton’s law of gravitation: the pull falls with the square of the distance from the Earth’s centre. On the ground you are 6371 km from the centre. In the station you are 6371 + 408 = 6779 km away.',
					'$g = 9.8 \\times (6371 \\div 6779)^2 = 9.8 \\times 0.883 \\approx$ <b>8.7 m/s²</b>. The pull is still 88% as strong as on the ground.'
				],
				callout: {
					kind: 'warn',
					text: 'Astronauts don’t float because there is no gravity. A 60 kg astronaut is pulled down with about $60 \\times 8.66 \\approx 520$ N up there, against 588 N on the ground.'
				},
				changes: ['− inside the station', '+ the pull on the station', '+ $g$ worked out'],
				metrics: M_G,
				scene: {
					entities: {
						...earth(),
						...iss(),
						...pull('8.7 m/s²'),
						calc: panel(
							470,
							90,
							300,
							[
								'ground: 6371 km, 9.8 m/s²',
								'station: $6371 + 408 = 6779$ km',
								'$g = 9.8 \\times (6371 \\div 6779)^2$',
								'$= 9.8 \\times 0.883 \\approx 8.7$ m/s²',
								'88% of the pull on the ground'
							],
							{ title: 'Inverse square', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Falling together',
				chapter: 'insight',
				title: 'Everything inside falls together',
				body: [
					'In free fall everything speeds up downwards at the same rate, whatever its mass. The station, the astronaut and the pen all fall at 8.7 m/s².',
					'They keep pace with each other, so the floor never pushes up on the astronaut. With no push from a floor or a seat, she feels <b>weightless</b>, though the Earth still pulls her.'
				],
				callout: {
					kind: 'concept',
					text: 'Bathroom scales measure the push between you and the floor. In a lift whose cable has snapped, or in the station, that push is zero, so the scales read 0 N.'
				},
				changes: ['− panel', '+ inside the station', '+ equal falling arrows'],
				metrics: M_G,
				scene: {
					entities: {
						...earth(),
						...iss(),
						...pull('8.7 m/s²'),
						...cabin(true)
					}
				}
			},
			{
				short: 'Fall, but miss',
				chapter: 'explore',
				title: 'Newton’s cannon: fall, but miss',
				body: [
					'So why doesn’t the station hit the ground? It also moves sideways, very fast. Fire something sideways from 408 km up and drag its speed (ignore the thin air up there).',
					'Slow, it soon lands. Faster, it lands further away, because the Earth curves away beneath it. At about 7.66 km/s the ground curves away as fast as it falls: it <b>falls all the way round</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Isaac Newton drew this picture over 300 years ago, with a cannon on a very tall mountain.'
				},
				changes: ['− inside the station', '+ a path fired sideways', '+ speed slider'],
				metrics: cannon(4).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'v',
							label: 'Sideways speed (km/s)',
							min: 0,
							max: 7.9,
							step: 0.01,
							value: 4,
							snaps: SNAPS
						}
					]
				},
				scene: cannon(4).scene,
				live: (vars) => cannon(snap(Number(vars.v)))
			},
			{
				short: 'How fast?',
				chapter: 'derive',
				title: 'How fast must the station go?',
				body: [
					'To go round a circle of radius $r$ at speed $v$, something must pull inwards: the centripetal acceleration is $v^2/r$. For the station, gravity does that job, so $v^2/r = g$.',
					'$v = \\sqrt{g r} = \\sqrt{8.66 \\times 6\\,779\\,000} \\approx$ <b>7660 m/s</b>, about 27 600 km/h. One lap, $2\\pi r$, takes $2\\pi \\times 6\\,779\\,000 \\div 7660 \\approx 5560$ s: about 93 minutes.'
				],
				callout: {
					kind: 'insight',
					text: 'That is about 15.5 laps a day, so astronauts see about 16 sunrises every 24 hours.'
				},
				changes: ['− slider and path', '+ the orbit, speed and pull', '+ $v$ worked out'],
				metrics: M_ALL,
				scene: {
					entities: {
						...earth(),
						orbit: circle(CX, CY, R0_KM * SCALE, { tone: 'accent', dashed: true }),
						...iss(),
						...pull('8.7 m/s²'),
						vA: segment(CX + 24, ISS_Y, CX + 94, ISS_Y, { width: 3, arrow: 'end', tone: 'blue' }),
						calc: panel(
							470,
							90,
							300,
							[
								'gravity does the centripetal job',
								'$v^2 / r = g$',
								'$v = \\sqrt{8.66 \\times 6.779 \\times 10^6}$',
								'$v \\approx 7660$ m/s',
								'lap: $2\\pi r \\div v \\approx 5560$ s',
								'about 93 minutes'
							],
							{ title: 'Centripetal force', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>At 408 km, gravity is still 8.7 m/s²: 88% of its pull on the ground.</li><li>Astronauts float because they and the station fall together, so nothing presses them on the floor.</li><li>Moving sideways at about 7.66 km/s, the station falls all the way round: it is in orbit.</li><li>Gravity supplies the centripetal force: $v = \\sqrt{gr}$, one lap about every 93 minutes.</li><li>Physics used: universal gravitation; centripetal force; free fall.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The Moon does the same, more slowly: it has been falling round the Earth for billions of years.'
				},
				changes: ['− arrows and panel', '+ the orbit', '+ rules'],
				metrics: M_ALL,
				scene: {
					entities: {
						...earth(),
						orbit: circle(CX, CY, R0_KM * SCALE, { tone: 'accent', dashed: true }),
						...iss(),
						rules: panel(
							470,
							100,
							300,
							[
								'$g = 9.8 \\times (R \\div r)^2$',
								'free fall: everything falls together',
								'orbit: $v^2 / r = g$',
								'ISS: 7.66 km/s, about 93 min'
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
