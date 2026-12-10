import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import signsOfAReaction from './01-signs-of-a-reaction';
import wordEquations from './02-word-equations';
import chemicalFormulas from './03-chemical-formulas';
import conservationOfMass from './04-conservation-of-mass';
import balancingEquations from './05-balancing-equations';
import stateSymbols from './06-state-symbols';
import combinationAndDecomposition from './07-combination-and-decomposition';
import displacementReactions from './08-displacement-reactions';
import oxidationAndReduction from './09-oxidation-and-reduction';
import exothermicAndEndothermic from './10-exothermic-and-endothermic';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	signsOfAReaction,
	wordEquations,
	chemicalFormulas,
	conservationOfMass,
	balancingEquations,
	stateSymbols,
	combinationAndDecomposition,
	displacementReactions,
	oxidationAndReduction,
	exothermicAndEndothermic
];

/** Storyboards: curriculum/04-reactions-and-equations/ */
const reactionsAndEquations: ModuleInput = {
	id: 'reactions-and-equations',
	num: '04',
	title: 'Reactions & Equations',
	color: 'blue',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'signs-of-a-reaction',
		'word-equations',
		'chemical-formulas',
		'conservation-of-mass',
		'balancing-equations',
		'state-symbols',
		'combination-and-decomposition',
		'displacement-reactions',
		'oxidation-and-reduction',
		'exothermic-and-endothermic'
	])
};

export default reactionsAndEquations;
