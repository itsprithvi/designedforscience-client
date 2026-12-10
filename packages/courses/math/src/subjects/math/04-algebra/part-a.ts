import type { LessonInput } from '../../../schema';
import variablesAndExpressions from './01-variables-and-expressions';
import substitution from './02-substitution';
import simplifyingExpressions from './03-simplifying-expressions';
import expandingBrackets from './04-expanding-brackets';
import formingEquations from './05-forming-equations';
import solvingLinearEquations from './06-solving-linear-equations';
import rearrangingFormulae from './07-rearranging-formulae';
import algebraicIdentities from './08-algebraic-identities';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	variablesAndExpressions,
	substitution,
	simplifyingExpressions,
	expandingBrackets,
	formingEquations,
	solvingLinearEquations,
	rearrangingFormulae,
	algebraicIdentities
];
