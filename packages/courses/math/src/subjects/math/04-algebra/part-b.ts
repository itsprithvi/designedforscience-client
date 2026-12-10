import type { LessonInput } from '../../../schema';
import factorisation from './09-factorisation';
import linearInequalities from './10-linear-inequalities';
import simultaneousEquations from './11-simultaneous-equations';
import solvingQuadraticsByFactoring from './12-solving-quadratics-by-factoring';
import completingTheSquare from './13-completing-the-square';
import quadraticFormula from './14-quadratic-formula';
import polynomials from './15-polynomials';
import linearProgramming from './16-linear-programming';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	factorisation,
	linearInequalities,
	simultaneousEquations,
	solvingQuadraticsByFactoring,
	completingTheSquare,
	quadraticFormula,
	polynomials,
	linearProgramming
];
