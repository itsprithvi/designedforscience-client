/*
 * Flat-2D math kit. Each entity lives in its own file under ./entities:
 * a plain-data interface (so it can be tweened), a renderer, and a factory
 * that lessons call. Scene units: the stage viewBox is 800 × 450.
 *
 * Text anywhere may contain `$…$` math (KaTeX); write money as `\$`.
 * To add an entity: create entities/<name>.ts, export it below, and add its
 * renderer to the kit.
 */
import { defineKit } from '@dfs/engine';
import { angleRenderer } from './entities/angle';
import { arcRenderer } from './entities/arc';
import { axesRenderer } from './entities/axes';
import { boxRenderer } from './entities/box';
import { lineRenderer } from './entities/line';
import { logScaleRenderer } from './entities/log-scale';
import { mappingRenderer } from './entities/mapping';
import { nestedSetsRenderer } from './entities/nested-sets';
import { pointRenderer } from './entities/point';
import { polygonRenderer } from './entities/polygon';
import { regionRenderer } from './entities/region';
import { tileRenderer } from './entities/tile';
import { compassRoseRenderer } from './entities/compass-rose';
import { protractorRenderer } from './entities/protractor';
import { rayRenderer } from './entities/ray';
import { rulerRenderer } from './entities/ruler';
import { sectorRenderer } from './entities/sector';
import { balanceRenderer } from './entities/balance';
import { barRenderer } from './entities/bar';
import { blockRenderer } from './entities/block';
import { chartRenderer } from './entities/chart';
import { circleRenderer } from './entities/circle';
import { counterRenderer } from './entities/counter';
import { dotRenderer } from './entities/dot';
import { gridRenderer } from './entities/grid';
import { groupRenderer } from './entities/group';
import { intervalRenderer } from './entities/interval';
import { jumpRenderer } from './entities/jump';
import { machineRenderer } from './entities/machine';
import { numberLineRenderer } from './entities/number-line';
import { panelRenderer } from './entities/panel';
import { pieRenderer } from './entities/pie';
import { placeChartRenderer } from './entities/place-chart';
import { plotRenderer } from './entities/plot';
import { segmentRenderer } from './entities/segment';
import { tableRenderer } from './entities/table';
import { tallyRenderer } from './entities/tally';
import { textRenderer } from './entities/text';
import { treeRenderer } from './entities/tree';
import { vennRenderer } from './entities/venn';
import { histogramRenderer } from './entities/histogram';
import { dotPlotRenderer } from './entities/dot-plot';
import { boxPlotRenderer } from './entities/box-plot';
import { riemannRenderer } from './entities/riemann';
import { slopeFieldRenderer } from './entities/slope-field';
import { fulcrumRenderer } from './entities/fulcrum';
import { galtonRenderer } from './entities/galton';
import { vectorRenderer } from './entities/vector';
import { matrixRenderer } from './entities/matrix';
import { matrixGridRenderer } from './entities/matrix-grid';
import { orientationArrowRenderer } from './entities/orientation-arrow';
import { slotsRenderer } from './entities/slots';
import { podiumRenderer } from './entities/podium';
import { cardRenderer } from './entities/card';
import { tileRowRenderer } from './entities/tile-row';
import { pathLatticeRenderer } from './entities/path-lattice';
import { gearRenderer } from './entities/gear';

export { angle, type AngleEntity } from './entities/angle';
export { arc, type ArcEntity } from './entities/arc';
export { axes, type AxesEntity } from './entities/axes';
export { box, type BoxEntity } from './entities/box';
export { line, lineThrough, clipLine, type LineEntity } from './entities/line';
export { logScale, type LogScaleEntity } from './entities/log-scale';
export { mapping, type MappingEntity } from './entities/mapping';
export { nestedSets, type NestedSetsEntity } from './entities/nested-sets';
export { point, type PointEntity } from './entities/point';
export { polygon, rect, type PolygonEntity } from './entities/polygon';
export { region, type RegionEntity } from './entities/region';
export { tile, tileSize, type TileEntity } from './entities/tile';
export { compassRose, type CompassRoseEntity } from './entities/compass-rose';
export { protractor, type ProtractorEntity } from './entities/protractor';
export { ray, type RayEntity } from './entities/ray';
export { ruler, type RulerEntity } from './entities/ruler';
export { sector, type SectorEntity } from './entities/sector';
export { balance, type BalanceEntity } from './entities/balance';
export { bar, type BarEntity } from './entities/bar';
export { block, blocks, type BlockEntity } from './entities/block';
export { chart, type ChartEntity } from './entities/chart';
export { circle, type CircleEntity } from './entities/circle';
export { counter, counters, type CounterEntity, type CounterStyle } from './entities/counter';
export { dot, type DotEntity } from './entities/dot';
export { sx, sy, type Frame } from './entities/frame';
export { grid, type GridEntity, type GridRegion } from './entities/grid';
export { group, type GroupEntity } from './entities/group';
export { interval, type IntervalEntity } from './entities/interval';
export { jump, type JumpEntity } from './entities/jump';
export { machine, type MachineEntity } from './entities/machine';
export { numberLine, at, type NumberLineEntity } from './entities/number-line';
export { panel, panelLineHeights, type PanelEntity } from './entities/panel';
export { pie, type PieEntity } from './entities/pie';
export { placeChart, type PlaceChartEntity } from './entities/place-chart';
export { plot, sample, type PlotEntity } from './entities/plot';
export { segment, type SegmentEntity } from './entities/segment';
export { table, tableRowHeights, type TableEntity } from './entities/table';
export { tally, type TallyEntity } from './entities/tally';
export { text, type TextEntity } from './entities/text';
export { tree, type TreeEntity, type TreeNode } from './entities/tree';
export { venn, type VennEntity } from './entities/venn';
export { histogram, histogramBars, type HistogramEntity } from './entities/histogram';
export { dotPlot, dotPositions, type DotPlotEntity } from './entities/dot-plot';
export { boxPlot, type BoxPlotEntity } from './entities/box-plot';
export { riemann, riemannHeights, type RiemannEntity } from './entities/riemann';
export {
	slopeField,
	slopeFieldPoints,
	slopesOf,
	type SlopeFieldEntity
} from './entities/slope-field';
export { fulcrum, fulcrumTilt, type FulcrumEntity } from './entities/fulcrum';
export { galton, galtonLayout, type GaltonEntity, type GaltonLayout } from './entities/galton';
export { vector, type VectorEntity } from './entities/vector';
export { matrix, matrixCell, type MatrixEntity } from './entities/matrix';
export {
	matrixGrid,
	matrixGridLines,
	clipInfiniteLine,
	type MatrixGridEntity
} from './entities/matrix-grid';
export {
	orientationArrow,
	orientationAngles,
	type OrientationArrowEntity
} from './entities/orientation-arrow';
export { slots, slotCentre, type SlotsEntity } from './entities/slots';
export { podium, podiumTop, type PodiumEntity } from './entities/podium';
export { card, type CardEntity } from './entities/card';
export { tileRow, type TileRowEntity } from './entities/tile-row';
export { pathLattice, pascal, latticePaths, type PathLatticeEntity } from './entities/path-lattice';
export { gear, gearPath, type GearEntity } from './entities/gear';
export { formatNumber } from './format';
export { color, label, arrowHead } from './draw';
export { richText, plainText, tex, mathLabel } from './tex';

export const math2d = defineKit('math-2d', {
	angle: angleRenderer,
	arc: arcRenderer,
	axes: axesRenderer,
	box: boxRenderer,
	line: lineRenderer,
	logScale: logScaleRenderer,
	mapping: mappingRenderer,
	nestedSets: nestedSetsRenderer,
	point: pointRenderer,
	polygon: polygonRenderer,
	region: regionRenderer,
	tile: tileRenderer,
	compassRose: compassRoseRenderer,
	protractor: protractorRenderer,
	ray: rayRenderer,
	ruler: rulerRenderer,
	sector: sectorRenderer,
	balance: balanceRenderer,
	bar: barRenderer,
	block: blockRenderer,
	chart: chartRenderer,
	circle: circleRenderer,
	counter: counterRenderer,
	dot: dotRenderer,
	grid: gridRenderer,
	group: groupRenderer,
	interval: intervalRenderer,
	jump: jumpRenderer,
	machine: machineRenderer,
	numberLine: numberLineRenderer,
	panel: panelRenderer,
	pie: pieRenderer,
	placeChart: placeChartRenderer,
	plot: plotRenderer,
	segment: segmentRenderer,
	table: tableRenderer,
	tally: tallyRenderer,
	text: textRenderer,
	tree: treeRenderer,
	venn: vennRenderer,
	histogram: histogramRenderer,
	dotPlot: dotPlotRenderer,
	boxPlot: boxPlotRenderer,
	riemann: riemannRenderer,
	slopeField: slopeFieldRenderer,
	fulcrum: fulcrumRenderer,
	galton: galtonRenderer,
	vector: vectorRenderer,
	matrix: matrixRenderer,
	matrixGrid: matrixGridRenderer,
	orientationArrow: orientationArrowRenderer,
	slots: slotsRenderer,
	podium: podiumRenderer,
	card: cardRenderer,
	tileRow: tileRowRenderer,
	pathLattice: pathLatticeRenderer,
	gear: gearRenderer
});
