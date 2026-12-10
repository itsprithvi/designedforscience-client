import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import enthalpyChange from './01-enthalpy-change';
import calorimetry from './02-calorimetry';
import hessLaw from './03-hess-law';
import bondEnthalpy from './04-bond-enthalpy';
import formationAndCombustion from './05-formation-and-combustion';
import latticeEnergy from './06-lattice-energy';
import entropy from './07-entropy';
import gibbsFreeEnergy from './08-gibbs-free-energy';
import firstLaw from './09-first-law';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	enthalpyChange,
	calorimetry,
	hessLaw,
	bondEnthalpy,
	formationAndCombustion,
	latticeEnergy,
	entropy,
	gibbsFreeEnergy,
	firstLaw
];

/** Storyboards: curriculum/11-thermodynamics/ */
const thermodynamics: ModuleInput = {
	id: 'thermodynamics',
	num: '11',
	title: 'Energetics & Thermodynamics',
	color: 'blue',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'enthalpy-change',
		'calorimetry',
		'hess-law',
		'bond-enthalpy',
		'formation-and-combustion',
		'lattice-energy',
		'entropy',
		'gibbs-free-energy',
		'first-law'
	])
};

export default thermodynamics;
