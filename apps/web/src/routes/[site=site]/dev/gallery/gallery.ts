import {
	angle,
	arc,
	box,
	line,
	lineThrough,
	logScale,
	mapping,
	nestedSets,
	point,
	polygon,
	rect,
	region,
	tile,
	at,
	axes,
	balance,
	bar,
	blocks,
	chart,
	circle,
	counter,
	counters,
	dot,
	grid,
	group,
	interval,
	jump,
	machine,
	numberLine,
	panel,
	pie,
	placeChart,
	plot,
	sample,
	segment,
	table,
	tally,
	text,
	tree,
	venn
} from '@dfs/kit-math-2d';
import type { Entity } from '@dfs/engine';
import { chemGallery } from './chem-gallery';
import { bioGallery } from './bio-gallery';
import {
	boxPlot,
	dotPlot,
	fulcrum,
	galton,
	histogram,
	riemann,
	riemannHeights,
	slopeField,
	slopesOf
} from '@dfs/kit-math-2d';
import { compassRose, protractor, ray, ruler, sector } from '@dfs/kit-math-2d';
import {
	card,
	gear,
	matrix,
	matrixGrid,
	orientationAngles,
	orientationArrow,
	pathLattice,
	podium,
	slots,
	tileRow,
	vector
} from '@dfs/kit-math-2d';
import {
	cubeCross,
	handRule,
	isoAxes,
	isoDot,
	isoLine,
	isoPolygon,
	isoVector,
	isoBox,
	isoCone,
	isoCube,
	isoCylinder,
	isoPrism,
	isoSphere,
	net
} from '@dfs/kit-iso-3d';

interface Item {
	name: string;
	note: string;
	scene: { entities: Record<string, Entity> };
}

const nl = numberLine({ min: -5, max: 5, y: 250, arrows: true });
const frame = { x: 110, y: 50, w: 600, h: 320, xmin: 0, xmax: 8, ymin: 0, ymax: 8 };
const g2 = { x: 160, y: 40, w: 480, h: 360, xmin: -4, xmax: 4, ymin: -3, ymax: 6 };
const hf = { x: 110, y: 60, w: 600, h: 300, xmin: 0, xmax: 60, ymin: 0, ymax: 2 };
const dp = { x: 100, y: 50, w: 600, h: 160, xmin: 0, xmax: 12, ymin: 0, ymax: 1 };
const rf1 = { x: 60, y: 50, w: 300, h: 330, xmin: 0, xmax: 4, ymin: -2, ymax: 4 };
const rf2 = { ...rf1, x: 450 };
const rfn = (x: number) => 3 - (x - 1) ** 2;
const rEdges = riemannHeights(rfn, 0, 4, 8).concat(rfn(4));
const lower = rEdges.slice(0, 8).map((v, i) => Math.min(v, rEdges[i + 1]));
const upper = rEdges.slice(0, 8).map((v, i) => Math.max(v, rEdges[i + 1]));
const sf = { x: 220, y: 40, w: 360, h: 360, xmin: -3, xmax: 3, ymin: -3, ymax: 3 };
const icons: Record<string, Entity> = {};
(
	[
		'person',
		'shirt',
		'trousers',
		'shoe',
		'cup',
		'mango',
		'banana',
		'orange',
		'grapes',
		'pin',
		'suitcase',
		'lamp',
		'drone',
		'samosa'
	] as const
).forEach((style, i) => {
	icons[style] = counter(100 + (i % 7) * 100, 120 + Math.floor(i / 7) * 130, {
		r: 22,
		style,
		label: style
	});
});
for (let i = 0; i < 5; i++)
	icons[`p${i}`] = counter(120 + i * 40, 380, {
		r: 14,
		style: 'person',
		tone: i < 2 ? 'error' : 'blue'
	});
icons.pinUp = counter(600, 380, { r: 22, style: 'pin', flipY: -1, origin: [600, 380] });

export const gallery: Item[] = [
	...bioGallery,
	...chemGallery,
	{
		name: 'counter + group',
		note: 'Styles: dot, bead, cube, apple, coin, marble; rings, jar, plate, box, tray.',
		scene: {
			entities: {
				...counters('a', 6, { x: 120, y: 120, cols: 3, gap: 40, style: 'apple', tone: 'error' }),
				ring: group(160, 140, 160, 120, { label: '6 apples' }),
				...counters('b', 5, { x: 400, y: 140, cols: 5, gap: 34, style: 'bead', tone: 'blue' }),
				jar: group(468, 150, 220, 90, { style: 'jar', label: 'jar' }),
				c1: counter(140, 330, { style: 'cube', tone: 'result' }),
				c2: counter(200, 330, { style: 'coin', tone: 'given', text: '₹' }),
				c3: counter(260, 330, { style: 'marble', tone: 'teal' }),
				c4: counter(320, 330, { crossed: true }),
				c5: counter(380, 330, { label: 'three', tone: 'unknown' }),
				plate: group(560, 330, 200, 70, {
					style: 'plate',
					dashed: true,
					label: 'plate',
					labelPos: 'bottom'
				})
			}
		}
	},
	{
		name: 'grid',
		note: 'Array of dots, area model regions, cut line, labels, highlight.',
		scene: {
			entities: {
				dots: grid(70, 90, 3, 4, {
					dots: true,
					cell: 44,
					topLabel: '4',
					leftLabel: '3',
					highlightRow: 1
				}),
				area: grid(360, 70, 6, 10, {
					cell: 32,
					regions: [
						{ r0: 0, c0: 0, r1: 6, c1: 7, tone: 'blue', label: '$6 \\times 7$' },
						{ r0: 0, c0: 7, r1: 6, c1: 10, tone: 'given', label: '$6 \\times 3$' }
					],
					cutCol: 7,
					topLabel: '10',
					leftLabel: '6'
				}),
				pct: grid(70, 300, 2, 10, { cell: 20, shaded: 13, tone: 'result' })
			}
		}
	},
	{
		name: 'bar + pie',
		note: 'Fraction bars with part labels and math labels; pies.',
		scene: {
			entities: {
				b1: bar(80, 90, 400, 4, { shaded: 3, label: '$\\frac{3}{4}$' }),
				b2: bar(80, 200, 400, 8, { shaded: 6, tone: 'blue', label: '$\\frac{6}{8}$' }),
				b3: bar(80, 320, 400, 3, {
					partLabels: ['8', '8', '?'],
					shaded: [0, 1],
					tone: 'result',
					label: 'total 24'
				}),
				p1: pie(640, 140, 80, 4, { shaded: 3, label: '$\\frac{3}{4}$' }),
				p2: pie(640, 340, 60, 6, { shaded: [0, 2], tone: 'teal' })
			}
		}
	},
	{
		name: 'block + placeChart',
		note: 'Base-10 blocks and a place-value chart with counts (10+ glows).',
		scene: {
			entities: {
				...blocks('n', { flats: 1, rods: 3, units: 5 }, { x: 60, y: 60, s: 11 }),
				chart: placeChart(400, 60, ['Hundreds', 'Tens', 'Ones'], ['1', '3', '5'], {
					colW: 110,
					h: 140,
					highlight: [1]
				}),
				chart2: placeChart(400, 250, ['Tens', 'Ones'], [null, null], {
					colW: 110,
					h: 150,
					counts: [3, 12]
				})
			}
		}
	},
	{
		name: 'numberLine + dot + jump + interval',
		note: 'Arrows, negative numbers, jumps above and below, open/closed interval, brace.',
		scene: {
			entities: {
				nl,
				band: interval(at(nl, -2), at(nl, 3), nl.y, {
					start: 'open',
					end: 'closed',
					label: '$-2 < x \\le 3$'
				}),
				j1: jump(at(nl, -4), at(nl, -1), nl.y, { label: '+3' }),
				j2: jump(at(nl, 4), at(nl, 1), nl.y, { below: true, tone: 'error', label: '−3' }),
				d: dot(at(nl, 1), nl.y, { label: '1' }),
				brace: interval(at(nl, 0), at(nl, 2), 160, {
					style: 'brace',
					tone: 'accent',
					label: '2 steps'
				}),
				therm: numberLine({
					x: 740,
					y: 400,
					width: 330,
					min: -10,
					max: 30,
					step: 5,
					vertical: true,
					labels: { 0: '0 °C' }
				})
			}
		}
	},
	{
		name: 'panel + table',
		note: 'Worked-calculation card (lines revealed one by one) and a value table.',
		scene: {
			entities: {
				p: panel(40, 50, 320, ['$3 + 3 + 3 + 3$', '$= 4 \\times 3$', '$= 12$'], {
					title: 'Working',
					highlight: 2
				}),
				t: table(
					400,
					50,
					[
						['$n$', '$2n$', '$n^2$'],
						['1', '2', '1'],
						['2', '4', '4'],
						['3', '6', '?']
					],
					{ colW: 100, highlightRow: 3 }
				),
				eq: text(400, 360, '$\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$', { size: 34 })
			}
		}
	},
	{
		name: 'balance',
		note: 'Tilts toward the heavier pan; level shows "=". Dashed slot for an unknown.',
		scene: {
			entities: {
				b: balance(400, 130, 3, 5, {
					leftLabel: '3',
					rightLabel: '5',
					rightTone: 'blue',
					leftSlot: true
				})
			}
		}
	},
	{
		name: 'machine + tree + venn',
		note: 'Function machine, factor tree with circled primes, Venn diagram.',
		scene: {
			entities: {
				m: machine(220, 80, '$\\times 0.8$', { input: '₹500', output: '₹400' }),
				t: tree(
					[
						{ id: 'a', x: 140, y: 190, label: '60' },
						{ id: 'b', x: 80, y: 270, label: '6' },
						{ id: 'c', x: 200, y: 270, label: '10' },
						{ id: 'd', x: 50, y: 350, label: '2', circled: true },
						{ id: 'e', x: 110, y: 350, label: '3', circled: true },
						{ id: 'f', x: 170, y: 350, label: '2', circled: true },
						{ id: 'g', x: 230, y: 350, label: '5', circled: true }
					],
					[
						['a', 'b'],
						['a', 'c'],
						['b', 'd'],
						['b', 'e'],
						['c', 'f'],
						['c', 'g']
					]
				),
				v: venn(560, 280, ['12', '18'], {
					r: 100,
					sep: 120,
					left: ['2'],
					both: ['2', '3'],
					right: ['3'],
					glow: 'both'
				})
			}
		}
	},
	{
		name: 'tally + segment + circle',
		note: 'Tally marks in fives, arrows and dashed lines, outlines.',
		scene: {
			entities: {
				t: tally(80, 100, 13),
				s1: segment(80, 220, 380, 220, { arrow: 'end', label: 'move 3', tone: 'result' }),
				s2: segment(80, 300, 380, 360, { dashed: true, arrow: 'both', tone: 'accent' }),
				c: circle(580, 250, 110, { filled: true, tone: 'teal', label: 'plate' })
			}
		}
	},
	{
		name: 'axes + plot + chart',
		note: 'y = kx and y = k/x on one frame; a two-series bar chart.',
		scene: {
			entities: {
				ax: axes({ ...frame, w: 330 }, { xlabel: '$x$', ylabel: '$y$' }),
				lin: plot(
					{ ...frame, w: 330 },
					sample({ ...frame, w: 330 }, (x) => x, 2),
					{ label: '$y = x$' }
				),
				inv: plot(
					{ ...frame, w: 330 },
					sample({ ...frame, w: 330 }, (x) => 4 / x, 80, 0.5, 8),
					{ tone: 'blue', label: '$y = \\frac{4}{x}$' }
				),
				ch: chart(
					500,
					90,
					260,
					260,
					['Y1', 'Y2', 'Y3'],
					[
						[110, 120, 130],
						[110, 121, 133.1]
					],
					{ legend: ['Simple', 'Compound'], values: true, max: 140 }
				)
			}
		}
	},
	{
		name: 'point + line + region',
		note: 'Graph-coordinate point with guides and live label; lines by m, c or two points; half-planes.',
		scene: {
			entities: {
				ax: axes(g2, { xlabel: '$x$', ylabel: '$y$' }),
				r1: region(g2, 1, 1, 4, { label: '$x + y \\le 4$' }),
				r2: region(g2, 1, -1, 1, {
					greater: true,
					strict: true,
					tone: 'blue',
					label: '$x - y > 1$'
				}),
				l1: line(g2, 0.5, 1, { label: '$y = \\tfrac12 x + 1$' }),
				l2: lineThrough(g2, [-2, -2], [3, 4], { tone: 'accent', dashed: true }),
				p: point(g2, 2, 1, { label: true, guides: true })
			}
		}
	},
	{
		name: 'polygon + angle + arc',
		note: 'Right triangle with side and corner labels, angle marks (90° as a square), compass arc.',
		scene: {
			entities: {
				tri: polygon([120, 360, 360, 360, 120, 180], {
					sideLabels: ['4', '5', '3'],
					cornerLabels: ['A', 'B', 'C']
				}),
				a1: angle(120, 360, 0, 90),
				a2: angle(360, 360, 143.13, 180, { label: '$37^\\circ$', tone: 'blue' }),
				sq: rect(470, 120, 160, 160, {
					tone: 'given',
					fill: 0.3,
					label: 'area 16',
					sideLabels: ['4', '', '', '4']
				}),
				swing: arc(470, 380, 226, 45, 0, { dashed: true, arrow: true, label: '$\\sqrt{2}$' })
			}
		}
	},
	{
		name: 'box + tile',
		note: 'Mystery boxes (closed / open) and algebra tiles, with a ghost corner.',
		scene: {
			entities: {
				b1: box(90, 110, 'x'),
				b2: box(190, 110, '?', { tone: 'given' }),
				b3: box(290, 110, 'x', { open: true, content: '5' }),
				t1: tile(420, 60, 'x2', { xl: 120 }),
				t2: tile(540, 60, 'x', { xl: 120, ul: 30 }),
				t3: tile(570, 60, 'x', { xl: 120, ul: 30 }),
				t4: tile(420, 180, 'x', { xl: 120, ul: 30, flat: true }),
				t5: tile(540, 180, '1', { ul: 30, ghost: true }),
				t6: tile(60, 260, '1', { ul: 40, negative: true }),
				t7: tile(110, 260, '1', { ul: 40 })
			}
		}
	},
	{
		name: 'mapping + nestedSets + logScale',
		note: 'Function ovals (one red arrow = not a function), number-system sets, a slide-rule strip.',
		scene: {
			entities: {
				m: mapping(
					200,
					170,
					['1', '2', '3'],
					['2', '4', '6', '8'],
					[
						[0, 0],
						[1, 1],
						[2, 2]
					],
					{ bad: [[2, 3]], labels: ['input', 'output'], range: [0, 1, 2] }
				),
				n: nestedSets(
					420,
					40,
					350,
					230,
					[{ label: 'ℝ' }, { label: 'ℚ' }, { label: 'ℤ' }, { label: 'ℕ' }],
					{
						items: [
							{ text: '√2', x: 740, y: 70 },
							{ text: '−3', x: 640, y: 150 },
							{ text: '7', x: 510, y: 240 }
						],
						glow: 2
					}
				),
				ls: logScale(60, 360, { unit: 66, to: 10, exponents: true }),
				ls2: logScale(60, 420, { unit: 66, to: 7, shift: 3, tone: 'given' })
			}
		}
	},
	{
		name: 'isoBox + isoPrism',
		note: 'Cuboid with unit grid and labels; glass box filling with water; unit cubes stacking; triangular prism and square pyramid with dashed hidden edges.',
		scene: {
			entities: {
				b1: isoBox({ ox: 110, oy: 120, s: 26 }, 4, 3, 2, {
					grid: true,
					hidden: true,
					tone: 'given',
					labels: { w: '4', d: '3', h: '2' }
				}),
				b2: isoCube({ ox: 330, oy: 110, s: 30 }, 3, { glass: true, fill: 0.6 }),
				b3: isoBox({ ox: 560, oy: 110, s: 26 }, 3, 3, 3, { count: 14, tone: 'teal' }),
				p1: isoPrism(
					{ ox: 150, oy: 320, s: 30 },
					[
						[0, 0],
						[3, 0],
						[0, 2]
					],
					2,
					{ hidden: true, tone: 'accent' }
				),
				p2: isoPrism(
					{ ox: 450, oy: 330, s: 30 },
					[
						[0, 0],
						[3, 0],
						[3, 3],
						[0, 3]
					],
					3,
					{ pyramid: true, hidden: true }
				)
			}
		}
	},
	{
		name: 'isoCylinder + isoCone + isoSphere + net',
		note: 'Glass cylinder with water; cone with labels; funnel (apex down) part-filled; sphere; cube net half folded with a clash.',
		scene: {
			entities: {
				c1: isoCylinder({ ox: 110, oy: 330, s: 40 }, 1.2, 4, {
					glass: true,
					fill: 0.45,
					labels: { r: '$r$', h: '$h$' }
				}),
				k1: isoCone({ ox: 290, oy: 330, s: 40 }, 1.2, 4, {
					labels: { h: '$h$', r: '$r$' },
					tone: 'given',
					hidden: true
				}),
				k2: isoCone({ ox: 450, oy: 360, s: 34 }, 1.3, 4, {
					apexDown: true,
					glass: true,
					fill: 0.6
				}),
				s1: isoSphere({ ox: 450, oy: 140, s: 40 }, 1.1, { tone: 'teal', labels: { r: '$r$' } }),
				n1: net(570, 40, 52, cubeCross, { fold: 0.45, clash: [5] })
			}
		}
	},
	{
		name: 'isoAxes + isoVector + isoPolygon + isoLine + isoDot + handRule',
		note: 'Right-handed 3D frame (x lower-left, y lower-right, z up) with floor grid and numbered ticks; floor parallelogram of a, b with a × b rising; dot with legs; line clipped to the box with a marker, drop line and faded t < 0; right-hand icon.',
		scene: {
			entities: {
				ax: isoAxes({ ox: 330, oy: 250, s: 34 }, 6, 6, 6, {
					grid: 5,
					numbers: true,
					negative: 1
				}),
				pg: isoPolygon(
					{ ox: 330, oy: 250, s: 34 },
					[
						[0, 0, 0],
						[2, 0, 0],
						[3, 3, 0],
						[1, 3, 0]
					],
					{ tone: 'blue', label: 'area 6' }
				),
				va: isoVector({ ox: 330, oy: 250, s: 34 }, [0, 0, 0], [2, 0, 0], {
					tone: 'accent',
					label: '$\\mathbf{a}$'
				}),
				vb: isoVector({ ox: 330, oy: 250, s: 34 }, [0, 0, 0], [1, 3, 0], {
					tone: 'teal',
					label: '$\\mathbf{b}$',
					legs: true
				}),
				vc: isoVector({ ox: 330, oy: 250, s: 34 }, [0, 0, 0], [0, 0, 6], {
					tone: 'result',
					label: '$\\mathbf{a} \\times \\mathbf{b}$',
					nudge: [44, 6]
				}),
				ln: isoLine({ ox: 330, oy: 250, s: 34 }, [2, 0, 0], [0, 1, 1], [-1, -1, -1], [6, 6, 6], {
					tone: 'unknown',
					t: 3,
					markerLabel: '$t = 3$',
					drop: true,
					fadeNegative: true
				}),
				pt: isoDot({ ox: 330, oy: 250, s: 34 }, [4, 1, 2], {
					label: '(4, 1, 2)',
					legs: true,
					labelPos: 'left'
				}),
				hr: handRule(690, 200, { from: 'a', to: 'b' }),
				hr2: handRule(690, 330, { from: 'b', to: 'a', flip: true, size: 60 })
			}
		}
	},
	{
		name: 'sector + ray + ruler + protractor + compassRose + placement',
		note: 'Sector over a ghost circle; rays; ruler in cm/mm; protractor turned 30°; compass rose; a triangle and its turned, see-through copy (turn + alpha placement props).',
		scene: {
			entities: {
				sec: sector(110, 110, 80, 0, 110, { ghost: true, label: '$110^\\circ$' }),
				r1: ray(230, 200, 20, 140, { start: true, label: 'ray' }),
				rl: ruler(40, 380, 360, 0, 10, { unit: 'cm' }),
				pr: protractor(560, 160, 110, { highlight: 'inner', turn: 30, origin: [560, 160] }),
				cr: compassRose(720, 330, { bearings: false }),
				t1: polygon([470, 400, 600, 400, 470, 300], {
					tone: 'blue',
					ticks: [1, 0, 1],
					arrows: [0, 0, 0]
				}),
				t2: polygon([470, 400, 600, 400, 470, 300], {
					tone: 'given',
					alpha: 0.45,
					turn: 180,
					origin: [535, 400],
					dashed: true
				})
			}
		}
	},
	(() => {
		const mf = { x: 40, y: 60, w: 340, h: 340, xmin: -3, xmax: 3, ymin: -3, ymax: 3 };
		const vf = { x: 450, y: 210, w: 300, h: 180, xmin: -1, xmax: 9, ymin: -1, ymax: 5 };
		const o = orientationAngles(1, 1, 0, 1);
		return {
			name: 'matrixGrid + matrix + vector + orientationArrow',
			note: 'Shear [[1, 1], [0, 1]] over a faint original grid, unit square shaded, i/j images; orientation arrow from i′ to j′. Matrix with red/green column boxes and a highlighted entry. Vector with component legs and a ghost copy.',
			scene: {
				entities: {
					ma: axes(mf, { grid: false }),
					mg: matrixGrid(mf, 1, 1, 0, 1, {
						original: true,
						square: 0.25,
						iLabel: "$\\mathbf{i}'$",
						jLabel: "$\\mathbf{j}'$"
					}),
					or: orientationArrow(210, 230, 24, o.a0, o.a1),
					mx: matrix(
						620,
						110,
						[
							['$1$', '$1$'],
							['$0$', '$1$']
						],
						{
							name: '$A =$',
							colTones: ['error', 'result'],
							colLabels: ["$\\mathbf{i}'$", "$\\mathbf{j}'$"],
							highlight: [[0, 1]]
						}
					),
					va: axes(vf, { grid: true }),
					v1: vector(vf, [1, 0.5], [6, 4], {
						label: '$\\mathbf{a}$',
						components: true,
						componentLabels: ['$5$', '$3.5$']
					}),
					v2: vector(vf, [3, 0.5], [8, 4], { ghost: true })
				}
			}
		};
	})(),
	{
		name: 'slots + podium + card + tileRow',
		note: 'Counting slots with captions and a "|" split; a podium with names by place; cards (toned, crossed, mid-flip, flipped); two offset tile rows with struck matches.',
		scene: {
			entities: {
				s1: slots(40, 40, [5, 4, '?'], {
					captions: ['1st', '2nd', '3rd'],
					result: '$= 60$'
				}),
				s2: slots(40, 170, [5, 4, 3, 2, 1], {
					w: 50,
					h: 50,
					gap: 30,
					size: 22,
					seps: ['×', '|', '×', '×'],
					tones: ['result', 'result', 'muted', 'muted', 'muted']
				}),
				pd: podium(620, 230, { stepW: 80, stepH: 120, names: ['Ana', '?', 'Ravi'] }),
				c1: card(80, 290, 'ABC'),
				c2: card(190, 290, 'ACB', { tone: 'result' }),
				c3: card(300, 290, 'BAC', { crossed: true }),
				c4: card(410, 290, 'CAB', { flip: 0.3, back: 'team' }),
				c5: card(520, 290, 'CBA', { flip: 0.8, back: 'same', backTone: 'given' }),
				t1: tileRow(40, 345, ['$1$', '$2$', '$4$', '$8$', '$16$'], { h: 36 }),
				t2: tileRow(110, 388, ['$2$', '$4$', '$8$', '$16$', '$32$'], {
					h: 36,
					tone: 'blue',
					struck: [0, 1, 2, 3],
					strike: 0.7
				})
			}
		}
	},
	{
		name: 'pathLattice + gear',
		note: 'Pascal lattice rows 0–6: node (4, 2) highlighted with its parents and all 6 paths into it (red = last step down-left, blue = down-right). Gears turned with the placement props turn + origin.',
		scene: {
			entities: {
				pl: pathLattice(260, 50, 6, {
					dx: 64,
					dy: 60,
					highlight: [4, 2],
					parents: true,
					paths: [4, 2]
				}),
				g1: gear(590, 150, 80, 16, { label: '16', turn: 8, origin: [590, 150] }),
				g2: gear(702, 230, 50, 10, {
					tone: 'accent',
					label: '10',
					turn: -12.8,
					origin: [702, 230]
				}),
				g3: gear(600, 350, 55, 11, { tone: 'teal', label: '11' })
			}
		}
	},
	{
		name: 'chart (extended)',
		note: 'Dashed "?" bar, value ticks and y-label; a fruit chart with min = 4 (axis break), per-category colours and one highlighted bar.',
		scene: {
			entities: {
				ap: chart(80, 70, 300, 280, ['1', '2', '3', '4', '5', '6'], [[3, 8, 13, 18, 23, 28]], {
					max: 30,
					ticks: 5,
					values: true,
					dashed: [5],
					marks: ['', '', '', '', '', '?'],
					yLabel: 'Term'
				}),
				fruit: chart(470, 70, 290, 280, ['Mango', 'Apple', 'Banana', 'Orange'], [[7, 5, 9, 6]], {
					min: 4,
					max: 10,
					ticks: 1,
					catTones: ['given', 'error', 'teal', 'accent'],
					highlight: [2],
					gap: 0.4,
					yLabel: 'Frequency'
				})
			}
		}
	},
	{
		name: 'histogram + axes',
		note: 'Variable-width classes (0–10, 10–20, 20–30, 30–45, 45–60) as frequency density, area labels, a dashed ghost histogram, middle class highlighted.',
		scene: {
			entities: {
				ax: axes(hf, {
					xstep: 10,
					ystep: 0.5,
					xlabel: 'Time (min)',
					ylabel: 'Frequency density',
					grid: false
				}),
				h: histogram(hf, [0, 10, 20, 30, 45, 60], [0.4, 1.2, 1.8, 0.8, 0.2], {
					areaLabels: ['4', '12', '18', '12', '3'],
					ghost: [0.6, 1, 1.4, 1, 0.4],
					highlight: [2]
				})
			}
		}
	},
	{
		name: 'dotPlot + boxPlot',
		note: 'Stacked dot plot with a mean line on a number line; a full box plot (labels, outlier cross) and a stage-2 box plot with its middle half shaded, on the same x-scale.',
		scene: {
			entities: {
				dots: dotPlot(dp, [2, 3, 3, 4, 5, 5, 5, 6, 7, 9], {
					tones: ['error', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue', 'error'],
					mean: 4.9,
					meanLabel: 'mean = 4.9'
				}),
				nl: numberLine({ x: 100, width: 600, min: 0, max: 12, y: 222 }),
				bp: boxPlot({ ...dp, y: 270, h: 46 }, [2, 3, 5, 6, 9], { labels: true, outliers: [11.5] }),
				bp2: boxPlot({ ...dp, y: 375, h: 40 }, [1, 4, 5.5, 7, 10], {
					stage: 2,
					tone: 'teal',
					highlight: [1, 2]
				})
			}
		}
	},
	{
		name: 'fulcrum + unstacked dotPlot',
		note: 'Weights 2, 3, 3, 5, 7: level on a pivot at the mean 4, tipped right with the pivot at 2.5. Below: the same data unstacked (one row per value) with the mean line.',
		scene: {
			entities: {
				f1: fulcrum([2, 3, 3, 5, 7], 4, { x: 60, y: 190, w: 300, pivotLabel: 'mean = 4' }),
				f2: fulcrum([2, 3, 3, 5, 7], 2.5, { x: 450, y: 190, w: 300, tone: 'teal' }),
				un: dotPlot(
					{ x: 60, y: 300, w: 300, h: 130, xmin: 0, xmax: 10, ymin: 0, ymax: 1 },
					[2, 3, 3, 5, 7],
					{
						unstack: true,
						r: 7,
						mean: 4
					}
				),
				unl: numberLine({ x: 60, width: 300, min: 0, max: 10, y: 432, labelEvery: 2 })
			}
		}
	},
	{
		name: 'riemann',
		note: 'Left: 8 rectangles of y = 3 − (x − 1)² (lower heights, hatched excess = upper − lower; negative ones below the axis in red). Right: n = 1000 drawn as one path.',
		scene: {
			entities: {
				ax1: axes(rf1, { grid: false }),
				r1: riemann(rf1, 0, 4, lower, { excess: upper.map((u, i) => u - lower[i]) }),
				c1: plot(rf1, sample(rf1, rfn, 60), { width: 2.5 }),
				ax2: axes(rf2, { grid: false }),
				r2: riemann(rf2, 0, 4, riemannHeights(rfn, 0, 4, 1000, 'mid'), { tone: 'teal' }),
				c2: plot(rf2, sample(rf2, rfn, 60), { width: 2.5 })
			}
		}
	},
	{
		name: 'slopeField',
		note: 'dy/dx = −x/y on a 13 × 13 grid at cell centres: vertical where y = 0, skipped (NaN) at the origin; column 9 (x = 1.15) highlighted.',
		scene: {
			entities: {
				ax: axes(sf, { grid: false }),
				field: slopeField(
					sf,
					13,
					13,
					slopesOf(sf, 13, 13, (x, y) => -x / y),
					{ highlightCol: 9 }
				)
			}
		}
	},
	{
		name: 'galton',
		note: '6 rows with route counts and the path LRRLRL ending in bin 3; 10 rows with 1000 balls (switches to bars).',
		scene: {
			entities: {
				g6: galton(50, 20, 320, 390, 6, {
					counts: [1, 6, 15, 20, 15, 6, 1],
					path: 'LRRLRL',
					routes: true
				}),
				g10: galton(430, 20, 330, 390, 10, {
					counts: [1, 10, 44, 117, 205, 246, 205, 117, 44, 10, 1],
					tone: 'teal'
				})
			}
		}
	},
	{
		name: 'venn (universal set + shading)',
		note: 'A ∪ B shaded inside a universal rectangle with outside items; (A ∪ B)′ shaded with everything else dimmed.',
		scene: {
			entities: {
				u: venn(210, 235, ['A', 'B'], {
					r: 100,
					sep: 120,
					rect: { w: 380, h: 300, label: '$U$' },
					shade: ['left', 'both', 'right'],
					left: ['1', '5'],
					both: ['3'],
					right: ['6'],
					outside: ['2', '4']
				}),
				c: venn(600, 235, ['A', 'B'], {
					r: 85,
					sep: 100,
					rect: { w: 370, h: 300, label: '$U$' },
					shade: ['outside'],
					dim: true,
					left: ['1'],
					both: ['3'],
					right: ['6'],
					outside: ['2', '4']
				})
			}
		}
	},
	{
		name: 'counter icons',
		note: 'New counter styles at r = 22 (last row r = 14; the pin on the right is flipped point-up with flipY).',
		scene: {
			entities: icons
		}
	}
];
