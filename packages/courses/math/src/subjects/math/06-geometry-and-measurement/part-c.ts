import type { LessonInput } from '../../../schema';
import areaOfACircle from './13-area-of-a-circle';
import circleTheorems from './14-circle-theorems';
import chordsAndTangents from './15-chords-and-tangents';
import shapesAndNets from './16-3d-shapes-and-nets';
import surfaceArea from './17-surface-area';
import volume from './18-volume';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	areaOfACircle,
	circleTheorems,
	chordsAndTangents,
	shapesAndNets,
	surfaceArea,
	volume
];
