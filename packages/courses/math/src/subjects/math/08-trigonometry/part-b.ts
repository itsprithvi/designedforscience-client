import type { LessonInput } from '../../../schema';
import theUnitCircle from './06-the-unit-circle';
import trigGraphs from './07-trig-graphs';
import trigIdentities from './08-trig-identities';
import sineAndCosineRules from './09-sine-and-cosine-rules';
import inverseTrigFunctions from './10-inverse-trig-functions';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	theUnitCircle,
	trigGraphs,
	trigIdentities,
	sineAndCosineRules,
	inverseTrigFunctions
];
