import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import countingByWeighing from './01-counting-by-weighing';
import theMole from './02-the-mole';
import molarMass from './03-molar-mass';
import empiricalAndMolecularFormulas from './04-empirical-and-molecular-formulas';
import reactingMasses from './05-reacting-masses';
import limitingReagent from './06-limiting-reagent';
import percentageYield from './07-percentage-yield';
import molarGasVolume from './08-molar-gas-volume';
import concentration from './09-concentration';
import titrationCalculations from './10-titration-calculations';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	countingByWeighing,
	theMole,
	molarMass,
	empiricalAndMolecularFormulas,
	reactingMasses,
	limitingReagent,
	percentageYield,
	molarGasVolume,
	concentration,
	titrationCalculations
];

/** Storyboards: curriculum/07-mole-and-stoichiometry/ */
const moleAndStoichiometry: ModuleInput = {
	id: 'mole-and-stoichiometry',
	num: '07',
	title: 'The Mole & Stoichiometry',
	color: 'sand',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'counting-by-weighing',
		'the-mole',
		'molar-mass',
		'empirical-and-molecular-formulas',
		'reacting-masses',
		'limiting-reagent',
		'percentage-yield',
		'molar-gas-volume',
		'concentration',
		'titration-calculations'
	])
};

export default moleAndStoichiometry;
