import type { ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import theCartesianPlane from './01-the-cartesian-plane';
import { lessons as partA } from './part-a';

/** Storyboards: curriculum/07-coordinate-geometry/ */
const coordinateGeometry: ModuleInput = {
	id: 'coordinate-geometry',
	num: '07',
	title: 'Coordinate Geometry & Conic Sections',
	color: 'pink',
	layer: 'intermediate',
	lessons: inMapOrder(
		[theCartesianPlane, ...partA],
		[
			'the-cartesian-plane',
			'midpoint',
			'distance-formula',
			'section-formula',
			'slope',
			'equation-of-a-line',
			'parallel-and-perpendicular-lines',
			'equation-of-a-circle',
			'conic-sections',
			'parabola-focus-directrix',
			'ellipse-and-hyperbola'
		]
	)
};

export default coordinateGeometry;
