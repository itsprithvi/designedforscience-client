import type { LessonInput } from '../../../schema';
import pointsLinesAndAngles from './01-points-lines-and-angles';
import angleRelationships from './02-angle-relationships';
import parallelLines from './03-parallel-lines';
import triangles from './04-triangles';
import congruentTriangles from './05-congruent-triangles';
import similarTriangles from './06-similar-triangles';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	pointsLinesAndAngles,
	angleRelationships,
	parallelLines,
	triangles,
	congruentTriangles,
	similarTriangles
];
