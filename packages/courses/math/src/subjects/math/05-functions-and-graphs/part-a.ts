import type { LessonInput } from '../../../schema';
import whatIsAFunction from './01-what-is-a-function';
import domainAndRange from './02-domain-and-range';
import plottingGraphs from './03-plotting-graphs';
import linearAndQuadraticGraphs from './04-linear-and-quadratic-graphs';
import otherGraphShapes from './05-other-graph-shapes';
import graphTransformations from './06-graph-transformations';
import compositeAndInverseFunctions from './07-composite-and-inverse-functions';
import distanceTimeGraphs from './08-distance-time-graphs';
import exponentialAndLogGraphs from './09-exponential-and-log-graphs';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	whatIsAFunction,
	domainAndRange,
	plottingGraphs,
	linearAndQuadraticGraphs,
	otherGraphShapes,
	graphTransformations,
	compositeAndInverseFunctions,
	distanceTimeGraphs,
	exponentialAndLogGraphs
];
