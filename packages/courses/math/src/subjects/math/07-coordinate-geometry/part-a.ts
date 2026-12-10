import type { LessonInput } from '../../../schema';
import midpoint from './02-midpoint';
import distanceFormula from './03-distance-formula';
import sectionFormula from './04-section-formula';
import slope from './05-slope';
import equationOfALine from './06-equation-of-a-line';
import parallelAndPerpendicularLines from './07-parallel-and-perpendicular-lines';
import equationOfACircle from './08-equation-of-a-circle';
import conicSections from './09-conic-sections';
import parabolaFocusDirectrix from './10-parabola-focus-directrix';
import ellipseAndHyperbola from './11-ellipse-and-hyperbola';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	midpoint,
	distanceFormula,
	sectionFormula,
	slope,
	equationOfALine,
	parallelAndPerpendicularLines,
	equationOfACircle,
	conicSections,
	parabolaFocusDirectrix,
	ellipseAndHyperbola
];
