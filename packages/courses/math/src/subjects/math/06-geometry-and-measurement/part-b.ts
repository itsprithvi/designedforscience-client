import type { LessonInput } from '../../../schema';
import pythagorasTheorem from './07-pythagoras-theorem';
import quadrilateralsAndPolygons from './08-quadrilaterals-and-polygons';
import symmetryAndTransformations from './09-symmetry-and-transformations';
import unitsOfMeasurement from './10-units-of-measurement';
import perimeterAndArea from './11-perimeter-and-area';
import circlesAndPi from './12-circles-and-pi';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	pythagorasTheorem,
	quadrilateralsAndPolygons,
	symmetryAndTransformations,
	unitsOfMeasurement,
	perimeterAndArea,
	circlesAndPi
];
