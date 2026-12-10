import type { LessonInput } from '../../../schema';
import crossProduct from './13-cross-product-and-3d-vectors';
import matrices from './14-matrices';
import transformations from './15-matrices-as-transformations';
import determinants from './16-determinants';
import linesAndPlanes from './17-lines-and-planes-in-3d';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	crossProduct,
	matrices,
	transformations,
	determinants,
	linesAndPlanes
];
