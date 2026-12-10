import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import { lessons as partA } from './part-a';
import { lessons as partB } from './part-b';
import { lessons as partC } from './part-c';

/** Storyboards: curriculum/06-geometry-and-measurement/ */
const geometryAndMeasurement: ModuleInput = {
	id: 'geometry-and-measurement',
	num: '06',
	title: 'Geometry & Measurement',
	color: 'green',
	layer: 'intermediate',
	lessons: inMapOrder(
		[...partA, ...partB, ...partC],
		[
			'points-lines-and-angles',
			'angle-relationships',
			'parallel-lines',
			'triangles',
			'congruent-triangles',
			'similar-triangles',
			'pythagoras-theorem',
			'quadrilaterals-and-polygons',
			'symmetry-and-transformations',
			'units-of-measurement',
			'perimeter-and-area',
			'circles-and-pi',
			'area-of-a-circle',
			'circle-theorems',
			'chords-and-tangents',
			'3d-shapes-and-nets',
			'surface-area',
			'volume'
		]
	)
};

export default geometryAndMeasurement;
