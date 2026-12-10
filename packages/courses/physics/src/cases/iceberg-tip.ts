import type { Entity } from '@dfs/engine';
import { panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/iceberg-tip.md
 * No physics kit yet: water is a rect, icebergs are two polygons each (tip
 * above the waterline, the rest below) whose areas are in the real ratio:
 * the rounded berg has 11.0% of its area above, the spire berg 11.2%
 * (shoelace formula, python3). Steps 3–4 float a 1 m³ cube (200 scene units
 * a side) in water; the same ids move it as the water changes.
 *
 * Numbers (checked with python3): ice 917 kg/m³. Sea water 1030 kg/m³:
 * 917 ÷ 1030 = 0.890 under (89.0%), 0.110 above. Fresh water 1000 kg/m³:
 * 91.7% under. Dead Sea about 1240 kg/m³ (a typical figure): 74.0% under.
 * 1000 m³ seen above the sea: whole berg 1000 ÷ 0.110 ≈ 9100 m³ (9115 unrounded),
 * 8115 ≈ 8100 m³ hidden, mass 9115 × 917 ≈ 8.36 million kg ≈ 8400 tonnes.
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const ICE = 917;
const WATERS = {
	fresh: { name: 'fresh water', rho: 1000 },
	sea: { name: 'sea water', rho: 1030 },
	dead: { name: 'Dead Sea', rho: 1240 }
} as const;
type WaterKey = keyof typeof WATERS;

const pct = (v: number) => `${(Math.round(v * 1000) / 10).toFixed(1)}%`;
const flat = (p: Pt[]) => p.flat();

// ── Steps 1, 2 and 7: a rounded iceberg ─────────────────────────────────────
const WL = 190;
const TIP: Pt[] = [
	[300, 190],
	[335, 141],
	[375, 110],
	[415, 123],
	[455, 156],
	[490, 190]
];
const BODY: Pt[] = [
	[250, 190],
	[560, 190],
	[615, 250],
	[595, 330],
	[500, 400],
	[360, 412],
	[240, 352],
	[205, 262]
];

const sea = (top = WL): Entities => ({
	sea: rect(20, top, 760, 430 - top, { tone: 'blue', fill: 0.25, width: 1.5 })
});

function berg(revealed: boolean): Entities {
	return {
		...sea(),
		body: polygon(flat(BODY), {
			tone: revealed ? 'ink' : 'muted',
			fill: revealed ? 0.12 : 0,
			dashed: !revealed,
			width: 2
		}),
		tip: polygon(flat(TIP), { tone: 'ink', fill: 0.12, width: 2 }),
		tipL: text(505, 140, revealed ? 'above: 11.0%' : 'what you see', {
			size: 17,
			anchor: 'start'
		}),
		bodyL: text(410, 300, revealed ? 'under water: 89.0%' : 'hidden: ?', {
			size: 19,
			tone: revealed ? 'result' : 'unknown'
		}),
		wlL: text(640, 176, 'sea level', { size: 15, tone: 'blue', anchor: 'start' })
	};
}

// ── Steps 3 and 4: a 1 m³ cube ──────────────────────────────────────────────
const SIDE = 200;
const CW = 210; // waterline for the cube
function cube(key: WaterKey) {
	const w = WATERS[key];
	const f = ICE / w.rho;
	const top = CW - (1 - f) * SIDE;
	const bottom = CW + f * SIDE;
	const above = (1 - f).toFixed(3);
	return {
		water: rect(20, CW, 430, 220, { tone: 'blue', fill: 0.25, width: 1.5 }),
		waterL: text(235, 412, `${w.name}: ${w.rho} kg/m³`, { size: 16, tone: 'blue' }),
		cube: rect(110, top, SIDE, SIDE, { tone: 'ink', fill: 0.12, width: 2 }),
		cubeL: text(210, top - 22, '1 m³ of ice: 917 kg', { size: 17 }),
		upS: segment(330, top, 330, CW, { width: 2, arrow: 'both', tone: 'given' }),
		upL: text(342, top + (CW - top) / 2, `${above} m³`, {
			size: 16,
			tone: 'given',
			anchor: 'start'
		}),
		downS: segment(330, CW, 330, bottom, { width: 2, arrow: 'both', tone: 'result' }),
		downL: text(342, CW + (bottom - CW) / 2, `${f.toFixed(3)} m³`, {
			size: 16,
			tone: 'result',
			anchor: 'start'
		})
	};
}

function floatIn(key: WaterKey) {
	const w = WATERS[key];
	const f = ICE / w.rho;
	return {
		scene: {
			entities: {
				...cube(key),
				calc: panel(
					480,
					90,
					290,
					[`$917 \\div ${w.rho} = ${f.toFixed(3)}$`, `under: ${pct(f)}`, `above: ${pct(1 - f)}`],
					{ title: 'Fraction under water', size: 17, highlight: 1 }
				)
			}
		},
		metrics: {
			rhoI: '917 kg/m³',
			rhoW: `${w.rho} kg/m³`,
			under: pct(f),
			above: pct(1 - f)
		}
	};
}

// ── Step 6: a tall spire ────────────────────────────────────────────────────
const SPIRE: Pt[] = [
	[345, 190],
	[372, 120],
	[400, 50],
	[428, 120],
	[455, 190]
];
const WIDE: Pt[] = [
	[150, 190],
	[650, 190],
	[695, 238],
	[640, 292],
	[420, 316],
	[165, 300],
	[105, 242]
];
function spire(): Entities {
	return {
		...sea(),
		body: polygon(flat(WIDE), { tone: 'ink', fill: 0.12, width: 2 }),
		tip: polygon(flat(SPIRE), { tone: 'ink', fill: 0.12, width: 2 }),
		upS: segment(490, 50, 490, 190, { width: 2, arrow: 'both', tone: 'given' }),
		upL: text(502, 100, 'over half the height,', { size: 16, tone: 'given', anchor: 'start' }),
		upL2: text(502, 124, 'but only 11% of the ice', { size: 16, tone: 'given', anchor: 'start' }),
		downS: segment(730, 190, 730, 316, { width: 2, arrow: 'both', tone: 'result' }),
		bodyL: text(400, 250, '89% of the ice, spread out sideways', { size: 17, tone: 'result' }),
		wlL: text(40, 176, 'sea level', { size: 15, tone: 'blue', anchor: 'start' }),
		shipL: text(400, 380, 'ships keep well clear', { size: 16, tone: 'error' })
	};
}

const seaMetrics = { rhoI: '917 kg/m³', rhoW: '1030 kg/m³', under: '89.0%', above: '11.0%' };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['buoyancy', 'mass-volume-density'],
	lesson: {
		id: 'iceberg-tip',
		title: 'How much of an iceberg is hidden?',
		summary:
			'“Only the tip of the iceberg” is real physics. Use density and Archimedes’ principle to find exactly how much ice hides under the sea.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'rhoI', label: 'Ice density' },
			{ key: 'rhoW', label: 'Water density' },
			{ key: 'under', label: 'Under water' },
			{ key: 'above', label: 'Above water' }
		],
		steps: [
			{
				short: 'The tip',
				chapter: 'problem',
				title: 'How much of an iceberg is hidden?',
				body: [
					'An iceberg is a huge piece of frozen fresh water that has broken off a glacier and floats in the sea. From a ship you see a white hill of ice above the waves.',
					'People say “that’s only the tip of the iceberg”. <b>How much of the ice is really under the water?</b>'
				],
				changes: ['+ an iceberg at sea', '+ ? the hidden part'],
				metrics: { rhoI: '917 kg/m³', rhoW: '1030 kg/m³', under: '?', above: '?' },
				scene: { entities: berg(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Ice floats, so how much sinks below?',
				body: [
					'Ice is a little less dense than sea water: 917 kg/m³ against 1030 kg/m³. That is why it floats at all.'
				],
				revealBody: [
					'<b>About 9/10</b> of it: 89.0% under the sea, only 11.0% above. Ice is only slightly less dense than sea water, so it floats very low. The next step shows why.'
				],
				changes: ['~ (after you answer) the hidden part'],
				metrics: { rhoI: '917 kg/m³', rhoW: '1030 kg/m³', under: '?', above: '?' },
				predict: {
					question: 'What fraction of a floating iceberg is under the water?',
					choices: [
						{
							text: 'About half: floating things sit half in',
							hint: 'Only things half as dense as water float half in, like pine wood. Ice is much closer to the density of sea water.'
						},
						{
							text: 'About a third: most of it floats above',
							hint: 'Floating does not mean riding high. Something only slightly less dense than water floats almost completely under.'
						},
						{ text: 'About nine tenths', correct: true },
						{
							text: 'All of it, just under the surface',
							hint: 'Then it would push aside more water than its own weight, and the extra upthrust would lift it until some of it pokes out.'
						}
					]
				},
				scene: { entities: berg(false) },
				live: ({ revealed }) =>
					revealed ? { scene: { entities: berg(true) }, metrics: seaMetrics } : {}
			},
			{
				short: 'A cube of ice',
				chapter: 'derive',
				title: 'It sinks until it pushes aside its own weight of water',
				body: [
					'Take 1 m³ of ice. Its mass is <b>917 kg</b>, because density = mass ÷ volume. By Archimedes’ principle it floats when the water it pushes aside weighs as much as the ice.',
					'So it must push aside 917 kg of sea water. Sea water has 1030 kg in each m³, so that is $917 \\div 1030 = 0.890$ m³. The cube sinks until <b>0.890 m³ is under</b> and 0.110 m³ is above.'
				],
				callout: {
					kind: 'concept',
					text: 'Fraction under water = density of the ice ÷ density of the water. Size and shape do not matter.'
				},
				changes: ['− iceberg', '+ 1 m³ of ice floating in sea water', '+ the sum'],
				metrics: seaMetrics,
				scene: floatIn('sea').scene
			},
			{
				short: 'Change the water',
				chapter: 'explore',
				title: 'Fresh water, sea water, the Dead Sea',
				body: [
					'Switch the water. The ice stays the same, 917 kg/m³, but denser water needs less volume pushed aside to hold up the same 917 kg.',
					'In fresh water 91.7% of the ice is under. In the very salty Dead Sea, about 1240 kg/m³, only 74.0% is.'
				],
				changes: ['~ the water', '~ how deep the cube floats'],
				metrics: floatIn('sea').metrics,
				interact: {
					kind: 'toggle',
					key: 'water',
					label: 'Water',
					value: 'sea',
					options: [
						{ value: 'fresh', label: 'Fresh water' },
						{ value: 'sea', label: 'Sea water' },
						{ value: 'dead', label: 'Dead Sea' }
					]
				},
				scene: floatIn('sea').scene,
				live: (vars) => {
					const k = String(vars.water);
					return floatIn(k in WATERS ? (k as WaterKey) : 'sea');
				}
			},
			{
				short: 'How big is it?',
				chapter: 'derive',
				title: 'From the tip to the whole iceberg',
				body: [
					'A ship’s crew measures the ice above the sea: about <b>1000 m³</b>. That is 11.0% of the whole iceberg, or 0.110 as a decimal.',
					'Whole iceberg: $1000 \\div 0.110 \\approx 9100$ m³, so about 8100 m³ is hidden. Its mass is about $9100 \\times 917$ kg, roughly <b>8400 tonnes</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'Quick estimate: multiply what you see by 9 to get the whole iceberg, and by 8 to get the hidden part.'
				},
				changes: ['− cube', '+ the iceberg again, worked out from its tip'],
				metrics: seaMetrics,
				scene: {
					entities: {
						...berg(true),
						calc: panel(622, 262, 150, ['seen: 1000 m³', 'whole: 9100 m³', 'hidden: 8100 m³'], {
							size: 17,
							lineH: 34,
							highlight: 1
						})
					}
				}
			},
			{
				short: 'Volume, not height',
				chapter: 'insight',
				title: 'Nine tenths of the ice, not nine tenths of the height',
				body: [
					'This iceberg has a tall thin spire. Above the water is <b>over half its height</b>, yet still only 11% of its ice. The rest spreads out wide under the surface.',
					'Ships keep well away from icebergs, because the hidden part can reach far out to the side.'
				],
				callout: {
					kind: 'warn',
					text: 'The 89% is of the volume, not the height. You cannot tell how deep an iceberg goes from how tall it looks.'
				},
				changes: ['− panel', '+ an iceberg with a tall thin spire'],
				metrics: seaMetrics,
				scene: { entities: spire() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A floating object pushes aside its own weight of water (Archimedes’ principle).</li><li>Fraction under water = density of the object ÷ density of the water.</li><li>Ice in sea water: $917 \\div 1030 = 0.890$, so 89.0% is hidden; in fresh water 91.7%.</li><li>It is a fraction of the volume, not the height.</li><li>Physics used: Archimedes’ principle; mass, volume and density.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'When floating sea ice melts, the sea level hardly changes: the melted water fills almost exactly the space the ice was pushing aside.'
				},
				changes: ['− spire', '+ the iceberg, 89% hidden'],
				metrics: seaMetrics,
				scene: { entities: berg(true) }
			}
		]
	}
};

export default study;
